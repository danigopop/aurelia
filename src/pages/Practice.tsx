import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ClipboardCheck, Layers3, RotateCcw, Shuffle, Target, TriangleAlert } from 'lucide-react'
import { questions } from '../data/content/questions'
import { flashcards } from '../data/content/flashcards'
import type { Flashcard, Question } from '../data/content/types'
import { subjects, subjectById, topicById, type SubjectId } from '../data/subjects'
import { mistakeLabels, statusLabels, uid, useStore, type CardState, type MistakeKind } from '../state/store'
import { QuestionCard } from '../components/QuestionCard'
import { Rich } from '../components/Rich'
import { plural, shuffle } from '../lib/util'

type Tab = 'questions' | 'flashcards' | 'diagnostic' | 'mistakes'
const tabs: { id: Tab; label: string; icon: typeof Target }[] = [
  { id: 'questions', label: 'Questions', icon: Target },
  { id: 'flashcards', label: 'Flashcards', icon: Layers3 },
  { id: 'diagnostic', label: 'Diagnostic quiz', icon: ClipboardCheck },
  { id: 'mistakes', label: 'Mistakes', icon: TriangleAlert }
]

// Target grade decides how likely each difficulty is to be picked (Efraimidis–Spirakis weighted shuffle).
const difficultyWeights: Record<string, [number, number, number]> = { 'A*': [1, 2, 4], A: [1, 2.5, 2.5], B: [1.5, 3, 1], C: [3, 2, 0.5], D: [4, 1.5, 0.25], E: [4, 1, 0.25] }
function weightedShuffle<T extends { difficulty: 1 | 2 | 3 }>(items: T[], target?: string): T[] {
  const w = (target && difficultyWeights[target]) || [1, 1, 1]
  return items.map(q => ({ q, k: Math.random() ** (1 / w[q.difficulty - 1]) })).sort((a, b) => b.k - a.k).map(x => x.q)
}

export function PracticePage() {
  const [params, setParams] = useSearchParams()
  const topicParam = params.get('topic') ?? ''
  const topic = topicParam ? topicById[topicParam] : undefined
  const tab = (params.get('tab') as Tab) || 'questions'
  const subject = (params.get('subject') as SubjectId) || topic?.subject.id || 'maths'
  const go = (patch: Record<string, string>) => { const p = Object.fromEntries(params.entries()); setParams({ ...p, ...patch }) }
  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> QUESTIONS · FLASHCARDS · DIAGNOSTICS</div>
        <h1>Practice<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Answer questions with instant marking and worked solutions, review flashcards with spaced repetition, and find your starting point with a diagnostic. Questions are Aurelia's own, not past-paper questions, and marking is not official examiner marking.</p>
      </section>
      <div className="toolbar">
        <div className="segmented" role="tablist">{tabs.map(t => { const I = t.icon; return <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => go({ tab: t.id })}><I size={13} /> {t.label}</button> })}</div>
        <div className="segmented">{subjects.map(s => <button key={s.id} className={subject === s.id ? 'on' : ''} aria-pressed={subject === s.id} onClick={() => setParams({ tab, subject: s.id })}>{s.short}</button>)}</div>
      </div>
      {topic && topic.subject.id === subject && <div className="info-banner">Filtered to <strong>{topic.topic.title}</strong>. <button className="text-button inline" onClick={() => setParams({ tab, subject })}>Show the whole subject</button></div>}
      {tab === 'questions' && <QuestionsTab subject={subject} topicId={topic?.subject.id === subject ? topicParam : ''} />}
      {tab === 'flashcards' && <FlashcardsTab subject={subject} topicId={topic?.subject.id === subject ? topicParam : ''} />}
      {tab === 'diagnostic' && <DiagnosticTab subject={subject} />}
      {tab === 'mistakes' && <MistakesTab subject={subject} />}
    </>
  )
}

function QuestionsTab({ subject, topicId }: { subject: SubjectId; topicId: string }) {
  const { state } = useStore()
  const s = subjectById[subject]
  const [section, setSection] = useState('')
  const [difficulty, setDifficulty] = useState(0)
  const [set, setSet] = useState<Question[] | null>(null)
  const [answered, setAnswered] = useState<boolean[]>([])
  const pool = questions.filter(q => {
    const t = topicById[q.topicId]
    if (!t || t.subject.id !== subject) return false
    if (topicId && q.topicId !== topicId) return false
    if (section && t.section.id !== section) return false
    if (difficulty && q.difficulty !== difficulty) return false
    return true
  })
  const target = state.targets[subject]
  const lastResult = (qid: string) => [...state.attempts].reverse().find(a => a.qid === qid)
  const start = (mode: 'mixed' | 'wrong' | 'new') => {
    let p = pool
    if (mode === 'wrong') p = pool.filter(q => lastResult(q.id)?.correct === false)
    if (mode === 'new') p = pool.filter(q => !lastResult(q.id))
    setSet((difficulty ? shuffle(p) : weightedShuffle(p, target)).slice(0, 10)); setAnswered([])
  }
  const wrongCount = pool.filter(q => lastResult(q.id)?.correct === false).length
  const newCount = pool.filter(q => !lastResult(q.id)).length
  if (set) {
    const score = answered.filter(Boolean).length
    return (
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">PRACTICE SET</div><h2>{answered.length}/{set.length} answered · {score} correct</h2></div><button className="ghost-button" onClick={() => setSet(null)}>Finish</button></div>
        <div className="question-stack">{set.map((q, i) => <QuestionCard key={q.id + i} q={q} index={i} source="practice" showTopic onAnswered={c => setAnswered(a => [...a, c])} />)}</div>
      </section>
    )
  }
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">BUILD A SET</div><h2>{plural(pool.length, 'question')} available</h2></div></div>
      {!topicId && (
        <div className="filter-row">
          <select className="small-select" value={section} onChange={e => setSection(e.target.value)} aria-label="Section"><option value="">All of {s.short}</option>{s.sections.map(x => <option key={x.id} value={x.id}>{x.title}</option>)}</select>
          <select className="small-select" value={difficulty} onChange={e => setDifficulty(Number(e.target.value))} aria-label="Difficulty"><option value={0}>Any difficulty</option><option value={1}>Foundation</option><option value={2}>Standard</option><option value={3}>Stretch</option></select>
        </div>
      )}
      <div className="button-row">
        <button className="primary-button" disabled={!pool.length} onClick={() => start('mixed')}><Shuffle size={13} /> Mixed set (up to 10)</button>
        <button className="ghost-button" disabled={!newCount} onClick={() => start('new')}>Not tried yet ({newCount})</button>
        <button className="ghost-button" disabled={!wrongCount} onClick={() => start('wrong')}><RotateCcw size={13} /> Retry ones I got wrong ({wrongCount})</button>
      </div>
      {!pool.length && <p className="muted-copy">No questions for this selection yet. The bank grows over time; try flashcards or the AI tutor's Test me mode.</p>}
      {!difficulty && <p className="muted-copy small">{target ? `Mixed sets are weighted to your ${s.short} target of ${target}: ${['A*', 'A'].includes(target) ? 'more stretch questions' : target === 'B' ? 'mostly standard questions' : 'more foundation questions to build confidence'}.` : 'Set a target grade in Settings and mixed sets will lean towards the right difficulty for you.'}</p>}
      <p className="muted-copy small">Each answer is recorded so Progress can show real accuracy. Getting questions right never changes your topic status automatically.</p>
    </section>
  )
}

const intervals = [0, 1, 3, 7, 14, 30] // days for Leitner boxes 0–5
function FlashcardsTab({ subject, topicId }: { subject: SubjectId; topicId: string }) {
  const store = useStore()
  const { state } = store
  const s = subjectById[subject]
  const [section, setSection] = useState('')
  const [queue, setQueue] = useState<Flashcard[] | null>(null)
  const [flipped, setFlipped] = useState(false)
  const [reviewed, setReviewed] = useState(0)
  const deck = flashcards.filter(c => { const t = topicById[c.topicId]; return t && t.subject.id === subject && (!topicId || c.topicId === topicId) && (!section || t.section.id === section) })
  const now = Date.now()
  const due = deck.filter(c => !state.cards[c.id] || Date.parse(state.cards[c.id].due) <= now)
  const rate = (card: Flashcard, knew: boolean) => {
    const prev: CardState = state.cards[card.id] ?? { box: 0, due: new Date().toISOString(), reviews: 0, lapses: 0 }
    const box = knew ? Math.min(prev.box + 1, 5) : 0
    const next: CardState = { box, due: new Date(Date.now() + intervals[box] * 86400000).toISOString(), reviews: prev.reviews + 1, lapses: prev.lapses + (knew ? 0 : 1) }
    store.update(st => ({ ...st, cards: { ...st.cards, [card.id]: next } }))
    setReviewed(r => r + 1); setFlipped(false)
    setQueue(q => { if (!q) return q; const rest = q.slice(1); return knew ? rest : [...rest, card] })
  }
  if (queue) {
    const card = queue[0]
    if (!card) return (
      <section className="panel center-panel"><h2>Session done</h2><p className="muted-copy">You reviewed {plural(reviewed, 'card')}. Cards you knew come back later; ones you didn't will reappear sooner.</p><button className="primary-button inline" onClick={() => { setQueue(null); store.log({ kind: 'flashcards', subject, text: `Reviewed ${reviewed} ${s.short} flashcards` }) }}>Back to decks</button></section>
    )
    const t = topicById[card.topicId]
    return (
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">{t.section.title.toUpperCase()} · {t.topic.title.toUpperCase()}</div><h2>{queue.length} left</h2></div><button className="ghost-button" onClick={() => setQueue(null)}>Stop</button></div>
        <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(f => !f)} aria-label={flipped ? 'Show question' : 'Show answer'}>
          <span className="section-kicker">{flipped ? 'ANSWER' : 'QUESTION · TAP TO FLIP'}</span>
          <Rich as="div" text={flipped ? card.back : card.front} />
        </button>
        {flipped
          ? <div className="button-row center"><button className="ghost-button" onClick={() => rate(card, false)}>Didn't know it</button><button className="primary-button" onClick={() => rate(card, true)}>Knew it</button></div>
          : <div className="button-row center"><button className="primary-button" onClick={() => setFlipped(true)}>Show answer</button></div>}
      </section>
    )
  }
  const mastered = deck.filter(c => (state.cards[c.id]?.box ?? 0) >= 4).length
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">SPACED REPETITION</div><h2>{s.short} deck · {plural(deck.length, 'card')}</h2></div></div>
      {!topicId && <div className="filter-row"><select className="small-select" value={section} onChange={e => setSection(e.target.value)} aria-label="Section"><option value="">All sections</option>{s.sections.map(x => <option key={x.id} value={x.id}>{x.title}</option>)}</select></div>}
      <div className="stat-row compact">
        <div className="stat-tile"><span>Due now</span><strong>{due.length}</strong></div>
        <div className="stat-tile"><span>Reviewed before</span><strong>{deck.filter(c => state.cards[c.id]).length}</strong></div>
        <div className="stat-tile"><span>Long-term (box 4+)</span><strong>{mastered}</strong></div>
      </div>
      <div className="button-row">
        <button className="primary-button" disabled={!due.length} onClick={() => { setQueue(shuffle(due).slice(0, 20)); setReviewed(0) }}>Review due cards ({Math.min(due.length, 20)})</button>
        <button className="ghost-button" disabled={!deck.length} onClick={() => { setQueue(shuffle(deck).slice(0, 20)); setReviewed(0) }}>Cram any 20</button>
      </div>
      <p className="muted-copy small">Your Gizmo decks are linked from the <Link to="/library">Revision library</Link>; Aurelia never changes them.</p>
    </section>
  )
}

function DiagnosticTab({ subject }: { subject: SubjectId }) {
  const store = useStore()
  const { state } = store
  const s = subjectById[subject]
  const [sectionId, setSectionId] = useState(s.sections[0].id)
  const [quiz, setQuiz] = useState<Question[] | null>(null)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const section = s.sections.find(x => x.id === sectionId) ?? s.sections[0]
  const pool = useMemo(() => questions.filter(q => topicById[q.topicId]?.section.id === section.id && topicById[q.topicId]?.subject.id === subject && q.kind !== 'short'), [section.id, subject])
  const begin = () => { setQuiz(shuffle(pool).slice(0, 8)); setResults({}) }
  const finished = quiz && Object.keys(results).length === quiz.length
  const save = () => {
    if (!quiz) return
    const score = Object.values(results).filter(Boolean).length
    store.update(st => ({ ...st, diagnostics: [...st.diagnostics, { id: uid(), subject, sectionId: section.id, at: new Date().toISOString(), score, total: quiz.length }] }))
    store.log({ kind: 'diagnostic', subject, text: `Diagnostic on ${section.title}: ${score}/${quiz.length}` })
  }
  if (quiz) {
    const byTopic = quiz.reduce((m, q) => { const r = results[q.id]; if (r === undefined) return m; (m[q.topicId] ??= [0, 0]); m[q.topicId][1]++; if (r) m[q.topicId][0]++; return m }, {} as Record<string, [number, number]>)
    return (
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">DIAGNOSTIC · {section.title.toUpperCase()}</div><h2>{Object.keys(results).length}/{quiz.length} answered</h2></div><button className="ghost-button" onClick={() => setQuiz(null)}>Close</button></div>
        <p className="muted-copy">No pressure: this just shows where to start. Skip anything you haven't covered by choosing your best guess.</p>
        <div className="question-stack">{quiz.map((q, i) => <QuestionCard key={q.id} q={q} index={i} source="diagnostic" onAnswered={c => setResults(r => ({ ...r, [q.id]: c }))} />)}</div>
        {finished && (
          <div className="diagnostic-result">
            <h3>Your starting point</h3>
            {Object.entries(byTopic).map(([tid, [c, n]]) => {
              const t = topicById[tid]
              const status = state.topics[tid]?.status ?? 'not-started'
              const suggest = c === n ? 'practising' : 'learning'
              return (
                <div key={tid} className="diag-row">
                  <span><strong>{t.topic.title}</strong><small>{c}/{n} correct · currently {statusLabels[status].toLowerCase()}</small></span>
                  {status !== suggest && <button className="ghost-button" onClick={() => store.setStatus(tid, subject, t.topic.title, suggest)}>Set to {statusLabels[suggest]}</button>}
                </div>
              )
            })}
            <p className="muted-copy small">Suggestions only. Your topic statuses change only if you press a button.</p>
            <button className="primary-button inline" onClick={() => { save(); setQuiz(null) }}>Save result</button>
          </div>
        )}
      </section>
    )
  }
  const past = state.diagnostics.filter(d => d.subject === subject).slice(-5).reverse()
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">FIND YOUR STARTING POINT</div><h2>Diagnostic quiz</h2></div></div>
      <div className="filter-row"><select className="small-select" value={sectionId} onChange={e => setSectionId(e.target.value)} aria-label="Section">{s.sections.map(x => { const n = questions.filter(q => topicById[q.topicId]?.section.id === x.id && topicById[q.topicId]?.subject.id === subject && q.kind !== 'short').length; return <option key={x.id} value={x.id} disabled={!n}>{x.title} ({n})</option> })}</select></div>
      <button className="primary-button" disabled={!pool.length} onClick={begin}>Start diagnostic ({Math.min(8, pool.length)} questions)</button>
      {past.length > 0 && <div className="mini-table">{past.map(d => <div key={d.id} className="deadline-row"><span>{s.sections.find(x => x.id === d.sectionId)?.title}</span><strong>{d.score}/{d.total}</strong><small>{new Date(d.at).toLocaleDateString('en-GB')}</small></div>)}</div>}
    </section>
  )
}

function MistakesTab({ subject }: { subject: SubjectId }) {
  const { state } = useStore()
  const wrong = state.attempts.filter(a => a.subject === subject && !a.correct)
  const byKind = wrong.reduce((m, a) => { const k = a.mistake ?? 'untagged'; m[k] = (m[k] ?? 0) + 1; return m }, {} as Record<string, number>)
  const byTopic = Object.entries(wrong.reduce((m, a) => { m[a.topicId] = (m[a.topicId] ?? 0) + 1; return m }, {} as Record<string, number>)).sort((a, b) => b[1] - a[1]).slice(0, 10)
  if (!wrong.length) return <section className="panel"><h2>No mistakes recorded yet</h2><p className="muted-copy">When you get a question wrong and tag what happened, patterns show up here so you know what to work on.</p></section>
  return (
    <div className="lower-grid first">
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">BY TYPE</div><h2>What goes wrong</h2></div></div>
        {Object.entries(byKind).sort((a, b) => b[1] - a[1]).map(([k, n]) => <div key={k} className="bar-row"><span>{k === 'untagged' ? 'Not tagged' : mistakeLabels[k as MistakeKind]}</span><span className="bar-track"><i style={{ width: `${(n / wrong.length) * 100}%` }} /></span><strong>{n}</strong></div>)}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">BY TOPIC</div><h2>Where it happens</h2></div></div>
        {byTopic.map(([tid, n]) => <Link key={tid} to={`/practice?tab=questions&topic=${tid}`} className="deadline-row link"><span>{topicById[tid]?.topic.title}</span><strong>{n}</strong></Link>)}
      </section>
    </div>
  )
}
