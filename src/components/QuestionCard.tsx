import { useMemo, useState } from 'react'
import { CheckCircle2, XCircle, Eye } from 'lucide-react'
import type { Question } from '../data/content/types'
import { topicById } from '../data/subjects'
import { mistakeLabels, uid, useStore, type MistakeKind } from '../state/store'
import { seededShuffle } from '../lib/util'
import { Rich } from './Rich'
import { AiMarker } from './AiMarker'

interface Props {
  q: Question
  source: 'practice' | 'diagnostic' | 'lesson'
  index?: number
  onAnswered?: (correct: boolean) => void
  showTopic?: boolean
}

// One question: answer it, see if it's right, read the worked solution, and tag the mistake if it wasn't.
export function QuestionCard({ q, source, index, onAnswered, showTopic }: Props) {
  const store = useStore()
  const [choice, setChoice] = useState<number | null>(null)
  const [text, setText] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [ticks, setTicks] = useState<boolean[]>([])
  const [attemptId, setAttemptId] = useState('')
  const [mistake, setMistake] = useState<MistakeKind | undefined>()
  const lookup = topicById[q.topicId]
  const order = useMemo(() => (q.kind === 'mcq' ? seededShuffle(q.options.map((_, i) => i), q.id) : []), [q])

  const record = (correct: boolean) => {
    const id = uid()
    setAttemptId(id)
    setResult(correct)
    store.update(s => ({ ...s, attempts: [...s.attempts, { id, qid: q.id, subject: lookup?.subject.id ?? 'maths', topicId: q.topicId, correct, at: new Date().toISOString(), source }].slice(-3000) }))
    onAnswered?.(correct)
  }

  const check = () => {
    if (q.kind === 'mcq' && choice !== null) record(choice === q.answer)
    if (q.kind === 'numeric') {
      const n = Number(text.replace(/[,\s]/g, '').replace('−', '-'))
      if (Number.isNaN(n) || text.trim() === '') { store.notify('Enter a number first'); return }
      record(Math.abs(n - q.answer) <= Math.max(q.tolerance, 1e-9))
    }
  }

  const selfMark = () => {
    if (q.kind !== 'short') return
    const got = ticks.filter(Boolean).length
    record(got === q.markScheme.length)
  }

  const tag = (m: MistakeKind) => {
    setMistake(m)
    store.update(s => ({ ...s, attempts: s.attempts.map(a => (a.id === attemptId ? { ...a, mistake: m } : a)) }))
  }

  const done = result !== null
  return (
    <div className={`question-card ${done ? (result ? 'right' : 'wrong') : ''}`}>
      <div className="question-meta">
        {index !== undefined && <span className="q-num">Q{index + 1}</span>}
        {showTopic && lookup && <span>{lookup.subject.short} · {lookup.topic.title}</span>}
        <span className="q-diff">{['', 'Foundation', 'Standard', 'Stretch'][q.difficulty]}</span>
        {q.marks && <span>{q.marks} marks</span>}
      </div>
      <Rich as="p" text={q.prompt} />

      {q.kind === 'mcq' && (
        <div className="mcq-options" role="radiogroup">
          {order.map(i => (
            <button key={i} role="radio" aria-checked={choice === i} disabled={done}
              className={`mcq-option ${choice === i ? 'chosen' : ''} ${done && i === q.answer ? 'correct' : ''} ${done && choice === i && i !== q.answer ? 'incorrect' : ''}`}
              onClick={() => setChoice(i)}><Rich text={q.options[i]} /></button>
          ))}
        </div>
      )}
      {q.kind === 'numeric' && (
        <div className="numeric-row">
          <input inputMode="decimal" value={text} disabled={done} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && check()} placeholder="Your answer" aria-label="Your answer" />
          {q.unit && <span className="muted-copy">{q.unit}</span>}
        </div>
      )}
      {q.kind === 'short' && (
        <>
          <textarea className="notes-area short" value={text} disabled={revealed} onChange={e => setText(e.target.value)} placeholder="Write your answer, then compare it with the mark scheme." aria-label="Your answer" />
          {revealed && !done && (
            <div className="mark-scheme">
              <div className="section-kicker">MARK SCHEME · TICK EACH POINT YOU MADE</div>
              {q.markScheme.map((m, i) => (
                <label key={i} className="ms-point"><input type="checkbox" checked={!!ticks[i]} onChange={e => { const t = [...ticks]; t[i] = e.target.checked; setTicks(t) }} /> <Rich text={m} /></label>
              ))}
              <button className="primary-button inline" onClick={selfMark}>Save my mark ({ticks.filter(Boolean).length}/{q.markScheme.length})</button>
              {lookup && <AiMarker req={{ subject: lookup.subject.id, specRef: lookup.topic.ref, topic: lookup.topic.title, question: q.prompt, marks: q.marks ?? q.markScheme.length, markScheme: q.markScheme, answer: text }} />}
            </div>
          )}
        </>
      )}

      {!done && (
        <div className="question-actions">
          {q.kind === 'short'
            ? !revealed && <button className="primary-button" onClick={() => setRevealed(true)}><Eye size={13} /> Show mark scheme</button>
            : <button className="primary-button" disabled={q.kind === 'mcq' ? choice === null : !text.trim()} onClick={check}>Check answer</button>}
        </div>
      )}

      {done && (
        <div className="question-feedback">
          <div className="feedback-head">{result ? <><CheckCircle2 size={15} /> Correct</> : <><XCircle size={15} /> {q.kind === 'short' ? 'Not full marks yet' : 'Not quite'}</>}
            {q.kind === 'numeric' && !result && <span className="muted-copy"> · Answer: {q.answer}{q.unit ? ` ${q.unit}` : ''}</span>}
          </div>
          <div className="solution"><div className="section-kicker">WORKED SOLUTION</div><Rich as="p" text={q.solution} /></div>
          {!result && (
            <div className="mistake-tags">
              <span className="muted-copy small">What went wrong? This helps Aurelia spot patterns.</span>
              <div className="chip-row">
                {(Object.keys(mistakeLabels) as MistakeKind[]).map(m => <button key={m} className={`chip ${mistake === m ? 'on' : ''}`} onClick={() => tag(m)}>{mistakeLabels[m]}</button>)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
