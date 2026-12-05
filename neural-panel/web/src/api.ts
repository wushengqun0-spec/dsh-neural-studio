/** Client for the neural-panel sidecar API. */

export interface Stats {
  nodes: number
  concepts: number
  links: number
  mutual: number
  unexplored: number
}

export interface ModuleSummary {
  id: string
  cn: string
  en: string
  accent: string
  count: number
  chars: number
  degree: number
}

export interface ContentItem {
  id: string
  kind: 'session' | 'markdown' | 'ingested'
  module: string
  title: string
  subtitle: string
  excerpt: string
  body?: string
  createdAt: number
  updatedAt: number
  tags: string[]
  concepts: string[]
  metrics: Record<string, number | undefined>
  workspace?: string
  sessionId?: string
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

export interface FocusPick {
  itemId: string
  title: string
  module: string
  reason: 'random' | 'user'
  at: number
}

export interface GraphPayload {
  rev: number
  mode: 'mock' | 'real'
  generatedAt: number
  stats: Stats
  modules: ModuleSummary[]
  items: ContentItem[]
  concepts: ConceptNode[]
  edges: GraphEdge[]
  topConnected: { id: string; title: string; module: string; degree: number }[]
  topConcepts: { id: string; label: string; count: number }[]
  unexploredConcepts: { id: string; label: string; count: number }[]
  sources: { id: string; label: string; count: number; detail: string }[]
  focus: FocusPick | null
  elapsedMs: number
  warnings: string[]
}

export interface ItemDetail extends ContentItem {
  degree: number
  neighbors: { id: string; title: string; module: string; weight: number; kind: 'item' | 'concept' }[]
  related: { id: string; title: string; module: string; shared: string[] }[]
  conceptNodes: { id: string; label: string; count: number }[]
}

export interface AskResult {
  ok: boolean
  query: string
  heading: string
  subheading: string
  summary: string
  items: { id: string; title: string; module: string; degree: number; subtitle: string }[]
  concepts: { id: string; label: string; count: number }[]
  generatedAt: number
}

export interface WorkspaceSessionItem {
  id: string
  sessionId: string
  branchId: string
  workspaceId?: string
  workspace: string
  title: string
  subtitle: string
  excerpt: string
  turns: number
  steps: number
  updatedAt: number
  createdAt: number
  model: { provider: string; name: string } | null
  path?: string
}

export interface WorkspaceSubBranch {
  id: string
  name: string
  accent: string
  count: number
  turns: number
  updatedAt: number
  sessions: WorkspaceSessionItem[]
}

export interface WorkspaceBranch {
  id: string
  workspaceId?: string
  name: string
  path?: string
  accent: string
  count: number
  turns: number
  updatedAt: number
  sessions: WorkspaceSessionItem[]
  subWorkspaces?: WorkspaceSubBranch[]
}

export interface WorkspacesPayload {
  rev: number
  mode: 'mock' | 'real'
  generatedAt: number
  elapsedMs: number
  stats: { workspaces: number; sessions: number; turns: number }
  branches: WorkspaceBranch[]
  sessions: WorkspaceSessionItem[]
}

export interface SessionTurn {
  prompt: string
  response: string
  reasoning?: string
  tools?: BridgeChatTool[]
}

export interface SessionTurnsDetail {
  id: string
  sessionId: string
  title: string
  workspace: string
  subtitle: string
  excerpt: string
  turns: number
  steps: number
  updatedAt: number
  model: { provider: string; name: string } | null
  path?: string
  recentTurns: SessionTurn[]
}

export interface BridgeResponse {
  ok: boolean
  prompt: string
  charCount: number
  sources: { sessionId: string; title: string; workspace: string; turns: number; excerpt: string }[]
}

export interface BridgeChatSource {
  sessionId: string
  title: string
  workspace: string
  turns: number
  excerpt: string
}

export interface BridgeChatTool {
  id?: string
  name: string
  status?: 'running' | 'done' | 'error'
}

export interface BridgeChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  reasoning?: string
  tools?: BridgeChatTool[]
  durationMs?: number
  sourceCount?: number
  streaming?: boolean
}

export interface BridgeChatSendResponse {
  ok: boolean
  sessionId: string
  created: boolean
  recreatedFromArchived?: boolean
  requestId: string
  sourceCount: number
  sources: BridgeChatSource[]
  workspace?: {
    id: string
    title: string
    path: string
    created: boolean
  }
  error?: string
}

export interface BridgeChatStateResponse {
  ok: boolean
  sessionId: string
  running: boolean
  archived?: boolean
  blocked?: boolean
  messages: BridgeChatMessage[]
  sources: BridgeChatSource[]
  error?: string
}

export interface BalancePayload {
  ok: boolean
  available?: boolean
  currency?: string
  total?: number | null
  granted?: number | null
  toppedUp?: number | null
  balances?: { currency: string; total: number | null; granted: number | null; toppedUp: number | null }[]
  source?: string
  updatedAt: number
  cached?: boolean
  status?: number
  error?: string
  hint?: string
}

const META_BASE = (typeof import.meta !== 'undefined' && (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) || '/'
const BASE = META_BASE.replace(/\/?$/, '/')

export type PromptBridgeFn = (
  prompt: string,
  title?: string,
) => Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; message: string }>

export type OpenSessionFn = (sessionId: string) => Promise<{ ok: boolean; message?: string }>

export type DispatchSessionFn = (opts: {
  targetSessionId?: string
  prompt: string
  autoSubmit?: boolean
}) => Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; sessionId?: string; message: string }>

export type ActiveSessionIdFn = () => string | null

let runtimeApiBase: string | null = null
let runtimeEmbedded = false
let runtimeSendPrompt: PromptBridgeFn | null = null
let runtimeOpenSession: OpenSessionFn | null = null
let runtimeDispatchToSession: DispatchSessionFn | null = null
let runtimeGetActiveSessionId: ActiveSessionIdFn | null = null

export function configureRuntimeBridge(opts: {
  apiBase?: string
  embedded?: boolean
  sendPrompt?: PromptBridgeFn
  openSession?: OpenSessionFn
  dispatchToSession?: DispatchSessionFn
  getActiveSessionId?: ActiveSessionIdFn
}): void {
  if (opts.apiBase !== undefined) {
    runtimeApiBase = opts.apiBase.replace(/\/?$/, '/')
  }
  if (opts.embedded !== undefined) {
    runtimeEmbedded = opts.embedded
  }
  if (opts.sendPrompt !== undefined) {
    runtimeSendPrompt = opts.sendPrompt
  }
  if (opts.openSession !== undefined) {
    runtimeOpenSession = opts.openSession
  }
  if (opts.dispatchToSession !== undefined) {
    runtimeDispatchToSession = opts.dispatchToSession
  }
  if (opts.getActiveSessionId !== undefined) {
    runtimeGetActiveSessionId = opts.getActiveSessionId
  }
}

export function getDshActiveSessionId(): string | null {
  try {
    return runtimeGetActiveSessionId ? runtimeGetActiveSessionId() : null
  } catch {
    return null
  }
}

export async function openDshSession(sessionId: string): Promise<{ ok: boolean; message?: string }> {
  if (runtimeOpenSession) return await runtimeOpenSession(sessionId)
  return { ok: false, message: '仅可在 DeepSeek Harness 内跳转原会话' }
}

export async function dispatchPromptToDshSession(opts: {
  targetSessionId?: string
  prompt: string
  autoSubmit?: boolean
}): Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; sessionId?: string; message: string }> {
  if (runtimeDispatchToSession) return await runtimeDispatchToSession(opts)
  const fallback = await sendPromptToDsh(opts.prompt)
  return { ...fallback, sessionId: opts.targetSessionId }
}

export function apiUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  const base = runtimeApiBase ?? BASE
  const joined = `${base}${clean}`
  if (typeof window !== 'undefined' && runtimeApiBase) {
    try {
      const origin = window.location.origin
      if (origin && origin !== 'null') {
        return new URL(joined.replace(/^\/+/, ''), `${origin.replace(/\/?$/, '')}/`).toString()
      }
    } catch { /* fallback below */ }
  }
  return joined
}

export function isDshEmbedded(): boolean {
  if (runtimeEmbedded) return true
  if (typeof window === 'undefined') return false
  try {
    return new URLSearchParams(window.location.search).get('embedded') === 'dsh' || window.parent !== window
  } catch {
    return false
  }
}

export async function sendPromptToDsh(
  prompt: string,
  title?: string,
): Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; message: string }> {
  if (runtimeSendPrompt) {
    return await runtimeSendPrompt(prompt, title)
  }
  if (isDshEmbedded()) {
    return await new Promise((resolve) => {
      let settled = false
      const onMsg = (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return
        if (!event.data || event.data.type !== 'neural-studio:insert-ack') return
        if (settled) return
        settled = true
        window.removeEventListener('message', onMsg)
        resolve({
          ok: Boolean(event.data.ok),
          via: (event.data.via as 'dsh' | 'clipboard' | 'none') || 'dsh',
          message: String(event.data.message || '已填入 DeepSeek 对话输入框'),
        })
      }
      window.addEventListener('message', onMsg)
      window.parent.postMessage({ type: 'neural-studio:insert-draft', prompt, title }, window.location.origin)
      setTimeout(() => {
        if (settled) return
        settled = true
        window.removeEventListener('message', onMsg)
        resolve({ ok: true, via: 'dsh', message: '已发送上下文到 DeepSeek Harness' })
      }, 600)
    })
  }
  try {
    await navigator.clipboard.writeText(prompt)
    return { ok: true, via: 'clipboard', message: '已复制带上下文的提示词，可粘贴到 DeepSeek 对话' }
  } catch {
    return { ok: false, via: 'none', message: '当前不在 DSH 内嵌环境且剪贴板不可用' }
  }
}

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(apiUrl(path), init)
  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`${path}: ${response.status} ${text}`)
  }
  return await response.json() as T
}

export const api = {
  graph: () => req<GraphPayload>('api/graph'),
  balance: (refresh = false) => req<BalancePayload>(`api/balance${refresh ? '?refresh=1' : ''}`),
  item: (id: string) => req<ItemDetail>(`api/item/${encodeURIComponent(id)}`),
  randomFocus: () => req<{ ok: boolean; focus: FocusPick | null }>('api/focus/random', { method: 'POST' }),
  setMode: (mode: 'real' | 'mock') =>
    req<{ ok: boolean; mode: 'real' | 'mock'; rev: number; stats: Stats }>('api/mode', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mode }),
    }),
  ask: (query: string, itemId?: string) =>
    req<AskResult>('api/ask', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query, itemId }),
    }),
  createItem: (payload: { title: string; module: string; tags: string[]; body: string }) =>
    req<{ ok: boolean; graph: GraphPayload }>('api/items', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  reindex: () => req<{ ok: boolean; rev: number; stats: Stats; elapsedMs: number }>('api/reindex', { method: 'POST' }),
  workspaces: () => req<WorkspacesPayload>('api/workspaces'),
  sessionDetail: (sessionId: string) => req<SessionTurnsDetail>(`api/session/${encodeURIComponent(sessionId)}`),
  bridge: (sessionIds: string[], question: string) =>
    req<BridgeResponse>('api/bridge', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionIds, question }),
    }),
  chatSend: (payload: { sessionId?: string; sourceSessionIds: string[]; message: string; cwd?: string; workspaceId?: string }) =>
    req<BridgeChatSendResponse>('api/chat/send', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  chatState: (sessionId: string) =>
    req<BridgeChatStateResponse>(`api/chat/state?sessionId=${encodeURIComponent(sessionId)}`),
  chatCancel: (sessionId: string) =>
    req<{ ok: boolean; sessionId: string }>('api/chat/cancel', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId }),
    }),
}
