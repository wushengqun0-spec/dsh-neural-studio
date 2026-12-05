/** Shared data model for the sidecar panel. */

export type ModuleId = 'concepts' | 'works' | 'methods' | 'ideas' | 'drafts'

export type ItemKind = 'session' | 'markdown' | 'ingested'

/** Per-item numbers; every field is optional because each source learns different things. */
export interface ContentMetrics {
  chars?: number
  words?: number
  lines?: number
  headings?: number
  links?: number
  backlinks?: number
  turns?: number
  steps?: number
  toolCalls?: number
  llmMs?: number
  toolMs?: number
  decodeTokens?: number
  inputTokens?: number
  outputTokens?: number
  cacheReadTokens?: number
  contextTokens?: number
  contextWindow?: number
}

export interface ContentItem {
  id: string
  kind: ItemKind
  module: ModuleId
  title: string
  subtitle: string
  excerpt: string
  /** Full readable text when the source hands it over (projcache turn outline, markdown body). */
  body?: string
  createdAt: number
  updatedAt: number
  tags: string[]
  concepts: string[]
  metrics: ContentMetrics
  source: string
  /** Filesystem origin of a read-only source item (never written back). */
  path?: string
  sessionId?: string
  workspace?: string
  goal?: { objective: string; phase: string } | null
  model?: { provider: string; name: string } | null
  preset?: string | null
  status?: string
}

export interface ConceptNode {
  id: string
  label: string
  count: number
  module: 'concepts'
  items: string[]
}

export interface GraphEdge {
  id: string
  from: string
  to: string
  kind: 'item-concept' | 'item-item'
  weight: number
}

export interface GraphStats {
  /** Content nodes (items). */
  nodes: number
  /** Concept nodes. */
  concepts: number
  /** Every edge. */
  links: number
  /** Edges that join two content items (shared concept resonance). */
  mutual: number
  /** Concepts and items with degree <= 1. */
  unexplored: number
}

export interface ModuleSummary {
  id: ModuleId
  cn: string
  en: string
  count: number
  chars: number
  /** Mean degree of this module's items. */
  degree: number
  accent: string
}

export interface TopConnectedEntry {
  id: string
  title: string
  module: ModuleId
  degree: number
}

export interface TopConceptEntry {
  id: string
  label: string
  count: number
}

/** The item the panel opens on. */
export interface FocusPick {
  itemId: string
  title: string
  module: ModuleId
  reason: 'random' | 'user'
  at: number
}

export interface GraphPayload {
  rev: number
  mode: 'mock' | 'real'
  generatedAt: number
  stats: GraphStats
  modules: ModuleSummary[]
  items: ContentItem[]
  concepts: ConceptNode[]
  edges: GraphEdge[]
  topConnected: TopConnectedEntry[]
  topConcepts: TopConceptEntry[]
  /** Concepts that appear in exactly one item: the graph's unexplored frontier. */
  unexploredConcepts: TopConceptEntry[]
  /** Where the panel should start; a random pick unless the user chose one. */
  focus: FocusPick | null
  sources: { id: string; label: string; count: number; detail: string }[]
  warnings: string[]
  elapsedMs: number
}

export interface ItemDetail extends ContentItem {
  degree: number
  neighbors: { id: string; title: string; module: ModuleId; weight: number; kind: 'item' | 'concept' }[]
  related: { id: string; title: string; module: ModuleId; shared: string[] }[]
  conceptNodes: ConceptNode[]
}
