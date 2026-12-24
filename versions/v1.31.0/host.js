/**
 * Host half of the Liquid Glass theme bundle (single-plugin distribution).
 *
 * - GET  /dsh-theme-liquid-glass/account           read-only account summary
 * - GET  /dsh-theme-liquid-glass/versions          version list + current
 * - POST /dsh-theme-liquid-glass/versions/backup   snapshot the live files
 * - POST /dsh-theme-liquid-glass/versions/restore  restore a snapshot
 */
import { readFile, writeFile, mkdir, cp, readdir, rm } from 'node:fs/promises'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import os from 'node:os'
import { zstdDecompressSync } from 'node:zlib'
import { execFile, spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const VERSIONS_DIR = path.join(ROOT, 'versions')
const MANIFEST = path.join(VERSIONS_DIR, 'manifest.json')
const SNAPSHOT_FILES = ['client.js', 'host.js', 'package.json', 'README.md', 'hotkey-helper.ps1']
const KEEP_PREVIOUS = 5
const ACCOUNT_PATH = '/dsh-theme-liquid-glass/account'
const VERSIONS_PATH = '/dsh-theme-liquid-glass/versions'
const BACKUP_PATH = '/dsh-theme-liquid-glass/versions/backup'
const RESTORE_PATH = '/dsh-theme-liquid-glass/versions/restore'
const SYS_PATH = '/dsh-theme-liquid-glass/sys'
const HOTKEY_PATH = '/dsh-theme-liquid-glass/hotkey'
const HOTKEY_FILE = path.join(ROOT, 'hotkey.json')
const HOTKEY_HELPER = path.join(ROOT, 'hotkey-helper.ps1')
const SUMMON_FILE = path.join(ROOT, 'summon.signal')
const QUICK_FILE = path.join(ROOT, 'quick.message.json')
const ACCENT_FILE = path.join(ROOT, 'accent.json')
const SPEND_PATH = '/dsh-theme-liquid-glass/spend'
const DEFAULT_HOTKEY = 'Alt+Space'
let hotkeyState = { combo: DEFAULT_HOTKEY, ok: false, error: null }
let hotkeyChild = null

// ----- 工作项目（当前工作区）消费估算 -----
// 依据 DeepSeek 官方公开价（2026-12，deepseek-flash / deepseek-v4-pro）与本地会话日志 usage 记录估算。
// 高峰：北京时间 周一至周五 09:00-12:00、14:00-18:00，其余时段半价；不含法定节假日判断。
const SPEND_CACHE = new Map()
let spendMemo = null
let spendMemoAt = 0
const SPEND_MEMO_TTL = 12000

function isPeakBeijing(time) {
  const d = new Date((Number(time) || Date.now()) + 8 * 3600000)
  const day = d.getUTCDay()
  if (day === 0 || day === 6) return false
  const minutes = d.getUTCHours() * 60 + d.getUTCMinutes()
  return (minutes >= 540 && minutes < 720) || (minutes >= 840 && minutes < 1080)
}

function spendPrice(model, peak) {
  const isPro = /pro/i.test(String(model || ''))
  if (isPro) return peak ? { hit: 0.3, miss: 9, out: 27 } : { hit: 0.15, miss: 4.5, out: 13.5 }
  return peak ? { hit: 0.04, miss: 2, out: 8 } : { hit: 0.02, miss: 1, out: 4 }
}

function summarizeSpendSession(file) {
  let st
  try {
    st = statSync(file)
  } catch {
    return null
  }
  const hit = SPEND_CACHE.get(file)
  if (hit && hit.mtimeMs === st.mtimeMs && hit.size === st.size) return hit.summary
  try {
    const raw = zstdDecompressSync(readFileSync(file)).toString('utf8')
    const lines = raw.split('\n')
    let header
    try {
      header = JSON.parse(lines[0] || '{}')
    } catch {
      return null
    }
    if (!header || header.type !== 'session') return null
    const summary = {
      id: header.id || path.basename(path.dirname(file)),
      cwd: header.cwd || '',
      cost: 0,
      calls: 0,
      turns: 0,
      tokens: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      mtimeMs: st.mtimeMs,
    }
    for (const line of lines) {
      if (!line) continue
      let evt
      try {
        evt = JSON.parse(line)
      } catch {
        continue
      }
      if (evt.type === 'turn/start') {
        summary.turns += 1
        continue
      }
      let usage = null
      let model = ''
      if (evt.type === 'assistant/message') {
        usage = evt.data?.usage
        model = evt.data?.message?.source?.model || ''
      } else if (evt.type === 'compaction/summary') {
        usage = evt.data?.usage
        model = evt.data?.model || ''
      }
      if (!usage || typeof usage.inputTokens !== 'number') continue
      const inp = usage.inputTokens || 0
      const out = usage.outputTokens || 0
      const cacheRead = usage.cacheReadTokens || 0
      const cacheWrite = usage.cacheWriteTokens || 0
      summary.calls += 1
      summary.tokens.input += inp
      summary.tokens.output += out
      summary.tokens.cacheRead += cacheRead
      summary.tokens.cacheWrite += cacheWrite
      const price = spendPrice(model, isPeakBeijing(evt.time))
      summary.cost += (inp * price.miss + cacheRead * price.hit + cacheWrite * price.miss + out * price.out) / 1000000
    }
    SPEND_CACHE.set(file, { mtimeMs: st.mtimeMs, size: st.size, summary })
    return summary
  } catch {
    return null
  }
}

function listSpendSessionFiles() {
  const root = path.join(os.homedir(), '.dsh', 'sessions')
  const files = []
  try {
    for (const a of readdirSync(root, { withFileTypes: true })) {
      if (!a.isDirectory()) continue
      const p = path.join(root, a.name)
      let subs = []
      try {
        subs = readdirSync(p, { withFileTypes: true })
      } catch {
        continue
      }
      for (const b of subs) {
        if (!b.isDirectory()) continue
        const q = path.join(p, b.name)
        try {
          for (const name of readdirSync(q)) {
            if (name.endsWith('.jsonl.zstd')) files.push(path.join(q, name))
          }
        } catch {}
      }
    }
  } catch {}
  return files
}

function spendSnapshot(activeId) {
  const now = Date.now()
  if (!spendMemo || now - spendMemoAt > SPEND_MEMO_TTL) {
    const workspace = path.dirname(ROOT)
    const project = { cost: 0, calls: 0, turns: 0, sessions: 0, tokens: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } }
    const sessions = []
    for (const file of listSpendSessionFiles()) {
      const summary = summarizeSpendSession(file)
      if (!summary) continue
      try {
        if (path.resolve(summary.cwd || '') !== path.resolve(workspace)) continue
      } catch {
        continue
      }
      sessions.push(summary)
      project.cost += summary.cost
      project.calls += summary.calls
      project.turns += summary.turns
      project.sessions += 1
      project.tokens.input += summary.tokens.input
      project.tokens.output += summary.tokens.output
      project.tokens.cacheRead += summary.tokens.cacheRead
      project.tokens.cacheWrite += summary.tokens.cacheWrite
    }
    spendMemo = { at: now, workspace, project, sessions }
    spendMemoAt = now
  }
  let session = activeId ? spendMemo.sessions.find(item => item.id === activeId) : null
  if (!session) {
    for (const item of spendMemo.sessions) {
      if (!session || item.mtimeMs > session.mtimeMs) session = item
    }
  }
  return {
    ok: true,
    at: spendMemo.at,
    workspace: spendMemo.workspace,
    project: spendMemo.project,
    session: session || null,
    pricing: 'DeepSeek 官方公开价估算（含北京时间峰谷，不含法定节假日）',
  }
}

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

async function readBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  } catch {
    return {}
  }
}

function clientMetadata(req) {
  const header = req.headers['accept-language']
  const locale = String(Array.isArray(header) ? header[0] : header || 'zh-CN').split(',')[0] || 'zh-CN'
  return {
    version: '0.3.0-rc.1',
    locale,
    timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
  }
}

async function readManifest() {
  try {
    return JSON.parse(await readFile(MANIFEST, 'utf8'))
  } catch {
    const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'))
    return {
      name: pkg.name,
      current: pkg.version,
      versions: [{ version: pkg.version, date: new Date().toISOString(), note: 'initial' }],
    }
  }
}

async function writeManifest(manifest) {
  await mkdir(VERSIONS_DIR, { recursive: true })
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
}

async function pruneOldSnapshots(manifest) {
  const overflow = manifest.versions.length - (KEEP_PREVIOUS + 1)
  if (overflow <= 0) return []
  const removed = manifest.versions.splice(0, overflow)
  for (const item of removed) {
    try {
      await rm(path.join(VERSIONS_DIR, 'v' + item.version), { recursive: true, force: true })
    } catch {}
  }
  return removed
}

function nextVersion(version) {
  const parts = String(version).split('.').map(Number)
  while (parts.length < 3) parts.push(0)
  parts[2] += 1
  return parts.join('.')
}

async function backup(note) {
  const manifest = await readManifest()
  const version = nextVersion(manifest.current)
  const dir = path.join(VERSIONS_DIR, 'v' + version)
  await mkdir(dir, { recursive: true })
  for (const file of SNAPSHOT_FILES) {
    const source = path.join(ROOT, file)
    if (existsSync(source)) await cp(source, path.join(dir, file))
  }
  manifest.versions.push({ version, date: new Date().toISOString(), note: note || '' })
  manifest.current = version
  await pruneOldSnapshots(manifest)
  await writeManifest(manifest)
  return manifest
}

async function restore(version) {
  const manifest = await readManifest()
  const entry = manifest.versions.find(item => item.version === version)
  if (!entry) throw new Error('unknown version: ' + version)
  const dir = path.join(VERSIONS_DIR, 'v' + version)
  if (!existsSync(dir)) throw new Error('snapshot missing: ' + version)
  for (const file of SNAPSHOT_FILES) {
    const source = path.join(dir, file)
    if (existsSync(source)) await cp(source, path.join(ROOT, file))
  }
  manifest.current = version
  await writeManifest(manifest)
  return manifest
}

async function listVersions() {
  const manifest = await readManifest()
  let files = []
  try {
    files = (await readdir(VERSIONS_DIR)).filter(name => name.startsWith('v'))
  } catch {}
  return { current: manifest.current, versions: manifest.versions, snapshots: files }
}

function parseHotkey(combo) {
  const parts = String(combo || '').split('+').map(part => part.trim()).filter(Boolean)
  if (parts.length < 2) return null
  let mods = 0
  let key = ''
  for (const part of parts) {
    const lower = part.toLowerCase()
    if (lower === 'ctrl' || lower === 'control') mods |= 0x0002
    else if (lower === 'alt') mods |= 0x0001
    else if (lower === 'shift') mods |= 0x0004
    else if (lower === 'win' || lower === 'meta') mods |= 0x0008
    else key = part
  }
  if (!key || mods === 0) return null
  const upper = key.toUpperCase()
  let vk = null
  if (/^[A-Z0-9]$/.test(upper)) vk = upper.charCodeAt(0)
  else if (upper === 'SPACE') vk = 0x20
  else if (upper === 'TAB') vk = 0x09
  else if (upper === 'ENTER' || upper === 'RETURN') vk = 0x0d
  else if (upper === 'ESC' || upper === 'ESCAPE') vk = 0x1b
  else if (/^F([1-9]|1[0-2])$/.test(upper)) vk = 112 + Number(upper.slice(1)) - 1
  else {
    const named = {
      ARROWUP: 0x26, ARROWDOWN: 0x28, ARROWLEFT: 0x25, ARROWRIGHT: 0x27,
      ',': 0xbc, '.': 0xbe, '/': 0xbf, ';': 0xba, "'": 0xde, '[': 0xdb, ']': 0xdd,
      '\\': 0xdc, '`': 0xc0, '-': 0xbd, '=': 0xbb,
    }
    if (Object.prototype.hasOwnProperty.call(named, upper)) vk = named[upper]
  }
  if (vk === null) return null
  return { mods, vk }
}

async function readHotkeyCombo() {
  try {
    const parsed = JSON.parse(await readFile(HOTKEY_FILE, 'utf8'))
    if (typeof parsed.combo === 'string' && parseHotkey(parsed.combo)) return parsed.combo
  } catch {}
  return DEFAULT_HOTKEY
}

function stopHotkeyHelper() {
  const child = hotkeyChild
  hotkeyChild = null
  if (child) {
    try {
      child.kill()
    } catch {}
  }
}

function startHotkeyHelper(combo) {
  stopHotkeyHelper()
  hotkeyState = { combo, ok: false, error: null }
  const parsed = parseHotkey(combo)
  if (!parsed) {
    hotkeyState = { combo, ok: false, error: '不支持的组合键' }
    return Promise.resolve(hotkeyState)
  }
  if (process.platform !== 'win32') {
    hotkeyState = { combo, ok: false, error: '全局热键仅支持 Windows' }
    return Promise.resolve(hotkeyState)
  }
  return new Promise(resolve => {
    let settled = false
    let stderr = ''
    const child = spawn(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-STA', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', HOTKEY_HELPER, '-Mods', String(parsed.mods), '-Vk', String(parsed.vk), '-QuickFile', QUICK_FILE],
      { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] },
    )
    hotkeyChild = child
    const settle = (ok, error) => {
      if (settled) return
      settled = true
      if (hotkeyChild === child) hotkeyState = { combo, ok, error: error || null }
      resolve(hotkeyState)
    }
    child.stdout.on('data', chunk => {
      if (String(chunk).includes('OK')) settle(true, null)
    })
    child.stderr.on('data', chunk => {
      stderr += String(chunk).slice(0, 300)
    })
    child.on('error', error => {
      if (hotkeyChild === child) hotkeyChild = null
      settle(false, String(error?.message || error))
    })
    child.on('exit', code => {
      if (hotkeyChild === child) hotkeyChild = null
      if (!settled) settle(false, stderr.trim() || '全局热键注册失败 (code ' + code + ')')
      else if (hotkeyState.combo === combo && hotkeyState.ok) hotkeyState = { ...hotkeyState, ok: false, error: '全局热键进程已退出' }
    })
    setTimeout(() => settle(false, '全局热键注册超时'), 4000)
  })
}

// v1.31: system sampling is a lease, not an always-on heartbeat. The UI
// touches this sampler only while the window is actually being viewed; after
// the last touch expires, no CPU timers, nvidia-smi or PowerShell stay alive.
const SYS_LEASE_MS = 8000

function emptySysState() {
  return { cpu: null, gpu: null, at: 0, netRx: null, netTx: null, netAt: 0 }
}

export function createSysSampler(options = {}) {
  const readCpus = options.cpus || (() => os.cpus())
  const run = options.exec || execFile
  const platform = options.platform || process.platform
  const setIntervalFn = options.setInterval || setInterval
  const clearIntervalFn = options.clearInterval || clearInterval
  const clearTimeoutFn = options.clearTimeout || clearTimeout
  const intervals = { cpu: 2500, gpu: 3000, net: 3000, ...(options.intervals || {}) }
  const leaseMs = options.leaseMs === undefined ? SYS_LEASE_MS : options.leaseMs
  const children = new Set()
  let state = emptySysState()
  let active = false
  let epoch = 0
  let lease = null
  let timers = []
  let previous = []
  let gpuBusy = false
  let netBusy = false
  let lastNet = null

  const isCurrent = generation => active && generation === epoch

  const track = (child, generation) => {
    if (child && typeof child.kill === 'function' && isCurrent(generation)) {
      children.add(child)
      return () => children.delete(child)
    }
    return () => {}
  }

  const sampleCpu = generation => {
    if (!isCurrent(generation)) return
    try {
      const current = readCpus()
      let idle = 0
      let total = 0
      for (let i = 0; i < current.length; i += 1) {
        const a = previous[i] ? previous[i].times : null
        const b = current[i].times
        if (!a) continue
        const aTotal = a.user + a.nice + a.sys + a.idle + a.irq
        const bTotal = b.user + b.nice + b.sys + b.idle + b.irq
        idle += b.idle - a.idle
        total += bTotal - aTotal
      }
      previous = current
      if (total > 0) {
        state.cpu = Math.max(0, Math.min(100, Math.round((1 - idle / total) * 100)))
        state.at = Date.now()
      }
    } catch {}
  }

  const sampleGpu = generation => {
    if (!isCurrent(generation) || gpuBusy) return
    gpuBusy = true
    let child = null
    let forget = () => {}
    try {
      child = run(
        'nvidia-smi',
        ['--query-gpu=utilization.gpu', '--format=csv,noheader,nounits'],
        { windowsHide: true, timeout: 2500 },
        (error, stdout) => {
          forget()
          if (!isCurrent(generation)) return
          gpuBusy = false
          if (error) return
          const value = Number(String(stdout).trim().split(/\r?\n/)[0])
          if (Number.isFinite(value)) {
            state.gpu = Math.max(0, Math.min(100, Math.round(value)))
            state.at = Date.now()
          }
        },
      )
    } catch {
      gpuBusy = false
      return
    }
    forget = track(child, generation)
  }

  // Network throughput: sample the adapter byte counters twice and diff them.
  const sampleNet = generation => {
    if (!isCurrent(generation) || netBusy || platform !== 'win32') return
    netBusy = true
    const script =
      "$s = Get-NetAdapterStatistics -ErrorAction SilentlyContinue; " +
      "$r = ($s | Measure-Object -Property ReceivedBytes -Sum).Sum; " +
      "$t = ($s | Measure-Object -Property SentBytes -Sum).Sum; " +
      "Write-Output (([long]$r).ToString() + ' ' + ([long]$t).ToString())"
    let child = null
    let forget = () => {}
    try {
      child = run(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-Command', script],
        { windowsHide: true, timeout: 4000 },
        (error, stdout) => {
          forget()
          if (!isCurrent(generation)) return
          netBusy = false
          if (error) return
          const parts = String(stdout).trim().split(/\s+/).map(Number)
          if (parts.length < 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) return
          const rx = parts[0]
          const tx = parts[1]
          const now = Date.now()
          if (lastNet && now > lastNet.at) {
            const seconds = (now - lastNet.at) / 1000
            state.netRx = Math.max(0, Math.round((rx - lastNet.rx) / seconds))
            state.netTx = Math.max(0, Math.round((tx - lastNet.tx) / seconds))
            state.netAt = now
          }
          lastNet = { rx, tx, at: now }
        },
      )
    } catch {
      netBusy = false
      return
    }
    forget = track(child, generation)
  }

  const start = () => {
    active = true
    epoch += 1
    const generation = epoch
    try {
      previous = readCpus()
    } catch {
      previous = []
    }
    gpuBusy = false
    netBusy = false
    lastNet = null
    timers = [
      setIntervalFn(() => sampleCpu(generation), intervals.cpu),
      setIntervalFn(() => sampleGpu(generation), intervals.gpu),
      setIntervalFn(() => sampleNet(generation), intervals.net),
    ]
    // Establish the first CPU baseline right away; GPU and network can start
    // immediately because each carries its own in-flight guard.
    sampleGpu(generation)
    sampleNet(generation)
  }

  const stop = () => {
    if (!active && !lease && timers.length === 0) return
    active = false
    epoch += 1
    if (lease) clearTimeoutFn(lease)
    lease = null
    for (const timer of timers) clearIntervalFn(timer)
    timers = []
    for (const child of children) {
      try {
        child.kill()
      } catch {}
    }
    children.clear()
    gpuBusy = false
    netBusy = false
    lastNet = null
    previous = []
    // Do not show a stale reading when the window comes back. The next poll
    // fills CPU after 2.5 s, network after the second sample at ~3 s.
    state = emptySysState()
  }

  return {
    touch() {
      if (lease) clearTimeoutFn(lease)
      if (!active) start()
      lease = setTimeout(() => {
        lease = null
        stop()
      }, leaseMs)
    },
    snapshot() {
      return { ...state }
    },
    dispose: stop,
    get active() {
      return active
    },
  }
}

export const inject = ['webServer', 'deepseekAccount']

export function apply(ctx) {
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: ACCOUNT_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          if (req.method !== 'GET') {
            res.statusCode = 405
            res.setHeader('allow', 'GET')
            res.end()
            return
          }

          try {
            const state = await ctx.deepseekAccount.getState()
            let balance = null
            if (state.status === 'credential-stored') {
              try {
                balance = await ctx.deepseekAccount.getBalance(clientMetadata(req))
              } catch {
                balance = { status: 'failed' }
              }
            }
            sendJson(res, 200, { state, balance })
          } catch {
            sendJson(res, 200, {
              state: {
                status: 'signed-out',
                attempt: null,
                links: {
                  usageUrl: 'https://platform.deepseek.com/usage',
                  topUpUrl: 'https://platform.deepseek.com/top_up',
                },
              },
              balance: null,
            })
          }
        },
      }),
    'dsh-theme-liquid-glass: read-only account summary',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: VERSIONS_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          try {
            sendJson(res, 200, await listVersions())
          } catch (error) {
            sendJson(res, 500, { error: String(error?.message || error) })
          }
        },
      }),
    'dsh-theme-liquid-glass: version list',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: BACKUP_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.end()
            return
          }
          try {
            const body = await readBody(req)
            const manifest = await backup(String(body.note || '').slice(0, 200))
            sendJson(res, 200, await listVersions().then(list => ({ ...list, current: manifest.current })))
          } catch (error) {
            sendJson(res, 500, { error: String(error?.message || error) })
          }
        },
      }),
    'dsh-theme-liquid-glass: snapshot current version',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: RESTORE_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.end()
            return
          }
          try {
            const body = await readBody(req)
            const manifest = await restore(String(body.version || ''))
            sendJson(res, 200, { current: manifest.current, versions: manifest.versions, restored: body.version })
          } catch (error) {
            sendJson(res, 500, { error: String(error?.message || error) })
          }
        },
      }),
    'dsh-theme-liquid-glass: restore a snapshot',
  )

  // ---- CPU / GPU / network: only sampled while a viewed UI holds the lease ----
  let sysSampler = null
  ctx.effect(() => {
    sysSampler = createSysSampler()
    return () => {
      if (sysSampler) sysSampler.dispose()
      sysSampler = null
    }
  })

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: SYS_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          // Every `/sys` touch renews the lease. Hidden/blurred clients stop
          // polling, so the lease expires and all sampling stops by itself.
          sysSampler?.touch()
          const snapshot = sysSampler ? sysSampler.snapshot() : emptySysState()
          let summonAt = 0
          try {
            summonAt = Number(readFileSync(SUMMON_FILE, 'utf8').trim()) || 0
          } catch {}
          let quick = null
          try {
            const parsed = JSON.parse(readFileSync(QUICK_FILE, 'utf8'))
            if (parsed && typeof parsed.id === 'string' && typeof parsed.text === 'string') quick = parsed
          } catch {}
          sendJson(res, 200, { ...snapshot, summonAt, quick })
        },
      }),
    'dsh-theme-liquid-glass: cpu / gpu utilization',
  )

  // ---- global summon hotkey: Alt+Space brings the DSH window to the foreground ----
  ctx.effect(() => {
    let alive = true
    void (async () => {
      const combo = await readHotkeyCombo()
      if (alive) await startHotkeyHelper(combo)
    })()
    return () => {
      alive = false
      stopHotkeyHelper()
    }
  })

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: HOTKEY_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          if (req.method === 'GET') {
            sendJson(res, 200, hotkeyState)
            return
          }
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.setHeader('allow', 'GET, POST')
            res.end()
            return
          }
          try {
            const body = await readBody(req)
            if (body && body.accent && typeof body.accent.hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(body.accent.hex)) {
              const accent = { hex: body.accent.hex }
              for (const key of ['ink', 'aux1', 'aux2']) {
                const value = body.accent[key]
                if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) accent[key] = value
              }
              await writeFile(ACCENT_FILE, JSON.stringify(accent), 'utf8')
              if (body.combo === undefined) {
                sendJson(res, 200, { ...hotkeyState, accentSaved: true })
                return
              }
            }
            const combo = String(body.combo || DEFAULT_HOTKEY).trim()
            if (!parseHotkey(combo)) {
              sendJson(res, 400, { error: 'unsupported chord' })
              return
            }
            await writeFile(HOTKEY_FILE, JSON.stringify({ combo }, null, 2) + '\n', 'utf8')
            await startHotkeyHelper(combo)
            sendJson(res, 200, hotkeyState)
          } catch (error) {
            sendJson(res, 500, { error: String(error?.message || error) })
          }
        },
      }),
    'dsh-theme-liquid-glass: global summon hotkey',
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        auth: 'required',
        path: SPEND_PATH,
        handler: async (req, res, peer) => {
          if (peer?.principal.kind !== 'owner') {
            sendJson(res, 403, { code: 'forbidden', message: 'owner access required' })
            return
          }
          if (req.method !== 'GET') {
            res.statusCode = 405
            res.setHeader('allow', 'GET')
            res.end()
            return
          }
          try {
            const url = new URL(req.url || '/', 'http://localhost')
            sendJson(res, 200, spendSnapshot(url.searchParams.get('session') || ''))
          } catch (error) {
            sendJson(res, 200, { ok: false, error: String(error?.message || error) })
          }
        },
      }),
    'dsh-theme-liquid-glass: workspace spend estimate',
  )
}
