import { isDshEmbedded } from '../api'
import type { AskResult } from '../api'

const MODULE_COLORS: Record<string, string> = {
  concepts: '#c9b8ff',
  works: '#e9d9c3',
  methods: '#a8e6c9',
  ideas: '#ffd08a',
  drafts: '#9fd0ff',
}

interface Props {
  result: AskResult
  dshNotice?: string | null
  onSendToDsh?: () => void
  onPickItem: (id: string, moduleId: string) => void
  onPickConcept: (label: string) => void
  onClose: () => void
}

export function AnalysisOverlay({ result, dshNotice, onSendToDsh, onPickItem, onPickConcept, onClose }: Props) {
  const embedded = isDshEmbedded()

  return (
    <div className="analysis-overlay">
      <div className="analysis-head">
        <div className="analysis-head-title">
          <i>✦</i>
          <span>图谱分析 · {result.heading}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {onSendToDsh && (
            <button
              onClick={onSendToDsh}
              style={{
                background: 'rgba(255, 208, 138, 0.14)',
                border: '1px solid rgba(255, 208, 138, 0.36)',
                borderRadius: 7,
                padding: '2px 9px',
                height: 22,
                color: '#ffd08a',
                fontSize: 10.5,
                cursor: 'pointer',
              }}
            >
              {embedded ? '发送到 DeepSeek' : '复制上下文提示词'}
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border)',
              borderRadius: 7,
              width: 22,
              height: 22,
              color: 'var(--muted)',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
      </div>

      <div className="analysis-sub">{result.subheading}</div>
      <div className="analysis-summary">{result.summary}</div>

      {dshNotice && (
        <div
          style={{
            marginBottom: 10,
            padding: '6px 10px',
            borderRadius: 8,
            background: 'rgba(168, 230, 201, 0.10)',
            border: '1px solid rgba(168, 230, 201, 0.30)',
            color: '#b8f0d4',
            fontSize: 11,
          }}
        >
          {dshNotice}
        </div>
      )}

      {result.items.length > 0 && (
        <div className="analysis-grid">
          {result.items.map(item => {
            const accent = MODULE_COLORS[item.module] ?? '#e9d9c3'
            return (
              <button
                key={item.id}
                className="analysis-card"
                onClick={() => onPickItem(item.id, item.module)}
                title={item.subtitle}
              >
                <span className="legend-dot" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
                <span className="analysis-card-title">{item.title}</span>
                <span className="analysis-card-deg num">{item.degree}</span>
              </button>
            )
          })}
        </div>
      )}

      {result.concepts.length > 0 && (
        <div>
          <div className="analysis-concepts-label">最常被提及的概念 · TOP CONCEPTS</div>
          <div className="analysis-concepts">
            {result.concepts.map(c => (
              <button key={c.id} className="tag" onClick={() => onPickConcept(c.label)}>
                #{c.label} <span className="num" style={{ opacity: 0.65, marginLeft: 3 }}>({c.count})</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
