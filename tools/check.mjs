#!/usr/bin/env node
/**
 * Release checks for DSH-ideal studio.
 * Usage: node tools/check.mjs
 *
 * This is a dependency-free static check. It complements — but never replaces —
 * the real DSH window interaction checks documented in docs/SYNC.md.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const checks = []
let currentSection = ''

function section(name) {
  currentSection = name
}

function ok(condition, message) {
  if (condition) {
    checks.push(message)
  } else {
    failures.push(`[${currentSection}] ${message}`)
  }
}

function json(relativePath) {
  return JSON.parse(readFileSync(path.join(ROOT, relativePath), 'utf8').replace(/^\uFEFF/, ''))
}

function read(relativePath) {
  return readFileSync(path.join(ROOT, relativePath), 'utf8').replace(/^\uFEFF/, '')
}

const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const packageJson = json('package.json')
const version = packageJson.version
const manifest = json('versions/manifest.json')
const client = read('client.js')
const host = read('host.js')

section('package & runtime manifest')
ok(packageJson.name === 'dsh-theme-liquid-glass', 'legacy package/profile identifier is preserved')
ok(semver.test(version), `package version is stable semver (${version})`)
ok(packageJson.license === 'MIT', 'license is MIT')
ok(packageJson.exports['.'] === './host.js', 'host entry exported')
ok(packageJson.exports['./client'] === './client.js', 'client entry exported')
ok(packageJson.exports['./cordis.patch.yml'] === './cordis.patch.yml', 'compatibility patch exported')
ok(packageJson.exports['./locale/*.json'] === './locale/*.json', 'official locale glob exported')
ok(packageJson.exports['./icon'] === './assets/icon.svg', 'official icon subpath exported')
ok(packageJson.icon === 'assets/icon.svg', 'package-root icon points at the original glass-context mark')
ok(packageJson.exports['./package.json'] === './package.json', 'root package manifest is exported for the declared icon reader')
ok(packageJson.dsh?.bundle?.patch === './cordis.patch.yml', 'dsh.bundle.patch present')
ok(packageJson.dsh?.client?.platform === 'web', 'client platform web declared')
ok(existsSync(path.join(ROOT, 'host.js')) && existsSync(path.join(ROOT, 'client.js')) && existsSync(path.join(ROOT, 'cordis.patch.yml')), 'runtime files exist')
for (const entry of ['host.js', 'client.js', 'cordis.patch.yml', 'README.md', 'MARKET.md', 'CHANGELOG.md', 'LICENSE', 'locale', 'docs', 'assets/icon.svg', 'assets/icon-512.png', 'assets/icon-180.png', 'versions', 'tools', 'submission']) {
  ok(packageJson.files.includes(entry), `npm files whitelist includes ${entry}`)
  ok(existsSync(path.join(ROOT, entry)), `${entry} exists`)
}
ok(!packageJson.files.some(entry => ['hotkey.json', 'summon.signal', '.dsh-design', 'node_modules'].includes(entry)), 'local-only state is excluded from package whitelist')

section('official plugin metadata')
for (const lang of ['en', 'zh']) {
  const relativePath = `locale/${lang}.json`
  ok(existsSync(path.join(ROOT, relativePath)), `${relativePath} exists`)
  const locale = json(relativePath)
  ok(locale.meta?.title === 'DSH-ideal studio', `${lang} meta.title is DSH-ideal studio`)
  ok(typeof locale.meta?.description === 'string' && locale.meta.description.length >= 160, `${lang} description explains positioning and features`)
  ok(locale.meta && !('detail' in locale.meta), `${lang} omits optional detail and falls back to README`)
  ok(!/(<script|javascript:|onerror=)/i.test(locale.meta?.description || ''), `${lang} description has no executable HTML`)
}
const en = json('locale/en.json').meta.description
const zh = json('locale/zh.json').meta.description
for (const word of ['local-first', 'stock interface', 'theme plugin', 'Windows-only']) ok(en.includes(word), `English market copy mentions ${word}`)
for (const word of ['本地', '原版', '主题界面层', '不增加绘图']) ok(zh.includes(word), `Chinese market copy mentions ${word}`)

section('original icon')
const iconPath = path.join(ROOT, 'assets/icon.svg')
const svg = read('assets/icon.svg')
ok(statSync(iconPath).size <= 256 * 1024, 'SVG icon is at most 256 KiB')
ok(/viewBox="0 0 36 36"/.test(svg) && /width="36"/.test(svg) && /height="36"/.test(svg), 'original SVG uses a transparent 36x36 viewBox')
ok(!/<(script|style|image|foreignObject|iframe)\b/i.test(svg), 'SVG contains no script/style/embedded image/foreignObject')
ok(!/(href=|url\((?!#))/i.test(svg) && !svg.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, '').includes('http'), 'SVG has no external resources')
ok(/dshIdealIconAurora/.test(svg) && /dshIdealIconLens/.test(svg), 'SVG is the original gradient ring + lens artwork')
ok(!/whale|deepseek/i.test(svg), 'icon is not the third-party brand whale')

section('version sync')
ok(manifest.current === version, `manifest current ${manifest.current} equals package ${version}`)
const currentEntry = manifest.versions.find(item => item.version === version)
ok(Boolean(currentEntry), `manifest contains entry v${version}`)
const snapshot = path.join(ROOT, 'versions', 'v' + version)
ok(existsSync(snapshot), `snapshot directory versions/v${version} exists`)
for (const file of ['client.js', 'host.js', 'package.json', 'README.md', 'MARKET.md', 'CHANGELOG.md', 'LICENSE']) {
  ok(existsSync(path.join(snapshot, file)), `snapshot contains ${file}`)
}
if (existsSync(path.join(snapshot, 'package.json'))) {
  ok(json(`versions/v${version}/package.json`).version === version, 'snapshot package version matches')
}
if (existsSync(path.join(snapshot, 'client.js'))) {
  ok(read(`versions/v${version}/client.js`) === client, 'snapshot client matches the live validated client')
}
const fallbackMatches = [...client.matchAll(/\|\|\s*'(\d+\.\d+\.\d+)'\)/g)].map(match => match[1])
ok(fallbackMatches.length >= 1 && fallbackMatches.every(value => value === version), `client version fallbacks are ${version}`)
ok(new RegExp(`^// build: v${version}$`, 'm').test(client), `client build marker is v${version}`)
const versionedLocations = ['lg-ver-hero', 'lg-verbtn-label']
for (const marker of versionedLocations) ok(client.includes(marker), `client exposes ${marker}`)
ok(host.includes("versions/manifest.json") || host.includes("'manifest.json'") || host.includes("versions"), 'host resolves local version manifest')
ok(manifest.versions.length <= 6, 'at most six version slots are retained')
ok(!manifest.versions.some(item => !semver.test(item.version)), 'all manifest versions are stable semver')
const names = manifest.versions.map(item => item.version)
ok(new Set(names).size === names.length, 'manifest has no duplicate versions')
ok(manifest.versions.at(-1)?.version === version, 'current version is the most recent manifest entry')
for (const item of manifest.versions) {
  ok(existsSync(path.join(ROOT, 'versions', 'v' + item.version)), `listed snapshot v${item.version} exists on disk`)
  ok(Number.isFinite(Date.parse(item.date)), `snapshot v${item.version} has an ISO date`)
  ok(typeof item.note === 'string' && item.note.length > 0, `snapshot v${item.version} has a note`)
}

section('documentation & licensing')
ok(read('LICENSE').includes('Copyright (c) 2026 DSH-ideal studio contributors'), 'MIT copyright holder uses the product name')
ok(/^# DSH-ideal studio\s*$/m.test(read('README.md')), 'README leads with the product name')
ok(read('README.md').includes(`当前版本：v${version}`), 'README displays the current version')
ok(read('MARKET.md').includes(`\`${version}\``), 'market notes display the current version')
ok(read('CHANGELOG.md').includes(`## v${version}`), 'changelog has an entry for the current version')
ok(read('README.md').includes('## 更新亮点'), 'README leads the detail page with update highlights')
ok(read('MARKET.md').includes('## 更新亮点'), 'market notes carry update highlights')
ok(read('docs/EN.md').includes("## What's new"), 'English overview carries update highlights')
const marketYaml = read('submission/dsh-market.yml')
ok(marketYaml.includes(`releases/download/v${version}/dsh-theme-liquid-glass-${version}.tgz`), `market submission pins the v${version} release tarball`)
ok(!/eleven accent|十一种主题色/.test(marketYaml), 'market submission no longer describes the older eleven-accent release')
ok(read('docs/SYNC.md').includes('dsh-theme-liquid-glass'), 'sync guide explains the legacy identifier')
ok(read('.gitignore').includes('hotkey.json') && read('.gitignore').includes('summon.signal'), 'git ignores local machine state')
ok(/\[x\]|✔|已完成/.test(read('docs/SYNC.md')) || read('docs/SYNC.md').includes('已完成'), 'sync guide records release progress')

section('v1.29 piano cue')
ok(client.includes("id: 'piano'") && client.includes("name: '钢琴'"), 'Sound library includes the selectable piano pack')
ok(/tag:\s*'重低音'/.test(client) && client.includes("className: 'lg-pack-tag'"), 'piano pack carries the visible sub-bass tag')
ok(/PIANO_OUTPUT_TRIM = 0\.66/.test(client) && /PIANO_BASS_TRIM = 0\.19/.test(client) && client.includes('PIANO_LOW_SHELF_HZ = 165'), 'piano calibration and low-shelf timbre remain explicit')

section('safe distribution')
const topLevel = readdirSync(ROOT)
ok(!topLevel.includes('node_modules'), 'no installed node_modules is shipped at root')
const previews = ['preview-overview.png', 'preview-dock-v1.24.0.png', 'preview-usage-v1.24.0.png', 'preview-sound-fail-v1.25.0.png', 'preview-accent-hermes-v1.26.0.png', 'preview-unified-dock-v1.27.0.png', 'preview-sound-parallel-v1.28.0.png', 'preview-sound-piano-v1.29.0.png']
for (const preview of previews) {
  ok(existsSync(path.join(ROOT, preview)), `${preview} sits beside the deliverables`)
  ok(packageJson.files.includes(preview), `${preview} is in the npm whitelist`)
}
for (const relativePath of ['README.md', 'MARKET.md']) {
  const images = [...read(relativePath).matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map(match => match[1])
  ok(images.every(image => !image.startsWith('assets/screenshots/')), `${relativePath} does not show legacy screenshots as current`)
}
for (const privateFile of ['hotkey.json', 'summon.signal']) {
  ok(!packageJson.files.includes(privateFile), `machine-local ${privateFile} is not shipped`)
}
const runtimeText = client + '\n' + host
ok(!/sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/.test(runtimeText), 'runtime sources contain no obvious API tokens')

if (failures.length) {
  console.error(`DSH-ideal studio v${version} release check FAILED (${failures.length}):`)
  for (const failure of failures) console.error('  ✗ ' + failure)
  process.exit(1)
}
console.log(`DSH-ideal studio v${version} release check passed: ${checks.length} assertions.`)
console.log(`  product metadata, locale en/zh, original icon, runtime exports, ${manifest.versions.length} local snapshots, ${previews.length} curated previews.`)
console.log('  Static checks only; real-window layout and rollback still require visual/interaction testing.')
