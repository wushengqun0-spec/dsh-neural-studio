/** HTTP surface. Everything is JSON over 127.0.0.1; no auth because nothing leaves loopback. */

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { FastifyInstance } from 'fastify'
import type { PanelStore, PanelMode } from './store.ts'
import { MODULE_ORDER, moduleMeta } from './graph/build.ts'
import type { ContentItem, ModuleId } from './types.ts'
import { getDeepSeekBalance } from './balance.ts'

export function registerRoutes(app: FastifyInstance, store: PanelStore): void {
  app.get<{ Querystring: { refresh?: string } }>('/api/balance', async request =>
    await getDeepSeekBalance({
      dshHome: store.config.sources.dsh.home,
      force: request.query.refresh === '1',
    }))

  app.get('/api/health', async () => ({
    ok: true,
    mode: store.currentMode,
    rev: store.current.rev,
    elapsedMs: store.current.elapsedMs,
    stats: store.current.stats,
    focus: store.currentFocus,
    sources: store.current.sources,
    warnings: store.current.warnings,
    guard: store.guard.stats(),
    lastError: store.lastError,
  }))

  app.get('/api/graph', async () => store.listPayload())

  app.get('/api/meta', async () => ({
    modules: MODULE_ORDER.map(id => ({ id, ...moduleMeta(id) })),
    config: {
      dshHome: store.config.sources.dsh.home,
      markdownRoots: store.config.sources.markdown.roots,
      ingested: store.config.sources.ingested.dir,
      deep: store.config.sources.dsh.deep,
    },
  }))

  app.get<{ Querystring: { module?: string; q?: string; limit?: string; offset?: string } }>('/api/items', async request => {
    const { module, q } = request.query
    const limit = Math.min(Number(request.query.limit ?? 200) || 200, 500)
    const offset = Math.max(Number(request.query.offset ?? 0) || 0, 0)
    const needle = (q ?? '').trim().toLowerCase()
    let rows = store.current.items
    if (module) rows = rows.filter(item => item.module === module)
    if (needle) {
      rows = rows.filter(item =>
        item.title.toLowerCase().includes(needle)
        || item.excerpt.toLowerCase().includes(needle)
        || item.tags.some(tag => tag.toLowerCase().includes(needle)))
    }
    return { total: rows.length, offset, limit, items: rows.slice(offset, offset + limit).map(item => ({ ...item, body: undefined })) }
  })

  app.get<{ Params: { id: string } }>('/api/item/:id', async (request, reply) => {
    const id = decodeURIComponent(request.params.id)
    const detail = store.detail(id)
    if (!detail) return reply.code(404).send({ error: 'not-found', id })
    return detail
  })

  app.get('/api/audit', async () => store.guard.stats())

  app.post<{ Body: { mode?: string } }>('/api/mode', async (request, reply) => {
    const mode = request.body?.mode
    if (mode !== 'mock' && mode !== 'real') return reply.code(400).send({ error: 'mode must be mock or real' })
    const graph = await store.setMode(mode as PanelMode)
    return { ok: true, mode: graph.mode, rev: graph.rev, stats: graph.stats }
  })

  app.post('/api/reindex', async () => {
    const graph = await store.rebuild('api')
    return { ok: true, rev: graph.rev, stats: graph.stats, elapsedMs: graph.elapsedMs, warnings: graph.warnings }
  })

  app.post('/api/focus/random', async () => {
    const focus = store.pickFocus('random')
    return { ok: Boolean(focus), focus }
  })

  app.post<{ Body: { id?: string } }>('/api/focus', async (request, reply) => {
    const id = request.body?.id
    if (!id) return reply.code(400).send({ error: 'id is required' })
    const focus = store.setFocus(id)
    if (!focus) return reply.code(404).send({ error: 'not-found', id })
    return { ok: true, focus }
  })

  app.post<{ Body: { query?: string; itemId?: string } }>('/api/ask', async (request) => {
    const query = (request.body?.query ?? '').trim()
    const itemId = request.body?.itemId?.trim()
    const graph = store.current

    const degreeMap = new Map<string, number>()
    for (const edge of graph.edges) {
      degreeMap.set(edge.from, (degreeMap.get(edge.from) ?? 0) + edge.weight)
      degreeMap.set(edge.to, (degreeMap.get(edge.to) ?? 0) + edge.weight)
    }
    const toAskItem = (item: ContentItem) => ({
      id: item.id,
      title: item.title,
      module: item.module,
      degree: degreeMap.get(item.id) ?? 0,
      subtitle: item.subtitle,
    })

    if (itemId) {
      const detail = store.detail(itemId)
      if (!detail) {
        return {
          ok: false,
          query,
          heading: '未找到指定节点',
          subheading: itemId,
          summary: '该内容可能已被移除或尚未索引。',
          items: [],
          concepts: [],
          generatedAt: Date.now(),
        }
      }
      const lower = query.toLowerCase()
      const matchedRelated = lower
        ? detail.related.filter(r =>
            r.title.toLowerCase().includes(lower)
            || r.shared.some(s => s.toLowerCase().includes(lower)),
          )
        : detail.related
      const shownRelated = (matchedRelated.length > 0 ? matchedRelated : detail.related).slice(0, 6)
      const matchedConcepts = lower
        ? detail.conceptNodes.filter(c => c.label.toLowerCase().includes(lower))
        : detail.conceptNodes
      const shownConcepts = (matchedConcepts.length > 0 ? matchedConcepts : detail.conceptNodes).slice(0, 8)
      const relatedItems = shownRelated
        .map(r => graph.items.find(item => item.id === r.id))
        .filter((item): item is ContentItem => Boolean(item))
        .map(toAskItem)

      const snippet = detail.excerpt || (detail.body ?? '').slice(0, 140)
      const summary = query
        ? `针对「${detail.title}」分析“${query}”：该节点共连接 ${detail.degree} 条关系，核心概念涵盖 ${detail.concepts.slice(0, 5).join('、') || '暂无'}。${snippet ? `摘要：${snippet}` : ''}`
        : `「${detail.title}」当前共产生 ${detail.degree} 次图谱共振，并与 ${detail.related.length} 条相关内容共享概念。`

      return {
        ok: true,
        query,
        heading: `节点诊断 · ${detail.title}`,
        subheading: `${moduleMeta(detail.module).cn} · 关联度 ${detail.degree}`,
        summary,
        items: relatedItems,
        concepts: shownConcepts.map(c => ({ id: c.id, label: c.label, count: c.count })),
        generatedAt: Date.now(),
      }
    }

    if (query === '最核心的内容' || query === '我的图谱' || query === '') {
      const topItems = graph.topConnected
        .slice(0, 8)
        .map(entry => {
          const item = graph.items.find(i => i.id === entry.id)
          return {
            id: entry.id,
            title: entry.title,
            module: entry.module,
            degree: entry.degree,
            subtitle: item?.subtitle ?? '',
          }
        })
      return {
        ok: true,
        query: query || '我的图谱',
        heading: query === '最核心的内容' ? '图谱核心枢纽分析' : '知识图谱全局概览',
        subheading: '连接最密的内容 · MOST CONNECTED',
        summary: `当前图谱共包含 ${graph.stats.nodes} 个内容节点、${graph.stats.concepts} 个概念节点、${graph.stats.links} 条连接与 ${graph.stats.mutual} 处双向共振。`,
        items: topItems,
        concepts: graph.topConcepts.slice(0, 12),
        generatedAt: Date.now(),
      }
    }

    if (query === '表现最好的内容') {
      const ranked = [...graph.items]
        .map(item => {
          const deg = degreeMap.get(item.id) ?? 0
          const score = (item.metrics.chars ?? 0) / 200 + (item.metrics.turns ?? 0) * 3 + deg * 5
          return { item, score }
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map(entry => toAskItem(entry.item))
      return {
        ok: true,
        query,
        heading: '高价值与高密度内容',
        subheading: '表现最好的内容 · TOP PERFORMING',
        summary: `综合文本深度、会话轮次与概念共振度，为你筛选出最具复用价值的 ${ranked.length} 条内容。`,
        items: ranked,
        concepts: graph.topConcepts.slice(0, 10),
        generatedAt: Date.now(),
      }
    }

    if (query === '下一步做什么') {
      const workConcepts = new Set(
        graph.items.filter(item => item.module === 'works').flatMap(item => item.concepts.map(c => c.toLowerCase())),
      )
      const candidates = graph.items
        .filter(item => item.module === 'drafts' || item.module === 'ideas')
        .map(item => {
          const overlap = item.concepts.filter(c => workConcepts.has(c.toLowerCase())).length
          return { item, overlap, deg: degreeMap.get(item.id) ?? 0 }
        })
        .sort((a, b) => b.overlap - a.overlap || b.deg - a.deg)
        .slice(0, 8)
        .map(entry => toAskItem(entry.item))
      const fallback = candidates.length > 0 ? candidates : graph.items.slice(0, 6).map(toAskItem)
      return {
        ok: true,
        query,
        heading: '下一步推进建议',
        subheading: '可优先转化的草稿与选题 · NEXT ACTIONS',
        summary: candidates.length > 0
          ? `检测到 ${candidates.length} 条草稿/选题与已有成品共享核心概念，建议优先完善并输出为作品。`
          : `当前有 ${graph.stats.unexplored} 处未探索概念边界，建议补充双链或新建主题笔记。`,
        items: fallback,
        concepts: graph.unexploredConcepts.slice(0, 10),
        generatedAt: Date.now(),
      }
    }

    if (query === '未被连接的笔记') {
      const isolated = graph.items
        .filter(item => (degreeMap.get(item.id) ?? 0) <= 1)
        .slice(0, 8)
        .map(toAskItem)
      return {
        ok: true,
        query,
        heading: '孤立节点与探索边界',
        subheading: '未被连接的笔记 · UNEXPLORED FRONTIER',
        summary: `当前共有 ${isolated.length} 条低连接度节点和 ${graph.unexploredConcepts.length} 个边缘概念，补充 [[双链]] 或标签即可激活共振。`,
        items: isolated,
        concepts: graph.unexploredConcepts.slice(0, 12),
        generatedAt: Date.now(),
      }
    }

    const lower = query.toLowerCase()
    const matchedItems = graph.items
      .filter(item =>
        item.title.toLowerCase().includes(lower)
        || item.subtitle.toLowerCase().includes(lower)
        || item.excerpt.toLowerCase().includes(lower)
        || item.tags.some(t => t.toLowerCase().includes(lower))
        || item.concepts.some(c => c.toLowerCase().includes(lower)),
      )
      .slice(0, 10)
      .map(toAskItem)
    const matchedConcepts = graph.concepts
      .filter(c => c.label.toLowerCase().includes(lower))
      .slice(0, 12)
      .map(c => ({ id: c.id, label: c.label, count: c.count }))

    return {
      ok: true,
      query,
      heading: `检索分析 · “${query}”`,
      subheading: `匹配 ${matchedItems.length} 条内容 · ${matchedConcepts.length} 个概念`,
      summary: matchedItems.length > 0
        ? `在知识图谱中定位到 ${matchedItems.length} 个相关内容节点，点击任意卡片可展开其所属神经分支与详情。`
        : `未找到直接包含“${query}”的节点，已为你列出最接近的高频概念供延伸探索。`,
      items: matchedItems,
      concepts: matchedConcepts.length > 0 ? matchedConcepts : graph.topConcepts.slice(0, 8),
      generatedAt: Date.now(),
    }
  })

  app.post<{ Body: { title?: string; module?: string; tags?: string[]; body?: string } }>('/api/items', async (request, reply) => {
    const title = (request.body?.title ?? '').trim()
    if (!title) return reply.code(400).send({ error: 'title is required' })
    const allowedModules: ModuleId[] = ['works', 'drafts', 'ideas', 'methods']
    const requestedModule = (request.body?.module ?? 'drafts') as ModuleId
    const module: ModuleId = allowedModules.includes(requestedModule) ? requestedModule : 'drafts'
    const tags = Array.isArray(request.body?.tags)
      ? request.body.tags.map(t => String(t).trim().replace(/^#/, '')).filter(Boolean).slice(0, 12)
      : []
    const body = (request.body?.body ?? '').trim() || `# ${title}\n\n`

    const ingestedDir = store.config.sources.ingested.dir
    mkdirSync(ingestedDir, { recursive: true })
    const safeSlug = title
      .replace(/[\\/:*?"<>|\s]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'note'
    const filename = `${Date.now()}-${safeSlug}.md`
    const filePath = join(ingestedDir, filename)
    const createdIso = new Date().toISOString()
    const yamlTags = tags.length > 0 ? `[${tags.map(t => JSON.stringify(t)).join(', ')}]` : '[]'
    const content = [
      '---',
      `title: ${JSON.stringify(title)}`,
      `type: ${module}`,
      `module: ${module}`,
      `tags: ${yamlTags}`,
      `created: ${createdIso}`,
      '---',
      '',
      body,
      '',
    ].join('\n')
    writeFileSync(filePath, content, 'utf8')

    if (store.currentMode === 'mock') {
      await store.setMode('real')
    } else {
      await store.rebuild('create')
    }
    return { ok: true, graph: store.listPayload() }
  })

  app.get('/', async (_request, reply) => {
    reply.type('text/html; charset=utf-8')
    const graph = store.current
    return `<!doctype html><meta charset="utf-8"><title>neural-panel sidecar</title>
<style>body{background:#0d0e11;color:#d7d7de;font:13px/1.7 ui-monospace,monospace;padding:32px}
b{color:#ffcf9a}.k{color:#8fe3ff}td{padding:2px 14px 2px 0}</style>
<h2>neural-panel · sidecar 运行中</h2>
<p>模式 <b>${graph.mode}</b> ｜ 内容节点 ${graph.stats.nodes} ｜ 概念 ${graph.stats.concepts} ｜ 关联 ${graph.stats.links} ｜ 共振 ${graph.stats.mutual} ｜ 未探索 ${graph.stats.unexplored} ｜ 构建 ${graph.elapsedMs}ms</p>
<p>本次随机焦点：<b>${graph.focus ? `${graph.focus.title}（${graph.focus.module}）` : '无'}</b></p>
<p class="k">Phase 2 的 3D 面板会挂到这里；现在先看接口：</p>
<table>
<tr><td>GET</td><td>/api/health</td></tr>
<tr><td>GET</td><td>/api/graph</td></tr>
<tr><td>GET</td><td>/api/items?module=works&amp;q=&amp;limit=</td></tr>
<tr><td>GET</td><td>/api/item/:id</td></tr>
<tr><td>POST</td><td>/api/mode {mode:"mock"|"real"}</td></tr>
<tr><td>POST</td><td>/api/focus/random</td></tr>
<tr><td>POST</td><td>/api/focus {id}</td></tr>
<tr><td>POST</td><td>/api/reindex</td></tr>
<tr><td>WS</td><td>/ws</td></tr>
</table>`
  })
}
