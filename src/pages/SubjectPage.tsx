import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { BarChart3, BookOpen, Brain, ChevronDown, ChevronRight, FileText, Layers3, Library, PlayCircle, Target, Theater } from 'lucide-react'
import { exams, neaDeadlines } from '../data/exams'
import { subjectById, type SubjectId } from '../data/subjects'
import { featureStages, withParam } from '../data/stages'
import { statusLabels, statusOrder, useStore, type Grade, type TopicStatus } from '../state/store'
import { subjectStats } from '../lib/progress'
import { countdownLabel, daysUntil, parseLocal, relativeTime, useNow } from '../lib/time'
import { SubjectIcon } from '../components/SubjectIcon'
import { StatusBar } from '../components/StatusBar'
import { NotFound } from './NotFound'

const grades: Grade[] = ['A*', 'A', 'B', 'C', 'D', 'E']

const resources = [
  { ...featureStages.lessons, icon: BookOpen },
  { ...featureStages.videos, icon: PlayCircle },
  { ...featureStages.notes, icon: Library },
  { ...featureStages.flashcards, icon: Layers3 },
  { ...featureStages.practice, icon: Target },
  { ...featureStages.tutor, icon: Brain },
  { ...featureStages.papers, icon: FileText },
  { ...featureStages.progress, icon: BarChart3 }
]

export function SubjectPage() {
  const { subjectId } = useParams()
  const subject = subjectById[subjectId as SubjectId]
  const [params] = useSearchParams()
  const focus = params.get('section')
  const store = useStore()
  const { state } = store
  const now = useNow()
  const [open, setOpen] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<TopicStatus | 'all'>('all')

  useEffect(() => {
    if (!subject) return
    const target = focus && subject.sections.some(s => s.id === focus) ? focus : null
    setOpen(new Set(target ? [target] : []))
    if (target) window.setTimeout(() => document.getElementById(`sec-${target}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }, [subject, focus])

  const stats = useMemo(() => (subject ? subjectStats(subject, state) : undefined), [subject, state])
  if (!subject || !stats) return <NotFound />

  const toggle = (id: string) => setOpen(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  const status = (id: string) => state.topics[id]?.status ?? 'not-started'

  const nextUp = (['revisit', 'learning', 'practising', 'not-started'] as TopicStatus[]).flatMap(want =>
    subject.sections.flatMap(sec => sec.topics.filter(t => status(t.id) === want).map(t => ({ t, sec, want })))
  ).slice(0, 4)
  const activity = state.activity.filter(a => a.subject === subject.id).slice(0, 5)
  const subjectExams = exams.filter(e => e.subject === subject.id)

  return (
    <>
      <section className={`subject-hero ${subject.tone}`}>
        <div className="subject-hero-main">
          <span className="subject-icon big"><SubjectIcon id={subject.id} size={26} /></span>
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> {subject.board.toUpperCase()} · {subject.qualification.toUpperCase()} · {subject.code}</div>
            <h1>{subject.name}<span className="greeting-dot">.</span></h1>
            <p className="welcome-sub wide">{subject.overview}</p>
          </div>
        </div>
        <div className="subject-hero-side">
          <label className="target-select">
            <span>Target grade</span>
            <select value={state.targets[subject.id] ?? ''} onChange={e => store.setTarget(subject.id, (e.target.value || undefined) as Grade | undefined)}>
              <option value="">Not set</option>
              {grades.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </label>
          <div className="muted-copy small">Predicted grades will only appear once there is real assessment evidence.</div>
        </div>
      </section>

      <section className="stat-row">
        <div className="stat-tile"><strong>{stats.coveragePct}%</strong><span>Topics started</span><small>{stats.covered} of {stats.total} · coverage, not mastery</small></div>
        <div className="stat-tile"><strong>{stats.confident}</strong><span>Marked confident</span><small>{stats.confidentPct}% of the specification</small></div>
        <div className="stat-tile"><strong>{stats.counts.revisit}</strong><span>Need revisiting</span><small>Flagged by you</small></div>
        <div className="stat-tile"><strong>{stats.avgConfidence ?? '—'}</strong><span>Average self-rated confidence</span><small>{stats.rated ? `Across ${stats.rated} rated topics` : 'Rate topics from their pages'}</small></div>
      </section>

      <div className="subject-layout">
        <section className="panel topics-panel">
          <div className="panel-heading">
            <div><div className="section-kicker">SPECIFICATION</div><h2>Topics</h2></div>
            <div className="heading-actions">
              <select className="small-select" value={filter} onChange={e => setFilter(e.target.value as TopicStatus | 'all')} aria-label="Filter topics by status">
                <option value="all">All statuses</option>
                {statusOrder.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
              </select>
              <button className="text-button" onClick={() => setOpen(open.size === subject.sections.length ? new Set() : new Set(subject.sections.map(s => s.id)))}>
                {open.size === subject.sections.length ? 'Collapse all' : 'Expand all'}
              </button>
            </div>
          </div>
          <StatusBar stats={stats} />
          <div className="section-list">
            {subject.sections.map(sec => {
              const isOpen = open.has(sec.id) || filter !== 'all'
              const topics = sec.topics.filter(t => filter === 'all' || status(t.id) === filter)
              if (filter !== 'all' && topics.length === 0) return null
              const started = sec.topics.filter(t => status(t.id) !== 'not-started').length
              return (
                <div key={sec.id} id={`sec-${sec.id}`} className={`spec-section ${isOpen ? 'open' : ''}`}>
                  <button className="spec-section-head" aria-expanded={isOpen} onClick={() => toggle(sec.id)}>
                    {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    <span className="spec-section-title">
                      <strong>{sec.ref ? `${sec.ref} ` : ''}{sec.title}</strong>
                      <small>{sec.blurb ? `${sec.blurb} · ` : ''}{sec.topics.length} topics · {started} started</small>
                    </span>
                    <span className="mini-progress wide"><i style={{ width: `${(started / sec.topics.length) * 100}%` }} /></span>
                  </button>
                  {isOpen && (
                    <div className="spec-topics">
                      {topics.map(t => (
                        <div key={t.id} className="topic-row">
                          <Link to={`/subjects/${subject.id}/topic/${t.id}`} className="topic-row-link">
                            <span className="topic-ref">{t.ref}</span>
                            <span className="topic-title">{t.title}{t.note && <small>{t.note}</small>}</span>
                          </Link>
                          <select
                            className={`status-select status-${status(t.id)}`}
                            value={status(t.id)}
                            aria-label={`Status for ${t.title}`}
                            onChange={e => store.setStatus(t.id, subject.id, t.title, e.target.value as TopicStatus)}
                          >
                            {statusOrder.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
                          </select>
                        </div>
                      ))}
                      <div className="section-bulk">
                        <span>Set every topic in this section to</span>
                        <select value="" aria-label={`Set all ${sec.title} topics`} onChange={e => {
                          const v = e.target.value as TopicStatus
                          if (!v) return
                          sec.topics.forEach(t => store.setStatus(t.id, subject.id, t.title, v))
                          store.notify(`${sec.title}: all topics set to ${statusLabels[v].toLowerCase()}`)
                        }}>
                          <option value="">Choose…</option>
                          {statusOrder.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <aside className="subject-side">
          {subject.id === 'cs' && (
            <section className="panel nea-panel">
              <div className="panel-heading"><div><div className="section-kicker"><Theater size={14} /> NEA · STAGESEAT</div><h2>Deadlines</h2></div></div>
              {neaDeadlines.map(d => {
                const left = daysUntil(d.iso, now)
                return (
                  <div key={d.id} className={`deadline-row ${left < 0 ? 'passed' : ''}`}>
                    <span><strong>{d.label.replace('NEA ', '').replace(/^./, c => c.toUpperCase())}</strong><small>{d.approx ? 'Late January 2027' : parseLocal(d.iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</small></span>
                    <em>{d.approx ? `~${left} days` : countdownLabel(left)}</em>
                  </div>
                )
              })}
              <Link className="planner-link" to="/nea">StageSeat workspace and tutor <ChevronRight size={14} /></Link>
            </section>
          )}

          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">BASED ON YOUR STATUSES</div><h2>Recommended next</h2></div></div>
            <div className="suggestion-list">
              {nextUp.map(({ t, sec, want }) => (
                <Link key={t.id} to={`/subjects/${subject.id}/topic/${t.id}`} className="suggestion">
                  <span className={`suggestion-dot ${subject.tone}`} />
                  <span className="suggestion-copy"><strong>{t.title}</strong><span>{sec.title} · {want === 'not-started' ? 'next in spec order' : statusLabels[want].toLowerCase()}</span></span>
                  <ChevronRight size={15} className="faint" />
                </Link>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">STUDY TOOLS</div><h2>Learning materials</h2></div></div>
            <div className="resource-grid">
              {resources.map(r => {
                const Icon = r.icon
                return (
                  <Link key={r.key} to={withParam(r.path, `subject=${subject.id}`)} className="resource-tile">
                    <Icon size={17} /><span>{r.label}</span><small>{r.blurb}</small>
                  </Link>
                )
              })}
            </div>
            <div className="muted-copy small">Each opens filtered to {subject.name}.</div>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">{subject.code}</div><h2>Exams</h2></div></div>
            {subjectExams.map(e => (
              <div key={e.id} className={`deadline-row ${daysUntil(e.iso, now) < 0 ? 'passed' : ''}`}>
                <span><strong>{e.paper}</strong><small>{parseLocal(e.iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · {e.session} · {e.duration}</small></span>
                <em>{countdownLabel(daysUntil(e.iso, now))}</em>
              </div>
            ))}
            <ul className="paper-notes">{subject.papers.map(p => <li key={p}>{p}</li>)}</ul>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">{subject.name.toUpperCase()}</div><h2>Recent activity</h2></div></div>
            {activity.length === 0 && <div className="muted-copy">Nothing recorded for {subject.name} yet.</div>}
            <div className="activity-list">
              {activity.map(a => (
                <div key={a.id} className="activity-row"><span className={`tiny-dot ${subject.tone}-dot`} /><span className="activity-copy"><span>{a.text}</span><small>{relativeTime(a.at, now)}</small></span></div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  )
}

