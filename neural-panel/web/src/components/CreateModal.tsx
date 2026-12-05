import { useState } from 'react'

interface Props {
  saving: boolean
  onSubmit: (payload: { title: string; module: string; tags: string[]; body: string }) => void
  onClose: () => void
}

export function CreateModal({ saving, onSubmit, onClose }: Props) {
  const [title, setTitle] = useState('')
  const [module, setModule] = useState('drafts')
  const [tagsText, setTagsText] = useState('')
  const [body, setBody] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const t = title.trim()
    if (!t || saving) return
    const tags = tagsText
      .split(/[,，\s]+/)
      .map(s => s.trim().replace(/^#/, ''))
      .filter(Boolean)
    onSubmit({ title: t, module, tags, body })
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal-card" onClick={e => e.stopPropagation()} onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <b style={{ fontSize: 14 }}>✦ 新建知识节点</b>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 14 }}
          >
            ✕
          </button>
        </div>

        <div className="modal-field">
          <label>标题 Title</label>
          <input
            autoFocus
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="例如：把神经面板改造成创作工作流中枢"
          />
        </div>

        <div className="modal-field">
          <label>归属模块 Module</label>
          <select value={module} onChange={e => setModule(e.target.value)}>
            <option value="drafts">创作台 DRAFTS</option>
            <option value="ideas">选题池 IDEAS</option>
            <option value="works">作品库 WORKS</option>
            <option value="methods">方法库 METHODS</option>
          </select>
        </div>

        <div className="modal-field">
          <label>概念标签 Tags（逗号或空格分隔）</label>
          <input
            value={tagsText}
            onChange={e => setTagsText(e.target.value)}
            placeholder="设计系统, 图谱, Agent"
          />
        </div>

        <div className="modal-field">
          <label>正文内容 Markdown</label>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="支持 Markdown、#标签 与 [[双链]]…"
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
          <button type="button" className="ghost" onClick={onClose}>取消</button>
          <button type="submit" className="primary" disabled={saving || !title.trim()}>
            {saving ? '写入中…' : '写入图谱'}
          </button>
        </div>
      </form>
    </div>
  )
}
