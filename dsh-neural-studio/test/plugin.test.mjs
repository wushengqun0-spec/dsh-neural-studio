import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import test from 'node:test'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'
import { apply, inject as pluginInject, name as pluginName } from '../index.js'
import { NeuralEngine } from '../lib/engine.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const PLUGIN_ROOT = path.resolve(HERE, '..')

function createMockCordisHost(projectsRoot = null) {
  const tools = new Map()
  const routes = []
  const skills = new Map()
  const commands = new Map()
  const cleanups = []
  const chatSessions = new Map()
  const eventListeners = new Map()
  const workspaces = []
  if (projectsRoot) {
    const app1 = path.join(projectsRoot, 'App1')
    fs.mkdirSync(app1, { recursive: true })
    workspaces.push({ id: 'ws-app-1', title: 'App1', path: app1, sessionIds: [] })
  }
  let chatSeq = 0
  let wsSeq = 0

  const services = {
    sessionController: {
      async create(req = {}) {
        const sessionId = `session-bridged-${++chatSeq}`
        chatSessions.set(sessionId, { cwd: req.cwd || '', workspaceId: req.workspaceId || '', title: '', events: [], cancelled: false, suppressHistory: false })
        return { sessionId }
      },
      async rename(req) {
        const s = chatSessions.get(req.sessionId)
        if (s) s.title = req.title
        return { title: req.title }
      },
      async prompt(req, signal) {
        if (signal && typeof signal.throwIfAborted === 'function') signal.throwIfAborted()
        const s = chatSessions.get(req.sessionId)
        if (!s) throw new Error('missing session')
        if (req.deferCommit) {
          const baseSeq = s.events.length + 1
          const text = req.content?.[0]?.text || ''
          s.events.push(
            { seq: baseSeq, type: 'turn/start', data: {} },
            { seq: baseSeq + 1, type: 'user/message', data: { id: `u-${baseSeq}`, source: { kind: 'user', rpcId: req.requestId }, content: [{ type: 'text', text }] } },
          )
          return { accepted: true }
        }
        const baseSeq = s.events.length + 1
        const text = req.content?.[0]?.text || ''
        s.events.push(
          { seq: baseSeq, type: 'turn/start', timestamp: 1000, data: {} },
          { seq: baseSeq + 1, type: 'user/message', data: { id: `sys-${baseSeq}`, source: { kind: 'system' }, content: [{ type: 'text', text: '<system-reminder>working dir + available_skills</system-reminder>' }] } },
          { seq: baseSeq + 2, type: 'user/message', data: { id: `ctx-${baseSeq}`, source: { kind: 'turn-context' }, content: [{ type: 'text', text: 'Time sampled while preparing turn 1, step 1: 2026-12-03T14:21:44+08:00' }] } },
          { seq: baseSeq + 3, type: 'user/message', data: { id: `u-${baseSeq}`, source: { kind: 'user', rpcId: req.requestId }, content: [{ type: 'text', text }] } },
          { seq: baseSeq + 4, type: 'assistant/message', data: { message: { id: `a-tool-${baseSeq}`, content: [{ type: 'reasoning', text: 'checking context first' }, { type: 'tool-call', id: `tc-${baseSeq}`, name: 'read_file' }] } } },
          { seq: baseSeq + 5, type: 'tool/result', data: { callId: `tc-${baseSeq}`, isError: false } },
          { seq: baseSeq + 6, type: 'assistant/message', timestamp: 2400, data: { message: { id: `a-${baseSeq}`, content: [{ type: 'reasoning', text: 'internal chain of thought that must not leak' }, { type: 'text', text: `Reply for: ${text.slice(-24)}` }] } } },
          { seq: baseSeq + 7, type: 'turn/end', timestamp: 2400, data: {} },
        )
        return { accepted: true }
      },
      async events(req, signal) {
        if (signal && typeof signal.throwIfAborted === 'function') signal.throwIfAborted()
        const sid = req?.address?.sessionId
        const s = chatSessions.get(sid)
        const raw = s?.suppressHistory ? [] : (s?.events ?? [])
        return { cursor: raw.length, records: raw.map(event => ({ type: 'event', event })), hasMore: false }
      },
      async state(req, signal) {
        if (signal && typeof signal.throwIfAborted === 'function') signal.throwIfAborted()
        return { sessionId: req?.sessionId, running: false, status: 'idle' }
      },
      async cancel(req) {
        const s = chatSessions.get(req.sessionId)
        if (s) s.cancelled = true
        return { cancelled: true }
      },
    },
    sessions: {
      get(sid) {
        const s = chatSessions.get(sid)
        if (!s || s.suppressHistory) return undefined
        return { snapshotEvents: () => [...s.events] }
      },
    },
    sessionQuery: {
      async observeSession(sid) {
        const s = chatSessions.get(sid)
        return {
          events: s && !s.suppressHistory ? [...s.events] : [],
          [Symbol.dispose]() {},
        }
      },
    },
    webServer: {
      register(route) {
        routes.push(route)
        return () => {
          const idx = routes.indexOf(route)
          if (idx >= 0) routes.splice(idx, 1)
        }
      },
    },
    skills: {
      register(def) {
        skills.set(def.name, def)
        return () => skills.delete(def.name)
      },
    },
    commands: {
      register(def) {
        commands.set(def.name, def)
        return () => commands.delete(def.name)
      },
    },
    workspaceRegistry: {
      archivedSessionIds: [],
      list() {
        return workspaces
      },
      get(id) {
        return workspaces.find(w => w.id === id)
      },
      async create(dirPath, title) {
        if (!fs.existsSync(dirPath) || !fs.statSync(dirPath).isDirectory()) {
          throw new Error(`directory does not exist: ${dirPath}`)
        }
        const entry = {
          id: `ws-created-${++wsSeq}`,
          title: title || path.basename(dirPath),
          path: dirPath,
          sessionIds: [],
        }
        workspaces.unshift(entry)
        return entry
      },
    },
  }

  // Simulate strict Cordis isolation: uninjected services are NOT present on root ctx!
  const ctx = {
    tools: {
      register(def) {
        if (!def.output || !def.output.schema || typeof def.output.render !== 'function') {
          throw new TypeError(`tool "${def.name}" must declare output { schema, render, presentationMeta? }`)
        }
        tools.set(def.name, def)
        return () => tools.delete(def.name)
      },
    },
    on(eventName, fn) {
      let set = eventListeners.get(eventName)
      if (!set) {
        set = new Set()
        eventListeners.set(eventName, set)
      }
      set.add(fn)
      return () => set.delete(fn)
    },
    inject(deps, fn) {
      const subCtx = {
        get(name) {
          return deps.includes(name) ? services[name] : undefined
        },
      }
      for (const dep of deps) {
        if (dep in services) subCtx[dep] = services[dep]
      }
      const disposeFn = fn(subCtx)
      return {
        dispose() {
          if (typeof disposeFn === 'function') disposeFn()
        },
      }
    },
    effect(fn) {
      const disposeFn = fn()
      if (typeof disposeFn === 'function') cleanups.push(disposeFn)
    },
    disposeAll() {
      for (const fn of cleanups.splice(0).reverse()) fn()
    },
  }

  function emit(eventName, payload) {
    const set = eventListeners.get(eventName)
    if (!set) return
    for (const fn of set) fn(payload)
  }

  return { ctx, services, tools, routes, skills, commands, chatSessions, emit }
}

test('dsh-neural-studio plugin lifecycle, AI tools, skill, command, HTTP prefix, and client slots', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-neural-studio-test-'))
  const host = createMockCordisHost(path.join(tmpDir, 'projects'))

  try {
    assert.equal(pluginName, 'dsh-neural-studio')
    assert.deepEqual(pluginInject, ['tools'])

    apply(host.ctx, {
      mode: 'mock',
      dataDir: tmpDir,
      dshHome: path.join(tmpDir, 'dsh-home'),
    })

    // 1. Verify all 5 AI tools
    assert.deepEqual(
      [...host.tools.keys()].sort(),
      ['neural_create_note', 'neural_graph_overview', 'neural_item_detail', 'neural_read_session_turns', 'neural_search'],
    )

    const overviewTool = host.tools.get('neural_graph_overview')
    const overview = await overviewTool.execute({})
    assert.equal(overview.ok, true)
    assert.equal(overview.mode, 'mock')
    assert.ok(overview.stats.nodes >= 20)
    assert.equal(overview.modules.length, 5)
    assert.ok(overview.topConnected.length > 0)
    const renderedOverview = overviewTool.output.render({}, overview)
    assert.equal(renderedOverview[0].type, 'text')
    assert.equal(JSON.parse(renderedOverview[0].text).mode, 'mock')

    const searchRes = await host.tools.get('neural_search').execute({ limit: 5 })
    assert.equal(searchRes.ok, true)
    assert.ok(searchRes.items.length > 0)

    const firstItem = searchRes.items[0]
    const detail = await host.tools.get('neural_item_detail').execute({ id: firstItem.id })
    assert.equal(detail.ok, true)
    assert.equal(detail.id, firstItem.id)
    assert.equal(detail.title, firstItem.title)

    const missingDetail = await host.tools.get('neural_item_detail').execute({ id: 'missing:nonexistent' })
    assert.equal(missingDetail.ok, false)
    assert.equal(missingDetail.error, 'not-found')

    // createNote switches mode from mock -> real and rebuilds against isolated dshHome + ingestedDir
    const created = await host.tools.get('neural_create_note').execute({
      title: 'Cordis Integration Check Note',
      module: 'ideas',
      tags: ['测试', 'dsh'],
      body: 'Verifying ingested markdown persistence inside isolated dataDir.',
    })
    assert.equal(created.ok, true)
    assert.ok(created.createdId)
    assert.ok(fs.existsSync(created.filePath))
    assert.ok(created.filePath.startsWith(path.join(tmpDir, 'ingested')))
    assert.equal(created.stats.nodes, 1)

    // 2. Verify bundled skill and /neural command
    const skill = host.skills.get('neural-studio')
    assert.ok(skill)
    assert.equal(skill.source, 'bundled')
    assert.ok(fs.existsSync(skill.path))
    assert.ok(skill.content.length > 40)

    const neuralCmd = host.commands.get('neural')
    assert.ok(neuralCmd)
    const statusOut = await neuralCmd.handler({ rawInput: 'status' })
    assert.equal(statusOut.kind, 'success')
    const parsedStatus = JSON.parse(statusOut.text)
    assert.equal(parsedStatus.mode, 'real')
    assert.equal(parsedStatus.stats.nodes, 1)

    const coreOut = await neuralCmd.handler({ rawInput: 'core' })
    assert.equal(coreOut.kind, 'success')

    const searchCmdOut = await neuralCmd.handler({ rawInput: 'search Integration' })
    assert.equal(searchCmdOut.kind, 'success')
    assert.ok(JSON.parse(searchCmdOut.text).total >= 1)

    const reindexOut = await neuralCmd.handler({ rawInput: 'reindex' })
    assert.equal(reindexOut.kind, 'success')
    assert.equal(JSON.parse(reindexOut.text).ok, true)

    const badSearchOut = await neuralCmd.handler({ rawInput: 'search' })
    assert.equal(badSearchOut.kind, 'error')

    // 3. Verify HTTP /neural-studio prefix via real node:http server
    assert.equal(host.routes.length, 1)
    const route = host.routes[0]
    assert.equal(route.kind, 'prefix')
    assert.equal(route.path, '/neural-studio')

    const server = http.createServer((req, res) => {
      if (String(req.url || '').startsWith('/neural-studio')) {
        void route.handler(req, res)
        return
      }
      res.writeHead(404)
      res.end('outside')
    })

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    try {
      const { port } = server.address()
      const base = `http://127.0.0.1:${port}/neural-studio`

      const htmlRes = await fetch(`${base}/`)
      assert.equal(htmlRes.status, 200)
      const html = await htmlRes.text()
      assert.match(html, /\/neural-studio\/assets\//)

      const assetMatch = html.match(/\/neural-studio\/assets\/[^"'\s>]+\.(?:js|css)/)
      assert.ok(assetMatch, 'web-dist/index.html must reference /neural-studio/assets/*')
      const assetRes = await fetch(`http://127.0.0.1:${port}${assetMatch[0]}`)
      assert.equal(assetRes.status, 200)
      const assetBody = await assetRes.text()
      assert.ok(assetBody.length > 0)

      const healthRes = await fetch(`${base}/api/health`)
      assert.equal(healthRes.status, 200)
      const health = await healthRes.json()
      assert.equal(health.ok, true)
      assert.equal(health.stats.nodes, 1)

      const graphRes = await fetch(`${base}/api/graph`)
      assert.equal(graphRes.status, 200)
      const graphJson = await graphRes.json()
      assert.ok(Array.isArray(graphJson.items) && graphJson.items.length === 1)
      assert.ok(Array.isArray(graphJson.edges))
      assert.equal(graphJson.modules.length, 5)

      const metaRes = await fetch(`${base}/api/meta`)
      assert.equal(metaRes.status, 200)
      const metaJson = await metaRes.json()
      assert.equal(metaJson.modules.length, 5)

      const itemRes = await fetch(`${base}/api/item/${encodeURIComponent(created.createdId)}`)
      assert.equal(itemRes.status, 200)
      const itemJson = await itemRes.json()
      assert.equal(itemJson.id, created.createdId)

      const askRes = await fetch(`${base}/api/ask`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ query: '最核心的内容' }),
      })
      assert.equal(askRes.status, 200)
      const askJson = await askRes.json()
      assert.equal(askJson.ok, true)
      assert.ok(typeof askJson.summary === 'string' && askJson.summary.length > 0)

      const badModeRes = await fetch(`${base}/api/mode`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ mode: 'invalid' }),
      })
      assert.equal(badModeRes.status, 400)

      const createHttpRes = await fetch(`${base}/api/items`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ title: 'HTTP Note', module: 'drafts', body: 'Created over HTTP API' }),
      })
      assert.equal(createHttpRes.status, 200)
      const createHttpJson = await createHttpRes.json()
      assert.equal(createHttpJson.ok, true)
      assert.equal(createHttpJson.graph.stats.nodes, 2)

      const modeRes = await fetch(`${base}/api/mode`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ mode: 'mock' }),
      })
      assert.equal(modeRes.status, 200)
      const modeJson = await modeRes.json()
      assert.equal(modeJson.ok, true)
      assert.equal(modeJson.mode, 'mock')
      assert.ok(modeJson.stats.nodes >= 20)

      // Workspaces, session detail, and cross-session bridge endpoints
      const wsRes = await fetch(`${base}/api/workspaces`)
      assert.equal(wsRes.status, 200)
      const wsJson = await wsRes.json()
      assert.ok(Array.isArray(wsJson.branches) && wsJson.branches.length > 0)
      assert.ok(Array.isArray(wsJson.sessions) && wsJson.sessions.length >= 2)

      const s0 = wsJson.sessions[0]
      const s1 = wsJson.sessions[1]
      const longTableAndPs = [
        '## 清理收益对比',
        '| 项目 | 容量 |',
        '| --- | --- |',
        '| Windows 临时目录 | 11.6 GB |',
        '',
        '```powershell',
        'Get-ChildItem $env:TEMP | Measure-Object -Property Length -Sum',
        '```',
        '',
        '详细说明：'.padEnd(3200, '测'),
      ].join('\n')
      host.chatSessions.set(s0.sessionId, {
        cwd: '',
        workspaceId: '',
        title: s0.title,
        cancelled: false,
        suppressHistory: false,
        events: [
          { seq: 1, type: 'turn/start', data: {} },
          { seq: 2, type: 'user/message', data: { id: 'u-long', source: { kind: 'user' }, content: [{ type: 'text', text: '怎么清理C盘？' }] } },
          { seq: 3, type: 'assistant/message', data: { message: { id: 'a-tool', content: [{ type: 'reasoning', text: '先查看占用最多的目录' }, { type: 'tool-call', id: 'tc-du', name: 'pwsh' }] } } },
          { seq: 4, type: 'tool/result', data: { callId: 'tc-du', isError: false } },
          { seq: 5, type: 'assistant/message', data: { message: { id: 'a-long', content: [{ type: 'text', text: longTableAndPs }] } } },
          { seq: 6, type: 'turn/end', data: {} },
        ],
      })
      const sessRes = await fetch(`${base}/api/session/${encodeURIComponent(s0.sessionId)}`)
      assert.equal(sessRes.status, 200)
      const sessJson = await sessRes.json()
      assert.equal(sessJson.sessionId, s0.sessionId)
      assert.ok(Array.isArray(sessJson.recentTurns) && sessJson.recentTurns.length === 1)
      assert.ok(sessJson.recentTurns[0].response.length > 3000, 'preview response must not be truncated at 2000 chars')
      assert.match(sessJson.recentTurns[0].response, /```powershell/)
      assert.match(sessJson.recentTurns[0].reasoning, /先查看占用最多的目录/)
      assert.equal(sessJson.recentTurns[0].tools[0].name, 'pwsh')

      const bridgeRes = await fetch(`${base}/api/bridge`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionIds: [s0.sessionId, s1.sessionId],
          question: '请综合这两条对话继续推进',
        }),
      })
      assert.equal(bridgeRes.status, 200)
      const bridgeJson = await bridgeRes.json()
      assert.equal(bridgeJson.ok, true)
      assert.equal(bridgeJson.sources.length, 2)
      assert.match(bridgeJson.prompt, /跨会话神经串接/)
      assert.match(bridgeJson.prompt, /请综合这两条对话继续推进/)

      // Dedicated in-studio bridged chat lifecycle (passing workspaceId)
      const chatSendRes1 = await fetch(`${base}/api/chat/send`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sourceSessionIds: [s0.sessionId, s1.sessionId],
          message: '帮我提炼这两条对话的核心差异',
          workspaceId: 'ws-test-uuid',
        }),
      })
      assert.equal(chatSendRes1.status, 200)
      const chatSend1 = await chatSendRes1.json()
      assert.equal(chatSend1.ok, true)
      assert.equal(chatSend1.created, true)
      assert.ok(chatSend1.sessionId.startsWith('session-bridged-'))
      assert.equal(chatSend1.sourceCount, 2)
      assert.equal(chatSend1.workspace?.title, 'Project_串接')
      assert.equal(chatSend1.workspace?.created, true)
      assert.ok(chatSend1.workspace?.path && fs.existsSync(chatSend1.workspace.path))
      assert.equal(chatSend1.workspace?.path, path.join(tmpDir, 'projects', 'Project_串接'))
      assert.equal(host.chatSessions.get(chatSend1.sessionId)?.workspaceId, chatSend1.workspace?.id)

      // Second brand-new chat reuses the existing Project_串接 workspace (created: false)
      const chatSendRes3 = await fetch(`${base}/api/chat/send`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sourceSessionIds: [s0.sessionId],
          message: '开启第二条串接新会话',
          workspaceId: 'ws-other-ignored',
        }),
      })
      assert.equal(chatSendRes3.status, 200)
      const chatSend3 = await chatSendRes3.json()
      assert.equal(chatSend3.created, true)
      assert.equal(chatSend3.workspace?.id, chatSend1.workspace?.id)
      assert.equal(chatSend3.workspace?.created, false)
      assert.equal(host.chatSessions.get(chatSend3.sessionId)?.workspaceId, chatSend1.workspace?.id)

      // Archived session check & auto-recreation on send
      host.services.workspaceRegistry.archivedSessionIds.push(chatSend3.sessionId)
      const archivedStateRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(chatSend3.sessionId)}`)
      assert.equal(archivedStateRes.status, 200)
      const archivedState = await archivedStateRes.json()
      assert.equal(archivedState.archived, true)
      assert.equal(archivedState.running, false)

      const recoveredRes = await fetch(`${base}/api/chat/send`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId: chatSend3.sessionId,
          sourceSessionIds: [s0.sessionId],
          message: '现在还能回答我吗？',
        }),
      })
      assert.equal(recoveredRes.status, 200)
      const recovered = await recoveredRes.json()
      assert.equal(recovered.ok, true)
      assert.equal(recovered.created, true)
      assert.equal(recovered.recreatedFromArchived, true)
      assert.notEqual(recovered.sessionId, chatSend3.sessionId)
      assert.equal(recovered.workspace?.id, chatSend1.workspace?.id)
      const recoveredState = await (await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(recovered.sessionId)}`)).json()
      assert.equal(recoveredState.archived, false)
      assert.equal(recoveredState.messages[recoveredState.messages.length - 1].role, 'assistant')

      // Blocked turn/end without archive sets blocked: true cleanly
      const blockedSess = host.chatSessions.get(chatSend3.sessionId)
      blockedSess.events.push({ seq: blockedSess.events.length + 1, type: 'turn/end', data: { reason: { kind: 'blocked' } } })
      const blockedCheck = await (await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(chatSend3.sessionId)}`)).json()
      assert.equal(blockedCheck.blocked, true)

      // Follow-up in same dedicated session does not re-attach already-wired sources
      const chatSendRes2 = await fetch(`${base}/api/chat/send`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sessionId: chatSend1.sessionId,
          sourceSessionIds: [s0.sessionId, s1.sessionId],
          message: '再给出三条落地步骤',
        }),
      })
      assert.equal(chatSendRes2.status, 200)
      const chatSend2 = await chatSendRes2.json()
      assert.equal(chatSend2.ok, true)
      assert.equal(chatSend2.created, false)
      assert.equal(chatSend2.sessionId, chatSend1.sessionId)
      assert.equal(chatSend2.sourceCount, 0)

      const chatStateRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(chatSend1.sessionId)}`)
      assert.equal(chatStateRes.status, 200)
      const chatState = await chatStateRes.json()
      assert.equal(chatState.ok, true)
      assert.equal(chatState.running, false)
      assert.equal(chatState.messages.length, 4)
      assert.equal(chatState.messages[0].role, 'user')
      assert.equal(chatState.messages[0].text, '帮我提炼这两条对话的核心差异')
      assert.equal(chatState.messages[0].sourceCount, 2)
      assert.equal(chatState.messages[1].role, 'assistant')
      assert.match(chatState.messages[1].reasoning, /internal chain of thought/)
      assert.equal(chatState.messages[1].tools[0].name, 'read_file')
      assert.equal(chatState.messages[1].durationMs, 1400)
      assert.ok(!chatState.messages.some(m => /<system-reminder>|Time sampled while preparing|internal chain of thought/.test(m.text)))
      assert.equal(chatState.messages[2].text, '再给出三条落地步骤')

      const cancelRes = await fetch(`${base}/api/chat/cancel`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId: chatSend1.sessionId }),
      })
      assert.equal(cancelRes.status, 200)
      assert.equal((await cancelRes.json()).ok, true)
      assert.equal(host.chatSessions.get(chatSend1.sessionId)?.cancelled, true)

      // 3b. Live assistant-stream frames update GET /api/chat/state before assistant/message commits
      const streamSid = chatSend1.sessionId
      host.emit('agent/assistant-stream', { agent: { session: { id: streamSid } }, frame: { type: 'start' } })
      host.emit('agent/assistant-stream', { agent: { session: { id: streamSid } }, frame: { type: 'chunk', chunk: { type: 'reasoning-delta', text: '先分析两条上下文差异…' } } })
      host.emit('agent/assistant-stream', { agent: { session: { id: streamSid } }, frame: { type: 'chunk', chunk: { type: 'text-delta', text: '正在结合两条上下文' } } })
      host.emit('agent/assistant-stream', { agent: { session: { id: streamSid } }, frame: { type: 'chunk', chunk: { type: 'text-delta', text: '流式推理中…' } } })

      const liveStreamRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(streamSid)}`)
      assert.equal(liveStreamRes.status, 200)
      const liveStreamState = await liveStreamRes.json()
      assert.equal(liveStreamState.running, true)
      const lastLiveMsg = liveStreamState.messages[liveStreamState.messages.length - 1]
      assert.equal(lastLiveMsg.role, 'assistant')
      assert.equal(lastLiveMsg.streaming, true)
      assert.equal(lastLiveMsg.reasoning, '先分析两条上下文差异…')
      assert.equal(lastLiveMsg.text, '正在结合两条上下文流式推理中…')

      host.emit('agent/assistant-stream', { agent: { session: { id: streamSid } }, frame: { type: 'end' } })
      const streamSession = host.chatSessions.get(streamSid)
      streamSession.events.push({
        seq: streamSession.events.length + 1,
        type: 'assistant/message',
        data: { message: { id: 'a-stream-committed', content: [{ type: 'reasoning', text: 'hidden think' }, { type: 'text', text: '正在结合两条上下文流式推理中…' }] } },
      })
      const postEndRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(streamSid)}`)
      assert.equal(postEndRes.status, 200)
      const postEndState = await postEndRes.json()
      assert.equal(postEndState.messages.filter(m => m.streaming).length, 0)
      assert.equal(postEndState.messages[postEndState.messages.length - 1].text, '正在结合两条上下文流式推理中…')

      // 3c. Disk session_projcache fallback when live/controller events are unavailable
      const fallbackSid = 'session-projcache-fallback-1'
      const projCacheDir = path.join(tmpDir, 'dsh-home', 'storages', 'session_projcache', 'sessions')
      fs.mkdirSync(projCacheDir, { recursive: true })
      fs.writeFileSync(path.join(projCacheDir, `${fallbackSid}.json`), JSON.stringify({
        version: 7,
        record: {
          rows: {
            turnBoundary: { val: { openTurnStartSeq: null } },
            turnOutline: {
              val: {
                turns: [
                  {
                    turn: 1,
                    seq: 5,
                    prompt: '[跨会话神经串接 · 共 2 条来源对话]\n\n基于以上跨会话上下文，请继续处理：\n你好，这是缓存测试',
                    response: '已收到缓存回退回复！',
                  },
                ],
              },
            },
          },
        },
      }))
      const fallbackRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(fallbackSid)}`)
      assert.equal(fallbackRes.status, 200)
      const fallbackState = await fallbackRes.json()
      assert.equal(fallbackState.ok, true)
      assert.equal(fallbackState.running, false)
      assert.equal(fallbackState.messages.length, 2)
      assert.equal(fallbackState.messages[0].role, 'user')
      assert.equal(fallbackState.messages[0].text, '你好，这是缓存测试')
      assert.equal(fallbackState.messages[1].role, 'assistant')
      assert.equal(fallbackState.messages[1].text, '已收到缓存回退回复！')

      // 3d. Historical bridged session without in-memory chatMeta reconstructs bridged sources from events
      const histSid = 'session-historical-restart-1'
      host.chatSessions.set(histSid, {
        cwd: '',
        workspaceId: '',
        title: '神经串接 · 历史复现',
        cancelled: false,
        suppressHistory: false,
        events: [
          { seq: 1, type: 'turn/start', data: {} },
          {
            seq: 2,
            type: 'user/message',
            data: {
              id: 'u-hist',
              source: { kind: 'user' },
              content: [{
                type: 'text',
                text: '[跨会话神经串接 · 共 2 条来源对话]\n\n### 对话 1: 《马鞍山天气》 (工作区: Project1, ID: session-w1)\n\n### 对话 2: 《C盘分析》 (工作区: Project0, ID: session-w2)\n\n基于以上跨会话上下文，请继续处理：\n帮我继续总结',
              }],
            },
          },
          { seq: 3, type: 'assistant/message', data: { message: { id: 'a-hist', content: [{ type: 'text', text: '历史对话已恢复！' }] } } },
          { seq: 4, type: 'turn/end', data: {} },
        ],
      })
      const histRes = await fetch(`${base}/api/chat/state?sessionId=${encodeURIComponent(histSid)}`)
      assert.equal(histRes.status, 200)
      const histState = await histRes.json()
      assert.equal(histState.sources.length, 2)
      assert.equal(histState.sources[0].sessionId, 'session-w1')
      assert.equal(histState.sources[0].workspace, 'Project1')
      assert.equal(histState.sources[1].sessionId, 'session-w2')
      assert.equal(histState.messages[0].text, '帮我继续总结')
      assert.equal(histState.messages[1].text, '历史对话已恢复！')
    } finally {
      await new Promise(resolve => server.close(resolve))
    }

    // 4. Evaluate client.js in vm sandbox and test slot registrations + composer bridge
    const clientCode = fs.readFileSync(path.join(PLUGIN_ROOT, 'client.js'), 'utf8')
    assert.ok(!clientCode.includes('<iframe') && !clientCode.includes('createElement("iframe"'), 'client.js must not use iframe')
    let loadedEntry = null
    const mockWindow = {
      __ModuleLoader__: {
        load(entry) {
          loadedEntry = entry
        },
      },
    }
    vm.runInNewContext(clientCode, {
      window: mockWindow,
      console,
    })
    assert.ok(loadedEntry)
    assert.equal(loadedEntry.id, 'dsh-neural-studio')

    const mockReact = {
      Fragment: Symbol.for('react.fragment'),
      Component: class MockComponent {
        constructor(props) { this.props = props }
      },
      createElement: (type, props, ...children) => ({ type, props, children }),
      useRef: init => ({ current: init }),
      useState: init => [typeof init === 'function' ? init() : init, () => {}],
      useEffect: () => {},
      useLayoutEffect: () => {},
      useCallback: fn => fn,
      useMemo: fn => fn(),
    }
    const clientExports = loadedEntry.factory((id) => {
      if (id === 'react') return mockReact
      throw new Error(`Unexpected require: ${id}`)
    })
    assert.equal(clientExports.name, 'dsh-neural-studio')
    assert.deepEqual([...clientExports.inject], ['slots'])

    const injectedSlots = []
    const registeredSlots = []
    const injectedServices = []
    const shellDrafts = new Map()
    const openedSessions = []

    clientExports.apply({
      inject(deps, fn) {
        injectedServices.push([...deps])
        return fn({
          sessions: {
            open(id) { openedSessions.push(`sessions:${id}`) },
          },
          uiWorkspace: {
            openSession(id) { openedSessions.push(id) },
            selection: { getSnapshot: () => ({ sessionId: 'session-active' }) },
          },
          conversation: {
            input: {
              shell(id) {
                return {
                  setDraft(txt) { shellDrafts.set(id, txt) },
                  persistDraft() {},
                }
              },
            },
          },
        })
      },
      slots: {
        inject(slotName, fn) {
          injectedSlots.push(slotName)
          return fn()
        },
        register(meta, component) {
          registeredSlots.push({ meta, component })
          return () => {}
        },
      },
    })

    assert.equal(injectedServices.length, 1)
    assert.deepEqual(injectedServices[0], ['sessions', 'uiWorkspace', 'conversation'])
    assert.deepEqual(injectedSlots, [
      'sidebar.panellist',
      'main',
    ])
    assert.equal(registeredSlots.length, 2)

    const dispatchRes = await clientExports.__test.dispatchToSession({
      targetSessionId: 'session-target-1',
      prompt: 'Cross-session combined context prompt',
    })
    assert.equal(dispatchRes.ok, true)
    assert.equal(dispatchRes.via, 'dsh')
    assert.equal(shellDrafts.get('session-target-1'), 'Cross-session combined context prompt')
    assert.deepEqual(openedSessions, ['session-target-1'])

    const frameTree = clientExports.__test.NeuralStudioFrame({})
    assert.equal(frameTree.type, 'div')
    assert.equal(frameTree.props.className, 'ns-wrap')

    const mdTree = clientExports.__test.RichMarkdown({
      text: [
        '### 结论汇总',
        '**Project1** 与 *Project4* 的内容 ~~旧版~~ 含有 `inline` 与 [链接](https://example.com) 还有 **含 `code` 的粗体**。',
        '',
        '| 列1 | 列2 |',
        '| --- | --- |',
        '| **值A** | *值B* |',
        '',
        '```ts',
        'const ok = true',
        '```',
      ].join('\n'),
    })
    assert.equal(mdTree.type, 'div')
    assert.equal(mdTree.props.className, 'md-root')
    assert.ok(Array.isArray(mdTree.props.children) && mdTree.props.children.length >= 4)

    const calls = []
    const bridgeResult = clientExports.__test.insertIntoComposer(
      {
        captureInsertion() {
          calls.push('capture')
          return { start: 0, end: 0 }
        },
        insertText(text, span) {
          calls.push(['insert', text, span])
          return true
        },
        persistDraft() {
          calls.push('persist')
        },
      },
      'Test neural prompt',
    )
    assert.equal(bridgeResult.ok, true)
    assert.equal(bridgeResult.via, 'dsh')
    assert.equal(calls[0], 'capture')
    assert.deepEqual(calls[1], ['insert', 'Test neural prompt', { start: 0, end: 0 }])
    assert.equal(calls[2], 'persist')

    // 5. Verify clean disposal
    host.ctx.disposeAll()
    assert.equal(host.tools.size, 0)
    assert.equal(host.routes.length, 0)
    assert.equal(host.skills.size, 0)
    assert.equal(host.commands.size, 0)
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('dsh workspace filtering excludes subagents, archived sessions, keeps unattached in 未分组, and auto-refreshes', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-neural-ws-filter-'))
  try {
    const dshHome = path.join(tmpDir, 'dsh-home')
    const dataDir = path.join(tmpDir, 'data')
    const storagesDir = path.join(dshHome, 'storages')
    const cacheDir = path.join(storagesDir, 'session_projcache', 'sessions')
    fs.mkdirSync(cacheDir, { recursive: true })

    const wsFile = path.join(storagesDir, 'workspace.json')
    const writeWorkspaceJson = (sessionIds) => {
      fs.writeFileSync(wsFile, JSON.stringify({
        unit: { name: 'workspace', version: 2 },
        global: {
          initialized: true,
          workspaceIds: ['ws-1'],
          archivedSessionIds: ['session-archived'],
          pinnedSessionIds: [],
        },
        tables: {
          workspaces: {
            'ws-1': {
              path: 'D:\\Projects\\Project1',
              title: 'Project1',
              sessionIds,
            },
          },
        },
      }))
    }

    const writeSessionCache = (fileName, { title, cwd = 'D:\\Projects\\Project1', subagent = null, blank = false, prompt = 'hello', response = 'world', mtimeMs }) => {
      const p = path.join(cacheDir, `${fileName}.json`)
      fs.writeFileSync(p, JSON.stringify({
        version: 7,
        record: {
          identity: { createdAt: mtimeMs - 1000, cwd },
          rows: {
            title: { val: title },
            workingDirectory: { val: cwd },
            subagent: { val: subagent ?? {} },
            sessionListMetadata: { val: { blank, lastPromptAt: blank ? null : mtimeMs } },
            sessionStats: { val: { turns: blank ? 0 : 1, steps: 2 } },
            turnOutline: { val: { turns: blank ? [] : [{ turn: 1, seq: 5, prompt, response }] } },
          },
        },
      }))
      fs.utimesSync(p, mtimeMs / 1000, mtimeMs / 1000)
    }

    const now = Date.now()
    writeWorkspaceJson(['session-a', 'session-archived'])
    writeSessionCache('session-a', { title: 'Visible Session A', mtimeMs: now - 5000 })
    writeSessionCache('session-archived', { title: 'Archived Session', mtimeMs: now - 4000 })
    writeSessionCache('subagent-worker-1', {
      title: 'Exam subagent worker',
      subagent: { identity: { mode: 'continuable', label: 'Batch 1', seq: 0 } },
      mtimeMs: now - 3000,
    })
    writeSessionCache('session-blank', { title: null, blank: true, mtimeMs: now - 2000 })
    writeSessionCache('session-unattached', { title: 'Unattached Session', mtimeMs: now - 1000 })

    const engine = new NeuralEngine({ mode: 'real', dataDir, dshHome })
    engine.rebuild()
    const ws1 = engine.workspacesPayload()
    const p1 = ws1.branches.find(b => b.name === 'Project1')
    const ungrouped = ws1.branches.find(b => b.name === '未分组')
    assert.ok(p1, 'Project1 branch must exist')
    assert.equal(p1.count, 1)
    assert.equal(p1.sessions[0].sessionId, 'session-a')
    assert.ok(ungrouped, '未分组 branch must exist for unattached session')
    assert.equal(ungrouped.count, 1)
    assert.equal(ungrouped.sessions[0].sessionId, 'session-unattached')
    assert.equal(ws1.sessions.length, 2)

    // Add a brand-new session + register in workspace.json and verify refreshIfStale picks it up automatically
    writeSessionCache('session-new', { title: 'Brand New Session', mtimeMs: now + 5000 })
    writeWorkspaceJson(['session-a', 'session-archived', 'session-new'])
    engine.refreshIfStale()
    const ws2 = engine.workspacesPayload()
    const p1After = ws2.branches.find(b => b.name === 'Project1')
    assert.equal(p1After.count, 2)
    assert.ok(p1After.sessions.some(s => s.sessionId === 'session-new'))
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('workspacesPayload collapses workspaces > 8 into ws:other with two-level subWorkspaces preserving real names', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-neural-other-subws-'))
  try {
    const dshHome = path.join(tmpDir, 'dsh-home')
    const dataDir = path.join(tmpDir, 'data')
    const storagesDir = path.join(dshHome, 'storages')
    const cacheDir = path.join(storagesDir, 'session_projcache', 'sessions')
    fs.mkdirSync(cacheDir, { recursive: true })

    const workspacesTable = {}
    const workspaceIds = []
    const baseTime = Date.now()

    for (let idx = 1; idx <= 10; idx++) {
      const wsId = `ws-${idx}`
      const title = `Project${idx}`
      const cwd = `D:\\Projects\\${title}`
      const sid = `session-${idx}`
      workspaceIds.push(wsId)
      workspacesTable[wsId] = { path: cwd, title, sessionIds: [sid] }

      const p = path.join(cacheDir, `${sid}.json`)
      const mtimeMs = baseTime - idx * 2000
      fs.writeFileSync(p, JSON.stringify({
        version: 7,
        record: {
          identity: { createdAt: mtimeMs - 1000, cwd },
          rows: {
            title: { val: `Session inside ${title}` },
            workingDirectory: { val: cwd },
            subagent: { val: {} },
            sessionListMetadata: { val: { blank: false, lastPromptAt: mtimeMs } },
            sessionStats: { val: { turns: 1, steps: 2 } },
            turnOutline: { val: { turns: [{ turn: 1, seq: 3, prompt: 'hi', response: 'ok' }] } },
          },
        },
      }))
      fs.utimesSync(p, mtimeMs / 1000, mtimeMs / 1000)
    }

    fs.writeFileSync(path.join(storagesDir, 'workspace.json'), JSON.stringify({
      unit: { name: 'workspace', version: 2 },
      global: { initialized: true, workspaceIds, archivedSessionIds: [], pinnedSessionIds: [] },
      tables: { workspaces: workspacesTable },
    }))

    const engine = new NeuralEngine({ mode: 'real', dataDir, dshHome })
    engine.rebuild()
    const payload = engine.workspacesPayload()

    assert.equal(payload.branches.length, 8)
    const other = payload.branches[7]
    assert.equal(other.id, 'ws:other')
    assert.equal(other.name, '其他工作区')
    assert.ok(Array.isArray(other.subWorkspaces))
    assert.equal(other.subWorkspaces.length, 3)
    assert.deepEqual(other.subWorkspaces.map(sw => sw.name), ['Project8', 'Project9', 'Project10'])
    for (const sw of other.subWorkspaces) {
      assert.equal(sw.sessions.length, 1)
      assert.equal(sw.sessions[0].workspace, sw.name)
      assert.equal(sw.sessions[0].branchId, 'ws:other')
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('3-layer full-memory buildBridgePrompt and neural_read_session_turns preserve early and middle turns', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-neural-memory-'))
  try {
    const dataDir = path.join(tmpDir, 'data')
    const dshHome = path.join(tmpDir, 'dsh')
    const projectsRoot = path.join(dshHome, 'projects')
    const cacheDir = path.join(dshHome, 'storages', 'session_projcache', 'sessions')
    fs.mkdirSync(projectsRoot, { recursive: true })
    fs.mkdirSync(cacheDir, { recursive: true })

    const wsCwd = 'D:\\Projects\\LongMemory'
    const now = Date.now()
    fs.writeFileSync(path.join(dshHome, 'storages', 'workspace.json'), JSON.stringify({
      unit: { name: 'workspace', version: 2 },
      global: { initialized: true, workspaceIds: ['ws-mem'], archivedSessionIds: [], pinnedSessionIds: [] },
      tables: {
        workspaces: {
          'ws-mem': { path: wsCwd, title: 'LongMemory', sessionIds: ['session-medium', 'session-huge'] },
        },
      },
    }))

    // Medium 8-turn session (should be 100% lossless)
    const medTurns = Array.from({ length: 8 }, (_, idx) => ({
      turn: idx + 1,
      seq: (idx + 1) * 2,
      prompt: `第${idx + 1}轮需求：设置规则 MED_KEY_${idx + 1}`,
      response: `已确认规则 MED_KEY_${idx + 1}，状态正常。`,
    }))
    fs.writeFileSync(path.join(cacheDir, 'session-medium.json'), JSON.stringify({
      version: 7,
      record: {
        identity: { createdAt: now - 10000, cwd: wsCwd },
        rows: {
          title: { val: '中等 8 轮完整记忆测试' },
          workingDirectory: { val: wsCwd },
          subagent: { val: {} },
          sessionListMetadata: { val: { blank: false, lastPromptAt: now - 5000 } },
          sessionStats: { val: { turns: 8, steps: 16 } },
          turnOutline: { val: { turns: medTurns } },
        },
      },
    }))

    // Huge 16-turn session exceeding 48000-char single-session budget (should trigger tiered preservation)
    const hugeEvents = []
    for (let i = 1; i <= 16; i++) {
      const filler = `DETAIL_BLOCK_${i}_`.repeat(260)
      hugeEvents.push({
        type: 'user/message',
        data: { id: `u-${i}`, content: [{ type: 'text', text: `第${i}轮指令 TOKEN_TURN_${i}：${filler.slice(0, 120)}` }] },
      })
      hugeEvents.push({
        type: 'assistant/message',
        data: { id: `a-${i}`, content: [{ type: 'text', text: `第${i}轮答复 ANSWER_TURN_${i}：${filler}` }] },
      })
    }
    const hugeOutline = hugeEvents
      .filter(e => e.type === 'user/message')
      .map((e, idx) => ({
        turn: idx + 1,
        seq: (idx + 1) * 2,
        prompt: e.data.content[0].text,
        response: hugeEvents[idx * 2 + 1].data.content[0].text,
      }))
    fs.writeFileSync(path.join(cacheDir, 'session-huge.json'), JSON.stringify({
      version: 7,
      record: {
        identity: { createdAt: now - 20000, cwd: wsCwd },
        rows: {
          title: { val: '超长 16 轮分层记忆测试' },
          workingDirectory: { val: wsCwd },
          subagent: { val: {} },
          sessionListMetadata: { val: { blank: false, lastPromptAt: now - 2000 } },
          sessionStats: { val: { turns: 16, steps: 32 } },
          turnOutline: { val: { turns: hugeOutline.slice(-4) } },
        },
      },
    }))

    const host = createMockCordisHost(projectsRoot)
    host.chatSessions.set('session-huge', {
      id: 'session-huge',
      events: hugeEvents,
    })

    apply(host.ctx, {
      mode: 'real',
      dataDir,
      dshHome,
      allowlist: [projectsRoot, path.join(dshHome, 'storages')],
    })

    // 1. Verify lossless injection for 8-turn medium session (> old 4-turn cutoff)
    const bridgeMedium = await (async () => {
      const route = host.routes.find(r => r.path === '/neural-studio')
      let captured = null
      const req = new Readable({ read() { this.push(JSON.stringify({ sessionIds: ['session-medium'], question: '全部汇总' })); this.push(null) } })
      req.method = 'POST'
      req.url = '/neural-studio/api/bridge'
      req.headers = { 'content-type': 'application/json' }
      const res = {
        statusCode: 200,
        headers: {},
        writeHead(code, h) { this.statusCode = code; this.headers = h || {} },
        end(chunk) { captured = JSON.parse(String(chunk || '{}')) },
      }
      await route.handler(req, res)
      return captured
    })()

    assert.equal(bridgeMedium.ok, true)
    assert.equal(bridgeMedium.hasCompressed, false)
    assert.match(bridgeMedium.prompt, /共 8 轮 · 已全量注入/)
    assert.match(bridgeMedium.prompt, /MED_KEY_1/)
    assert.match(bridgeMedium.prompt, /MED_KEY_5/)
    assert.match(bridgeMedium.prompt, /MED_KEY_8/)

    // 2. Verify tiered preservation + neural_read_session_turns hint for huge 16-turn session
    const bridgeHuge = await (async () => {
      const route = host.routes.find(r => r.path === '/neural-studio')
      let captured = null
      const req = new Readable({ read() { this.push(JSON.stringify({ sessionIds: ['session-huge'], question: '回溯早期规则' })); this.push(null) } })
      req.method = 'POST'
      req.url = '/neural-studio/api/bridge'
      req.headers = { 'content-type': 'application/json' }
      const res = {
        statusCode: 200,
        headers: {},
        writeHead(code, h) { this.statusCode = code; this.headers = h || {} },
        end(chunk) { captured = JSON.parse(String(chunk || '{}')) },
      }
      await route.handler(req, res)
      return captured
    })()

    assert.equal(bridgeHuge.ok, true)
    assert.equal(bridgeHuge.hasCompressed, true)
    assert.match(bridgeHuge.prompt, /已分层保留：首轮 \+ 中段目录 \+ 近期原文/)
    assert.match(bridgeHuge.prompt, /neural_read_session_turns/)
    assert.match(bridgeHuge.prompt, /TOKEN_TURN_1/)
    assert.match(bridgeHuge.prompt, /\[中段全轮次目录/)
    assert.match(bridgeHuge.prompt, /第 7 轮:/)
    assert.match(bridgeHuge.prompt, /ANSWER_TURN_16/)

    // 3. Verify AI tool neural_read_session_turns retrieves early/middle verbatim turns by range & query
    const turnTool = host.tools.get('neural_read_session_turns')
    assert.ok(turnTool)
    const rangeRes = await turnTool.execute({ sessionId: 'session-huge', startTurn: 6, endTurn: 7 })
    assert.equal(rangeRes.ok, true)
    assert.equal(rangeRes.totalTurns, 16)
    assert.equal(rangeRes.returnedCount, 2)
    assert.deepEqual(rangeRes.turns.map(t => t.turn), [6, 7])
    assert.match(rangeRes.turns[1].response, /ANSWER_TURN_7/)

    const queryRes = await turnTool.execute({ sessionId: 'session-huge', query: 'ANSWER_TURN_4' })
    assert.equal(queryRes.ok, true)
    assert.equal(queryRes.returnedCount, 1)
    assert.equal(queryRes.turns[0].turn, 4)

    host.ctx.disposeAll()
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
})
