import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { ChevronLeft, ChevronRight, Eraser, Highlighter, PenLine, Trash2, Undo2, X, ZoomIn, ZoomOut, Hand, Timer, ExternalLink } from 'lucide-react'
import { idb } from '../lib/idb'
import { openPdf } from '../lib/pdf'
import { useStore, type PaperRecord } from '../state/store'

type Tool = 'pen' | 'hl' | 'eraser'
interface Stroke { tool: 'pen' | 'hl'; color: string; w: number; pts: [number, number, number][] }
const penColours = ['#1f1b24', '#2f62c9', '#c23b4b', '#2f8f5b']
const hlColours = ['#ffe066', '#9be7a1', '#ffb3d1']

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke, W: number, H: number) {
  if (!s.pts.length) return
  ctx.save()
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  ctx.strokeStyle = s.color
  if (s.tool === 'hl') { ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = 'multiply' }
  const pts = s.pts
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0, p0] = pts[i - 1]; const [x1, y1, p1] = pts[i]
    ctx.lineWidth = s.tool === 'hl' ? s.w * W : s.w * W * (0.55 + 0.9 * ((p0 + p1) / 2))
    ctx.beginPath(); ctx.moveTo(x0 * W, y0 * H); ctx.lineTo(x1 * W, y1 * H); ctx.stroke()
  }
  if (pts.length === 1) { ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(pts[0][0] * W, pts[0][1] * H, (s.w * W) / 2, 0, Math.PI * 2); ctx.fill() }
  ctx.restore()
}

export interface RemoteDoc { id: string; name: string; url: string; site: string }

// Opens either a paper stored on this device (Exam centre) or a PDF fetched live from its own site
// (PMT notes). Remote PDFs are never stored; only your ink on them is kept on this device.
export function PaperViewer({ paper: stored, remote, onClose }: { paper?: PaperRecord; remote?: RemoteDoc; onClose: () => void }) {
  const store = useStore()
  const paper = stored ?? { id: remote!.id, name: remote!.name, pages: undefined as number | undefined, lastPage: undefined as number | undefined }
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [error, setError] = useState('')
  const [page, setPage] = useState(paper.lastPage ?? 1)
  const [zoom, setZoom] = useState(1)
  const [tool, setTool] = useState<Tool>('pen')
  const [colour, setColour] = useState(penColours[0])
  const [pencilOnly, setPencilOnly] = useState(true)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [history, setHistory] = useState<Stroke[][]>([])
  const [timerStart, setTimerStart] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const pdfCanvas = useRef<HTMLCanvasElement>(null)
  const inkCanvas = useRef<HTMLCanvasElement>(null)
  const size = useRef({ W: 0, H: 0 })
  const current = useRef<Stroke | null>(null)
  const pan = useRef<{ x: number; y: number } | null>(null)
  const saveT = useRef(0)

  useEffect(() => {
    let live = true
    ;(async () => {
      try {
        let data: ArrayBuffer
        if (remote) {
          const r = await fetch(remote.url).catch(() => null)
          if (!r || !r.ok) throw new Error('remote')
          data = await r.arrayBuffer()
        } else {
          const blob = await idb.get<Blob>('files', paper.id)
          if (!blob) throw new Error('This paper\'s file is missing on this device. Remove it and add it again.')
          data = await blob.arrayBuffer()
        }
        const d = await openPdf(data)
        if (!live) return
        setDoc(d)
        if (stored && !paper.pages) store.update(s => ({ ...s, papers: s.papers.map(p => (p.id === paper.id ? { ...p, pages: d.numPages } : p)) }))
      } catch (e) { if (live) setError((e as Error).message || 'Could not open this PDF.') }
    })()
    return () => { live = false }
  }, [paper.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const redrawInk = useCallback((list: Stroke[]) => {
    const c = inkCanvas.current; if (!c) return
    const ctx = c.getContext('2d')!; const { W, H } = size.current
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height)
    const dpr = c.width / W
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    list.forEach(s => drawStroke(ctx, s, W, H))
  }, [])

  // Render the page and load its ink.
  useEffect(() => {
    if (!doc) return
    let cancelled = false
    ;(async () => {
      const p = await doc.getPage(page)
      const base = p.getViewport({ scale: 1 })
      const avail = Math.max(280, (wrap.current?.clientWidth ?? 800) - 24)
      const cssW = Math.min(avail, 1000) * zoom
      const scale = cssW / base.width
      const vp = p.getViewport({ scale })
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const W = vp.width, H = vp.height
      size.current = { W, H }
      for (const c of [pdfCanvas.current!, inkCanvas.current!]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = `${W}px`; c.style.height = `${H}px` }
      const ctx = pdfCanvas.current!.getContext('2d')!
      await p.render({ canvasContext: ctx, viewport: vp, transform: [dpr, 0, 0, dpr, 0, 0] }).promise.catch(() => undefined)
      if (cancelled) return
      const ink = (await idb.get<Stroke[]>('ink', `${paper.id}:${page}`).catch(() => undefined)) ?? []
      setStrokes(ink); setHistory([]); redrawInk(ink)
    })()
    if (stored) store.update(s => ({ ...s, papers: s.papers.map(pp => (pp.id === paper.id ? { ...pp, lastPage: page } : pp)) }))
    return () => { cancelled = true }
  }, [doc, page, zoom]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (timerStart === null) return
    const t = window.setInterval(() => setElapsed(Date.now() - timerStart), 1000)
    return () => window.clearInterval(t)
  }, [timerStart])

  const persist = (list: Stroke[]) => {
    window.clearTimeout(saveT.current)
    saveT.current = window.setTimeout(() => { idb.put('ink', `${paper.id}:${page}`, list).catch(() => store.notify('Couldn\'t save ink on this device')) }, 300)
  }
  const commit = (list: Stroke[]) => { setHistory(h => [...h.slice(-30), strokes]); setStrokes(list); redrawInk(list); persist(list) }

  // iPad Safari: a Pencil press-and-hold or double tap can start text selection ("selects everything") or a callout.
  // Block those natively (React's touch listeners are passive, so preventDefault there does nothing).
  useEffect(() => {
    const c = inkCanvas.current; if (!c) return
    const stop = (ev: Event) => ev.preventDefault()
    const touch = (ev: TouchEvent) => {
      const t = ev.touches[0] as Touch & { touchType?: string }
      if (!pencilOnly || t?.touchType === 'stylus') ev.preventDefault()
    }
    c.addEventListener('touchstart', touch, { passive: false })
    c.addEventListener('touchmove', touch, { passive: false })
    document.addEventListener('selectstart', stop)
    c.addEventListener('contextmenu', stop)
    return () => { c.removeEventListener('touchstart', touch); c.removeEventListener('touchmove', touch); document.removeEventListener('selectstart', stop); c.removeEventListener('contextmenu', stop) }
  }, [pencilOnly, doc, error])

  const pos = (e: React.PointerEvent): [number, number, number] => {
    // offsetX/offsetY are measured inside the canvas itself, so they stay right even if something above it is
    // scaled or scrolled (getBoundingClientRect is unreliable for that on iPad Safari).
    const c = inkCanvas.current!, ne = e.nativeEvent
    const pr = e.pointerType === 'pen' ? e.pressure || 0.5 : 0.5
    if (ne.target === c && c.offsetWidth) return [ne.offsetX / c.offsetWidth, ne.offsetY / c.offsetHeight, pr]
    const r = c.getBoundingClientRect()
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, pr]
  }
  const eraseAt = (x: number, y: number, list: Stroke[]) => {
    const rad = 14 / size.current.W
    return list.filter(s => !s.pts.some(([px, py]) => Math.hypot(px - x, (py - y) * (size.current.H / size.current.W)) < rad))
  }

  const down = (e: React.PointerEvent) => {
    if (pencilOnly && e.pointerType === 'touch') { pan.current = { x: e.clientX, y: e.clientY }; return }
    e.preventDefault()
    ;(e.target as Element).setPointerCapture(e.pointerId)
    const p = pos(e)
    if (tool === 'eraser') { const next = eraseAt(p[0], p[1], strokes); if (next.length !== strokes.length) commit(next); current.current = { tool: 'pen', color: '', w: 0, pts: [] }; return }
    current.current = { tool, color: colour, w: tool === 'hl' ? 0.022 : 0.0028, pts: [p] }
  }
  const move = (e: React.PointerEvent) => {
    if (pan.current && wrap.current) { wrap.current.scrollBy(pan.current.x - e.clientX, pan.current.y - e.clientY); pan.current = { x: e.clientX, y: e.clientY }; return }
    const s = current.current; if (!s) return
    const p = pos(e)
    if (tool === 'eraser') { const next = eraseAt(p[0], p[1], strokes); if (next.length !== strokes.length) commit(next); return }
    s.pts.push(p)
    const c = inkCanvas.current!; const ctx = c.getContext('2d')!; const { W, H } = size.current
    ctx.setTransform(c.width / W, 0, 0, c.width / W, 0, 0)
    drawStroke(ctx, { ...s, pts: s.pts.slice(-2) }, W, H)
  }
  const up = () => {
    pan.current = null
    const s = current.current; current.current = null
    if (!s || tool === 'eraser' || !s.pts.length) return
    commit([...strokes, s])
  }
  const undo = () => { const prev = history[history.length - 1]; if (!prev) return; setHistory(h => h.slice(0, -1)); setStrokes(prev); redrawInk(prev); persist(prev) }

  const pickTool = (t: Tool) => { setTool(t); if (t === 'pen' && !penColours.includes(colour)) setColour(penColours[0]); if (t === 'hl' && !hlColours.includes(colour)) setColour(hlColours[0]) }
  const mm = Math.floor(elapsed / 60000), ss = Math.floor((elapsed % 60000) / 1000)
  const pages = doc?.numPages ?? paper.pages ?? 1

  // Rendered into the app root, outside .content: the page content is scaled with CSS zoom (text size setting) and animated with
  // transforms, and on iPad Safari both shift pointer coordinates, so ink landed away from the Pencil.
  return createPortal(
    <div className="paper-viewer" role="dialog" aria-modal="true" aria-label={paper.name}>
      <div className="paper-toolbar">
        <strong className="paper-name">{paper.name}</strong>
        <div className="tool-group">
          <button className={`tool-btn ${tool === 'pen' ? 'on' : ''}`} onClick={() => pickTool('pen')} aria-label="Pen"><PenLine size={16} /></button>
          <button className={`tool-btn ${tool === 'hl' ? 'on' : ''}`} onClick={() => pickTool('hl')} aria-label="Highlighter"><Highlighter size={16} /></button>
          <button className={`tool-btn ${tool === 'eraser' ? 'on' : ''}`} onClick={() => pickTool('eraser')} aria-label="Eraser"><Eraser size={16} /></button>
          {tool !== 'eraser' && (tool === 'pen' ? penColours : hlColours).map(c => <button key={c} className={`swatch ${colour === c ? 'on' : ''}`} style={{ background: c }} onClick={() => setColour(c)} aria-label={`Colour ${c}`} />)}
        </div>
        <div className="tool-group">
          <button className="tool-btn" onClick={undo} disabled={!history.length} aria-label="Undo"><Undo2 size={16} /></button>
          <button className="tool-btn" onClick={() => strokes.length && commit([])} disabled={!strokes.length} aria-label="Clear this page"><Trash2 size={16} /></button>
          <button className={`tool-btn ${pencilOnly ? 'on' : ''}`} onClick={() => setPencilOnly(v => !v)} aria-pressed={pencilOnly} title="Pencil only: fingers scroll, Pencil writes"><Hand size={16} /></button>
          <button className="tool-btn" onClick={() => setZoom(z => Math.max(1, z - 0.25))} disabled={zoom <= 1} aria-label="Zoom out"><ZoomOut size={16} /></button>
          <button className="tool-btn" onClick={() => setZoom(z => Math.min(2.5, z + 0.25))} aria-label="Zoom in"><ZoomIn size={16} /></button>
          <button className={`tool-btn ${timerStart !== null ? 'on' : ''}`} onClick={() => { if (timerStart === null) setTimerStart(Date.now() - elapsed); else setTimerStart(null) }} aria-label="Timer"><Timer size={16} />{(elapsed > 0 || timerStart !== null) && <span className="timer-text">{mm}:{String(ss).padStart(2, '0')}</span>}</button>
        </div>
        <div className="tool-group">
          <button className="tool-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1} aria-label="Previous page"><ChevronLeft size={16} /></button>
          <span className="page-count">{page} / {pages}</span>
          <button className="tool-btn" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page >= pages} aria-label="Next page"><ChevronRight size={16} /></button>
          {remote && <a className="tool-btn" href={remote.url} target="_blank" rel="noopener noreferrer" aria-label="Open on PMT" title="Open on PMT"><ExternalLink size={16} /></a>}
          <button className="tool-btn" onClick={onClose} aria-label="Close paper"><X size={18} /></button>
        </div>
      </div>
      <div className="paper-scroll" ref={wrap}>
        {error === 'remote' && remote ? (
          <div className="paper-error">
            <p>This view can't load files from PMT directly, so open it on their site instead.</p>
            <p><a className="primary-button" href={remote.url} target="_blank" rel="noopener noreferrer">Open the PDF <ExternalLink size={12} /></a> <a className="ghost-button" href={remote.site} target="_blank" rel="noopener noreferrer">PMT page</a></p>
          </div>
        ) : error ? <div className="paper-error">{error}</div> : !doc ? <div className="paper-error">Opening…</div> : null}
        <div className="paper-page" style={{ display: doc && !error ? 'block' : 'none' }}>
          <canvas ref={pdfCanvas} />
          <canvas ref={inkCanvas} className={`ink ${tool}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={e => { if (e.pointerType !== 'pen') up() }} />
        </div>
      </div>
      <div className="paper-hint">{pencilOnly ? 'Pencil writes, finger scrolls.' : 'Finger and Pencil both write.'} Ink saves automatically on this device.{remote ? ' Notes © Physics & Maths Tutor, loaded from their site.' : ''}</div>
    </div>
  , document.querySelector('.app') ?? document.body)
}
