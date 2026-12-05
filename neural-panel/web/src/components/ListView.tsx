import { useMemo, useState } from 'react'
import type { ContentItem, GraphEdge, ModuleSummary } from '../api'

interface Props {
  items: ContentItem[]
  edges: GraphEdge[]
  modules: ModuleSummary[]
  selectedItemId: string | null
  drawerRightOffset: number
  onSelectItem: (id: string) => void
}

function formatDate(ts: number): string {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function ListView({ items, edges, modules, selectedItemId, drawerRightOffset, onSelectItem }: Props) {
  const [moduleFilter, setModuleFilter] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<'updated' | 'degree' | 'chars'>('updated')

  const degreeMap = useMemo(() => {
    const map = new Map<string, number>()
    for (const e of edges) {
      map.set(e.from, (map.get(e.from) ?? 0) + e.weight)
      map.set(e.to, (map.get(e.to) ?? 0) + e.weight)
    }
    return map
  }, [edges])

  const moduleMap = useMemo(() => new Map(modules.map(m => [m.id, m])), [modules])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const list = items.filter(item => {
      if (moduleFilter !== 'all' && item.module !== moduleFilter) return false
      if (!needle) return true
      return (
        item.title.toLowerCase().includes(needle)
        || item.subtitle.toLowerCase().includes(needle)
        || item.tags.some(t => t.toLowerCase().includes(needle))
        || item.concepts.some(c => c.toLowerCase().includes(needle))
      )
    })
    return [...list].sort((a, b) => {
      if (sortBy === 'degree') return (degreeMap.get(b.id) ?? 0) - (degreeMap.get(a.id) ?? 0)
      if (sortBy === 'chars') return (b.metrics.chars ?? 0) - (a.metrics.chars ?? 0)
      return b.updatedAt - a.updatedAt
    })
  }, [items, moduleFilter, query, sortBy, degreeMap])

  return (
    <section className="view-canvas-overlay" style={{ right: drawerRightOffset }}>
      <div className="list-toolbar">
        <div className="seg">
          <button data-active={moduleFilter === 'all'} onClick={() => setModuleFilter('all')}>
            全部 ({items.length})
          </button>
          {modules.filter(m => m.id !== 'concepts').map(m => (
            <button key={m.id} data-active={moduleFilter === m.id} onClick={() => setModuleFilter(m.id)}>
              {m.cn} ({m.count})
            </button>
          ))}
        </div>

        <input
          className="list-search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索标题、标签、概念…"
        />

        <div className="seg">
          {([['updated', '最新'], ['degree', '共振'], ['chars', '字数']] as const).map(([k, label]) => (
            <button key={k} data-active={sortBy === k} onClick={() => setSortBy(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="list-table">
        {filtered.map(item => {
          const mod = moduleMap.get(item.module)
          const deg = degreeMap.get(item.id) ?? 0
          return (
            <div
              key={item.id}
              className="list-row"
              data-active={selectedItemId === item.id}
              onClick={() => onSelectItem(item.id)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: mod?.accent ?? '#fff' }}>
                <span className="legend-dot" style={{ background: mod?.accent ?? '#fff' }} />
                <span>{mod?.cn ?? item.module}</span>
              </span>
              <span style={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.title}
              </span>
              <span style={{ color: 'var(--faint)', fontSize: 10.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.concepts.slice(0, 3).map(c => `#${c}`).join(' ')}
              </span>
              <span className="num" style={{ textAlign: 'right', color: 'var(--muted)' }}>
                关联 {deg}
              </span>
              <span className="num" style={{ textAlign: 'right', color: 'var(--faint)' }}>
                {formatDate(item.updatedAt)}
              </span>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div style={{ padding: 36, textAlign: 'center', color: 'var(--faint)' }}>
            没有匹配的知识节点
          </div>
        )}
      </div>
    </section>
  )
}
