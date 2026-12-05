// Phase 1 acceptance test: spawns the sidecar on an isolated port and exercises
// both data modes, the item detail path, the WebSocket feed, and the read guard.

import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import WebSocket from 'ws'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = 18791
const base = `http://127.0.0.1:${PORT}`

const failures = []
const check = (name, ok, detail) => {
  if (ok) console.log(`  ok   ${name}`)
  else {
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`)
    failures.push(name)
  }
}

async function json(path, init) {
  const response = await fetch(`${base}${path}`, init)
  const text = await response.text()
  let body
  try {
    body = JSON.parse(text)
  } catch {
    body = text
  }
  return { status: response.status, body }
}

const server = spawn(process.execPath, [join(root, 'server', 'index.ts')], {
  cwd: root,
  env: { ...process.env, PANEL_PORT: String(PORT), PANEL_MODE: 'mock' },
  stdio: ['ignore', 'pipe', 'pipe'],
})
let serverLog = ''
server.stdout.on('data', chunk => { serverLog += chunk })
server.stderr.on('data', chunk => { serverLog += chunk })

async function waitFor(predicate, timeoutMs = 20000) {
  const started = Date.now()
  while (Date.now() - started < timeoutMs) {
    try {
      if (await predicate()) return true
    } catch { /* retry */ }
    await sleep(250)
  }
  return false
}

try {
  const up = await waitFor(async () => (await json('/api/health')).status === 200)
  check('sidecar boots', up, serverLog.slice(0, 400))
  if (!up) throw new Error('server did not start')

  /* ---- health + guard -------------------------------------------------- */
  const health = await json('/api/health')
  check('health ok', health.body.ok === true)
  check('mock mode active', health.body.mode === 'mock')
  check('guard exposes allowlist', Array.isArray(health.body.guard.allowRoots) && health.body.guard.allowRoots.length >= 2)

  /* ---- mock graph ------------------------------------------------------ */
  const mockGraph = await json('/api/graph')
  const stats = mockGraph.body.stats
  check('mock nodes >= 20', stats.nodes >= 20, JSON.stringify(stats))
  check('mock concepts >= 10', stats.concepts >= 10)
  check('mock links >= nodes', stats.links >= stats.nodes)
  check('mock mutual > 0', stats.mutual > 0)
  check('mock unexplored > 0', stats.unexplored > 0)
  check('five modules present', mockGraph.body.modules.length === 5)
  check('items carry no body in list payload', mockGraph.body.items.every(item => item.body === undefined))
  check('topConnected ranked', mockGraph.body.topConnected[0].degree >= mockGraph.body.topConnected.at(-1).degree)
  check('unexplored frontier listed', Array.isArray(mockGraph.body.unexploredConcepts))

  /* ---- module filter + detail ----------------------------------------- */
  const works = await json('/api/items?module=works&limit=5')
  check('module filter returns works', works.body.items.length > 0 && works.body.items.every(item => item.module === 'works'))
  const target = works.body.items[0]
  const detail = await json(`/api/item/${encodeURIComponent(target.id)}`)
  check('detail includes body', typeof detail.body.body === 'string' && detail.body.body.length > 0)
  check('detail includes degree', typeof detail.body.degree === 'number')
  check('detail includes concept nodes', Array.isArray(detail.body.conceptNodes))

  const missing = await json('/api/item/does-not-exist')
  check('unknown id -> 404', missing.status === 404)

  /* ---- websocket ------------------------------------------------------- */
  const wsEvents = await new Promise((resolve) => {
    const received = []
    const socket = new WebSocket(`ws://127.0.0.1:${PORT}/ws`)
    const done = () => { try { socket.close() } catch { /* ignore */ } resolve(received) }
    socket.on('message', (raw) => {
      received.push(JSON.parse(String(raw)).type)
      if (received.includes('hello') && received.includes('graph')) done()
    })
    socket.on('error', done)
    setTimeout(done, 6000)
  })
  check('ws sends hello + graph', wsEvents.includes('hello') && wsEvents.includes('graph'), wsEvents.join(','))

  /* ---- real mode ------------------------------------------------------- */
  const switched = await json('/api/mode', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ mode: 'real' }),
  })
  check('mode switch -> real', switched.status === 200 && switched.body.mode === 'real')
  const realGraph = await json('/api/graph')
  const realStats = realGraph.body.stats
  check('real mode finds harness sessions', realStats.nodes >= 1, JSON.stringify(realStats))
  check('real mode lists dsh source', realGraph.body.sources.some(source => source.id === 'dsh' && source.count > 0))
  // No external Markdown folder is mounted right now (sessions only), so the
  // markdown source reports zero instead of inventing content.
  const markdownSource = realGraph.body.sources.find(source => source.id === 'markdown')
  check('markdown stays empty until a folder is mounted', !markdownSource || markdownSource.count === 0, JSON.stringify(markdownSource))
  const realSession = realGraph.body.items.find(item => item.kind === 'session')
  check('real session carries turn metrics', Boolean(realSession) && typeof realSession.metrics.turns === 'number')

  /* ---- random focus ---------------------------------------------------- */
  check('real mode opens on a focus item', Boolean(realGraph.body.focus?.itemId), JSON.stringify(realGraph.body.focus))
  const focusIsItem = realGraph.body.items.some(item => item.id === realGraph.body.focus?.itemId)
  check('focus points at a real item', focusIsItem)

  const picks = new Set()
  for (let i = 0; i < 8; i++) {
    const picked = await json('/api/focus/random', { method: 'POST' })
    if (picked.body.focus?.itemId) picks.add(picked.body.focus.itemId)
  }
  check('random focus varies across picks', picks.size >= 2, `distinct=${picks.size}`)

  const pinned = await json('/api/focus', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: realGraph.body.items[1].id }),
  })
  check('explicit focus accepted', pinned.body.focus?.reason === 'user')
  const afterReindex = await json('/api/reindex', { method: 'POST' })
  const keptFocus = await json('/api/graph')
  check('explicit focus survives reindex', keptFocus.body.focus?.itemId === realGraph.body.items[1].id, afterReindex.status)

  /* ---- read guard denials --------------------------------------------- */
  const audit = await json('/api/audit')
  check('real mode recorded guarded reads', audit.body.reads > 0, `reads=${audit.body.reads}`)
  check('audit log path inside project', String(audit.body.auditLog).includes('.cache'))
  check('no credential reads recorded', !JSON.stringify(audit.body.recent).match(/credentials|Cookies|roaming/i))

  const guardProbe = await json('/api/reindex', { method: 'POST' })
  check('reindex works', guardProbe.status === 200 && guardProbe.body.rev > 0)

  /* ---- bad input ------------------------------------------------------- */
  const badMode = await json('/api/mode', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ mode: 'nope' }),
  })
  check('invalid mode -> 400', badMode.status === 400)
} finally {
  server.kill()
  await sleep(300)
}

/* ---- ReadGuard unit checks (the adapter layer's only write-side risk) --- */
const { ReadGuard } = await import('../server/safety.ts')
const dshHome = 'D:\\Programs\\DeepseekHarnessData\\dsh'
const guard = new ReadGuard({
  allowRoots: [join(dshHome, 'storages')],
  denyNames: ['.credentials.yaml', 'Cookies'],
  denyGlobs: ['**/roaming/**', '**/Network/**'],
  auditLog: join(root, '.cache', 'test-access.log'),
})
const allowsWorkspace = guard.check(join(dshHome, 'storages', 'workspace.json')).ok
check('guard allows a whitelisted file', allowsWorkspace)
check('guard denies .credentials.yaml', guard.check(join(dshHome, '.credentials.yaml')).ok === false)
check('guard denies outside allowlist', guard.check(join(dshHome, 'sessions', 'x')).ok === false)
check('guard denies roaming', guard.check(join('D:\\Programs\\DeepseekHarnessData', 'roaming', 'dsh-desktop', 'Cookies')).ok === false)

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`)
  console.error(serverLog.slice(-2000))
  process.exit(1)
}
console.log('\nphase 1 acceptance: all checks passed')
process.exit(0)
