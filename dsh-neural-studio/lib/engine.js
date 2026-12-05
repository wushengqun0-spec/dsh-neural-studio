/**
 * Zero-dependency ESM knowledge-graph engine for dsh-neural-studio.
 * Uses only Node.js built-in modules so DeepSeek Harness can load the plugin directly.
 */

import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { randomInt } from 'node:crypto'
import { homedir } from 'node:os'
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const DAY = 86_400_000

export const MODULES = [
  { id: 'concepts', cn: '概念网络', en: 'CONCEPTS', accent: '#c9b8ff' },
  { id: 'works', cn: '作品库', en: 'WORKS', accent: '#e9d9c3' },
  { id: 'methods', cn: '方法库', en: 'METHODS', accent: '#a8e6c9' },
  { id: 'ideas', cn: '选题池', en: 'IDEAS', accent: '#ffd08a' },
  { id: 'drafts', cn: '创作台', en: 'DRAFTS', accent: '#9fd0ff' },
]

export const MODULE_ORDER = MODULES.map(m => m.id)

export function moduleMeta(id) {
  const found = MODULES.find(m => m.id === id)
  return found ? { cn: found.cn, en: found.en, accent: found.accent } : { cn: id, en: String(id).toUpperCase(), accent: '#ffffff' }
}

const DEFAULT_DENY_NAMES = [
  '.credentials', '.credentials.yaml', '.env', '.env.local', 'id_rsa', 'id_ed25519',
  'Cookies', 'Cookies-journal', 'Login Data', 'Login Data For Account', 'Local State', 'Preferences',
  '.netrc', 'auth.json', 'token.json', 'secrets.json', 'session-cookie',
]

const DEFAULT_DENY_GLOBS = [
  '**/roaming/**', '**/Network/**', '**/Local Storage/**', '**/Session Storage/**',
  '**/blob_storage/**', '**/.credentials*', '**/*.key', '**/*.pem', '**/*.p12',
  '**/.env*', '**/updater/**', '**/ig5/**', '**/plugins/**', '**/dsh-runtimes/**',
]

const DEFAULT_CLASSIFY = {
  methods: ['模板', 'prompt', '流程', '方法', '清单', '方法论', 'workflow', 'template', 'sop'],
  ideas: ['选题', '灵感', 'idea', '待办', '想法', '点子', '脑洞'],
  works: ['作品', '成品', '发布', '成稿', '交付', 'published', 'final'],
  drafts: ['草稿', 'draft', '进行中', 'wip'],
  recentDays: 7,
}

/* -------------------- ReadGuard -------------------- */

function globToRegExp(glob) {
  const normalized = glob.replace(/\\/g, '/')
  let out = ''
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i]
    if (ch === '*') {
      if (normalized[i + 1] === '*') {
        i++
        if (normalized[i + 1] === '/') { i++; out += '(?:.*/)?' }
        else out += '.*'
      } else {
        out += '[^/]*'
      }
    } else if (ch === '?') {
      out += '[^/]'
    } else if ('\\^$.|+()[]{}'.includes(ch)) {
      out += `\\${ch}`
    } else {
      out += ch
    }
  }
  return new RegExp(`^${out}$`, 'i')
}

export class ReadGuard {
  constructor(options) {
    this.allowRoots = options.allowRoots.map(r => this.canonical(r))
    this.denyNames = new Set((options.denyNames ?? DEFAULT_DENY_NAMES).map(n => n.toLowerCase()))
    this.denyGlobs = (options.denyGlobs ?? DEFAULT_DENY_GLOBS).map(globToRegExp)
    this.auditLog = options.auditLog
    this.auditMemory = options.auditMemory ?? 200
    this.recent = []
    this.denials = 0
    this.reads = 0
    mkdirSync(dirname(this.auditLog), { recursive: true })
  }

  canonical(target) {
    const abs = resolve(target)
    try { return realpathSync.native(abs) } catch { return abs }
  }

  denyReason(canonicalPath) {
    const normalized = canonicalPath.replace(/\\/g, '/')
    const name = basename(canonicalPath).toLowerCase()
    if (this.denyNames.has(name)) return `denied name: ${name}`
    for (const pat of this.denyGlobs) {
      if (pat.test(normalized)) return `denied pattern: ${pat.source}`
    }
    return undefined
  }

  resolveSafe(target, op = 'read') {
    const abs = isAbsolute(target) ? resolve(target) : resolve(process.cwd(), target)
    const canonicalPath = this.canonical(abs)
    const deny = this.denyReason(canonicalPath) ?? this.denyReason(abs.replace(/\\/g, '/'))
    if (deny) {
      this.record({ at: Date.now(), op, path: abs, decision: 'deny', reason: deny })
      throw new Error(`read guard: ${deny} (${abs})`)
    }
    const inside = this.allowRoots.some((root) => {
      const rel = relative(root, canonicalPath)
      return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
    })
    if (!inside) {
      this.record({ at: Date.now(), op, path: abs, decision: 'deny', reason: 'outside allowlist' })
      throw new Error(`read guard: outside allowlist (${abs})`)
    }
    return canonicalPath
  }

  record(entry) {
    if (entry.decision === 'deny') this.denials++
    else this.reads++
    this.recent.push(entry)
    if (this.recent.length > this.auditMemory) this.recent.shift()
    try { appendFileSync(this.auditLog, `${JSON.stringify(entry)}\n`, 'utf8') } catch { /* ignore */ }
  }

  check(target) {
    try { this.resolveSafe(target, 'check'); return { ok: true } }
    catch (err) { return { ok: false, reason: err.message } }
  }

  readText(target) {
    const p = this.resolveSafe(target, 'readText')
    const text = readFileSync(p, 'utf8')
    this.record({ at: Date.now(), op: 'readText', path: p, decision: 'allow', bytes: text.length })
    return text
  }

  readJson(target) {
    return JSON.parse(this.readText(target))
  }

  list(target) {
    const p = this.resolveSafe(target, 'list')
    const entries = []
    for (const name of readdirSync(p)) {
      const child = join(p, name)
      let st
      try { st = statSync(child) } catch { continue }
      entries.push({ name, path: child, dir: st.isDirectory(), size: st.size, mtimeMs: st.mtimeMs })
    }
    this.record({ at: Date.now(), op: 'list', path: p, decision: 'allow', bytes: entries.length })
    return entries
  }

  walk(root, options = {}) {
    const extensions = new Set((options.extensions ?? ['.md', '.mdx', '.markdown']).map(e => e.toLowerCase()))
    const maxFiles = options.maxFiles ?? 4000
    const found = []
    const stack = [this.resolveSafe(root, 'walk')]
    while (stack.length > 0 && found.length < maxFiles) {
      const dir = stack.pop()
      let names
      try { names = readdirSync(dir) } catch { continue }
      for (const name of names) {
        if (name.startsWith('.') || name === 'node_modules') continue
        const child = join(dir, name)
        if (!this.check(child).ok) continue
        let st
        try { st = statSync(child) } catch { continue }
        if (st.isDirectory()) stack.push(child)
        else if (extensions.has(extname(name).toLowerCase())) found.push(child)
        if (found.length >= maxFiles) break
      }
    }
    return found
  }

  stats() {
    return {
      allowRoots: this.allowRoots,
      reads: this.reads,
      denials: this.denials,
      auditLog: this.auditLog,
      recent: this.recent.slice(-40),
    }
  }
}

/* -------------------- Concept Extraction -------------------- */

const STOP_CJK = new Set([
  '这个', '那个', '我们', '你们', '他们', '它们', '自己', '什么', '怎么', '为什么', '可以', '不能', '没有',
  '已经', '还是', '就是', '但是', '因为', '所以', '如果', '以及', '而且', '然后', '之后', '之前', '现在',
  '这里', '那里', '一个', '一些', '一下', '这些', '那些', '这样', '那样', '其实', '对于', '关于', '通过',
  '进行', '需要', '时候', '问题', '内容', '方式', '东西', '部分', '地方', '时间', '上面', '下面', '里面',
  '不是', '还有', '只有', '两个', '三个', '第一个', '最后', '目前', '同时', '另外', '因此',
  '不过', '而已', '的话', '一种', '一直', '一样', '知道', '觉得', '看到', '开始', '结束', '结果', '情况',
  '相关', '主要', '基本', '直接', '真的', '非常', '比较', '更加', '可能', '应该', '必须', '一定', '整个',
])

const STOP_LATIN = new Set([
  'the', 'and', 'for', 'with', 'this', 'that', 'from', 'have', 'will', 'would', 'there', 'their', 'about',
  'into', 'your', 'what', 'when', 'which', 'then', 'than', 'them', 'they', 'been', 'were', 'was', 'are',
  'but', 'not', 'you', 'can', 'all', 'any', 'our', 'out', 'use', 'used', 'using', 'one', 'two', 'also',
])

const CJK = /[\u4e00-\u9fff]/
const CJK_RUN = /[\u4e00-\u9fff]{2,}/g
const LATIN_WORD = /[A-Za-z][A-Za-z0-9_+-]{3,}/g
const TAG_RE = /#([\p{L}\p{N}_-]{2,24})/gu
const WIKILINK_RE = /\[\[([^\]|#]{1,48})(?:[|#][^\]]*)?\]\]/gu
const QUOTED_RE = /[「《“]([^」》”]{2,24})[」》”]/gu
const HEADING_RE = /^#{1,6}\s+(.{1,60})$/gm

function normalizeLabel(label) {
  return String(label)
    .toLowerCase()
    .replace(/[`*_~"'“”‘’]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 32)
}

function extractExplicitTags(text) {
  const found = new Set()
  for (const m of text.matchAll(TAG_RE)) found.add(normalizeLabel(m[1]))
  for (const m of text.matchAll(WIKILINK_RE)) found.add(normalizeLabel(m[1]))
  return [...found].filter(Boolean)
}

function extractCandidates(text) {
  const counts = new Map()
  const bump = (raw, weight = 1) => {
    const label = normalizeLabel(raw)
    if (!label || label.length < 2) return
    if (STOP_CJK.has(label) || STOP_LATIN.has(label)) return
    if (/^\d+$/.test(label)) return
    counts.set(label, (counts.get(label) ?? 0) + weight)
  }
  for (const m of text.matchAll(QUOTED_RE)) bump(m[1], 2)
  for (const m of text.matchAll(HEADING_RE)) bump(m[1], 2)
  for (const m of text.matchAll(TAG_RE)) bump(m[1], 3)
  for (const m of text.matchAll(WIKILINK_RE)) bump(m[1], 3)
  for (const run of text.match(CJK_RUN) ?? []) {
    if (run.length > 220) continue
    for (let size = 2; size <= 3; size++) {
      for (let i = 0; i + size <= run.length; i++) {
        const gram = run.slice(i, i + size)
        if (!CJK.test(gram[0])) continue
        bump(gram)
      }
    }
  }
  for (const word of text.match(LATIN_WORD) ?? []) bump(word.toLowerCase())
  return counts
}

function selectConcepts(text, explicit, limit, minCount) {
  const counts = extractCandidates(text)
  for (const tag of explicit) counts.set(tag, Math.max(counts.get(tag) ?? 0, 3))
  const ranked = [...counts.entries()]
    .filter(([label, count]) => count >= minCount || (explicit.includes(label) && label.length >= 2))
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length || a[0].localeCompare(b[0]))
  const picked = []
  for (const [label, weight] of ranked) {
    if (picked.length >= limit) break
    if (picked.some(chosen => chosen.label.includes(label) && chosen.label !== label)) continue
    picked.push({ label, weight })
  }
  return { picked, all: counts }
}

function summarize(text, limit = 220) {
  const flat = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return flat.length > limit ? `${flat.slice(0, limit)}…` : flat
}

/* -------------------- Classification -------------------- */

function matchesNeedles(haystack, needles) {
  const lower = haystack.toLowerCase()
  return needles.some(n => n.length > 0 && lower.includes(n.toLowerCase()))
}

function classifyModule(probe, rules = DEFAULT_CLASSIFY, now = Date.now()) {
  const hintText = `${probe.title} ${probe.tags.join(' ')} ${probe.path ?? ''} ${probe.hints.join(' ')}`
  for (const hint of probe.hints) {
    if (['idea', 'ideas', '选题', '灵感', 'backlog'].includes(hint)) return 'ideas'
    if (['method', 'methods', 'template', 'prompt', '方法', '模板', 'sop'].includes(hint)) return 'methods'
    if (['work', 'works', 'published', 'final', '成品', '作品'].includes(hint)) return 'works'
    if (['draft', 'drafts', 'wip', '草稿'].includes(hint)) return 'drafts'
  }
  if (probe.path) {
    const segs = probe.path.replace(/\\/g, '/').toLowerCase().split('/')
    if (segs.includes('ideas') || segs.includes('inbox')) return 'ideas'
    if (segs.includes('methods') || segs.includes('templates')) return 'methods'
    if (segs.includes('works') || segs.includes('published')) return 'works'
    if (segs.includes('drafts')) return 'drafts'
  }
  if (matchesNeedles(hintText, rules.methods)) return 'methods'
  if (matchesNeedles(hintText, rules.ideas)) return 'ideas'
  if (matchesNeedles(hintText, rules.works)) return 'works'
  if (matchesNeedles(hintText, rules.drafts)) return 'drafts'
  if (probe.kind === 'session') {
    if (probe.goalPhase === 'complete') return 'works'
    if ((probe.turns ?? 0) <= 1) return 'ideas'
    if (now - probe.updatedAt < rules.recentDays * DAY) return 'drafts'
    return probe.bodyChars > 1500 ? 'works' : 'drafts'
  }
  return probe.bodyChars < 400 ? 'ideas' : 'works'
}

/* -------------------- DSH & Markdown Adapters -------------------- */

function looksLikePrompt(text) {
  return /^(你是|请你|帮我|给我|现在|继续|用|把|从|根据)/.test(text) || /[。！？]/.test(text.slice(0, 24))
}

function clampTitle(text, limit = 34) {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= limit) return flat
  return `${flat.slice(0, limit).replace(/[，。、：；,.!?！？:;\s]+$/, '')}…`
}

function fromHeading(text) {
  if (!text) return ''
  const m = /^#{1,4}\s+(.{2,60})$/m.exec(text)
  return m?.[1]?.trim() ?? ''
}

function cleanTitle(input) {
  const candidates = [
    input.title && !looksLikePrompt(input.title) ? input.title : '',
    fromHeading(input.lastResponse),
    input.objective ?? '',
    input.title ?? '',
    input.firstPrompt ?? '',
  ]
  for (const c of candidates) {
    const clean = String(c).replace(/\s+/g, ' ').trim()
    if (clean.length >= 2) return clampTitle(clean)
  }
  return `未命名会话 · ${input.sessionId.slice(-6)}`
}

function readDshSource(cfg, guard) {
  const warnings = []
  const items = []
  const home = cfg.dshHome
  const workspaceBySession = new Map()
  const archivedSessionIds = new Set()
  let hasWorkspaceRegistry = false
  try {
    const registry = guard.readJson(join(home, 'storages', 'workspace.json'))
    for (const sid of registry?.global?.archivedSessionIds ?? []) {
      archivedSessionIds.add(String(sid))
    }
    const tablesWs = registry?.tables?.workspaces ?? {}
    if (Object.keys(tablesWs).length > 0) hasWorkspaceRegistry = true
    for (const [wsId, ws] of Object.entries(tablesWs)) {
      for (const sid of ws.sessionIds ?? []) {
        workspaceBySession.set(sid, { id: wsId, title: ws.title ?? 'workspace', path: ws.path ?? '' })
      }
    }
  } catch (err) {
    warnings.push(`workspace.json: ${err.message}`)
  }

  const cacheDir = join(home, 'storages', 'session_projcache', 'sessions')
  let files = []
  try { files = guard.list(cacheDir) } catch (err) { warnings.push(`session_projcache: ${err.message}`) }

  const slice = files
    .filter(e => !e.dir && e.name.toLowerCase().endsWith('.json'))
    .sort((a, b) => b.mtimeMs - a.mtimeMs)
    .slice(0, cfg.maxSessions)

  for (const file of slice) {
    let parsed
    try { parsed = guard.readJson(file.path) } catch (err) { warnings.push(`${file.name}: ${err.message}`); continue }
    try {
      const bare = basename(file.name).replace(/\.json$/i, '')
      const sessionId = bare
      const prefixedId = /^session-/.test(bare) ? bare : `session-${bare}`
      if (archivedSessionIds.has(bare) || archivedSessionIds.has(prefixedId)) continue
      const rowVal = k => parsed?.record?.rows?.[k]?.val
      if (rowVal('subagent')?.identity) continue
      const title = rowVal('title')
      const outline = rowVal('turnOutline')
      const turns = outline?.turns ?? []
      const listMeta = rowVal('sessionListMetadata')
      if (listMeta?.blank === true && turns.length === 0) continue
      if (!title && turns.length === 0) continue

      const stats = rowVal('sessionStats')
      const usage = rowVal('tokenUsage')
      const pressure = rowVal('contextPressure')
      const goalRow = rowVal('goal')
      const model = rowVal('modelSelection')
      const preset = rowVal('agentPreset')
      const cwd = rowVal('workingDirectory') ?? parsed?.record?.identity?.cwd ?? ''

      const body = turns
        .map(t => `问：${String(t.prompt ?? '').slice(0, 1400)}\n答：${String(t.response ?? '').slice(0, 1400)}`)
        .join('\n\n')
        .slice(0, 12000)

      const recentTurns = turns
        .slice(-16)
        .map(t => ({
          prompt: String(t.prompt ?? '').trim().slice(0, 3000),
          response: String(t.response ?? '').trim().slice(0, 8000),
        }))
        .filter(t => t.prompt || t.response)

      const createdAt = parsed?.record?.identity?.createdAt ?? file.mtimeMs
      const updatedAt = listMeta?.lastPromptAt ?? file.mtimeMs
      const tags = [...new Set(extractExplicitTags(body))].slice(0, 12)
      const displayTitle = cleanTitle({
        title,
        lastResponse: turns[turns.length - 1]?.response,
        objective: goalRow?.current?.goal?.objective,
        firstPrompt: turns[0]?.prompt,
        sessionId,
      })
      const tagLike = /^[\p{L}\p{N}_+-]{2,12}$/u.test(displayTitle) && !looksLikePrompt(displayTitle)
      const authoritative = [...new Set([...tags, ...(tagLike ? [displayTitle] : [])])]
      const selection = selectConcepts(`${displayTitle}\n${body}`, authoritative, cfg.maxConceptsPerItem, cfg.conceptMinCount)
      const ws = workspaceBySession.get(bare) ?? workspaceBySession.get(prefixedId)
      const goalPhase = goalRow?.current?.goal?.phase ?? null
      const module = classifyModule({
        kind: 'session',
        title: title ?? sessionId,
        tags,
        path: cwd,
        bodyChars: body.length,
        turns: stats?.turns ?? turns.length,
        goalPhase,
        updatedAt,
        hints: [preset ?? ''].filter(Boolean),
      }, cfg.classify)

      items.push({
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
        concepts: selection.picked.map(p => p.label),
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
        workspacePath: ws?.path || cwd || undefined,
        workspaceId: ws?.id || undefined,
        sessionId,
        workspace: hasWorkspaceRegistry
          ? (ws?.title || '未分组')
          : (ws?.title ?? (cwd ? basename(cwd) : '未分组')),
        recentTurns,
        goal: goalRow?.current?.goal?.objective ? { objective: goalRow.current.goal.objective, phase: goalPhase ?? 'active' } : null,
        model: model?.lastUsed?.model ? { provider: model.lastUsed.provider ?? '', name: model.lastUsed.model } : null,
        preset: preset ?? null,
      })
    } catch (err) {
      warnings.push(`${file.name}: ${err.message}`)
    }
  }
  return {
    items,
    warnings,
    detail: `${items.length} 会话 · ${new Set(items.map(i => i.workspace).filter(Boolean)).size} 工作区`,
  }
}

function parseFrontmatter(text) {
  if (!text.startsWith('---')) return { data: {}, body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: text }
  const block = text.slice(3, end)
  const body = text.slice(end + 4).replace(/^\r?\n/, '')
  const data = {}
  let currentKey = null
  const lists = new Map()
  for (const rawLine of block.split(/\r?\n/)) {
    const line = rawLine.trimEnd()
    if (!line.trim() || line.trim().startsWith('#')) continue
    const listMatch = /^\s*-\s+(.*)$/.exec(line)
    if (listMatch && currentKey) {
      const vals = lists.get(currentKey) ?? []
      vals.push(listMatch[1].trim().replace(/^["']|["']$/g, ''))
      lists.set(currentKey, vals)
      continue
    }
    const pair = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line)
    if (!pair) continue
    const [, key, rawVal] = pair
    const value = rawVal.trim()
    currentKey = key
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map(p => p.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
    } else if (value === '') {
      lists.set(key, [])
      data[key] = []
    } else {
      data[key] = value.replace(/^["']|["']$/g, '')
    }
  }
  for (const [k, v] of lists) if (v.length > 0) data[k] = v
  return { data, body }
}

function readMarkdownRoots(roots, cfg, guard) {
  const warnings = []
  const items = []
  const files = []
  for (const root of roots) {
    if (!existsSync(root)) continue
    if (!guard.check(root).ok) { warnings.push(`markdown skipped: ${root}`); continue }
    try { files.push(...guard.walk(root, { extensions: ['.md', '.mdx', '.markdown'], maxFiles: 4000 })) }
    catch (err) { warnings.push(`${root}: ${err.message}`) }
  }

  const parsed = []
  for (const file of files) {
    try {
      const text = guard.readText(file)
      const { data, body } = parseFrontmatter(text)
      let mtime = Date.now()
      try { mtime = statSync(file).mtimeMs } catch { /* ignore */ }
      parsed.push({ path: file, data, body, mtime })
    } catch (err) {
      warnings.push(`${basename(file)}: ${err.message}`)
    }
  }

  const byName = new Map()
  for (const e of parsed) {
    byName.set(basename(e.path, extname(e.path)).toLowerCase(), e.path)
    const t = typeof e.data.title === 'string' ? e.data.title : fromHeading(e.body)
    if (t) byName.set(t.toLowerCase(), e.path)
  }

  const backlinks = new Map()
  const outlinks = new Map()
  for (const e of parsed) {
    const links = []
    for (const m of e.body.matchAll(/\[\[([^\]|#]{1,64})(?:[|#][^\]]*)?\]\]/g)) {
      const target = byName.get(m[1].trim().toLowerCase())
      if (!target || target === e.path) continue
      links.push(target)
      backlinks.set(target, (backlinks.get(target) ?? 0) + 1)
    }
    outlinks.set(e.path, links)
  }

  for (const e of parsed) {
    const fm = e.data
    const title = (typeof fm.title === 'string' && fm.title.trim()) || fromHeading(e.body) || basename(e.path, extname(e.path))
    const hints = []
    for (const k of ['type', 'status', 'category', 'kind', 'stage', 'module']) {
      if (typeof fm[k] === 'string') hints.push(fm[k].toLowerCase().trim())
    }
    const fmTags = Array.isArray(fm.tags) ? fm.tags.map(String) : typeof fm.tags === 'string' ? fm.tags.split(/[,\s]+/) : []
    const tags = [...new Set([...fmTags.map(t => t.replace(/^#/, '')), ...extractExplicitTags(e.body)])].slice(0, 16)
    const tagLike = /^[\p{L}\p{N}_+-]{2,12}$/u.test(title)
    const selection = selectConcepts(`${title}\n${e.body}`, [...new Set([...tags, ...(tagLike ? [title] : [])])], cfg.maxConceptsPerItem, cfg.conceptMinCount)
    const module = classifyModule({ kind: 'markdown', title, tags, path: e.path, bodyChars: e.body.length, updatedAt: e.mtime, hints }, cfg.classify)
    const createdParsed = Date.parse(String(fm.created ?? fm.date ?? ''))
    const updatedParsed = Date.parse(String(fm.updated ?? ''))
    const isIngested = e.path.startsWith(guard.canonical(cfg.ingestedDir))
    items.push({
      id: `m:${relative(roots[0] ?? '.', e.path).replace(/\\/g, '/')}`,
      kind: isIngested ? 'ingested' : 'markdown',
      module,
      title,
      subtitle: `${e.body.length} 字 · ${outlinks.get(e.path)?.length ?? 0} 链接`,
      excerpt: summarize(e.body),
      body: e.body,
      createdAt: Number.isNaN(createdParsed) ? e.mtime : createdParsed,
      updatedAt: Number.isNaN(updatedParsed) ? e.mtime : updatedParsed,
      tags,
      concepts: selection.picked.map(p => p.label),
      metrics: {
        chars: e.body.length,
        words: Math.round(e.body.length / 1.7),
        lines: e.body.split('\n').length,
        headings: (e.body.match(/^#{1,6}\s/gm) ?? []).length,
        links: outlinks.get(e.path)?.length ?? 0,
        backlinks: backlinks.get(e.path) ?? 0,
      },
      source: isIngested ? 'ingested' : 'markdown',
      path: e.path,
      status: typeof fm.status === 'string' ? fm.status : undefined,
    })
  }
  return { items, warnings, detail: `${items.length} 篇` }
}

/* -------------------- Mock Demo Corpus -------------------- */

const MOCK_SEEDS = [
  { slug: 'work-panel-typography', title: '暗色面板的排版规则：为什么 12px 比 14px 更像工具', moduleHint: 'works', tags: ['排版', '设计系统', '暗色主题'], daysAgo: 2, body: '一个工作台的排版，本质上是信息密度和可信度的博弈。把正文压到 12px，行高放到 1.6，数字用等宽字体，描边只用 1px、白色、8% 透明度。' },
  { slug: 'work-graph-reading', title: '知识图谱的三个读法：结构、距离与孤立点', moduleHint: 'works', tags: ['知识管理', '图谱', '复盘'], daysAgo: 5, body: '结构看模块连接密度；距离看概念最短路径；孤立点是未写开的灵感或过时笔记。' },
  { slug: 'work-agent-bridge', title: '把 Agent 接进自己的工具：三条桥的取舍', moduleHint: 'works', tags: ['Agent', '工程', '桥接'], daysAgo: 9, body: '接 Agent 有三条路：私有 API、CLI 子进程、原生插件槽位。原生 Cordis 插件槽位最稳，因为用户始终留在工作台里。' },
  { slug: 'work-claude-obsidian-skills', title: '我把自己最常用的7个技能做成了12个插件', moduleHint: 'works', tags: ['Obsidian', 'Agent', '工作流', '插件'], daysAgo: 1, body: '把零散的写作、检索、复盘动作收拢成可直接调用的微插件后，创作面板不再是信息展示墙，而成了随时能触发的神经中枢。' },
  { slug: 'work-collect-then-what', title: '收集之后怎么用？', moduleHint: 'works', tags: ['知识管理', 'Obsidian', '工作流'], daysAgo: 4, body: '收集只是把原料搬进仓库，真正让知识产生复利的是问题驱动的再连接。' },
  { slug: 'work-threejs-bloom-tuning', title: 'Three.js UnrealBloomPass 调参笔记：泛光而不糊', moduleHint: 'works', tags: ['Three.js', '设计', '暗色主题'], daysAgo: 12, body: '把 threshold 拉到 0.82，配合 ACESFilmicToneMapping 0.90 与 NormalBlending 暗烟雾，可以让体积神经核自然呼吸。' },
  { slug: 'work-video-teardown', title: '拆解一条 22 秒的产品演示：它靠什么让人停住', moduleHint: 'works', tags: ['拆解', '设计'], daysAgo: 14, body: '前 3 秒给体积与结构感，第 4 到 12 秒给密度卡片与图谱分析，最后给树突钻取与提问入口。' },
  { slug: 'work-retro-30days', title: '30 天复盘：我删掉了 60% 的笔记', moduleHint: 'works', tags: ['复盘', '知识管理'], daysAgo: 21, body: '笔记的价值不在数量，而在它能不能在三秒内被调用。' },
  { slug: 'work-cjk-search', title: '中文全文检索的最小实现：2-gram 就够了', moduleHint: 'works', tags: ['检索', '工程', '中文'], daysAgo: 30, body: '把连续汉字切成 2-gram，零依赖、零词典维护。' },
  { slug: 'work-design-to-code-gap', title: '设计稿到上线之间，到底隔着哪几层工程鸿沟', moduleHint: 'works', tags: ['工程', '设计系统', '交互'], daysAgo: 15, body: '静态稿不会告诉你阻尼惯性、景深失焦和真实数据边界。' },
  { slug: 'method-prompt-structure', title: 'Prompt 的四段式：目标、约束、样例、验收', moduleHint: 'methods', tags: ['Prompt', '模板', '方法'], daysAgo: 3, body: '一段能稳定复用的 Prompt 必须包含目标、约束、样例、验收四段。' },
  { slug: 'method-weekly-review', title: '每周复盘清单：五个问题，20 分钟', moduleHint: 'methods', tags: ['复盘', '清单', '方法'], daysAgo: 7, body: '哪件事可以做成模板？哪件事在假装忙碌？下周只做哪一件？' },
  { slug: 'method-graph-metrics', title: '图谱健康度的四个指标怎么算', moduleHint: 'methods', tags: ['图谱', '方法', '指标'], daysAgo: 4, body: '节点数、概念数、双向共振与未探索边界共同决定图谱活跃度。' },
  { slug: 'idea-graph-quest', title: '想法：把图谱做成一个可以"走"的空间', moduleHint: 'ideas', tags: ['图谱', '想法', '交互'], daysAgo: 1, body: '每次只展开邻居，三步到达任何知识节点。' },
  { slug: 'idea-weekly-digest', title: '想法：每周自动生成一份"我这一周在想什么"', moduleHint: 'ideas', tags: ['想法', '复盘', '自动化'], daysAgo: 2, body: '取本周高频概念配上第一次出现的上下文。' },
  { slug: 'idea-second-brain-trap', title: '想法：第二大脑最大的陷阱是"收集即完成"', moduleHint: 'ideas', tags: ['想法', '知识管理'], daysAgo: 12, body: '给收集加一道门：写一句为什么留它。' },
  { slug: 'draft-panel-copy', title: '草稿：面板文案的双语排版取舍', moduleHint: 'drafts', tags: ['设计系统', '写作'], daysAgo: 0, body: '中文负责识别，英文负责定调。' },
  { slug: 'draft-bridge-design', title: '草稿：DSH 插件桥接与输入框回填设计', moduleHint: 'drafts', tags: ['工程', '桥接', 'Agent'], daysAgo: 1, body: '快捷芯片走毫秒级本地图谱统计，自由提问自动附带节点上下文填入 DSH 输入框。' },
  { slug: 'draft-concept-noise', title: '草稿：概念抽取的噪音过滤', moduleHint: 'drafts', tags: ['图谱', '中文', '工程'], daysAgo: 2, body: '只出现在一篇里的词不单独进入核心概念层。' },
  { slug: 'session-refactor-composer', title: '重构输入框：把创作面板挂进 composer', moduleHint: 'works', tags: ['工程', 'Agent', '设计系统'], daysAgo: 1, turns: 6, body: '注册 sidebar.panellist、conversation.view 和 conversation.input.dock 三个原生席位，写入走 inputActions。' },
  { slug: 'session-graph-engine', title: '图谱引擎：从会话投影缓存抽出概念网络', moduleHint: 'works', tags: ['图谱', '工程', '中文'], daysAgo: 3, turns: 9, body: '直读 session_projcache，无需解压 zstd，15ms 完成全量图谱构建。' },
]

function buildMockItems(cfg) {
  const now = Date.now()
  return MOCK_SEEDS.map((seed) => {
    const isSession = Boolean(seed.turns)
    const explicit = extractExplicitTags(seed.body)
    const sel = selectConcepts(`${seed.title}\n${seed.body}`, [...new Set([...seed.tags, ...explicit])], cfg.maxConceptsPerItem, cfg.conceptMinCount)
    const updatedAt = now - seed.daysAgo * DAY
    const turns = seed.turns ?? 0
    return {
      id: `${isSession ? 's' : 'm'}:${seed.slug}`,
      kind: isSession ? 'session' : 'markdown',
      module: seed.moduleHint,
      title: seed.title,
      subtitle: isSession ? `会话 · ${turns} 轮` : `笔记 · ${seed.body.length} 字`,
      excerpt: summarize(seed.body),
      body: seed.body,
      createdAt: updatedAt - 2 * DAY,
      updatedAt,
      tags: seed.tags,
      concepts: sel.picked.map(p => p.label),
      metrics: isSession
        ? {
            chars: seed.body.length,
            turns,
            steps: turns * 9 + 10,
            toolCalls: turns * 4 + 2,
            llmMs: turns * 84_000,
            toolMs: turns * 12_000,
            decodeTokens: turns * 2_400,
            inputTokens: turns * 1_100,
            outputTokens: turns * 2_400,
            cacheReadTokens: turns * 52_000,
            contextTokens: 160_000 + turns * 3_500,
            contextWindow: 1_048_576,
          }
        : {
            chars: seed.body.length,
            words: Math.round(seed.body.length / 1.7),
            lines: seed.body.split('\n').length,
            headings: 0,
            links: seed.tags.length,
            backlinks: 0,
          },
      source: isSession ? 'mock:session' : 'mock:markdown',
      workspace: isSession ? 'DeepSeekHarness' : undefined,
      sessionId: isSession ? `session-mock-${seed.slug}` : undefined,
    }
  })
}

/* -------------------- Graph Assembly -------------------- */

function buildGraph({ items: rawItems, mode, cfg, sources, warnings, startedAt }) {
  const seen = new Map()
  for (const it of rawItems) {
    const prev = seen.get(it.id)
    if (!prev || prev.updatedAt < it.updatedAt) seen.set(it.id, it)
  }
  const items = [...seen.values()]

  const conceptMap = new Map()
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

  const edges = []
  const degree = new Map()
  const bump = (id, by = 1) => degree.set(id, (degree.get(id) ?? 0) + by)

  const concepts = []
  for (const [key, entry] of conceptMap) {
    if (entry.items.length < 2) continue
    const id = `c:${key}`
    concepts.push({ id, label: entry.label, count: entry.count, module: 'concepts', items: entry.items })
    for (const itemId of entry.items) {
      edges.push({ id: `${itemId}->${id}`, from: itemId, to: id, kind: 'item-concept', weight: 1 })
      bump(itemId)
      bump(id)
    }
  }

  const pairCounts = new Map()
  for (const entry of conceptMap.values()) {
    const ids = entry.items
    if (ids.length < 2) continue
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const [a, b] = ids[i] < ids[j] ? [ids[i], ids[j]] : [ids[j], ids[i]]
        const pk = `${a}|${b}`
        const row = pairCounts.get(pk) ?? { a, b, shared: 0 }
        row.shared += 1
        pairCounts.set(pk, row)
      }
    }
  }
  const resonance = [...pairCounts.values()]
    .filter(r => r.shared >= cfg.itemLinkThreshold)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, cfg.itemItemLimit)
  for (const row of resonance) {
    edges.push({ id: `${row.a}~${row.b}`, from: row.a, to: row.b, kind: 'item-item', weight: row.shared })
    bump(row.a, row.shared)
    bump(row.b, row.shared)
  }

  const tagDf = new Map()
  for (const item of items) {
    for (const tag of item.tags) {
      const k = tag.toLowerCase()
      const row = tagDf.get(k) ?? { label: tag, items: 0 }
      row.items += 1
      tagDf.set(k, row)
    }
  }
  const singletonTags = [...tagDf.entries()].filter(([, r]) => r.items === 1).map(([k, r]) => ({ id: `t:${k}`, label: r.label, count: 1 }))
  const weakConcepts = concepts.filter(c => c.items.length <= 2).map(c => ({ id: c.id, label: c.label, count: c.items.length }))
  const isolatedItems = items.filter(i => (degree.get(i.id) ?? 0) === 0)

  const modules = MODULES.map((meta) => {
    const members = items.filter(i => i.module === meta.id)
    const chars = members.reduce((s, i) => s + (i.metrics.chars ?? 0), 0)
    if (meta.id === 'concepts') {
      const total = concepts.reduce((s, c) => s + c.items.length, 0)
      return {
        ...meta,
        count: concepts.length,
        chars,
        degree: concepts.length ? Number((total / concepts.length).toFixed(2)) : 0,
      }
    }
    const totDeg = members.reduce((s, i) => s + (degree.get(i.id) ?? 0), 0)
    return {
      ...meta,
      count: members.length,
      chars,
      degree: members.length ? Number((totDeg / members.length).toFixed(2)) : 0,
    }
  })

  return {
    rev: Date.now(),
    mode,
    generatedAt: Date.now(),
    stats: {
      nodes: items.length,
      concepts: concepts.length,
      links: edges.length,
      mutual: resonance.length,
      unexplored: singletonTags.length + weakConcepts.length + isolatedItems.length,
    },
    modules,
    items: items.sort((a, b) => b.updatedAt - a.updatedAt),
    concepts: concepts.sort((a, b) => b.count - a.count),
    edges,
    topConnected: items.map(i => ({ id: i.id, title: i.title, module: i.module, degree: degree.get(i.id) ?? 0 }))
      .sort((a, b) => b.degree - a.degree)
      .slice(0, 10),
    topConcepts: concepts.map(c => ({ id: c.id, label: c.label, count: c.items.length }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
      .slice(0, 14),
    unexploredConcepts: [...singletonTags, ...weakConcepts].sort((a, b) => a.label.localeCompare(b.label)).slice(0, 16),
    focus: null,
    sources,
    warnings: warnings.slice(0, 20),
    elapsedMs: Date.now() - startedAt,
  }
}

function disambiguateTitles(items) {
  const counts = new Map()
  for (const i of items) counts.set(i.title, (counts.get(i.title) ?? 0) + 1)
  for (const i of items) {
    if ((counts.get(i.title) ?? 0) > 1) {
      const suffix = i.sessionId?.slice(-4) ?? i.id.slice(-4)
      i.title = `${i.title} · ${suffix}`
    }
  }
  return items
}

export function resolvePluginConfig(raw = {}) {
  const autoDshHome = fsDefaultDshHome()
  const dshHome = resolve(raw.dshHome || process.env.DSH_HOME || autoDshHome)
  const dataDir = resolve(raw.dataDir || join(dshHome, 'neural-studio'))
  const ingestedDir = resolve(raw.ingestedDir || join(dataDir, 'ingested'))
  return {
    dshHome,
    dataDir,
    ingestedDir,
    markdownRoots: Array.isArray(raw.markdownRoots) ? raw.markdownRoots.map(r => resolve(r)) : [],
    mode: raw.mode === 'mock' ? 'mock' : 'real',
    maxSessions: Number(raw.maxSessions ?? 500),
    conceptMinCount: Number(raw.conceptMinCount ?? 3),
    maxConceptsPerItem: Number(raw.maxConceptsPerItem ?? 8),
    itemLinkThreshold: Number(raw.itemLinkThreshold ?? 2),
    itemItemLimit: Number(raw.itemItemLimit ?? 260),
    classify: DEFAULT_CLASSIFY,
  }
}

function fsDefaultDshHome() {
  // When installed in <dshHome>/plugins/dsh-neural-studio/lib/engine.js
  const candidate = resolve(HERE, '..', '..', '..')
  if (existsSync(join(candidate, 'storages'))) return candidate
  return process.env.DSH_HOME || join(homedir(), '.dsh')
}

export class NeuralEngine {
  constructor(rawConfig = {}) {
    this.cfg = resolvePluginConfig(rawConfig)
    this.mode = this.cfg.mode
    this.focus = null
    this.lastError = null
    this._lastDiskSig = ''
    mkdirSync(this.cfg.ingestedDir, { recursive: true })
    this.guard = new ReadGuard({
      allowRoots: [
        join(this.cfg.dshHome, 'storages'),
        join(this.cfg.dshHome, 'sessions'),
        this.cfg.ingestedDir,
        ...this.cfg.markdownRoots,
      ],
      denyNames: DEFAULT_DENY_NAMES,
      denyGlobs: DEFAULT_DENY_GLOBS,
      auditLog: join(this.cfg.dataDir, 'access.log'),
      auditMemory: 200,
    })
    this.graph = {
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

  rebuild() {
    const startedAt = Date.now()
    const items = []
    const warnings = []
    const sources = []

    if (this.mode === 'mock') {
      const mockItems = buildMockItems(this.cfg)
      items.push(...mockItems)
      sources.push({ id: 'mock', label: '演示数据 Mock', count: mockItems.length, detail: '内置创作语料' })
    } else {
      try {
        const dsh = readDshSource(this.cfg, this.guard)
        items.push(...dsh.items)
        warnings.push(...dsh.warnings)
        sources.push({ id: 'dsh', label: 'DeepSeek Harness', count: dsh.items.length, detail: dsh.detail })
      } catch (err) {
        warnings.push(`dsh: ${err.message}`)
      }
      try {
        const roots = [...this.cfg.markdownRoots, this.cfg.ingestedDir]
        const md = readMarkdownRoots(roots, this.cfg, this.guard)
        items.push(...md.items)
        warnings.push(...md.warnings)
        sources.push({ id: 'markdown', label: '笔记与沉淀', count: md.items.length, detail: md.detail })
      } catch (err) {
        warnings.push(`markdown: ${err.message}`)
      }
    }

    const graph = buildGraph({
      items: disambiguateTitles(items),
      mode: this.mode,
      cfg: this.cfg,
      sources,
      warnings,
      startedAt,
    })
    graph.rev = startedAt
    const surviving = this.focus ? graph.items.find(i => i.id === this.focus.itemId) : undefined
    this.focus = surviving ? { ...this.focus, title: surviving.title, module: surviving.module } : this.pickFocus('random', graph)
    graph.focus = this.focus
    this.graph = graph
    this.lastError = warnings[0] ?? null
    if (this.mode === 'real') {
      this._lastDiskSig = this._computeDshDiskSignature()
    }
    return graph
  }

  _computeDshDiskSignature() {
    try {
      const wsFile = join(this.cfg.dshHome, 'storages', 'workspace.json')
      const cacheDir = join(this.cfg.dshHome, 'storages', 'session_projcache', 'sessions')
      const wsMtime = existsSync(wsFile) ? statSync(wsFile).mtimeMs : 0
      let count = 0
      let maxMtime = 0
      if (existsSync(cacheDir)) {
        for (const name of readdirSync(cacheDir)) {
          if (!name.endsWith('.json')) continue
          count++
          try {
            const mt = statSync(join(cacheDir, name)).mtimeMs
            if (mt > maxMtime) maxMtime = mt
          } catch { /* ignore transient file race */ }
        }
      }
      return `${wsMtime}:${count}:${maxMtime}`
    } catch {
      return ''
    }
  }

  refreshIfStale() {
    if (this.mode !== 'real') return this.graph
    const sig = this._computeDshDiskSignature()
    if (sig && sig !== this._lastDiskSig) {
      return this.rebuild()
    }
    return this.graph
  }

  setMode(mode) {
    if (mode !== 'mock' && mode !== 'real') throw new Error('mode must be mock or real')
    this.mode = mode
    return this.rebuild()
  }

  pickFocus(reason = 'random', targetGraph = this.graph) {
    const eligible = targetGraph.items.filter(i => (i.body?.length ?? i.excerpt.length) >= 20)
    if (eligible.length === 0) return null
    const connected = new Set()
    for (const e of targetGraph.edges) {
      if (e.kind !== 'item-item') continue
      connected.add(e.from)
      connected.add(e.to)
    }
    const preferred = eligible.filter(i => connected.has(i.id))
    const pool = preferred.length > 0 ? preferred : eligible
    const picked = pool[randomInt(0, pool.length)]
    this.focus = { itemId: picked.id, title: picked.title, module: picked.module, reason, at: Date.now() }
    this.graph.focus = this.focus
    return this.focus
  }

  setFocus(id) {
    const item = this.graph.items.find(i => i.id === id)
    if (!item) return null
    this.focus = { itemId: item.id, title: item.title, module: item.module, reason: 'user', at: Date.now() }
    this.graph.focus = this.focus
    return this.focus
  }

  listPayload() {
    return {
      ...this.graph,
      items: this.graph.items.map(i => ({ ...i, body: undefined })),
    }
  }

  search({ module, q, limit = 200, offset = 0 } = {}) {
    const needle = String(q ?? '').trim().toLowerCase()
    const lim = Math.min(Math.max(1, Number(limit) || 200), 500)
    const off = Math.max(0, Number(offset) || 0)
    let rows = this.graph.items
    if (module) rows = rows.filter(i => i.module === module)
    if (needle) {
      rows = rows.filter(i =>
        i.title.toLowerCase().includes(needle)
        || i.excerpt.toLowerCase().includes(needle)
        || i.tags.some(t => t.toLowerCase().includes(needle))
        || i.concepts.some(c => c.toLowerCase().includes(needle)))
    }
    return {
      total: rows.length,
      offset: off,
      limit: lim,
      items: rows.slice(off, off + lim).map(i => ({ ...i, body: undefined })),
    }
  }

  detail(id) {
    const item = this.graph.items.find(i => i.id === id)
    if (!item) return null
    const edges = this.graph.edges.filter(e => e.from === id || e.to === id)
    const conceptIds = new Set(item.concepts.map(l => `c:${l.toLowerCase()}`))
    const neighbors = []
    for (const e of edges) {
      const otherId = e.from === id ? e.to : e.from
      const concept = this.graph.concepts.find(c => c.id === otherId)
      const other = this.graph.items.find(i => i.id === otherId)
      if (concept) neighbors.push({ id: concept.id, title: concept.label, module: 'concepts', weight: e.weight, kind: 'concept' })
      else if (other) neighbors.push({ id: other.id, title: other.title, module: other.module, weight: e.weight, kind: 'item' })
    }
    const related = this.graph.items
      .filter(other => other.id !== id)
      .map(other => ({
        id: other.id,
        title: other.title,
        module: other.module,
        shared: other.concepts.filter(l => conceptIds.has(`c:${l.toLowerCase()}`)),
      }))
      .filter(r => r.shared.length > 0)
      .sort((a, b) => b.shared.length - a.shared.length)
      .slice(0, 6)

    return {
      ...item,
      degree: edges.length,
      neighbors: neighbors.sort((a, b) => b.weight - a.weight).slice(0, 12),
      related,
      conceptNodes: this.graph.concepts.filter(c => conceptIds.has(c.id)),
    }
  }

  ask(rawQuery = '', itemId = '') {
    const query = String(rawQuery ?? '').trim()
    const g = this.graph
    const degreeMap = new Map()
    for (const e of g.edges) {
      degreeMap.set(e.from, (degreeMap.get(e.from) ?? 0) + e.weight)
      degreeMap.set(e.to, (degreeMap.get(e.to) ?? 0) + e.weight)
    }
    const toAskItem = item => ({
      id: item.id,
      title: item.title,
      module: item.module,
      degree: degreeMap.get(item.id) ?? 0,
      subtitle: item.subtitle,
    })

    if (itemId) {
      const d = this.detail(itemId)
      if (!d) {
        return {
          ok: false,
          query,
          heading: '未找到指定节点',
          subheading: itemId,
          summary: '该内容可能已被移除或尚未索引。',
          items: [],
          concepts: [],
          generatedAt: Date.now(),
        }
      }
      const lower = query.toLowerCase()
      const matchedRelated = lower
        ? d.related.filter(r => r.title.toLowerCase().includes(lower) || r.shared.some(s => s.toLowerCase().includes(lower)))
        : d.related
      const shownRelated = (matchedRelated.length > 0 ? matchedRelated : d.related).slice(0, 6)
      const relatedItems = shownRelated.map(r => g.items.find(i => i.id === r.id)).filter(Boolean).map(toAskItem)
      const snippet = d.excerpt || (d.body ?? '').slice(0, 140)
      const summary = query
        ? `针对「${d.title}」分析“${query}”：该节点共连接 ${d.degree} 条关系，核心概念涵盖 ${d.concepts.slice(0, 5).join('、') || '暂无'}。${snippet ? `摘要：${snippet}` : ''}`
        : `「${d.title}」当前共产生 ${d.degree} 次图谱共振，并与 ${d.related.length} 条相关内容共享概念。`
      return {
        ok: true,
        query,
        heading: `节点诊断 · ${d.title}`,
        subheading: `${moduleMeta(d.module).cn} · 关联度 ${d.degree}`,
        summary,
        items: relatedItems,
        concepts: d.conceptNodes.slice(0, 8).map(c => ({ id: c.id, label: c.label, count: c.count })),
        generatedAt: Date.now(),
      }
    }

    if (query === '最核心的内容' || query === '我的图谱' || query === '') {
      const topItems = g.topConnected.slice(0, 8).map((entry) => {
        const item = g.items.find(i => i.id === entry.id)
        return { id: entry.id, title: entry.title, module: entry.module, degree: entry.degree, subtitle: item?.subtitle ?? '' }
      })
      return {
        ok: true,
        query: query || '我的图谱',
        heading: query === '最核心的内容' ? '图谱核心枢纽分析' : '知识图谱全局概览',
        subheading: '连接最密的内容 · MOST CONNECTED',
        summary: `当前图谱共包含 ${g.stats.nodes} 个内容节点、${g.stats.concepts} 个概念节点、${g.stats.links} 条连接与 ${g.stats.mutual} 处双向共振。`,
        items: topItems,
        concepts: g.topConcepts.slice(0, 12),
        generatedAt: Date.now(),
      }
    }

    if (query === '表现最好的内容') {
      const ranked = [...g.items]
        .map(item => ({ item, score: (item.metrics.chars ?? 0) / 200 + (item.metrics.turns ?? 0) * 3 + (degreeMap.get(item.id) ?? 0) * 5 }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map(e => toAskItem(e.item))
      return {
        ok: true,
        query,
        heading: '高价值与高密度内容',
        subheading: '表现最好的内容 · TOP PERFORMING',
        summary: `综合文本深度、会话轮次与概念共振度，为你筛选出最具复用价值的 ${ranked.length} 条内容。`,
        items: ranked,
        concepts: g.topConcepts.slice(0, 10),
        generatedAt: Date.now(),
      }
    }

    if (query === '下一步做什么') {
      const workConcepts = new Set(g.items.filter(i => i.module === 'works').flatMap(i => i.concepts.map(c => c.toLowerCase())))
      const candidates = g.items
        .filter(i => i.module === 'drafts' || i.module === 'ideas')
        .map(item => ({ item, overlap: item.concepts.filter(c => workConcepts.has(c.toLowerCase())).length, deg: degreeMap.get(item.id) ?? 0 }))
        .sort((a, b) => b.overlap - a.overlap || b.deg - a.deg)
        .slice(0, 8)
        .map(e => toAskItem(e.item))
      const fallback = candidates.length > 0 ? candidates : g.items.slice(0, 6).map(toAskItem)
      return {
        ok: true,
        query,
        heading: '下一步推进建议',
        subheading: '可优先转化的草稿与选题 · NEXT ACTIONS',
        summary: candidates.length > 0
          ? `检测到 ${candidates.length} 条草稿/选题与已有成品共享核心概念，建议优先完善并输出为作品。`
          : `当前有 ${g.stats.unexplored} 处未探索概念边界，建议补充双链或新建主题笔记。`,
        items: fallback,
        concepts: g.unexploredConcepts.slice(0, 10),
        generatedAt: Date.now(),
      }
    }

    if (query === '未被连接的笔记') {
      const isolated = g.items.filter(i => (degreeMap.get(i.id) ?? 0) <= 1).slice(0, 8).map(toAskItem)
      return {
        ok: true,
        query,
        heading: '孤立节点与探索边界',
        subheading: '未被连接的笔记 · UNEXPLORED FRONTIER',
        summary: `当前共有 ${isolated.length} 条低连接度节点和 ${g.unexploredConcepts.length} 个边缘概念，补充 [[双链]] 或标签即可激活共振。`,
        items: isolated,
        concepts: g.unexploredConcepts.slice(0, 12),
        generatedAt: Date.now(),
      }
    }

    const lower = query.toLowerCase()
    const matchedItems = g.items.filter(i =>
      i.title.toLowerCase().includes(lower)
      || i.subtitle.toLowerCase().includes(lower)
      || i.excerpt.toLowerCase().includes(lower)
      || i.tags.some(t => t.toLowerCase().includes(lower))
      || i.concepts.some(c => c.toLowerCase().includes(lower)),
    ).slice(0, 10).map(toAskItem)
    const matchedConcepts = g.concepts.filter(c => c.label.toLowerCase().includes(lower)).slice(0, 12).map(c => ({ id: c.id, label: c.label, count: c.count }))

    return {
      ok: true,
      query,
      heading: `检索分析 · “${query}”`,
      subheading: `匹配 ${matchedItems.length} 条内容 · ${matchedConcepts.length} 个概念`,
      summary: matchedItems.length > 0
        ? `在知识图谱中定位到 ${matchedItems.length} 个相关内容节点，点击任意卡片可展开详情，或结合上方上下文让 DeepSeek 继续深入。`
        : `未在本地命中“${query}”的精确条目；如在 DeepSeek 对话中已自动附带图谱概览交由模型回答。`,
      items: matchedItems,
      concepts: matchedConcepts.length > 0 ? matchedConcepts : g.topConcepts.slice(0, 8),
      generatedAt: Date.now(),
    }
  }

  createNote({ title, module = 'drafts', tags = [], body = '' }) {
    const cleanTitleText = String(title ?? '').trim()
    if (!cleanTitleText) throw new Error('title is required')
    const allowed = new Set(['works', 'drafts', 'ideas', 'methods'])
    const mod = allowed.has(module) ? module : 'drafts'
    const cleanTags = Array.isArray(tags)
      ? tags.map(t => String(t).trim().replace(/^#/, '')).filter(Boolean).slice(0, 12)
      : []
    const textBody = String(body ?? '').trim() || `# ${cleanTitleText}\n\n`

    mkdirSync(this.cfg.ingestedDir, { recursive: true })
    const slug = cleanTitleText
      .replace(/[\\/:*?"<>|\s]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'note'
    const filePath = join(this.cfg.ingestedDir, `${Date.now()}-${slug}.md`)
    const yamlTags = cleanTags.length > 0 ? `[${cleanTags.map(t => JSON.stringify(t)).join(', ')}]` : '[]'
    const content = [
      '---',
      `title: ${JSON.stringify(cleanTitleText)}`,
      `type: ${mod}`,
      `module: ${mod}`,
      `tags: ${yamlTags}`,
      `created: ${new Date().toISOString()}`,
      '---',
      '',
      textBody,
      '',
    ].join('\n')
    writeFileSync(filePath, content, 'utf8')

    if (this.mode === 'mock') this.mode = 'real'
    const graph = this.rebuild()
    const created = graph.items.find(i => i.path === this.guard.canonical(filePath)) || graph.items.find(i => i.title === cleanTitleText)
    return { filePath, createdId: created?.id ?? null, graph: this.listPayload() }
  }

  workspacesPayload() {
    const g = this.graph
    const branchPalette = ['#c6b8ff', '#8ef0d8', '#9fd0ff', '#ffc66b', '#f2f2ff', '#ff9ec7', '#a8f08e', '#7cc7ff']
    const sourceItems = g.items.filter(i => i.kind === 'session')
    const pool = sourceItems.length > 0 ? sourceItems : g.items

    const toSessionRow = (item, branchId, branchName) => {
      const sid = item.sessionId || item.id
      return {
        id: item.id,
        sessionId: sid,
        branchId,
        workspaceId: item.workspaceId || undefined,
        workspace: branchName,
        title: item.title,
        subtitle: item.subtitle,
        excerpt: item.excerpt,
        turns: item.metrics?.turns ?? (Array.isArray(item.recentTurns) ? item.recentTurns.length : 0),
        steps: item.metrics?.steps ?? 0,
        updatedAt: item.updatedAt,
        createdAt: item.createdAt,
        model: item.model ?? null,
        path: item.workspacePath ?? item.path ?? undefined,
      }
    }

    const groupsMap = new Map()
    for (const item of pool) {
      const wsName = String(item.workspace || (this.mode === 'mock' ? moduleMeta(item.module).cn : '未分组')).trim() || '未分组'
      let grp = groupsMap.get(wsName)
      if (!grp) {
        grp = {
          name: wsName,
          path: item.workspacePath ?? item.path ?? '',
          workspaceIds: new Set(),
          rawItems: [],
          updatedAt: 0,
          turns: 0,
        }
        groupsMap.set(wsName, grp)
      }
      if (item.workspaceId) grp.workspaceIds.add(item.workspaceId)
      grp.rawItems.push(item)
      grp.updatedAt = Math.max(grp.updatedAt, Number(item.updatedAt) || 0)
      grp.turns += Number(item.metrics?.turns ?? 0)
    }

    const sortedGroups = [...groupsMap.values()].sort((a, b) => b.updatedAt - a.updatedAt || b.rawItems.length - a.rawItems.length)
    let chosenGroups = sortedGroups
    if (sortedGroups.length > 8) {
      const head = sortedGroups.slice(0, 7)
      const tail = sortedGroups.slice(7)
      const merged = {
        name: '其他工作区',
        path: '',
        workspaceIds: new Set(),
        rawItems: tail.flatMap(t => t.rawItems),
        subGroups: tail,
        updatedAt: Math.max(...tail.map(t => t.updatedAt), 0),
        turns: tail.reduce((acc, t) => acc + t.turns, 0),
        forcedId: 'ws:other',
      }
      chosenGroups = [...head, merged]
    }

    const allSessions = []
    const branches = chosenGroups.map((grp, idx) => {
      const slug = grp.name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, '-').replace(/^-|-$/g, '') || `group-${idx}`
      const branchId = grp.forcedId ?? `ws:${slug}`
      let sessions
      let subWorkspaces
      if (Array.isArray(grp.subGroups) && grp.subGroups.length > 0) {
        subWorkspaces = grp.subGroups.map((subGrp, sIdx) => {
          const subSlug = subGrp.name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, '-').replace(/^-|-$/g, '') || `sub-${sIdx}`
          const subSessions = subGrp.rawItems
            .slice()
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
            .map(it => toSessionRow(it, branchId, subGrp.name))
          return {
            id: `sub:${sIdx}:${subSlug}`,
            name: subGrp.name,
            accent: branchPalette[(idx + sIdx) % branchPalette.length],
            count: subSessions.length,
            turns: subGrp.turns,
            updatedAt: subGrp.updatedAt,
            sessions: subSessions,
          }
        })
        sessions = subWorkspaces
          .flatMap(sw => sw.sessions)
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      } else {
        sessions = grp.rawItems
          .slice()
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
          .map(it => toSessionRow(it, branchId, grp.name))
      }
      allSessions.push(...sessions)
      const uniqueWsIds = [...grp.workspaceIds]
      return {
        id: branchId,
        workspaceId: uniqueWsIds.length === 1 ? uniqueWsIds[0] : undefined,
        name: grp.name,
        path: grp.path || undefined,
        accent: branchPalette[idx % branchPalette.length],
        count: sessions.length,
        turns: grp.turns,
        updatedAt: grp.updatedAt,
        sessions,
        ...(subWorkspaces ? { subWorkspaces } : {}),
      }
    })

    allSessions.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    return {
      rev: g.rev,
      mode: this.mode,
      generatedAt: g.generatedAt,
      elapsedMs: g.elapsedMs,
      stats: {
        workspaces: branches.length,
        sessions: allSessions.length,
        turns: allSessions.reduce((acc, s) => acc + (s.turns || 0), 0),
      },
      branches,
      sessions: allSessions,
    }
  }

  sessionDetail(sessionId, liveTurns = null) {
    const cleanId = String(sessionId ?? '').trim()
    if (!cleanId) return null
    const item = this.graph.items.find(i => i.sessionId === cleanId || i.id === cleanId || i.id === `s:${cleanId}`)
    if (!item) return null
    const mergedTurns = Array.isArray(liveTurns) && liveTurns.length > 0
      ? liveTurns
      : (Array.isArray(item.recentTurns) && item.recentTurns.length > 0
        ? item.recentTurns
        : (item.body ? [{ prompt: item.title, response: item.body.slice(0, 2000) }] : []))
    return {
      id: item.id,
      sessionId: item.sessionId || item.id,
      title: item.title,
      workspace: item.workspace || moduleMeta(item.module).cn || '未分组',
      subtitle: item.subtitle,
      excerpt: item.excerpt,
      turns: item.metrics?.turns ?? mergedTurns.length,
      steps: item.metrics?.steps ?? 0,
      updatedAt: item.updatedAt,
      model: item.model ?? null,
      path: item.workspacePath ?? item.path ?? undefined,
      recentTurns: mergedTurns,
    }
  }

  buildBridgePrompt({ sessionIds = [], question = '', liveTurnsBySession = new Map(), maxTotalChars = 48000 } = {}) {
    const uniqueIds = []
    const seen = new Set()
    for (const rawId of Array.isArray(sessionIds) ? sessionIds : []) {
      const sid = String(rawId ?? '').trim()
      if (!sid || seen.has(sid)) continue
      seen.add(sid)
      uniqueIds.push(sid)
    }

    const validDetails = []
    for (const sid of uniqueIds) {
      const detail = this.sessionDetail(sid, liveTurnsBySession.get(sid))
      if (detail) validDetails.push(detail)
    }

    const perSessionBudget = Math.max(4000, Math.floor(maxTotalChars / Math.max(1, validDetails.length)))
    const compactLine = (text, maxChars) => {
      const oneLine = String(text || '').replace(/\s+/g, ' ').trim()
      if (oneLine.length <= maxChars) return oneLine
      return `${oneLine.slice(0, Math.max(8, maxChars - 1))}…`
    }
    const formatClippedTurn = (item, turnBudget) => {
      const lines = []
      const pBudget = Math.max(180, Math.floor(turnBudget * 0.36))
      const rBudget = Math.max(260, turnBudget - pBudget)
      if (item.prompt) {
        const p = item.prompt.length > pBudget ? `${item.prompt.slice(0, pBudget)}…[截断]` : item.prompt
        lines.push(`- [第 ${item.turnNo} 轮 · 提问] ${p}`)
      }
      if (item.response) {
        const r = item.response.length > rBudget ? `${item.response.slice(0, rBudget)}…[截断]` : item.response
        lines.push(`  [第 ${item.turnNo} 轮 · 回复] ${r}`)
      }
      return lines.join('\n')
    }

    const sources = []
    const sections = []
    let hasCompressed = false

    for (const detail of validDetails) {
      sources.push({
        sessionId: detail.sessionId,
        title: detail.title,
        workspace: detail.workspace,
        turns: detail.turns,
        excerpt: detail.excerpt,
      })

      const turns = Array.isArray(detail.recentTurns) ? detail.recentTurns : []
      const fullTurnBlocks = turns
        .map((turn, idx) => {
          const turnNo = Number.isFinite(Number(turn?.turnIndex))
            ? Number(turn.turnIndex)
            : Number.isFinite(Number(turn?.turn))
              ? Number(turn.turn)
              : idx + 1
          const p = String(turn?.prompt || '').trim()
          const r = String(turn?.response || '').trim()
          const blockLines = []
          if (p) blockLines.push(`- [第 ${turnNo} 轮 · 提问] ${p}`)
          if (r) blockLines.push(`  [第 ${turnNo} 轮 · 回复] ${r}`)
          return { turnNo, prompt: p, response: r, text: blockLines.join('\n') }
        })
        .filter(item => item.text.length > 0)

      const fullChars = fullTurnBlocks.reduce((acc, b) => acc + b.text.length + 1, 0)

      if (fullTurnBlocks.length === 0) {
        const lines = [`### 对话 ${sources.length}: 《${detail.title}》 (工作区: ${detail.workspace}, ID: ${detail.sessionId})`]
        if (detail.excerpt) lines.push(`- 摘要: ${detail.excerpt.slice(0, Math.min(4000, perSessionBudget))}`)
        sections.push(lines.join('\n'))
        continue
      }

      if (fullChars <= perSessionBudget) {
        const lines = [
          `### 对话 ${sources.length}: 《${detail.title}》 (工作区: ${detail.workspace}, ID: ${detail.sessionId}, 共 ${fullTurnBlocks.length} 轮 · 已全量注入)`,
          ...fullTurnBlocks.map(b => b.text),
        ]
        sections.push(lines.join('\n'))
        continue
      }

      hasCompressed = true
      const lines = [
        `### 对话 ${sources.length}: 《${detail.title}》 (工作区: ${detail.workspace}, ID: ${detail.sessionId}, 共 ${fullTurnBlocks.length} 轮 · 已分层保留：首轮 + 中段目录 + 近期原文)`,
      ]

      if (fullTurnBlocks.length <= 3) {
        const perTurnCap = Math.max(600, Math.floor((perSessionBudget - 120) / fullTurnBlocks.length))
        for (const item of fullTurnBlocks) {
          lines.push(formatClippedTurn(item, perTurnCap))
        }
        sections.push(lines.join('\n'))
        continue
      }

      const headCount = Math.min(2, Math.max(1, fullTurnBlocks.length - 3))
      const headBudget = Math.max(700, Math.floor(perSessionBudget * 0.18))
      const headPerTurn = Math.max(400, Math.floor(headBudget / headCount))
      const headLines = []
      let headUsed = 0
      for (let hIdx = 0; hIdx < headCount; hIdx++) {
        const txt = formatClippedTurn(fullTurnBlocks[hIdx], headPerTurn)
        headLines.push(txt)
        headUsed += txt.length + 1
      }

      const tailBudget = Math.max(1500, Math.floor(perSessionBudget * 0.55))
      const minTailCount = Math.min(3, fullTurnBlocks.length - headCount)
      const tailPerMinCap = Math.max(500, Math.floor(tailBudget / minTailCount))
      const tailPicked = []
      let tailUsed = 0
      let tailStart = fullTurnBlocks.length
      for (let tIdx = fullTurnBlocks.length - 1; tIdx >= headCount; tIdx--) {
        const item = fullTurnBlocks[tIdx]
        const needCount = tailPicked.length < minTailCount
        let candidate = item.text
        if (tailUsed + candidate.length + 1 > tailBudget) {
          if (!needCount) break
          const avail = Math.max(360, Math.min(tailPerMinCap, tailBudget - tailUsed - 1))
          candidate = formatClippedTurn(item, avail)
        }
        tailPicked.unshift({ turnNo: item.turnNo, text: candidate })
        tailUsed += candidate.length + 1
        tailStart = tIdx
        if (tailPicked.length >= minTailCount && tailUsed >= tailBudget) break
      }

      lines.push(...headLines)

      const middleItems = fullTurnBlocks.slice(headCount, tailStart)
      if (middleItems.length > 0) {
        const midHeader = `[中段全轮次目录 · 第 ${middleItems[0].turnNo} 轮 ~ 第 ${middleItems[middleItems.length - 1].turnNo} 轮]`
        const midBudget = Math.max(320, perSessionBudget - headUsed - tailUsed - 180)
        const perMidLineCap = Math.max(48, Math.floor(midBudget / middleItems.length) - 18)
        const pCap = Math.max(20, Math.floor(perMidLineCap * 0.42))
        const rCap = Math.max(24, perMidLineCap - pCap)
        lines.push(midHeader)
        for (const mItem of middleItems) {
          const qp = mItem.prompt ? `问「${compactLine(mItem.prompt, pCap)}」` : ''
          const ar = mItem.response ? `→ 答「${compactLine(mItem.response, rCap)}」` : ''
          lines.push(`- 第 ${mItem.turnNo} 轮: ${qp}${ar}`)
        }
      }

      if (tailPicked.length > 0) {
        lines.push(`[近期完整对话 · 第 ${tailPicked[0].turnNo} 轮 ~ 第 ${tailPicked[tailPicked.length - 1].turnNo} 轮]`)
        for (const tItem of tailPicked) lines.push(tItem.text)
      }

      sections.push(lines.join('\n'))
    }

    const cleanQuestion = String(question ?? '').trim()
    const parts = []
    if (sections.length > 0) {
      const introLines = [`[跨会话神经串接 · 共 ${sources.length} 条来源对话]`]
      if (hasCompressed) {
        introLines.push('> 长对话提示：部分超长对话已采用「首轮原文 + 中段全轮次目录 + 近期原文」分层保留；如需核对早/中段任意一轮的完整代码或细节，请调用工具 neural_read_session_turns(sessionId, startTurn, endTurn, query) 按需读取原文。')
      }
      parts.push(introLines.join('\n'))
      parts.push(sections.join('\n\n'))
    }
    if (cleanQuestion) {
      parts.push(sections.length > 0 ? `基于以上跨会话上下文，请继续处理：\n${cleanQuestion}` : cleanQuestion)
    }
    const prompt = parts.join('\n\n').trim()

    return {
      ok: true,
      prompt,
      charCount: prompt.length,
      hasCompressed,
      sources,
    }
  }

  /** Read fallback chat turns and active turn boundary directly from DSH session_projcache on disk. */
  readProjCacheChatState(sessionId) {
    const cleanId = String(sessionId ?? '').trim()
    if (!cleanId || cleanId.includes('/') || cleanId.includes('\\') || cleanId.includes('..')) {
      return null
    }
    const cacheDir = join(this.cfg.dshHome, 'storages', 'session_projcache', 'sessions')
    const bareId = cleanId.replace(/^session-/, '')
    const candidates = cleanId === bareId
      ? [join(cacheDir, `${cleanId}.json`), join(cacheDir, `session-${cleanId}.json`)]
      : [join(cacheDir, `${cleanId}.json`), join(cacheDir, `${bareId}.json`)]
    try {
      const cacheFile = candidates.find(f => existsSync(f))
      if (!cacheFile) return null
      const parsed = this.guard.readJson(cacheFile)
      const rows = parsed?.record?.rows
      if (!rows || typeof rows !== 'object') return null
      const rawTurns = rows.turnOutline?.val?.turns
      const turns = Array.isArray(rawTurns)
        ? rawTurns
            .filter(t => t && typeof t === 'object')
            .map(t => ({
              turn: t.turn,
              seq: t.seq,
              prompt: typeof t.prompt === 'string' ? t.prompt : '',
              response: typeof t.response === 'string' ? t.response : '',
            }))
        : []
      const boundary = rows.turnBoundary?.val
      const running = Boolean(boundary && boundary.openTurnStartSeq !== null && boundary.openTurnStartSeq !== undefined)
      return { turns, running }
    } catch {
      return null
    }
  }
}
