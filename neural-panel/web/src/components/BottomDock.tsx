import { useState } from 'react'
import type { AskResult, Stats } from '../api'
import { AnalysisOverlay } from './AnalysisOverlay'

const CHIPS = ['我的图谱', '表现最好的内容', '最核心的内容', '下一步做什么', '未被连接的笔记']

interface Props {
  stats: Stats | undefined
  centerX: number
  widthPx: string
  activeChip: string | null
  analysisResult: AskResult | null
  dshNotice?: string | null
  asking: boolean
  onAsk: (query: string, chipLabel?: string | null) => void
  onSendToDsh?: () => void
  onPickItem: (id: string, moduleId: string) => void
  onCloseAnalysis: () => void
}

export function BottomDock({
  stats,
  centerX,
  widthPx,
  activeChip,
  analysisResult,
  dshNotice,
  asking,
  onAsk,
  onSendToDsh,
  onPickItem,
  onCloseAnalysis,
}: Props) {
  const [input, setInput] = useState('')

  const submit = () => {
    const q = input.trim()
    if (!q || asking) return
    onAsk(q, null)
  }

  return (
    <div className="dock-stack" style={{ left: centerX, width: widthPx }}>
      {analysisResult && (
        <AnalysisOverlay
          result={analysisResult}
          dshNotice={dshNotice}
          onSendToDsh={onSendToDsh}
          onPickItem={onPickItem}
          onPickConcept={(label) => {
            setInput(label)
            onAsk(label, null)
          }}
          onClose={onCloseAnalysis}
        />
      )}

      <div className="dock">
        <div className="dock-stats">
          <div className="dock-stat">
            <b className="num">{stats?.nodes ?? 0}</b>
            <span>内容节点 <i>NODES</i></span>
          </div>
          <div className="dock-stat">
            <b className="num">{stats?.links ?? 0}</b>
            <span>连接 <i>LINKS</i></span>
          </div>
          <div className="dock-stat">
            <b className="num">{stats?.mutual ?? 0}</b>
            <span>双向共振 <i>MUTUAL</i></span>
          </div>
          <div className="dock-stat">
            <b className="num">{stats?.unexplored ?? 0}</b>
            <span>未探索 <i>UNEXPLORED</i></span>
          </div>
        </div>

        <div className="dock-ask">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') submit() }}
            placeholder="询问你的知识图谱 · Ask your graph…"
          />
          <button className="dock-send" title="发送" onClick={submit}>
            {asking ? '…' : '→'}
          </button>
        </div>

        <div className="dock-chips">
          {CHIPS.map(chip => (
            <button
              key={chip}
              className="chip"
              data-active={activeChip === chip}
              onClick={() => onAsk(chip, chip)}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
