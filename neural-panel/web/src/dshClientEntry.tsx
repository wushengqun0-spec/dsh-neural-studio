/**
 * DeepSeek Harness native Cordis client entry — dsh-neural-studio.
 *
 * Bundled by scripts/build-dsh-client.mjs into dsh-neural-studio/client.js so
 * the full 3D XUAN NEURAL Cross-Session Bridge Console renders natively inside DSH
 * and dispatches multi-session prompts directly into any target session composer.
 */

import React, { Component, useEffect, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import NeuralBridgeApp from './NeuralBridgeApp'
import { RichMarkdown } from './RichMarkdown'
import { configureRuntimeBridge } from './api'

declare const __DSH_STUDIO_CSS__: string

const PLUGIN_ID = 'dsh-neural-studio'
const PANEL_ID = 'neural-studio-panel'
const VIEW_ID = 'neural-studio'
const TAB_LABEL = '神经串接'
const STYLE_TAG_ID = `${PLUGIN_ID}/styles`

const EXTRA_CSS = `
.ns-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 460px;
  background: #050608;
  color: #eef1f7;
  overflow: hidden;
}
.ns-toast {
  position: absolute;
  left: 50%;
  bottom: 84px;
  transform: translateX(-50%);
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(16, 18, 26, 0.92);
  border: 1px solid rgba(168, 230, 201, 0.35);
  color: #b8f0d4;
  font-size: 12px;
  pointer-events: none;
  z-index: 60;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
}
.ns-badge-wrap {
  display: inline-flex;
  align-items: center;
}
.ns-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.14));
  background: var(--dsw-alias-bg-layer-1, rgba(255, 255, 255, 0.04));
  color: var(--dsw-alias-label-secondary, #cbd5e1);
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
  transition: border-color .18s ease, background .18s ease, color .18s ease;
}
.ns-badge:hover {
  border-color: rgba(255, 208, 138, 0.45);
  background: rgba(255, 208, 138, 0.08);
  color: var(--dsw-alias-label-primary, #f8fafc);
}
.ns-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffd08a;
  box-shadow: 0 0 8px #ffd08a;
}
.ns-error-box {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #050608;
  color: #eef1f7;
}
.ns-error-card {
  max-width: 560px;
  width: 100%;
  padding: 20px 22px;
  border-radius: 14px;
  background: rgba(18, 20, 28, 0.92);
  border: 1px solid rgba(255, 130, 130, 0.35);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65);
}
.ns-error-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffb4b4;
  margin-bottom: 8px;
}
.ns-error-msg {
  font-size: 12px;
  color: rgba(238, 241, 247, 0.78);
  white-space: pre-wrap;
  word-break: break-word;
  margin-bottom: 12px;
}
.ns-error-stack {
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 11px;
  color: rgba(238, 241, 247, 0.55);
  max-height: 180px;
  overflow: auto;
  padding: 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.45);
}
`

export interface InputActions {
  setDraft?: (text: string) => void
  captureInsertion?: () => unknown
  insertText?: (text: string, span?: unknown) => boolean
  persistDraft?: () => void
  state?: { getSnapshot?: () => { draft?: string } }
}

export interface DshServices {
  sessions?: {
    list?: { getSnapshot?: () => unknown }
    open?: (sessionId: string) => unknown
    scope?: (sessionId: string) => unknown
    refresh?: () => Promise<unknown>
  }
  uiWorkspace?: {
    openSession?: (sessionId: string) => unknown
    selection?: { getSnapshot?: () => { sessionId?: string } }
  }
  conversation?: {
    input?: {
      shell?: (sessionId: string) => InputActions | undefined
      for?: (actx: unknown) => InputActions | undefined
    }
  }
}

export interface SlotProps {
  sessionId?: string
  inputActions?: InputActions
  openView?: (viewId: string, args?: string) => void
}

let dshServices: DshServices = {}
let armedDraft: { sessionId: string; text: string; at: number } | null = null

function resolveStudioCss(): string {
  const base = typeof __DSH_STUDIO_CSS__ === 'string' ? __DSH_STUDIO_CSS__ : ''
  return `${base}\n${EXTRA_CSS}`
}

function useStyleOnce(): void {
  useEffect(() => {
    if (typeof document === 'undefined') return
    if (document.querySelector(`style[data-plugin-css=${JSON.stringify(STYLE_TAG_ID)}]`)) return
    const style = document.createElement('style')
    style.setAttribute('data-plugin', PLUGIN_ID)
    style.setAttribute('data-plugin-css', STYLE_TAG_ID)
    style.textContent = resolveStudioCss()
    document.head.appendChild(style)
  }, [])
}

function resolveDshEndpoint(rel: string): string {
  const clean = rel.replace(/^\/+/, '')
  if (typeof window !== 'undefined') {
    try {
      const origin = window.location.origin
      if (origin && origin !== 'null') {
        return new URL(clean, `${origin.replace(/\/?$/, '')}/`).toString()
      }
    } catch { /* fallback */ }
  }
  return `/${clean}`
}

function getActiveSessionIdFromHost(): string | null {
  try {
    const selected = dshServices.uiWorkspace?.selection?.getSnapshot?.()?.sessionId
    if (typeof selected === 'string' && selected.trim()) return selected.trim()
  } catch { /* ignore */ }
  return null
}

function resolveInputShell(sessionId: string): InputActions | null {
  try {
    const input = dshServices.conversation?.input
    if (!input || !sessionId) return null
    if (typeof input.shell === 'function') {
      const sh = input.shell(sessionId)
      if (sh) return sh
    }
    const actx = typeof dshServices.sessions?.scope === 'function'
      ? dshServices.sessions.scope(sessionId)
      : undefined
    if (actx && typeof input.for === 'function') {
      return input.for(actx) ?? null
    }
  } catch { /* ignore */ }
  return null
}

function writeDraftToActions(actions: InputActions | null | undefined, text: string): boolean {
  if (!actions) return false
  try {
    if (typeof actions.setDraft === 'function') {
      actions.setDraft(text)
      if (typeof actions.persistDraft === 'function') actions.persistDraft()
      return true
    }
  } catch { /* fallback below */ }
  try {
    if (typeof actions.captureInsertion === 'function' && typeof actions.insertText === 'function') {
      const span = actions.captureInsertion()
      const inserted = actions.insertText(text, span)
      if (inserted) {
        if (typeof actions.persistDraft === 'function') actions.persistDraft()
        return true
      }
    }
  } catch { /* ignore */ }
  return false
}

function armComposerFill(sessionId: string, text: string): void {
  if (!sessionId || !text) return
  armedDraft = { sessionId, text, at: Date.now() }
}

function takeArmedDraft(sessionId: string): string {
  if (!armedDraft || !sessionId) return ''
  if (Date.now() - armedDraft.at > 60_000) {
    armedDraft = null
    return ''
  }
  if (armedDraft.sessionId === sessionId) {
    const txt = armedDraft.text
    armedDraft = null
    return txt
  }
  return ''
}

export function insertIntoComposer(
  actions: InputActions | undefined,
  text: string,
): Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; message: string }> | { ok: boolean; via: 'dsh' | 'clipboard' | 'none'; message: string } {
  if (writeDraftToActions(actions, text)) {
    return { ok: true, via: 'dsh', message: '已附带知识上下文填入 DeepSeek 输入框，切回对话即可发送' }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(
      () => ({ ok: true, via: 'clipboard' as const, message: '已复制上下文提示词，可粘贴到目标对话' }),
      () => ({ ok: false, via: 'none' as const, message: '未找到可用输入框，请先选择一个会话' }),
    )
  }
  return { ok: false, via: 'none', message: '未找到可用输入框，请先选择一个会话' }
}

export async function openDshHostSession(sessionId: string): Promise<{ ok: boolean; message?: string }> {
  const sid = String(sessionId || '').trim()
  if (!sid) return { ok: false, message: '未指定会话 ID' }
  try {
    if (dshServices.uiWorkspace && typeof dshServices.uiWorkspace.openSession === 'function') {
      dshServices.uiWorkspace.openSession(sid)
      return { ok: true, message: `已跳转到会话 ${sid.slice(-8)}` }
    }
    if (dshServices.sessions && typeof dshServices.sessions.open === 'function') {
      dshServices.sessions.open(sid)
      return { ok: true, message: `已打开会话 ${sid.slice(-8)}` }
    }
  } catch (err) {
    return { ok: false, message: `跳转会话失败: ${String(err)}` }
  }
  return { ok: false, message: '宿主工作区切换服务未就绪' }
}

export async function dispatchToSession(opts: {
  targetSessionId?: string
  prompt: string
  autoSubmit?: boolean
  fallbackActions?: InputActions
}): Promise<{ ok: boolean; via: 'dsh' | 'clipboard' | 'none'; sessionId?: string; message: string }> {
  const promptText = String(opts.prompt || '').trim()
  if (!promptText) return { ok: false, via: 'none', message: '发送内容不能为空' }

  const sid = String(opts.targetSessionId || getActiveSessionIdFromHost() || '').trim()
  if (sid) {
    const shell = resolveInputShell(sid)
    const directWrote = writeDraftToActions(shell, promptText)
    armComposerFill(sid, promptText)

    const opened = await openDshHostSession(sid)
    if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
      for (const ms of [60, 200, 480]) {
        window.setTimeout(() => {
          const delayedShell = resolveInputShell(sid)
          writeDraftToActions(delayedShell, promptText)
        }, ms)
      }
    }

    if (directWrote || opened.ok) {
      return {
        ok: true,
        via: 'dsh',
        sessionId: sid,
        message: opened.ok
          ? '已携带串接上下文写入目标对话输入框并跳转过去，直接回车即可发送'
          : '已携带串接上下文写入目标对话输入框，切回该会话即可发送',
      }
    }
  }

  const fallback = await Promise.resolve(insertIntoComposer(opts.fallbackActions, promptText))
  return { ...fallback, sessionId: sid || undefined }
}

class StudioErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn('[dsh-neural-studio] render error:', error, info?.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="ns-error-box">
          <div className="ns-error-card">
            <div className="ns-error-title">神经串接渲染异常</div>
            <div className="ns-error-msg">{this.state.error.message || String(this.state.error)}</div>
            {this.state.error.stack && <pre className="ns-error-stack">{this.state.error.stack}</pre>}
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export function NeuralStudioFrame(props: SlotProps) {
  useStyleOnce()
  const actionsRef = useRef<InputActions | undefined>(props?.inputActions)
  actionsRef.current = props?.inputActions

  const [toast, setToast] = useState<string | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 4000)
  }

  configureRuntimeBridge({
    apiBase: '/neural-studio/',
    embedded: true,
    getActiveSessionId: getActiveSessionIdFromHost,
    openSession: openDshHostSession,
    dispatchToSession: async (req) => {
      const res = await dispatchToSession({ ...req, fallbackActions: actionsRef.current })
      showToast(res.message)
      return res
    },
    sendPrompt: async (promptText) => {
      const res = await dispatchToSession({ prompt: promptText, fallbackActions: actionsRef.current })
      showToast(res.message)
      return res
    },
  })

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
  }, [])

  return (
    <div className="ns-wrap">
      <StudioErrorBoundary>
        <NeuralBridgeApp />
      </StudioErrorBoundary>
      {toast ? (
        <div className="ns-toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  )
}

export function NeuralBadge(props: SlotProps) {
  useStyleOnce()
  const [stats, setStats] = useState<{ workspaces: number; sessions: number } | null>(null)
  const sessionId = props?.sessionId || getActiveSessionIdFromHost() || ''

  useEffect(() => {
    if (!sessionId) return
    const pending = takeArmedDraft(sessionId)
    if (pending) {
      writeDraftToActions(props?.inputActions, pending)
    }
  }, [sessionId, props?.inputActions])

  useEffect(() => {
    let alive = true
    if (typeof fetch === 'function') {
      fetch(resolveDshEndpoint('neural-studio/api/workspaces'))
        .then(r => (r.ok ? r.json() : null))
        .then((data) => {
          if (alive && data && data.stats) setStats(data.stats)
        })
        .catch(() => {})
    }
    return () => { alive = false }
  }, [])

  const label = stats ? `神经串接 · ${stats.sessions} 对话` : '神经串接'

  return (
    <div className="ns-badge-wrap">
      <button
        type="button"
        className="ns-badge"
        title="打开「神经串接」"
        onClick={() => {
          if (props && typeof props.openView === 'function') {
            props.openView(VIEW_ID, '')
          }
        }}
      >
        <span className="ns-badge-dot" />
        <span>{label}</span>
      </button>
    </div>
  )
}

export interface CordisClientContext {
  inject?: (deps: string[], fn: (host: DshServices) => unknown) => unknown
  slots: {
    inject: (name: string, fn: () => unknown) => unknown
    register: (meta: Record<string, unknown>, component: (props: SlotProps) => ReactNode) => unknown
  }
}

export const name = PLUGIN_ID
export const inject = ['slots']

export function apply(ctx: CordisClientContext): void {
  if (typeof ctx.inject === 'function') {
    try {
      ctx.inject(['sessions', 'uiWorkspace', 'conversation'], (host) => {
        dshServices = host || {}
        return () => {
          if (dshServices === host) dshServices = {}
        }
      })
    } catch { /* optional host services */ }
  }

  try {
    ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register(
        {
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 56,
          label: () => TAB_LABEL,
        },
        () => (
          <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1.2l1.65 4.45L14.1 7.3l-4.45 1.65L8 13.4l-1.65-4.45L1.9 7.3l4.45-1.65L8 1.2z" />
          </svg>
        ),
      ),
    )
  } catch { /* ignore */ }

  try {
    ctx.slots.inject('main', () =>
      ctx.slots.register(
        { name: 'main', key: PANEL_ID },
        (props: SlotProps) => <NeuralStudioFrame {...props} />,
      ),
    )
  } catch { /* ignore */ }
}

export const __test = {
  NeuralStudioFrame,
  NeuralBadge,
  RichMarkdown,
  insertIntoComposer,
  dispatchToSession,
  openDshHostSession,
  React,
}
