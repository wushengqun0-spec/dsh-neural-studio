/**
 * Sidecar entry point.
 *
 * Binds 127.0.0.1 only. The first build runs before listen, so the first page
 * load never races an empty graph.
 */

import Fastify from 'fastify'
import { WebSocketServer } from 'ws'
import { loadConfig, cachePath } from './config.ts'
import { PanelStore } from './store.ts'
import { registerRoutes } from './routes.ts'
import { startWatcher } from './watcher.ts'

const config = loadConfig()
const store = new PanelStore(config)

const boot = await store.rebuild('boot')

const app = Fastify({ logger: false, bodyLimit: 4 * 1024 * 1024 })
registerRoutes(app, store)

await app.listen({ host: config.server.host, port: config.server.port })

const wss = new WebSocketServer({ server: app.server, path: '/ws' })

function broadcast(payload: unknown): void {
  const text = JSON.stringify(payload)
  for (const client of wss.clients) {
    if (client.readyState === 1) {
      try {
        client.send(text)
      } catch {
        // A slow client must not break the fan-out.
      }
    }
  }
}

wss.on('connection', (socket) => {
  socket.send(JSON.stringify({ type: 'hello', mode: store.currentMode, rev: store.current.rev, at: Date.now() }))
  socket.send(JSON.stringify({ type: 'graph', graph: store.listPayload() }))
})

store.on('graph', ({ graph, reason }: { graph: ReturnType<PanelStore['listPayload']>; reason: string }) => {
  broadcast({ type: 'graph', reason, graph: { ...graph, items: graph.items.map(item => ({ ...item, body: undefined })) } })
})
store.on('graph', ({ reason }: { reason: string }) => {
  broadcast({ type: 'stats', reason, stats: store.current.stats, rev: store.current.rev, elapsedMs: store.current.elapsedMs })
})

const watcher = startWatcher(store, () => {
  void store.rebuild('watch')
})

const url = `http://${config.server.host}:${config.server.port}`
process.stdout.write(
  `[neural-panel] ${url}  mode=${boot.mode}  nodes=${boot.stats.nodes}  concepts=${boot.stats.concepts}  links=${boot.stats.links}  ${boot.elapsedMs}ms\n`,
)
process.stdout.write(`[neural-panel] audit log: ${cachePath('access.log')}\n`)

let closing = false
async function shutdown(signal: string): Promise<void> {
  if (closing) return
  closing = true
  process.stdout.write(`[neural-panel] shutting down (${signal})\n`)
  try {
    await watcher.close()
  } catch { /* ignore */ }
  try {
    wss.close()
  } catch { /* ignore */ }
  try {
    await app.close()
  } catch { /* ignore */ }
  process.exit(0)
}

process.on('SIGINT', () => void shutdown('SIGINT'))
process.on('SIGTERM', () => void shutdown('SIGTERM'))
