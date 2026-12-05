/**
 * DeepSeek Harness adapter — read-only.
 *
 * Primary source is the harness' own session projection cache
 * (`storages/session_projcache/sessions/*.json`): it already flattens a session
 * into title, per-turn prompt/response text, session statistics, token usage,
 * goal and model selection. That makes the panel fast and dependency-free.
 *
 * The compressed event log (`sessions/**\/session.v4.jsonl.zstd`, 600+ concatenated
 * zstd frames) is deliberately NOT the default: it needs a real multi-frame
 * decoder and buys only event-level detail. `sources.dsh.deep` is the switch we
 * will wire in a later phase.
 */

import { basename, join } from 'node:path'
import type { ContentItem } from '../types.ts'
import type { Config } from '../config.ts'
import type { ReadGuard } from '../safety.ts'
import { classifyModule } from '../classify.ts'
import { extractExplicitTags, selectConcepts, summarize } from '../graph/concepts.ts'

interface WorkspaceRow {
  path?: string
  title?: string
  sessionIds?: string[]
  updatedAt?: string
}

interface ProjCacheRow {
  ver?: number
  seq?: number
  val?: unknown
}

interface ProjCacheFile {
  version?: number
  record?: {
    identity?: { createdAt?: number; cwd?: string }
    rows?: Record<string, ProjCacheRow>
  }
}

export interface DshSourceResult {
  items: ContentItem[]
  warnings: string[]
  detail: string
}

function rowValue<T>(file: ProjCacheFile, key: string): T | undefined {
  return file.record?.rows?.[key]?.val as T | undefined
}

function sessionIdFromFile(fileName: string): string {
  const bare = basename(fileName).replace(/\.json$/i, '')
  return /^session-/.test(bare) ? bare : `session-${bare}`
}

const BODY_CHAR_BUDGET = 12_000
const TURN_CHAR_BUDGET = 1_400

/**
 * Session titles come from the harness' own title projection, which degrades to
 * the raw first prompt for short or unfinished sessions. A prompt is a terrible
 * label, so we prefer, in order: a title that does not read like an
 * instruction, the first heading of the last answer, the goal objective, and
 * only then the prompt itself. The full text always survives in `body`.
 */
function looksLikePrompt(text: string): boolean {
  return /^(你是|请你|帮我|给我|现在|继续|用|把|从|根据)/.test(text) || /[。！？]/.test(text.slice(0, 24))
}

function clampTitle(text: string, limit = 34): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= limit) return flat
  return `${flat.slice(0, limit).replace(/[，。、：；,.!?！？:;\s]+$/, '')}…`
}

function fromHeading(text: string | undefined): string {
  if (!text) return ''
  const match = /^#{1,4}\s+(.{2,60})$/m.exec(text)
  return match?.[1]?.trim() ?? ''
}

function cleanTitle(input: {
  title?: string
  lastResponse?: string
  objective?: string
  firstPrompt?: string
  sessionId: string
}): string {
  const candidates = [
    input.title && !looksLikePrompt(input.title) ? input.title : '',
    fromHeading(input.lastResponse),
    input.objective ?? '',
    input.title ?? '',
    input.firstPrompt ?? '',
  ]
  for (const candidate of candidates) {
    const clean = candidate.replace(/\s+/g, ' ').trim()
    if (clean.length >= 2) return clampTitle(clean)
  }
  return `未命名会话 · ${input.sessionId.slice(-6)}`
}

export function readDshSource(config: Config, guard: ReadGuard): DshSourceResult {
  const warnings: string[] = []
  const items: ContentItem[] = []
  const home = config.sources.dsh.home

  const workspaceBySession = new Map<string, { title: string; path: string }>()
  try {
    const registry = guard.readJson<{ tables?: { workspaces?: Record<string, WorkspaceRow> } }>(
      join(home, 'storages', 'workspace.json'),
    )
    for (const workspace of Object.values(registry.tables?.workspaces ?? {})) {
      for (const sessionId of workspace.sessionIds ?? []) {
        workspaceBySession.set(sessionId, { title: workspace.title ?? 'workspace', path: workspace.path ?? '' })
      }
    }
  } catch (error) {
    warnings.push(`workspace.json: ${(error as Error).message}`)
  }

  const cacheDir = join(home, 'storages', 'session_projcache', 'sessions')
  let files: ReturnType<ReadGuard['list']> = []
  try {
    files = guard.list(cacheDir)
  } catch (error) {
    warnings.push(`session_projcache: ${(error as Error).message}`)
  }

  const slice = files
    .filter(entry => !entry.dir && entry.name.toLowerCase().endsWith('.json'))
    .sort((a, b) => b.mtimeMs - a.mtimeMs)
    .slice(0, config.sources.dsh.maxSessions)

  for (const file of slice) {
    let parsed: ProjCacheFile
    try {
      parsed = guard.readJson<ProjCacheFile>(file.path)
    } catch (error) {
      warnings.push(`${file.name}: ${(error as Error).message}`)
      continue
    }
    try {
      const item = toItem(parsed, file.name, file.mtimeMs, workspaceBySession, config)
      if (item) items.push(item)
    } catch (error) {
      warnings.push(`${file.name}: ${(error as Error).message}`)
    }
  }

  const detail = `${items.length} 会话 · ${new Set(items.map(item => item.workspace).filter(Boolean)).size} 工作区`
  return { items, warnings, detail }
}

function toItem(
  file: ProjCacheFile,
  fileName: string,
  mtimeMs: number,
  workspaceBySession: Map<string, { title: string; path: string }>,
  config: Config,
): ContentItem | null {
  const sessionId = sessionIdFromFile(fileName)
  const title = rowValue<string>(file, 'title')
  const outline = rowValue<{ turns?: { prompt?: string; response?: string }[]; draft?: string }>(file, 'turnOutline')
  const turns = outline?.turns ?? []
  if (!title && turns.length === 0) return null

  const stats = rowValue<{
    turns?: number; steps?: number; llmMs?: number; toolMs?: number; decodeTokens?: number
  }>(file, 'sessionStats')
  const usage = rowValue<{
    totals?: { uncachedInputTokens?: number; outputTokens?: number; cacheReadTokens?: number; cacheWriteTokens?: number }
  }>(file, 'tokenUsage')
  const pressure = rowValue<{ surfaceTokens?: number; contextWindow?: number }>(file, 'contextPressure')
  const goalRow = rowValue<{ current?: { goal?: { objective?: string; phase?: string } } }>(file, 'goal')
  const model = rowValue<{ lastUsed?: { provider?: string; model?: string } }>(file, 'modelSelection')
  const preset = rowValue<string>(file, 'agentPreset')
  const cwd = rowValue<string>(file, 'workingDirectory') ?? file.record?.identity?.cwd ?? ''
  const listMeta = rowValue<{ lastPromptAt?: number; blank?: boolean }>(file, 'sessionListMetadata')

  const body = turns
    .map(turn => `问：${(turn.prompt ?? '').slice(0, TURN_CHAR_BUDGET)}\n答：${(turn.response ?? '').slice(0, TURN_CHAR_BUDGET)}`)
    .join('\n\n')
    .slice(0, BODY_CHAR_BUDGET)

  const createdAt = file.record?.identity?.createdAt ?? mtimeMs
  const updatedAt = listMeta?.lastPromptAt ?? mtimeMs
  const explicit = extractExplicitTags(body)
  const tags = [...new Set(explicit)].slice(0, 12)
  const displayTitle = cleanTitle({
    title,
    lastResponse: turns[turns.length - 1]?.response,
    objective: goalRow?.current?.goal?.objective,
    firstPrompt: turns[0]?.prompt,
    sessionId,
  })
  // Only tag-like labels may become concepts by authority; a sentence would
  // otherwise turn into a 20-word "concept".
  const tagLike = /^[\p{L}\p{N}_+-]{2,12}$/u.test(displayTitle) && !looksLikePrompt(displayTitle)
  const authoritative = [...tags, ...(tagLike ? [displayTitle] : [])]
  const selection = selectConcepts(
    `${displayTitle}\n${body}`,
    [...new Set(authoritative)],
    config.graph.maxConceptsPerItem,
    config.graph.conceptMinCount,
  )

  const workspace = workspaceBySession.get(sessionId)
  const goalPhase = goalRow?.current?.goal?.phase ?? null
  const module = classifyModule(
    {
      kind: 'session',
      title: title ?? sessionId,
      tags,
      path: cwd,
      bodyChars: body.length,
      turns: stats?.turns ?? turns.length,
      goalPhase,
      updatedAt,
      hints: [preset ?? ''].filter(Boolean),
    },
    config.classify,
  )

  return {
    id: `s:${sessionId}`,
    kind: 'session',
    module,
    title: displayTitle,
    subtitle: `${stats?.turns ?? turns.length} 轮 · ${stats?.steps ?? 0} 步`,
    excerpt: summarize(turns[turns.length - 1]?.response ?? body),
    body,
    createdAt,
    updatedAt,
    tags,
    concepts: selection.picked.map(pick => pick.label),
    metrics: {
      chars: body.length,
      turns: stats?.turns ?? turns.length,
      steps: stats?.steps ?? 0,
      llmMs: stats?.llmMs ?? 0,
      toolMs: stats?.toolMs ?? 0,
      decodeTokens: stats?.decodeTokens ?? 0,
      inputTokens: usage?.totals?.uncachedInputTokens ?? 0,
      outputTokens: usage?.totals?.outputTokens ?? 0,
      cacheReadTokens: usage?.totals?.cacheReadTokens ?? 0,
      contextTokens: pressure?.surfaceTokens ?? 0,
      contextWindow: pressure?.contextWindow ?? 0,
    },
    source: 'dsh:projcache',
    path: cwd || undefined,
    sessionId,
    workspace: workspace?.title ?? (cwd ? basename(cwd) : undefined),
    goal: goalRow?.current?.goal?.objective
      ? { objective: goalRow.current.goal.objective, phase: goalRow.current.goal.phase ?? 'active' }
      : null,
    model: model?.lastUsed?.model
      ? { provider: model.lastUsed.provider ?? '', name: model.lastUsed.model }
      : null,
    preset: preset ?? null,
  }
}
