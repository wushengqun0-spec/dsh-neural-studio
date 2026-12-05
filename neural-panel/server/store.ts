/**
 * Panel state: which mode is active, the current graph, and the change feed.
 *
 * Rebuilds are serialized (one in flight at a time, at most one queued), so a
 * burst of file events collapses into a single recomputation instead of
 * thrashing the read guard.
 */

import { EventEmitter } from 'node:events'
import { randomInt } from 'node:crypto'
import { join } from 'node:path'
import type { Config } from './config.ts'
import { cachePath } from './config.ts'
import { ReadGuard } from './safety.ts'
import type { ContentItem, FocusPick, GraphPayload, ItemDetail } from './types.ts'
import { buildMockItems } from './adapters/mock.ts'
import { readDshSource } from './adapters/dsh.ts'
import { readMarkdownSource } from './adapters/markdown.ts'
import { buildGraph } from './graph/build.ts'

export type PanelMode = 'mock' | 'real'

export class PanelStore extends EventEmitter {
  readonly config: Config
  readonly guard: ReadGuard
  private mode: PanelMode
  private graph: GraphPayload
  private building: Promise<GraphPayload> | null = null
  private queued = false
  private focus: FocusPick | null = null
  lastError: string | null = null

  constructor(config: Config) {
    super()
    this.config = config
    this.mode = config.mode
    const dshHome = config.sources.dsh.home
    this.guard = new ReadGuard({
      allowRoots: [
        // Harness: only the two read-only subtrees we actually parse.
        join(dshHome, 'storages'),
        join(dshHome, 'sessions'),
        ...config.sources.markdown.roots,
        config.sources.ingested.dir,
      ],
      denyNames: [...config.privacy.denyNames, ...defaultDeniedNames],
      denyGlobs: [...config.privacy.denyGlobs, ...defaultDeniedGlobs],
      auditLog: cachePath('access.log'),
      auditMemory: 300,
    })
    this.graph = this.emptyGraph()
  }

  private emptyGraph(): GraphPayload {
    return {
      rev: 0,
      mode: this.mode,
      generatedAt: Date.now(),
      stats: { nodes: 0, concepts: 0, links: 0, mutual: 0, unexplored: 0 },
      modules: [],
      items: [],
      concepts: [],
      edges: [],
      topConnected: [],
      topConcepts: [],
      unexploredConcepts: [],
      focus: null,
      sources: [],
      warnings: [],
      elapsedMs: 0,
    }
  }

  get currentMode(): PanelMode {
    return this.mode
  }

  get current(): GraphPayload {
    return this.graph
  }

  get currentFocus(): FocusPick | null {
    return this.focus
  }

  /**
   * Pick the item the panel opens on.
   * Only items with real text are eligible, and items that already resonate
   * with another item are preferred so the first screen is never a dead end.
   */
  pickFocus(reason: 'random' | 'user' = 'random'): FocusPick | null {
    const eligible = this.graph.items.filter(item => (item.body?.length ?? item.excerpt.length) >= 40)
    if (eligible.length === 0) return null
    let pool = eligible
    if (this.config.focus.preferConnected) {
      const connected = new Set<string>()
      for (const edge of this.graph.edges) {
        if (edge.kind !== 'item-item') continue
        connected.add(edge.from)
        connected.add(edge.to)
      }
      const preferred = eligible.filter(item => connected.has(item.id))
      if (preferred.length > 0) pool = preferred
    }
    const item = pool[randomInt(0, pool.length)]!
    this.focus = { itemId: item.id, title: item.title, module: item.module, reason, at: Date.now() }
    this.graph.focus = this.focus
    return this.focus
  }

  /** Explicit selection from the UI keeps the same item across rebuilds. */
  setFocus(id: string): FocusPick | null {
    const item = this.graph.items.find(entry => entry.id === id)
    if (!item) return null
    this.focus = { itemId: item.id, title: item.title, module: item.module, reason: 'user', at: Date.now() }
    this.graph.focus = this.focus
    return this.focus
  }

  setMode(mode: PanelMode): Promise<GraphPayload> {
    if (this.mode === mode && this.graph.rev > 0) return Promise.resolve(this.graph)
    this.mode = mode
    return this.rebuild(`mode:${mode}`)
  }

  /** Serialized rebuild; a call during a build schedules exactly one more. */
  rebuild(reason = 'manual'): Promise<GraphPayload> {
    if (this.building) {
      this.queued = true
      return this.building
    }
    this.building = this.runBuild(reason).finally(() => {
      this.building = null
      if (this.queued) {
        this.queued = false
        void this.rebuild('queued')
      }
    })
    return this.building
  }

  private async runBuild(reason: string): Promise<GraphPayload> {
    const startedAt = Date.now()
    const items: ContentItem[] = []
    const warnings: string[] = []
    const sources: GraphPayload['sources'] = []

    if (this.mode === 'mock') {
      const mockItems = buildMockItems(this.config)
      items.push(...mockItems)
      sources.push({ id: 'mock', label: '演示数据 Mock', count: mockItems.length, detail: '内置语料 · 固定种子' })
    } else {
      if (this.config.sources.dsh.enabled) {
        try {
          const dsh = readDshSource(this.config, this.guard)
          items.push(...dsh.items)
          warnings.push(...dsh.warnings)
          sources.push({ id: 'dsh', label: 'DeepSeek Harness', count: dsh.items.length, detail: dsh.detail })
        } catch (error) {
          warnings.push(`dsh: ${(error as Error).message}`)
        }
      }
      try {
        const md = readMarkdownSource(
          {
            ...this.config,
            sources: {
              ...this.config.sources,
              markdown: {
                ...this.config.sources.markdown,
                roots: [...this.config.sources.markdown.roots, this.config.sources.ingested.dir],
              },
            },
          },
          this.guard,
        )
        for (const item of md.items) {
          if (item.path && item.path.startsWith(this.config.sources.ingested.dir)) {
            item.kind = 'ingested'
            item.source = 'ingested'
          }
          items.push(item)
        }
        warnings.push(...md.warnings)
        sources.push({
          id: 'markdown',
          label: '本地 Markdown',
          count: md.items.length,
          detail: md.detail,
        })
      } catch (error) {
        warnings.push(`markdown: ${(error as Error).message}`)
      }
    }

    const graph = buildGraph({
      items: disambiguateTitles(items),
      mode: this.mode,
      config: this.config,
      sources,
      warnings,
      startedAt,
    })
    graph.rev = startedAt
    this.graph = graph
    // Keep a still-valid focus across rebuilds so a file change never yanks the
    // panel to a different item; pick a fresh one only when it disappeared.
    if (this.config.focus.mode === 'random') {
      const surviving = this.focus ? graph.items.find(item => item.id === this.focus!.itemId) : undefined
      if (surviving) this.focus = { ...this.focus!, title: surviving.title, module: surviving.module }
      else this.focus = this.pickFocus('random')
    } else {
      this.focus = null
    }
    graph.focus = this.focus
    this.lastError = warnings[0] ?? null
    this.emit('graph', { graph, reason })
    return graph
  }

  detail(id: string): ItemDetail | null {
    const item = this.graph.items.find(entry => entry.id === id)
    if (!item) return null
    const edges = this.graph.edges.filter(edge => edge.from === id || edge.to === id)
    const conceptIds = new Set(item.concepts.map(label => `c:${label.toLowerCase()}`))
    const neighbors: ItemDetail['neighbors'] = []
    for (const edge of edges) {
      const otherId = edge.from === id ? edge.to : edge.from
      const concept = this.graph.concepts.find(node => node.id === otherId)
      const other = this.graph.items.find(node => node.id === otherId)
      if (concept) neighbors.push({ id: concept.id, title: concept.label, module: 'concepts', weight: edge.weight, kind: 'concept' })
      else if (other) neighbors.push({ id: other.id, title: other.title, module: other.module, weight: edge.weight, kind: 'item' })
    }
    const related = this.graph.items
      .filter(other => other.id !== id)
      .map((other) => {
        const shared = other.concepts.filter(label => conceptIds.has(`c:${label.toLowerCase()}`))
        return { id: other.id, title: other.title, module: other.module, shared }
      })
      .filter(row => row.shared.length > 0)
      .sort((a, b) => b.shared.length - a.shared.length)
      .slice(0, 6)

    return {
      ...item,
      degree: edges.length,
      neighbors: neighbors.sort((a, b) => b.weight - a.weight).slice(0, 12),
      related,
      conceptNodes: this.graph.concepts.filter(node => conceptIds.has(node.id)),
    }
  }

  /** Compact payload for the browser: bodies stay behind /api/item/:id. */
  listPayload(): GraphPayload {
    return {
      ...this.graph,
      items: this.graph.items.map(item => ({ ...item, body: undefined })),
    }
  }
}

/**
 * Sessions that never earned a real title all fall back to the same prompt
 * prefix. Two identical rows in a list are unusable, so duplicates keep a short
 * session suffix.
 */
function disambiguateTitles(items: ContentItem[]): ContentItem[] {
  const counts = new Map<string, number>()
  for (const item of items) counts.set(item.title, (counts.get(item.title) ?? 0) + 1)
  for (const item of items) {
    if ((counts.get(item.title) ?? 0) > 1) {
      const suffix = item.sessionId?.slice(-4) ?? item.id.slice(-4)
      item.title = `${item.title} · ${suffix}`
    }
  }
  return items
}

const defaultDeniedNames = [  '.credentials', '.credentials.yaml', '.env', '.env.local', 'id_rsa', 'id_ed25519',
  'Cookies', 'Cookies-journal', 'Login Data', 'Local State', 'Preferences',
  '.netrc', 'auth.json', 'token.json', 'secrets.json',
]

const defaultDeniedGlobs = [
  '**/roaming/**',
  '**/Network/**',
  '**/Local Storage/**',
  '**/Session Storage/**',
  '**/blob_storage/**',
  '**/.credentials*',
  '**/*.key',
  '**/*.pem',
  '**/*.p12',
  '**/.env*',
]
