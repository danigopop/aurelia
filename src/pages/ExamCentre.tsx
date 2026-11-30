import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, FilePlus2, FileText, Link2, Plus, Trash2 } from 'lucide-react'
import { exams } from '../data/exams'
import { subjects, subjectById, type SubjectId } from '../data/subjects'
import { officialLinks, pmtLinks } from '../data/content/resources'
import { uid, useStore, type PaperRecord } from '../state/store'
import { idb } from '../lib/idb'
import { fetchPdf } from '../lib/fetchPdf'
import { countdownLabel, daysUntil, parseLocal, useNow } from '../lib/time'
import { SubjectIcon } from '../components/SubjectIcon'
import { PaperViewer } from '../components/PaperViewer'

function guessSubject(name: string): SubjectId | undefined {
  const n = name.toLowerCase()
  if (/9ma0|math|pure|stat|mech/.test(n)) return 'maths'
  if (/7408|phys|astro/.test(n)) return 'physics'
  if (/7517|comp|cs\b|computer/.test(n)) return 'cs'
  return undefined
}

export function ExamCentrePage() {
  const store = useStore()
  const { state } = store
  const now = useNow()
  const fileInput = useRef<HTMLInputElement>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [filter, setFilter] = useState<SubjectId | ''>('')
  const [form, setForm] = useState({ subject: 'maths' as SubjectId, paper: '', date: new Date().toISOString().slice(0, 10), score: '', max: '' })
  const open = state.papers.find(p => p.id === openId)

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy(true)
    const added: PaperRecord[] = []
    for (const f of Array.from(files)) {
      if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) { store.notify(`${f.name} isn't a PDF`); continue }
      const id = uid()
      try {
        await idb.put('files', id, f)
        added.push({ id, name: f.name.replace(/\.pdf$/i, ''), subject: guessSubject(f.name), added: new Date().toISOString(), bytes: f.size })
      } catch { store.notify(`Couldn't save ${f.name}. Storage may be full.`) }
    }
    if (added.length) {
      store.update(s => ({ ...s, papers: [...added, ...s.papers] }))
      store.notify(`Added ${added.length} paper${added.length === 1 ? '' : 's'}`)
    }
    setBusy(false)
    if (fileInput.current) fileInput.current.value = ''
  }
  const [link, setLink] = useState('')
  const [linkBusy, setLinkBusy] = useState(false)
  const [linkErr, setLinkErr] = useState('')
  const addLink = async () => {
    const lines = link.split(/\s+/).filter(Boolean)
    if (!lines.length) return
    setLinkBusy(true); setLinkErr('')
    const added: PaperRecord[] = [], failed: string[] = []
    for (const l of lines) {
      try {
        const { blob, name } = await fetchPdf(l)
        const id = uid()
        await idb.put('files', id, blob)
        added.push({ id, name, subject: guessSubject(name + ' ' + l), added: new Date().toISOString(), bytes: blob.size })
      } catch (e) { failed.push(l); setLinkErr(e instanceof Error ? e.message : String(e)) }
    }
    if (added.length) {
      store.update(s => ({ ...s, papers: [...added, ...s.papers] }))
      store.notify(`Added ${added.length} paper${added.length === 1 ? '' : 's'}`)
    }
    setLink(failed.join('\n'))
    setLinkBusy(false)
  }
  const remove = async (p: PaperRecord) => {
    store.update(s => ({ ...s, papers: s.papers.filter(x => x.id !== p.id) }))
    await idb.del('files', p.id).catch(() => undefined)
    for (let i = 1; i <= (p.pages ?? 60); i++) idb.del('ink', `${p.id}:${i}`).catch(() => undefined)
  }
  const logResult = () => {
    const score = Number(form.score), max = Number(form.max)
    if (!form.paper.trim() || !(max > 0) || score < 0 || score > max) { store.notify('Enter the paper name and a valid score'); return }
    store.update(s => ({ ...s, results: [...s.results, { id: uid(), subject: form.subject, paper: form.paper.trim(), date: form.date, score, max }] }))
    store.log({ kind: 'paper', subject: form.subject, text: `Logged ${form.paper.trim()}: ${score}/${max}` })
    setForm(f => ({ ...f, paper: '', score: '', max: '' }))
  }
  const papers = state.papers.filter(p => !filter || p.subject === filter)
  const mb = state.papers.reduce((n, p) => n + p.bytes, 0) / 1048576

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> PAPERS · APPLE PENCIL · RESULTS</div>
        <h1>Exam centre<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Add papers you've downloaded, or paste a link to one, write on them with Apple Pencil, then log your marks. Papers stay private on this device; Aurelia never uploads or shares them.</p>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div><div className="section-kicker">YOUR PAPERS · {mb.toFixed(1)} MB ON THIS DEVICE</div><h2>{state.papers.length ? `${state.papers.length} paper${state.papers.length === 1 ? '' : 's'}` : 'No papers yet'}</h2></div>
          <button className="primary-button" onClick={() => fileInput.current?.click()} disabled={busy}><FilePlus2 size={14} /> {busy ? 'Adding…' : 'Add papers'}</button>
          <input ref={fileInput} type="file" accept="application/pdf,.pdf" multiple hidden onChange={e => addFiles(e.target.files)} />
        </div>
        <div className="link-import">
          <div className="link-import-row">
            <Link2 size={14} aria-hidden />
            <textarea rows={1} value={link} onChange={e => setLink(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addLink() } }} placeholder="Or paste a link to a PDF (one per line for several)" aria-label="PDF link" disabled={linkBusy} />
            <button className="ghost-button" onClick={addLink} disabled={linkBusy || !link.trim()}>{linkBusy ? 'Downloading…' : 'Add from link'}</button>
          </div>
          {linkErr && <p className="muted-copy small link-import-err">{linkErr}</p>}
        </div>
        {state.papers.length > 0 && <div className="segmented small">{[['', 'All'], ...subjects.map(s => [s.id, s.short])].map(([id, l]) => <button key={id} className={filter === id ? 'on' : ''} onClick={() => setFilter(id as SubjectId | '')}>{l}</button>)}</div>}
        {papers.length ? (
          <div className="paper-list">
            {papers.map(p => (
              <div key={p.id} className="paper-row">
                <button className="paper-open" onClick={() => setOpenId(p.id)}>
                  <span className={`exam-subject-mark ${p.subject ? subjectById[p.subject].tone : ''}`}>{p.subject ? <SubjectIcon id={p.subject} /> : <FileText size={15} />}</span>
                  <span className="exam-details"><strong>{p.name}</strong><span>{p.pages ? `${p.pages} pages · ` : ''}{p.lastPage && p.lastPage > 1 ? `last on page ${p.lastPage} · ` : ''}added {new Date(p.added).toLocaleDateString('en-GB')}</span></span>
                </button>
                <select className="small-select" value={p.subject ?? ''} aria-label="Subject" onChange={e => store.update(s => ({ ...s, papers: s.papers.map(x => (x.id === p.id ? { ...x, subject: (e.target.value || undefined) as SubjectId | undefined } : x)) }))}>
                  <option value="">Subject?</option>{subjects.map(s => <option key={s.id} value={s.id}>{s.short}</option>)}
                </select>
                <button className="icon-btn" onClick={() => remove(p)} aria-label={`Remove ${p.name}`}><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        ) : (
          <div className="how-to">
            <p className="muted-copy"><strong>How to add papers on iPad:</strong> open a paper from the links below, tap Share, then Save to Files (an iCloud Drive folder works on both your iPad and phone). Then tap <em>Add papers</em> and select as many PDFs as you like at once. Or long-press a PDF link, copy it, and paste it in the box above.</p>
          </div>
        )}
      </section>

      <div className="lower-grid">
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">WHERE TO GET PAPERS</div><h2>Official and PMT links</h2></div></div>
          {subjects.map(s => (
            <div key={s.id} className="link-group">
              <div className="video-group-title">{s.name}</div>
              {[...officialLinks[s.id].slice(0, 1), ...pmtLinks[s.id].slice(1, 2)].map(l => <a key={l.url} className="deadline-row link" href={l.url} target="_blank" rel="noopener noreferrer"><span>{l.label}</span><ExternalLink size={12} /></a>)}
            </div>
          ))}
        </section>
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">RESULTS</div><h2>Log a paper</h2></div></div>
          <form className="result-form" onSubmit={e => { e.preventDefault(); logResult() }}>
            <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value as SubjectId }))} aria-label="Subject">{subjects.map(s => <option key={s.id} value={s.id}>{s.short}</option>)}</select>
            <input value={form.paper} onChange={e => setForm(f => ({ ...f, paper: e.target.value }))} placeholder="Paper, e.g. June 2023 Paper 1" aria-label="Paper name" />
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} aria-label="Date sat" />
            <span className="score-inputs"><input inputMode="numeric" value={form.score} onChange={e => setForm(f => ({ ...f, score: e.target.value }))} placeholder="Score" aria-label="Score" /> / <input inputMode="numeric" value={form.max} onChange={e => setForm(f => ({ ...f, max: e.target.value }))} placeholder="Out of" aria-label="Out of" /></span>
            <button className="primary-button"><Plus size={13} /> Save result</button>
          </form>
          {state.results.length > 0 && (
            <div className="mini-table">{[...state.results].reverse().slice(0, 8).map(r => (
              <div key={r.id} className="deadline-row"><span>{subjectById[r.subject].short} · {r.paper}</span><strong>{r.score}/{r.max} ({Math.round((r.score / r.max) * 100)}%)</strong>
                <button className="icon-btn" aria-label="Remove result" onClick={() => store.update(s => ({ ...s, results: s.results.filter(x => x.id !== r.id) }))}><Trash2 size={13} /></button></div>
            ))}</div>
          )}
          <p className="muted-copy small">See trends on the <Link to="/progress">Progress</Link> page. Mark with the official mark scheme; Aurelia doesn't estimate grades from marks.</p>
        </section>
      </div>

      <section className="panel exams-panel">
        <div className="panel-heading"><div><div className="section-kicker">SUMMER 2027</div><h2>Your exam timetable</h2></div></div>
        <div className="exam-list">
          {exams.map(exam => {
            const d = parseLocal(exam.iso)
            const left = daysUntil(exam.iso, now)
            const s = subjectById[exam.subject]
            return (
              <Link className={`exam-row ${left < 0 ? 'passed' : ''}`} key={exam.id} to={`/subjects/${exam.subject}`}>
                <div className="exam-date"><strong>{d.getDate()} {d.toLocaleDateString('en-GB', { month: 'short' })}</strong><span>{d.toLocaleDateString('en-GB', { weekday: 'long' })}</span></div>
                <div className={`exam-subject-mark ${s.tone}`}><SubjectIcon id={exam.subject} /></div>
                <div className="exam-details"><strong>{exam.paper}</strong><span>{exam.session} · {exam.duration}</span></div>
                <span className="exam-countdown">{countdownLabel(left)}</span>
              </Link>
            )
          })}
        </div>
      </section>
      {open && <PaperViewer key={open.id} paper={open} onClose={() => setOpenId(null)} />}
    </>
  )
}
