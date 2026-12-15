#!/usr/bin/env node
/**
 * Liquid Glass theme — version snapshot / rollback CLI.
 *
 *   node tools/version.mjs list
 *   node tools/version.mjs backup "what changed" [--version 1.24.0]
 *   node tools/version.mjs restore 1.0.0
 *
 * A snapshot copies the live files into versions/v<version>/ and records it in
 * versions/manifest.json. `restore` copies a snapshot back over the live files;
 * the client half hot-reloads in the running app.
 */
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VERSIONS = path.join(ROOT, 'versions')
const MANIFEST = path.join(VERSIONS, 'manifest.json')
const FILES = [
  'client.js',
  'host.js',
  'package.json',
  'README.md',
  'MARKET.md',
  'CHANGELOG.md',
  'LICENSE',
  'screenshots.json',
  'hotkey-helper.ps1',
  'locale',
  'docs',
  'assets/icon.svg',
  'assets/icon-512.png',
]
const KEEP_PREVIOUS = 5
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/

async function readManifest() {
  try {
    return JSON.parse(await readFile(MANIFEST, 'utf8'))
  } catch {
    const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'))
    return { name: pkg.name, current: pkg.version, versions: [] }
  }
}

async function writeManifest(manifest) {
  await mkdir(VERSIONS, { recursive: true })
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
}

function nextVersion(version) {
  const parts = String(version).split('.').map(Number)
  while (parts.length < 3) parts.push(0)
  parts[2] += 1
  return parts.join('.')
}

function versionParts(version) {
  return String(version).split('.').map(Number)
}

function compareVersions(a, b) {
  const left = versionParts(a)
  const right = versionParts(b)
  for (let index = 0; index < 3; index += 1) {
    if ((left[index] || 0) !== (right[index] || 0)) return (left[index] || 0) - (right[index] || 0)
  }
  return 0
}

const [command, ...rest] = process.argv.slice(2)

if (command === 'list' || !command) {
  const manifest = await readManifest()
  console.log('current: v' + manifest.current)
  for (const item of manifest.versions) {
    console.log(`  v${item.version}  ${String(item.date).slice(0, 10)}  ${item.note || ''}`)
  }
} else if (command === 'backup') {
  const noteParts = []
  let requested = null
  for (let index = 0; index < rest.length; index += 1) {
    if (rest[index] === '--version') {
      requested = rest[index + 1]
      index += 1
    } else {
      noteParts.push(rest[index])
    }
  }
  const note = noteParts.join(' ').slice(0, 200)
  const manifest = await readManifest()
  if (requested !== null) {
    if (!SEMVER.test(requested || '')) {
      console.error('invalid version: ' + (requested || '(missing)') + ' — expected stable semver x.y.z')
      process.exit(1)
    }
    if (manifest.versions.some(item => item.version === requested)) {
      console.error('snapshot already exists: v' + requested)
      process.exit(1)
    }
    if (compareVersions(requested, manifest.current) <= 0) {
      console.error('new version must be greater than current v' + manifest.current)
      process.exit(1)
    }
  }
  const version = requested || nextVersion(manifest.current)
  const dir = path.join(VERSIONS, 'v' + version)
  await mkdir(dir, { recursive: true })
  for (const file of FILES) {
    const source = path.join(ROOT, file)
    if (existsSync(source)) await cp(source, path.join(dir, file), { recursive: true })
  }
  // keep package.json version in sync with the new snapshot
  try {
    const pkgPath = path.join(ROOT, 'package.json')
    const pkg = JSON.parse(await readFile(pkgPath, 'utf8'))
    pkg.version = version
    await writeFile(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8')
    await cp(pkgPath, path.join(dir, 'package.json'))
  } catch {}
  manifest.versions.push({ version, date: new Date().toISOString(), note })
  manifest.current = version
  const overflow = manifest.versions.length - (KEEP_PREVIOUS + 1)
  if (overflow > 0) {
    const removed = manifest.versions.splice(0, overflow)
    for (const old of removed) {
      await rm(path.join(VERSIONS, 'v' + old.version), { recursive: true, force: true })
    }
    console.log('pruned ' + removed.map(item => 'v' + item.version).join(', '))
  }
  await writeManifest(manifest)
  console.log('backed up v' + version)
} else if (command === 'restore') {
  const version = rest[0]
  const manifest = await readManifest()
  if (!manifest.versions.some(item => item.version === version)) {
    console.error('unknown version: ' + version)
    process.exit(1)
  }
  for (const file of FILES) {
    const source = path.join(VERSIONS, 'v' + version, file)
    if (existsSync(source)) await cp(source, path.join(ROOT, file), { recursive: true })
  }
  manifest.current = version
  await writeManifest(manifest)
  console.log('restored v' + version + ' — the running client hot-reloads in a few seconds')
} else {
  console.error('usage: version.mjs list | backup "note" [--version x.y.z] | restore <version>')
  process.exit(1)
}
