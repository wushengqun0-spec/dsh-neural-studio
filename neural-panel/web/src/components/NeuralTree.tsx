/**
 * Signature Bezier Mind-Tree Fan (Expanded Mode).
 *
 * Dynamically measures the active left-side module plate's right edge and every
 * visible item dot's center, rendering graceful cubic Bezier S-curves plus an
 * animated travelling light pulse along the hovered or selected curve.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ConceptNode, ContentItem, ModuleSummary } from '../api'

interface CurveRow {
  id: string
  path: string
  active: boolean
  delayMs: number
}

interface Props {
  activeModule: ModuleSummary
  items: ContentItem[]
  concepts: ConceptNode[]
  selectedItemId: string | null
  drawerWidth: number
  containerWidth?: number
  plateElement: HTMLDivElement | null
  onSelectItem: (id: string) => void
  onSelectConcept: (concept: ConceptNode) => void
}

function formatDateShort(ts: number): string {
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function NeuralTree({
  activeModule,
  items,
  concepts,
  selectedItemId,
  drawerWidth,
  containerWidth,
  plateElement,
  onSelectItem,
  onSelectConcept,
}: Props) {
  const listWrapRef = useRef<HTMLDivElement | null>(null)
  const dotRefs = useRef<Map<string, HTMLSpanElement>>(new Map())
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [curves, setCurves] = useState<CurveRow[]>([])

  const isConcepts = activeModule.id === 'concepts'

  const rows = useMemo(() => {
    if (isConcepts) {
      return concepts.map(c => ({
        id: c.id,
        title: `#${c.label}`,
        meta: `${c.count} 次提及 · 关联 ${c.items.length} 条内容`,
        concept: c,
        item: null as ContentItem | null,
      }))
    }
    return items.map(item => ({
      id: item.id,
      title: item.title,
      meta: `${item.subtitle} · ${item.concepts.length} 概念 · ${formatDateShort(item.updatedAt)}`,
      concept: null as ConceptNode | null,
      item,
    }))
  }, [isConcepts, concepts, items])

  const measure = useCallback(() => {
    const activePlate = plateElement ?? (document.querySelector('.plate[data-focus="true"]') as HTMLElement | null)
    const container = listWrapRef.current?.closest('.ns-studio-root') ?? activePlate?.closest('.ns-studio-root') ?? null
    const containerRect = container?.getBoundingClientRect()
    const ox = containerRect?.left ?? 0
    const oy = containerRect?.top ?? 0
    const cw = containerRect?.width || window.innerWidth
    const ch = containerRect?.height || window.innerHeight

    const plateRect = activePlate?.getBoundingClientRect()
    const startX = plateRect ? plateRect.right - ox : Math.max(335, cw * 0.145 + 148)
    const startY = plateRect ? plateRect.top - oy + plateRect.height / 2 : ch * 0.45

    const next: CurveRow[] = []
    rows.forEach((row, index) => {
      const dot = dotRefs.current.get(row.id)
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
      const active = selectedItemId === row.id || hoveredId === row.id
      next.push({ id: row.id, path, active, delayMs: Math.min(index * 50, 550) })
    })
    setCurves(next)
  }, [plateElement, rows, selectedItemId, hoveredId])

  useLayoutEffect(() => {
    measure()
  }, [measure, drawerWidth])

  // Continuously re-measure during the 1100ms 3D left-dock morph & drawer slide
  useEffect(() => {
    let raf = 0
    const started = performance.now()
    const pump = (now: number) => {
      measure()
      if (now - started < 1100) {
        raf = requestAnimationFrame(pump)
      }
    }
    raf = requestAnimationFrame(pump)
    return () => cancelAnimationFrame(raf)
  }, [activeModule.id, drawerWidth, plateElement, measure])

  useEffect(() => {
    const onResize = () => measure()
    window.addEventListener('resize', onResize)
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (observer && listWrapRef.current) observer.observe(listWrapRef.current)
    if (observer && plateElement) observer.observe(plateElement)
    return () => {
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [measure, plateElement])

  const effectiveW = containerWidth && containerWidth > 0 ? containerWidth : window.innerWidth
  const leftEdge = Math.max(350, Math.min(410, Math.round(effectiveW * 0.275)))
  const rightEdge = drawerWidth > 0 ? drawerWidth + 16 : 36

  return (
    <>
      <svg className="tree-svg" aria-hidden="true">
        <defs>
          <filter id="axonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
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
                stroke: activeModule.accent,
                filter: 'url(#axonGlow)',
                animationDelay: '0ms',
              }}
            />
            <circle r="3.2" fill="#ffffff" filter="url(#axonGlow)">
              <animateMotion dur="1.35s" repeatCount="indefinite" path={curve.path} />
            </circle>
          </g>
        ))}
      </svg>

      <div
        ref={listWrapRef}
        className="tree-list-wrap"
        style={{
          left: leftEdge,
          right: rightEdge,
          '--row-accent': activeModule.accent,
        } as React.CSSProperties}
        onScroll={measure}
      >
        <div className="tree-header">
          <div className="tree-header-title">
            <b style={{ color: activeModule.accent }}>{activeModule.cn}</b>
            <span>{activeModule.en} · {rows.length} 项</span>
          </div>
          <span style={{ fontSize: 10.5, color: 'var(--faint)' }}>点击任意节点展开右侧详情</span>
        </div>

        <div className="tree-items">
          {rows.map((row, idx) => {
            const isSelected = selectedItemId === row.id
            return (
              <button
                key={row.id}
                className="tree-row"
                data-active={isSelected}
                style={{ animationDelay: `${Math.min(idx * 50, 550)}ms` }}
                onMouseEnter={() => setHoveredId(row.id)}
                onMouseLeave={() => setHoveredId(prev => (prev === row.id ? null : prev))}
                onClick={() => {
                  if (row.concept) onSelectConcept(row.concept)
                  else onSelectItem(row.id)
                }}
              >
                <span
                  className="tree-dot"
                  ref={(el) => {
                    if (el) dotRefs.current.set(row.id, el)
                    else dotRefs.current.delete(row.id)
                  }}
                />
                <div className="tree-text">
                  <div className="tree-title">{row.title}</div>
                  <div className="tree-meta">{row.meta}</div>
                </div>
              </button>
            )
          })}

          {rows.length === 0 && (
            <div style={{ padding: '28px 14px', color: 'var(--faint)', fontSize: 12 }}>
              当前模块暂无条目；你可以点击右上角「+ 新建内容」创建一条。
            </div>
          )}
        </div>
      </div>
    </>
  )
}
