import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

function fixture(t) {
  const tempParent = fs.realpathSync(os.tmpdir())
  const base = fs.mkdtempSync(path.join(tempParent, 'neural-installer-test-'))
  t.after(() => {
    const target = fs.realpathSync(base)
    assert.equal(path.dirname(target), tempParent)
    assert.ok(path.basename(target).startsWith('neural-installer-test-'))
    fs.rmSync(target, { recursive: true, force: true })
  })
  const source = path.join(base, 'runtime package')
  const home = path.join(base, 'DSH data')
  fs.mkdirSync(source)
  fs.copyFileSync(fileURLToPath(new URL('../install.mjs', import.meta.url)), path.join(source, 'install.mjs'))
  for (const rel of ['package.json', 'index.js', 'client.js', 'cordis.patch.yml', 'lib/engine.js', 'lib/balance.js', 'skills/neural-studio/SKILL.md', 'web-dist/index.html', 'web-dist/assets/ui.js']) {
    fs.mkdirSync(path.dirname(path.join(source, rel)), { recursive: true })
    fs.writeFileSync(path.join(source, rel), rel === 'package.json' ? '{"name":"dsh-neural-studio"}' : 'fixture')
  }
  const profile = path.join(home, 'profiles', 'default')
  fs.mkdirSync(profile, { recursive: true })
  const original = '\uFEFF' + JSON.stringify({ dependencies: { existing: '1.0.0' }, dsh: { profile: { bundles: ['existing'] } } })
  fs.writeFileSync(path.join(profile, 'package.json'), original)
  fs.mkdirSync(path.join(home, 'neural-studio'), { recursive: true })
  fs.writeFileSync(path.join(home, 'neural-studio', 'note.md'), 'keep my notes')
  fs.writeFileSync(path.join(home, '.credentials.yaml'), 'keep my credentials')
  const run = (...args) => spawnSync(process.execPath, [path.join(source, 'install.mjs'), '--dsh-root', home, ...args], { encoding: 'utf8' })
  return { source, home, profile, original, run, destination: path.join(home, 'plugins', 'dsh-neural-studio') }
}

test('installation registers multiple profiles, preserves data and backs up original bytes', t => {
  const f = fixture(t)
  const second = path.join(f.home, 'profiles', 'second')
  fs.mkdirSync(second)
  fs.writeFileSync(path.join(second, 'package.json'), '{}')
  const result = f.run()
  assert.equal(result.status, 0, result.stderr)
  assert.ok(fs.existsSync(path.join(f.destination, 'web-dist', 'assets', 'ui.js')))
  assert.ok(fs.existsSync(path.join(f.destination, 'install.mjs')))
  for (const profile of [f.profile, second]) {
    const pkg = JSON.parse(fs.readFileSync(path.join(profile, 'package.json'), 'utf8'))
    assert.equal(pkg.dependencies['dsh-neural-studio'], 'file:../../plugins/dsh-neural-studio')
    assert.equal(fs.realpathSync(path.join(profile, 'node_modules', 'dsh-neural-studio')), fs.realpathSync(f.destination))
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(f.profile, 'package.json'), 'utf8'))
  assert.deepEqual(pkg.dsh.profile.bundles, ['existing', 'dsh-neural-studio'])
  assert.equal(pkg.dependencies.existing, '1.0.0')
  const backup = fs.readdirSync(f.profile).find(name => name.startsWith('package.json.bak-neural-'))
  assert.equal(fs.readFileSync(path.join(f.profile, backup), 'utf8'), f.original)
  assert.equal(fs.readFileSync(path.join(f.home, '.credentials.yaml'), 'utf8'), 'keep my credentials')
  assert.equal(fs.readFileSync(path.join(f.home, 'neural-studio', 'note.md'), 'utf8'), 'keep my notes')
})

test('reinstall keeps the previous plugin backup and unregistering preserves user notes', t => {
  const f = fixture(t)
  assert.equal(f.run().status, 0)
  fs.writeFileSync(path.join(f.destination, 'old-marker.txt'), 'previous version')
  const again = f.run()
  assert.equal(again.status, 0, again.stderr)
  const pluginsDir = path.dirname(f.destination)
  const old = fs.readdirSync(pluginsDir).find(name => name.startsWith('.dsh-neural-studio-backup-'))
  assert.equal(fs.readFileSync(path.join(pluginsDir, old, 'old-marker.txt'), 'utf8'), 'previous version')
  const result = f.run('--uninstall')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(fs.existsSync(f.destination), false)
  assert.equal(fs.existsSync(path.join(f.profile, 'node_modules', 'dsh-neural-studio')), false)
  const pkg = JSON.parse(fs.readFileSync(path.join(f.profile, 'package.json'), 'utf8'))
  assert.equal(pkg.dependencies['dsh-neural-studio'], undefined)
  assert.deepEqual(pkg.dsh.profile.bundles, ['existing'])
  assert.equal(fs.readFileSync(path.join(f.home, 'neural-studio', 'note.md'), 'utf8'), 'keep my notes')
})

test('invalid profiles and occupied non-link entries are rejected before installation', t => {
  const f = fixture(t)
  const pkgPath = path.join(f.profile, 'package.json')
  fs.writeFileSync(pkgPath, '{invalid')
  assert.notEqual(f.run().status, 0)
  assert.equal(fs.existsSync(path.dirname(f.destination)), false)
  fs.writeFileSync(pkgPath, f.original)
  const occupied = path.join(f.profile, 'node_modules', 'dsh-neural-studio')
  fs.mkdirSync(occupied, { recursive: true })
  fs.writeFileSync(path.join(occupied, 'keep.txt'), 'keep this directory')
  assert.notEqual(f.run().status, 0)
  assert.equal(fs.existsSync(path.dirname(f.destination)), false)
  assert.equal(fs.readFileSync(pkgPath, 'utf8'), f.original)
  assert.equal(fs.readFileSync(path.join(occupied, 'keep.txt'), 'utf8'), 'keep this directory')
})

test('installer honors DSH_HOME and can run again from the installed package', t => {
  const f = fixture(t)
  const result = spawnSync(process.execPath, [path.join(f.source, 'install.mjs')], { env: { ...process.env, DSH_HOME: f.home }, encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  const installed = spawnSync(process.execPath, [path.join(f.destination, 'install.mjs'), '--dsh-root', f.home], { encoding: 'utf8' })
  assert.equal(installed.status, 0, installed.stderr)
  assert.equal(fs.readdirSync(path.dirname(f.destination)).filter(name => name.startsWith('.dsh-neural-studio-backup-')).length, 0)
})
