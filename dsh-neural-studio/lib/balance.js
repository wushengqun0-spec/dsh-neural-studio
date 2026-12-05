/**
 * DeepSeek account balance probe for dsh-neural-studio.
 *
 * Reads the API key that DeepSeek Harness already stores in
 * `<dshHome>/.credentials.yaml` (refs.DEEPSEEK_API_KEY), falls back to the
 * DEEPSEEK_API_KEY environment variable, and asks the official balance endpoint.
 * Nothing is written back; the key never leaves this process except in the
 * Authorization header of that single request.
 */

import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const BALANCE_URL = 'https://api.deepseek.com/user/balance'
const CACHE_TTL_MS = 60_000
const REQUEST_TIMEOUT_MS = 9_000
const KEY_NAMES = ['DEEPSEEK_API_KEY', 'DEEPSEEK_KEY', 'deepseek_api_key']

let cache = { at: 0, payload: null }

function stripQuotes(value) {
  const v = String(value ?? '').trim()
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).trim()
  }
  return v
}

/** Minimal YAML tap: find `NAME: value` anywhere in the credentials file. */
export function readApiKeyFromCredentials(credentialsPath) {
  try {
    if (!credentialsPath || !existsSync(credentialsPath)) return null
    const text = readFileSync(credentialsPath, 'utf8')
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.replace(/\s+#.*$/, '')
      const match = /^\s*([A-Za-z0-9_.-]+)\s*:\s*(.+?)\s*$/.exec(line)
      if (!match) continue
      if (!KEY_NAMES.includes(match[1])) continue
      const value = stripQuotes(match[2])
      if (value.startsWith('sk-') && value.length >= 20) return value
    }
  } catch {
    /* unreadable credentials file -> treat as missing */
  }
  return null
}

export function resolveApiKey(dshHome) {
  const fromFile = readApiKeyFromCredentials(dshHome ? join(dshHome, '.credentials.yaml') : null)
  if (fromFile) return { key: fromFile, source: 'harness-credentials' }
  for (const name of KEY_NAMES) {
    const env = stripQuotes(process.env[name] ?? '')
    if (env.startsWith('sk-') && env.length >= 20) return { key: env, source: 'env' }
  }
  return { key: null, source: null }
}

function normalise(infos) {
  const list = (Array.isArray(infos) ? infos : []).map((info) => {
    const num = (v) => {
      const n = Number(String(v ?? '').replace(/,/g, ''))
      return Number.isFinite(n) ? n : null
    }
    return {
      currency: String(info?.currency ?? 'CNY').toUpperCase(),
      total: num(info?.total_balance),
      granted: num(info?.granted_balance),
      toppedUp: num(info?.topped_up_balance),
    }
  })
  const primary = list.find(i => i.currency === 'CNY') ?? list[0] ?? null
  return { primary, list }
}

/**
 * @param {{ dshHome?: string, force?: boolean }} options
 * @returns {Promise<object>} balance payload; `ok:false` carries a readable error
 */
export async function getDeepSeekBalance(options = {}) {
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
    let body = null
    try { body = text ? JSON.parse(text) : null } catch { /* keep raw text */ }

    if (!response.ok) {
      const message = body?.error?.message || body?.message || text.slice(0, 180) || `HTTP ${response.status}`
      return { ok: false, status: response.status, error: String(message), updatedAt: now }
    }

    const { primary, list } = normalise(body?.balance_infos)
    const payload = {
      ok: true,
      available: Boolean(body?.is_available),
      currency: primary?.currency ?? 'CNY',
      total: primary?.total ?? null,
      granted: primary?.granted ?? null,
      toppedUp: primary?.toppedUp ?? null,
      balances: list,
      source,
      updatedAt: now,
      cached: false,
    }
    cache = { at: now, payload }
    return payload
  } catch (error) {
    const aborted = error?.name === 'AbortError'
    return {
      ok: false,
      error: aborted ? '余额查询超时' : String(error?.message || error),
      updatedAt: now,
    }
  } finally {
    clearTimeout(timer)
  }
}
