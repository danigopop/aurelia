// Cross-device sync. When Aurelia runs as a Claude artifact, the `db` capability gives each signed-in
// person a private collection (data/users/<id>/). We store one document per top-level state key
// (chunked under the 256 KiB document limit) and resolve conflicts per key, newest write wins.
// Anywhere else (or if access is declined) sync simply stays off and everything is kept on the device.

type Snap = { id: string; exists: boolean; data(): Record<string, unknown> | undefined }
type DocRef = { set(d: Record<string, unknown>): Promise<void>; delete(): Promise<void> }
type Coll = { doc(id: string): DocRef; get(): Promise<{ docs: Snap[] }>; onSnapshot(n: (s: { docs: Snap[] }) => void, e?: (err: unknown) => void): () => void }
type Db = { collection(path: string): Coll }
type User = { id(): Promise<string> }
type ClaudeWindow = Window & { claude?: { use: (name: string) => Promise<unknown> } }

import { supabaseCollection } from './supabase'

export type SyncStatus = 'off' | 'connecting' | 'synced' | 'error'
const META = 'aurelia-sync-meta'
const CHUNK = 180_000
export const LOCAL_ONLY = new Set(['aiKey', 'version'])

function readMeta(): Record<string, number> { try { return JSON.parse(localStorage.getItem(META) ?? '{}') } catch { return {} } }
function writeMeta(m: Record<string, number>) { try { localStorage.setItem(META, JSON.stringify(m)) } catch { /* ignore */ } }

interface Remote { at: number; parts: Record<number, string>; n: number }

export function createSync(onRemote: (patch: Record<string, unknown>) => void, onStatus: (s: SyncStatus) => void) {
  let coll: Coll | null = null
  let meta = readMeta()
  const pending = new Map<string, unknown>()
  let timer = 0
  const known = new Map<string, number>() // key -> number of chunk docs we last wrote

  function assemble(docs: Snap[]): Record<string, Remote> {
    const out: Record<string, Remote> = {}
    for (const d of docs) {
      const v = d.data() as { key?: string; at?: number; i?: number; n?: number; json?: string } | undefined
      if (!v?.key || typeof v.json !== 'string') continue
      const r = (out[v.key] ??= { at: v.at ?? 0, parts: {}, n: v.n ?? 1 })
      if ((v.at ?? 0) > r.at) { r.at = v.at ?? 0; r.parts = {}; r.n = v.n ?? 1 }
      if ((v.at ?? 0) === r.at) r.parts[v.i ?? 0] = v.json
    }
    return out
  }

  function applyRemote(docs: Snap[]) {
    const remote = assemble(docs)
    const patch: Record<string, unknown> = {}
    for (const [key, r] of Object.entries(remote)) {
      if (LOCAL_ONLY.has(key) || pending.has(key)) continue
      if (Object.keys(r.parts).length < r.n) continue // still arriving
      if (r.at <= (meta[key] ?? 0)) continue
      try { patch[key] = JSON.parse(Array.from({ length: r.n }, (_, i) => r.parts[i]).join('')); meta[key] = r.at } catch { /* skip corrupt */ }
    }
    if (Object.keys(patch).length) { writeMeta(meta); onRemote(patch) }
    return remote
  }

  async function flush() {
    if (!coll) return
    const batch = [...pending.entries()]
    pending.clear()
    for (const [key, value] of batch) {
      const at = Date.now()
      const json = JSON.stringify(value)
      const n = Math.max(1, Math.ceil(json.length / CHUNK))
      try {
        for (let i = 0; i < n; i++) await coll.doc(`${key}__${i}`).set({ key, at, i, n, json: json.slice(i * CHUNK, (i + 1) * CHUNK) })
        const prevN = known.get(key) ?? 0
        for (let i = n; i < prevN; i++) await coll.doc(`${key}__${i}`).delete().catch(() => undefined)
        known.set(key, n)
        meta[key] = at
      } catch { onStatus('error'); pending.set(key, value) }
    }
    writeMeta(meta)
    if (!pending.size) onStatus('synced')
  }

  return {
    async start(local: Record<string, unknown>) {
      const w = window as ClaudeWindow
      const sb = w.claude?.use ? null : supabaseCollection(() => onStatus('error'))
      if (!w.claude?.use && !sb) { onStatus('off'); return }
      onStatus('connecting')
      try {
        if (sb) coll = sb
        else {
          const timeout = new Promise<null>(r => setTimeout(() => r(null), 10000))
          const [db, user] = await Promise.all([Promise.race([w.claude!.use('db'), timeout]), Promise.race([w.claude!.use('user'), timeout])]) as [Db | null, User | null]
          if (!db || !user) { onStatus('off'); return }
          const id = await user.id()
          coll = db.collection(`data/users/${id}`)
        }
        const snap = await coll!.get()
        const remote = applyRemote(snap.docs)
        for (const [k, r] of Object.entries(remote)) known.set(k, r.n)
        // Push anything local that's newer than (or missing from) the server.
        for (const [k, v] of Object.entries(local)) {
          if (LOCAL_ONLY.has(k)) continue
          const r = remote[k]
          if (!r || (meta[k] ?? 0) > r.at) pending.set(k, v)
        }
        if (!Object.keys(remote).length) Object.entries(local).forEach(([k, v]) => { if (!LOCAL_ONLY.has(k)) pending.set(k, v) })
        await flush()
        onStatus('synced')
        coll!.onSnapshot(s => { applyRemote(s.docs); if (!pending.size) onStatus('synced') }, () => onStatus('error'))
      } catch { coll = null; onStatus('error') }
    },
    push(key: string, value: unknown) {
      if (LOCAL_ONLY.has(key)) return
      meta[key] = Date.now()
      writeMeta(meta)
      if (!coll) return
      pending.set(key, value)
      window.clearTimeout(timer)
      timer = window.setTimeout(flush, 1500)
    }
  }
}
