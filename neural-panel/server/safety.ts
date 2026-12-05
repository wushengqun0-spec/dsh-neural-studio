/**
 * Single filesystem entry point for every source adapter.
 *
 * The panel reads a user's harness data directory, so "read-only" is enforced
 * here rather than promised in a README:
 *   - every path must realpath into an explicitly allowed subtree;
 *   - a denylist of credential/session stores is rejected even inside an
 *     allowed subtree (the deny check runs on the literal path AND the
 *     realpath, so a junction cannot smuggle a denied file in);
 *   - only read operations exist. There is no write, rename, or unlink in
 *     this class, so an adapter cannot corrupt its source by accident;
 *   - every decision is appended to an audit log the UI can show.
 */

import { appendFileSync, mkdirSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path'

export type GuardDecision = 'allow' | 'deny'

export interface GuardAuditEntry {
  at: number
  op: string
  path: string
  decision: GuardDecision
  reason?: string
  bytes?: number
}

export interface GuardOptions {
  /** Filesystem roots an adapter may read; every path must resolve inside one. */
  allowRoots: string[]
  /** Denied file names (case-insensitive, matched on the basename). */
  denyNames: string[]
  /** Denied glob-ish patterns, matched against the normalized absolute path. */
  denyGlobs: string[]
  /** Audit log file; kept inside the project so nothing is written near the source. */
  auditLog: string
  /** How many audit rows to keep in memory for the UI. */
  auditMemory?: number
}

/** Translate the small glob subset used by the config (`**`, `*`, `?`). */
function globToRegExp(glob: string): RegExp {
  const normalized = glob.replace(/\\/g, '/')
  let out = ''
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i]
    if (ch === '*') {
      if (normalized[i + 1] === '*') {
        i++
        if (normalized[i + 1] === '/') {
          i++
          out += '(?:.*/)?'
        } else {
          out += '.*'
        }
      } else {
        out += '[^/]*'
      }
    } else if (ch === '?') {
      out += '[^/]'
    } else if ('\\^$.|+()[]{}'.includes(ch)) {
      out += `\\${ch}`
    } else {
      out += ch
    }
  }
  return new RegExp(`^${out}$`, 'i')
}

export class ReadGuard {
  readonly allowRoots: string[]
  private readonly denyNames: Set<string>
  private readonly denyGlobs: RegExp[]
  private readonly auditLog: string
  private readonly auditMemory: number
  private readonly recent: GuardAuditEntry[] = []
  private denials = 0
  private reads = 0

  constructor(options: GuardOptions) {
    this.allowRoots = options.allowRoots.map(root => this.canonical(root))
    this.denyNames = new Set(options.denyNames.map(name => name.toLowerCase()))
    this.denyGlobs = options.denyGlobs.map(globToRegExp)
    this.auditLog = options.auditLog
    this.auditMemory = options.auditMemory ?? 200
    mkdirSync(dirname(this.auditLog), { recursive: true })
  }

  /** realpath when the path exists; otherwise the normalized absolute form. */
  private canonical(target: string): string {
    const absolute = resolve(target)
    try {
      return realpathSync.native(absolute)
    } catch {
      return absolute
    }
  }

  private denyReason(canonicalPath: string): string | undefined {
    const normalized = canonicalPath.replace(/\\/g, '/')
    const name = basename(canonicalPath).toLowerCase()
    if (this.denyNames.has(name)) return `denied name: ${name}`
    for (const name of this.denyNames) {
      if (name.includes('.') && name.startsWith('.') && name.length > 2 && name !== '.credentials') continue
      if (name.endsWith('*') && name.length > 1 && normalized.toLowerCase().includes(name.slice(0, -1))) {
        return `denied name pattern: ${name}`
      }
    }
    for (const pattern of this.denyGlobs) {
      if (pattern.test(normalized)) return `denied pattern: ${pattern.source}`
    }
    return undefined
  }

  /**
   * Resolve one path against the allowlist and denylist.
   * @throws when the path leaves every allowed root or matches a deny rule.
   */
  resolveSafe(target: string, op = 'read'): string {
    const absolute = isAbsolute(target) ? resolve(target) : resolve(process.cwd(), target)
    const canonicalPath = this.canonical(absolute)
    const deny = this.denyReason(canonicalPath) ?? this.denyReason(absolute.replace(/\\/g, '/'))
    if (deny) {
      this.record({ at: Date.now(), op, path: absolute, decision: 'deny', reason: deny })
      throw new Error(`read guard: ${deny} (${absolute})`)
    }
    const inside = this.allowRoots.some((root) => {
      const rel = relative(root, canonicalPath)
      return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
    })
    if (!inside) {
      this.record({ at: Date.now(), op, path: absolute, decision: 'deny', reason: 'outside allowlist' })
      throw new Error(`read guard: outside allowlist (${absolute})`)
    }
    return canonicalPath
  }

  private record(entry: GuardAuditEntry): void {
    if (entry.decision === 'deny') this.denials++
    else this.reads++
    this.recent.push(entry)
    if (this.recent.length > this.auditMemory) this.recent.shift()
    try {
      appendFileSync(this.auditLog, `${JSON.stringify(entry)}\n`, 'utf8')
    } catch {
      // An unwritable audit log must never break a read.
    }
  }

  /** Whether a path would be allowed; never throws, never reads. */
  check(target: string): { ok: true } | { ok: false; reason: string } {
    try {
      this.resolveSafe(target, 'check')
      return { ok: true }
    } catch (error) {
      return { ok: false, reason: (error as Error).message }
    }
  }

  readText(target: string): string {
    const path = this.resolveSafe(target, 'readText')
    const text = readFileSync(path, 'utf8')
    this.record({ at: Date.now(), op: 'readText', path, decision: 'allow', bytes: text.length })
    return text
  }

  readJson<T>(target: string): T {
    return JSON.parse(this.readText(target)) as T
  }

  list(target: string): { name: string; path: string; dir: boolean; size: number; mtimeMs: number }[] {
    const path = this.resolveSafe(target, 'list')
    const entries: { name: string; path: string; dir: boolean; size: number; mtimeMs: number }[] = []
    for (const name of readdirSync(path)) {
      const child = join(path, name)
      let stat
      try {
        stat = statSync(child)
      } catch {
        continue
      }
      entries.push({ name, path: child, dir: stat.isDirectory(), size: stat.size, mtimeMs: stat.mtimeMs })
    }
    this.record({ at: Date.now(), op: 'list', path, decision: 'allow', bytes: entries.length })
    return entries
  }

  /** Directory walk that applies the same guard to every child before descending. */
  walk(target: string, options: { extensions?: string[]; maxFiles?: number } = {}): string[] {
    const extensions = options.extensions?.map(ext => ext.toLowerCase())
    const maxFiles = options.maxFiles ?? 5000
    const files: string[] = []
    const queue = [this.resolveSafe(target, 'walk')]
    while (queue.length && files.length < maxFiles) {
      const current = queue.shift()!
      let entries
      try {
        entries = readdirSync(current, { withFileTypes: true })
      } catch {
        continue
      }
      this.record({ at: Date.now(), op: 'walk', path: current, decision: 'allow', bytes: entries.length })
      for (const entry of entries) {
        const child = join(current, entry.name)
        if (entry.isDirectory()) {
          if (this.check(child).ok) queue.push(child)
          else this.record({ at: Date.now(), op: 'walk', path: child, decision: 'deny', reason: 'directory denied' })
          continue
        }
        if (!entry.isFile()) continue
        if (extensions && !extensions.some(ext => entry.name.toLowerCase().endsWith(ext))) continue
        if (!this.check(child).ok) {
          this.record({ at: Date.now(), op: 'walk', path: child, decision: 'deny', reason: 'file denied' })
          continue
        }
        files.push(child)
      }
    }
    return files
  }

  stats(): { reads: number; denials: number; allowRoots: string[]; auditLog: string; recent: GuardAuditEntry[] } {
    return {
      reads: this.reads,
      denials: this.denials,
      allowRoots: this.allowRoots,
      auditLog: this.auditLog,
      recent: this.recent.slice(-40),
    }
  }
}
