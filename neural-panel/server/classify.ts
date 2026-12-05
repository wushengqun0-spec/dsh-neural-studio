/** Maps one content item to one of the five brain modules. Rules come from config.json. */

import type { ModuleId } from './types.ts'
import type { Config } from './config.ts'

export interface ClassifyProbe {
  kind: 'session' | 'markdown' | 'ingested'
  title: string
  tags: string[]
  path?: string
  bodyChars: number
  turns?: number
  goalPhase?: string | null
  updatedAt: number
  /** Frontmatter `type` / `status` / `category`, already lowercased. */
  hints: string[]
}

const DAY = 86_400_000

function matches(haystack: string, needles: string[]): boolean {
  const lower = haystack.toLowerCase()
  return needles.some(needle => needle.length > 0 && lower.includes(needle.toLowerCase()))
}

export function classifyModule(probe: ClassifyProbe, rules: Config['classify'], now = Date.now()): ModuleId {
  const hintText = `${probe.title} ${probe.tags.join(' ')} ${probe.path ?? ''} ${probe.hints.join(' ')}`

  // An explicit frontmatter/path hint always wins over heuristics.
  for (const hint of probe.hints) {
    if (['idea', 'ideas', '选题', '灵感', 'backlog'].includes(hint)) return 'ideas'
    if (['method', 'methods', 'template', 'prompt', '方法', '模板', 'sop'].includes(hint)) return 'methods'
    if (['work', 'works', 'published', 'final', '成品', '作品'].includes(hint)) return 'works'
    if (['draft', 'drafts', 'wip', '草稿'].includes(hint)) return 'drafts'
  }
  if (probe.path) {
    const segments = probe.path.replace(/\\/g, '/').toLowerCase().split('/')
    if (segments.includes('ideas') || segments.includes('inbox')) return 'ideas'
    if (segments.includes('methods') || segments.includes('templates')) return 'methods'
    if (segments.includes('works') || segments.includes('published')) return 'works'
    if (segments.includes('drafts')) return 'drafts'
  }

  if (matches(hintText, rules.methods)) return 'methods'
  if (matches(hintText, rules.ideas)) return 'ideas'
  if (matches(hintText, rules.works)) return 'works'
  if (matches(hintText, rules.drafts)) return 'drafts'

  if (probe.kind === 'session') {
    if (probe.goalPhase === 'complete') return 'works'
    if ((probe.turns ?? 0) <= 1) return 'ideas'
    const age = now - probe.updatedAt
    if (age < rules.recentDays * DAY) return 'drafts'
    return probe.bodyChars > 1500 ? 'works' : 'drafts'
  }

  if (probe.bodyChars < 400) return 'ideas'
  return 'works'
}

export interface MarkdownHints {
  hints: string[]
}

/** Read `type`/`status`/`category`/`tags` into lowercase hints. */
export function hintsFromFrontmatter(frontmatter: Record<string, unknown>): MarkdownHints {
  const hints: string[] = []
  for (const key of ['type', 'status', 'category', 'kind', 'stage']) {
    const value = frontmatter[key]
    if (typeof value === 'string') hints.push(value.toLowerCase().trim())
  }
  const tags = frontmatter.tags ?? frontmatter.tag
  if (Array.isArray(tags)) hints.push(...tags.map(tag => String(tag).toLowerCase()))
  else if (typeof tags === 'string') hints.push(...tags.split(/[,\s]+/).map(tag => tag.toLowerCase()))
  return { hints: hints.filter(Boolean) }
}
