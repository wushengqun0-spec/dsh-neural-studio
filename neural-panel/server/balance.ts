/**
 * DeepSeek account balance probe for the local dev server.
 *
 * Mirrors `dsh-neural-studio/lib/balance.js`: read the key Harness already keeps
 * in `<dshHome>/.credentials.yaml`, optionally fall back to env, and query the
 * official balance endpoint. Nothing is persisted.
 */

import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const BALANCE_URL = 'https://api.deepseek.com/user/balance'
const CACHE_TTL_MS = 60_000
const REQUEST_TIMEOUT_MS = 9_000
const KEY_NAMES = ['DEEPSEEK_API_KEY', 'DEEPSEEK_KEY', 'deepseek_api_key']

export interface BalanceEntry {
  currency: string
  total: number | null
  granted: number | null
  toppedUp: number | null
}

export interface BalancePayload {
  ok: boolean
  available?: boolean
  currency?: string
  total?: number | null
  granted?: number | null
  toppedUp?: number | null
  balances?: BalanceEntry[]
  source?: string
  updatedAt: number
  cached?: boolean
  status?: number
  error?: string
  hint?: string
}

let cache: { at: number; payload: BalancePayload | null } = { at: 0, payload: null }

function stripQuotes(value: string): string {
  const v = value.trim()
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).trim()
  }
  return v
}

export function readApiKeyFromCredentials(credentialsPath: string | null): string | null {
  try {
    if (!credentialsPath || !existsSync(credentialsPath)) return null
    const text = readFileSync(credentialsPath, 'utf8')
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.replace(/\s+#.*$/, '')
      const match = /^\s*([A-Za-z0-9_.-]+)\s*:\s*(.+?)\s*$/.exec(line)
      if (!match) continue
      if (!KEY_NAMES.includes(match[1]!)) continue
      const value = stripQuotes(match[2]!)
      if (value.startsWith('sk-') && value.length >= 20) return value
    }
  } catch {
    /* unreadable credentials file -> treat as missing */
  }
  return null
}

export function resolveApiKey(dshHome?: string): { key: string | null; source: string | null } {
  const fromFile = readApiKeyFromCredentials(dshHome ? join(dshHome, '.credentials.yaml') : null)
  if (fromFile) return { key: fromFile, source: 'harness-credentials' }
  for (const name of KEY_NAMES) {
    const env = stripQuotes(process.env[name] ?? '')
    if (env.startsWith('sk-') && env.length >= 20) return { key: env, source: 'env' }
  }
  return { key: null, source: null }
}

function normalise(infos: unknown): { primary: BalanceEntry | null; list: BalanceEntry[] } {
  const toNum = (v: unknown): number | null => {
    const n = Number(String(v ?? '').replace(/,/g, ''))
    return Number.isFinite(n) ? n : null
  }
  const list: BalanceEntry[] = (Array.isArray(infos) ? infos : []).map((raw) => {
    const info = raw as Record<string, unknown>
    return {
      currency: String(info?.currency ?? 'CNY').toUpperCase(),
      total: toNum(info?.total_balance),
      granted: toNum(info?.granted_balance),
      toppedUp: toNum(info?.topped_up_balance),
    }
  })
  const primary = list.find(i => i.currency === 'CNY') ?? list[0] ?? null
  return { primary, list }
}

export async function getDeepSeekBalance(options: { dshHome?: string; force?: boolean } = {}): Promise<BalancePayload> {
  const { dshHome, force = false } = options
  const now = Date.now()

  if (!force && cache.payload && now - cache.at < CACHE_TTL_MS) {
    return { ...cache.payload, cached: true }
  }

  const { key, source } = resolveApiKey(dshHome)
  if (!key) {
    return {
      ok: false,
      error: '未找到 DeepSeek API Key',
      hint: '在 Harness 凭据文件 .credentials.yaml 的 refs.DEEPSEEK_API_KEY 中配置，或设置同名环境变量。',
      updatedAt: now,
    }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const response = await fetch(BALANCE_URL, {
      method: 'GET',
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
      signal: controller.signal,
    })
    const text = await response.text()
    let body: any = null
    try { body = text ? JSON.parse(text) : null } catch { /* keep raw text */ }

    if (!response.ok) {
      const message = body?.error?.message || body?.message || text.slice(0, 180) || `HTTP ${response.status}`
      return { ok: false, status: response.status, error: String(message), updatedAt: now }
    }

    const { primary, list } = normalise(body?.balance_infos)
    const payload: BalancePayload = {
      ok: true,
      available: Boolean(body?.is_available),
      currency: primary?.currency ?? 'CNY',
      total: primary?.total ?? null,
      granted: primary?.granted ?? null,
      toppedUp: primary?.toppedUp ?? null,
      balances: list,
      source: source ?? undefined,
      updatedAt: now,
      cached: false,
    }
    cache = { at: now, payload }
    return payload
  } catch (error) {
    const aborted = (error as Error)?.name === 'AbortError'
    return {
      ok: false,
      error: aborted ? '余额查询超时' : String((error as Error)?.message || error),
      updatedAt: now,
    }
  } finally {
    clearTimeout(timer)
  }
}
