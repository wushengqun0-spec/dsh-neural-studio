/**
 * Headless entry points, used by the smoke test and by hand:
 *   node server/cli.ts index [mock|real]   build the graph, print the metrics
 *   node server/cli.ts audit               print what the read guard touched
 *   node server/cli.ts graph > g.json      dump the full payload
 */

import { loadConfig } from './config.ts'
import { PanelStore } from './store.ts'

const [command = 'index', modeArg] = process.argv.slice(2)
const config = loadConfig()
const store = new PanelStore(config)

if (command === 'audit') {
  const stats = store.guard.stats()
  process.stdout.write(`${JSON.stringify(stats, null, 2)}\n`)
  process.exit(0)
}

if (modeArg === 'mock' || modeArg === 'real') {
  await store.setMode(modeArg)
} else {
  const graph = await store.rebuild('cli')
  if (command === 'graph') {
    process.stdout.write(`${JSON.stringify(store.listPayload(), null, 2)}\n`)
    process.exit(0)
  }
  process.stdout.write(`${JSON.stringify({
    mode: graph.mode,
    stats: graph.stats,
    modules: graph.modules.map(module => ({ id: module.id, count: module.count, degree: module.degree })),
    sources: graph.sources,
    topConnected: graph.topConnected.slice(0, 5),
    topConcepts: graph.topConcepts.slice(0, 8),
    warnings: graph.warnings,
    elapsedMs: graph.elapsedMs,
  }, null, 2)}\n`)
  process.exit(0)
}

const graph = store.current
process.stdout.write(`${JSON.stringify({
  mode: graph.mode,
  stats: graph.stats,
  modules: graph.modules.map(module => ({ id: module.id, count: module.count, degree: module.degree })),
  sources: graph.sources,
  warnings: graph.warnings,
  elapsedMs: graph.elapsedMs,
}, null, 2)}\n`)
process.exit(0)
