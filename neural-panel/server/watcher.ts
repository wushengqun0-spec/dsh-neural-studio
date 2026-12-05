/**
 * File watching: markdown roots plus the harness projection cache.
 *
 * Everything funnels into one debounce, and the store collapses concurrent
 * rebuilds, so a bulk edit produces one recomputation. The harness cache is
 * polled (cheap: ~20 files) because Windows file notifications for another
 * application's data directory are unreliable.
 */

import { join } from 'node:path'
import chokidar from 'chokidar'
import type { PanelStore } from './store.ts'

export interface WatcherHandle {
  close: () => Promise<void>
  watched: string[]
}

export function startWatcher(store: PanelStore, onChange: () => void): WatcherHandle {
  const config = store.config
  const watched: string[] = []
  const watchers: chokidar.FSWatcher[] = []
  let timer: NodeJS.Timeout | undefined

  const fire = () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      onChange()
    }, 400)
  }

  const markdownRoots = [...config.sources.markdown.roots, config.sources.ingested.dir]
  if (markdownRoots.length > 0) {
    const watcher = chokidar.watch(markdownRoots, {
      ignoreInitial: true,
      persistent: true,
      awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 100 },
      depth: 12,
    })
    watcher.on('all', fire)
    watchers.push(watcher)
    watched.push(...markdownRoots)
  }

  if (config.sources.dsh.enabled) {
    const cacheDir = join(config.sources.dsh.home, 'storages', 'session_projcache')
    const sessionsDir = join(config.sources.dsh.home, 'sessions')
    const watcher = chokidar.watch([cacheDir, sessionsDir], {
      ignoreInitial: true,
      persistent: true,
      usePolling: true,
      interval: 2000,
      depth: 3,
    })
    watcher.on('all', fire)
    watchers.push(watcher)
    watched.push(cacheDir, sessionsDir)
  }

  return {
    watched,
    async close() {
      if (timer) clearTimeout(timer)
      await Promise.all(watchers.map(watcher => watcher.close()))
    },
  }
}
