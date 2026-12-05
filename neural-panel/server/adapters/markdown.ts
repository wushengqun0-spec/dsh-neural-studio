/**
 * Local Markdown adapter: frontmatter, headings, #tags, [[wikilinks]].
 * Backlinks are resolved across the whole mounted set, so a note that is
 * referenced by three others reports `backlinks: 3` in the inspector.
 */

import { basename, extname, relative } from 'node:path'
import type { ContentItem } from '../types.ts'
import type { Config } from '../config.ts'
import type { ReadGuard } from '../safety.ts'
import { classifyModule, hintsFromFrontmatter } from '../classify.ts'
import { extractExplicitTags, selectConcepts, summarize } from '../graph/concepts.ts'

export interface MarkdownSourceResult {
  items: ContentItem[]
  warnings: string[]
  detail: string
}

/** Minimal YAML frontmatter: `key: value`, `key: [a, b]`, and `- item` lists. */
export function parseFrontmatter(text: string): { data: Record<string, unknown>; body: string } {
  if (!text.startsWith('---')) return { data: {}, body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: text }
  const block = text.slice(3, end)
  const body = text.slice(end + 4).replace(/^\r?\n/, '')
  const data: Record<string, unknown> = {}
  let currentKey: string | null = null
  const lists = new Map<string, string[]>()
  for (const rawLine of block.split(/\r?\n/)) {
    const line = rawLine.trimEnd()
    if (!line.trim() || line.trim().startsWith('#')) continue
    const listMatch = /^\s*-\s+(.*)$/.exec(line)
    if (listMatch && currentKey) {
      const values = lists.get(currentKey) ?? []
      values.push(listMatch[1]!.trim().replace(/^["']|["']$/g, ''))
      lists.set(currentKey, values)
      continue
    }
    const pair = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line)
    if (!pair) continue
    const key = pair[1]!
    const value = pair[2]!.trim()
    currentKey = key
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map(part => part.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
    } else if (value === '') {
      lists.set(key, [])
      data[key] = []
    } else {
      data[key] = value.replace(/^["']|["']$/g, '')
    }
  }
  for (const [key, values] of lists) {
    if (values.length > 0) data[key] = values
  }
  return { data, body }
}

function firstHeading(body: string): string | undefined {
  const match = /^#{1,3}\s+(.+)$/m.exec(body)
  return match?.[1]?.trim()
}

export function readMarkdownSource(config: Config, guard: ReadGuard): MarkdownSourceResult {
  const warnings: string[] = []
  const items: ContentItem[] = []
  const files: string[] = []

  for (const root of config.sources.markdown.roots) {
    if (guard.check(root).ok === false) {
      warnings.push(`markdown root skipped: ${root}`)
      continue
    }
    try {
      files.push(...guard.walk(root, { extensions: config.sources.markdown.extensions, maxFiles: config.sources.markdown.maxFiles }))
    } catch (error) {
      warnings.push(`${root}: ${(error as Error).message}`)
    }
  }

  const parsed: { path: string; data: Record<string, unknown>; body: string; mtime: number }[] = []
  for (const file of files) {
    try {
      const text = guard.readText(file)
      const { data, body } = parseFrontmatter(text)
      parsed.push({ path: file, data, body, mtime: Date.now() })
    } catch (error) {
      warnings.push(`${basename(file)}: ${(error as Error).message}`)
    }
  }

  // Wikilink resolution: title, then file name, then relative path.
  const byName = new Map<string, string>()
  for (const entry of parsed) {
    const name = basename(entry.path, extname(entry.path)).toLowerCase()
    byName.set(name, entry.path)
    const title = typeof entry.data.title === 'string' ? entry.data.title : firstHeading(entry.body)
    if (title) byName.set(title.toLowerCase(), entry.path)
  }

  const backlinks = new Map<string, number>()
  const outlinks = new Map<string, string[]>()
  for (const entry of parsed) {
    const links: string[] = []
    for (const match of entry.body.matchAll(/\[\[([^\]|#]{1,64})(?:[|#][^\]]*)?\]\]/g)) {
      const target = byName.get(match[1]!.trim().toLowerCase())
      if (!target || target === entry.path) continue
      links.push(target)
      backlinks.set(target, (backlinks.get(target) ?? 0) + 1)
    }
    outlinks.set(entry.path, links)
  }

  for (const entry of parsed) {
    try {
      const fm = entry.data
      const title = (typeof fm.title === 'string' && fm.title.trim())
        || firstHeading(entry.body)
        || basename(entry.path, extname(entry.path))
      const { hints } = hintsFromFrontmatter(fm)
      const fmTags = Array.isArray(fm.tags) ? fm.tags.map(String) : typeof fm.tags === 'string' ? fm.tags.split(/[,\s]+/) : []
      const tags = [...new Set([...fmTags.map(tag => tag.replace(/^#/, '')), ...extractExplicitTags(entry.body)])].slice(0, 16)
      // A title only acts as a concept when it is tag-like, never a sentence.
      const tagLike = /^[\p{L}\p{N}_+-]{2,12}$/u.test(title)
      const selection = selectConcepts(
        `${title}\n${entry.body}`,
        [...new Set([...tags, ...(tagLike ? [title] : [])])],
        config.graph.maxConceptsPerItem,
        config.graph.conceptMinCount,
      )
      const lines = entry.body.split('\n').length
      const headings = (entry.body.match(/^#{1,6}\s/gm) ?? []).length
      const module = classifyModule(
        {
          kind: 'markdown',
          title,
          tags,
          path: entry.path,
          bodyChars: entry.body.length,
          updatedAt: entry.mtime,
          hints,
        },
        config.classify,
      )
      const createdAt = Date.parse(String(fm.created ?? fm.date ?? '')) || entry.mtime
      items.push({
        id: `m:${relative(config.sources.markdown.roots[0] ?? '.', entry.path).replace(/\\/g, '/')}`,
        kind: 'markdown',
        module,
        title,
        subtitle: `${entry.body.length} 字 · ${outlinks.get(entry.path)?.length ?? 0} 链接`,
        excerpt: summarize(entry.body),
        body: entry.body,
        createdAt: Number.isNaN(createdAt) ? entry.mtime : createdAt,
        updatedAt: Number.isNaN(Date.parse(String(fm.updated ?? ''))) ? entry.mtime : Date.parse(String(fm.updated)),
        tags,
        concepts: selection.picked.map(pick => pick.label),
        metrics: {
          chars: entry.body.length,
          words: Math.round(entry.body.length / 1.7),
          lines,
          headings,
          links: outlinks.get(entry.path)?.length ?? 0,
          backlinks: backlinks.get(entry.path) ?? 0,
        },
        source: 'markdown',
        path: entry.path,
        status: typeof fm.status === 'string' ? fm.status : undefined,
      })
    } catch (error) {
      warnings.push(`${basename(entry.path)}: ${(error as Error).message}`)
    }
  }

  return {
    items,
    warnings,
    detail: `${items.length} 篇 · ${config.sources.markdown.roots.length} 个根目录`,
  }
}
