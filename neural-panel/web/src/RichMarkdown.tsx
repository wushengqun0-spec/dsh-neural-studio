import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const doFeedback = () => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(doFeedback).catch(() => {
        copyFallback(code)
        doFeedback()
      })
    } else {
      copyFallback(code)
      doFeedback()
    }
  }

  return (
    <div className="md-code-block">
      <div className="md-code-head">
        <span className="md-code-lang">{lang || 'text'}</span>
        <button type="button" className="md-code-copy" onClick={handleCopy}>
          {copied ? '已复制 ✓' : '复制'}
        </button>
      </div>
      <pre className="md-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function copyFallback(text: string): void {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  } catch { /* ignore */ }
}

const INLINE_TOKEN_SOURCE = '(`[^`\\n]+`|\\*\\*[^*\\n]+\\*\\*|~~[^~\\n]+~~|\\*[^*\\n]+\\*|\\[[^\\]\\n]+\\]\\([^)\\n]+\\))'

function renderInline(text: string, keyPrefix: string, depth = 0): ReactNode[] {
  if (!text || depth > 6) return [text]
  const nodes: ReactNode[] = []
  const re = new RegExp(INLINE_TOKEN_SOURCE, 'g')
  let lastIdx = 0
  let match: RegExpExecArray | null
  let tokenIndex = 0

  while ((match = re.exec(text)) !== null) {
    const nextLastIdx = re.lastIndex
    if (nextLastIdx <= match.index) break
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index))
    }
    const token = match[0]
    const k = `${keyPrefix}-${tokenIndex++}`

    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code key={k} className="md-inline-code">
          {token.slice(1, -1)}
        </code>,
      )
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={k}>{renderInline(token.slice(2, -2), k, depth + 1)}</strong>)
    } else if (token.startsWith('~~') && token.endsWith('~~')) {
      nodes.push(<del key={k}>{renderInline(token.slice(2, -2), k, depth + 1)}</del>)
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={k}>{renderInline(token.slice(1, -1), k, depth + 1)}</em>)
    } else if (token.startsWith('[')) {
      const m = /^\[([^\]\n]+)\]\(([^)\n]+)\)$/.exec(token)
      if (m) {
        const [, label, href] = m
        if (/^https?:\/\//i.test(href)) {
          nodes.push(
            <a key={k} className="md-link" href={href} target="_blank" rel="noreferrer">
              {label}
            </a>,
          )
        } else {
          nodes.push(
            <span key={k} className="md-link-pill" title={href}>
              {label}
            </span>,
          )
        }
      } else {
        nodes.push(token)
      }
    }
    lastIdx = nextLastIdx
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx))
  }
  return nodes
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*(:?-{2,}:?\s*\|?)?$/.test(trimmed)
}

function splitTableRow(line: string): string[] {
  let row = line.trim()
  if (row.startsWith('|')) row = row.slice(1)
  if (row.endsWith('|')) row = row.slice(0, -1)
  return row.split('|').map(cell => cell.trim())
}

function isBlockBoundary(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed) return true
  if (trimmed.startsWith('```')) return true
  if (/^#{1,4}\s+/.test(trimmed)) return true
  if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) return true
  if (trimmed.startsWith('>')) return true
  if (/^(?:[-*•])\s+/.test(trimmed)) return true
  if (/^\d+\.\s+/.test(trimmed)) return true
  return false
}

export function RichMarkdown({ text }: { text: string }) {
  const normalized = String(text ?? '').replace(/\r\n/g, '\n')
  if (!normalized.trim()) return null

  const lines = normalized.split('\n')
  const blocks: ReactNode[] = []
  let i = 0
  let keyCounter = 0

  while (i < lines.length) {
    const startI = i
    const rawLine = lines[i]
    const trimmed = rawLine.trim()

    if (!trimmed) {
      i++
      continue
    }

    // 1. Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) {
        i++
      }
      blocks.push(<CodeBlock key={`blk-${keyCounter++}`} lang={lang} code={codeLines.join('\n')} />)
      continue
    }

    // 2. Headings (# to ####)
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (headingMatch) {
      const level = headingMatch[1].length
      const content = renderInline(headingMatch[2], `h-${keyCounter}`)
      if (level === 1) blocks.push(<h1 key={`blk-${keyCounter++}`} className="md-h1">{content}</h1>)
      else if (level === 2) blocks.push(<h2 key={`blk-${keyCounter++}`} className="md-h2">{content}</h2>)
      else if (level === 3) blocks.push(<h3 key={`blk-${keyCounter++}`} className="md-h3">{content}</h3>)
      else blocks.push(<h4 key={`blk-${keyCounter++}`} className="md-h4">{content}</h4>)
      i++
      continue
    }

    // 3. Horizontal rule
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`blk-${keyCounter++}`} className="md-hr" />)
      i++
      continue
    }

    // 4. GFM Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(rawLine)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]))
        i++
      }
      const blkId = `tbl-${keyCounter++}`
      blocks.push(
        <div key={blkId} className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={`${blkId}-h-${ci}`}>{renderInline(h, `${blkId}-h-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={`${blkId}-r-${ri}`}>
                  {headers.map((_, ci) => (
                    <td key={`${blkId}-r-${ri}-c-${ci}`}>{renderInline(r[ci] ?? '', `${blkId}-r-${ri}-c-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    // 5. Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      const blkId = `q-${keyCounter++}`
      blocks.push(
        <blockquote key={blkId} className="md-quote">
          {quoteLines.map((ql, qi) => (
            <div key={`${blkId}-${qi}`}>{renderInline(ql, `${blkId}-${qi}`)}</div>
          ))}
        </blockquote>,
      )
      continue
    }

    // 6. Unordered list
    if (/^(?:[-*•])\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^(?:[-*•])\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^(?:[-*•])\s+/, ''))
        i++
      }
      const blkId = `ul-${keyCounter++}`
      blocks.push(
        <ul key={blkId} className="md-ul">
          {items.map((item, idx) => (
            <li key={`${blkId}-${idx}`}>{renderInline(item, `${blkId}-${idx}`)}</li>
          ))}
        </ul>,
      )
      continue
    }

    // 7. Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i++
      }
      const blkId = `ol-${keyCounter++}`
      blocks.push(
        <ol key={blkId} className="md-ol">
          {items.map((item, idx) => (
            <li key={`${blkId}-${idx}`}>{renderInline(item, `${blkId}-${idx}`)}</li>
          ))}
        </ol>,
      )
      continue
    }

    // 8. Paragraph (consume consecutive plain lines)
    const paraLines: string[] = [rawLine]
    i++
    while (
      i < lines.length &&
      !isBlockBoundary(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i])
      i++
    }
    const blkId = `p-${keyCounter++}`
    blocks.push(
      <p key={blkId} className="md-p">
        {paraLines.map((pl, pi) => (
          <Fragment key={`${blkId}-${pi}`}>
            {pi > 0 && <br />}
            {renderInline(pl, `${blkId}-${pi}`)}
          </Fragment>
        ))}
      </p>,
    )
    if (i === startI) i++
  }

  return <div className="md-root">{blocks}</div>
}
