/**
 * DeepSeek Harness Cordis Host Entry — dsh-neural-studio
 *
 * Mounts:
 *   - HTTP prefix /neural-studio (serves web-dist UI + /api/* knowledge-graph endpoints)
 *   - 4 AI tools: neural_graph_overview, neural_search, neural_item_detail, neural_create_note
 *   - Bundled skill: neural-studio
 *   - Slash command: /neural
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { MODULE_ORDER, moduleMeta, NeuralEngine } from './lib/engine.js'
import { getDeepSeekBalance } from './lib/balance.js'

const PLUGIN_ID = 'dsh-neural-studio'
const HERE = path.dirname(fileURLToPath(import.meta.url))
const WEB_DIST = path.join(HERE, 'web-dist')
const SKILL_DIR = path.join(HERE, 'skills', 'neural-studio')
const SKILL_FILE = path.join(SKILL_DIR, 'SKILL.md')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
}

export const name = PLUGIN_ID
export const inject = ['tools']

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(JSON.stringify(payload))
}

function readJsonBody(req, limitBytes = 2 * 1024 * 1024) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return Promise.resolve(req.body ? JSON.parse(req.body) : {})
    if (typeof req.body === 'object') return Promise.resolve(req.body)
  }
  return new Promise((resolve, reject) => {
    const chunks = []
    let total = 0
    req.on('data', (chunk) => {
      total += chunk.length
      if (total > limitBytes) {
        reject(Object.assign(new Error('Request body too large'), { statusCode: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) { resolve({}); return }
      try { resolve(JSON.parse(raw)) }
      catch { reject(Object.assign(new Error('Invalid JSON body'), { statusCode: 400 })) }
    })
    req.on('error', reject)
  })
}

function loadBundledSkill() {
  const text = fs.readFileSync(SKILL_FILE, 'utf8')
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/.exec(text)
  if (!match) throw new Error('neural-studio SKILL.md requires YAML frontmatter')
  const fields = {}
  for (const line of match[1].split(/\r?\n/)) {
    const m = /^(name|description):\s*(.+)$/.exec(line)
    if (m) fields[m[1]] = m[2].startsWith('"') ? JSON.parse(m[2]) : m[2].trim()
  }
  if (fields.name !== 'neural-studio' || !fields.description) {
    throw new Error('Invalid neural-studio SKILL.md metadata')
  }
  return {
    name: 'neural-studio',
    description: fields.description,
    source: 'bundled',
    path: SKILL_FILE,
    resourceBase: { kind: 'directory', path: SKILL_DIR },
    invocation: { modelInvocable: true, userInvocable: true },
    content: match[2].trim(),
  }
}

function textRender(_args, value) {
  return [{ type: 'text', text: JSON.stringify(value, null, 1) }]
}

/** Extract visible human/assistant text blocks while excluding reasoning/thinking/tool blocks. */
function extractEventText(content) {
  if (typeof content === 'string') return content.trim()
  if (!Array.isArray(content)) return ''
  return content
    .map((b) => {
      if (!b) return ''
      if (typeof b === 'string') return b
      if (b.type && b.type !== 'text') return ''
      if (typeof b.text === 'string') return b.text
      return ''
    })
    .join('')
    .trim()
}

/** Match DSH's canonical turnOutline filter: only real human user/message prompts, not system/turn context reminders. */
function isHumanUserMessageEvent(ev, extractedText = '') {
  const srcKind = ev?.data?.source?.kind
  if (srcKind && srcKind !== 'user') return false
  const id = String(ev?.data?.id || '')
  if (id.startsWith('rewind-')) return false
  const trimmed = String(extractedText || '').trimStart()
  if (trimmed.startsWith('<system-reminder>') || trimmed.startsWith('Time sampled while preparing turn ')) {
    return false
  }
  return true
}

function eventsToRecentTurns(rawEvents, { maxTurns = 24, maxPromptChars = 4000, maxResponseChars = 24000 } = {}) {
  const events = Array.isArray(rawEvents)
    ? rawEvents
    : (rawEvents && typeof rawEvents[Symbol.iterator] === 'function' ? [...rawEvents] : [])
  if (events.length === 0) return []

  const turns = []
  let pendingPrompt = ''
  let pendingResponses = []
  let pendingReasoning = []
  let pendingTools = []
  const flush = () => {
    const p = stripBridgedPromptPrefix(pendingPrompt).trim()
    const r = pendingResponses.join('\n\n').trim()
    const reason = pendingReasoning.join('\n\n').trim()
    if (p || r) {
      const entry = {
        turnIndex: turns.length + 1,
        prompt: p.slice(0, maxPromptChars),
        response: r.slice(0, maxResponseChars),
      }
      if (reason) entry.reasoning = reason.slice(0, 12000)
      if (pendingTools.length > 0) entry.tools = pendingTools.map(t => ({ ...t }))
      turns.push(entry)
    }
    pendingPrompt = ''
    pendingResponses = []
    pendingReasoning = []
    pendingTools = []
  }

  for (const ev of events) {
    if (!ev || typeof ev !== 'object') continue
    const type = String(ev.type || '')
    if (type === 'user/message') {
      const text = extractEventText(ev.data?.content ?? ev.data?.message?.content)
      if (!text || !isHumanUserMessageEvent(ev, text)) continue
      if (pendingPrompt || pendingResponses.length > 0) flush()
      pendingPrompt = text
    } else if (type === 'tool/result') {
      const callId = String(ev.data?.callId || ev.data?.id || '')
      const isErr = Boolean(ev.data?.isError || ev.data?.error)
      if (callId && isErr) {
        const match = pendingTools.find(t => t.id === callId)
        if (match) match.status = 'error'
      }
    } else if (type === 'assistant/message' || type === 'model/message' || type === 'assistant/text') {
      const content = ev.data?.content ?? ev.data?.message?.content ?? ev.data?.text
      const stepReasoning = extractReasoningText(content)
      if (stepReasoning) pendingReasoning.push(stepReasoning)
      const stepTools = extractToolCalls(content)
      if (stepTools.length > 0) pendingTools.push(...stepTools)
      const text = extractEventText(content)
      if (text) pendingResponses.push(text)
    }
  }
  flush()
  return maxTurns > 0 ? turns.slice(-maxTurns) : turns
}

/** Collect raw session events across DSH live sessions, sessionController history, and sessionQuery. */
async function readRawSessionEvents(services, sessionId) {
  const sid = String(sessionId ?? '').trim()
  if (!sid || !services) return []

  try {
    const live = services.sessions?.get?.(sid)
    if (live && typeof live.snapshotEvents === 'function') {
      const ev = live.snapshotEvents()
      const arr = Array.isArray(ev) ? ev : [...ev]
      if (arr.length > 0) return arr
    }
    if (live && typeof live.seq === 'number' && typeof live.eventAt === 'function') {
      const arr = []
      for (let s = 0; s < live.seq; s++) {
        const ev = live.eventAt(s)
        if (ev) arr.push(ev)
      }
      if (arr.length > 0) return arr
    }
  } catch { /* ignore */ }

  try {
    const controller = services.sessionController
    if (controller && typeof controller.events === 'function') {
      const page = await controller.events(
        { address: { kind: 'session', sessionId: sid }, maxMessages: 2000 },
        new AbortController().signal,
      )
      if (Array.isArray(page?.records)) {
        const arr = page.records.map(r => (r && typeof r === 'object' && 'event' in r ? r.event : r)).filter(Boolean)
        if (arr.length > 0) return arr
      }
      if (Array.isArray(page?.events) && page.events.length > 0) return page.events
      if (Array.isArray(page?.items) && page.items.length > 0) return page.items
      if (Array.isArray(page) && page.length > 0) return page
    }
    if (controller && typeof controller.inspect === 'function') {
      const inspected = await controller.inspect(sid)
      const ev = inspected?.events
      if (ev) {
        const arr = Array.isArray(ev) ? ev : [...ev]
        if (arr.length > 0) return arr
      }
    }
  } catch { /* ignore */ }

  try {
    const query = services.sessionQuery
    if (query && typeof query.observeSession === 'function') {
      const observed = await query.observeSession(sid, {
        signal: new AbortController().signal,
        projectionMode: 'none',
      })
      try {
        const ev = observed?.events
        if (ev) {
          const arr = Array.isArray(ev) ? ev : [...ev]
          if (arr.length > 0) return arr
        }
      } finally {
        try {
          if (typeof observed?.[Symbol.dispose] === 'function') observed[Symbol.dispose]()
          else if (typeof observed?.dispose === 'function') observed.dispose()
          else if (typeof observed?.close === 'function') observed.close()
        } catch { /* ignore */ }
      }
    }
  } catch { /* ignore */ }

  return []
}

async function readLiveSessionTurns(services, sessionId, opts = {}) {
  const events = await readRawSessionEvents(services, sessionId)
  return events.length > 0 ? eventsToRecentTurns(events, opts) : []
}

function stripBridgedPromptPrefix(text) {
  const clean = String(text ?? '').trim()
  if (!clean.startsWith('[跨会话神经串接 ·')) return clean
  const marker = '基于以上跨会话上下文，请继续处理：\n'
  const idx = clean.indexOf(marker)
  if (idx >= 0) {
    const tail = clean.slice(idx + marker.length).trim()
    if (tail) return tail
  }
  return clean
}

function extractBridgedSourcesFromEvents(rawEvents) {
  const events = Array.isArray(rawEvents)
    ? rawEvents
    : (rawEvents && typeof rawEvents[Symbol.iterator] === 'function' ? [...rawEvents] : [])
  const seen = new Set()
  const sources = []
  const re = /### 对话 \d+:\s*《([^》]+)》\s*\(工作区:\s*([^,]+),\s*ID:\s*([^)]+)\)/g

  for (const ev of events) {
    if (!ev || ev.type !== 'user/message') continue
    const raw = extractEventText(ev.data?.content ?? ev.data?.message?.content)
    if (!raw || !raw.includes('[跨会话神经串接')) continue
    re.lastIndex = 0
    let match
    while ((match = re.exec(raw)) !== null) {
      const title = String(match[1] || '').trim()
      const workspace = String(match[2] || '').trim()
      const sessionId = String(match[3] || '').trim()
      if (!sessionId || seen.has(sessionId)) continue
      seen.add(sessionId)
      sources.push({ sessionId, title, workspace, turns: 0, excerpt: '' })
    }
  }
  return sources
}

function extractChatAssistantText(content) {
  return extractEventText(content)
}

function extractReasoningText(content) {
  if (!Array.isArray(content)) return ''
  return content
    .map((b) => {
      if (!b || typeof b !== 'object') return ''
      if ((b.type === 'reasoning' || b.type === 'thinking') && typeof b.text === 'string') {
        return b.text.trim()
      }
      return ''
    })
    .filter(Boolean)
    .join('\n\n')
    .trim()
}

function extractToolCalls(content) {
  if (!Array.isArray(content)) return []
  const calls = []
  for (const b of content) {
    if (!b || typeof b !== 'object') continue
    if (b.type === 'tool-call' || b.type === 'tool_use') {
      const name = String(b.name || b.toolName || 'tool').trim()
      if (!name) continue
      calls.push({
        id: String(b.id || b.callId || ''),
        name,
        status: 'done',
      })
    }
  }
  return calls
}

async function readControllerRunning(controller, sessionId) {
  if (!controller || typeof controller.state !== 'function' || !sessionId) return null
  try {
    const st = await controller.state({ sessionId }, new AbortController().signal)
    if (!st || typeof st !== 'object') return null
    if (typeof st.running === 'boolean') return st.running
    if (typeof st.active === 'boolean') return st.active
    if (typeof st.turnActive === 'boolean') return st.turnActive
    if (typeof st.status === 'string') {
      return st.status === 'running' || st.status === 'active' || st.status === 'busy'
    }
  } catch { /* ignore */ }
  return null
}

function parseChatEvents(rawEvents, chatMeta) {
  const events = Array.isArray(rawEvents)
    ? rawEvents
    : (rawEvents && typeof rawEvents[Symbol.iterator] === 'function' ? [...rawEvents] : [])
  const messages = []
  const byId = new Map()
  let lastTurnStart = -1
  let lastTurnEnd = -1
  let turnStartTime = 0
  let lastTurnBlocked = false
  let seqIdx = 0
  let userTurnIdx = 0
  let assistantCount = 0
  let pendingReasoningParts = []
  let pendingTools = []

  for (const ev of events) {
    if (!ev || typeof ev !== 'object') continue
    const seq = typeof ev.seq === 'number' ? ev.seq : seqIdx++
    const type = String(ev.type || '')
    const evTime = Number(ev.timestamp ?? ev.ts ?? ev.time) || 0
    if (type === 'turn/start') {
      lastTurnStart = Math.max(lastTurnStart, seq)
      turnStartTime = evTime
      lastTurnBlocked = false
      pendingReasoningParts = []
      pendingTools = []
      continue
    }
    if (type === 'turn/end') {
      lastTurnEnd = Math.max(lastTurnEnd, seq)
      const endReason = String(ev.data?.reason?.kind || '')
      lastTurnBlocked = endReason === 'blocked'
      const lastMsg = messages[messages.length - 1]
      if (lastMsg && lastMsg.role === 'assistant' && turnStartTime > 0 && evTime >= turnStartTime) {
        lastMsg.durationMs = evTime - turnStartTime
      }
      turnStartTime = 0
      continue
    }
    if (type === 'tool/result') {
      const callId = String(ev.data?.callId || ev.data?.id || '')
      const isErr = Boolean(ev.data?.isError || ev.data?.error)
      if (callId && isErr) {
        const match = pendingTools.find(t => t.id === callId)
          ?? messages[messages.length - 1]?.tools?.find(t => t.id === callId)
        if (match) match.status = 'error'
      }
      continue
    }
    if (type === 'user/message') {
      const rawText = extractEventText(ev.data?.content ?? ev.data?.message?.content)
      if (!isHumanUserMessageEvent(ev, rawText)) continue
      const id = String(ev.data?.id || '')
      const rpcId = String(ev.data?.source?.rpcId || '')
      const override = (rpcId ? chatMeta?.userPromptDisplayByReq?.get(rpcId) : undefined)
        ?? chatMeta?.userPrompts?.[userTurnIdx]
      const text = override?.text || stripBridgedPromptPrefix(rawText)
      userTurnIdx++
      if (!text) continue
      const msgObj = {
        id: id || `u-${messages.length}`,
        role: 'user',
        text,
        sourceCount: override?.sourceCount ?? 0,
      }
      if (id && byId.has(id)) {
        Object.assign(byId.get(id), msgObj)
      } else {
        if (id) byId.set(id, msgObj)
        messages.push(msgObj)
      }
    } else if (type === 'assistant/message' || type === 'model/message' || type === 'assistant/text') {
      const content = ev.data?.content ?? ev.data?.message?.content ?? ev.data?.text
      const stepReasoning = extractReasoningText(content)
      if (stepReasoning) pendingReasoningParts.push(stepReasoning)
      const stepTools = extractToolCalls(content)
      if (stepTools.length > 0) pendingTools.push(...stepTools)

      const text = extractChatAssistantText(content)
      if (!text) continue
      const rawMsgId = ev.data?.message?.id || ev.data?.id
      const id = rawMsgId ? String(rawMsgId) : ''
      const msgObj = {
        id: id || `a-${messages.length}`,
        role: 'assistant',
        text,
      }
      if (pendingReasoningParts.length > 0) {
        msgObj.reasoning = pendingReasoningParts.join('\n\n')
      }
      if (pendingTools.length > 0) {
        msgObj.tools = pendingTools.map(t => ({ ...t }))
      }
      if (turnStartTime > 0 && evTime >= turnStartTime) {
        msgObj.durationMs = evTime - turnStartTime
      }
      pendingReasoningParts = []
      pendingTools = []

      if (id && byId.has(id)) {
        Object.assign(byId.get(id), msgObj)
      } else {
        if (id) byId.set(id, msgObj)
        messages.push(msgObj)
        assistantCount++
      }
    }
  }

  return appendStreamingAndComputeState(
    messages,
    assistantCount,
    chatMeta,
    lastTurnStart > lastTurnEnd,
    pendingReasoningParts,
    pendingTools,
    lastTurnBlocked,
  )
}

function appendStreamingAndComputeState(messages, assistantCount, chatMeta, baseRunning, pendingReasoningParts = [], pendingTools = [], blocked = false) {
  const baselineCount = chatMeta?.assistantCountAtSend ?? 0
  if (chatMeta && (assistantCount > baselineCount || (blocked && !baseRunning))) {
    chatMeta.lastSendAt = 0
  }

  const streamText = String(chatMeta?.streamingText || '')
  const trimmedStream = streamText.trim()
  const streamReasoning = String(chatMeta?.streamingReasoning || '').trim()
  const combinedReasoning = [...pendingReasoningParts, ...(streamReasoning ? [streamReasoning] : [])]
    .filter(Boolean)
    .join('\n\n')
    .trim()
  const lastCommittedAssistant = [...messages].reverse().find(m => m.role === 'assistant')?.text?.trim() || ''
  const streamExpired = Boolean(
    !chatMeta?.streamingActive &&
    chatMeta?.streamingEndedAt &&
    Date.now() - chatMeta.streamingEndedAt > 3000,
  )
  const turnCommitted = Boolean(!chatMeta?.streamingActive && !baseRunning && assistantCount > baselineCount)

  if (chatMeta && !chatMeta.streamingActive && (trimmedStream || streamReasoning)) {
    if (lastCommittedAssistant === trimmedStream || turnCommitted || streamExpired) {
      chatMeta.streamingText = ''
      chatMeta.streamingReasoning = ''
    }
  }

  const hasLivePayload = Boolean(
    trimmedStream ||
    (chatMeta?.streamingActive && combinedReasoning) ||
    (baseRunning && (combinedReasoning || pendingTools.length > 0)),
  )
  const showStream = Boolean(
    hasLivePayload &&
    (chatMeta?.streamingActive || baseRunning || (!turnCommitted && lastCommittedAssistant !== trimmedStream && !streamExpired)),
  )
  if (showStream) {
    messages.push({
      id: 'stream-live',
      role: 'assistant',
      text: streamText,
      ...(combinedReasoning ? { reasoning: combinedReasoning } : {}),
      ...(pendingTools.length > 0 ? { tools: pendingTools.map(t => ({ ...t })) } : {}),
      streaming: true,
    })
  }

  const awaitingReply = Boolean(
    !blocked &&
    chatMeta?.lastSendAt &&
    Date.now() - chatMeta.lastSendAt < 15000 &&
    assistantCount <= baselineCount,
  )
  const running = Boolean(baseRunning || chatMeta?.streamingActive || awaitingReply)
  return { messages, running, assistantCount, blocked: Boolean(blocked && !baseRunning) }
}

function buildProjCacheMessages(cacheState, chatMeta) {
  if (!cacheState || !Array.isArray(cacheState.turns) || cacheState.turns.length === 0) {
    return null
  }
  const messages = []
  let assistantCount = 0
  cacheState.turns.forEach((t, idx) => {
    const promptOverride = chatMeta?.userPrompts?.[idx]
    const promptText = promptOverride?.text || stripBridgedPromptPrefix(t.prompt)
    if (promptText) {
      messages.push({
        id: `pc-u-${idx}`,
        role: 'user',
        text: promptText,
        sourceCount: promptOverride?.sourceCount ?? 0,
      })
    }
    const respText = String(t.response || '').trim()
    if (respText) {
      messages.push({
        id: `pc-a-${idx}`,
        role: 'assistant',
        text: respText,
      })
      assistantCount++
    }
  })

  return appendStreamingAndComputeState(messages, assistantCount, chatMeta, cacheState.running)
}

function normalizeWorkspaceName(name) {
  return String(name ?? '').trim().toLowerCase().replace(/[\s_-]+/g, '')
}

function isSessionArchived(services, engine, sessionId) {
  const sid = String(sessionId ?? '').trim()
  if (!sid) return false
  const liveArchived = services?.workspaceRegistry?.archivedSessionIds
  if (Array.isArray(liveArchived)) {
    return liveArchived.includes(sid)
  }
  try {
    const wsJson = engine?.guard?.readJson?.(path.join(engine.cfg.dshHome, 'storages', 'workspace.json'))
    const diskArchived = wsJson?.global?.archivedSessionIds
    if (Array.isArray(diskArchived)) {
      return diskArchived.includes(sid)
    }
  } catch { /* ignore */ }
  return false
}

/** Find existing `Project_串接` workspace or create it natively via DSH workspaceRegistry on first use. */
async function ensureBridgeWorkspace(services, engine, config = {}) {
  const registry = services?.workspaceRegistry
  if (!registry || typeof registry.list !== 'function') return null

  const targetTitle = String(config?.bridgeWorkspaceTitle || 'Project_串接').trim() || 'Project_串接'
  const normTarget = normalizeWorkspaceName(targetTitle)
  const list = Array.isArray(registry.list()) ? registry.list() : []
  const existing = list.find((w) => {
    if (!w) return false
    if (normalizeWorkspaceName(w.title) === normTarget) return true
    if (w.path && normalizeWorkspaceName(path.basename(String(w.path))) === normTarget) return true
    return false
  })
  if (existing) {
    return {
      workspaceId: existing.id,
      title: existing.title || targetTitle,
      path: existing.path,
      created: false,
    }
  }

  if (typeof registry.create !== 'function') return null
  let targetDir = config?.bridgeWorkspacePath ? String(config.bridgeWorkspacePath).trim() : ''
  if (!targetDir) {
    const anchor = list.find(w => w?.path && !String(w.path).toLowerCase().includes('default-workspace'))
      ?? list.find(w => w?.path)
    targetDir = anchor?.path
      ? path.join(path.dirname(String(anchor.path)), targetTitle)
      : path.join(engine.cfg.dshHome, 'workspaces', targetTitle)
  }

  fs.mkdirSync(targetDir, { recursive: true })
  const createdWs = await registry.create(targetDir, targetTitle)
  return {
    workspaceId: createdWs.id,
    title: createdWs.title || targetTitle,
    path: createdWs.path || targetDir,
    created: true,
  }
}

function buildToolDefinitions(engine, getLiveServices) {
  return [
    {
      name: 'neural_graph_overview',
      description: '读取神经串接知识图谱的全局概览：内容节点数、概念数、双向共振连接数、五大模块分布、连接最密的核心枢纽、高频概念及未探索边界。',
      parameters: {
        type: 'object',
        properties: {
          mode: {
            type: 'string',
            enum: ['real', 'mock'],
            description: '可选：切换数据源模式（real 为本机真实会话与笔记，mock 为演示语料）。不传则沿用当前模式。',
          },
          reindex: {
            type: 'boolean',
            description: '可选：是否先重新扫描索引后再返回统计。',
          },
        },
        required: [],
        additionalProperties: false,
      },
      output: { schema: { type: 'object', additionalProperties: true }, render: textRender },
      async execute(args = {}) {
        if (args.mode === 'real' || args.mode === 'mock') engine.setMode(args.mode)
        else if (args.reindex) engine.rebuild()
        const g = engine.graph
        return {
          ok: true,
          mode: g.mode,
          stats: g.stats,
          modules: g.modules.map(m => ({ id: m.id, cn: m.cn, count: m.count, degree: m.degree, chars: m.chars })),
          topConnected: g.topConnected.slice(0, 8),
          topConcepts: g.topConcepts.slice(0, 12),
          unexploredConcepts: g.unexploredConcepts.slice(0, 10),
          sources: g.sources,
        }
      },
    },
    {
      name: 'neural_search',
      description: '按关键词、模块分类检索神经串接中的历史会话与本地笔记，返回匹配条目列表与摘要。',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: '搜索关键词（匹配标题、标签、概念或正文摘要）。',
          },
          module: {
            type: 'string',
            enum: ['works', 'drafts', 'ideas', 'methods'],
            description: '可选：限定归属模块。',
          },
          limit: {
            type: 'integer',
            minimum: 1,
            maximum: 50,
            description: '最多返回条数，默认 12。',
          },
        },
        required: [],
        additionalProperties: false,
      },
      output: { schema: { type: 'object', additionalProperties: true }, render: textRender },
      async execute(args = {}) {
        const res = engine.search({
          module: args.module,
          q: args.query,
          limit: args.limit ?? 12,
        })
        return {
          ok: true,
          total: res.total,
          items: res.items.map(i => ({
            id: i.id,
            module: i.module,
            kind: i.kind,
            title: i.title,
            subtitle: i.subtitle,
            concepts: i.concepts,
            excerpt: i.excerpt,
            updatedAt: i.updatedAt,
          })),
        }
      },
    },
    {
      name: 'neural_item_detail',
      description: '获取神经串接中单个节点（会话或笔记）的完整正文、结构指标、关联概念及双向共振条目。',
      parameters: {
        type: 'object',
        required: ['id'],
        properties: {
          id: {
            type: 'string',
            description: '节点 ID（可从 neural_graph_overview 或 neural_search 结果获取，如 s:session-... 或 m:...）。',
          },
        },
        additionalProperties: false,
      },
      output: { schema: { type: 'object', additionalProperties: true }, render: textRender },
      async execute(args = {}) {
        const detail = engine.detail(String(args.id ?? ''))
        if (!detail) return { ok: false, error: 'not-found', id: args.id }
        return {
          ok: true,
          id: detail.id,
          kind: detail.kind,
          module: detail.module,
          title: detail.title,
          subtitle: detail.subtitle,
          degree: detail.degree,
          concepts: detail.concepts,
          related: detail.related,
          metrics: detail.metrics,
          body: detail.body ?? detail.excerpt,
        }
      },
    },
    {
      name: 'neural_create_note',
      description: '将复盘结论、可复用方法、灵感选题或成稿写入神经串接笔记目录并立即刷新知识图谱索引。',
      parameters: {
        type: 'object',
        required: ['title', 'body'],
        properties: {
          title: {
            type: 'string',
            description: '笔记标题。',
          },
          module: {
            type: 'string',
            enum: ['works', 'drafts', 'ideas', 'methods'],
            description: '归属模块：works(作品库)、drafts(创作台)、ideas(选题池)、methods(方法库)，默认 drafts。',
          },
          tags: {
            type: 'array',
            items: { type: 'string' },
            description: '概念标签列表（用于自动建立知识图谱双链共振）。',
          },
          body: {
            type: 'string',
            description: 'Markdown 正文内容，可包含 #标签 和 [[双链]]。',
          },
        },
        additionalProperties: false,
      },
      output: { schema: { type: 'object', additionalProperties: true }, render: textRender },
      async execute(args = {}) {
        const created = engine.createNote({
          title: args.title,
          module: args.module || 'drafts',
          tags: Array.isArray(args.tags) ? args.tags : [],
          body: args.body,
        })
        return {
          ok: true,
          createdId: created.createdId,
          filePath: created.filePath,
          stats: created.graph.stats,
        }
      },
    },
    {
      name: 'neural_read_session_turns',
      description: '读取任意历史会话（包括多轮长对话早期或中段轮次）的完整提问与回复原文。支持按轮次范围 [startTurn..endTurn] 读取，或按关键词 query 检索命中轮次。',
      parameters: {
        type: 'object',
        required: ['sessionId'],
        properties: {
          sessionId: {
            type: 'string',
            description: '目标会话 ID（来自串接上下文中标注的 ID: session-...，或 neural_search 返回的 id）。',
          },
          startTurn: {
            type: 'integer',
            minimum: 1,
            description: '起始轮次编号（从 1 开始）；不传且未传 query 时默认从第 1 轮开始。',
          },
          endTurn: {
            type: 'integer',
            minimum: 1,
            description: '结束轮次编号（含）；默认从 startTurn 起最多读取 6 轮。',
          },
          query: {
            type: 'string',
            description: '可选：关键词检索（忽略大小写），返回包含该词的历史轮次原文（最多 10 轮）。',
          },
          maxCharsPerTurn: {
            type: 'integer',
            minimum: 500,
            maximum: 24000,
            description: '每轮返回正文上限字符数，默认 6000。',
          },
        },
        additionalProperties: false,
      },
      output: { schema: { type: 'object', additionalProperties: true }, render: textRender },
      async execute(args = {}) {
        const sid = String(args.sessionId ?? '').trim().replace(/^s:/, '')
        if (!sid) return { ok: false, error: 'missing-session-id' }
        const services = typeof getLiveServices === 'function' ? getLiveServices() : null
        let rawTurns = await readLiveSessionTurns(services, sid, {
          maxTurns: 0,
          maxPromptChars: 12000,
          maxResponseChars: 40000,
        })
        if (rawTurns.length === 0) {
          const cached = engine.readProjCacheChatState(sid)
          if (cached?.turns?.length) rawTurns = cached.turns
        }
        const detail = engine.sessionDetail(sid, rawTurns)
        if (rawTurns.length === 0 && detail?.recentTurns?.length) {
          rawTurns = detail.recentTurns
        }
        if (!detail && rawTurns.length === 0) {
          return { ok: false, error: 'not-found', sessionId: sid }
        }
        const normalized = rawTurns.map((t, idx) => ({
          turn: Number.isFinite(Number(t.turnIndex))
            ? Number(t.turnIndex)
            : Number.isFinite(Number(t.turn))
              ? Number(t.turn)
              : idx + 1,
          prompt: String(t.prompt || ''),
          response: String(t.response || ''),
        }))
        const totalTurns = normalized.length
        const perTurnLimit = Math.max(500, Math.min(24000, Number(args.maxCharsPerTurn) || 6000))
        const cleanQuery = typeof args.query === 'string' ? args.query.trim().toLowerCase() : ''

        let selected
        if (cleanQuery) {
          selected = normalized
            .filter(t => t.prompt.toLowerCase().includes(cleanQuery) || t.response.toLowerCase().includes(cleanQuery))
            .slice(0, 10)
        } else {
          const startTurn = Math.max(1, Number(args.startTurn) || 1)
          const endTurn = Math.max(startTurn, Math.min(totalTurns, Number(args.endTurn) || Math.min(totalTurns, startTurn + 5)))
          selected = normalized.filter(t => t.turn >= startTurn && t.turn <= endTurn)
        }

        return {
          ok: true,
          sessionId: detail?.sessionId || sid,
          title: detail?.title || sid,
          workspace: detail?.workspace || '未分组',
          totalTurns,
          returnedCount: selected.length,
          turns: selected.map(t => ({
            turn: t.turn,
            prompt: t.prompt.slice(0, perTurnLimit),
            response: t.response.slice(0, perTurnLimit),
          })),
        }
      },
    },
  ]
}

export function apply(ctx, config = {}) {
  const engine = new NeuralEngine(config)
  engine.rebuild()

  const disposers = []
  let disposed = false
  const bridgeChats = new Map()
  let hostController = null
  let hostSessions = null
  let hostSessionQuery = null
  let hostWorkspaceRegistry = null

  const safeGet = (svcName) => {
    try { return ctx[svcName] ?? (typeof ctx.get === 'function' ? ctx.get(svcName) : undefined) }
    catch { return undefined }
  }

  const getController = () => hostController ?? safeGet('sessionController')
  const getLiveServices = () => ({
    sessionController: hostController ?? safeGet('sessionController'),
    sessions: hostSessions ?? safeGet('sessions'),
    sessionQuery: hostSessionQuery ?? safeGet('sessionQuery'),
    workspaceRegistry: hostWorkspaceRegistry ?? safeGet('workspaceRegistry'),
  })

  const ctrlFiber = ctx.inject(['sessionController'], (subCtx) => {
    if (disposed) return
    hostController = subCtx.sessionController ?? (typeof subCtx.get === 'function' ? subCtx.get('sessionController') : undefined)
    return () => { hostController = null }
  })

  const sessionsFiber = ctx.inject(['sessions'], (subCtx) => {
    if (disposed) return
    hostSessions = subCtx.sessions ?? (typeof subCtx.get === 'function' ? subCtx.get('sessions') : undefined)
    return () => { hostSessions = null }
  })

  const queryFiber = ctx.inject(['sessionQuery'], (subCtx) => {
    if (disposed) return
    hostSessionQuery = subCtx.sessionQuery ?? (typeof subCtx.get === 'function' ? subCtx.get('sessionQuery') : undefined)
    return () => { hostSessionQuery = null }
  })

  const workspaceFiber = ctx.inject(['workspaceRegistry'], (subCtx) => {
    if (disposed) return
    hostWorkspaceRegistry = subCtx.workspaceRegistry ?? (typeof subCtx.get === 'function' ? subCtx.get('workspaceRegistry') : undefined)
    return () => { hostWorkspaceRegistry = null }
  })

  if (typeof ctx.on === 'function') {
    try {
      const offStream = ctx.on('agent/assistant-stream', ({ agent, frame }) => {
        const sid = agent?.session?.id
        const chatMeta = sid ? bridgeChats.get(sid) : undefined
        if (!chatMeta || !frame) return
        if (frame.type === 'start') {
          chatMeta.streamingText = ''
          chatMeta.streamingReasoning = ''
          chatMeta.streamingActive = true
          chatMeta.streamingEndedAt = 0
        } else if (frame.type === 'chunk') {
          if (frame.chunk?.type === 'text-delta' && typeof frame.chunk.text === 'string') {
            chatMeta.streamingText = (chatMeta.streamingText || '') + frame.chunk.text
          } else if (frame.chunk?.type === 'reasoning-delta' && typeof frame.chunk.text === 'string') {
            chatMeta.streamingReasoning = (chatMeta.streamingReasoning || '') + frame.chunk.text
          }
          chatMeta.streamingActive = true
        } else if (frame.type === 'end') {
          chatMeta.streamingActive = false
          chatMeta.streamingEndedAt = Date.now()
        }
      }, { global: true })
      if (typeof offStream === 'function') disposers.push(offStream)
    } catch { /* ignore if host does not emit assistant stream events */ }
  }

  // 1. Register 5 AI tools on Cordis tools service
  const tools = buildToolDefinitions(engine, getLiveServices)
  for (const def of tools) {
    const dispose = ctx.tools.register(def)
    if (typeof dispose === 'function') disposers.push(dispose)
  }

  // 2. Mount HTTP static + API routes under /neural-studio
  const webFiber = ctx.inject(['webServer'], (subCtx) => {
    if (disposed) return
    const ws = subCtx.webServer ?? (typeof subCtx.get === 'function' ? subCtx.get('webServer') : undefined)
    if (!ws || typeof ws.register !== 'function') return

    const removeRoute = ws.register({
      kind: 'prefix',
      path: '/neural-studio',
      handler: async (req, res) => {
        try {
          const url = new URL(String(req.url || '/neural-studio'), 'http://127.0.0.1')
          let subPath = url.pathname
          if (subPath.startsWith('/neural-studio')) subPath = subPath.slice('/neural-studio'.length)
          if (!subPath || subPath === '') subPath = '/'

          // API routes
          if (subPath.startsWith('/api/')) {
            if (req.method === 'GET' && subPath === '/api/health') {
              return sendJson(res, 200, {
                ok: true,
                mode: engine.mode,
                rev: engine.graph.rev,
                elapsedMs: engine.graph.elapsedMs,
                stats: engine.graph.stats,
                focus: engine.focus,
                sources: engine.graph.sources,
                warnings: engine.graph.warnings,
                guard: engine.guard.stats(),
                lastError: engine.lastError,
              })
            }
            if (req.method === 'GET' && subPath === '/api/balance') {
              const force = url.searchParams.get('refresh') === '1'
              const payload = await getDeepSeekBalance({ dshHome: engine.cfg.dshHome, force })
              return sendJson(res, 200, payload)
            }
            if (req.method === 'GET' && subPath === '/api/graph') {
              engine.refreshIfStale()
              return sendJson(res, 200, engine.listPayload())
            }
            if (req.method === 'GET' && subPath === '/api/workspaces') {
              engine.refreshIfStale()
              return sendJson(res, 200, engine.workspacesPayload())
            }
            if (req.method === 'GET' && subPath.startsWith('/api/session/')) {
              const sid = decodeURIComponent(subPath.slice('/api/session/'.length))
              const liveTurns = await readLiveSessionTurns(getLiveServices(), sid)
              const detail = engine.sessionDetail(sid, liveTurns)
              if (!detail) return sendJson(res, 404, { error: 'session-not-found', sessionId: sid })
              return sendJson(res, 200, detail)
            }
            if (req.method === 'POST' && subPath === '/api/bridge') {
              const body = await readJsonBody(req)
              const sessionIds = Array.isArray(body?.sessionIds) ? body.sessionIds : []
              const question = String(body?.question ?? '')
              const liveMap = new Map()
              const services = getLiveServices()
              for (const sid of sessionIds.slice(0, 12)) {
                const cleanSid = String(sid ?? '').trim()
                if (!cleanSid || liveMap.has(cleanSid)) continue
                const turns = await readLiveSessionTurns(services, cleanSid, {
                  maxTurns: 0,
                  maxPromptChars: 12000,
                  maxResponseChars: 40000,
                })
                if (turns.length > 0) liveMap.set(cleanSid, turns)
              }
              return sendJson(res, 200, engine.buildBridgePrompt({ sessionIds, question, liveTurnsBySession: liveMap }))
            }
            if (req.method === 'POST' && subPath === '/api/chat/send') {
              const services = getLiveServices()
              const controller = services.sessionController
              if (!controller || typeof controller.create !== 'function' || typeof controller.prompt !== 'function') {
                return sendJson(res, 503, { ok: false, error: 'DeepSeek sessionController 服务未就绪' })
              }
              const body = await readJsonBody(req)
              const sourceSessionIds = Array.isArray(body?.sourceSessionIds)
                ? body.sourceSessionIds.map(s => String(s ?? '').trim()).filter(Boolean)
                : []
              const cleanMessage = String(body?.message ?? '').trim()
              if (!cleanMessage && sourceSessionIds.length === 0) {
                return sendJson(res, 400, { ok: false, error: '请先选择串接对话或输入问题' })
              }

              let sid = String(body?.sessionId ?? '').trim()
              let recreatedFromArchived = false
              if (sid && isSessionArchived(services, engine, sid)) {
                sid = ''
                recreatedFromArchived = true
              }
              let created = false
              let bridgeWs = null
              if (!sid) {
                try {
                  bridgeWs = await ensureBridgeWorkspace(services, engine, config)
                } catch { /* fallback cleanly to caller workspaceId/cwd */ }

                const targetWorkspaceId = bridgeWs?.workspaceId
                  || (body?.workspaceId ? String(body.workspaceId).trim() : '')
                const targetCwd = bridgeWs?.path
                  || (body?.cwd ? String(body.cwd) : undefined)
                let createdRes
                if (targetWorkspaceId) {
                  try {
                    createdRes = await controller.create({ workspaceId: targetWorkspaceId })
                  } catch {
                    createdRes = await controller.create(targetCwd ? { cwd: targetCwd } : {})
                  }
                } else {
                  createdRes = await controller.create(targetCwd ? { cwd: targetCwd } : {})
                }
                sid = String(createdRes?.sessionId || '').trim()
                if (!sid) {
                  return sendJson(res, 500, { ok: false, error: '创建新会话失败' })
                }
                created = true
                if (typeof controller.rename === 'function') {
                  const titleBase = cleanMessage || '跨会话神经串接'
                  const title = `神经串接 · ${titleBase.replace(/\s+/g, ' ').slice(0, 24)}`
                  try { await controller.rename({ sessionId: sid, title }) } catch { /* ignore rename fail */ }
                }
              }

              let chatMeta = bridgeChats.get(sid)
              if (!chatMeta) {
                chatMeta = {
                  wiredSourceIds: new Set(),
                  sources: [],
                  userPromptDisplayByReq: new Map(),
                  userPrompts: [],
                  assistantCountAtSend: 0,
                  lastSendAt: 0,
                  streamingText: '',
                  streamingReasoning: '',
                  streamingActive: false,
                }
                bridgeChats.set(sid, chatMeta)
              }

              if (created) {
                chatMeta.assistantCountAtSend = 0
              } else {
                const prevEvents = await readRawSessionEvents(services, sid)
                const prevParsed = prevEvents.length > 0 ? parseChatEvents(prevEvents, chatMeta) : null
                if (prevParsed) {
                  chatMeta.assistantCountAtSend = prevParsed.assistantCount
                } else {
                  const cacheState = engine.readProjCacheChatState(sid)
                  chatMeta.assistantCountAtSend = cacheState?.turns?.filter(t => String(t.response || '').trim()).length ?? 0
                }
              }

              const newSourceIds = sourceSessionIds.filter(id => !chatMeta.wiredSourceIds.has(id))
              let fullPrompt = cleanMessage
              if (newSourceIds.length > 0) {
                const liveMap = new Map()
                for (const srcId of newSourceIds.slice(0, 12)) {
                  const turns = await readLiveSessionTurns(services, srcId, {
                    maxTurns: 0,
                    maxPromptChars: 12000,
                    maxResponseChars: 40000,
                  })
                  if (turns.length > 0) liveMap.set(srcId, turns)
                }
                const bridged = engine.buildBridgePrompt({
                  sessionIds: newSourceIds,
                  question: cleanMessage || '请先梳理并总结以上几条对话的核心脉络与关键结论，等待我下一步追问。',
                  liveTurnsBySession: liveMap,
                })
                fullPrompt = bridged.prompt || cleanMessage
                for (const id of newSourceIds) chatMeta.wiredSourceIds.add(id)
                for (const src of bridged.sources || []) {
                  if (!chatMeta.sources.some(s => s.sessionId === src.sessionId)) {
                    chatMeta.sources.push(src)
                  }
                }
              }

              const requestId = `ns-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
              const displayMsg = cleanMessage || `请梳理并融合已串接的 ${newSourceIds.length} 条对话上下文`
              const displayEntry = {
                requestId,
                text: displayMsg,
                sourceCount: newSourceIds.length,
              }
              chatMeta.userPromptDisplayByReq.set(requestId, displayEntry)
              chatMeta.userPrompts.push(displayEntry)
              chatMeta.streamingText = ''
              chatMeta.streamingReasoning = ''
              chatMeta.streamingActive = false
              chatMeta.lastSendAt = Date.now()

              await controller.prompt(
                {
                  sessionId: sid,
                  requestId,
                  mode: 'queue',
                  content: [{ type: 'text', text: fullPrompt }],
                },
                new AbortController().signal,
              )

              return sendJson(res, 200, {
                ok: true,
                sessionId: sid,
                created,
                recreatedFromArchived,
                requestId,
                sourceCount: newSourceIds.length,
                sources: chatMeta.sources,
                workspace: bridgeWs ? {
                  id: bridgeWs.workspaceId,
                  title: bridgeWs.title,
                  path: bridgeWs.path,
                  created: bridgeWs.created,
                } : undefined,
              })
            }
            if (req.method === 'GET' && subPath === '/api/chat/state') {
              const sid = String(url.searchParams.get('sessionId') || '').trim()
              if (!sid) return sendJson(res, 400, { ok: false, error: 'sessionId is required' })
              const chatMeta = bridgeChats.get(sid)
              const services = getLiveServices()
              const archived = isSessionArchived(services, engine, sid)
              const events = await readRawSessionEvents(services, sid)
              let parsed = parseChatEvents(events, chatMeta)
              if (parsed.messages.length === 0) {
                const cacheState = engine.readProjCacheChatState(sid)
                const cached = buildProjCacheMessages(cacheState, chatMeta)
                if (cached) parsed = cached
              }
              const ctrlRunning = await readControllerRunning(services.sessionController, sid)
              const running = archived
                ? false
                : (ctrlRunning !== null ? (ctrlRunning || parsed.running) : parsed.running)
              const sources = chatMeta?.sources?.length
                ? chatMeta.sources
                : extractBridgedSourcesFromEvents(events)
              return sendJson(res, 200, {
                ok: true,
                sessionId: sid,
                running,
                archived,
                blocked: Boolean(parsed.blocked),
                messages: parsed.messages,
                sources,
              })
            }
            if (req.method === 'POST' && subPath === '/api/chat/cancel') {
              const body = await readJsonBody(req)
              const sid = String(body?.sessionId ?? '').trim()
              if (!sid) return sendJson(res, 400, { ok: false, error: 'sessionId is required' })
              const controller = getController()
              if (controller && typeof controller.cancel === 'function') {
                try { await controller.cancel({ sessionId: sid }) } catch { /* ignore */ }
              }
              const chatMeta = bridgeChats.get(sid)
              if (chatMeta) {
                chatMeta.lastSendAt = 0
                chatMeta.streamingActive = false
              }
              return sendJson(res, 200, { ok: true, sessionId: sid })
            }
            if (req.method === 'GET' && subPath === '/api/meta') {
              return sendJson(res, 200, {
                modules: MODULE_ORDER.map(id => ({ id, ...moduleMeta(id) })),
                config: {
                  dshHome: engine.cfg.dshHome,
                  ingestedDir: engine.cfg.ingestedDir,
                },
              })
            }
            if (req.method === 'GET' && subPath === '/api/audit') {
              return sendJson(res, 200, engine.guard.stats())
            }
            if (req.method === 'GET' && subPath === '/api/items') {
              return sendJson(res, 200, engine.search({
                module: url.searchParams.get('module') || undefined,
                q: url.searchParams.get('q') || undefined,
                limit: url.searchParams.get('limit') || 200,
                offset: url.searchParams.get('offset') || 0,
              }))
            }
            if (req.method === 'GET' && subPath.startsWith('/api/item/')) {
              const id = decodeURIComponent(subPath.slice('/api/item/'.length))
              const detail = engine.detail(id)
              if (!detail) return sendJson(res, 404, { error: 'not-found', id })
              return sendJson(res, 200, detail)
            }
            if (req.method === 'POST' && subPath === '/api/mode') {
              const body = await readJsonBody(req)
              if (body?.mode !== 'mock' && body?.mode !== 'real') {
                return sendJson(res, 400, { error: 'mode must be mock or real' })
              }
              const graph = engine.setMode(body.mode)
              return sendJson(res, 200, { ok: true, mode: graph.mode, rev: graph.rev, stats: graph.stats })
            }
            if (req.method === 'POST' && subPath === '/api/reindex') {
              const graph = engine.rebuild()
              return sendJson(res, 200, { ok: true, rev: graph.rev, stats: graph.stats, elapsedMs: graph.elapsedMs })
            }
            if (req.method === 'POST' && subPath === '/api/focus/random') {
              const focus = engine.pickFocus('random')
              return sendJson(res, 200, { ok: Boolean(focus), focus })
            }
            if (req.method === 'POST' && subPath === '/api/focus') {
              const body = await readJsonBody(req)
              if (!body?.id) return sendJson(res, 400, { error: 'id is required' })
              const focus = engine.setFocus(body.id)
              if (!focus) return sendJson(res, 404, { error: 'not-found', id: body.id })
              return sendJson(res, 200, { ok: true, focus })
            }
            if (req.method === 'POST' && subPath === '/api/ask') {
              const body = await readJsonBody(req)
              return sendJson(res, 200, engine.ask(body?.query ?? '', body?.itemId ?? ''))
            }
            if (req.method === 'POST' && subPath === '/api/items') {
              const body = await readJsonBody(req)
              if (!String(body?.title ?? '').trim()) return sendJson(res, 400, { error: 'title is required' })
              const created = engine.createNote({
                title: body.title,
                module: body.module,
                tags: body.tags,
                body: body.body,
              })
              return sendJson(res, 200, { ok: true, createdId: created.createdId, graph: created.graph })
            }
            return sendJson(res, 404, { error: 'api-not-found', path: subPath })
          }

          // Static web-dist assets
          const relPath = subPath === '/' ? 'index.html' : subPath.replace(/^\/+/, '')
          const candidate = path.resolve(WEB_DIST, relPath)
          const boundary = path.resolve(WEB_DIST) + path.sep
          if (candidate !== path.resolve(WEB_DIST) && !candidate.startsWith(boundary)) {
            res.writeHead(403)
            res.end('Forbidden')
            return
          }
          const targetFile = fs.existsSync(candidate) && fs.statSync(candidate).isFile()
            ? candidate
            : path.join(WEB_DIST, 'index.html')

          if (!fs.existsSync(targetFile)) {
            res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
            res.end('neural-studio web-dist missing')
            return
          }
          const ext = path.extname(targetFile).toLowerCase()
          const buf = fs.readFileSync(targetFile)
          res.writeHead(200, {
            'content-type': MIME_TYPES[ext] || 'application/octet-stream',
            'cache-control': ext === '.html' ? 'no-store' : 'public, max-age=3600',
          })
          res.end(buf)
        } catch (err) {
          sendJson(res, err?.statusCode || 500, { error: err?.message || 'internal error' })
        }
      },
    })
    return () => { if (typeof removeRoute === 'function') removeRoute() }
  })

  // 3. Register bundled Skill
  const skillFiber = ctx.inject(['skills'], (subCtx) => {
    if (disposed) return
    const skills = subCtx.skills ?? (typeof subCtx.get === 'function' ? subCtx.get('skills') : undefined)
    if (!skills || typeof skills.register !== 'function') return
    const skillDef = loadBundledSkill()
    const remove = skills.register(skillDef)
    return () => { if (typeof remove === 'function') remove() }
  })

  // 4. Register /neural slash command
  const cmdFiber = ctx.inject(['commands'], (subCtx) => {
    if (disposed) return
    const commands = subCtx.commands ?? (typeof subCtx.get === 'function' ? subCtx.get('commands') : undefined)
    if (!commands || typeof commands.register !== 'function') return
    const remove = commands.register({
      name: 'neural',
      description: '神经串接知识图谱命令：status | core | search <关键词> | reindex',
      input: { hint: 'status | core | search <关键词> | reindex' },
      async handler(invocation) {
        try {
          const raw = String(invocation?.rawInput || '').trim()
          const [actionRaw, ...rest] = raw ? raw.split(/\s+/) : ['status']
          const action = (actionRaw || 'status').toLowerCase()
          const arg = rest.join(' ').trim()

          if (action === 'status') {
            return {
              kind: 'success',
              text: JSON.stringify({
                mode: engine.mode,
                stats: engine.graph.stats,
                modules: engine.graph.modules.map(m => ({ id: m.id, cn: m.cn, count: m.count })),
                sources: engine.graph.sources,
              }, null, 2),
            }
          }
          if (action === 'core') {
            return { kind: 'success', text: JSON.stringify(engine.ask('最核心的内容'), null, 2) }
          }
          if (action === 'search') {
            if (!arg) return { kind: 'error', text: '用法：/neural search <关键词>' }
            return { kind: 'success', text: JSON.stringify(engine.search({ q: arg, limit: 12 }), null, 2) }
          }
          if (action === 'reindex') {
            const g = engine.rebuild()
            return { kind: 'success', text: JSON.stringify({ ok: true, stats: g.stats, elapsedMs: g.elapsedMs }, null, 2) }
          }
          return { kind: 'error', text: '用法：/neural status | core | search <关键词> | reindex' }
        } catch (err) {
          return { kind: 'error', text: String(err?.message || err) }
        }
      },
    })
    return () => { if (typeof remove === 'function') remove() }
  })

  ctx.effect(() => () => {
    disposed = true
    for (const d of disposers.splice(0).reverse()) {
      try { d() } catch { /* ignore */ }
    }
    try { webFiber?.dispose?.() } catch { /* ignore */ }
    try { skillFiber?.dispose?.() } catch { /* ignore */ }
    try { cmdFiber?.dispose?.() } catch { /* ignore */ }
    try { ctrlFiber?.dispose?.() } catch { /* ignore */ }
    try { sessionsFiber?.dispose?.() } catch { /* ignore */ }
    try { queryFiber?.dispose?.() } catch { /* ignore */ }
    try { workspaceFiber?.dispose?.() } catch { /* ignore */ }
  })
}
