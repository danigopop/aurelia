import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, X, Brain, CheckCircle2, Circle, Clock, Hash, Lightbulb, Link2, Puzzle, PlayCircle, RotateCcw, Sparkles, Target } from 'lucide-react'
import { lessons } from '../data/content/lessons'
import type { ExerciseItem, Lesson, LessonBlock, Question } from '../data/content/types'
import { subjects, subjectById, topicById, type SubjectId } from '../data/subjects'
import { useStore, type Grade } from '../state/store'
import { Rich } from '../components/Rich'
import { QuestionCard } from '../components/QuestionCard'
import { AiMarker } from '../components/AiMarker'
import { SubjectIcon } from '../components/SubjectIcon'
import { videosForTopic } from '../lib/videos'
import { questionsByTopic } from '../data/content/questions'
import { tutorById } from '../data/tutors'
import { NotFound } from './NotFound'

const specOrder: Record<string, number> = {}
subjects.forEach(sub => { let i = 0; sub.sections.forEach(sec => sec.topics.forEach(t => { specOrder[t.id] = i++ })) })

/** A subject's lessons in specification order (the order of the Lessons page). */
function lessonsInOrder(subject: SubjectId) {
  return lessons.filter(l => l.subject === subject && topicById[l.topicId])
    .map((l, i) => ({ l, i }))
    .sort((a, b) => (specOrder[a.l.topicId] ?? 999) - (specOrder[b.l.topicId] ?? 999) || a.i - b.i)
    .map(x => x.l)
}

const UP_NEXT_MS = 5 * 60 * 1000
function UpNext({ next, auto, chibi, tutor, onStay }: { next: Lesson; auto: boolean; chibi: string; tutor: string; onStay: () => void }) {
  const navigate = useNavigate()
  const [deadline] = useState(() => Date.now() + UP_NEXT_MS)
  const [left, setLeft] = useState(UP_NEXT_MS)
  const go = () => navigate(`/lessons/${next.id}`)
  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => {
      const ms = deadline - Date.now()
      if (ms <= 0) { window.clearInterval(id); go() } else setLeft(ms)
    }, 1000)
    return () => window.clearInterval(id)
  }, [auto, deadline]) // eslint-disable-line react-hooks/exhaustive-deps
  const secs = Math.ceil(left / 1000)
  return (
    <div className="up-next" role="dialog" aria-label="Up next">
      <img src={chibi} alt={tutor} className="up-next-img" />
      <div className="up-next-body">
        <div className="section-kicker">NICE WORK · UP NEXT</div>
        <strong>{next.title}</strong>
        <small>{next.minutes} min{auto ? <> · moving on in <span className="up-next-time">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</span></> : ''}</small>
        <div className="up-next-actions">
          <button className="primary-button" onClick={go}>Go now <ArrowRight size={13} /></button>
          <button className="ghost-button" onClick={onStay}>Stay here</button>
        </div>
      </div>
      <button className="up-next-close" onClick={onStay} aria-label="Close"><X size={14} /></button>
    </div>
  )
}

export function LessonsPage() {
  const { state } = useStore()
  const [params, setParams] = useSearchParams()
  const subject = (params.get('subject') as SubjectId) || 'maths'
  const s = subjectById[subject]
  const [query, setQuery] = useState('')
  const [section, setSection] = useState('all')
  const [show, setShow] = useState<'all' | 'todo' | 'done'>('all')
  useEffect(() => { setSection('all') }, [subject])
  const mine = lessonsInOrder(subject)
  const done = mine.filter(l => state.lessons[l.id]?.done).length
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = mine.filter(l => {
    const t = topicById[l.topicId]
    if (section !== 'all' && t.section.id !== section) return false
    const isDone = !!state.lessons[l.id]?.done
    if (show === 'done' && !isDone) return false
    if (show === 'todo' && isDone) return false
    if (!words.length) return true
    const hay = `${l.title} ${l.intro} ${t.topic.title} ${t.topic.ref} ${t.section.title}`.toLowerCase()
    return words.every(w => hay.includes(w))
  })
  const groups: { id: string; title: string; ref?: string; items: typeof shown }[] = []
  shown.forEach(l => {
    const t = topicById[l.topicId]
    const g = groups.find(x => x.id === t.section.id)
    if (g) g.items.push(l); else groups.push({ id: t.section.id, title: t.section.title, ref: t.section.ref, items: [l] })
  })
  const sectionsWithLessons = s.sections.filter(sec => mine.some(l => topicById[l.topicId].section.id === sec.id))
  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> WRITTEN LESSONS · WORKED EXAMPLES · KNOWLEDGE CHECKS</div>
        <h1>Lessons<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Aurelia's own lessons, written to the specification and listed in specification order. Each one explains the idea, walks through worked examples step by step and ends with a quiz. Videos have their own page.</p>
      </section>
      <div className="toolbar">
        <div className="segmented" role="tablist">
          {subjects.map(x => <button key={x.id} role="tab" aria-selected={x.id === subject} className={x.id === subject ? 'on' : ''} onClick={() => setParams({ subject: x.id })}>{x.short}</button>)}
        </div>
        <span className="muted-copy">{mine.length} lessons · {done} completed</span>
      </div>
      <div className="lesson-filters">
        <input type="search" className="lesson-search" value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${s.short} lessons, e.g. ${subject === 'cs' ? 'subnet' : subject === 'physics' ? 'fission' : 'integration'}`} aria-label="Search lessons" />
        <select className="small-select" value={section} onChange={e => setSection(e.target.value)} aria-label="Filter by section">
          <option value="all">All sections</option>
          {sectionsWithLessons.map(sec => <option key={sec.id} value={sec.id}>{sec.ref ? `${sec.ref} ` : ''}{sec.title}</option>)}
        </select>
        <select className="small-select" value={show} onChange={e => setShow(e.target.value as 'all' | 'todo' | 'done')} aria-label="Filter by completion">
          <option value="all">All lessons</option>
          <option value="todo">Not completed</option>
          <option value="done">Completed</option>
        </select>
      </div>
      {groups.length === 0 && <p className="muted-copy">No lessons match. Try a different word or clear the filters.</p>}
      {groups.map(g => (
        <section key={g.id} className="lesson-group">
          <div className="video-group-title">{g.ref ? `${g.ref} · ` : ''}{g.title} <span className="muted-copy small">({g.items.length})</span></div>
          <div className="lesson-grid">
            {g.items.map(l => {
              const t = topicById[l.topicId]
              const isDone = !!state.lessons[l.id]?.done
              return (
                <Link key={l.id} to={`/lessons/${l.id}`} className={`panel lesson-card ${s.tone}`}>
                  <div className="lesson-card-top"><span className="subject-icon"><SubjectIcon id={subject} size={16} /></span>{isDone ? <span className="done-badge"><CheckCircle2 size={12} /> Completed</span> : <span className="stage-badge"><Clock size={10} /> {l.minutes} min</span>}</div>
                  <strong>{l.title}</strong>
                  <small>{t.section.title} · Spec {t.topic.ref}{l.mode === 'revise' ? ' · Exam revision' : ''}</small>
                  <p className="muted-copy">{l.intro}</p>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
      <section className="panel" style={{ marginTop: 17 }}>
        <div className="panel-heading"><div><div className="section-kicker">COVERAGE</div><h2>{s.short} topics with a lesson so far</h2></div></div>
        <p className="muted-copy">{new Set(mine.map(l => l.topicId)).size} of {s.sections.reduce((n, x) => n + x.topics.length, 0)} topics have a written lesson. More are being added. Until a topic has one, its topic page links to the matching videos, flashcards and practice questions.</p>
      </section>
    </>
  )
}

const stretchOpen = (g?: Grade) => g === 'A*' || g === 'A'
const recapOpen = (g?: Grade) => !!g && !['A*', 'A'].includes(g)
const slug = (t: string) => 'h-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function ExamBlock({ b, ctx }: { b: Extract<LessonBlock, { type: 'exam' }>; ctx?: { subject: SubjectId; specRef: string; topic: string } }) {
  const [show, setShow] = useState(false)
  const [answer, setAnswer] = useState('')
  const [ticks, setTicks] = useState<boolean[]>([])
  const got = ticks.filter(Boolean).length
  return (
    <div className="exam-block">
      <div className="section-kicker">EXAM-STYLE QUESTION · {b.marks} MARK{b.marks === 1 ? '' : 'S'}</div>
      <Rich as="div" text={b.question} />
      <textarea className="notes-area exam-answer" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Write your answer here (optional), or on paper." aria-label="Your answer" />
      {!show ? <button className="ghost-button" onClick={() => setShow(true)}>I've written my answer: show the mark scheme</button> : (
        <div className="mark-scheme">
          <div className="section-kicker">MARK SCHEME · TICK WHAT YOU GOT</div>
          {b.markScheme.map((m, i) => (
            <label key={i} className="ms-line"><input type="checkbox" checked={!!ticks[i]} onChange={e => { const t = [...ticks]; t[i] = e.target.checked; setTicks(t) }} /><Rich text={m} /></label>
          ))}
          <div className="muted-copy small">You've ticked {got} of {b.markScheme.length} marking points.</div>
          {ctx && answer.trim() && <AiMarker req={{ ...ctx, question: b.question, marks: b.marks, markScheme: b.markScheme, answer }} />}
          {b.solution && <details className="exam-solution"><summary>Full worked solution</summary><ol className="steps">{b.solution.map((st, i) => <li key={i}><Rich text={st} /></li>)}</ol></details>}
          {b.tip && <div className="callout tip"><Lightbulb size={15} /><span><strong>Examiner tip: </strong><Rich text={b.tip} /></span></div>}
        </div>
      )}
    </div>
  )
}

const noteMeta = { watch: ['Watch out', AlertTriangle], notation: ['Notation', Hash], problem: ['Problem-solving', Puzzle], link: ['Links to other topics', Link2] } as const
const letters = 'abcdefghijklmnop'

function PriorBlock({ b }: { b: Extract<LessonBlock, { type: 'prior' }> }) {
  const [show, setShow] = useState(false)
  return (
    <div className="prior-box">
      <div className="section-kicker">PRIOR KNOWLEDGE CHECK · TRY THESE FIRST</div>
      <ol>{b.items.map(([qq, a], i) => <li key={i}><Rich text={qq} />{show && <div className="prior-ans"><Rich text={a} /></div>}</li>)}</ol>
      <button className="text-button" onClick={() => setShow(!show)}>{show ? 'Hide answers' : 'Show answers'}</button>
    </div>
  )
}

function ExerciseQ({ it, n }: { it: ExerciseItem; n: number }) {
  const [show, setShow] = useState(false)
  const answers = Array.isArray(it.answer) ? it.answer : [it.answer]
  return (
    <li className="ex-q">
      <div className="ex-q-head"><span className="ex-num">{n}</span>{it.tag && <span className={`ex-tag ${it.tag}`} title={it.tag === 'P' ? 'Problem-solving' : 'Exam-style'}>{it.tag}</span>}<Rich as="div" text={it.q} /></div>
      {it.parts && <ol className="ex-parts">{it.parts.map((pt, i) => <li key={i}><span className="ex-letter">{letters[i]}</span><Rich text={pt} /></li>)}</ol>}
      <button className="text-button" onClick={() => setShow(!show)}>{show ? 'Hide answer' : 'Answer'}</button>
      {show && <div className="ex-ans">{answers.length > 1 || it.parts ? answers.map((a, i) => <div key={i}>{it.parts && answers.length > 1 && <strong>{letters[i]} </strong>}<Rich text={a} /></div>) : <Rich text={answers[0]} />}</div>}
    </li>
  )
}

function ExerciseBlock({ b }: { b: Extract<LessonBlock, { type: 'exercise' }> }) {
  return (
    <div className="exercise-block">
      <div className="section-kicker">{b.title.toUpperCase()} · {b.items.length} QUESTIONS · WORK ON PAPER, THEN CHECK</div>
      <ol className="ex-list">{b.items.map((it, i) => <ExerciseQ key={i} it={it} n={i + 1} />)}</ol>
      <div className="muted-copy small">P = problem-solving, E = exam-style. Checking an answer here doesn't change your topic status; set that yourself when you're ready.</div>
    </div>
  )
}

function WrapUpQuiz({ qs, onComplete }: { qs: Question[]; onComplete?: () => void }) {
  const [res, setRes] = useState<Record<string, boolean>>({})
  const answered = Object.keys(res).length
  const right = Object.values(res).filter(Boolean).length
  useEffect(() => { if (qs.length && answered === qs.length) onComplete?.() }, [answered]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">WRAP-UP QUIZ · EVERY SKILL IN THIS LESSON</div><h2>End-of-lesson quiz</h2></div><span className="stage-badge">{answered}/{qs.length} answered{answered ? ` · ${right} correct` : ''}</span></div>
      <div className="question-stack">{qs.map((q, i) => <QuestionCard key={q.id} q={q} index={i} source="lesson" onAnswered={c => setRes(r => (q.id in r ? r : { ...r, [q.id]: c }))} />)}</div>
      {answered === qs.length && qs.length > 0 && <div className="info-note">You got {right} of {qs.length} on your first go.{right < qs.length ? ' The sections behind the ones you missed are listed in Contents: worth another look before moving on.' : ' Nicely done.'} Your topic status only changes if you change it.</div>}
    </section>
  )
}

type Ctx = { subject: SubjectId; specRef: string; topic: string }
function Block({ b, target, ctx }: { b: LessonBlock; target?: Grade; ctx?: Ctx }) {
  const [shown, setShown] = useState(0)
  switch (b.type) {
    case 'heading': return <h2 className="lesson-h" id={slug(b.text)}>{b.text}</h2>
    case 'try': return <div className="try-block"><div className="section-kicker">YOUR TURN</div><QuestionCard q={b.q} source="lesson" /></div>
    case 'exam': return <ExamBlock b={b} ctx={ctx} />
    case 'prior': return <PriorBlock b={b} />
    case 'exercise': return <ExerciseBlock b={b} />
    case 'note': { const [label, Icon] = noteMeta[b.kind]; return <div className={`callout note-${b.kind}`}><Icon size={15} /><span><strong>{label}: </strong><Rich text={b.text} /></span></div> }
    case 'spec': return <div className="spec-box"><div className="section-kicker">SPECIFICATION COVERAGE · THIS LESSON TEACHES YOU TO…</div><ul>{b.points.map(x => <li key={x}><Rich text={x} /></li>)}</ul></div>
    case 'keyterms': return <div className="keyterms"><div className="section-kicker">KEY TERMS</div><dl>{b.terms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Rich text={v} /></dd></div>)}</dl></div>
    case 'diagram': return <figure className="lesson-diagram"><div dangerouslySetInnerHTML={{ __html: b.svg }} /><figcaption><Rich text={b.caption} /></figcaption></figure>
    case 'stretch':
    case 'recap': {
      const isStretch = b.type === 'stretch'
      return (
        <details className={`lesson-fold ${b.type}`} open={isStretch ? stretchOpen(target) : recapOpen(target)}>
          <summary><span className="fold-tag">{isStretch ? <><Sparkles size={12} /> Stretch · A/A*</> : <><RotateCcw size={12} /> Quick recap</>}</span> {b.title}</summary>
          <div className="fold-body">{b.blocks.map((x, i) => <Block key={i} b={x} target={target} ctx={ctx} />)}</div>
        </details>
      )
    }
    case 'text': return <Rich as="div" text={b.text} />
    case 'formula': return <div className="formula">{b.label && <div className="section-kicker">{b.label.toUpperCase()}</div>}<pre>{b.text}</pre></div>
    case 'tip': return <div className="callout tip"><Lightbulb size={15} /><Rich text={b.text} /></div>
    case 'mistake': return <div className="callout mistake"><AlertTriangle size={15} /><span><strong>Common mistake: </strong><Rich text={b.text} /></span></div>
    case 'code': return <div className="code-block">{b.caption && <div className="section-kicker">{b.caption.toUpperCase()}</div>}<pre><code>{b.text}</code></pre></div>
    case 'table': return <div className="tt-grid-wrap"><table className="lesson-table"><thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
    case 'example': return (
      <div className="worked-example">
        <div className="section-kicker">{b.title.toUpperCase()}</div>
        <Rich as="p" text={b.question} />
        <ol className="steps">{b.steps.slice(0, shown).map((st, i) => <li key={i}><Rich text={st} /></li>)}</ol>
        {shown < b.steps.length
          ? <div className="example-actions"><button className="ghost-button" onClick={() => setShown(shown + 1)}>Show step {shown + 1} of {b.steps.length}</button><button className="text-button" onClick={() => setShown(b.steps.length)}>Show all</button></div>
          : <div className="example-answer"><strong>Answer:</strong> <Rich text={b.answer} /></div>}
      </div>
    )
  }
}

export function LessonView() {
  const { lessonId } = useParams()
  const store = useStore()
  const l = lessons.find(x => x.id === lessonId)
  const [upNext, setUpNext] = useState(false)
  useEffect(() => { setUpNext(false) }, [lessonId])
  useEffect(() => {
    if (l) store.update(s => ({ ...s, lessons: { ...s.lessons, [l.id]: { ...s.lessons[l.id], opened: new Date().toISOString() } } }))
    window.scrollTo(0, 0)
  }, [lessonId]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!l) return <NotFound />
  const t = topicById[l.topicId]
  const s = t.subject
  const done = !!store.state.lessons[l.id]?.done
  const target = store.state.targets[s.id]
  const headings = l.blocks.filter((b): b is Extract<LessonBlock, { type: 'heading' }> => b.type === 'heading')
  const vids = videosForTopic(l.topicId).direct.length
  const extraQs = (questionsByTopic[l.topicId] ?? []).length - l.checks.length
  const siblings = lessonsInOrder(l.subject)
  const idx = siblings.indexOf(l)
  const toggleDone = () => {
    store.update(st => ({ ...st, lessons: { ...st.lessons, [l.id]: { ...st.lessons[l.id], done: done ? undefined : new Date().toISOString() } } }))
    if (!done) { store.log({ kind: 'lesson', subject: s.id, topicId: l.topicId, text: `Completed lesson: ${l.title}` }); setUpNext(true) }
  }
  const nextLesson = siblings[idx + 1]
  const upNextMode = store.state.upNext ?? 'auto'
  return (
    <>
      <Link className="back-link" to={`/lessons?subject=${s.id}`}><ArrowLeft size={14} /> {s.short} lessons</Link>
      <section className={`topic-hero ${s.tone}`}>
        <span className="subject-icon big"><SubjectIcon id={s.id} size={24} /></span>
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> {s.board.toUpperCase()} {s.code} · SPEC {t.topic.ref} · {l.minutes} MIN{l.mode === 'revise' ? ' · EXAM REVISION' : ''}</div>
          <h1>{l.title}<span className="greeting-dot">.</span></h1>
          <p className="welcome-sub">{l.intro}</p>
        </div>
      </section>
      <div className="topic-layout">
        <article className="topic-main lesson-body">
          {(l.blocks.some(b => b.type === 'stretch' || b.type === 'recap')) && (
            <div className="info-note">{target ? (stretchOpen(target) ? `Your ${s.short} target is ${target}, so the stretch sections are open and the recaps are folded away.` : `Your ${s.short} target is ${target}, so the quick recaps are open. Stretch sections are there if you want them.`) : <>Set a target grade in <Link to="/settings">Settings</Link> and Aurelia will open the stretch or recap sections that suit it.</>}</div>
          )}
          {headings.length > 2 && (
            <details className="panel lesson-contents contents-inline">
              <summary><span className="section-kicker">IN THIS LESSON</span> <strong>Contents ({headings.length} sections)</strong></summary>
              <ol>{headings.map(h => <li key={h.text}><a href={`#${slug(h.text)}`} onClick={e => { e.preventDefault(); (e.currentTarget.closest('details') as HTMLDetailsElement).open = false; document.getElementById(slug(h.text))?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{h.text}</a></li>)}</ol>
            </details>
          )}
          <section className="panel">{l.blocks.map((b, i) => <Block key={i} b={b} target={target} ctx={{ subject: s.id, specRef: t.topic.ref, topic: t.topic.title }} />)}</section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">KEY POINTS</div><h2>Summary</h2></div></div>
            <ul className="summary-list">{l.summary.map(x => <li key={x}><Rich text={x} /></li>)}</ul>
          </section>
          <WrapUpQuiz key={l.id} qs={[...l.checks, ...(l.quiz ?? [])]} onComplete={() => setUpNext(true)} />
        </article>
        <aside className="topic-side">
          {headings.length > 2 && (
            <section className="panel lesson-contents contents-side">
              <div className="panel-heading"><div><div className="section-kicker">IN THIS LESSON</div><h2>Contents</h2></div></div>
              <ol>{headings.map(h => <li key={h.text}><a href={`#${slug(h.text)}`} onClick={e => { e.preventDefault(); document.getElementById(slug(h.text))?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{h.text}</a></li>)}</ol>
            </section>
          )}
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">SEPARATE FROM MASTERY</div><h2>Lesson progress</h2></div></div>
            <button className={`ghost-button full ${done ? 'on' : ''}`} onClick={toggleDone}>{done ? <><CheckCircle2 size={14} /> Completed</> : <><Circle size={14} /> Mark lesson complete</>}</button>
            <p className="muted-copy small">Finishing a lesson doesn't change your topic status. Update that yourself on the <Link to={`/subjects/${s.id}/topic/${t.topic.id}`}>topic page</Link> when you feel ready.</p>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">KEEP GOING</div><h2>Next steps</h2></div></div>
            <div className="tool-list">
              <Link className="tool-row" to={`/videos?subject=${s.id}&topic=${t.topic.id}`}><span className={`tool-icon tone-${s.tone}`}><PlayCircle size={16} /></span><span className="tool-copy"><strong>Videos</strong><small>{vids} from your playlists</small></span></Link>
              <Link className="tool-row" to={`/practice?topic=${t.topic.id}`}><span className={`tool-icon tone-${s.tone}`}><Target size={16} /></span><span className="tool-copy"><strong>Practice</strong><small>{extraQs > 0 ? `${extraQs} more questions` : 'Questions and flashcards'}</small></span></Link>
              <Link className="tool-row" to={`/tutors?subject=${s.id}&topic=${t.topic.id}`}><img className="tool-icon chibi" src={tutorById[s.id].chibi} alt="" /><span className="tool-copy"><strong>Ask {tutorById[s.id].name}</strong><small>Go deeper on {t.topic.title.toLowerCase()}</small></span></Link>
            </div>
          </section>
          <section className="panel topic-nav-panel">
            {siblings[idx - 1] ? <Link to={`/lessons/${siblings[idx - 1].id}`} className="topic-nav-link"><ArrowLeft size={14} /><span><small>Previous</small>{siblings[idx - 1].title}</span></Link> : <span />}
            {siblings[idx + 1] && <Link to={`/lessons/${siblings[idx + 1].id}`} className="topic-nav-link right"><span><small>Next</small>{siblings[idx + 1].title}</span></Link>}
          </section>
        </aside>
      </div>
      {upNext && nextLesson && upNextMode !== 'off' && <UpNext key={l.id} next={nextLesson} auto={upNextMode === 'auto'} chibi={tutorById[s.id].chibi} tutor={tutorById[s.id].name} onStay={() => setUpNext(false)} />}
    </>
  )
}
