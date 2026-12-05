#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'

const plugin = 'dsh-neural-studio'
const source = path.dirname(fileURLToPath(import.meta.url))
const required = [
  'package.json', 'index.js', 'client.js', 'cordis.patch.yml',
  'lib/engine.js', 'lib/balance.js', 'skills/neural-studio/SKILL.md', 'web-dist/index.html',
]
const optionalFiles = ['README.md', 'install.mjs', 'install.ps1', 'uninstall.ps1']
const entryStat = target => {
  try { return fs.lstatSync(target) }
  catch (error) { if (error.code === 'ENOENT') return null; throw error }
}

function run() {
  let requestedRoot
  let uninstall = false
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--help') {
      console.log('node install.mjs [--dsh-root <DSH data directory>] [--uninstall]')
      console.log('Default: DSH_HOME, ~/.dsh, or Windows LOCALAPPDATA/DeepSeekHarness/dsh. Existing profiles are required.')
      return
    }
    if (args[i] === '--uninstall') uninstall = true
    else if (args[i] === '--dsh-root' && args[i + 1] && !args[i + 1].startsWith('--')) requestedRoot = args[++i]
    else throw new Error(`Unknown or incomplete argument: ${args[i]}`)
  }
  if (Number(process.versions.node.split('.')[0]) < 22) throw new Error('Node.js >= 22 is required')
  const defaultRoots = [path.join(os.homedir(), '.dsh')]
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    defaultRoots.push(path.join(process.env.LOCALAPPDATA, 'DeepSeekHarness', 'dsh'))
  }
  requestedRoot ||= process.env.DSH_HOME || defaultRoots.find(candidate => fs.existsSync(path.join(candidate, 'profiles'))) || defaultRoots[0]
  if (!fs.existsSync(requestedRoot)) throw new Error(`DSH data directory not found: ${requestedRoot}; specify --dsh-root`)
  const root = fs.realpathSync(requestedRoot)
  const profilesRoot = path.join(root, 'profiles')
  if (!fs.existsSync(profilesRoot)) throw new Error(`DSH profiles not found: ${profilesRoot}`)
  const destination = path.join(root, 'plugins', plugin)
  const destStat = entryStat(destination)
  if (destStat && (!destStat.isDirectory() || destStat.isSymbolicLink())) {
    throw new Error(`Plugin destination must be a regular directory: ${destination}`)
  }
  const normalizedSource = fs.realpathSync(source)
  const sameSource = Boolean(destStat && fs.realpathSync(destination) === normalizedSource)
  if (!uninstall) {
    for (const rel of required) {
      if (!fs.statSync(path.join(source, rel)).isFile()) throw new Error(`Missing package file: ${rel}`)
    }
    // Copy only the runtime payload; neither development sources nor user data are installed.
    const relToSource = path.relative(normalizedSource, destination)
    if (!sameSource && relToSource && !relToSource.startsWith('..') && !path.isAbsolute(relToSource)) {
      throw new Error('DSH plugin destination cannot be nested inside the source runtime package')
    }
  }

  const plans = []
  for (const dir of fs.readdirSync(profilesRoot, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue
    const profile = path.join(profilesRoot, dir.name)
    const pkgPath = path.join(profile, 'package.json')
    if (!fs.existsSync(pkgPath)) continue
    const raw = fs.readFileSync(pkgPath, 'utf8')
    const pkg = JSON.parse(raw.replace(/^\uFEFF/, ''))
    if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg)) throw new Error(`Invalid profile: ${pkgPath}`)
    if (pkg.dependencies != null && (typeof pkg.dependencies !== 'object' || Array.isArray(pkg.dependencies))) {
      throw new Error(`Invalid profile dependencies: ${pkgPath}`)
    }
    const profileConfig = pkg.dsh?.profile
    if (profileConfig?.bundles != null && !Array.isArray(profileConfig.bundles)) {
      throw new Error(`Invalid profile bundles: ${pkgPath}`)
    }
    const link = path.join(profile, 'node_modules', plugin)
    const linkStat = entryStat(link)
    if (linkStat) {
      if (!linkStat.isSymbolicLink()) throw new Error(`Existing plugin entry is not a link; move it aside first: ${link}`)
      const target = path.resolve(path.dirname(link), fs.readlinkSync(link))
      if (target !== destination) throw new Error(`Existing plugin link points elsewhere: ${link}`)
    }
    if (uninstall) {
      if (pkg.dependencies) delete pkg.dependencies[plugin]
    } else {
      pkg.dependencies ??= {}
      pkg.dependencies[plugin] = `file:../../plugins/${plugin}`
    }
    if (Array.isArray(profileConfig?.bundles)) {
      profileConfig.bundles = profileConfig.bundles.filter(id => id !== plugin)
      if (!uninstall) profileConfig.bundles.push(plugin)
    }
    plans.push({ pkgPath, pkg, link, hasLink: Boolean(linkStat) })
  }
  if (!plans.length) throw new Error(`No profiles containing package.json found in ${profilesRoot}`)

  const stamp = `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.pid}`
  const pluginsDir = path.dirname(destination)
  fs.mkdirSync(pluginsDir, { recursive: true })
  for (const plan of plans) {
    const backup = `${plan.pkgPath}.bak-neural-${stamp}`
    fs.copyFileSync(plan.pkgPath, backup, fs.constants.COPYFILE_EXCL)
    console.log(`Profile backup: ${backup}`)
  }

  if (!uninstall && !sameSource) {
    const stage = path.join(pluginsDir, `.${plugin}-stage-${stamp}`)
    fs.mkdirSync(stage)
    for (const rel of [...required.filter(rel => !rel.includes('/')), ...optionalFiles]) {
      if (fs.existsSync(path.join(source, rel))) fs.copyFileSync(path.join(source, rel), path.join(stage, rel))
    }
    for (const dir of ['lib', 'skills', 'web-dist']) fs.cpSync(path.join(source, dir), path.join(stage, dir), { recursive: true })
    if (destStat) {
      const backup = path.join(pluginsDir, `.${plugin}-backup-${stamp}`)
      fs.renameSync(destination, backup)
      console.log(`Previous plugin backup: ${backup}`)
      try { fs.renameSync(stage, destination) }
      catch (error) { fs.renameSync(backup, destination); throw error }
    } else fs.renameSync(stage, destination)
  }

  for (const plan of plans) {
    if (plan.hasLink) fs.unlinkSync(plan.link)
    if (!uninstall) {
      fs.mkdirSync(path.dirname(plan.link), { recursive: true })
      fs.symlinkSync(destination, plan.link, process.platform === 'win32' ? 'junction' : 'dir')
    }
    fs.writeFileSync(plan.pkgPath, `${JSON.stringify(plan.pkg, null, 2)}\n`, 'utf8')
    console.log(`${uninstall ? 'Unregistered' : 'Registered'}: ${path.dirname(plan.pkgPath)}`)
  }
  if (uninstall && destStat) {
    const backup = path.join(pluginsDir, `.${plugin}-uninstalled-${stamp}`)
    fs.renameSync(destination, backup)
    console.log(`Removed plugin retained as backup: ${backup}`)
  }
  console.log(`${uninstall ? 'Uninstalled' : 'Installed'}: ${destination}`)
  console.log(`User notes preserved: ${path.join(root, 'neural-studio')}`)
  console.log('Fully quit and restart DeepSeek Harness to apply the change.')
}

try { run() }
catch (error) { console.error(`Installation failed: ${error.message}`); process.exitCode = 1 }
