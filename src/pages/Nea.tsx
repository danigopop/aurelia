import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Brain, Plus, Trash2 } from 'lucide-react'
import { neaDeadlines } from '../data/exams'
import { uid, useStore, type NeaStatus, type NeaTask } from '../state/store'
import { countdownLabel, daysUntil, useNow } from '../lib/time'

// Seed list from Danielle's StageSeat knowledge base (status as she gave it on 29 Nov 2026).
const seed: Omit<NeaTask, 'id'>[] = [
  { stage: 'impl', text: 'Create-production page', done: false, status: 'todo' },
  { stage: 'impl', text: 'Owner dashboard', done: false, status: 'todo' },
  { stage: 'impl', text: 'Seat-layout creation', done: false, status: 'doing' },
  { stage: 'impl', text: 'Seat-finder algorithm (BFS)', done: false, status: 'doing' },
  { stage: 'impl', text: 'Dynamic-pricing algorithm', done: false, status: 'doing' },
  { stage: 'impl', text: 'Pricing and ticketing', done: false, status: 'todo' }
]
const stageNames = { impl: 'Implementation', test: 'Testing', eval: 'Evaluation' } as const
const statusNames: Record<NeaStatus, string> = { todo: 'To complete', doing: 'In development', done: 'Done' }

export function NeaPage() {
  const store = useStore()
  const { nea } = store.state
  const now = useNow()
  const [text, setText] = useState('')
  const [stage, setStage] = useState<NeaTask['stage']>('impl')
  const [notes, setNotes] = useState(nea.notes)

  useEffect(() => {
    if (nea.tasks.length === 0) store.update(s => ({ ...s, nea: { ...s.nea, tasks: seed.map(t => ({ ...t, id: uid() })) } }))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const t = window.setTimeout(() => { if (notes !== nea.notes) store.update(s => ({ ...s, nea: { ...s.nea, notes } })) }, 500)
    return () => window.clearTimeout(t)
  }, [notes]) // eslint-disable-line react-hooks/exhaustive-deps

  const setTasks = (fn: (t: NeaTask[]) => NeaTask[]) => store.update(s => ({ ...s, nea: { ...s.nea, tasks: fn(s.nea.tasks) } }))
  const setStatus = (task: NeaTask, status: NeaStatus) => {
    setTasks(ts => ts.map(t => (t.id === task.id ? { ...t, status, done: status === 'done' } : t)))
    if (status === 'done') store.log({ kind: 'nea', subject: 'cs', text: `StageSeat: finished ${task.text}` })
  }
  const add = () => { if (!text.trim()) return; setTasks(ts => [...ts, { id: uid(), stage, text: text.trim(), done: false, status: 'todo' }]); setText('') }

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> AQA 7517 NEA · STAGESEAT</div>
        <h1>StageSeat workspace<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Your NEA tracker, deadlines and decisions in one place. Atlas, your NEA mentor, reads this page, so keep it up to date and its advice stays accurate.</p>
      </section>
      <div className="stat-row">
        {neaDeadlines.map(d => {
          const left = daysUntil(d.iso, now)
          return <div key={d.id} className="stat-tile"><span>{d.label.replace('NEA ', '')}{d.approx ? ' (approx.)' : ''}</span><strong>{countdownLabel(left)}</strong><small>{new Date(d.iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</small></div>
        })}
        <div className="stat-tile"><span>Tracker</span><strong>{nea.tasks.filter(t => t.status === 'done').length}/{nea.tasks.length}</strong><small>tasks done</small></div>
      </div>
      <div className="topic-layout">
        <div className="topic-main">
          {(['impl', 'test', 'eval'] as const).map(st => {
            const list = nea.tasks.filter(t => t.stage === st)
            return (
              <section key={st} className="panel">
                <div className="panel-heading"><div><div className="section-kicker">{stageNames[st].toUpperCase()}</div><h2>{list.length ? `${list.filter(t => t.status === 'done').length} of ${list.length} done` : 'Nothing added yet'}</h2></div></div>
                {list.map(t => (
                  <div key={t.id} className="nea-task">
                    <span className={`nea-text ${t.status === 'done' ? 'done' : ''}`}>{t.text}</span>
                    <select className="small-select" value={t.status ?? (t.done ? 'done' : 'todo')} onChange={e => setStatus(t, e.target.value as NeaStatus)} aria-label={`Status of ${t.text}`}>
                      {(Object.keys(statusNames) as NeaStatus[]).map(k => <option key={k} value={k}>{statusNames[k]}</option>)}
                    </select>
                    <button className="icon-btn" onClick={() => setTasks(ts => ts.filter(x => x.id !== t.id))} aria-label={`Remove ${t.text}`}><Trash2 size={14} /></button>
                  </div>
                ))}
                {st !== 'impl' && !list.length && <p className="muted-copy small">Add tasks for this stage when you're ready. Implementation comes first.</p>}
              </section>
            )
          })}
          <section className="panel">
            <form className="goal-form" onSubmit={e => { e.preventDefault(); add() }}>
              <select className="small-select" value={stage} onChange={e => setStage(e.target.value as NeaTask['stage'])} aria-label="Stage">{Object.entries(stageNames).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a task, e.g. 15-minute seat holds" aria-label="New task" />
              <button className="primary-button" disabled={!text.trim()}><Plus size={13} /> Add</button>
            </form>
          </section>
        </div>
        <aside className="topic-side">
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">SHARED WITH THE TUTOR</div><h2>Decisions and open questions</h2></div></div>
            <textarea className="notes-area" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Decided: holds stored in a SeatHold table with expiry time. Open: does admin override pricing per production or per performance?" aria-label="Decisions and open questions" />
            <p className="muted-copy small">Saved on this device automatically.</p>
          </section>
          <section className="panel">
            <div className="panel-heading"><div><div className="section-kicker">GET HELP</div><h2>Atlas, your NEA mentor</h2></div></div>
            <p className="muted-copy">Seven modes, from "What should I do next?" to Algorithm workshop and Debug with me.</p>
            <Link className="primary-button inline" to="/tutors?tutor=stageseat"><Brain size={13} /> Open the tutor</Link>
          </section>
        </aside>
      </div>
    </>
  )
}
