// Paste-a-link PDF import. A static site can't download a file from another website unless that site
// allows it (CORS), so this tries a direct download first and then, if Supabase sync is connected and the
// small `fetch-pdf` function has been added, downloads through that. The PDF is then saved on this device only.
import { readSbConfig, sbToken } from './supabase'

export const PROXY_NAME = 'fetch-pdf'

export function normaliseLink(raw: string): URL {
  let t = raw.trim()
  if (!/^https?:\/\//i.test(t)) t = 'https://' + t
  const u = new URL(t)
  if (u.protocol !== 'https:' && u.protocol !== 'http:') throw new Error('That isn\'t a web link.')
  // Google Drive share links → direct download.
  const drive = u.hostname === 'drive.google.com' && u.pathname.match(/\/file\/d\/([^/]+)/)
  if (drive) return new URL(`https://drive.google.com/uc?export=download&id=${drive[1]}`)
  return u
}

export function nameFromLink(u: URL, disposition?: string | null): string {
  const m = disposition?.match(/filename\*?=(?:UTF-8'')?"?([^";]+)/i)
  const raw = m ? decodeURIComponent(m[1]) : decodeURIComponent(u.pathname.split('/').filter(Boolean).pop() ?? '')
  return raw.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').trim() || u.hostname
}

const proxyName = (u: URL, xf: string | null) => { try { return xf ? decodeURIComponent(xf).replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').trim() || nameFromLink(u) : nameFromLink(u) } catch { return nameFromLink(u) } }

const isPdf = (b: ArrayBuffer) => { const h = new Uint8Array(b.slice(0, 5)); return String.fromCharCode(...h) === '%PDF-' }

export type FetchedPdf = { blob: Blob; name: string; via: 'direct' | 'proxy' }

export async function fetchPdf(raw: string, signal?: AbortSignal): Promise<FetchedPdf> {
  const u = normaliseLink(raw)
  // 1. Direct: works for sites that allow cross-site downloads.
  try {
    const r = await fetch(u.href, { signal, mode: 'cors', credentials: 'omit' })
    if (r.ok) {
      const buf = await r.arrayBuffer()
      if (isPdf(buf)) return { blob: new Blob([buf], { type: 'application/pdf' }), name: nameFromLink(u, r.headers.get('content-disposition')), via: 'direct' }
      throw new Error('notpdf')
    }
  } catch (e) {
    if (signal?.aborted) throw e
    if (e instanceof Error && e.message === 'notpdf') throw new Error('That link opens a web page, not a PDF. Open it, find the PDF itself, and copy that link instead.')
  }
  // 2. Through your own Supabase function.
  const cfg = readSbConfig()
  if (!cfg) throw new Error('This site doesn\'t allow direct downloads. Connect Supabase sync in Settings and add the fetch-pdf function (Settings shows how), or save the PDF and use Add papers.')
  const r = await fetch(`${cfg.url}/functions/v1/${PROXY_NAME}?url=${encodeURIComponent(u.href)}`, { signal, headers: { apikey: cfg.key, Authorization: `Bearer ${await sbToken()}` } })
  if (r.status === 404) throw new Error('This site doesn\'t allow direct downloads, and the fetch-pdf function isn\'t set up in Supabase yet. Settings > Sync shows how to add it.')
  if (!r.ok) { const t = await r.text().catch(() => ''); throw new Error(t && t.length < 200 ? t : `Couldn't download it (${r.status}).`) }
  const buf = await r.arrayBuffer()
  if (!isPdf(buf)) throw new Error('That link opens a web page, not a PDF. Open it, find the PDF itself, and copy that link instead.')
  return { blob: new Blob([buf], { type: 'application/pdf' }), name: proxyName(u, r.headers.get('x-filename')), via: 'proxy' }
}

// Code Dani pastes into Supabase > Edge Functions > new function named fetch-pdf (keep "Verify JWT" on,
// so only her signed-in account can use it).
export const PROXY_CODE = `// Aurelia: downloads a PDF from a link so the app can save it on your device.
// Only signed-in users of this project can call it (Verify JWT stays on).
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Expose-Headers': 'x-filename, content-disposition'
}
const MAX = 40 * 1024 * 1024

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const raw = new URL(req.url).searchParams.get('url') ?? ''
  let target
  try { target = new URL(raw) } catch { return new Response('Not a valid link.', { status: 400, headers: cors }) }
  if (!/^https?:$/.test(target.protocol) || /^(localhost|127\\.|10\\.|192\\.168\\.|169\\.254\\.)/.test(target.hostname))
    return new Response('That link is not allowed.', { status: 400, headers: cors })
  const r = await fetch(target, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (Aurelia revision app)', accept: 'application/pdf,*/*' } })
  if (!r.ok) return new Response('The site said ' + r.status + '.', { status: 502, headers: cors })
  const len = Number(r.headers.get('content-length') ?? 0)
  if (len > MAX) return new Response('That file is over 40 MB.', { status: 413, headers: cors })
  const buf = new Uint8Array(await r.arrayBuffer())
  if (buf.length > MAX) return new Response('That file is over 40 MB.', { status: 413, headers: cors })
  if (String.fromCharCode(...buf.slice(0, 5)) !== '%PDF-')
    return new Response('That link opens a web page, not a PDF. Open it, find the PDF itself, and copy that link instead.', { status: 415, headers: cors })
  const name = decodeURIComponent(new URL(r.url).pathname.split('/').pop() ?? 'paper.pdf')
  return new Response(buf, { headers: { ...cors, 'content-type': 'application/pdf', 'x-filename': encodeURIComponent(name) } })
})
`
