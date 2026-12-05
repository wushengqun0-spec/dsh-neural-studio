/**
 * XUAN NEURAL · Cross-Session Neural Bridge Console (跨会话神经串接台)
 *
 * Designed as a cohesive dark liquid-glass cockpit:
 *   - 3D Central Core + up to 5 real DeepSeek Harness Workspace Neural Brains
 *   - Click a workspace to fan out glowing Bezier curves to its conversations
 *   - Wire ("+ 串接") conversations across different workspaces in one live chain
 *   - Chat directly inside this studio via a brand-new dedicated bridged session
 *     (never polluting or jumping away into old session logs)
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api, openDshSession } from './api'
import type {
  BalancePayload,
  BridgeChatMessage,
  BridgeChatSource,
  SessionTurnsDetail,
  WorkspaceBranch,
  WorkspaceSessionItem,
  WorkspacesPayload,
} from './api'
import { NeuralScene } from './scene/NeuralScene'
import type { ResonancePhase, SceneAnchor } from './scene/NeuralScene'
import { NeuralMark } from './components/NeuralMark'
import { copyFallback, RichMarkdown } from './RichMarkdown'

interface CurveRow {
  id: string
  path: string
  wired: boolean
  active: boolean
  delayMs: number
}

interface SynapseLink {
  id: string
  fromSessionId: string
  toSessionId: string
}

interface DragWireState {
  fromSessionId: string
  fromBranchId: string
  fromColor: string
  startX: number
  startY: number
  curX: number
  curY: number
  hoverBranchId: string | null
  hoverSessionId: string | null
}

interface SynapseEndpoint {
  x: number
  y: number
  branchId: string
  kind: 'port' | 'dot' | 'plate' | 'anchor'
  outX?: number
  outY?: number
}

interface SynapseLayoutHint {
  isExpanded: boolean
  listTopY: number
  listBottomY: number
  viewportH: number
}

interface SynapseCurve {
  id: string
  chainId?: string
  path: string
  subPathA: string
  subPathB: string
  fromColor: string
  toColor: string
  x1: number
  y1: number
  x2: number
  y2: number
  plateDock?: { x: number; y: number; color: string }[]
}

interface WireChain {
  id: string
  index: number
  sessionIds: string[]
  sessions: WorkspaceSessionItem[]
  color: string
}

function computeWireChains(
  wiredIds: string[],
  links: SynapseLink[],
  sessionMap: Map<string, WorkspaceSessionItem>,
  branchAccentMap: Map<string, string>,
): WireChain[] {
  const wiredOrderSet = new Set(wiredIds)
  const adj = new Map<string, string[]>()
  for (const l of links) {
    if (!wiredOrderSet.has(l.fromSessionId) || !wiredOrderSet.has(l.toSessionId)) continue
    if (!adj.has(l.fromSessionId)) adj.set(l.fromSessionId, [])
    if (!adj.has(l.toSessionId)) adj.set(l.toSessionId, [])
    adj.get(l.fromSessionId)!.push(l.toSessionId)
    adj.get(l.toSessionId)!.push(l.fromSessionId)
  }

  const visited = new Set<string>()
  const linkedComponents: string[][] = []
  const standaloneIds: string[] = []

  for (const startId of wiredIds) {
    if (visited.has(startId)) continue
    const neighbors = adj.get(startId)
    if (!neighbors || neighbors.length === 0) {
      visited.add(startId)
      if (sessionMap.has(startId)) standaloneIds.push(startId)
      continue
    }
    const queue = [startId]
    visited.add(startId)
    const compSet = new Set<string>([startId])
    while (queue.length > 0) {
      const cur = queue.shift()!
      for (const nxt of adj.get(cur) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt)
          compSet.add(nxt)
          queue.push(nxt)
        }
      }
    }
    const orderedComp = wiredIds.filter(id => compSet.has(id) && sessionMap.has(id))
    if (orderedComp.length >= 2) {
      linkedComponents.push(orderedComp)
    } else {
      standaloneIds.push(...orderedComp)
    }
  }

  const rawGroups = [...linkedComponents]
  if (standaloneIds.length > 0) rawGroups.push(standaloneIds)

  return rawGroups.map((ids, idx) => {
    const sessions = ids
      .map(id => sessionMap.get(id))
      .filter((s): s is WorkspaceSessionItem => Boolean(s))
    const firstSess = sessions[0]
    const color = (firstSess && branchAccentMap.get(firstSess.branchId)) ?? '#c6b8ff'
    return {
      id: `chain:${[...ids].sort().join('|')}`,
      index: idx + 1,
      sessionIds: ids,
      sessions,
      color,
    }
  })
}

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function pointsToSmoothSvgPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return ''
  if (pts.length === 1) return `M ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)}`
  const segs: string[] = [`M ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)}`]
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    segs.push(
      `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    )
  }
  return segs.join(' ')
}

function buildSynapseGeometry(
  p1: Pick<SynapseEndpoint, 'x' | 'y' | 'kind' | 'outX' | 'outY'>,
  p2: Pick<SynapseEndpoint, 'x' | 'y' | 'kind' | 'outX' | 'outY'>,
  idx = 0,
  hint?: SynapseLayoutHint,
  seedKey = '',
) {
  const x1 = p1.x
  const y1 = p1.y
  const x2 = p2.x
  const y2 = p2.y
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.max(1, Math.hypot(dx, dy))

  const h = hashSeed(seedKey || `${Math.round(x1)},${Math.round(y1)}->${Math.round(x2)},${Math.round(y2)}:${idx}`)
  const r1 = ((h >>> 2) & 255) / 255
  const r2 = ((h >>> 10) & 255) / 255
  const r3 = ((h >>> 18) & 255) / 255
  const r4 = ((h >>> 26) & 63) / 63
  const r5 = (((h * 2654435761) >>> 16) & 255) / 255
  const sign = (h & 1) === 0 ? 1 : -1

  let b1x: number
  let b1y: number
  let b2x: number
  let b2y: number

  // Case A: Expanded view left .plate <-> right .wire-port (sweep naturally above row 1 or beneath list)
  const isPlateToPort = hint?.isExpanded && (
    (p1.kind === 'plate' && p2.kind === 'port') ||
    (p2.kind === 'plate' && p1.kind === 'port')
  )
  const isSameLeftPlates = Boolean(hint?.isExpanded && p1.kind === 'plate' && p2.kind === 'plate' && Math.abs(dx) < 64)
  const minClearX = Math.max(x1, x2) + 4

  if (isPlateToPort && hint) {
    const forward = p1.kind === 'plate'
    const leftPt = forward ? p1 : p2
    const rightPt = forward ? p2 : p1
    const spanX = Math.max(80, rightPt.x - leftPt.x)

    let lc1x: number
    let lc1y: number
    let lc2x: number
    let lc2y: number

    if (leftPt.y <= hint.listTopY + 34 && rightPt.y <= hint.listTopY + 56) {
      const archY = Math.max(74, Math.min(leftPt.y, rightPt.y) - (36 + r1 * 22) - (idx % 2) * 12)
      lc1x = leftPt.x + spanX * (0.30 + r2 * 0.12)
      lc1y = archY + (r3 - 0.5) * 18
      lc2x = rightPt.x - spanX * (0.16 + r4 * 0.10)
      lc2y = archY - (r3 - 0.5) * 16
    } else {
      const bellyY = Math.min(
        Math.max(180, hint.viewportH - 142),
        Math.max(leftPt.y + 44, rightPt.y + 92, hint.listBottomY + 42) + (idx % 4) * 28 + r1 * 22,
      )
      lc1x = leftPt.x + spanX * (0.32 + r2 * 0.10)
      lc1y = leftPt.y + (bellyY - leftPt.y) * (0.76 + r3 * 0.14)
      lc2x = rightPt.x - Math.min(128, spanX * (0.11 + r4 * 0.08))
      lc2y = Math.max(rightPt.y + 92, bellyY)
    }

    b1x = forward ? lc1x : lc2x
    b1y = forward ? lc1y : lc2y
    b2x = forward ? lc2x : lc1x
    b2y = forward ? lc2y : lc1y
  } else if (isSameLeftPlates) {
    // Same-column left workspace plates in expanded mode: ALWAYS bow naturally rightward (+X)
    const reach = 62 + r1 * 68 + (idx % 3) * 14
    const skew = 0.20 + r2 * 0.18
    b1x = x1 + reach * (0.86 + r3 * 0.28)
    b1y = y1 + dy * skew
    b2x = x2 + reach * (0.72 + r4 * 0.34)
    b2y = y2 - dy * (0.38 - skew * 0.5)
  } else if (Math.abs(dx) < 48) {
    // Same-column .wire-port <-> .wire-port
    const edgeDir = hint?.viewportH && x1 > 760 ? -1 : 1
    const reach = Math.max(54, Math.min(125, Math.abs(dy) * 0.38 + r1 * 32)) * edgeDir
    b1x = x1 + reach * (0.85 + r2 * 0.25)
    b1y = y1 + dy * (0.24 + r3 * 0.14)
    b2x = x2 + reach * (0.75 + r4 * 0.30)
    b2y = y2 - dy * (0.22 + (1 - r3) * 0.14)
  } else {
    // Overview (.plate <-> .plate) or live drag wire: asymmetric natural arch with outward edge tangents
    const ux = dx / dist
    const uy = dy / dist
    const nx = -uy
    const ny = ux
    const bow = Math.max(64, Math.min(180, dist * (0.19 + r1 * 0.11))) * sign
    if (p1.outX !== undefined || p2.outX !== undefined) {
      const lead1 = Math.max(58, Math.min(185, dist * (0.28 + r2 * 0.1)))
      const lead2 = Math.max(58, Math.min(185, dist * (0.28 + r3 * 0.1)))
      const o1x = p1.outX ?? ux
      const o1y = p1.outY ?? uy
      const o2x = p2.outX ?? -ux
      const o2y = p2.outY ?? -uy
      const sway1 = bow * (0.42 + r4 * 0.28)
      const sway2 = bow * (0.34 + (1 - r4) * 0.26)
      b1x = x1 + o1x * lead1 + nx * sway1
      b1y = y1 + o1y * lead1 + ny * sway1
      b2x = x2 + o2x * lead2 + nx * sway2
      b2y = y2 + o2y * lead2 + ny * sway2
    } else {
      const t1 = 0.26 + r2 * 0.12
      const t2 = 0.66 + r3 * 0.14
      b1x = x1 + dx * t1 + nx * bow * (0.82 + r4 * 0.36)
      b1y = y1 + dy * t1 + ny * bow * (0.82 + r4 * 0.36)
      b2x = x1 + dx * t2 + nx * bow * (0.64 + (1 - r4) * 0.34)
      b2y = y1 + dy * t2 + ny * bow * (0.64 + (1 - r4) * 0.34)
    }
  }

  // Sample 11 points along base cubic + add deterministic multi-harmonic organic neural wave
  const SAMPLES = 10
  const freq1 = 1.5 + r1 * 0.9
  const freq2 = 3.0 + r2 * 1.4
  const phase1 = r3 * Math.PI * 2
  const phase2 = r4 * Math.PI * 2
  const amp1 = Math.min(34, dist * 0.055) * sign
  const amp2 = Math.min(14, dist * 0.022) * ((h & 2) === 0 ? 1 : -1)
  const subAmpA = Math.min(11, Math.max(6, dist * 0.02))
  const subAmpB = Math.min(10, Math.max(6, dist * 0.018))

  const mainPts: { x: number; y: number }[] = []
  const subAPts: { x: number; y: number }[] = []
  const subBPts: { x: number; y: number }[] = []

  for (let step = 0; step <= SAMPLES; step++) {
    const t = step / SAMPLES
    const mt = 1 - t
    const bx = mt * mt * mt * x1 + 3 * mt * mt * t * b1x + 3 * mt * t * t * b2x + t * t * t * x2
    const by = mt * mt * mt * y1 + 3 * mt * mt * t * b1y + 3 * mt * t * t * b2y + t * t * t * y2

    const tx = 3 * mt * mt * (b1x - x1) + 6 * mt * t * (b2x - b1x) + 3 * t * t * (x2 - b2x)
    const ty = 3 * mt * mt * (b1y - y1) + 6 * mt * t * (b2y - b1y) + 3 * t * t * (y2 - b2y)
    const tLen = Math.hypot(tx, ty)
    const nx = tLen > 1e-4 ? -ty / tLen : 0
    const ny = tLen > 1e-4 ? tx / tLen : -1

    const env = step === 0 || step === SAMPLES ? 0 : Math.pow(Math.sin(Math.PI * t), 1.35)
    const wave = (Math.sin(t * Math.PI * freq1 + phase1) * amp1 + Math.sin(t * Math.PI * freq2 + phase2) * amp2) * env

    let px = bx + nx * wave
    const py = by + ny * wave
    if (isSameLeftPlates && t > 0.08 && t < 0.92 && px < minClearX) {
      px = minClearX
    }
    mainPts.push({ x: px, y: py })

    const braidA = Math.sin(t * Math.PI * (2.6 + r5 * 0.8) + phase1 + 1.1) * subAmpA * env
    const braidB = Math.sin(t * Math.PI * (2.3 + (1 - r5) * 0.9) + phase2 + 2.6) * subAmpB * env
    let ax = px + nx * braidA
    let bpx = px - nx * braidB
    if (isSameLeftPlates && t > 0.08 && t < 0.92) {
      if (ax < minClearX - 2) ax = minClearX - 2
      if (bpx < minClearX - 2) bpx = minClearX - 2
    }
    subAPts.push({ x: ax, y: py + ny * braidA })
    subBPts.push({ x: bpx, y: py - ny * braidB })
  }

  return {
    path: pointsToSmoothSvgPath(mainPts),
    subPathA: pointsToSmoothSvgPath(subAPts),
    subPathB: pointsToSmoothSvgPath(subBPts),
  }
}

const EMPTY_BRANCHES: WorkspaceBranch[] = []
const EMPTY_SESSIONS: WorkspaceSessionItem[] = []

const PLATE_OFFSETS: { dx: number; dy: number }[] = [
  { dx: -34, dy: 34 },
  { dx: -70, dy: 58 },
  { dx: -40, dy: 52 },
  { dx: -62, dy: 60 },
  { dx: -44, dy: 58 },
  { dx: -52, dy: 44 },
  { dx: -48, dy: 48 },
  { dx: -52, dy: 32 },
]

function formatDateShort(ts: number): string {
  if (!ts) return ''
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function clampLabel(text: string, max = 20): string {
  const s = String(text || '').trim()
  return s.length > max ? `${s.slice(0, max - 1)}…` : s
}

interface PersistedStudioState {
  activeBranchId: string | null
  wiredSessionIds: string[]
  synapseLinks: SynapseLink[]
  activeChainId: string | null
  chainChatMap: Record<string, string>
  drawerOpen: boolean
  panelTab: 'chat' | 'preview'
  drawerWide: boolean
  drawerWidthPx: number | null
  chatSessionId: string | null
  chatSources: BridgeChatSource[]
  chatMessages: BridgeChatMessage[]
}

const STUDIO_STATE_STORAGE_KEY = 'dsh-neural-studio:studio-state:v1'
let memoryStudioState: PersistedStudioState | null = null

function makeSourceChatKey(ids: string[]): string {
  const unique = Array.from(new Set(ids.filter(id => typeof id === 'string' && id.length > 0))).sort()
  return unique.length > 0 ? `set:${unique.join('|')}` : ''
}

function normalizePersistedState(raw: unknown): PersistedStudioState {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const sanitizeMessages = Array.isArray(obj.chatMessages)
    ? (obj.chatMessages as BridgeChatMessage[])
        .filter(m => m && typeof m.id === 'string' && typeof m.role === 'string' && !m.streaming)
        .slice(-80)
    : []
  const rawWidth = typeof obj.drawerWidthPx === 'number' && Number.isFinite(obj.drawerWidthPx)
    ? Math.round(obj.drawerWidthPx)
    : null
  const rawChainMap: Record<string, string> = obj.chainChatMap && typeof obj.chainChatMap === 'object' && !Array.isArray(obj.chainChatMap)
    ? Object.fromEntries(
        Object.entries(obj.chainChatMap as Record<string, unknown>)
          .filter((entry): entry is [string, string] =>
            typeof entry[0] === 'string'
            && entry[0].startsWith('set:')
            && typeof entry[1] === 'string'
            && entry[1].length > 0,
          ),
      )
    : {}
  const cleanLinks: SynapseLink[] = Array.isArray(obj.synapseLinks)
    ? obj.synapseLinks.filter((l): l is SynapseLink => Boolean(l && typeof l.id === 'string' && typeof l.fromSessionId === 'string' && typeof l.toSessionId === 'string'))
    : []
  const linkedIds = new Set<string>()
  for (const l of cleanLinks) {
    linkedIds.add(l.fromSessionId)
    linkedIds.add(l.toSessionId)
  }
  const cleanWired = Array.isArray(obj.wiredSessionIds)
    ? obj.wiredSessionIds.filter((x): x is string => typeof x === 'string' && linkedIds.has(x))
    : []
  const cleanChatSources = Array.isArray(obj.chatSources) ? (obj.chatSources as BridgeChatSource[]) : []
  const wiredKey = makeSourceChatKey(cleanWired)
  const sourceKey = makeSourceChatKey(cleanChatSources.map(s => s.sessionId))

  let matchesComponent = wiredKey === sourceKey
  if (!matchesComponent && sourceKey) {
    const adj = new Map<string, string[]>()
    for (const l of cleanLinks) {
      if (!adj.has(l.fromSessionId)) adj.set(l.fromSessionId, [])
      if (!adj.has(l.toSessionId)) adj.set(l.toSessionId, [])
      adj.get(l.fromSessionId)!.push(l.toSessionId)
      adj.get(l.toSessionId)!.push(l.fromSessionId)
    }
    const visited = new Set<string>()
    for (const startId of cleanWired) {
      if (visited.has(startId)) continue
      const queue = [startId]
      visited.add(startId)
      const comp: string[] = []
      while (queue.length > 0) {
        const cur = queue.shift()!
        comp.push(cur)
        for (const nxt of adj.get(cur) ?? []) {
          if (!visited.has(nxt)) {
            visited.add(nxt)
            queue.push(nxt)
          }
        }
      }
      if (makeSourceChatKey(comp) === sourceKey) {
        matchesComponent = true
        break
      }
    }
    if (!matchesComponent) {
      matchesComponent = cleanLinks.some(l => makeSourceChatKey([l.fromSessionId, l.toSessionId]) === sourceKey)
    }
  }
  const keepChat = cleanChatSources.length === 0 || matchesComponent

  return {
    activeBranchId: typeof obj.activeBranchId === 'string' ? obj.activeBranchId : null,
    wiredSessionIds: cleanWired,
    synapseLinks: cleanLinks,
    activeChainId: typeof obj.activeChainId === 'string' ? obj.activeChainId : null,
    chainChatMap: rawChainMap,
    drawerOpen: Boolean(obj.drawerOpen),
    panelTab: obj.panelTab === 'preview' ? 'preview' : 'chat',
    drawerWide: Boolean(obj.drawerWide),
    drawerWidthPx: rawWidth && rawWidth >= 380 ? rawWidth : null,
    chatSessionId: keepChat && typeof obj.chatSessionId === 'string' ? obj.chatSessionId : null,
    chatSources: keepChat ? cleanChatSources : [],
    chatMessages: keepChat ? sanitizeMessages : [],
  }
}

function loadPersistedStudioState(): PersistedStudioState {
  if (memoryStudioState) return memoryStudioState
  try {
    const raw = window.localStorage?.getItem(STUDIO_STATE_STORAGE_KEY)
    if (raw) {
      const parsed = normalizePersistedState(JSON.parse(raw))
      memoryStudioState = parsed
      return parsed
    }
  } catch { /* ignore storage access errors */ }
  return normalizePersistedState({})
}

function savePersistedStudioState(next: PersistedStudioState): void {
  const clean = normalizePersistedState(next)
  memoryStudioState = clean
  try {
    window.localStorage?.setItem(STUDIO_STATE_STORAGE_KEY, JSON.stringify(clean))
  } catch { /* ignore storage quota/sandbox errors */ }
}

export default function NeuralBridgeApp() {
  const [initialStudioState] = useState<PersistedStudioState>(() => loadPersistedStudioState())
  const [data, setData] = useState<WorkspacesPayload | null>(null)
  const [activeBranchId, setActiveBranchId] = useState<string | null>(initialStudioState.activeBranchId)
  const [hoveredBranchId, setHoveredBranchId] = useState<string | null>(null)

  const [wiredSessionIds, setWiredSessionIds] = useState<string[]>(initialStudioState.wiredSessionIds)
  const [synapseLinks, setSynapseLinks] = useState<SynapseLink[]>(initialStudioState.synapseLinks)
  const [activeChainId, setActiveChainId] = useState<string | null>(initialStudioState.activeChainId)
  const [chainChatMap, setChainChatMap] = useState<Record<string, string>>(initialStudioState.chainChatMap)
  const [dragWire, setDragWire] = useState<DragWireState | null>(null)
  const dragWireRef = useRef<DragWireState | null>(null)
  dragWireRef.current = dragWire
  const [pinnedDropTarget, setPinnedDropTarget] = useState<{ fromSessionId: string; branchId: string } | null>(null)
  const [expandedSubWsIds, setExpandedSubWsIds] = useState<Set<string>>(() => new Set())
  const [popoverSubWsId, setPopoverSubWsId] = useState<string | null>(null)
  const [synapseCurves, setSynapseCurves] = useState<SynapseCurve[]>([])
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null)
  const [detail, setDetail] = useState<SessionTurnsDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // Right frosted-glass panel: closed | preview | chat
  const [drawerOpen, setDrawerOpen] = useState(initialStudioState.drawerOpen)
  const [panelTab, setPanelTab] = useState<'chat' | 'preview'>(initialStudioState.panelTab)
  const [drawerWide, setDrawerWide] = useState(initialStudioState.drawerWide)
  const [drawerWidthPx, setDrawerWidthPx] = useState<number | null>(initialStudioState.drawerWidthPx)

  // Dedicated bridged chat session inside Neural Studio
  const [chatSessionId, setChatSessionId] = useState<string | null>(initialStudioState.chatSessionId)
  const [chatMessages, setChatMessages] = useState<BridgeChatMessage[]>(initialStudioState.chatMessages)
  const [chatSources, setChatSources] = useState<BridgeChatSource[]>(initialStudioState.chatSources)
  const [chatRunning, setChatRunning] = useState(false)
  const [completionPulseKey, setCompletionPulseKey] = useState(0)
  const [historyMenuOpen, setHistoryMenuOpen] = useState(false)
  const [viewingHistoryChat, setViewingHistoryChat] = useState(false)
  const [synapseRipples, setSynapseRipples] = useState<{ id: string; x: number; y: number; color: string }[]>([])
  const prevChatRunningRef = useRef(false)
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null)
  const chatBottomRef = useRef<HTMLDivElement | null>(null)
  const chatPendingRef = useRef<{ since: number; minAssistantCount: number }>({ since: 0, minAssistantCount: 0 })

  // DeepSeek account balance shown in the cockpit bar
  const [balance, setBalance] = useState<BalancePayload | null>(null)
  const [balanceLoading, setBalanceLoading] = useState(false)

  const loadBalance = useCallback(async (refresh = false) => {
    setBalanceLoading(true)
    try {
      const payload = await api.balance(refresh)
      setBalance(payload)
    } catch (err) {
      setBalance({ ok: false, error: String((err as Error)?.message || err), updatedAt: Date.now() })
    } finally {
      setBalanceLoading(false)
    }
  }, [])

  useEffect(() => {
    let alive = true
    const pull = async () => {
      if (!alive) return
      await loadBalance(false)
    }
    void pull()
    const timer = window.setInterval(() => { void pull() }, 60_000)
    return () => {
      alive = false
      window.clearInterval(timer)
    }
  }, [loadBalance])

  const balanceReady = Boolean(balance?.ok)
  const balanceTotal = balance?.ok ? balance.total ?? null : null
  const balanceSymbol = ({ CNY: '¥', USD: '$', EUR: '€' } as Record<string, string>)[String(balance?.currency || 'CNY')] ?? ''
  const balanceText = balance?.ok
    ? `${balanceSymbol}${balanceTotal === null ? '—' : (balanceTotal >= 100 ? balanceTotal.toFixed(1) : balanceTotal.toFixed(2))}`
    : balance?.error ? '未连接' : '···'
  const balanceLow = balanceReady && balanceTotal !== null && balanceTotal < 2
  const balanceTitle = balance && balance.ok
    ? [
        `DeepSeek 余额 ${balanceText}`,
        `赠送 ${balanceSymbol}${balance.granted ?? '—'} · 充值 ${balanceSymbol}${balance.toppedUp ?? '—'}`,
        `${new Date(balance.updatedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })} 更新 · 点击刷新`,
      ].join('\n')
    : balance?.error
      ? `${balance.error}${balance.hint ? `\n${balance.hint}` : ''}`
      : '正在读取 DeepSeek 余额'

  const resonancePhase: ResonancePhase = useMemo(() => {
    if (!chatRunning) return 'idle'
    const lastMsg = chatMessages[chatMessages.length - 1]
    if (lastMsg && lastMsg.role === 'assistant' && lastMsg.streaming && lastMsg.text.trim().length > 0) {
      return 'streaming'
    }
    return 'thinking'
  }, [chatRunning, chatMessages])

  useEffect(() => {
    const wasRunning = prevChatRunningRef.current
    prevChatRunningRef.current = chatRunning
    if (wasRunning && !chatRunning && chatMessages.some(m => m.role === 'assistant' && !m.streaming)) {
      setCompletionPulseKey(k => k + 1)
    }
  }, [chatRunning, chatMessages])

  const [question, setQuestion] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleCopyMessage = useCallback((msgId: string, text: string) => {
    const done = () => {
      setCopiedMsgId(msgId)
      window.setTimeout(() => {
        setCopiedMsgId(prev => (prev === msgId ? null : prev))
      }, 1600)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        copyFallback(text)
        done()
      })
    } else {
      copyFallback(text)
      done()
    }
  }, [])

  const [anchors, setAnchors] = useState<SceneAnchor[]>([])
  const plateRefs = useRef<Map<string, HTMLDivElement>>(new Map())
  const listWrapRef = useRef<HTMLDivElement | null>(null)
  const dotRefs = useRef<Map<string, HTMLSpanElement>>(new Map())
  const portRefs = useRef<Map<string, HTMLElement>>(new Map())
  const popoverRef = useRef<HTMLDivElement | null>(null)
  const [hoveredSessionId, setHoveredSessionId] = useState<string | null>(null)
  const [curves, setCurves] = useState<CurveRow[]>([])

  const rootRef = useRef<HTMLDivElement | null>(null)
  const [winSize, setWinSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))

  useEffect(() => {
    const updateSize = () => {
      const el = rootRef.current
      const nextW = (el && el.clientWidth > 0 ? el.clientWidth : window.innerWidth) || 1
      const nextH = (el && el.clientHeight > 0 ? el.clientHeight : window.innerHeight) || 1
      setWinSize(prev => (prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }))
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null
    if (ro && rootRef.current) ro.observe(rootRef.current)
    return () => {
      window.removeEventListener('resize', updateSize)
      ro?.disconnect()
    }
  }, [])

  const loadWorkspaces = useCallback(async (reindex = false) => {
    try {
      setError(null)
      if (reindex) await api.reindex()
      const payload = await api.workspaces()
      setData(payload)
      if (payload.sessions.length > 0) {
        const validSessionIds = new Set(payload.sessions.map(s => s.sessionId))
        setWiredSessionIds((prev) => {
          const filtered = prev.filter(id => validSessionIds.has(id))
          return filtered.length === prev.length ? prev : filtered
        })
        setSynapseLinks((prev) => {
          const filtered = prev.filter(l => validSessionIds.has(l.fromSessionId) && validSessionIds.has(l.toSessionId))
          return filtered.length === prev.length ? prev : filtered
        })
      }
      if (payload.branches.length > 0) {
        const validBranchIds = new Set(payload.branches.map(b => b.id))
        setActiveBranchId(prev => (prev && !validBranchIds.has(prev) ? null : prev))
      }
    } catch (err) {
      setError(String(err))
    }
  }, [])

  useEffect(() => {
    void loadWorkspaces(false)
  }, [loadWorkspaces])

  useEffect(() => {
    savePersistedStudioState({
      activeBranchId,
      wiredSessionIds,
      synapseLinks,
      activeChainId,
      chainChatMap,
      drawerOpen,
      panelTab,
      drawerWide,
      drawerWidthPx,
      chatSessionId,
      chatSources,
      chatMessages,
    })
  }, [activeBranchId, wiredSessionIds, synapseLinks, activeChainId, chainChatMap, drawerOpen, panelTab, drawerWide, drawerWidthPx, chatSessionId, chatSources, chatMessages])

  // Auto-poll live bridged chat state while DeepSeek is responding
  const syncChatState = useCallback(async (sid: string) => {
    try {
      const state = await api.chatState(sid)
      if (state.ok) {
        if (state.archived) {
          chatPendingRef.current = { since: 0, minAssistantCount: 0 }
          setChatSessionId(null)
          setChatMessages([])
          setChatSources([])
          setChatRunning(false)
          setNotice('原串接会话已被归档，已重置为全新对话（下次发送将自动归入 Project_串接）')
          return
        }
        if (state.blocked && !state.running) {
          chatPendingRef.current = { since: 0, minAssistantCount: 0 }
          setChatMessages(state.messages.length > 0 ? state.messages : [])
          setChatRunning(false)
          setError('该会话已被系统拦截（可能已归档），请点击「+ 新对话」开启新串接会话')
          return
        }
        const committedAssistants = state.messages.filter(m => m.role === 'assistant' && !m.streaming).length
        if (committedAssistants >= chatPendingRef.current.minAssistantCount) {
          chatPendingRef.current = { since: 0, minAssistantCount: 0 }
        }
        setChatMessages((prev) => {
          if (state.messages.length === 0) return prev
          const remoteUsers = state.messages.filter(m => m.role === 'user').length
          const prevUsers = prev.filter(m => m.role === 'user').length
          if (remoteUsers < prevUsers) {
            const trailingOpt = [...prev].reverse().find(m => m.id.startsWith('opt-'))
            if (trailingOpt) return [...state.messages, trailingOpt]
          }
          return state.messages
        })
        if (state.sources?.length) setChatSources(state.sources)
        const stillPending = chatPendingRef.current.since > 0 && Date.now() - chatPendingRef.current.since < 20000
        setChatRunning(Boolean(state.running || stillPending))
      }
    } catch { /* ignore transient poll errors */ }
  }, [])

  useEffect(() => {
    if (!chatSessionId) return
    void syncChatState(chatSessionId)
    if (!chatRunning) return
    const timer = setInterval(() => {
      void syncChatState(chatSessionId)
    }, 650)
    return () => clearInterval(timer)
  }, [chatSessionId, chatRunning, syncChatState])

  useEffect(() => {
    if (panelTab === 'chat' && drawerOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [chatMessages.length, chatRunning, panelTab, drawerOpen])

  const branches = data?.branches ?? EMPTY_BRANCHES
  const allSessions = data?.sessions ?? EMPTY_SESSIONS
  const sessionMap = useMemo(() => {
    const m = new Map<string, WorkspaceSessionItem>()
    for (const s of allSessions) m.set(s.sessionId, s)
    return m
  }, [allSessions])

  const activeBranch: WorkspaceBranch | null = useMemo(
    () => branches.find(b => b.id === activeBranchId) ?? null,
    [branches, activeBranchId],
  )

  const wiredSet = useMemo(() => new Set(wiredSessionIds), [wiredSessionIds])
  const branchAccentMap = useMemo(
    () => new Map(branches.map(b => [b.id, b.accent])),
    [branches],
  )
  const wiredSessions = useMemo(
    () => wiredSessionIds.map(id => sessionMap.get(id)).filter((s): s is WorkspaceSessionItem => Boolean(s)),
    [wiredSessionIds, sessionMap],
  )
  const wireChains = useMemo(
    () => computeWireChains(wiredSessionIds, synapseLinks, sessionMap, branchAccentMap),
    [wiredSessionIds, synapseLinks, sessionMap, branchAccentMap],
  )
  const effectiveActiveChainId = useMemo(() => {
    if (wireChains.length === 0) return null
    if (wireChains.length === 1) {
      if (synapseLinks.length >= 2) {
        if (activeChainId && activeChainId.startsWith('link:')) {
          const linkId = activeChainId.slice(5)
          if (synapseLinks.some(l => l.id === linkId)) return activeChainId
        }
        return 'all'
      }
      return wireChains[0]!.id
    }
    if (activeChainId === 'all') return 'all'
    if (activeChainId && wireChains.some(c => c.id === activeChainId)) return activeChainId
    return wireChains[0]!.id
  }, [wireChains, synapseLinks, activeChainId])

  const activeLinkIndex = useMemo(() => {
    if (!effectiveActiveChainId || !effectiveActiveChainId.startsWith('link:')) return -1
    const linkId = effectiveActiveChainId.slice(5)
    return synapseLinks.findIndex(l => l.id === linkId)
  }, [effectiveActiveChainId, synapseLinks])

  const activeLink = useMemo(
    () => (activeLinkIndex >= 0 ? synapseLinks[activeLinkIndex] ?? null : null),
    [synapseLinks, activeLinkIndex],
  )

  const activeChain = useMemo(
    () => (effectiveActiveChainId && effectiveActiveChainId !== 'all' && !effectiveActiveChainId.startsWith('link:')
      ? wireChains.find(c => c.id === effectiveActiveChainId) ?? null
      : null),
    [wireChains, effectiveActiveChainId],
  )
  const activeWiredSessionIds = useMemo(
    () => {
      if (activeLink) {
        return [activeLink.fromSessionId, activeLink.toSessionId].filter(id => sessionMap.has(id))
      }
      return activeChain ? activeChain.sessionIds : wiredSessionIds
    },
    [activeLink, activeChain, wiredSessionIds, sessionMap],
  )
  const activeWiredSessions = useMemo(
    () => activeWiredSessionIds.map(id => sessionMap.get(id)).filter((s): s is WorkspaceSessionItem => Boolean(s)),
    [activeWiredSessionIds, sessionMap],
  )
  const activeChatKey = useMemo(() => makeSourceChatKey(activeWiredSessionIds), [activeWiredSessionIds])
  const activeHistorySession = useMemo(() => {
    if (!viewingHistoryChat || !chatSessionId) return null
    return sessionMap.get(chatSessionId) ?? allSessions.find(s => s.sessionId === chatSessionId) ?? null
  }, [viewingHistoryChat, chatSessionId, sessionMap, allSessions])
  const restorableHistorySourceIds = useMemo(
    () => (viewingHistoryChat ? chatSources.map(s => s.sessionId).filter(id => sessionMap.has(id)) : []),
    [viewingHistoryChat, chatSources, sessionMap],
  )
  const sessionToChainId = useMemo(() => {
    const m = new Map<string, string>()
    for (const c of wireChains) {
      for (const sid of c.sessionIds) m.set(sid, c.id)
    }
    return m
  }, [wireChains])

  const bridgedBranchIds = useMemo(() => {
    const ids = new Set<string>()
    for (const s of activeWiredSessions) {
      ids.add(s.branchId)
    }
    return [...ids]
  }, [activeWiredSessions])

  const wiredByBranchCount = useMemo(() => {
    const counts = new Map<string, number>()
    for (const sid of wiredSessionIds) {
      const s = sessionMap.get(sid)
      if (s) counts.set(s.branchId, (counts.get(s.branchId) ?? 0) + 1)
    }
    return counts
  }, [wiredSessionIds, sessionMap])

  const isExpanded = activeBranch !== null
  const maxDrawerWidth = Math.max(480, winSize.w - 300)
  const defaultDrawerWidth = Math.round(Math.min(620, Math.max(430, winSize.w * 0.39)))
  const wideDrawerWidth = Math.round(Math.min(920, Math.max(640, winSize.w * 0.56)))
  const rawInspectorWidth = drawerWidthPx ?? (drawerWide ? wideDrawerWidth : defaultDrawerWidth)
  const inspectorWidth = Math.round(Math.min(maxDrawerWidth, Math.max(380, rawInspectorWidth)))
  const drawerWidth = drawerOpen ? inspectorWidth + 16 : 0
  const freeWidth = winSize.w - drawerWidth

  const startDrawerResize = useCallback((e: React.PointerEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const rightEdge = (rootRef.current?.getBoundingClientRect().right ?? window.innerWidth) - 16
    const onMove = (ev: PointerEvent) => {
      const next = Math.round(Math.min(maxDrawerWidth, Math.max(380, rightEdge - ev.clientX)))
      setDrawerWidthPx(next)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }, [maxDrawerWidth])

  const renderAssistantBody = (opts: {
    id: string
    text: string
    reasoning?: string
    tools?: { id?: string; name: string; status?: 'running' | 'done' | 'error' }[]
    durationMs?: number
    streaming?: boolean
  }) => (
    <>
      {opts.reasoning && (
        <details className="chat-reasoning" open={Boolean(opts.streaming && !opts.text)}>
          <summary className="chat-reasoning-summary">
            <span className="chat-reasoning-dot" />
            <span>
              {opts.streaming && !opts.text
                ? '正在深度思考…'
                : `已深度思考 · ${opts.reasoning.length} 字`}
            </span>
          </summary>
          <div className="chat-reasoning-body">{opts.reasoning}</div>
        </details>
      )}
      {opts.tools && opts.tools.length > 0 && (
        <div className="chat-tools-bar">
          <span className="chat-tools-label">⚙ 工具步骤</span>
          {opts.tools.map((t, idx) => (
            <span
              key={`${t.id || t.name}-${idx}`}
              className="chat-tool-chip"
              data-status={t.status || 'done'}
              data-active={opts.streaming ? 'true' : undefined}
            >
              {t.name}
            </span>
          ))}
        </div>
      )}
      {opts.text ? (
        <div className="chat-bubble-md">
          <RichMarkdown text={opts.text} />
          {opts.streaming && <span className="chat-live-cursor" aria-hidden="true" />}
        </div>
      ) : (
        opts.streaming && <div className="chat-bubble-placeholder">正在整理回复内容…</div>
      )}
      {!opts.streaming && opts.text && (
        <div className="chat-bubble-footer">
          <span className="chat-bubble-status">
            {opts.durationMs
              ? `已完成 · ${(opts.durationMs / 1000).toFixed(1)}s`
              : (opts.tools && opts.tools.length > 0
                  ? `已完成 · 调用 ${opts.tools.length} 个工具`
                  : '已完成')}
          </span>
          <button
            type="button"
            className="chat-copy-btn"
            onClick={() => handleCopyMessage(opts.id, opts.text)}
          >
            {copiedMsgId === opts.id ? '已复制 ✓' : '复制回复'}
          </button>
        </div>
      )}
    </>
  )

  const sceneNodes = useMemo(
    () => branches.map(b => ({ id: b.id, color: b.accent })),
    [branches],
  )

  const openBranch = useCallback((branchId: string) => {
    setActiveBranchId(branchId)
  }, [])

  // Default-expand the first sub-workspace when opening a two-level branch such as 「其他工作区」
  useEffect(() => {
    const subs = activeBranch?.subWorkspaces
    if (!subs || subs.length === 0) return
    setExpandedSubWsIds((prev) => {
      for (const s of subs) {
        if (prev.has(s.id)) return prev
      }
      const next = new Set(prev)
      next.add(subs[0]!.id)
      return next
    })
  }, [activeBranch])

  const backToOverview = useCallback(() => {
    setActiveBranchId(null)
  }, [])

  const switchChatContext = useCallback((prevKey: string, nextKey: string) => {
    setViewingHistoryChat(false)
    if (prevKey === nextKey && !viewingHistoryChat) return
    if (chatSessionId && prevKey && !viewingHistoryChat) {
      setChainChatMap(prev => (prev[prevKey] === chatSessionId ? prev : { ...prev, [prevKey]: chatSessionId }))
    }
    const nextSid = nextKey ? (chainChatMap[nextKey] ?? null) : null
    chatPendingRef.current = { since: 0, minAssistantCount: 0 }
    setHistoryMenuOpen(false)
    setChatSessionId(nextSid)
    setChatRunning(false)
    setChatMessages([])
    setChatSources([])
    if (nextSid) {
      void syncChatState(nextSid)
    }
  }, [viewingHistoryChat, chatSessionId, chainChatMap, syncChatState])

  const toggleWireSession = useCallback((sessionId: string) => {
    if (wiredSessionIds.includes(sessionId)) {
      const nextLinks = synapseLinks.filter(l => l.fromSessionId !== sessionId && l.toSessionId !== sessionId)
      const linkedIds = new Set<string>()
      for (const l of nextLinks) {
        linkedIds.add(l.fromSessionId)
        linkedIds.add(l.toSessionId)
      }
      const nextWired = wiredSessionIds.filter(id => id !== sessionId && linkedIds.has(id))
      setSynapseLinks(nextLinks)
      setWiredSessionIds(nextWired)
      const nextChains = computeWireChains(nextWired, nextLinks, sessionMap, branchAccentMap)
      const nextTargetIds = nextWired.length === 0
        ? []
        : nextChains.length === 1
          ? nextWired
          : (nextChains[0]?.sessionIds ?? nextWired)
      if (nextChains.length <= 1) {
        setActiveChainId(nextLinks.length >= 2 ? 'all' : (nextChains[0]?.id ?? null))
      } else if (activeChainId && activeChainId !== 'all' && !nextChains.some(c => c.id === activeChainId)) {
        setActiveChainId(nextChains[0]?.id ?? null)
      }
      switchChatContext(activeChatKey, makeSourceChatKey(nextTargetIds))
    }
  }, [wiredSessionIds, synapseLinks, sessionMap, branchAccentMap, activeChainId, activeChatKey, switchChatContext])

  const bridgedHistorySessions = useMemo(() => {
    const normalizeWs = (s: string) => String(s || '').trim().toLowerCase().replace(/[\s_-]+/g, '')
    return allSessions
      .filter((s) => {
        const wsNorm = normalizeWs(s.workspace)
        return wsNorm === 'project串接' || s.title.startsWith('神经串接')
      })
      .slice(0, 24)
  }, [allSessions])

  const selectChain = useCallback((targetChainId: string, opts?: { silent?: boolean }) => {
    const prevKey = effectiveActiveChainId || 'all'
    if (prevKey === targetChainId && !viewingHistoryChat) return
    let nextIds: string[] = []
    if (targetChainId === 'all') {
      nextIds = wiredSessionIds
    } else if (targetChainId.startsWith('link:')) {
      const linkId = targetChainId.slice(5)
      const link = synapseLinks.find(l => l.id === linkId)
      if (link) nextIds = [link.fromSessionId, link.toSessionId]
    } else {
      const target = wireChains.find(c => c.id === targetChainId)
      if (target) nextIds = target.sessionIds
    }
    setActiveChainId(targetChainId)
    switchChatContext(activeChatKey, makeSourceChatKey(nextIds))
    if (!opts?.silent) {
      if (targetChainId === 'all') {
        setNotice(`已切换到「全部融合」模式（共 ${wiredSessionIds.length} 条对话）`)
      } else if (targetChainId.startsWith('link:')) {
        const linkId = targetChainId.slice(5)
        const idx = synapseLinks.findIndex(l => l.id === linkId)
        const link = idx >= 0 ? synapseLinks[idx] : undefined
        if (link) {
          const fromWs = sessionMap.get(link.fromSessionId)?.workspace ?? ''
          const toWs = sessionMap.get(link.toSessionId)?.workspace ?? ''
          setNotice(`已切换到「连线 ${idx + 1}」专属对话：${clampLabel(fromWs, 10)} ⇄ ${clampLabel(toWs, 10)}`)
        }
      } else {
        const target = wireChains.find(c => c.id === targetChainId)
        if (target) {
          setNotice(`已切换到「链路 ${target.index}」专属对话（${target.sessions.length} 条）`)
        }
      }
    }
  }, [effectiveActiveChainId, viewingHistoryChat, wiredSessionIds, wireChains, synapseLinks, sessionMap, activeChatKey, switchChatContext])

  const unlinkSynapseLink = useCallback((linkId: string) => {
    const nextLinks = synapseLinks.filter(l => l.id !== linkId)
    const linkedIds = new Set<string>()
    for (const l of nextLinks) {
      linkedIds.add(l.fromSessionId)
      linkedIds.add(l.toSessionId)
    }
    const nextWired = wiredSessionIds.filter(id => linkedIds.has(id))
    setSynapseLinks(nextLinks)
    setWiredSessionIds(nextWired)
    const nextChains = computeWireChains(nextWired, nextLinks, sessionMap, branchAccentMap)
    const nextTargetIds = nextWired.length === 0
      ? []
      : nextChains.length === 1
        ? nextWired
        : (nextChains[0]?.sessionIds ?? nextWired)
    if (activeChainId === `link:${linkId}`) {
      setActiveChainId(nextChains.length === 1 ? (nextLinks.length >= 2 ? 'all' : nextChains[0]!.id) : (nextChains[0]?.id ?? null))
    } else if (nextChains.length <= 1) {
      setActiveChainId(nextLinks.length >= 2 ? 'all' : (nextChains[0]?.id ?? null))
    }
    switchChatContext(activeChatKey, makeSourceChatKey(nextTargetIds))
  }, [synapseLinks, wiredSessionIds, sessionMap, branchAccentMap, activeChainId, activeChatKey, switchChatContext])

  const handleSelectHistoryChat = useCallback((sid: string) => {
    setHistoryMenuOpen(false)
    if (!sid) return
    if (sid === chatSessionId && viewingHistoryChat) return
    setViewingHistoryChat(true)
    chatPendingRef.current = { since: 0, minAssistantCount: 0 }
    setChatSessionId(sid)
    setChatMessages([])
    setChatSources([])
    setChatRunning(false)
    setPanelTab('chat')
    setDrawerOpen(true)
    setNotice('已打开历史串接会话，可直接在下方继续追问')
    void syncChatState(sid)
  }, [chatSessionId, viewingHistoryChat, syncChatState])

  const handleReturnToActiveChain = useCallback(() => {
    setViewingHistoryChat(false)
    const nextSid = activeChatKey ? (chainChatMap[activeChatKey] ?? null) : null
    chatPendingRef.current = { since: 0, minAssistantCount: 0 }
    setHistoryMenuOpen(false)
    setChatSessionId(nextSid)
    setChatRunning(false)
    setChatMessages([])
    setChatSources([])
    if (nextSid) {
      void syncChatState(nextSid)
    }
    setNotice(
      activeLink && activeLinkIndex >= 0
        ? `已切回当前「连线 ${activeLinkIndex + 1}」对话`
        : wireChains.length >= 2 && activeChain
          ? `已切回当前「链路 ${activeChain.index}」对话`
          : '已切回当前串接对话窗口',
    )
  }, [activeChatKey, chainChatMap, syncChatState, activeLink, activeLinkIndex, wireChains.length, activeChain])

  const handleRestoreHistoryWires = useCallback(() => {
    if (restorableHistorySourceIds.length < 2 || !chatSessionId) return
    const nextLinks = [...synapseLinks]
    for (let i = 0; i < restorableHistorySourceIds.length - 1; i++) {
      const fromId = restorableHistorySourceIds[i]!
      const toId = restorableHistorySourceIds[i + 1]!
      if (fromId === toId) continue
      const key = [fromId, toId].sort().join('<>')
      if (!nextLinks.some(l => l.id === key)) {
        nextLinks.push({ id: key, fromSessionId: fromId, toSessionId: toId })
      }
    }
    const nextWired = [...wiredSessionIds]
    for (const id of restorableHistorySourceIds) {
      if (!nextWired.includes(id)) nextWired.push(id)
    }
    setSynapseLinks(nextLinks)
    setWiredSessionIds(nextWired)
    const restoredKey = makeSourceChatKey(restorableHistorySourceIds)
    if (restoredKey) {
      setChainChatMap(prev => ({ ...prev, [restoredKey]: chatSessionId }))
    }
    const nextChains = computeWireChains(nextWired, nextLinks, sessionMap, branchAccentMap)
    const restoredChain = nextChains.find(c => restorableHistorySourceIds.every(id => c.sessionIds.includes(id)))
    if (nextChains.length >= 2 && restoredChain) {
      setActiveChainId(restoredChain.id)
    } else if (nextChains.length === 1 && nextLinks.length >= 2) {
      setActiveChainId('all')
    } else if (restoredChain) {
      setActiveChainId(restoredChain.id)
    }
    setViewingHistoryChat(false)
    setNotice(`已恢复该历史会话的 ${restorableHistorySourceIds.length} 条对话连线`)
  }, [restorableHistorySourceIds, chatSessionId, synapseLinks, wiredSessionIds, sessionMap, branchAccentMap])

  const addSynapseLink = useCallback((fromId: string, toId: string) => {
    if (!fromId || !toId || fromId === toId) return
    const key = [fromId, toId].sort().join('<>')
    const nextLinks = synapseLinks.some(l => l.id === key)
      ? synapseLinks
      : [...synapseLinks, { id: key, fromSessionId: fromId, toSessionId: toId }]
    const nextWired = [...wiredSessionIds]
    if (!nextWired.includes(fromId)) nextWired.push(fromId)
    if (!nextWired.includes(toId)) nextWired.push(toId)

    setSynapseLinks(nextLinks)
    setWiredSessionIds(nextWired)

    const nextChains = computeWireChains(nextWired, nextLinks, sessionMap, branchAccentMap)
    const targetChain = nextChains.find(c => c.sessionIds.includes(fromId) || c.sessionIds.includes(toId))
    let nextActiveChainId: string | null = null
    let nextTargetIds: string[] = nextWired
    if (nextChains.length >= 2 && targetChain) {
      nextActiveChainId = targetChain.id
      nextTargetIds = targetChain.sessionIds
    } else if (nextChains.length === 1 && nextLinks.length >= 2) {
      nextActiveChainId = 'all'
      nextTargetIds = nextWired
    } else if (targetChain) {
      nextActiveChainId = targetChain.id
      nextTargetIds = targetChain.sessionIds
    }
    setActiveChainId(nextActiveChainId)
    switchChatContext(activeChatKey, makeSourceChatKey(nextTargetIds))

    const rootRect = rootRef.current?.getBoundingClientRect()
    const targetSess = sessionMap.get(toId)
    const targetEl = portRefs.current.get(toId)
      ?? (targetSess ? plateRefs.current.get(targetSess.branchId) : undefined)
    if (rootRect && targetEl) {
      const r = targetEl.getBoundingClientRect()
      const rippleId = `rip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const branchAccent = targetSess
        ? (branches.find(br => br.id === targetSess.branchId)?.accent ?? '#c6b8ff')
        : '#c6b8ff'
      setSynapseRipples(prev => [...prev, {
        id: rippleId,
        x: r.left - rootRect.left + r.width / 2,
        y: r.top - rootRect.top + r.height / 2,
        color: branchAccent,
      }])
      window.setTimeout(() => {
        setSynapseRipples(prev => prev.filter(item => item.id !== rippleId))
      }, 780)
    }
    const a = sessionMap.get(fromId)
    const b = sessionMap.get(toId)
    if (a && b) {
      setNotice(
        nextChains.length >= 2 && targetChain
          ? `已接入「链路 ${targetChain.index}」：${clampLabel(a.title, 12)} ⇄ ${clampLabel(b.title, 12)}`
          : `已建立神经连接：${clampLabel(a.title, 14)} ⇄ ${clampLabel(b.title, 14)}`,
      )
    }
  }, [synapseLinks, wiredSessionIds, sessionMap, branchAccentMap, branches, activeChatKey, switchChatContext])

  const clearAllWires = useCallback(() => {
    setWiredSessionIds([])
    setSynapseLinks([])
    setActiveChainId(null)
    switchChatContext(activeChatKey, '')
  }, [activeChatKey, switchChatContext])

  const startPortDrag = useCallback((e: React.PointerEvent, sessionId: string, branchId: string, branchColor: string) => {
    e.preventDefault()
    e.stopPropagation()
    setPinnedDropTarget(null)
    const rootRect = rootRef.current?.getBoundingClientRect()
    const portRect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const ox = rootRect?.left ?? 0
    const oy = rootRect?.top ?? 0
    const startX = portRect.left - ox + portRect.width / 2
    const startY = portRect.top - oy + portRect.height / 2
    setDragWire({
      fromSessionId: sessionId,
      fromBranchId: branchId,
      fromColor: branchColor,
      startX,
      startY,
      curX: e.clientX - ox,
      curY: e.clientY - oy,
      hoverBranchId: null,
      hoverSessionId: null,
    })
  }, [])

  const inspectSession = useCallback(async (sessionId: string) => {
    setSelectedSessionId(sessionId)
    setPanelTab('preview')
    setDrawerOpen(true)
    setDetailLoading(true)
    try {
      const res = await api.sessionDetail(sessionId)
      setDetail(res)
    } catch (err) {
      setError(String(err))
    } finally {
      setDetailLoading(false)
    }
  }, [])

  const handleNewBridgedChat = useCallback(() => {
    chatPendingRef.current = { since: 0, minAssistantCount: 0 }
    setHistoryMenuOpen(false)
    if (!viewingHistoryChat && activeChatKey) {
      setChainChatMap((prev) => {
        if (!(activeChatKey in prev)) return prev
        const next = { ...prev }
        delete next[activeChatKey]
        return next
      })
    }
    setViewingHistoryChat(false)
    setChatSessionId(null)
    setChatMessages([])
    setChatSources([])
    setChatRunning(false)
    setPanelTab('chat')
    setDrawerOpen(true)
    setNotice(
      activeLink && activeLinkIndex >= 0
        ? `已为「连线 ${activeLinkIndex + 1}」重置全新对话`
        : wireChains.length >= 2 && activeChain
          ? `已为「链路 ${activeChain.index}」重置全新对话`
          : '已重置为新对话，发送消息将在神经串接内开启全新融合会话',
    )
  }, [viewingHistoryChat, activeChatKey, wireChains.length, activeChain, activeLink, activeLinkIndex])

  const handleStopChat = useCallback(async () => {
    if (!chatSessionId) return
    chatPendingRef.current = { since: 0, minAssistantCount: 0 }
    try {
      await api.chatCancel(chatSessionId)
      setChatRunning(false)
      await syncChatState(chatSessionId)
    } catch (err) {
      setError(String(err))
    }
  }, [chatSessionId, syncChatState])

  const handleSendInStudio = useCallback(async () => {
    const cleanQ = question.trim()
    const isContinuingHistory = Boolean(viewingHistoryChat && chatSessionId)
    const sourceIds = isContinuingHistory
      ? []
      : activeWiredSessionIds.length > 0
        ? activeWiredSessionIds
        : (selectedSessionId ? [selectedSessionId] : [])
    const boundChainKey = isContinuingHistory
      ? makeSourceChatKey(chatSources.map(s => s.sessionId))
      : activeChatKey

    if (isContinuingHistory && !cleanQ) {
      setNotice('请输入要继续追问的内容')
      return
    }
    if (!cleanQ && sourceIds.length === 0) {
      setNotice('请先拖线连接至少 1 组对话，或输入想开启新对话的问题')
      return
    }

    const displayPrompt = cleanQ || `请梳理并融合已串接的 ${sourceIds.length} 条对话上下文`
    const optimisticId = `opt-${Date.now()}`
    const prevAssistantCount = chatMessages.filter(m => m.role === 'assistant' && !m.streaming).length
    chatPendingRef.current = { since: Date.now(), minAssistantCount: prevAssistantCount + 1 }

    setSending(true)
    setNotice(null)
    setError(null)
    setPanelTab('chat')
    setDrawerOpen(true)
    setChatMessages(prev => [
      ...prev,
      {
        id: optimisticId,
        role: 'user',
        text: displayPrompt,
        sourceCount: sourceIds.length,
      },
    ])
    setQuestion('')
    setChatRunning(true)

    try {
      const firstSess = !isContinuingHistory && sourceIds[0] ? sessionMap.get(sourceIds[0]) : undefined
      const cwd = isContinuingHistory ? activeHistorySession?.path : (activeBranch?.path || firstSess?.path)
      const workspaceId = isContinuingHistory ? activeHistorySession?.workspaceId : (activeBranch?.workspaceId || firstSess?.workspaceId)
      const res = await api.chatSend({
        sessionId: chatSessionId || undefined,
        sourceSessionIds: sourceIds,
        message: cleanQ,
        cwd,
        workspaceId,
      })
      if (res.recreatedFromArchived) {
        chatPendingRef.current = { since: Date.now(), minAssistantCount: 1 }
        setChatMessages([
          {
            id: optimisticId,
            role: 'user',
            text: displayPrompt,
            sourceCount: sourceIds.length,
          },
        ])
        setNotice(`原会话已归档，已自动在「${res.workspace?.title || 'Project_串接'}」为你开启新对话`)
      } else if (res.workspace?.created) {
        setNotice(`已自动创建专属工作区「${res.workspace.title}」并开启串接对话`)
      }
      setChatSessionId(res.sessionId)
      if (boundChainKey) {
        setChainChatMap(prev => (prev[boundChainKey] === res.sessionId ? prev : { ...prev, [boundChainKey]: res.sessionId }))
      }
      if (res.sources?.length) setChatSources(res.sources)
      if (res.created) {
        window.setTimeout(() => { void loadWorkspaces(false) }, 600)
      }
      await syncChatState(res.sessionId)
      window.setTimeout(() => { void syncChatState(res.sessionId) }, 1200)
    } catch (err) {
      chatPendingRef.current = { since: 0, minAssistantCount: 0 }
      setChatRunning(false)
      setError(String(err))
    } finally {
      setSending(false)
    }
  }, [question, viewingHistoryChat, activeHistorySession, chatSources, activeWiredSessionIds, activeChatKey, selectedSessionId, chatMessages, chatSessionId, activeBranch, sessionMap, loadWorkspaces, syncChatState])

  // Bezier mind-tree measurement when a workspace branch is expanded
  const measureCurves = useCallback(() => {
    if (!activeBranch) {
      setCurves(prev => (prev.length === 0 ? prev : []))
      return
    }
    const activePlate = plateRefs.current.get(activeBranch.id)
      ?? (rootRef.current?.querySelector('.plate[data-focus="true"]') as HTMLElement | null)
    const container = rootRef.current
    const containerRect = container?.getBoundingClientRect()
    const ox = containerRect?.left ?? 0
    const oy = containerRect?.top ?? 0
    const cw = containerRect?.width || winSize.w
    const ch = containerRect?.height || winSize.h

    const plateRect = activePlate?.getBoundingClientRect()
    const startX = plateRect ? plateRect.right - ox : Math.max(335, cw * 0.145 + 148)
    const startY = plateRect ? plateRect.top - oy + plateRect.height / 2 : ch * 0.45

    const next: CurveRow[] = []
    const pushCurveForDot = (rowId: string, wired: boolean, active: boolean, index: number) => {
      const dot = dotRefs.current.get(rowId)
      if (!dot) return
      const rect = dot.getBoundingClientRect()
      const topRel = rect.top - oy
      const bottomRel = rect.bottom - oy
      if (bottomRel < 56 || topRel > ch - 40) return
      const endX = rect.left - ox + rect.width / 2
      const endY = topRel + rect.height / 2
      const dx = Math.max(80, endX - startX)
      const c1x = startX + dx * 0.52
      const c2x = endX - dx * 0.46
      const path = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${startY.toFixed(1)}, ${c2x.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`
      next.push({ id: rowId, path, wired, active, delayMs: Math.min(index * 45, 480) })
    }

    if (activeBranch.subWorkspaces && activeBranch.subWorkspaces.length > 0) {
      let rowIdx = 0
      activeBranch.subWorkspaces.forEach((sub) => {
        const subWired = sub.sessions.some(s => wiredSet.has(s.sessionId))
        const subActive = subWired || sub.sessions.some(s => selectedSessionId === s.sessionId || hoveredSessionId === s.sessionId)
        pushCurveForDot(sub.id, subWired, subActive, rowIdx++)
        if (expandedSubWsIds.has(sub.id)) {
          sub.sessions.forEach((sess) => {
            const wired = wiredSet.has(sess.sessionId)
            const active = wired || selectedSessionId === sess.sessionId || hoveredSessionId === sess.sessionId
            pushCurveForDot(sess.sessionId, wired, active, rowIdx++)
          })
        }
      })
    } else {
      activeBranch.sessions.forEach((sess, index) => {
        const wired = wiredSet.has(sess.sessionId)
        const active = wired || selectedSessionId === sess.sessionId || hoveredSessionId === sess.sessionId
        pushCurveForDot(sess.sessionId, wired, active, index)
      })
    }
    setCurves((prev) => {
      if (prev.length === next.length && prev.every((p, i) => {
        const n = next[i]!
        return p.id === n.id && p.path === n.path && p.wired === n.wired && p.active === n.active
      })) {
        return prev
      }
      return next
    })
  }, [activeBranch, winSize.w, winSize.h, wiredSet, selectedSessionId, hoveredSessionId, expandedSubWsIds])

  useEffect(() => {
    if (!activeBranch) {
      setCurves(prev => (prev.length === 0 ? prev : []))
      return
    }
    let raf = 0
    const started = performance.now()
    const pump = (now: number) => {
      measureCurves()
      if (now - started < 1100) raf = requestAnimationFrame(pump)
    }
    raf = requestAnimationFrame(pump)
    return () => cancelAnimationFrame(raf)
  }, [activeBranch, drawerWidth, measureCurves])

  const measureSynapses = useCallback(() => {
    const container = rootRef.current
    const containerRect = container?.getBoundingClientRect()
    const ox = containerRect?.left ?? 0
    const oy = containerRect?.top ?? 0

    const effectivePairs: SynapseLink[] = synapseLinks.length > 0
      ? synapseLinks
      : wiredSessionIds.length >= 2
        ? wiredSessionIds.slice(0, -1).map((id, i) => ({
            id: `auto:${id}<>${wiredSessionIds[i + 1]}`,
            fromSessionId: id,
            toSessionId: wiredSessionIds[i + 1]!,
          }))
        : []

    if (effectivePairs.length === 0) {
      setSynapseCurves(prev => (prev.length === 0 ? prev : []))
      return
    }

    interface RawEndpoint {
      branchId: string
      kind: SynapseEndpoint['kind']
      x: number
      y: number
      plateRect?: { left: number; right: number; top: number; height: number }
    }

    const getRawEndpoint = (sid: string): RawEndpoint | null => {
      const sess = sessionMap.get(sid)
      if (!sess) return null
      const portEl = portRefs.current.get(sid)
      if (portEl) {
        const r = portEl.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) {
          return { x: r.left - ox + r.width / 2, y: r.top - oy + r.height / 2, branchId: sess.branchId, kind: 'port' }
        }
      }
      const dotEl = dotRefs.current.get(sid)
      if (dotEl) {
        const r = dotEl.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) {
          return { x: r.left - ox + r.width / 2, y: r.top - oy + r.height / 2, branchId: sess.branchId, kind: 'dot' }
        }
      }
      const plateEl = plateRefs.current.get(sess.branchId)
      if (plateEl) {
        const r = plateEl.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) {
          return {
            x: r.left - ox + r.width / 2,
            y: r.top - oy + r.height / 2,
            branchId: sess.branchId,
            kind: 'plate',
            plateRect: {
              left: r.left - ox,
              right: r.right - ox,
              top: r.top - oy,
              height: r.height,
            },
          }
        }
      }
      const anchor = anchors.find(a => a.id === sess.branchId)
      return anchor ? { x: anchor.x, y: anchor.y, branchId: sess.branchId, kind: 'anchor' } : null
    }

    const plateSideCounts = new Map<string, { left: number; right: number }>()
    const resolvePlateBorder = (
      ep: RawEndpoint,
      otherX: number,
      seedStr: string,
    ): SynapseEndpoint => {
      if (ep.kind === 'plate' && ep.plateRect) {
        const pr = ep.plateRect
        const midY = pr.top + pr.height / 2
        if (isExpanded) {
          return {
            x: pr.right,
            y: midY,
            branchId: ep.branchId,
            kind: 'plate',
            outX: 1,
            outY: 0,
          }
        }
        const centerX = (pr.left + pr.right) / 2
        const counts = plateSideCounts.get(ep.branchId) ?? { left: 0, right: 0 }
        const preferred: 'left' | 'right' =
          Math.abs(otherX - centerX) < 60
            ? (hashSeed(seedStr) & 1) === 1
              ? 'right'
              : 'left'
            : otherX >= centerX
              ? 'right'
              : 'left'
        const otherSide: 'left' | 'right' = preferred === 'right' ? 'left' : 'right'
        const side = counts[preferred] > counts[otherSide] ? otherSide : preferred
        counts[side] += 1
        plateSideCounts.set(ep.branchId, counts)
        return {
          x: side === 'right' ? pr.right : pr.left,
          y: midY,
          branchId: ep.branchId,
          kind: 'plate',
          outX: side === 'right' ? 1 : -1,
          outY: 0,
        }
      }
      return { x: ep.x, y: ep.y, branchId: ep.branchId, kind: ep.kind }
    }

    const listRows = listWrapRef.current?.querySelectorAll('.bridge-tree-row')
    let listTopY = 126
    let listBottomY = winSize.h * 0.56
    if (listRows && listRows.length > 0) {
      const firstR = listRows[0]!.getBoundingClientRect()
      const lastR = listRows[listRows.length - 1]!.getBoundingClientRect()
      listTopY = firstR.top - oy
      listBottomY = lastR.bottom - oy
    }
    const layoutHint: SynapseLayoutHint = {
      isExpanded,
      listTopY,
      listBottomY,
      viewportH: containerRect?.height || winSize.h,
    }

    const next: SynapseCurve[] = []
    const branchAccentMap = new Map(branches.map(b => [b.id, b.accent]))
    effectivePairs.forEach((pair, idx) => {
      const r1 = getRawEndpoint(pair.fromSessionId)
      const r2 = getRawEndpoint(pair.toSessionId)
      if (!r1 || !r2) return
      const p1 = resolvePlateBorder(r1, r2.x, `${pair.id}:from:${r1.branchId}`)
      const p2 = resolvePlateBorder(r2, r1.x, `${pair.id}:to:${r2.branchId}`)
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y)
      if (dist < 6) return
      const fromColor = branchAccentMap.get(p1.branchId) ?? '#c6b8ff'
      const toColor = branchAccentMap.get(p2.branchId) ?? '#8ef0d8'
      const geom = buildSynapseGeometry(p1, p2, idx, layoutHint, pair.id)
      const plateDock: { x: number; y: number; color: string }[] = []
      if (p1.kind === 'plate') plateDock.push({ x: p1.x, y: p1.y, color: fromColor })
      if (p2.kind === 'plate') plateDock.push({ x: p2.x, y: p2.y, color: toColor })
      next.push({
        id: pair.id,
        chainId: sessionToChainId.get(pair.fromSessionId) ?? sessionToChainId.get(pair.toSessionId),
        path: geom.path,
        subPathA: geom.subPathA,
        subPathB: geom.subPathB,
        fromColor,
        toColor,
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        plateDock,
      })
    })
    setSynapseCurves((prev) => {
      if (prev.length === next.length && prev.every((p, i) => {
        const n = next[i]!
        return p.id === n.id && p.chainId === n.chainId && p.path === n.path && p.fromColor === n.fromColor && p.toColor === n.toColor
      })) {
        return prev
      }
      return next
    })
  }, [synapseLinks, wiredSessionIds, sessionMap, anchors, branches, isExpanded, winSize.h, sessionToChainId])

  useEffect(() => {
    measureSynapses()
  }, [measureSynapses, curves, drawerWidth, isExpanded])

  // Global drag-to-connect pointer handlers
  const dragFromId = dragWire?.fromSessionId ?? null
  const dragFromBranch = dragWire?.fromBranchId ?? null
  useEffect(() => {
    if (!dragFromId || !dragFromBranch) return
    const onMove = (e: PointerEvent) => {
      const rootRect = rootRef.current?.getBoundingClientRect()
      const ox = rootRect?.left ?? 0
      const oy = rootRect?.top ?? 0
      const rawX = e.clientX - ox
      const rawY = e.clientY - oy

      const els = document.elementsFromPoint(e.clientX, e.clientY)
      const popoverPortEl = els.find(
        el => el instanceof HTMLElement && el.dataset.popoverPortSessionId && el.dataset.popoverPortSessionId !== dragFromId,
      ) as HTMLElement | undefined
      const popoverSubWsEl = els.find(
        el => el instanceof HTMLElement && el.dataset.popoverSubwsId,
      ) as HTMLElement | undefined
      const treeSubWsEl = els.find(
        el => el instanceof HTMLElement && el.dataset.treeSubwsId,
      ) as HTMLElement | undefined
      const rowPortEl = els.find(
        el => el instanceof HTMLElement && el.dataset.portSessionId && el.dataset.portSessionId !== dragFromId,
      ) as HTMLElement | undefined
      const plateEl = els.find(
        el => el instanceof HTMLElement && el.dataset.branchPlateId && el.dataset.branchPlateId !== dragFromBranch,
      ) as HTMLElement | undefined
      const popoverEl = els.find(
        el => el instanceof HTMLElement && el.dataset.targetPopoverBranchId,
      ) as HTMLElement | undefined

      if (popoverSubWsEl?.dataset.popoverSubwsId) {
        const subId = popoverSubWsEl.dataset.popoverSubwsId
        setPopoverSubWsId(prev => (prev === subId ? prev : subId))
      }
      if (treeSubWsEl?.dataset.treeSubwsId) {
        const subId = treeSubWsEl.dataset.treeSubwsId
        setExpandedSubWsIds((prev) => {
          if (prev.has(subId)) return prev
          const next = new Set(prev)
          next.add(subId)
          return next
        })
      }

      let nextBranchReset = false
      const prevHoverBranch = dragWireRef.current?.hoverBranchId ?? null
      if (plateEl?.dataset.branchPlateId) {
        if (prevHoverBranch !== plateEl.dataset.branchPlateId) {
          nextBranchReset = true
        }
      } else if (!popoverEl?.dataset.targetPopoverBranchId && prevHoverBranch) {
        const pRect = plateRefs.current.get(prevHoverBranch)?.getBoundingClientRect()
        const popRect = popoverRef.current?.getBoundingClientRect()
        const inRectWithPad = (r: DOMRect | undefined, pad: number) =>
          Boolean(r && e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad)
        if (!inRectWithPad(pRect, 24) && !inRectWithPad(popRect, 24)) {
          nextBranchReset = true
        }
      }
      if (nextBranchReset) {
        setPopoverSubWsId(null)
      }

      setDragWire((prev) => {
        if (!prev) return null
        let curX = rawX
        let curY = rawY
        let hoverBranchId: string | null = prev.hoverBranchId
        let hoverSessionId: string | null = null

        if (popoverPortEl?.dataset.popoverPortSessionId) {
          hoverSessionId = popoverPortEl.dataset.popoverPortSessionId
          const snapDot = popoverPortEl.querySelector('.wire-port') as HTMLElement | null
          const pr = (snapDot ?? popoverPortEl).getBoundingClientRect()
          curX = pr.left - ox + pr.width / 2
          curY = pr.top - oy + pr.height / 2
          if (popoverEl?.dataset.targetPopoverBranchId) {
            hoverBranchId = popoverEl.dataset.targetPopoverBranchId
          }
          const next = { ...prev, curX, curY, hoverBranchId, hoverSessionId }
          dragWireRef.current = next
          return next
        }

        if (plateEl?.dataset.branchPlateId) {
          hoverBranchId = plateEl.dataset.branchPlateId
          const pr = plateEl.getBoundingClientRect()
          if (pr.width > 0 && pr.height > 0) {
            const centerX = (pr.left + pr.right) / 2 - ox
            const attachRight = isExpanded || prev.startX >= centerX
            curX = (attachRight ? pr.right : pr.left) - ox
            curY = pr.top - oy + pr.height / 2
          }
        } else if (popoverEl?.dataset.targetPopoverBranchId) {
          hoverBranchId = popoverEl.dataset.targetPopoverBranchId
        } else if (prev.hoverBranchId) {
          const pRect = plateRefs.current.get(prev.hoverBranchId)?.getBoundingClientRect()
          const popRect = popoverRef.current?.getBoundingClientRect()
          const inRectWithPad = (r: DOMRect | undefined, pad: number) =>
            Boolean(r && e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad)
          if (!inRectWithPad(pRect, 24) && !inRectWithPad(popRect, 24)) {
            hoverBranchId = null
          }
        }

        if (!hoverBranchId && rowPortEl?.dataset.portSessionId) {
          hoverSessionId = rowPortEl.dataset.portSessionId
          const pr = rowPortEl.getBoundingClientRect()
          curX = pr.left - ox + pr.width / 2
          curY = pr.top - oy + pr.height / 2
        }

        const next = { ...prev, curX, curY, hoverBranchId, hoverSessionId }
        dragWireRef.current = next
        return next
      })
    }

    const onUp = () => {
      const current = dragWireRef.current
      dragWireRef.current = null
      setDragWire(null)
      if (!current) return
      if (current.hoverSessionId) {
        addSynapseLink(current.fromSessionId, current.hoverSessionId)
        setPopoverSubWsId(null)
      } else if (current.hoverBranchId) {
        const targetBranch = branches.find(b => b.id === current.hoverBranchId)
        if (targetBranch && targetBranch.sessions.length === 1) {
          addSynapseLink(current.fromSessionId, targetBranch.sessions[0]!.sessionId)
          setPopoverSubWsId(null)
        } else if (targetBranch && targetBranch.sessions.length > 1) {
          setPinnedDropTarget({ fromSessionId: current.fromSessionId, branchId: targetBranch.id })
        }
      } else {
        setPopoverSubWsId(null)
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [dragFromId, dragFromBranch, branches, addSynapseLink, isExpanded])

  const maxExpandedBrainX = Math.max(122, Math.min(182, winSize.w * 0.102)) + 12
  const expandedPlateClearance = branches.length > 5 ? 34 : 42
  const estPlateWidth = branches.length > 5 ? 148 : 162
  const treeLeftEdge = Math.max(
    360,
    Math.min(460, Math.round(maxExpandedBrainX + expandedPlateClearance + estPlateWidth + 34)),
  )
  const treeRightEdge = drawerWidth > 0 ? drawerWidth + 16 : 36
  const dockCenterX = isExpanded
    ? Math.round(treeLeftEdge + Math.max(220, freeWidth - treeLeftEdge) / 2)
    : Math.round(freeWidth / 2)
  const dockWidthPx = isExpanded
    ? `min(680px, ${Math.max(320, freeWidth - treeLeftEdge - 28)}px)`
    : `min(720px, ${Math.max(380, freeWidth - 48)}px)`

  return (
    <div className="ns-studio-root" ref={rootRef}>
      <div className="stage" />
      <NeuralScene
        nodes={sceneNodes}
        layoutMode={isExpanded ? 'expanded' : 'overview'}
        activeModuleId={activeBranchId}
        hoveredModuleId={hoveredBranchId}
        bridgedBranchIds={bridgedBranchIds}
        resonancePhase={resonancePhase}
        completionPulseKey={completionPulseKey}
        drawerWidth={drawerWidth}
        showNebula={true}
        introKey={0}
        onLayout={setAnchors}
        onSelectModule={openBranch}
        onHoverModule={setHoveredBranchId}
      />
      <div className="grain" />

      {/* Top Frosted-Glass Cockpit Bar */}
      <header className="topbar">
        {isExpanded && activeBranch ? (
          <div className="crumb-bar">
            <button type="button" className="glass-pill" onClick={backToOverview}>
              ← 返回总览
            </button>
            <div className="crumb-trail">
              <span>工作区</span>
              <b>/</b>
              <em>{activeBranch.name}</em>
            </div>
          </div>
        ) : (
          <div className="brand">
            <span className="brand-mark">
              <NeuralMark size={22} />
            </span>
            <div>
              <div className="brand-cn">神经串接 · Neural Bridge</div>
              <div className="brand-en">
                {data ? `${data.stats.workspaces} WORKSPACES · ${data.stats.sessions} SESSIONS` : 'SYNCING…'}
              </div>
            </div>
          </div>
        )}

        <nav className="glass-nav" aria-label="工作区切换">
          <button
            type="button"
            className="glass-tab"
            data-active={!activeBranchId}
            onClick={backToOverview}
          >
            全部总览
          </button>
          {branches.map((branch) => {
            const wiredCount = wiredByBranchCount.get(branch.id) ?? 0
            return (
              <button
                key={branch.id}
                type="button"
                className="glass-tab"
                data-active={activeBranchId === branch.id}
                onClick={() => openBranch(branch.id)}
              >
                <span className="glass-tab-dot" style={{ background: branch.accent }} />
                <span>{clampLabel(branch.name, 14)}</span>
                {wiredCount > 0 && <span className="glass-tab-badge num">{wiredCount}</span>}
              </button>
            )
          })}
        </nav>

        <div className="top-right">
          {wiredSessionIds.length > 0 && (
            <button
              type="button"
              className="glass-pill glass-pill-gold"
              title="点击清空已串接列表"
              onClick={clearAllWires}
            >
              已串接 {wiredSessionIds.length} ×
            </button>
          )}
          <button
            type="button"
            className={`glass-pill ${drawerOpen && panelTab === 'chat' ? 'glass-pill-active' : ''}`}
            onClick={() => {
              if (drawerOpen && panelTab === 'chat') {
                setDrawerOpen(false)
              } else {
                setPanelTab('chat')
                setDrawerOpen(true)
              }
            }}
          >
            {chatRunning && <span className="pulse-dot" />}
            <span>串接对话</span>
            {chatMessages.length > 0 && <span className="glass-pill-num num">{chatMessages.length}</span>}
          </button>
          <button
            type="button"
            className="glass-pill balance-pill"
            data-state={balanceReady ? (balanceLow ? 'low' : 'ok') : balance?.error ? 'error' : 'loading'}
            data-loading={balanceLoading}
            title={balanceTitle}
            onClick={() => { void loadBalance(true) }}
          >
            <span className="balance-dot" />
            <span>余额</span>
            <span className="glass-pill-num num">{balanceText}</span>
          </button>
          <button
            type="button"
            className="glass-pill"
            onClick={() => { void loadWorkspaces(true) }}
          >
            刷新
          </button>
        </div>
      </header>

      {/* Persistent Cross-Brain Luminous Axons */}
      {(synapseCurves.length > 0 || synapseRipples.length > 0) && (
        <svg
          className="synapse-svg"
          data-mode={isExpanded ? 'expanded' : 'overview'}
          data-resonance={resonancePhase}
          aria-hidden="true"
        >
          <defs>
            <filter id="synapseGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {synapseCurves.map((c, idx) => (
              <linearGradient
                key={`g-${c.id}`}
                id={`syn-grad-${idx}`}
                gradientUnits="userSpaceOnUse"
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
              >
                <stop offset="0%" stopColor={c.fromColor} stopOpacity="0.92" />
                <stop offset="50%" stopColor="#eef3ff" stopOpacity="0.96" />
                <stop offset="100%" stopColor={c.toColor} stopOpacity="0.92" />
              </linearGradient>
            ))}
          </defs>

          {synapseCurves.map((curve, idx) => {
            const isCurveActive = activeLink
              ? curve.id === activeLink.id
              : (wireChains.length <= 1 || effectiveActiveChainId === 'all' || curve.chainId === effectiveActiveChainId)
            const canSelectByWire = (wireChains.length >= 2 && Boolean(curve.chainId))
              || (wireChains.length === 1 && synapseLinks.length >= 2 && synapseLinks.some(l => l.id === curve.id))
            return (
              <g key={curve.id} className="axon-group" data-chain-active={isCurveActive}>
                <path
                  d={curve.path}
                  className="axon-aura"
                  stroke={`url(#syn-grad-${idx})`}
                  filter="url(#synapseGlow)"
                />
                <path d={curve.subPathA} className="axon-sub" stroke={curve.fromColor} />
                <path d={curve.subPathB} className="axon-sub" stroke={curve.toColor} />
                <path d={curve.path} className="axon-core" stroke={`url(#syn-grad-${idx})`} />
                <path d={curve.path} className="axon-pulse" stroke="#eef3ff" />
                {resonancePhase !== 'idle' && isCurveActive && (
                  <path d={curve.subPathA} className="axon-pulse-sub" stroke={curve.fromColor} />
                )}
                <circle r="4.5" fill="#eef3ff" opacity={isCurveActive ? 0.24 : 0.14}>
                  <animateMotion dur={isCurveActive ? (resonancePhase !== 'idle' ? '1.25s' : '2.6s') : '4.2s'} repeatCount="indefinite" path={curve.path} />
                </circle>
                <circle r="1.8" fill="#ffffff" opacity={isCurveActive ? 0.94 : 0.62}>
                  <animateMotion dur={isCurveActive ? (resonancePhase !== 'idle' ? '1.25s' : '2.6s') : '4.2s'} repeatCount="indefinite" path={curve.path} />
                </circle>
                <circle r="1.5" fill="#eef3ff" opacity={isCurveActive ? 0.74 : 0.44}>
                  <animateMotion dur={isCurveActive ? (resonancePhase !== 'idle' ? '1.25s' : '2.6s') : '4.2s'} begin="-0.7s" repeatCount="indefinite" path={curve.path} />
                </circle>
                {curve.plateDock?.map((dock, dIdx) => (
                  <g key={`dock-${dIdx}`}>
                    <circle cx={dock.x} cy={dock.y} r="4.5" fill={dock.color} opacity="0.24" />
                    <circle cx={dock.x} cy={dock.y} r="2.2" fill="#eef3ff" stroke={dock.color} strokeWidth="0.9" />
                  </g>
                ))}
                {canSelectByWire && (
                  <path
                    d={curve.path}
                    className="axon-hit"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (wireChains.length >= 2 && curve.chainId) {
                        selectChain(curve.chainId)
                      } else if (wireChains.length === 1 && synapseLinks.length >= 2) {
                        selectChain(`link:${curve.id}`)
                      }
                    }}
                  >
                    <title>点击切换到该串接连线对话</title>
                  </path>
                )}
              </g>
            )
          })}

          {synapseRipples.map(rip => (
            <circle
              key={rip.id}
              cx={rip.x}
              cy={rip.y}
              r="7"
              className="synapse-ripple"
              stroke={rip.color}
            />
          ))}
        </svg>
      )}

      {/* Live Dragging Wire Layer (Floats above popover targets) */}
      {dragWire && (
        <svg className="synapse-svg synapse-svg-drag" data-resonance={resonancePhase} aria-hidden="true">
          <defs>
            <linearGradient
              id="drag-axon-grad"
              gradientUnits="userSpaceOnUse"
              x1={dragWire.startX}
              y1={dragWire.startY}
              x2={dragWire.curX}
              y2={dragWire.curY}
            >
              <stop offset="0%" stopColor={dragWire.fromColor} stopOpacity="0.95" />
              <stop offset="55%" stopColor="#eef3ff" stopOpacity="0.98" />
              <stop
                offset="100%"
                stopColor={
                  (dragWire.hoverBranchId && branches.find(b => b.id === dragWire.hoverBranchId)?.accent) || '#c6b8ff'
                }
                stopOpacity="0.95"
              />
            </linearGradient>
          </defs>
          {(() => {
            const geom = buildSynapseGeometry(
              { x: dragWire.startX, y: dragWire.startY, kind: 'port' },
              { x: dragWire.curX, y: dragWire.curY, kind: dragWire.hoverBranchId ? 'plate' : 'port' },
              0,
              undefined,
              `${dragWire.fromSessionId}:drag`,
            )
            return (
              <g>
                <path d={geom.path} className="axon-aura" stroke="url(#drag-axon-grad)" filter="url(#synapseGlow)" />
                <path d={geom.subPathA} className="axon-sub" stroke="url(#drag-axon-grad)" />
                <path d={geom.subPathB} className="axon-sub" stroke="url(#drag-axon-grad)" />
                <path d={geom.path} className="axon-core" stroke="url(#drag-axon-grad)" />
                <circle cx={dragWire.curX} cy={dragWire.curY} r="7" fill="#eef3ff" opacity="0.24" />
                <circle cx={dragWire.curX} cy={dragWire.curY} r="2.6" fill="#ffffff" />
              </g>
            )
          })()}
        </svg>
      )}

      {/* Workspace 3D Frosted-Glass Plates */}
      {branches.map((branch, index) => {
        const anchor = anchors.find(a => a.id === branch.id)
        if (!anchor) return null
        const wiredInBranch = wiredByBranchCount.get(branch.id) ?? 0
        const isCompact = branches.length > 5
        const isDropHover = dragWire?.hoverBranchId === branch.id || pinnedDropTarget?.branchId === branch.id

        let left = anchor.x
        let top = anchor.y
        if (isExpanded) {
          const brainClearance = isCompact ? 34 : 42
          left = Math.round(anchor.x + brainClearance)
          top = Math.min(Math.max(anchor.y, 74), winSize.h - 66)
        } else {
          const offset = PLATE_OFFSETS[index % PLATE_OFFSETS.length] ?? { dx: -44, dy: 52 }
          left = Math.min(Math.max(anchor.x + offset.dx, 14), freeWidth - 176)
          top = Math.min(Math.max(anchor.y + offset.dy, 74), winSize.h - (wiredSessions.length > 0 ? 184 : 140))
        }

        const plateRect = plateRefs.current.get(branch.id)?.getBoundingClientRect()
        const rootRect = rootRef.current?.getBoundingClientRect()
        const plateRightRel = plateRect && rootRect
          ? plateRect.right - rootRect.left
          : left + (isCompact && isExpanded ? 132 : 148)

        return (
          <div key={branch.id}>
            <div
              ref={(el) => {
                if (el) plateRefs.current.set(branch.id, el)
                else plateRefs.current.delete(branch.id)
              }}
              data-branch-plate-id={branch.id}
              className="plate"
              data-mode={isExpanded ? 'expanded' : 'overview'}
              data-compact={isCompact}
              data-focus={activeBranchId === branch.id}
              data-bridged={wiredInBranch > 0}
              data-drop-hover={isDropHover}
              style={{
                left,
                top,
                transitionDelay: `${index * 35}ms`,
                '--plate-accent': branch.accent,
              } as React.CSSProperties}
              onMouseEnter={() => setHoveredBranchId(branch.id)}
              onMouseLeave={() => setHoveredBranchId(prev => (prev === branch.id ? null : prev))}
              onClick={() => openBranch(branch.id)}
            >
              <div className="plate-top">
                <span className="plate-ico" style={{ color: branch.accent }}>◈</span>
                <span className="plate-num num">{branch.count}</span>
                {wiredInBranch > 0 && (
                  <span className="plate-wired-badge num">已连 {wiredInBranch}</span>
                )}
              </div>
              <div className="plate-name">
                <span className="plate-cn">{clampLabel(branch.name, 16)}</span>
              </div>
              {!isExpanded && (
                <div className="plate-sub">
                  <b>{branch.count}</b> 对话 · <b>{branch.turns}</b> 轮
                </div>
              )}
            </div>

            {isDropHover && (dragWire || pinnedDropTarget) && (
              <div
                ref={(el) => {
                  if (el) popoverRef.current = el
                }}
                className="target-ports-popover"
                data-target-popover-branch-id={branch.id}
                style={{
                  left: Math.min(plateRightRel - 4, Math.max(200, winSize.w - 280)),
                  top: Math.max(70, Math.min(top - 12, winSize.h - 280)),
                }}
              >
                <div className="target-ports-title">
                  <span className="glass-tab-dot" style={{ background: branch.accent }} />
                  <span>
                    {pinnedDropTarget
                      ? `点击选择 ${branch.name}`
                      : branch.subWorkspaces?.length
                        ? `${branch.name} · 悬停展开子工作区`
                        : branch.name}
                  </span>
                  {pinnedDropTarget && (
                    <button
                      type="button"
                      className="bridge-chip-x"
                      onClick={(e) => {
                        e.stopPropagation()
                        setPinnedDropTarget(null)
                        setPopoverSubWsId(null)
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>
                <div className="target-ports-list">
                  {branch.subWorkspaces && branch.subWorkspaces.length > 0 ? (
                    branch.subWorkspaces.map((sub) => {
                      const isSubOpen = popoverSubWsId === sub.id
                      const subWiredCount = sub.sessions.reduce((acc, s) => acc + (wiredSet.has(s.sessionId) ? 1 : 0), 0)
                      const visibleSubSessions = sub.sessions.slice(0, 8)
                      const hoveredIdx = dragWire?.hoverSessionId
                        ? visibleSubSessions.findIndex(item => item.sessionId === dragWire.hoverSessionId)
                        : -1
                      return (
                        <div key={sub.id} className="target-subws-group">
                          <div
                            className="target-subws-head"
                            data-popover-subws-id={sub.id}
                            data-open={isSubOpen}
                            onMouseEnter={() => {
                              if (pinnedDropTarget) setPopoverSubWsId(sub.id)
                            }}
                            onClick={(e) => {
                              e.stopPropagation()
                              setPopoverSubWsId(prev => (prev === sub.id ? null : sub.id))
                            }}
                          >
                            <span className="target-subws-chevron">{isSubOpen ? '▾' : '▸'}</span>
                            <span className="glass-tab-dot" style={{ background: sub.accent }} />
                            <span className="target-subws-name">{clampLabel(sub.name, 16)}</span>
                            {subWiredCount > 0 && (
                              <span className="plate-wired-badge num">已连 {subWiredCount}</span>
                            )}
                            <span className="target-subws-count num">{sub.count}</span>
                          </div>
                          {isSubOpen && (
                            <div className="target-subws-children">
                              {visibleSubSessions.map((ts, rIdx) => {
                                const hoveredTarget = dragWire?.hoverSessionId === ts.sessionId
                                const dist = hoveredIdx < 0 ? -1 : Math.abs(rIdx - hoveredIdx)
                                const proximity = dist < 0 ? 'none' : dist === 0 ? 'focus' : dist === 1 ? 'near' : 'far'
                                return (
                                  <div
                                    key={ts.sessionId}
                                    className="target-port-row target-port-row-nested"
                                    data-popover-port-session-id={ts.sessionId}
                                    data-hovered={hoveredTarget}
                                    data-proximity={proximity}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      const src = pinnedDropTarget?.fromSessionId ?? dragWire?.fromSessionId
                                      if (src) {
                                        addSynapseLink(src, ts.sessionId)
                                        setPinnedDropTarget(null)
                                        setPopoverSubWsId(null)
                                      }
                                    }}
                                  >
                                    <span className="wire-port wire-port-target" data-armed={hoveredTarget} />
                                    <span className="target-port-title">{clampLabel(ts.title, 20)}</span>
                                  </div>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    })
                  ) : (
                    (() => {
                      const visibleSessions = branch.sessions.slice(0, 8)
                      const hoveredIdx = dragWire?.hoverSessionId
                        ? visibleSessions.findIndex(item => item.sessionId === dragWire.hoverSessionId)
                        : -1
                      return visibleSessions.map((ts, rIdx) => {
                        const hoveredTarget = dragWire?.hoverSessionId === ts.sessionId
                        const dist = hoveredIdx < 0 ? -1 : Math.abs(rIdx - hoveredIdx)
                        const proximity = dist < 0 ? 'none' : dist === 0 ? 'focus' : dist === 1 ? 'near' : 'far'
                        return (
                          <div
                            key={ts.sessionId}
                            className="target-port-row"
                            data-popover-port-session-id={ts.sessionId}
                            data-hovered={hoveredTarget}
                            data-proximity={proximity}
                            onClick={(e) => {
                              e.stopPropagation()
                              const src = pinnedDropTarget?.fromSessionId ?? dragWire?.fromSessionId
                              if (src) {
                                addSynapseLink(src, ts.sessionId)
                                setPinnedDropTarget(null)
                                setPopoverSubWsId(null)
                              }
                            }}
                          >
                            <span className="wire-port wire-port-target" data-armed={hoveredTarget} />
                            <span className="target-port-title">{clampLabel(ts.title, 22)}</span>
                          </div>
                        )
                      })
                    })()
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}

      {/* Expanded Workspace Bezier Conversation Tree */}
      {isExpanded && activeBranch && (
        <>
          <svg className="tree-svg" aria-hidden="true">
            <defs>
              <filter id="bridgeAxonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {curves.filter(c => !c.active).map(curve => (
              <path
                key={curve.id}
                d={curve.path}
                className="tree-path"
                style={{ animationDelay: `${curve.delayMs}ms` }}
              />
            ))}

            {curves.filter(c => c.active).map(curve => (
              <g key={`act-${curve.id}`}>
                <path
                  d={curve.path}
                  className="tree-path"
                  data-active="true"
                  style={{
                    stroke: curve.wired ? '#eef3ff' : activeBranch.accent,
                    filter: 'url(#bridgeAxonGlow)',
                  }}
                />
                <circle r="3.6" fill={activeBranch.accent} opacity="0.28">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={curve.path} />
                </circle>
                <circle r="1.7" fill="#ffffff" opacity="0.9">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={curve.path} />
                </circle>
              </g>
            ))}
          </svg>

          <div
            className="tree-list-wrap bridge-tree-wrap"
            style={{ left: treeLeftEdge, right: treeRightEdge }}
          >
            <div className="bridge-tree-head">
              <span className="bridge-tree-title">
                {activeBranch.subWorkspaces && activeBranch.subWorkspaces.length > 0
                  ? `${activeBranch.name} · ${activeBranch.subWorkspaces.length} 个工作区 · ${activeBranch.count} 条对话`
                  : `${activeBranch.name} · ${activeBranch.count} 条对话`}
              </span>
              {activeBranch.subWorkspaces && activeBranch.subWorkspaces.length > 0 ? (
                <button
                  type="button"
                  className="bridge-tree-toggle-btn"
                  onClick={() => {
                    const subs = activeBranch.subWorkspaces ?? []
                    const allOpen = subs.every(s => expandedSubWsIds.has(s.id))
                    setExpandedSubWsIds(() => (allOpen ? new Set() : new Set(subs.map(s => s.id))))
                  }}
                >
                  {(activeBranch.subWorkspaces ?? []).every(s => expandedSubWsIds.has(s.id)) ? '全部收起' : '全部展开'}
                </button>
              ) : (
                <span className="bridge-tree-hint">
                  按住右侧圆点拖向其他大脑或对话接口即可连线 · 点击标题预览
                </span>
              )}
            </div>

            <div
              className="tree-items bridge-tree-list"
              ref={listWrapRef}
              onScroll={() => { measureCurves(); measureSynapses() }}
            >
              {(() => {
                const renderSessionTreeRow = (
                  sess: WorkspaceSessionItem,
                  index: number,
                  accent: string,
                  nested = false,
                ) => {
                  const isWired = wiredSet.has(sess.sessionId)
                  const isSelected = selectedSessionId === sess.sessionId && drawerOpen && panelTab === 'preview'
                  const isActive = isSelected || hoveredSessionId === sess.sessionId
                  const isDropTarget = dragWire?.hoverSessionId === sess.sessionId
                  return (
                    <div
                      key={sess.sessionId}
                      className={`tree-row bridge-tree-row ${nested ? 'bridge-tree-row-nested' : ''}`}
                      data-active={isActive}
                      data-wired={isWired}
                      data-drop-target={isDropTarget}
                      data-port-session-id={sess.sessionId}
                      style={{ animationDelay: `${Math.min(index * 35, 420)}ms` }}
                      onMouseEnter={() => setHoveredSessionId(sess.sessionId)}
                      onMouseLeave={() => setHoveredSessionId(prev => (prev === sess.sessionId ? null : prev))}
                      onClick={() => { void inspectSession(sess.sessionId) }}
                    >
                      <span
                        className="tree-dot"
                        ref={(el) => {
                          if (el) dotRefs.current.set(sess.sessionId, el)
                          else dotRefs.current.delete(sess.sessionId)
                        }}
                        style={{ color: isWired ? '#eef3ff' : accent }}
                      />
                      <div className="tree-text">
                        <div className="tree-title">{sess.title}</div>
                        <div className="tree-meta">
                          {sess.subtitle} · {formatDateShort(sess.updatedAt)}
                        </div>
                      </div>
                      <span
                        ref={(el) => {
                          if (el) portRefs.current.set(sess.sessionId, el)
                          else portRefs.current.delete(sess.sessionId)
                        }}
                        className="wire-port"
                        data-port-session-id={sess.sessionId}
                        data-wired={isWired}
                        data-armed={isDropTarget || dragWire?.fromSessionId === sess.sessionId}
                        title="按住拖向另一条对话或左侧其他工作区大脑建立连线"
                        onPointerDown={(e) => startPortDrag(e, sess.sessionId, activeBranch.id, accent)}
                      />
                    </div>
                  )
                }

                if (activeBranch.subWorkspaces && activeBranch.subWorkspaces.length > 0) {
                  return activeBranch.subWorkspaces.map((sub, subIdx) => {
                    const isSubExpanded = expandedSubWsIds.has(sub.id)
                    const subWiredCount = sub.sessions.reduce((acc, s) => acc + (wiredSet.has(s.sessionId) ? 1 : 0), 0)
                    return (
                      <div key={sub.id} className="tree-subws-group">
                        <div
                          className="tree-row tree-subws-row"
                          data-tree-subws-id={sub.id}
                          data-open={isSubExpanded}
                          data-wired={subWiredCount > 0}
                          onClick={() => {
                            setExpandedSubWsIds((prev) => {
                              const next = new Set(prev)
                              if (next.has(sub.id)) next.delete(sub.id)
                              else next.add(sub.id)
                              return next
                            })
                          }}
                        >
                          <span
                            className="tree-dot"
                            ref={(el) => {
                              if (el) dotRefs.current.set(sub.id, el)
                              else dotRefs.current.delete(sub.id)
                            }}
                            style={{ color: subWiredCount > 0 ? '#eef3ff' : sub.accent }}
                          />
                          <span className="tree-subws-chevron">{isSubExpanded ? '▾' : '▸'}</span>
                          <span className="glass-tab-dot" style={{ background: sub.accent }} />
                          <div className="tree-text">
                            <div className="tree-title">{sub.name}</div>
                            <div className="tree-meta">
                              {sub.count} 条对话 · {sub.turns} 轮
                            </div>
                          </div>
                          {subWiredCount > 0 && (
                            <span className="plate-wired-badge num">已连 {subWiredCount}</span>
                          )}
                          <span className="tree-subws-badge num">{sub.count}</span>
                        </div>
                        {isSubExpanded && (
                          <div
                            className="tree-subws-children"
                            style={{ '--subws-accent': sub.accent } as React.CSSProperties}
                          >
                            {sub.sessions.map((sess, idx) =>
                              renderSessionTreeRow(sess, subIdx * 4 + idx, sub.accent, true),
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })
                }

                return activeBranch.sessions.map((sess, index) =>
                  renderSessionTreeRow(sess, index, activeBranch.accent, false),
                )
              })()}
              {activeBranch.sessions.length === 0 && (
                <div className="bridge-empty-hint">该工作区暂无已缓存对话</div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Right Frosted-Glass Panel: Live Bridged Chat OR Session Preview */}
      {drawerOpen && (
        <aside
          className="inspector bridge-inspector"
          data-resonance={resonancePhase}
          style={{ width: inspectorWidth }}
        >
          <div className="inspector-aurora-edge" aria-hidden="true" />
          <div
            className="inspector-resize-handle"
            onPointerDown={startDrawerResize}
            onDoubleClick={() => {
              setDrawerWidthPx(null)
              setDrawerWide(false)
            }}
            title="向左拖动加宽对话框，双击恢复默认宽度"
          />
          <div className="bridge-panel-head">
            <div className="bridge-panel-tabs">
              <button
                type="button"
                className="bridge-panel-tab"
                data-active={panelTab === 'chat'}
                onClick={() => setPanelTab('chat')}
              >
                {chatRunning && <span className="pulse-dot" />}
                <span>串接对话</span>
              </button>
              <button
                type="button"
                className="bridge-panel-tab"
                data-active={panelTab === 'preview'}
                onClick={() => setPanelTab('preview')}
              >
                <span>会话预览</span>
              </button>
            </div>
            <div className="insp-head-actions">
              <button
                type="button"
                className="glass-pill glass-pill-compact"
                onClick={() => {
                  setDrawerWidthPx(null)
                  setDrawerWide(v => !v)
                }}
                title={drawerWide || drawerWidthPx !== null ? '恢复默认宽度' : '加宽右侧对话面板'}
              >
                {drawerWide ? '⤡ 还原' : '⤢ 宽屏'}
              </button>
              <button
                type="button"
                className="insp-close"
                onClick={() => setDrawerOpen(false)}
                title="收起侧栏"
              >
                ×
              </button>
            </div>
          </div>

          {panelTab === 'chat' ? (
            <>
              <div className="bridge-chat-toolbar">
                <span className={`bridge-chat-status ${viewingHistoryChat ? 'bridge-chat-status-history' : ''}`}>
                  {viewingHistoryChat
                    ? `历史会话 · ${clampLabel(activeHistorySession?.title || '串接历史', 16)}`
                    : chatSessionId
                      ? `${activeLink && activeLinkIndex >= 0 ? `连线 ${activeLinkIndex + 1}` : (wireChains.length >= 2 ? (activeChain ? `链路 ${activeChain.index}` : '全部融合') : '独立新会话')} · ${chatSources.length || activeWiredSessions.length} 来源`
                      : (activeWiredSessions.length > 0
                          ? `待启动 · ${activeLink && activeLinkIndex >= 0 ? `「连线 ${activeLinkIndex + 1}」` : (wireChains.length >= 2 && activeChain ? `「链路 ${activeChain.index}」` : '')}将融合 ${activeWiredSessions.length} 条对话`
                          : '准备就绪 · 拖线连接对话或在下方直接提问')}
                </span>
                <div className="bridge-chat-actions">
                  {viewingHistoryChat && restorableHistorySourceIds.length >= 2 && (
                    <button
                      type="button"
                      className="glass-pill"
                      onClick={handleRestoreHistoryWires}
                      title="在画布上恢复该历史会话关联的神经连线"
                    >
                      恢复连线
                    </button>
                  )}
                  {viewingHistoryChat && activeWiredSessionIds.length > 0 && (
                    <button
                      type="button"
                      className="glass-pill"
                      onClick={handleReturnToActiveChain}
                      title="切回画布当前选中链路对应的会话"
                    >
                      返回当前链路
                    </button>
                  )}
                  {chatRunning && (
                    <button
                      type="button"
                      className="glass-pill glass-pill-danger"
                      onClick={() => { void handleStopChat() }}
                    >
                      停止
                    </button>
                  )}
                  {chatSessionId && (
                    <button
                      type="button"
                      className="glass-pill"
                      onClick={() => { void syncChatState(chatSessionId) }}
                      title="手动刷新当前串接回复"
                    >
                      刷新
                    </button>
                  )}
                  {chatSessionId && (
                    <button
                      type="button"
                      className="glass-pill"
                      onClick={() => { void openDshSession(chatSessionId) }}
                      title="在 DeepSeek 主窗口打开这条新会话"
                    >
                      主界面 ↗
                    </button>
                  )}
                  <button
                    type="button"
                    className={`glass-pill ${historyMenuOpen ? 'glass-pill-active' : ''}`}
                    onClick={() => setHistoryMenuOpen(o => !o)}
                    title="切换查看以前的串接对话"
                  >
                    历史{bridgedHistorySessions.length > 0 ? ` (${bridgedHistorySessions.length})` : ''} ▾
                  </button>
                  <button
                    type="button"
                    className="glass-pill"
                    onClick={handleNewBridgedChat}
                  >
                    + 新对话
                  </button>
                </div>
              </div>

              {historyMenuOpen && (
                <div className="bridge-history-popover">
                  <div className="bridge-history-head">
                    <span>历史串接会话（{bridgedHistorySessions.length}）</span>
                    <button
                      type="button"
                      className="bridge-chip-x"
                      onClick={() => setHistoryMenuOpen(false)}
                      title="关闭历史列表"
                    >
                      ×
                    </button>
                  </div>
                  <div className="bridge-history-list">
                    <button
                      type="button"
                      className="bridge-history-item bridge-history-new"
                      data-active={!chatSessionId}
                      onClick={handleNewBridgedChat}
                    >
                      <span className="bridge-history-title">+ 开启全新串接对话</span>
                      <span className="bridge-history-meta">重新组合左侧勾选会话发起讨论</span>
                    </button>
                    {bridgedHistorySessions.map((hs) => (
                      <button
                        key={hs.sessionId}
                        type="button"
                        className="bridge-history-item"
                        data-active={chatSessionId === hs.sessionId}
                        onClick={() => handleSelectHistoryChat(hs.sessionId)}
                      >
                        <span className="bridge-history-title">{hs.title}</span>
                        <span className="bridge-history-meta">
                          {clampLabel(hs.workspace, 10)} · {hs.subtitle} · {formatDateShort(hs.updatedAt)}
                        </span>
                      </button>
                    ))}
                    {bridgedHistorySessions.length === 0 && (
                      <div className="bridge-empty-hint">暂无历史串接记录</div>
                    )}
                  </div>
                </div>
              )}

              {chatSources.length > 0 && (
                <div className="bridge-chat-sources">
                  {chatSources.map(src => (
                    <span key={src.sessionId} className="bridge-source-tag">
                      {clampLabel(src.workspace, 8)} · {clampLabel(src.title, 14)}
                    </span>
                  ))}
                </div>
              )}

              <div className="insp-body bridge-chat-stream">
                {chatMessages.length === 0 && !chatRunning && (
                  <div className="bridge-chat-empty">
                    <div className="bridge-chat-empty-orb" />
                    <div className="bridge-chat-empty-title">在这里直接进行跨会话融合对话</div>
                    <div className="bridge-chat-empty-sub">
                      拖线连接任意多条对话（可跨工作区），在下方输入你的问题。系统会为你开启一条全新独立会话，直接在此流式回应，绝不改动或跳走你的原对话记录。
                    </div>
                  </div>
                )}

                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="chat-bubble"
                    data-role={msg.role}
                    data-streaming={msg.streaming ? 'true' : undefined}
                  >
                    <div className="chat-bubble-meta">
                      <span className="turn-role" data-role={msg.role}>
                        {msg.role === 'user' ? '我' : 'DeepSeek'}
                      </span>
                      {msg.role === 'user' && (msg.sourceCount ?? 0) > 0 && (
                        <span className="chat-source-tag">融合 {msg.sourceCount} 条对话</span>
                      )}
                      {msg.streaming && (
                        <span className="chat-stream-tag">生成中…</span>
                      )}
                    </div>

                    {msg.role === 'assistant' ? (
                      renderAssistantBody({
                        id: msg.id,
                        text: msg.text,
                        reasoning: msg.reasoning,
                        tools: msg.tools,
                        durationMs: msg.durationMs,
                        streaming: msg.streaming,
                      })
                    ) : (
                      <div className="chat-bubble-text">{msg.text}</div>
                    )}
                  </div>
                ))}

                {chatRunning && (
                  <div className="chat-thinking">
                    <span className="pulse-dot" />
                    <span>DeepSeek 正在融合上下文并思考回复…</span>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              <form
                className="bridge-drawer-composer-wrap"
                onSubmit={(e) => {
                  e.preventDefault()
                  void handleSendInStudio()
                }}
              >
                <div className="bridge-drawer-composer">
                  <input
                    type="text"
                    className="bridge-composer-input"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={
                      viewingHistoryChat
                        ? `继续在历史会话「${clampLabel(activeHistorySession?.title || '串接历史', 16)}」中追问…`
                        : chatSessionId
                          ? (activeLink && activeLinkIndex >= 0
                              ? `继续在「连线 ${activeLinkIndex + 1}」中追问…`
                              : wireChains.length >= 2 && activeChain
                                ? `继续在「链路 ${activeChain.index}」中追问…`
                                : '继续在当前串接会话中追问…')
                          : '输入问题，直接在当前对话继续沟通…'
                    }
                  />
                  <button
                    type="submit"
                    className="bridge-send-pill"
                    disabled={sending || (!question.trim() && (viewingHistoryChat || activeWiredSessions.length === 0))}
                  >
                    {sending ? '发送中…' : (chatSessionId ? '继续发送 ↑' : '发送 ↑')}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div className="bridge-preview-head">
                <div className="insp-crumb">
                  <span>{detail?.workspace ?? activeBranch?.name ?? '未选择会话'}</span>
                  {detail?.model?.name && (
                    <>
                      <b>/</b>
                      <span>{detail.model.name}</span>
                    </>
                  )}
                </div>
                <h2 className="insp-title">{detail?.title ?? '点击左侧任意对话节点即可预览'}</h2>
                {detail && (
                  <>
                    <div className="insp-meta">
                      <span>{detail.subtitle}</span>
                      {detail.updatedAt ? <span>{formatDateShort(detail.updatedAt)}</span> : null}
                    </div>
                    <div className="bridge-drawer-actions">
                      {wiredSet.has(detail.sessionId) && (
                        <button
                          type="button"
                          className="bridge-wire-btn"
                          data-wired="true"
                          onClick={() => toggleWireSession(detail.sessionId)}
                        >
                          断开串接
                        </button>
                      )}
                      <button
                        type="button"
                        className="glass-pill"
                        onClick={() => { void openDshSession(detail.sessionId) }}
                      >
                        打开原会话 ↗
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="insp-body">
                {detailLoading && <div className="bridge-empty-hint">正在加载对话轮次…</div>}
                {!detailLoading && detail && detail.recentTurns.length > 0 && (
                  <div className="turn-list">
                    {detail.recentTurns.map((t, idx) => (
                      <div key={idx} className="turn-card">
                        {t.prompt && (
                          <div className="chat-bubble" data-role="user">
                            <div className="chat-bubble-meta">
                              <span className="turn-role" data-role="user">我</span>
                            </div>
                            <div className="chat-bubble-text">{t.prompt}</div>
                          </div>
                        )}
                        {t.response && (
                          <div className="chat-bubble" data-role="assistant">
                            <div className="chat-bubble-meta">
                              <span className="turn-role" data-role="assistant">DeepSeek</span>
                            </div>
                            {renderAssistantBody({
                              id: `preview-${detail.sessionId}-${idx}`,
                              text: t.response,
                              reasoning: t.reasoning,
                              tools: t.tools,
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {!detailLoading && detail && detail.recentTurns.length === 0 && (
                  <div className="body-preview">{detail.excerpt || '暂无可展示对话内容'}</div>
                )}
              </div>
            </>
          )}
        </aside>
      )}

      {/* Always-On Liquid-Glass Composer Dock */}
      <div
        className="dock-stack bridge-dock"
        style={{ left: dockCenterX, width: dockWidthPx }}
      >
        {(wiredSessions.length > 0 || notice) && (
          <div className="bridge-chain-bar">
            {wireChains.length >= 2 && (
              <div className="bridge-chains-tabs" role="tablist" aria-label="切换串接链路">
                {wireChains.map((chain) => {
                  const isActive = effectiveActiveChainId === chain.id
                  const hasLiveChat = Boolean(chainChatMap[makeSourceChatKey(chain.sessionIds)])
                  return (
                    <button
                      key={chain.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className="bridge-chain-tab"
                      data-active={isActive}
                      onClick={() => selectChain(chain.id)}
                      title={`仅围绕这 ${chain.sessions.length} 条对话开启或继续独立会话`}
                    >
                      <span className="bridge-chain-tab-dot" style={{ background: chain.color }} />
                      <span>链路 {chain.index}</span>
                      <span className="bridge-chain-tab-count num">{chain.sessions.length}条</span>
                      {hasLiveChat && <span className="bridge-chain-tab-live" title="该链路已有进行中的对话" />}
                    </button>
                  )
                })}
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveActiveChainId === 'all'}
                  className="bridge-chain-tab bridge-chain-tab-all"
                  data-active={effectiveActiveChainId === 'all'}
                  onClick={() => selectChain('all')}
                  title="把全部已串接对话合并在一个会话里提问"
                >
                  <span>全部融合</span>
                  <span className="bridge-chain-tab-count num">{wiredSessions.length}条</span>
                </button>
              </div>
            )}
            {wireChains.length === 1 && synapseLinks.length >= 2 && (
              <div className="bridge-chains-tabs" role="tablist" aria-label="选择或管理单条串接连线">
                <button
                  type="button"
                  role="tab"
                  aria-selected={effectiveActiveChainId === 'all'}
                  className="bridge-chain-tab bridge-chain-tab-all"
                  data-active={effectiveActiveChainId === 'all'}
                  onClick={() => selectChain('all')}
                  title="把全部已串接对话合并在一个会话里提问"
                >
                  <span>全部融合</span>
                  <span className="bridge-chain-tab-count num">{wiredSessions.length}条</span>
                </button>
                {synapseLinks.map((link, idx) => {
                  const targetId = `link:${link.id}`
                  const isActive = effectiveActiveChainId === targetId
                  const hasLiveChat = Boolean(chainChatMap[makeSourceChatKey([link.fromSessionId, link.toSessionId])])
                  const fromSess = sessionMap.get(link.fromSessionId)
                  const toSess = sessionMap.get(link.toSessionId)
                  const fromWs = fromSess?.workspace ?? '工作区'
                  const toWs = toSess?.workspace ?? '工作区'
                  const dotColor = (fromSess && branchAccentMap.get(fromSess.branchId)) ?? '#c6b8ff'
                  return (
                    <button
                      key={link.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className="bridge-chain-tab"
                      data-active={isActive}
                      onClick={() => selectChain(targetId)}
                      title={`仅围绕「${fromSess?.title ?? fromWs} ⇄ ${toSess?.title ?? toWs}」进行独立对话`}
                    >
                      <span className="bridge-chain-tab-dot" style={{ background: dotColor }} />
                      <span>
                        连线 {idx + 1} · {clampLabel(fromWs, 7)}⇄{clampLabel(toWs, 7)}
                      </span>
                      {hasLiveChat && <span className="bridge-chain-tab-live" title="该连线已有进行中的对话" />}
                      <span
                        role="button"
                        tabIndex={0}
                        className="bridge-chain-tab-x"
                        title="断开这条连线"
                        onClick={(e) => {
                          e.stopPropagation()
                          unlinkSynapseLink(link.id)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            e.stopPropagation()
                            unlinkSynapseLink(link.id)
                          }
                        }}
                      >
                        ×
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
            {activeWiredSessions.length > 0 && (
              <div className="bridge-chain">
                <span className="bridge-chain-label">
                  {activeLink && activeLinkIndex >= 0
                    ? `连线 ${activeLinkIndex + 1}:`
                    : wireChains.length >= 2
                      ? (activeChain ? `链路 ${activeChain.index}:` : `全部融合 ${wiredSessions.length}:`)
                      : `已串接 ${activeWiredSessions.length}:`}
                </span>
                {activeWiredSessions.map((sess, idx) => (
                  <span key={sess.sessionId} className="bridge-chip-group">
                    {idx > 0 && <span className="bridge-arrow">⇄</span>}
                    <span className="bridge-chip">
                      <span className="bridge-chip-ws">{clampLabel(sess.workspace, 10)}</span>
                      <span className="bridge-chip-title">{clampLabel(sess.title, 16)}</span>
                      <button
                        type="button"
                        className="bridge-chip-x"
                        onClick={() => toggleWireSession(sess.sessionId)}
                        title="移出串接链"
                      >
                        ×
                      </button>
                    </span>
                  </span>
                ))}
              </div>
            )}
            {notice && <div className="bridge-notice">{notice}</div>}
          </div>
        )}

        <form
          className="bridge-composer"
          onSubmit={(e) => {
            e.preventDefault()
            void handleSendInStudio()
          }}
        >
          <span className="bridge-composer-glow" />
          <input
            type="text"
            className="bridge-composer-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              viewingHistoryChat
                ? `继续在历史会话「${clampLabel(activeHistorySession?.title || '串接历史', 16)}」中追问…`
                : chatSessionId
                  ? (activeLink && activeLinkIndex >= 0
                      ? `继续在「连线 ${activeLinkIndex + 1}」专属会话中追问…`
                      : wireChains.length >= 2 && activeChain
                        ? `继续在「链路 ${activeChain.index}」专属会话中追问…`
                        : '继续在当前串接新会话中追问…')
                  : activeWiredSessions.length > 0
                    ? (activeLink && activeLinkIndex >= 0
                        ? `围绕「连线 ${activeLinkIndex + 1}」(${activeWiredSessions.length} 条对话) 开启专属对话…`
                        : wireChains.length >= 2 && activeChain
                          ? `围绕「链路 ${activeChain.index}」(${activeWiredSessions.length} 条对话) 开启专属对话…`
                          : `结合已串接的 ${activeWiredSessions.length} 条对话，在本面板内开启新对话…`)
                    : '拖线连接左侧对话，或直接输入问题在本面板开启全新对话…'
            }
          />
          {viewingHistoryChat && activeWiredSessionIds.length > 0 && (
            <button
              type="button"
              className="glass-pill glass-pill-compact"
              onClick={handleReturnToActiveChain}
              title="切回画布当前选中链路对应的会话"
            >
              返回当前链路
            </button>
          )}
          {chatSessionId && (
            <button
              type="button"
              className="glass-pill glass-pill-compact"
              onClick={handleNewBridgedChat}
              title="开启一条全新的串接对话"
            >
              + 新对话
            </button>
          )}
          <button
            type="submit"
            className="bridge-send-pill"
            disabled={sending || (!question.trim() && (viewingHistoryChat || activeWiredSessions.length === 0))}
          >
            {sending ? '发送中…' : (chatSessionId ? '继续发送 ↑' : '新会话发送 ↑')}
          </button>
        </form>
      </div>

      <div className="watermark">XUAN<br />NEURAL</div>
      <div className="hint">
        <b>{data ? `${data.stats.workspaces} 工作区 · ${data.stats.sessions} 对话` : '同步工作区中…'}</b>
        {data ? ` ｜ 构建 ${data.elapsedMs} ms` : ''}
      </div>

      {error && (
        <div
          onClick={() => setError(null)}
          className="bridge-error-toast"
        >
          {error}
        </div>
      )}
    </div>
  )
}
