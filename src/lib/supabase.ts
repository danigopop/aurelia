// Minimal Supabase backend for sync when Aurelia runs outside Claude (GitHub Pages).
// Uses the REST and Auth endpoints directly (no SDK). Config lives only on this device.
// Table: public.aurelia_docs (user_id uuid, id text, data jsonb, updated_at) with row level security
// so each signed-in user only ever sees their own rows. The password is never stored; only the refresh token.

const CFG = 'aurelia-supabase'
export interface SbConfig { url: string; key: string; email: string; userId: string; refresh: string; access?: string; exp?: number }

export function readSbConfig(): SbConfig | null { try { const c = JSON.parse(localStorage.getItem(CFG) ?? 'null'); return c?.url && c?.refresh ? c : null } catch { return null } }
function writeSbConfig(c: SbConfig | null) { try { c ? localStorage.setItem(CFG, JSON.stringify(c)) : localStorage.removeItem(CFG) } catch { /* private mode */ } }
export function disconnectSb() { writeSbConfig(null); try { localStorage.removeItem('aurelia-sync-meta') } catch { /* ignore */ } }

const clean = (u: string) => u.trim().replace(/\/+$/, '')

type AuthResp = { access_token: string; refresh_token: string; expires_in: number; user: { id: string; email?: string } }

async function auth(url: string, key: string, grant: 'password' | 'refresh_token', body: object): Promise<AuthResp> {
  const r = await fetch(`${url}/auth/v1/token?grant_type=${grant}`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.error_description || j.msg || j.message || `Sign-in failed (${r.status})`)
  return j as AuthResp
}

export async function connectSb(urlIn: string, keyIn: string, email: string, password: string): Promise<void> {
  const url = clean(urlIn), key = keyIn.trim()
  if (!/^https:\/\/.+/.test(url)) throw new Error('The project URL should start with https://')
  const a = await auth(url, key, 'password', { email: email.trim(), password })
  const cfg: SbConfig = { url, key, email: email.trim(), userId: a.user.id, refresh: a.refresh_token, access: a.access_token, exp: Date.now() + a.expires_in * 1000 }
  // Check the table exists and RLS lets us read it before saving.
  const r = await fetch(`${url}/rest/v1/aurelia_docs?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${a.access_token}` } })
  if (!r.ok) throw new Error(r.status === 404 ? 'Signed in, but the aurelia_docs table is missing. Run the setup SQL in Supabase first.' : `Signed in, but the table check failed (${r.status}).`)
  writeSbConfig(cfg)
}

type Snap = { id: string; exists: boolean; data(): Record<string, unknown> | undefined }

// One shared, de-duplicated token refresh. Supabase rotates refresh tokens, so every caller must read the
// latest config from storage rather than holding its own copy.
let refreshing: Promise<string> | null = null
export async function sbToken(): Promise<string> {
  const c = readSbConfig()
  if (!c) throw new Error('not connected')
  if (c.access && (c.exp ?? 0) > Date.now() + 60_000) return c.access
  if (!refreshing) {
    refreshing = auth(c.url, c.key, 'refresh_token', { refresh_token: c.refresh })
      .then(a => { writeSbConfig({ ...c, refresh: a.refresh_token, access: a.access_token, exp: Date.now() + a.expires_in * 1000 }); return a.access_token })
      .finally(() => { refreshing = null })
  }
  return refreshing
}

export function supabaseCollection(onError: () => void) {
  const cfg = readSbConfig()
  if (!cfg) return null
  const token = sbToken
  async function rest(path: string, init: RequestInit = {}) {
    const t = await token()
    const r = await fetch(`${cfg!.url}/rest/v1/${path}`, { ...init, headers: { apikey: cfg!.key, Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } })
    if (!r.ok) throw new Error(`Supabase ${r.status}`)
    return r
  }
  async function get(): Promise<{ docs: Snap[] }> {
    const rows = await (await rest('aurelia_docs?select=id,data')).json() as { id: string; data: Record<string, unknown> }[]
    return { docs: rows.map(x => ({ id: x.id, exists: true, data: () => x.data })) }
  }
  return {
    doc(id: string) {
      return {
        set: async (d: Record<string, unknown>) => { await rest('aurelia_docs?on_conflict=user_id,id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_id: cfg!.userId, id, data: d, updated_at: new Date().toISOString() }) }) },
        delete: async () => { await rest(`aurelia_docs?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }) }
      }
    },
    get,
    // No websocket: check for changes every 20 s and whenever the app comes back to the foreground.
    onSnapshot(next: (s: { docs: Snap[] }) => void, err?: (e: unknown) => void) {
      const poll = () => { if (document.visibilityState === 'visible') get().then(next, e => { err?.(e); onError() }) }
      const id = window.setInterval(poll, 20_000)
      document.addEventListener('visibilitychange', poll); window.addEventListener('focus', poll)
      return () => { window.clearInterval(id); document.removeEventListener('visibilitychange', poll); window.removeEventListener('focus', poll) }
    }
  }
}

export const SETUP_SQL = `create table if not exists public.aurelia_docs (
  user_id uuid not null references auth.users on delete cascade,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.aurelia_docs enable row level security;
create policy "Own rows only" on public.aurelia_docs
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);`
