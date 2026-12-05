/**
 * Graph assembly: content items + concept layer -> nodes, edges, four global
 * metrics, per-module summaries and the two ranking lists the panel shows.
 *
 * Edge model
 *   item -> concept  weight 1        (the item mentions/owns the concept)
 *   item -> item     weight = shared concept count, only when >= threshold,
 *                    capped by `graph.itemItemLimit` so the picture stays readable.
 */

import type {
  ConceptNode, ContentItem, FocusPick, GraphEdge, GraphPayload, GraphStats, ModuleId, ModuleSummary,
  TopConceptEntry, TopConnectedEntry,
} from '../types.ts'
import type { Config } from '../config.ts'

const MODULES: { id: ModuleId; cn: string; en: string; accent: string }[] = [
  { id: 'concepts', cn: '概念网络', en: 'CONCEPTS', accent: '#c9b8ff' },
  { id: 'works', cn: '作品库', en: 'WORKS', accent: '#e9d9c3' },
  { id: 'methods', cn: '方法库', en: 'METHODS', accent: '#a8e6c9' },
  { id: 'ideas', cn: '选题池', en: 'IDEAS', accent: '#ffd08a' },
  { id: 'drafts', cn: '创作台', en: 'DRAFTS', accent: '#9fd0ff' },
]

export interface BuildInput {
  items: ContentItem[]
  mode: 'mock' | 'real'
  config: Config
  sources: GraphPayload['sources']
  warnings: string[]
  startedAt: number
}

export function buildGraph(input: BuildInput): GraphPayload {
  const items = dedupe(input.items)
  const byId = new Map(items.map(item => [item.id, item]))

  const conceptMap = new Map<string, { label: string; items: string[]; count: number }>()
  for (const item of items) {
    for (const label of item.concepts) {
      if (label.length < 2) continue
      const key = label.toLowerCase()
      const entry = conceptMap.get(key) ?? { label, items: [], count: 0 }
      if (!entry.items.includes(item.id)) entry.items.push(item.id)
      entry.count += 1
      conceptMap.set(key, entry)
    }
  }

  const edges: GraphEdge[] = []
  const degree = new Map<string, number>()
  const bump = (id: string, by = 1) => degree.set(id, (degree.get(id) ?? 0) + by)

  const concepts: ConceptNode[] = []
  for (const [key, entry] of conceptMap) {
    const id = `c:${key}`
    // A concept only becomes a drawn node once a second item corroborates it;
    // single-mention concepts stay out of the picture and feed the frontier list.
    if (entry.items.length < 2) continue
    concepts.push({ id, label: entry.label, count: entry.count, module: 'concepts', items: entry.items })
    for (const itemId of entry.items) {
      edges.push({ id: `${itemId}->${id}`, from: itemId, to: id, kind: 'item-concept', weight: 1 })
      bump(itemId)
      bump(id)
    }
  }

  // Item-to-item resonance from shared concepts.
  const pairCounts = new Map<string, { a: string; b: string; shared: number }>()
  for (const [key, entry] of conceptMap) {
    const ids = entry.items
    if (ids.length < 2) continue
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const [a, b] = ids[i]! < ids[j]! ? [ids[i]!, ids[j]!] : [ids[j]!, ids[i]!]
        const pairKey = `${a}|${b}`
        const row = pairCounts.get(pairKey) ?? { a, b, shared: 0 }
        row.shared += 1
        pairCounts.set(pairKey, row)
        void key
      }
    }
  }
  const resonance = [...pairCounts.values()]
    .filter(row => row.shared >= input.config.graph.itemLinkThreshold)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, input.config.graph.itemItemLimit)
  for (const row of resonance) {
    edges.push({ id: `${row.a}~${row.b}`, from: row.a, to: row.b, kind: 'item-item', weight: row.shared })
    bump(row.a, row.shared)
    bump(row.b, row.shared)
  }

  // Frontier: an explicit tag that only one item carries, or an item that
  // resonates with nothing. Untagged n-gram hapax stay out of the count —
  // they are extraction noise, not debt.
  const tagDf = new Map<string, { label: string; items: number }>()
  for (const item of items) {
    for (const tag of item.tags) {
      const key = tag.toLowerCase()
      const row = tagDf.get(key) ?? { label: tag, items: 0 }
      row.items += 1
      tagDf.set(key, row)
    }
  }
  const singletonTags: TopConceptEntry[] = [...tagDf.entries()]
    .filter(([, row]) => row.items === 1)
    .map(([key, row]) => ({ id: `t:${key}`, label: row.label, count: 1 }))

  // Concepts that only ever reach two items never produce a resonance edge, so
  // they are the "mentioned once, never developed" part of the frontier.
  const weakConcepts: TopConceptEntry[] = concepts
    .filter(concept => concept.items.length <= 2)
    .map(concept => ({ id: concept.id, label: concept.label, count: concept.items.length }))

  const isolatedItems = items.filter(item => (degree.get(item.id) ?? 0) === 0)
  const stats: GraphStats = {
    nodes: items.length,
    concepts: concepts.length,
    links: edges.length,
    mutual: resonance.length,
    unexplored: singletonTags.length + weakConcepts.length + isolatedItems.length,
  }

  const modules: ModuleSummary[] = MODULES.map(meta => {
    const members = items.filter(item => item.module === meta.id)
    const chars = members.reduce((sum, item) => sum + (item.metrics.chars ?? 0), 0)
    if (meta.id === 'concepts') {
      // A concept is not a content item: its "degree" is how many items mention it.
      const total = concepts.reduce((sum, concept) => sum + concept.items.length, 0)
      return {
        id: meta.id,
        cn: meta.cn,
        en: meta.en,
        accent: meta.accent,
        count: concepts.length,
        chars,
        degree: concepts.length ? Number((total / concepts.length).toFixed(2)) : 0,
      }
    }
    const totalDegree = members.reduce((sum, item) => sum + (degree.get(item.id) ?? 0), 0)
    return {
      id: meta.id,
      cn: meta.cn,
      en: meta.en,
      accent: meta.accent,
      count: members.length,
      chars,
      degree: members.length ? Number((totalDegree / members.length).toFixed(2)) : 0,
    }
  })

  const topConnected: TopConnectedEntry[] = items
    .map(item => ({ id: item.id, title: item.title, module: item.module, degree: degree.get(item.id) ?? 0 }))
    .sort((a, b) => b.degree - a.degree)
    .slice(0, 10)

  const topConcepts: TopConceptEntry[] = concepts
    .map(concept => ({ id: concept.id, label: concept.label, count: concept.items.length }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, 14)

  return {
    rev: Date.now(),
    mode: input.mode,
    generatedAt: Date.now(),
    stats,
    modules,
    items: items.sort((a, b) => b.updatedAt - a.updatedAt),
    concepts: concepts.sort((a, b) => b.count - a.count),
    edges,
    topConnected,
    topConcepts,
    unexploredConcepts: [...singletonTags, ...weakConcepts]
      .sort((a, b) => a.label.localeCompare(b.label))
      .slice(0, 16),
    focus: null,
    sources: input.sources,
    warnings: input.warnings.slice(0, 20),
    elapsedMs: Date.now() - input.startedAt,
  }
}

function dedupe(items: ContentItem[]): ContentItem[] {
  const seen = new Map<string, ContentItem>()
  for (const item of items) {
    const existing = seen.get(item.id)
    if (!existing || existing.updatedAt < item.updatedAt) seen.set(item.id, item)
  }
  return [...seen.values()]
}

export function moduleMeta(id: ModuleId): { cn: string; en: string; accent: string } {
  const found = MODULES.find(meta => meta.id === id)
  return found ? { cn: found.cn, en: found.en, accent: found.accent } : { cn: id, en: id.toUpperCase(), accent: '#ffffff' }
}

export const MODULE_ORDER: ModuleId[] = MODULES.map(meta => meta.id)
