/**
 * Concept extraction without a tokenizer dependency.
 *
 * Chinese has no spaces, so we harvest:
 *   - explicit `#tag` and Obsidian-style `[[double links]]`;
 *   - markdown headings and 「」/《》 quoted phrases;
 *   - CJK 2–3 gram candidates plus Latin words, filtered by a stopword set and
 *     a document-frequency floor.
 * The result feeds the concept layer of the graph, not a search index.
 */

const STOP_CJK = new Set([
  '这个', '那个', '我们', '你们', '他们', '它们', '自己', '什么', '怎么', '为什么', '可以', '不能', '没有',
  '已经', '还是', '就是', '但是', '因为', '所以', '如果', '以及', '而且', '然后', '之后', '之前', '现在',
  '这里', '那里', '一个', '一些', '一下', '这些', '那些', '这样', '那样', '其实', '对于', '关于', '通过',
  '进行', '需要', '时候', '问题', '内容', '方式', '东西', '部分', '地方', '时间', '上面', '下面', '里面',
  '不是', '还有', '只有', '这样', '那样', '两个', '三个', '第一个', '最后', '目前', '同时', '另外', '因此',
  '不过', '而已', '的话', '一种', '一直', '一样', '知道', '觉得', '看到', '开始', '结束', '结果', '情况',
  '相关', '主要', '基本', '直接', '真的', '非常', '比较', '更加', '可能', '应该', '必须', '一定', '整个',
])

const STOP_LATIN = new Set([
  'the', 'and', 'for', 'with', 'this', 'that', 'from', 'have', 'will', 'would', 'there', 'their', 'about',
  'into', 'your', 'what', 'when', 'which', 'then', 'than', 'them', 'they', 'been', 'were', 'was', 'are',
  'but', 'not', 'you', 'can', 'all', 'any', 'our', 'out', 'use', 'used', 'using', 'one', 'two', 'also',
])

const CJK = /[\u4e00-\u9fff]/
const CJK_RUN = /[\u4e00-\u9fff]{2,}/g
const LATIN_WORD = /[A-Za-z][A-Za-z0-9_+-]{3,}/g
const TAG = /#([\p{L}\p{N}_-]{2,24})/gu
const WIKILINK = /\[\[([^\]|#]{1,48})(?:[|#][^\]]*)?\]\]/gu
const QUOTED = /[「《“]([^」》”]{2,24})[」》”]/gu
const HEADING = /^#{1,6}\s+(.{1,60})$/gm

export function normalizeLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/[`*_~"'“”‘’]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 32)
}

export function extractExplicitTags(text: string): string[] {
  const found = new Set<string>()
  for (const match of text.matchAll(TAG)) found.add(normalizeLabel(match[1]))
  for (const match of text.matchAll(WIKILINK)) found.add(normalizeLabel(match[1]))
  return [...found].filter(Boolean)
}

/** Candidate concepts from one document, ordered by frequency then length. */
export function extractCandidates(text: string): Map<string, number> {
  const counts = new Map<string, number>()
  const bump = (raw: string, weight = 1) => {
    const label = normalizeLabel(raw)
    if (!label || label.length < 2) return
    if (STOP_CJK.has(label) || STOP_LATIN.has(label)) return
    if (/^\d+$/.test(label)) return
    counts.set(label, (counts.get(label) ?? 0) + weight)
  }

  for (const match of text.matchAll(QUOTED)) bump(match[1], 2)
  for (const match of text.matchAll(HEADING)) bump(match[1], 2)
  for (const match of text.matchAll(TAG)) bump(match[1], 3)
  for (const match of text.matchAll(WIKILINK)) bump(match[1], 3)

  for (const run of text.match(CJK_RUN) ?? []) {
    if (run.length > 220) continue
    for (let size = 2; size <= 3; size++) {
      for (let i = 0; i + size <= run.length; i++) {
        const gram = run.slice(i, i + size)
        if (CJK.test(gram[0]!) === false) continue
        bump(gram)
      }
    }
  }
  for (const word of text.match(LATIN_WORD) ?? []) bump(word.toLowerCase())

  return counts
}

export interface ConceptSelection {
  /** Ranked labels with their weight in this document. */
  picked: { label: string; weight: number }[]
  /** Everything that cleared the floor, used for document frequency. */
  all: Map<string, number>
}

/**
 * Pick the concepts one document contributes, preferring longer phrases and
 * dropping grams that are fully contained in a stronger neighbour.
 */
export function selectConcepts(text: string, explicit: string[], limit: number, minCount: number): ConceptSelection {
  const counts = extractCandidates(text)
  for (const tag of explicit) counts.set(tag, Math.max(counts.get(tag) ?? 0, 3))

  const ranked = [...counts.entries()]
    .filter(([label, count]) => count >= minCount || (explicit.includes(label) && label.length >= 2))
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length || a[0].localeCompare(b[0]))

  const picked: { label: string; weight: number }[] = []
  for (const [label, weight] of ranked) {
    if (picked.length >= limit) break
    const absorbed = picked.some(chosen => chosen.label.includes(label) && chosen.label !== label)
    if (absorbed) continue
    picked.push({ label, weight })
  }
  return { picked, all: counts }
}

/** Lightweight summary used by list rows and tooltips. */
export function summarize(text: string, limit = 220): string {
  const flat = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return flat.length > limit ? `${flat.slice(0, limit)}…` : flat
}
