/** Interactive 2D force-directed knowledge graph over real items, concepts, and edges. */

import { useEffect, useRef } from 'react'
import type { ConceptNode, ContentItem, GraphEdge, ModuleSummary } from '../api'

interface Props {
  items: ContentItem[]
  concepts: ConceptNode[]
  edges: GraphEdge[]
  modules: ModuleSummary[]
  selectedItemId: string | null
  drawerRightOffset: number
  onSelectItem: (id: string) => void
}

interface SimNode {
  id: string
  label: string
  kind: 'item' | 'concept'
  color: string
  radius: number
  x: number
  y: number
  vx: number
  vy: number
}

export function ForceGraphView({
  items,
  concepts,
  edges,
  modules,
  selectedItemId,
  drawerRightOffset,
  onSelectItem,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const selectedRef = useRef(selectedItemId)
  selectedRef.current = selectedItemId
  const onSelectRef = useRef(onSelectItem)
  onSelectRef.current = onSelectItem

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const accentByModule = new Map(modules.map(m => [m.id, m.accent]))
    const simNodes: SimNode[] = []
    const byId = new Map<string, SimNode>()

    const total = items.length + concepts.length
    items.forEach((item, i) => {
      const angle = (i / Math.max(1, total)) * Math.PI * 2
      const r = 130 + (i % 5) * 38
      const node: SimNode = {
        id: item.id,
        label: item.title,
        kind: 'item',
        color: accentByModule.get(item.module) ?? '#e9d9c3',
        radius: 6.5,
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        vx: 0,
        vy: 0,
      }
      simNodes.push(node)
      byId.set(node.id, node)
    })

    concepts.forEach((concept, i) => {
      const angle = ((items.length + i) / Math.max(1, total)) * Math.PI * 2
      const r = 80 + (i % 4) * 34
      const node: SimNode = {
        id: concept.id,
        label: `#${concept.label}`,
        kind: 'concept',
        color: '#c9b8ff',
        radius: Math.min(9.5, 4 + concept.count * 0.45),
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        vx: 0,
        vy: 0,
      }
      simNodes.push(node)
      byId.set(node.id, node)
    })

    const simEdges = edges
      .map(e => ({ a: byId.get(e.from), b: byId.get(e.to), kind: e.kind, weight: e.weight }))
      .filter((e): e is { a: SimNode; b: SimNode; kind: GraphEdge['kind']; weight: number } => Boolean(e.a && e.b))

    let panX = 0
    let panY = 0
    let zoom = 1
    let hovered: SimNode | null = null
    let dragged: SimNode | null = null
    let panning = false
    let downX = 0
    let downY = 0
    let moved = false

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
    }
    resize()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    ro?.observe(canvas)

    const toWorld = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      const cx = rect.width / 2
      const cy = rect.height / 2
      return {
        wx: (clientX - rect.left - cx - panX) / zoom,
        wy: (clientY - rect.top - cy - panY) / zoom,
      }
    }

    const pickNode = (wx: number, wy: number): SimNode | null => {
      let best: SimNode | null = null
      let bestDist = 18 / zoom
      for (const n of simNodes) {
        const d = Math.hypot(n.x - wx, n.y - wy)
        if (d < n.radius + bestDist * 0.6) {
          best = n
          bestDist = d
        }
      }
      return best
    }

    const onDown = (e: PointerEvent) => {
      downX = e.clientX
      downY = e.clientY
      moved = false
      const { wx, wy } = toWorld(e.clientX, e.clientY)
      const hit = pickNode(wx, wy)
      if (hit) dragged = hit
      else panning = true
      canvas.setPointerCapture(e.pointerId)
    }

    const onMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) moved = true
      const { wx, wy } = toWorld(e.clientX, e.clientY)
      if (dragged) {
        dragged.x = wx
        dragged.y = wy
        dragged.vx = 0
        dragged.vy = 0
      } else if (panning) {
        panX += e.movementX
        panY += e.movementY
      } else {
        hovered = pickNode(wx, wy)
        canvas.style.cursor = hovered ? 'pointer' : 'grab'
      }
    }

    const onUp = (e: PointerEvent) => {
      if (!moved && dragged && dragged.kind === 'item') {
        onSelectRef.current(dragged.id)
      } else if (!moved && dragged && dragged.kind === 'concept') {
        const linked = simEdges.find(ed => ed.a === dragged || ed.b === dragged)
        const target = linked ? (linked.a === dragged ? linked.b : linked.a) : null
        if (target && target.kind === 'item') onSelectRef.current(target.id)
      }
      dragged = null
      panning = false
      try { canvas.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.1 : 0.91
      zoom = Math.min(2.6, Math.max(0.35, zoom * factor))
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('wheel', onWheel, { passive: false })

    let raf = 0
    const step = () => {
      raf = requestAnimationFrame(step)

      // Force simulation
      const nLen = simNodes.length
      for (let i = 0; i < nLen; i++) {
        const a = simNodes[i]!
        // Gentle center gravity
        a.vx += -a.x * 0.0028
        a.vy += -a.y * 0.0028
        for (let j = i + 1; j < nLen; j++) {
          const b = simNodes[j]!
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d2 = Math.max(64, dx * dx + dy * dy)
          const force = 540 / d2
          const d = Math.sqrt(d2)
          const fx = (dx / d) * force
          const fy = (dy / d) * force
          a.vx -= fx
          a.vy -= fy
          b.vx += fx
          b.vy += fy
        }
      }

      for (const e of simEdges) {
        const dx = e.b.x - e.a.x
        const dy = e.b.y - e.a.y
        const d = Math.max(1, Math.hypot(dx, dy))
        const targetLen = e.kind === 'item-item' ? 115 : 88
        const k = (d - targetLen) * 0.014
        const fx = (dx / d) * k
        const fy = (dy / d) * k
        e.a.vx += fx
        e.a.vy += fy
        e.b.vx -= fx
        e.b.vy -= fy
      }

      for (const n of simNodes) {
        if (n === dragged) continue
        n.vx *= 0.85
        n.vy *= 0.85
        n.x += n.vx
        n.y += n.vy
      }

      // Draw
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.width / dpr
      const h = canvas.height / dpr
      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, w, h)
      ctx.translate(w / 2 + panX, h / 2 + panY)
      ctx.scale(zoom, zoom)

      const focusId = hovered?.id ?? selectedRef.current
      const neighborSet = new Set<string>()
      if (focusId) {
        neighborSet.add(focusId)
        for (const e of simEdges) {
          if (e.a.id === focusId) neighborSet.add(e.b.id)
          if (e.b.id === focusId) neighborSet.add(e.a.id)
        }
      }

      for (const e of simEdges) {
        const lit = focusId ? (e.a.id === focusId || e.b.id === focusId) : false
        ctx.beginPath()
        ctx.moveTo(e.a.x, e.a.y)
        ctx.lineTo(e.b.x, e.b.y)
        ctx.strokeStyle = lit
          ? 'rgba(255, 208, 138, 0.7)'
          : e.kind === 'item-item'
            ? 'rgba(126, 232, 250, 0.20)'
            : 'rgba(200, 210, 235, 0.11)'
        ctx.lineWidth = lit ? 1.6 : 0.85
        ctx.stroke()
      }

      for (const n of simNodes) {
        const dimmed = focusId !== null && !neighborSet.has(n.id)
        const active = n.id === selectedRef.current || n === hovered
        ctx.globalAlpha = dimmed ? 0.22 : 1
        ctx.beginPath()
        ctx.arc(n.x, n.y, active ? n.radius * 1.45 : n.radius, 0, Math.PI * 2)
        ctx.fillStyle = n.kind === 'concept' ? 'rgba(201, 184, 255, 0.26)' : n.color
        ctx.fill()
        if (n.kind === 'concept' || active) {
          ctx.lineWidth = active ? 2 : 1.1
          ctx.strokeStyle = active ? '#ffffff' : n.color
          ctx.stroke()
        }

        if (active || (n.kind === 'concept' && !dimmed) || zoom > 1.25) {
          ctx.font = n.kind === 'concept' ? '10.5px sans-serif' : '11px sans-serif'
          ctx.fillStyle = '#eef1f7'
          const short = n.label.length > 22 ? `${n.label.slice(0, 22)}…` : n.label
          ctx.fillText(short, n.x + n.radius + 5, n.y + 3.5)
        }
      }
      ctx.restore()
    }
    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('wheel', onWheel)
    }
  }, [items, concepts, edges, modules])

  return (
    <section className="view-canvas-overlay" style={{ right: drawerRightOffset }}>
      <div style={{ position: 'absolute', top: 12, left: 16, fontSize: 11, color: 'var(--muted)', pointerEvents: 'none' }}>
        力导向全景图 · 滚轮缩放 · 拖拽节点或空白画布 · 点击节点查看详情
      </div>
      <canvas ref={canvasRef} className="force-canvas" />
    </section>
  )
}
