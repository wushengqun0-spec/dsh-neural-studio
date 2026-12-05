import type { BalancePayload, ModuleSummary } from '../api'
import { NeuralMark } from './NeuralMark'

const VIEWS = [
  { id: 'workspace', cn: '工作台', en: 'WORKSPACE' },
  { id: 'works', cn: '作品库', en: 'WORKS' },
  { id: 'drafts', cn: '创作台', en: 'DRAFTS' },
  { id: 'ideas', cn: '选题池', en: 'IDEAS' },
]

interface Props {
  isExpanded: boolean
  activeModule: ModuleSummary | null
  lens: 'overview' | 'list' | 'graph'
  dataMode: 'real' | 'mock'
  legendOpen: boolean
  balance: BalancePayload | null
  balanceLoading: boolean
  onRefreshBalance: () => void
  onBackToOverview: () => void
  onSelectViewTab: (tabId: string) => void
  onChangeLens: (lens: 'overview' | 'list' | 'graph') => void
  onChangeMode: (mode: 'real' | 'mock') => void
  onToggleLegend: () => void
  onOpenCreate: () => void
}

const CURRENCY_SYMBOL: Record<string, string> = {
  CNY: '¥',
  USD: '$',
  EUR: '€',
}

function formatBalance(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  return value >= 100 ? value.toFixed(1) : value.toFixed(2)
}

export function TopBar({
  isExpanded,
  activeModule,
  lens,
  dataMode,
  legendOpen,
  balance,
  balanceLoading,
  onRefreshBalance,
  onBackToOverview,
  onSelectViewTab,
  onChangeLens,
  onChangeMode,
  onToggleLegend,
  onOpenCreate,
}: Props) {
  const activeTabId = isExpanded && activeModule ? activeModule.id : 'workspace'
  const balanceReady = Boolean(balance?.ok)
  const balanceTotal = balanceReady ? balance?.total ?? null : null
  const lowBalance = balanceReady && balanceTotal !== null && balanceTotal < 2
  const balanceSymbol = CURRENCY_SYMBOL[String(balance?.currency || 'CNY')] ?? ''
  const updatedLabel = balance?.updatedAt
    ? new Date(balance.updatedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    : ''
  const balanceTitle = balanceReady
    ? [
        `DeepSeek 余额 ${balanceSymbol}${formatBalance(balanceTotal)}`,
        `赠送 ${balanceSymbol}${formatBalance(balance?.granted)} · 充值 ${balanceSymbol}${formatBalance(balance?.toppedUp)}`,
        `更新于 ${updatedLabel} · 点击刷新`,
      ].join('\n')
    : balance?.error
      ? `${balance.error}${balance.hint ? `\n${balance.hint}` : ''}`
      : '正在读取 DeepSeek 余额'

  return (
    <header className="topbar">
      {isExpanded && activeModule ? (
        <div className="crumb-bar">
          <button className="back-btn" onClick={onBackToOverview}>
            <span>←</span>
            <span>返回总览</span>
          </button>
          <div className="crumb-trail">
            <span>工作台</span>
            <span>/</span>
            <b style={{ color: activeModule.accent }}>{activeModule.cn}</b>
            <span style={{ opacity: 0.45 }}>{activeModule.en}</span>
          </div>
        </div>
      ) : (
        <div className="brand">
          <span className="brand-mark">
            <NeuralMark size={22} />
          </span>
          <div>
            <div className="brand-cn">神经 · 创作台</div>
            <div className="brand-en">XUAN NEURAL STUDIO</div>
          </div>
        </div>
      )}

      <nav className="views">
        {VIEWS.map(entry => (
          <button
            key={entry.id}
            className="view-tab"
            data-active={lens === 'overview' && activeTabId === entry.id}
            onClick={() => onSelectViewTab(entry.id)}
          >
            {entry.cn}
            <em>{entry.en}</em>
          </button>
        ))}
      </nav>

      <div className="top-right">
        <div className="seg" title="视图透镜">
          {([['overview', '总览'], ['list', '列表'], ['graph', '关系图']] as const).map(([id, label]) => (
            <button key={id} data-active={lens === id} onClick={() => onChangeLens(id)}>
              {label}
            </button>
          ))}
        </div>

        <div className="seg" title="数据源切换">
          <button data-active={dataMode === 'real'} onClick={() => onChangeMode('real')}>真实</button>
          <button data-active={dataMode === 'mock'} onClick={() => onChangeMode('mock')}>演示</button>
        </div>

        <button className="balance-chip" data-state={balanceReady ? (lowBalance ? 'low' : 'ok') : balance?.error ? 'error' : 'loading'} data-loading={balanceLoading} title={balanceTitle} onClick={onRefreshBalance}>
          <span className="balance-dot" />
          <span className="balance-label">余额</span>
          <b className="balance-value">
            {balanceReady ? `${balanceSymbol}${formatBalance(balanceTotal)}` : balance?.error ? '未连接' : '···'}
          </b>
        </button>

        <button className="ghost" data-active={legendOpen} onClick={onToggleLegend}>
          图例
        </button>
        <button className="primary" onClick={onOpenCreate}>
          + 新建内容
        </button>
      </div>
    </header>
  )
}
