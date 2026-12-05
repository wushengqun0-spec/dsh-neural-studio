import type { ModuleSummary } from '../api'

interface Props {
  modules: ModuleSummary[]
  mutualCount: number
  showNebula: boolean
  showLabels: boolean
  onToggleNebula: () => void
  onToggleLabels: () => void
  onReplayIntro: () => void
  onSelectModule: (id: string) => void
  onClose: () => void
}

export function LegendPanel({
  modules,
  mutualCount,
  showNebula,
  showLabels,
  onToggleNebula,
  onToggleLabels,
  onReplayIntro,
  onSelectModule,
  onClose,
}: Props) {
  return (
    <aside className="legend-panel">
      <div className="legend-head">
        <span>显示与图例 · LEGEND</span>
        <button
          style={{ background: 'none', border: 'none', color: 'var(--faint)', cursor: 'pointer', fontSize: 12 }}
          onClick={onClose}
          title="收起图例"
        >
          ✕
        </button>
      </div>

      <div className="legend-toggles">
        <button className="legend-pill" data-on={showNebula} onClick={onToggleNebula}>
          星云网络
        </button>
        <button className="legend-pill" data-on={showLabels} onClick={onToggleLabels}>
          模块标签
        </button>
        <button className="legend-pill" data-on={false} onClick={onReplayIntro}>
          ⟳ 重播开场
        </button>
      </div>

      <div className="legend-list">
        {modules.map(m => (
          <button key={m.id} className="legend-row" onClick={() => onSelectModule(m.id)}>
            <span className="legend-dot" style={{ background: m.accent, boxShadow: `0 0 8px ${m.accent}` }} />
            <span>{m.cn}</span>
            <span style={{ fontSize: 9.5, color: 'var(--faint)' }}>{m.en}</span>
            <span className="legend-val num">{m.count}</span>
          </button>
        ))}
        <div className="legend-row" style={{ cursor: 'default', opacity: 0.85 }}>
          <span className="legend-dot" style={{ background: '#7ee8fa', boxShadow: '0 0 8px #7ee8fa' }} />
          <span>双向共振</span>
          <span style={{ fontSize: 9.5, color: 'var(--faint)' }}>MUTUAL</span>
          <span className="legend-val num">{mutualCount}</span>
        </div>
      </div>
    </aside>
  )
}
