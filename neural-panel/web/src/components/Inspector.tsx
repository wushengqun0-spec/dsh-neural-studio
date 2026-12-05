/** Right-hand inspector drawer with Hero KPI, Review, Body Preview, Related items, and contextual Q&A. */

import { useEffect, useState } from 'react'
import { api, isDshEmbedded, sendPromptToDsh } from '../api'
import type { AskResult, ItemDetail, ModuleSummary } from '../api'

const MODULE_COLORS: Record<string, string> = {
  concepts: '#c9b8ff',
  works: '#e9d9c3',
  methods: '#a8e6c9',
  ideas: '#ffd08a',
  drafts: '#9fd0ff',
}

function fmt(n: number | undefined, unit = ''): string {
  if (n === undefined || n === null || Number.isNaN(n)) return '—'
  if (unit === 'ms') {
    if (n < 1000) return `${Math.round(n)} ms`
    if (n < 60_000) return `${(n / 1000).toFixed(1)} s`
    return `${Math.round(n / 60_000)} min`
  }
  if (n >= 100_000) return `${(n / 1000).toFixed(0)}k`
  if (n >= 10_000) return `${(n / 1000).toFixed(1)}k`
  return String(Math.round(n))
}

function dateLabel(ts: number): string {
  const d = new Date(ts)
  const pad = (v: number) => String(v).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

interface Props {
  detail: ItemDetail
  modules: ModuleSummary[]
  onPickRelated: (id: string) => void
  onPickConcept: (label: string) => void
  onClose: () => void
}

export function Inspector({ detail, modules, onPickRelated, onPickConcept, onClose }: Props) {
  const [showBody, setShowBody] = useState(false)
  const [question, setQuestion] = useState('')
  const [asking, setAsking] = useState(false)
  const [answer, setAnswer] = useState<AskResult | null>(null)
  const [dshBridgeMsg, setDshBridgeMsg] = useState<string | null>(null)

  useEffect(() => {
    setAnswer(null)
    setQuestion('')
    setShowBody(false)
    setDshBridgeMsg(null)
  }, [detail.id])

  const accent = MODULE_COLORS[detail.module] ?? '#ffd08a'
  const moduleMeta = modules.find(entry => entry.id === detail.module)
  const isSession = detail.kind === 'session'
  const m = detail.metrics

  const contextRatio = m.contextTokens && m.contextWindow ? Math.min(1, m.contextTokens / m.contextWindow) : 0
  const heroValue = isSession ? fmt(m.turns) : fmt(m.chars)
  const heroUnit = isSession ? '轮' : '字'
  const heroCapLeft = isSession ? '轮次 Turns' : '字数 Characters'
  const heroCapRight = isSession
    ? `${fmt(m.steps)} 步 · ${fmt(m.toolCalls)} 次工具`
    : `${fmt(m.headings)} 标题 · ${fmt(m.links)} 链接`
  const heroRatio = isSession ? contextRatio : Math.min(1, (m.chars ?? 0) / 4000)

  const tiles = isSession
    ? [
        { label: '步骤 Steps', value: fmt(m.steps) },
        { label: '工具耗时 Tool', value: fmt(m.toolMs, 'ms') },
        { label: '输出 Token', value: fmt(m.outputTokens) },
        { label: '缓存读取 Cache', value: fmt(m.cacheReadTokens) },
      ]
    : [
        { label: '行数 Lines', value: fmt(m.lines) },
        { label: '标题 Headings', value: fmt(m.headings) },
        { label: '出链 Links', value: fmt(m.links) },
        { label: '入链 Backlinks', value: fmt(m.backlinks) },
      ]

  const rows = isSession
    ? [
        ['输入 Token', fmt(m.inputTokens)],
        ['输出 Token', fmt(m.outputTokens)],
        ['缓存读取', fmt(m.cacheReadTokens)],
        ['解码 Token', fmt(m.decodeTokens)],
        ['模型耗时', fmt(m.llmMs, 'ms')],
        ['工具耗时', fmt(m.toolMs, 'ms')],
      ]
    : [
        ['字符数', fmt(m.chars)],
        ['词数', fmt(m.words)],
        ['行数', fmt(m.lines)],
        ['标题数', fmt(m.headings)],
        ['出链', fmt(m.links)],
        ['入链', fmt(m.backlinks)],
      ]

  const toolShare = m.llmMs && m.toolMs ? Math.round((m.toolMs / (m.llmMs + m.toolMs)) * 100) : 0
  const contextPct = Math.round(contextRatio * 100)

  const buildItemPrompt = (qText?: string) => {
    const concepts = detail.conceptNodes.map(c => `#${c.label}`).slice(0, 10).join(' ') || detail.concepts.join('、') || '暂无'
    const related = detail.related.slice(0, 4).map(r => r.title).join(' / ') || '暂无'
    const snippet = (detail.body || detail.excerpt || '').slice(0, 500)
    return [
      `[神经创作台 · 节点上下文]`,
      `标题: ${detail.title}`,
      `归属: ${moduleMeta?.cn ?? detail.module} (${isSession ? '会话' : '笔记'}) · 关联度 ${detail.degree}`,
      `核心概念: ${concepts}`,
      `相关节点: ${related}`,
      snippet ? `内容摘要:\n${snippet}` : '',
      qText ? `\n我的提问: ${qText}` : '\n请基于以上节点上下文与我一起复盘、提炼要点或继续创作。',
    ].filter(Boolean).join('\n')
  }

  const pushToDsh = async (qText?: string) => {
    const res = await sendPromptToDsh(buildItemPrompt(qText), detail.title)
    setDshBridgeMsg(res.message)
  }

  const submitQuestion = async () => {
    const q = question.trim()
    if (!q || asking) return
    setAsking(true)
    try {
      const res = await api.ask(q, detail.id)
      setAnswer(res)
      if (isDshEmbedded()) {
        await pushToDsh(q)
      }
    } finally {
      setAsking(false)
    }
  }

  return (
    <aside className="inspector">
      <header className="insp-head">
        <div className="insp-crumb">
          <span style={{ color: accent }}>{moduleMeta?.cn ?? detail.module}</span>
          <span>/</span>
          <b>{moduleMeta?.en ?? detail.module.toUpperCase()}</b>
          <button
            onClick={() => { void pushToDsh() }}
            title={isDshEmbedded() ? '带节点上下文填入 DeepSeek 对话输入框' : '复制节点上下文提示词'}
            style={{
              marginLeft: 'auto',
              marginRight: 6,
              height: 22,
              padding: '0 8px',
              borderRadius: 6,
              border: '1px solid rgba(255, 208, 138, 0.34)',
              background: 'rgba(255, 208, 138, 0.12)',
              color: '#ffd08a',
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            {isDshEmbedded() ? '填入 DeepSeek 对话' : '复制节点上下文'}
          </button>
          <button className="insp-close" onClick={onClose} title="关闭详情">✕</button>
        </div>
        <div className="insp-title">{detail.title}</div>
        <div className="insp-meta">
          <span className="num">{dateLabel(detail.updatedAt)}</span>
          {detail.workspace && <span>· {detail.workspace}</span>}
          <span>· {isSession ? '会话 Session' : '笔记 Note'}</span>
          <span>· 关联 {detail.degree}</span>
        </div>
      </header>

      <div className="insp-body">
        <div className="hero-metric">
          <div className="big" style={{ color: accent }}>
            {heroValue}
            <small>{heroUnit}</small>
          </div>
          <div className="lane">
            <i style={{ width: `${Math.max(8, heroRatio * 100)}%`, background: accent, boxShadow: `0 0 12px ${accent}` }} />
          </div>
          <div className="cap">
            <span>{heroCapLeft}</span>
            <span>{isSession ? `上下文 ${contextPct}%` : heroCapRight}</span>
          </div>
        </div>

        <div className="card">
          <div className="grid2">
            {tiles.map(tile => (
              <div className="tile" key={tile.label}>
                <b className="num">{tile.value}</b>
                <span>{tile.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><b>全部指标</b><em>ALL METRICS</em><span className="spacer" /></div>
          <div className="rows">
            {rows.map(([label, value]) => (
              <div className="row" key={label}><span>{label}</span><b>{value}</b></div>
            ))}
          </div>
        </div>

        <div className="card retro">
          <div className="card-head">
            <b>复盘与分析</b><em>REVIEW</em>
            <span className="spacer" />
            {(detail.body || detail.excerpt) && (
              <button
                onClick={() => setShowBody(v => !v)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  padding: '2px 7px',
                  color: 'var(--muted)',
                  fontSize: 10,
                  cursor: 'pointer',
                }}
              >
                {showBody ? '收起正文' : '展开全文'}
              </button>
            )}
          </div>
          <p>
            <span className="k">亮点</span> — {isSession
              ? `这条会话沉淀了 ${fmt(m.turns)} 轮、${fmt(m.chars)} 字的可复用过程，涉及 ${detail.concepts.length} 个概念。`
              : `这条笔记 ${fmt(m.chars)} 字、${fmt(m.headings)} 个小标题，结构完整，可以直接被引用。`}
          </p>
          <p>
            <span className="k">可改进</span> — {isSession
              ? `工具耗时占总时长 ${toolShare}%，上下文已用 ${contextPct}%；下一步可以把重复的读取动作合并成一次。`
              : `出链 ${fmt(m.links)}、入链 ${fmt(m.backlinks)}，关联度 ${detail.degree}；补充 [[双链]] 可建立更强共振。`}
          </p>
          {showBody && (
            <div className="body-preview">{detail.body || detail.excerpt}</div>
          )}
        </div>

        <div className="card">
          <div className="card-head"><b>关联概念</b><em>CONCEPTS</em><span className="spacer" /></div>
          <div className="tagrow">
            {detail.conceptNodes.slice(0, 12).map(concept => (
              <button className="tag" key={concept.id} onClick={() => onPickConcept(concept.label)}>
                #{concept.label}
              </button>
            ))}
            {detail.conceptNodes.length === 0 && <span style={{ color: 'var(--faint)', fontSize: 11 }}>暂无概念</span>}
          </div>
        </div>

        <div className="card">
          <div className="card-head"><b>相关内容</b><em>RELATED</em><span className="spacer" /></div>
          <div className="related">
            {detail.related.map(entry => (
              <button key={entry.id} onClick={() => onPickRelated(entry.id)}>
                <span className="dot" style={{ background: MODULE_COLORS[entry.module] ?? '#fff' }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{entry.title}</span>
                <em>{entry.shared.length}</em>
              </button>
            ))}
            {detail.related.length === 0 && <span style={{ color: 'var(--faint)', fontSize: 11 }}>还没有共振条目</span>}
          </div>
        </div>
      </div>

      {answer && (
        <div className="insp-answer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4, fontWeight: 600, color: '#ffd08a' }}>
            <span>✦ {answer.subheading}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                onClick={() => { void pushToDsh(question.trim() || undefined) }}
                style={{
                  background: 'rgba(255, 208, 138, 0.15)',
                  border: '1px solid rgba(255, 208, 138, 0.35)',
                  borderRadius: 5,
                  padding: '1px 6px',
                  color: '#ffd08a',
                  fontSize: 10,
                  cursor: 'pointer',
                }}
              >
                {isDshEmbedded() ? '发给 DeepSeek' : '复制'}
              </button>
              <button
                onClick={() => { setAnswer(null); setDshBridgeMsg(null) }}
                style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
          </div>
          <div>{answer.summary}</div>
          {dshBridgeMsg && (
            <div style={{ marginTop: 6, fontSize: 10, color: '#a8e6c9' }}>
              ✓ {dshBridgeMsg}
            </div>
          )}
        </div>
      )}

      {!answer && dshBridgeMsg && (
        <div className="insp-answer" style={{ borderColor: 'rgba(168,230,201,0.3)', background: 'rgba(168,230,201,0.08)', color: '#b8f0d4' }}>
          ✓ {dshBridgeMsg}
        </div>
      )}

      <div className="insp-foot">
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') void submitQuestion() }}
          placeholder="针对这条内容提问 · Ask about this item…"
        />
        <button title="发送提问" onClick={() => void submitQuestion()}>
          {asking ? '…' : '↵'}
        </button>
      </div>
    </aside>
  )
}
