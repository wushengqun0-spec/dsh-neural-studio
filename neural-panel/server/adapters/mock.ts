/**
 * Deterministic demo corpus.
 *
 * Mock mode has to drive all four UI states on its own, so the corpus mirrors a
 * real working knowledge base: finished pieces, reusable methods, unstarted
 * ideas, and live drafts, with overlapping tags so the concept layer has real
 * structure instead of noise.
 */

import type { ContentItem, ModuleId } from '../types.ts'
import type { Config } from '../config.ts'
import { classifyModule } from '../classify.ts'
import { extractExplicitTags, selectConcepts, summarize } from '../graph/concepts.ts'

const DAY = 86_400_000

interface Seed {
  slug: string
  title: string
  moduleHint?: ModuleId
  tags: string[]
  body: string
  daysAgo: number
  turns?: number
  path?: string
}

const SEEDS: Seed[] = [
  {
    slug: 'work-panel-typography', title: '暗色面板的排版规则：为什么 12px 比 14px 更像工具',
    moduleHint: 'works', tags: ['排版', '设计系统', '暗色主题'], daysAgo: 2,
    body: `一个工作台的排版，本质上是"信息密度"和"可信度"的博弈。把正文压到 12px，把行高放到 1.6，读者会自动认为这是一个专业工具，而不是一个营销页面。\n\n## 三条规定\n\n第一，所有数字用等宽字体，并且右对齐。数字对齐之后，扫读速度会明显变快。\n\n第二，双语标签里，中文负责识别，英文负责定调。中文在前、英文在后，字号差 1~2px，字距拉开。\n\n第三，描边只用 1px、白色、8% 透明度。任何超过 10% 的描边都会让面板显得廉价。`,
  },
  {
    slug: 'work-graph-reading', title: '知识图谱的三个读法：结构、距离与孤立点',
    moduleHint: 'works', tags: ['知识管理', '图谱', '复盘'], daysAgo: 5,
    body: `图谱不是用来"看漂亮"的。它有三种真正有用的读法。\n\n结构：看模块之间的连接密度，判断你的产出是不是偏科。\n\n距离：两个概念之间的最短路径，就是你解释一件事需要绕的弯。\n\n孤立点：度为 1 的节点几乎是废的——它们要么是没写开的想法，要么是已经过时的笔记。`,
  },
  {
    slug: 'work-agent-bridge', title: '把 Agent 接进自己的工具：三条桥的取舍',
    moduleHint: 'works', tags: ['Agent', '工程', '桥接'], daysAgo: 9,
    body: `接 Agent 有三条路：私有 API、CLI 子进程、剪贴板交接。\n\n私有 API 最快，但接口一变就断，而且通常带 token 围栏。\n\nCLI 子进程最稳，代价是冷启动和一次性的会话记录。\n\n剪贴板最土，但它永远能用，而且用户始终在环里。\n\n结论：默认走剪贴板，需要自动化时再开 CLI。`,
  },
  {
    slug: 'work-video-teardown', title: '拆解一条 22 秒的产品演示：它靠什么让人停住',
    moduleHint: 'works', tags: ['拆解', '视频', '设计'], daysAgo: 14,
    body: `前 3 秒给的是"结构感"：一个发光的球，四周有连线，五个节点亮起。观众在 3 秒内就理解了"这是一个网络"。\n\n第 4 到 12 秒给的是"密度"：数字卡片依次浮现，每一张都只有四个字加一个数字。\n\n最后 6 秒给的是"入口"：一个输入框，一句提示语，四个胶囊。观众知道下一步该干什么。`,
  },
  {
    slug: 'work-retro-30days', title: '30 天复盘：我删掉了 60% 的笔记',
    moduleHint: 'works', tags: ['复盘', '知识管理'], daysAgo: 21,
    body: `删掉的东西有三类：没写完的想法、抄来的摘录、以及"看起来很厉害但永远用不上"的框架。\n\n留下来的东西也有三类：自己踩过的坑、能复用的模板、以及能直接发给别人的成品。\n\n结论：笔记的价值不在数量，而在它能不能在三秒内被调用。`,
  },
  {
    slug: 'work-cjk-search', title: '中文全文检索的最小实现：2-gram 就够了',
    moduleHint: 'works', tags: ['检索', '工程', '中文'], daysAgo: 30,
    body: `不引分词器也能做中文检索。把连续汉字切成 2-gram，建倒排索引，查询时同样切 2-gram 取交集。\n\n代价是索引膨胀 3~4 倍，收益是零依赖、零词典维护、对口语和新词都友好。对于几千篇笔记的量级，这是最优解。`,
  },
  {
    slug: 'work-claude-obsidian-skills', title: '我把自己最常用的7个技能做成了12个插件',
    moduleHint: 'works', tags: ['Obsidian', 'Agent', '工作流', '插件'], daysAgo: 1,
    body: `把零散的写作、检索、复盘动作收拢成 12 个可直接调用的微插件后，创作面板不再是信息展示墙，而成了随时能触发的神经中枢。\n\n核心原则：每个插件只解决一个高频卡点，输入不超过两项，输出直接回写图谱。`,
  },
  {
    slug: 'work-collect-then-what', title: '收集之后怎么用？',
    moduleHint: 'works', tags: ['知识管理', 'Obsidian', '工作流'], daysAgo: 4,
    body: `大多数人的知识库死在"收藏夹吃灰"。收集只是把原料搬进仓库，真正让知识产生复利的是"问题驱动的再连接"。\n\n每次新内容进入工作台，强制回答一个问题：它能支撑我哪篇在写的内容？`,
  },
  {
    slug: 'work-blender-43-particles', title: 'Blender零基础一集通：粒子系统、星云与发光体',
    moduleHint: 'works', tags: ['Blender', '设计', '三维', '粒子'], daysAgo: 6,
    body: `用几何节点和体积散射做暗色系粒子星云，不需要复杂材质树。重点是控制主光衰落和边缘轮廓的泛光阈值，让暗部保持深邃的克制感。`,
  },
  {
    slug: 'work-ai-canvas-layout', title: 'AI Canvas的排版：为什么我改了3版才定稿',
    moduleHint: 'works', tags: ['设计系统', '交互', '暗色主题'], daysAgo: 7,
    body: `第一版把所有参数全铺在画布上，像飞机驾驶舱；第三版把 80% 细节退进右侧抽屉，主舞台只保留核心星核与五大脑区，呼吸感立刻出来了。`,
  },
  {
    slug: 'work-obsidian-second-brain', title: 'Obsidian不是笔记软件，它是一个工作流引擎',
    moduleHint: 'works', tags: ['Obsidian', '知识管理', '工作流'], daysAgo: 10,
    body: `当你用双链 + 标签 + 属性表把零散想法串成状态机时，文件夹目录就彻底失效了。笔记之间应该靠概念共现建立共振，而不是靠层级树硬塞。`,
  },
  {
    slug: 'work-threejs-bloom-tuning', title: 'Three.js UnrealBloomPass 调参笔记：泛光而不糊',
    moduleHint: 'works', tags: ['Three.js', '设计', '暗色主题'], daysAgo: 12,
    body: `把 threshold 拉到 0.45~0.55，配合 ACESFilmicToneMapping，可以让暗色线框保持锐利，同时只有核心裂隙与突触脉冲真正产生溢光。`,
  },
  {
    slug: 'work-design-to-code-gap', title: '设计稿到上线之间，到底隔着哪几层工程鸿沟',
    moduleHint: 'works', tags: ['工程', '设计系统', '交互'], daysAgo: 15,
    body: `静态稿永远不会告诉你：300ms 的缓动曲率、抽屉滑出时主画布的自适应重心偏移、以及数据从 5 条涨到 50 条时的密度自适应。`,
  },
  {
    slug: 'work-neural-shader-notes', title: '用程序化几何体替代贴图：暗色星核的裂片与光脉',
    moduleHint: 'works', tags: ['Three.js', '设计', '工程'], daysAgo: 16,
    body: `把正二十面体细分并打碎局部三角面，让内部暖金色点云从裂隙里自然透出，配合辐射状细线，远比一张静态贴图更有生命感。`,
  },
  {
    slug: 'work-ppt-vs-interactive-deck', title: 'PPT已死？为什么我把作品集做成了可交互图谱',
    moduleHint: 'works', tags: ['交互', '设计', '作品'], daysAgo: 18,
    body: `线性翻页只能讲一个故事，而神经网络图谱允许访客顺着任何一条贝塞尔纤维点击进入他最关心的切片。`,
  },
  {
    slug: 'work-local-first-rag', title: '本地优先的轻量检索：不接大模型也能秒出图谱分析',
    moduleHint: 'works', tags: ['检索', '知识管理', '工程'], daysAgo: 20,
    body: `统计概念共现度、中心性排名、高频标签与孤立边界，15 毫秒内就能给出结构化的图谱诊断，零等待、零隐私外泄。`,
  },
  {
    slug: 'method-prompt-structure', title: 'Prompt 的四段式：目标、约束、样例、验收',
    moduleHint: 'methods', tags: ['Prompt', '模板', '方法'], daysAgo: 3,
    body: `一段能稳定复用的 Prompt，必须包含四段。\n\n目标：一句话说清要什么产物。\n约束：不能做什么，边界在哪里。\n样例：一个正例，一个反例。\n验收：怎么判断这次输出算合格。\n\n缺任何一段，输出都会漂。`,
  },
  {
    slug: 'method-weekly-review', title: '每周复盘清单：五个问题，20 分钟',
    moduleHint: 'methods', tags: ['复盘', '清单', '方法'], daysAgo: 7,
    body: `1. 这周哪件事的产出可以被别人直接用？\n2. 哪件事重复做了第二次？把它变成模板。\n3. 哪个判断事后被证明是错的？错在哪个前提？\n4. 有哪些东西只是在"看起来很忙"？\n5. 下周只做哪一件？`,
  },
  {
    slug: 'method-note-anatomy', title: '一条合格笔记的解剖：标题、断言、证据、反例',
    moduleHint: 'methods', tags: ['知识管理', '模板', '写作'], daysAgo: 11,
    body: `标题写成一个可以被反驳的断言，而不是一个话题。\n\n正文第一段给证据：数据、案例、代码、截图。\n\n第二段给反例：什么情况下这条不成立。\n\n最后给一句可执行的动作。没有动作的笔记，半年后一定读不懂。`,
  },
  {
    slug: 'method-agent-context', title: '给 Agent 喂上下文的打包顺序',
    moduleHint: 'methods', tags: ['Agent', 'Prompt', '工程'], daysAgo: 6,
    body: `顺序会影响结果：先给角色与边界，再给事实材料，再给任务，最后给输出格式。\n\n反过来的顺序（先任务后材料）会让模型提前得出结论，然后选择性引用材料。\n\n材料里要给"邻居"：当前节点引用了谁、被谁引用。缺了邻居，模型只能给出通用建议。`,
  },
  {
    slug: 'method-graph-metrics', title: '图谱健康度的四个指标怎么算',
    moduleHint: 'methods', tags: ['图谱', '方法', '指标'], daysAgo: 4,
    body: `节点数：内容条目总数，衡量体量。\n概念数：去重后的概念标签数，衡量抽象能力。\n双向共振：两个条目共享两个以上概念才算一条边，衡量真实关联而不是巧合。\n未探索：度为 0 或 1 的节点，衡量债务。`,
  },
  {
    slug: 'method-visual-hierarchy', title: '暗色 UI 的层级：靠发光而不是靠阴影',
    moduleHint: 'methods', tags: ['设计系统', '暗色主题', '方法'], daysAgo: 17,
    body: `亮色界面用阴影制造层级，暗色界面用发光。\n\n阴影在暗背景上看不见，只能靠"更亮的描边"和"更暖的环境光"来表达层级。\n\n规则：越靠近中心的内容，环境光越暖；越边缘的内容，描边越冷、越淡。`,
  },
  {
    slug: 'idea-graph-quest', title: '想法：把图谱做成一个可以"走"的空间',
    moduleHint: 'ideas', tags: ['图谱', '想法', '交互'], daysAgo: 1,
    body: `与其让用户点节点，不如让他"走"。每次只展开邻居，走三步就能到任何地方。\n\n风险：会失去全局感。折中方案是保留一个小地图。`,
  },
  {
    slug: 'idea-weekly-digest', title: '想法：每周自动生成一份"我这一周在想什么"',
    moduleHint: 'ideas', tags: ['想法', '复盘', '自动化'], daysAgo: 2,
    body: `从本周新增的概念里取前十个，配上它们第一次出现的上下文，生成一段 300 字的摘要。\n\n关键不是摘要质量，而是"第一次出现的上下文"——那往往是想法最原始的样子。`,
  },
  {
    slug: 'idea-voice-capture', title: '想法：语音随手记，自动挂到图谱上',
    moduleHint: 'ideas', tags: ['想法', '语音', '知识管理'], daysAgo: 4,
    body: `走路时说的话，往往比坐下来写的更接近真实想法。\n\n难点是自动归类：先按转写文本抽概念，再挂到最近的节点旁边。`,
  },
  {
    slug: 'idea-method-cards', title: '想法：把方法库做成一叠可以翻的卡',
    moduleHint: 'ideas', tags: ['想法', '方法', '交互'], daysAgo: 8,
    body: `每张卡只有三行：什么时候用、怎么做、失败的例子。\n\n翻卡的动作本身就是复习。`,
  },
  {
    slug: 'idea-second-brain-trap', title: '想法：第二大脑最大的陷阱是"收集即完成"',
    moduleHint: 'ideas', tags: ['想法', '知识管理'], daysAgo: 12,
    body: `收集给了完成感，但没有任何东西被内化。\n\n解药是给收集加一道门：进来就必须写一句"我为什么留它"。`,
  },
  {
    slug: 'draft-panel-copy', title: '草稿：面板的文案还没定（双语标签的取舍）',
    moduleHint: 'drafts', tags: ['设计系统', '写作'], daysAgo: 0,
    body: `现在的问题是英文标签太多了，看起来像给外国人做的。\n\n试一版：主标签纯中文，英文只在四个主视图和指标卡上出现。\n\n还差：空状态文案、错误提示、以及"没有数据"时的引导。`,
  },
  {
    slug: 'draft-bridge-design', title: '草稿：桥接的超时与熔断还没写完',
    moduleHint: 'drafts', tags: ['工程', '桥接', 'Agent'], daysAgo: 1,
    body: `超时定 180 秒，超过就 kill 进程树。\n\n还没想清楚的是：中途取消之后，已经产生的部分输出要不要保留？\n\n倾向保留，并标记为"未完成"。`,
  },
  {
    slug: 'draft-concept-noise', title: '草稿：概念抽取的噪音还是太多',
    moduleHint: 'drafts', tags: ['图谱', '中文', '工程'], daysAgo: 2,
    body: `2-gram 会切出大量无意义的组合，比如"这个""可以"这类已经被停用词挡住了，但"方式""内容"这种半实词还是会漏。\n\n下一步：用文档频率反过来过滤——只出现在一篇里的词，多半是噪音。`,
  },
  {
    slug: 'draft-inspector-layout', title: '草稿：右侧抽屉的信息顺序',
    moduleHint: 'drafts', tags: ['设计系统', '交互'], daysAgo: 3,
    body: `顺序想按"结论先行"：先给核心指标大卡，再给 2×2 网格，最后给细分指标。\n\n字数、时间、标签这些元信息放在标题下面一行，不要单独占一块。`,
  },
]

/** Session-flavoured seeds: they get turn metrics so the drawer's Agent branch has data. */
const SESSION_SEEDS: Seed[] = [
  {
    slug: 'session-refactor-composer', title: '重构输入框：把创作面板挂进 composer',
    tags: ['工程', 'Agent', '设计系统'], daysAgo: 1, turns: 6,
    body: `用户想要一个更像"工作台"的输入区。\n\n做法：注册两个席位，一个在工具行，一个在输入框下方；面板本体挂到 body，避免被 composer 裁剪。\n\n写入走 inputActions，草稿为空时 setDraft，非空时 captureInsertion + insertText。`,
  },
  {
    slug: 'session-graph-engine', title: '图谱引擎：从 17 个会话里抽出 40 个概念',
    tags: ['图谱', '工程', '中文'], daysAgo: 3, turns: 9,
    body: `先读投影缓存，再抽概念，最后按共现建边。\n\n发现：投影缓存里已经包含了每一轮的提问和回答全文，所以完全不需要解压 zstd 会话文件。\n\n这一步把首屏时间从 900ms 压到 120ms。`,
  },
  {
    slug: 'session-bridge-cli', title: '桥接实验：dsh headless 的一次性调用',
    tags: ['桥接', 'Agent', '工程'], daysAgo: 6, turns: 4,
    body: `试了一次 dsh headless --json，事件流可以直接解析成面板里的进度。\n\n问题：冷启动 8 秒，而且会在会话目录里留下一条记录。\n\n结论：默认关闭，只在用户主动开启时用。`,
  },
  {
    slug: 'session-visual-pass', title: '视觉调整：把神经球从"贴图"改成"程序生成"',
    tags: ['设计', '设计系统', '交互'], daysAgo: 8, turns: 5,
    body: `贴图在缩放时会糊，而且不好改颜色。\n\n改成用固定种子的随机点生成多环折线，再加轨道椭圆，成本是 3ms 一次，效果反而更"科学"。`,
  },
]

function formatBody(seed: Seed): string {
  return seed.body
}

export function buildMockItems(config: Config): ContentItem[] {
  const now = Date.now()
  const items: ContentItem[] = []
  const all = [...SEEDS, ...SESSION_SEEDS]

  for (const seed of all) {
    const isSession = SESSION_SEEDS.includes(seed)
    const body = formatBody(seed)
    const tags = seed.tags
    const explicit = extractExplicitTags(body)
    const selection = selectConcepts(
      `${seed.title}\n${body}`,
      [...new Set([...tags, ...explicit])],
      config.graph.maxConceptsPerItem,
      config.graph.conceptMinCount,
    )
    const updatedAt = now - seed.daysAgo * DAY
    const turns = seed.turns ?? 0
    const item: ContentItem = {
      id: `${isSession ? 's' : 'm'}:${seed.slug}`,
      kind: isSession ? 'session' : 'markdown',
      module: seed.moduleHint ?? 'works',
      title: seed.title,
      subtitle: isSession ? `会话 · ${turns} 轮` : `笔记 · ${body.length} 字`,
      excerpt: summarize(body),
      body,
      createdAt: updatedAt - 2 * DAY,
      updatedAt,
      tags,
      concepts: selection.picked.map(pick => pick.label),
      metrics: isSession
        ? {
            chars: body.length,
            turns,
            steps: turns * 9 + 12,
            toolCalls: turns * 5 + 3,
            llmMs: turns * 92_000,
            toolMs: turns * 14_000,
            decodeTokens: turns * 2_800,
            inputTokens: turns * 1_100,
            outputTokens: turns * 2_800,
            cacheReadTokens: turns * 68_000,
            contextTokens: 180_000 + turns * 4_000,
            contextWindow: 1_048_576,
          }
        : {
            chars: body.length,
            words: Math.round(body.length / 1.7),
            lines: body.split('\n').length,
            headings: (body.match(/^#{1,6}\s/gm) ?? []).length,
            links: tags.length,
            backlinks: 0,
          },
      source: isSession ? 'mock:session' : 'mock:markdown',
      path: isSession ? undefined : `mock://notes/${seed.slug}.md`,
      sessionId: isSession ? `session-mock-${seed.slug}` : undefined,
      workspace: isSession ? 'Project4_破甲' : undefined,
      goal: isSession ? { objective: seed.title, phase: seed.daysAgo < 3 ? 'complete' : 'active' } : null,
      model: isSession ? { provider: 'deepseek-official', name: 'deepseek-flash' } : null,
      preset: isSession ? 'unrestricted' : null,
    }
    item.module = seed.moduleHint ?? classifyModule(
      {
        kind: item.kind,
        title: item.title,
        tags,
        path: item.path,
        bodyChars: body.length,
        turns,
        goalPhase: item.goal?.phase ?? null,
        updatedAt,
        hints: [],
      },
      config.classify,
      now,
    )
    items.push(item)
  }
  return items
}
