import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, Bookmark, ExternalLink, FileText, Layers3, Plus, Trash2 } from 'lucide-react'
import { subjects, subjectById, topicById, type SubjectId } from '../data/subjects'
import { lessons } from '../data/content/lessons'
import { officialLinks, otherLinks, pmtLinks, type ResourceLink } from '../data/content/resources'
import { videoLibrary, type Video } from '../data/videoLibrary'
import { uid, useStore } from '../state/store'
import { Rich } from '../components/Rich'
import { VideoCard, VideoPlayer } from '../components/VideoCard'
import { WebViewer } from '../components/WebViewer'
import { PmtNotesLibrary } from '../components/PmtNotes'
import { canEmbed } from '../components/VideoCard'

function LinkList({ links, inApp }: { links: ResourceLink[]; inApp?: (l: ResourceLink) => void }) {
  return (
    <div className="link-list">
      {links.map(l => (
        <div key={l.url} className="tool-row">
          <span className="tool-icon"><ExternalLink size={15} /></span>
          <span className="tool-copy"><strong>{l.label}</strong><small>{l.note}</small></span>
          <span className="link-actions">
            {inApp && canEmbed() && <button className="mini-toggle" onClick={() => inApp(l)}>Open in Aurelia</button>}
            <a className="mini-toggle" href={l.url} target="_blank" rel="noopener noreferrer">New tab <ExternalLink size={11} /></a>
          </span>
        </div>
      ))}
    </div>
  )
}

export function LibraryPage() {
  const store = useStore()
  const { state } = store
  const [params, setParams] = useSearchParams()
  const subject = (params.get('subject') as SubjectId) || 'maths'
  const s = subjectById[subject]
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [playing, setPlaying] = useState<Video | null>(null)
  const [web, setWeb] = useState<ResourceLink | null>(null)
  const bookmarked = videoLibrary.filter(v => v.subject === subject && state.videos[v.id]?.bookmarked)
  const mistakes = lessons.filter(l => l.subject === subject).flatMap(l => l.blocks.filter(b => b.type === 'mistake').map(b => ({ l, text: (b as { text: string }).text })))
  const gizmo = state.gizmo.filter(g => !g.subject || g.subject === subject)
  const addGizmo = () => {
    const u = url.trim()
    if (!/^https:\/\//.test(u)) { store.notify('Links need to start with https://'); return }
    store.update(st => ({ ...st, gizmo: [...st.gizmo, { id: uid(), title: title.trim() || 'Gizmo deck', url: u, subject }] }))
    setTitle(''); setUrl('')
  }
  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> PMT NOTES · LINKS · DECKS</div>
        <h1>Revision library<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">PMT's notes and cheat sheets for every section, your bookmarked videos and Gizmo decks, and links to the exam boards. Aurelia links to these and never copies them.</p>
      </section>
      <div className="toolbar"><div className="segmented">{subjects.map(x => <button key={x.id} className={subject === x.id ? 'on' : ''} aria-pressed={subject === x.id} onClick={() => { setParams({ subject: x.id }) }}>{x.short}</button>)}</div></div>

      <section className="panel" style={{ marginBottom: 17 }}>
        <div className="panel-heading"><div><div className="section-kicker"><FileText size={13} /> PHYSICS &amp; MATHS TUTOR</div><h2>{subject === 'maths' ? 'PMT cheat sheets' : 'PMT notes'}</h2></div><a className="text-button" href={pmtLinks[subject][0].url} target="_blank" rel="noopener noreferrer">PMT site <ExternalLink size={11} /></a></div>
        <p className="muted-copy small">{subject === 'maths' ? 'One cheat sheet per textbook chapter.' : subject === 'cs' ? 'Concise, advanced and definitions notes for each section.' : 'Detailed notes and definitions for each section, plus required practical guides.'} They open in Aurelia so you can write on them with your Pencil. Your ink stays on this device, and the notes always load from PMT.</p>
        <PmtNotesLibrary subject={subject} />
      </section>
        <div className="lower-grid first">
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker"><BookOpen size={13} /> AURELIA</div><h2>Lessons and common mistakes</h2></div></div>
            <div className="link-list">{lessons.filter(l => l.subject === subject).map(l => <Link key={l.id} to={`/lessons/${l.id}`} className="deadline-row link"><span>{l.title}</span><small>{topicById[l.topicId].topic.ref}</small></Link>)}</div>
            {mistakes.length > 0 && <details className="mistake-list"><summary>Common mistakes ({mistakes.length})</summary>{mistakes.map((m, i) => <p key={i} className="muted-copy"><strong>{m.l.title}:</strong> <Rich text={m.text} /></p>)}</details>}
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">PHYSICS &amp; MATHS TUTOR</div><h2>PMT links</h2></div></div>
            <LinkList links={pmtLinks[subject]} inApp={setWeb} />
            <p className="muted-copy small">These are PMT's own pages, shown as they are. Aurelia doesn't copy their resources.</p>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">EXAM BOARD</div><h2>Official resources</h2></div></div>
            <LinkList links={officialLinks[subject]} inApp={setWeb} />
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker"><Layers3 size={13} /> YOUR DECKS</div><h2>Gizmo</h2></div></div>
            {gizmo.length ? gizmo.map(g => <div key={g.id} className="nea-task"><a className="nea-text link" href={g.url} target="_blank" rel="noopener noreferrer">{g.title} <ExternalLink size={11} /></a><button className="icon-btn" aria-label={`Remove ${g.title}`} onClick={() => store.update(st => ({ ...st, gizmo: st.gizmo.filter(x => x.id !== g.id) }))}><Trash2 size={13} /></button></div>) : <p className="muted-copy">Paste links to your {s.short} Gizmo decks so they're one tap away. Aurelia only links to them and never edits them.</p>}
            <form className="goal-form stack" onSubmit={e => { e.preventDefault(); addGizmo() }}>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Deck name" aria-label="Deck name" />
              <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://gizmo.ai/…" aria-label="Deck link" />
              <button className="primary-button" disabled={!url.trim()}><Plus size={13} /> Add deck</button>
            </form>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">MORE FREE RESOURCES</div><h2>Elsewhere</h2></div></div>
            <LinkList links={otherLinks} inApp={setWeb} />
          </section>
        </div>
      {(
        <section className="panel" style={{ marginTop: 17 }}>
          <div className="panel-heading"><div><div className="section-kicker"><Bookmark size={13} /> SAVED</div><h2>Bookmarked videos</h2></div><Link className="text-button" to={`/videos?subject=${subject}`}>All videos</Link></div>
          {bookmarked.length ? <div className="video-grid">{bookmarked.map(v => <VideoCard key={v.id} v={v} onPlay={setPlaying} />)}</div> : <p className="muted-copy">Bookmark videos on the Videos page and they'll collect here.</p>}
        </section>
      )}
      <VideoPlayer v={playing} onClose={() => setPlaying(null)} />
      <WebViewer url={web?.url ?? null} title={web?.label ?? ''} onClose={() => setWeb(null)} />
    </>
  )
}
