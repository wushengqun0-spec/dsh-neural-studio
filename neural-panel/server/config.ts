/** Config loading + defaults. Every path in the config is resolved against the project root. */

import { readFileSync } from 'node:fs'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const schema = z.object({
  server: z.object({
    host: z.string().default('127.0.0.1'),
    port: z.number().int().min(1024).max(65535).default(18790),
  }).default({ host: '127.0.0.1', port: 18790 }),
  mode: z.enum(['mock', 'real']).default('mock'),
  focus: z.object({
    /** `random` opens the panel on one random item; `none` opens on the overview. */
    mode: z.enum(['random', 'none']).default('random'),
    /** Prefer items that already have at least one concept link over isolated ones. */
    preferConnected: z.boolean().default(true),
  }).default({ mode: 'random', preferConnected: true }),
  sources: z.object({
    dsh: z.object({
      enabled: z.boolean().default(true),
      home: z.string().default(process.env.DSH_HOME || ''),
      deep: z.boolean().default(false),
      maxSessions: z.number().int().positive().default(500),
    }),
    markdown: z.object({
      roots: z.array(z.string()).default([]),
      extensions: z.array(z.string()).default(['.md', '.mdx', '.markdown']),
      maxFiles: z.number().int().positive().default(4000),
    }),
    ingested: z.object({ dir: z.string().default('data/ingested') }),
  }),
  graph: z.object({
    conceptMinCount: z.number().int().min(1).default(2),
    maxConceptsPerItem: z.number().int().min(1).default(10),
    itemLinkThreshold: z.number().int().min(1).default(2),
    itemItemLimit: z.number().int().min(0).default(260),
  }),
  classify: z.object({
    methods: z.array(z.string()).default([]),
    ideas: z.array(z.string()).default([]),
    works: z.array(z.string()).default([]),
    drafts: z.array(z.string()).default([]),
    recentDays: z.number().int().positive().default(7),
  }),
  privacy: z.object({
    denyNames: z.array(z.string()).default([]),
    denyGlobs: z.array(z.string()).default([]),
  }),
})

export type Config = z.infer<typeof schema>

export const PROJECT_ROOT = projectRoot

export function absolutePath(input: string): string {
  return isAbsolute(input) ? resolve(input) : resolve(projectRoot, input)
}

export function loadConfig(file = join(projectRoot, 'config.json')): Config {
  // Editors on Windows happily save a BOM; JSON.parse refuses it.
  const raw = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
  const parsed = schema.parse(raw)
  const envPort = Number(process.env.PANEL_PORT)
  const port = Number.isFinite(envPort) && envPort >= 1024 ? envPort : parsed.server.port
  const envMode = process.env.PANEL_MODE
  const mode = envMode === 'mock' || envMode === 'real' ? envMode : parsed.mode
  return {
    ...parsed,
    mode,
    server: { ...parsed.server, port },
    sources: {
      ...parsed.sources,
      dsh: { ...parsed.sources.dsh, home: absolutePath(parsed.sources.dsh.home) },
      markdown: { ...parsed.sources.markdown, roots: parsed.sources.markdown.roots.map(absolutePath) },
      ingested: { dir: absolutePath(parsed.sources.ingested.dir) },
    },
  }
}

export function cachePath(name: string): string {
  return join(projectRoot, '.cache', name)
}
