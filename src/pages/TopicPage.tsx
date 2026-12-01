import { useEffect, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ClipboardCheck, Info, Layers3, Library, PlayCircle, Target } from 'lucide-react'
import { allTopics, topicById } from '../data/subjects'
import { featureStages, withParam } from '../data/stages'
import { tutorById } from '../data/tutors'
import { lessonsByTopic } from '../data/content/lessons'
import { questionsByTopic } from '../data/content/questions'
import { cardsByTopic } from '../data/content/flashcards'
import { videosForTopic } from '../lib/videos'
import { VideoCard, VideoPlayer } from '../components/VideoCard'
import type { Video } from '../data/videoLibrary'
import { statusLabels, statusOrder, useStore } from '../state/store'
import { relativeTime, useNow } from '../lib/time'
import { SubjectIcon } from '../components/SubjectIcon'
import { NotFound } from './NotFound'
import { PmtNotesForTopic } from '../components/PmtNotes'

interface ToolRow { key: string; label: string; to: string; icon: typeof BookOpen; blurb: ReactNode }

export function TopicPage() {
  const { topicId } = useParams()
  const lookup = topicId ? topicById[topicId] : undefined
  const store = useStore()
  const now = useNow()
  const rec = lookup ? store.topic(lookup.topic.id) : undefined
  const [notes, setNotes] = useState(rec?.notes ?? '')
  const [playing, setPlaying] = useState<Video | null>(null)

  useEffect(() => {
    if (!lookup) return
    store.markOpened(lookup.topic.id, lookup.subject.id, lookup.topic.title)
    setNotes(store.state.topics[lookup.topic.id]?.notes ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId])

  useEffect(() => {
    if (!lookup) return
    const t = window.setTimeout(() => { if (notes !== (store.state.topics[lookup.topic.id]?.notes ?? '')) store.setNotes(lookup.topic.id, notes) }, 500)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes])

  if (!lookup || !rec) return <NotFound />
  const { subject, section, topic } = lookup
  const siblings = allTopics.filter(t => t.subject.id === subject.id)
  const idx = siblings.findIndex(t => t.topic.id === topic.id)
  const prev = siblings[idx - 1]
  const next = siblings[idx + 1]
  const lesson = lessonsByTopic[topic.id]?.[0]
  const qs = questionsByTopic[topic.id]?.length ?? 0
  const cards = cardsByTopic[topic.id]?.length ?? 0
  const vids = videosForTopic(topic.id, store.state.showOtherOptions)
  const sectionQs = section.topics.reduce((n, t) => n + (questionsByTopic[t.id]?.length ?? 0), 0)
  const tools: ToolRow[] = [
    { key: 'lesson', label: 'Lesson', icon: BookOpen, to: lesson ? `/lessons/${lesson.id}` : `/lessons?subject=${subject.id}`, blurb: lesson ? `${lesson.title} · ${lesson.minutes} min` : 'No written lesson for this topic yet. See all lessons' },
    { key: 'videos', label: 'Videos', icon: PlayCircle, to: `/videos?subject=${subject.id}&topic=${topic.id}`, blurb: `${vids.direct.length} for this topic${vids.section.length ? `, ${vids.section.length} section overviews` : ''}` },
    { key: 'practice', label: 'Practice questions', icon: Target, to: withParam(featureStages.practice.path, `topic=${topic.id}`), blurb: qs ? `${qs} questions with worked solutions` : 'None for this topic yet. Try the tutor\'s Test me mode' },
    { key: 'cards', label: 'Flashcards', icon: Layers3, to: withParam(featureStages.flashcards.path, `topic=${topic.id}`), blurb: cards ? `${cards} cards` : 'No cards for this topic yet' },
    { key: 'diag', label: 'Diagnostic quiz', icon: ClipboardCheck, to: withParam(featureStages.diagnostic.path, `subject=${subject.id}`), blurb: sectionQs ? `${section.title}: find your starting point` : 'Not enough questions in this section yet' },
    { key: 'notes', label: 'Revision library', icon: Library, to: `/library?subject=${subject.id}`, blurb: 'All PMT notes for this subject, plus exam board links' },
    { key: 'tutor', label: `Ask ${tutorById[subject.id].name}`, icon: Brain, to: `/tutors?subject=${subject.id}&topic=${topic.id}`, blurb: `Teach, guide, test or mark: ${topic.title}` }
  ]

  return (
    <>
      <Link className="back-link" to={`/subjects/${subject.id}?section=${section.id}`}><ArrowLeft size={14} /> {subject.name} · {section.title}</Link>
      <section className={`topic-hero ${subject.tone}`}>
        <span className="subject-icon big"><SubjectIcon id={subject.id} size={24} /></span>
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> {subject.board.toUpperCase()} {subject.code} · SPEC {topic.ref}</div>
          <h1>{topic.title}<span className="greeting-dot">.</span></h1>
          <p className="welcome-sub">{section.title}{section.blurb ? ` · ${section.blurb}` : ''}{topic.note ? ` · ${topic.note}` : ''}</p>
        </div>
      </section>

      <div className="topic-layout">
        <div className="topic-main">
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">WHERE YOU ARE</div><h2>Topic status</h2></div>{rec.updated && <span className="muted-copy small">Updated {relativeTime(rec.updated, now)}</span>}</div>
            <div className="status-chooser" role="radiogroup" aria-label="Topic status">
              {statusOrder.map(s => (
                <button key={s} role="radio" aria-checked={rec.status === s} className={`status-choice status-${s} ${rec.status === s ? 'chosen' : ''}`} onClick={() => store.setStatus(topic.id, subject.id, topic.title, s)}>
                  {statusLabels[s]}
                </button>
              ))}
            </div>
            <div className="divider" />
            <div className="panel-heading compact"><div><div className="section-kicker">HOW SURE DO YOU FEEL?</div><h2>Self-rated confidence</h2></div></div>
            <div className="confidence-row" role="radiogroup" aria-label="Confidence from 1 to 5">
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} role="radio" aria-checked={rec.confidence === n} className={`confidence-dot ${rec.confidence && n <= rec.confidence ? 'on' : ''}`}
                  onClick={() => store.setConfidence(topic.id, subject.id, topic.title, rec.confidence === n ? undefined : n)}>{n}</button>
              ))}
              <span className="muted-copy small">{rec.confidence ? ['', 'Very unsure', 'Shaky', 'Getting there', 'Fairly sure', 'Very sure'][rec.confidence] : 'Not rated'}</span>
            </div>
            <div className="info-note"><Info size={14} /> Only you change these. Opening this page or watching a video won't mark a topic as learned. Your practice and exam results show on the Progress page.</div>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">STUDY THIS TOPIC</div><h2>Learning materials</h2></div></div>
            <div className="tool-list">
              {tools.map(tool => {
                const Icon = tool.icon
                return (
                  <Link key={tool.key} to={tool.to} className="tool-row">
                    {tool.key === 'tutor' ? <img className="tool-icon chibi" src={tutorById[subject.id].chibi} alt="" /> : <span className={`tool-icon tone-${subject.tone}`}><Icon size={17} /></span>}
                    <span className="tool-copy"><strong>{tool.label}</strong><small>{tool.blurb}</small></span>
                  </Link>
                )
              })}
            </div>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">PHYSICS &amp; MATHS TUTOR</div><h2>{subject.id === 'maths' ? 'PMT cheat sheet' : 'PMT notes'}</h2></div></div>
            <PmtNotesForTopic subject={subject.id} sectionId={section.id} topicId={topic.id} />
          </section>
          {vids.direct.length > 0 && (
            <section className="panel">
              <div className="panel-heading"><div><div className="section-kicker">FROM YOUR PLAYLISTS</div><h2>Videos for this topic</h2></div><Link className="text-button" to={`/videos?subject=${subject.id}&topic=${topic.id}`}>All</Link></div>
              <div className="video-grid">{vids.direct.slice(0, 6).map(v => <VideoCard key={v.id} v={v} onPlay={setPlaying} showPlace={false} />)}</div>
              {vids.direct.length > 6 && <p className="muted-copy small">+{vids.direct.length - 6} more on the Videos page.</p>}
            </section>
          )}
        </div>

        <aside className="topic-side">
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">PRIVATE TO YOU</div><h2>My notes</h2></div></div>
            <textarea className="notes-area" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Jot down anything: what clicked, what didn't, questions for your teacher…" aria-label={`Notes for ${topic.title}`} />
            <div className="muted-copy small">Saved automatically. For handwritten work, open a paper in the Exam centre.</div>
          </section>
          <section className="panel topic-nav-panel">
            {prev ? <Link to={`/subjects/${subject.id}/topic/${prev.topic.id}`} className="topic-nav-link"><ArrowLeft size={14} /><span><small>Previous</small>{prev.topic.title}</span></Link> : <span />}
            {next && <Link to={`/subjects/${subject.id}/topic/${next.topic.id}`} className="topic-nav-link right"><span><small>Next</small>{next.topic.title}</span><ArrowRight size={14} /></Link>}
          </section>
        </aside>
      </div>
      <VideoPlayer v={playing} onClose={() => setPlaying(null)} />
    </>
  )
}
