/**
 * XUAN NEURAL — Main Studio Orchestrator.
 *
 * Coordinates:
 *   - 3D WebGL NeuralScene (Overview / Left-Docked Expanded / Force Graph background)
 *   - Signature Bezier Mind-Tree expansion (NeuralTree)
 *   - Frosted Graph Analysis Overlay + Bottom Dock
 *   - Right Inspector Drawer with contextual Q&A
 *   - List View, Force Graph View, Create Modal, and live WebSocket refresh
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api, isDshEmbedded, sendPromptToDsh } from './api'
import type { AskResult, BalancePayload, ConceptNode, GraphPayload, ItemDetail } from './api'
import { NeuralScene } from './scene/NeuralScene'
import type { LayoutMode, SceneAnchor } from './scene/NeuralScene'
import { TopBar } from './components/TopBar'
import { LegendPanel } from './components/LegendPanel'
import { NeuralTree } from './components/NeuralTree'
import { BottomDock } from './components/BottomDock'
import { Inspector } from './components/Inspector'
import { ListView } from './components/ListView'
import { ForceGraphView } from './components/ForceGraphView'
import { CreateModal } from './components/CreateModal'

const ICONS: Record<string, string> = {
  concepts: '✳',
  works: '▣',
  methods: '▤',
  ideas: '◌',
  drafts: '✎',
}

const EN_LABELS: Record<string, string> = {
  concepts: 'Concepts',
  works: 'Works',
  methods: 'Methods',
  ideas: 'Ideas',
  drafts: 'Drafts',
}

const PLATE_OFFSETS: Record<string, { dx: number; dy: number }> = {
  works: { dx: -70, dy: 58 },
  drafts: { dx: -62, dy: 60 },
  concepts: { dx: -34, dy: 34 },
  methods: { dx: -40, dy: 52 },
  ideas: { dx: -44, dy: 58 },
}

const FLOAT_OFFSETS: [number, number][] = [
  [-78, -8],
  [-88, 12],
  [44, -18],
  [58, 6],
  [-66, 30],
]

export default function App() {
  const [graph, setGraph] = useState<GraphPayload | null>(null)
  const [lens, setLens] = useState<'overview' | 'list' | 'graph'>('overview')
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null)
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null)
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const [detail, setDetail] = useState<ItemDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const [anchors, setAnchors] = useState<SceneAnchor[]>([])
  const plateRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  const [legendOpen, setLegendOpen] = useState(false)
  const [showNebula, setShowNebula] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [introKey, setIntroKey] = useState(0)

  const [activeChip, setActiveChip] = useState<string | null>(null)
  const [analysisResult, setAnalysisResult] = useState<AskResult | null>(null)
  const [dshNotice, setDshNotice] = useState<string | null>(null)
  const [asking, setAsking] = useState(false)

  const [createOpen, setCreateOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [balance, setBalance] = useState<BalancePayload | null>(null)
  const [balanceLoading, setBalanceLoading] = useState(false)

  const loadBalance = useCallback(async (refresh = false) => {
    setBalanceLoading(true)
    try {
      setBalance(await api.balance(refresh))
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
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [winSize, setWinSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))

  useEffect(() => {
    const updateSize = () => {
      const el = rootRef.current
      if (el && el.clientWidth > 0 && el.clientHeight > 0) {
        setWinSize({ w: el.clientWidth, h: el.clientHeight })
      } else {
        setWinSize({ w: window.innerWidth, h: window.innerHeight })
      }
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

  const urlAppliedRef = useRef(false)

  // Load initial graph + live WebSocket feed + optional URL query params (?mode=...&module=...)
  useEffect(() => {
    let alive = true
    const params = new URLSearchParams(window.location.search)
    const reqMode = params.get('mode')
    const reqModule = params.get('module')

    const init = async () => {
      try {
        if ((reqMode === 'mock' || reqMode === 'real') && !urlAppliedRef.current) {
          await api.setMode(reqMode)
        }
        const payload = await api.graph()
        if (!alive) return
        setGraph(payload)
        if (!urlAppliedRef.current) {
          urlAppliedRef.current = true
          if (reqModule && ['concepts', 'works', 'methods', 'ideas', 'drafts'].includes(reqModule)) {
            setLens('overview')
            setActiveModuleId(reqModule)
            setLegendOpen(false)
          }
        }
      } catch (err) {
        if (alive) setError(String(err))
      }
    }
    void init()

    if (isDshEmbedded()) {
      return () => { alive = false }
    }

    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const ws = new WebSocket(`${proto}//${window.location.host}/ws`)
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(String(event.data))
        if (msg.type === 'graph' && msg.graph) {
          setGraph(msg.graph as GraphPayload)
        }
      } catch { /* ignore */ }
    }
    return () => {
      alive = false
      try { ws.close() } catch { /* ignore */ }
    }
  }, [])

  const loadDetail = useCallback(async (id: string) => {
    try {
      const d = await api.item(id)
      setDetail(d)
      setSelectedItemId(id)
      setDrawerOpen(true)
    } catch (err) {
      setError(String(err))
    }
  }, [])

  const layoutMode: LayoutMode = lens === 'graph'
    ? 'graph'
    : activeModuleId !== null && lens === 'overview'
      ? 'expanded'
      : 'overview'

  const isExpanded = layoutMode === 'expanded'
  const inspectorWidth = Math.round(Math.min(410, Math.max(340, winSize.w * 0.29)))
  const drawerWidth = drawerOpen ? inspectorWidth + 16 : 0

  const openModule = useCallback((moduleId: string) => {
    setLens('overview')
    setActiveModuleId(moduleId)
    setAnalysisResult(null)
    setActiveChip(null)
    setLegendOpen(false)
  }, [])

  const backToOverview = useCallback(() => {
    setLens('overview')
    setActiveModuleId(null)
    setDrawerOpen(false)
    setSelectedItemId(null)
    setDetail(null)
  }, [])

  const handleSelectViewTab = useCallback((tabId: string) => {
    if (tabId === 'workspace') {
      backToOverview()
    } else {
      openModule(tabId)
    }
  }, [backToOverview, openModule])

  const handleChangeLens = useCallback((nextLens: 'overview' | 'list' | 'graph') => {
    setLens(nextLens)
    if (nextLens !== 'overview') {
      setLegendOpen(false)
      setAnalysisResult(null)
    }
  }, [])

  const handleChangeMode = useCallback(async (mode: 'real' | 'mock') => {
    try {
      await api.setMode(mode)
      const fresh = await api.graph()
      setGraph(fresh)
      setAnalysisResult(null)
      setActiveChip(null)
      setDrawerOpen(false)
      setDetail(null)
      setSelectedItemId(null)
      setError(null)
    } catch (err) {
      setError(String(err))
    }
  }, [])

  const buildGraphPrompt = useCallback((res: AskResult) => {
    const itemsBlock = res.items.slice(0, 6).map(it => `- ${it.title} (${it.module}, 关联 ${it.degree})`).join('\n') || '- 暂无直接匹配条目'
    const conceptsBlock = res.concepts.slice(0, 10).map(c => `#${c.label}(${c.count})`).join(' ') || '暂无'
    return [
      `[神经串接 · 知识图谱上下文]`,
      `图谱统计: ${graph?.stats.nodes ?? 0} 节点 / ${graph?.stats.concepts ?? 0} 概念 / ${graph?.stats.links ?? 0} 连接 / ${graph?.stats.mutual ?? 0} 共振`,
      `本地检索摘要: ${res.summary}`,
      `相关节点:\n${itemsBlock}`,
      `高频概念: ${conceptsBlock}`,
      `\n我的提问: ${res.query}`,
    ].join('\n')
  }, [graph])

  const handleAsk = useCallback(async (query: string, chipLabel?: string | null) => {
    setAsking(true)
    setActiveChip(chipLabel ?? null)
    setDshNotice(null)
    try {
      const res = await api.ask(query)
      setAnalysisResult(res)
      if (!chipLabel && isDshEmbedded()) {
        const sent = await sendPromptToDsh(buildGraphPrompt(res), res.heading)
        setDshNotice(sent.message)
      }
    } catch (err) {
      setError(String(err))
    } finally {
      setAsking(false)
    }
  }, [buildGraphPrompt])

  const handleSendAnalysisToDsh = useCallback(async () => {
    if (!analysisResult) return
    const sent = await sendPromptToDsh(buildGraphPrompt(analysisResult), analysisResult.heading)
    setDshNotice(sent.message)
  }, [analysisResult, buildGraphPrompt])

  const handlePickAnalysisItem = useCallback(async (id: string, moduleId: string) => {
    setLens('overview')
    setActiveModuleId(moduleId)
    setAnalysisResult(null)
    setLegendOpen(false)
    await loadDetail(id)
  }, [loadDetail])

  const handlePickConceptInTree = useCallback(async (concept: ConceptNode) => {
    const firstItemId = concept.items[0]
    if (firstItemId) await loadDetail(firstItemId)
  }, [loadDetail])

  const handleCreateItem = useCallback(async (payload: { title: string; module: string; tags: string[]; body: string }) => {
    setSaving(true)
    try {
      const res = await api.createItem(payload)
      setGraph(res.graph)
      setCreateOpen(false)
      setLens('overview')
      setActiveModuleId(payload.module)
      setLegendOpen(false)
      const created = res.graph.items.find(item => item.title === payload.title)
      if (created) await loadDetail(created.id)
    } catch (err) {
      setError(String(err))
    } finally {
      setSaving(false)
    }
  }, [loadDetail])

  const activeModule = useMemo(
    () => (graph?.modules ?? []).find(m => m.id === activeModuleId) ?? null,
    [graph, activeModuleId],
  )

  const expandedItems = useMemo(
    () => (graph?.items ?? []).filter(item => item.module === activeModuleId),
    [graph, activeModuleId],
  )

  const sceneNodes = useMemo(
    () => (graph?.modules ?? []).map(m => ({ id: m.id, color: m.accent })),
    [graph?.modules],
  )

  const onLayout = useCallback((next: SceneAnchor[]) => setAnchors(next), [])

  const freeWidth = winSize.w - drawerWidth
  const showPlates = lens === 'overview' && (showLabels || isExpanded)

  return (
    <div className="ns-studio-root" ref={rootRef}>
      <div className="stage" />
      <NeuralScene
        nodes={sceneNodes}
        layoutMode={layoutMode}
        activeModuleId={activeModuleId}
        hoveredModuleId={hoveredModuleId}
        drawerWidth={drawerWidth}
        showNebula={showNebula}
        introKey={introKey}
        onLayout={onLayout}
        onSelectModule={openModule}
        onHoverModule={setHoveredModuleId}
      />
      <div className="grain" />

      <TopBar
        isExpanded={isExpanded}
        activeModule={activeModule}
        lens={lens}
        dataMode={graph?.mode ?? 'real'}
        legendOpen={legendOpen}
        balance={balance}
        balanceLoading={balanceLoading}
        onRefreshBalance={() => { void loadBalance(true) }}
        onBackToOverview={backToOverview}
        onSelectViewTab={handleSelectViewTab}
        onChangeLens={handleChangeLens}
        onChangeMode={(m) => { void handleChangeMode(m) }}
        onToggleLegend={() => setLegendOpen(v => !v)}
        onOpenCreate={() => setCreateOpen(true)}
      />

      {legendOpen && graph && (
        <LegendPanel
          modules={graph.modules}
          mutualCount={graph.stats.mutual}
          showNebula={showNebula}
          showLabels={showLabels}
          onToggleNebula={() => setShowNebula(v => !v)}
          onToggleLabels={() => setShowLabels(v => !v)}
          onReplayIntro={() => setIntroKey(k => k + 1)}
          onSelectModule={openModule}
          onClose={() => setLegendOpen(false)}
        />
      )}

      {showPlates && (graph?.modules ?? []).map((module, index) => {
        const anchor = anchors.find(a => a.id === module.id)
        if (!anchor) return null

        let left = anchor.x
        let top = anchor.y

        if (isExpanded) {
          left = Math.min(anchor.x + 34, Math.max(184, winSize.w * 0.132 + 34))
          top = Math.min(Math.max(anchor.y, 108), winSize.h - 76)
        } else {
          const offset = PLATE_OFFSETS[module.id] ?? { dx: -44, dy: 52 }
          left = Math.min(Math.max(anchor.x + offset.dx, 12), freeWidth - 160)
          top = Math.min(Math.max(anchor.y + offset.dy, 70), winSize.h - 90)
        }

        const enLabel = EN_LABELS[module.id] ?? module.en
        const renderStat = () => {
          if (module.id === 'concepts') {
            return <><b>{Math.round(module.degree * module.count)}</b> 提及 <i>mentions</i></>
          }
          if (module.id === 'works' || module.id === 'drafts') {
            return <><b>{module.chars.toLocaleString()}</b> 字 <i>chars</i></>
          }
          if (module.id === 'methods') {
            return <><b>{module.degree.toFixed(1)}</b> 关联 <i>links</i></>
          }
          return <><b>{module.count}</b> 待写 <i>to write</i></>
        }

        return (
          <div
            key={module.id}
            ref={(el) => {
              if (el) plateRefs.current.set(module.id, el)
              else plateRefs.current.delete(module.id)
            }}
            className="plate"
            data-mode={isExpanded ? 'expanded' : 'overview'}
            data-focus={activeModuleId === module.id}
            style={{
              left,
              top,
              transitionDelay: `${index * 45}ms`,
              '--plate-accent': module.accent,
            } as React.CSSProperties}
            onMouseEnter={() => setHoveredModuleId(module.id)}
            onMouseLeave={() => setHoveredModuleId(prev => (prev === module.id ? null : prev))}
            onClick={() => openModule(module.id)}
          >
            <div className="plate-top">
              <span className="plate-ico">{ICONS[module.id] ?? '•'}</span>
              <span className="plate-num num">{module.count}</span>
            </div>
            <div className="plate-name">
              <span className="plate-cn">{module.cn}</span>
              <span className="plate-en">{enLabel}</span>
            </div>
            {!isExpanded && <div className="plate-sub">{renderStat()}</div>}
          </div>
        )
      })}

      {lens === 'overview' && !isExpanded && showLabels && (() => {
        const conceptsAnchor = anchors.find(a => a.id === 'concepts')
        if (!conceptsAnchor || !graph) return null
        return graph.topConcepts.slice(0, 5).map((concept, idx) => {
          const [ox, oy] = FLOAT_OFFSETS[idx] ?? [0, 0]
          return (
            <span
              key={concept.id}
              className="float-word"
              style={{
                left: conceptsAnchor.x + ox,
                top: conceptsAnchor.y + oy,
              }}
            >
              • {concept.label}
            </span>
          )
        })
      })()}

      {isExpanded && activeModule && graph && (
        <NeuralTree
          activeModule={activeModule}
          items={expandedItems}
          concepts={graph.concepts}
          selectedItemId={selectedItemId}
          drawerWidth={drawerWidth}
          containerWidth={winSize.w}
          plateElement={plateRefs.current.get(activeModule.id) ?? null}
          onSelectItem={(id) => { void loadDetail(id) }}
          onSelectConcept={(c) => { void handlePickConceptInTree(c) }}
        />
      )}

      {lens === 'overview' && !isExpanded && (
        <BottomDock
          stats={graph?.stats}
          centerX={freeWidth / 2}
          widthPx={`min(720px, ${Math.max(420, freeWidth - 48)}px)`}
          activeChip={activeChip}
          analysisResult={analysisResult}
          dshNotice={dshNotice}
          asking={asking}
          onAsk={(q, chip) => { void handleAsk(q, chip) }}
          onSendToDsh={() => { void handleSendAnalysisToDsh() }}
          onPickItem={(id, mod) => { void handlePickAnalysisItem(id, mod) }}
          onCloseAnalysis={() => { setAnalysisResult(null); setActiveChip(null); setDshNotice(null) }}
        />
      )}

      {isExpanded && (
        <div className="expanded-hint-pill" style={{ left: freeWidth / 2 }}>
          选择一条节点查看详情 · Select a node to inspect
        </div>
      )}

      {lens === 'list' && graph && (
        <ListView
          items={graph.items}
          edges={graph.edges}
          modules={graph.modules}
          selectedItemId={selectedItemId}
          drawerRightOffset={drawerOpen ? inspectorWidth + 30 : 22}
          onSelectItem={(id) => { void loadDetail(id) }}
        />
      )}

      {lens === 'graph' && graph && (
        <ForceGraphView
          items={graph.items}
          concepts={graph.concepts}
          edges={graph.edges}
          modules={graph.modules}
          selectedItemId={selectedItemId}
          drawerRightOffset={drawerOpen ? inspectorWidth + 30 : 22}
          onSelectItem={(id) => { void loadDetail(id) }}
        />
      )}

      {drawerOpen && detail && (
        <Inspector
          detail={detail}
          modules={graph?.modules ?? []}
          onPickRelated={(id) => { void loadDetail(id) }}
          onPickConcept={(label) => {
            setLens('overview')
            setActiveModuleId(null)
            setDrawerOpen(false)
            void handleAsk(label, null)
          }}
          onClose={() => setDrawerOpen(false)}
        />
      )}

      {createOpen && (
        <CreateModal
          saving={saving}
          onSubmit={(payload) => { void handleCreateItem(payload) }}
          onClose={() => setCreateOpen(false)}
        />
      )}

      <div className="watermark">XUAN<br />NEURAL</div>
      <div className="hint">
        <b>
          {graph?.mode === 'real'
            ? `真实数据 · ${graph.stats.nodes} 个节点`
            : `演示数据 · ${graph?.stats.nodes ?? 0} 个节点`}
        </b>{' '}
        ｜ 构建 {graph?.elapsedMs ?? 0} ms
      </div>

      {error && (
        <div
          onClick={() => setError(null)}
          style={{
            position: 'absolute',
            left: 22,
            top: 68,
            zIndex: 50,
            padding: '6px 12px',
            borderRadius: 8,
            background: 'rgba(60, 18, 22, 0.88)',
            border: '1px solid rgba(255, 130, 130, 0.35)',
            color: '#ffb4b4',
            fontSize: 11,
            cursor: 'pointer',
          }}
        >
          {error}
        </div>
      )}
    </div>
  )
}
