import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, RefreshCw, SkipForward, Shuffle, Undo2 } from 'lucide-react'
import { subjects, subjectById, topicById } from '../data/subjects'
import { useStore, type Energy, type PlanSession } from '../state/store'
import { generatePlan, subjectBalance } from '../lib/planner'
import { isoDate, parseLocal, useNow } from '../lib/time'
import { formatMinutes } from '../lib/util'
import { TimetableGrid } from '../components/TimetableGrid'

export function PlannerPage() {
  const store = useStore()
  const { state } = store
  const now = useNow()
  const today = isoDate(now)
  const [showDone, setShowDone] = useState(false)
  const upcoming = state.plan.filter(s => s.date >= today && (showDone || s.status === 'planned'))
  const byDay = useMemo(() => upcoming.reduce((m, s) => { (m[s.date] ??= []).push(s); return m }, {} as Record<string, PlanSession[]>), [upcoming])
  const balance = subjectBalance(state.plan, today)
  const totalMins = Object.values(balance).reduce((a, b) => a + b, 0)
  const doneThisWeek = state.plan.filter(s => s.status === 'done' && s.date >= isoDate(new Date(now.getTime() - 6 * 86400000)) && s.date <= today)

  const regenerate = () => { store.update(s => ({ ...s, plan: generatePlan(s, now) })); store.notify('Plan rebuilt for the next 7 days') }
  const setStatus = (sess: PlanSession, status: PlanSession['status']) => {
    store.update(s => ({ ...s, plan: s.plan.map(p => (p.id === sess.id ? { ...p, status } : p)) }))
    if (status === 'done') store.log({ kind: 'session', subject: sess.subject, topicId: sess.topicId, text: `Study session: ${topicById[sess.topicId]?.topic.title} (${sess.minutes} min)` })
  }
  const swap = (sess: PlanSession) => {
    store.update(s => {
      const marked = { ...s, plan: s.plan.map(p => (p.id === sess.id ? { ...p, status: 'skipped' as const } : p)) }
      const rebuilt = generatePlan(marked, parseLocal(sess.date), 1)
      // keep everything else; take only the new session for this slot
      const fresh = rebuilt.find(p => p.date === sess.date && p.start === sess.start && p.status === 'planned' && p.topicId !== sess.topicId)
      return { ...s, plan: fresh ? s.plan.map(p => (p.id === sess.id ? { ...fresh, id: p.id } : p)) : s.plan }
    })
  }
  const setAvail = (k: 'weekday' | 'saturday' | 'sunday', v: number) => store.update(s => ({ ...s, availability: { ...s.availability, [k]: v } }))

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> TIMETABLE · SESSIONS · DEADLINES</div>
        <h1>Study planner<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">A 7-day plan built from your free periods, the time you have outside school, your topic statuses, target grades, exam dates and NEA deadlines. It follows today's energy ({state.energy}). Rebuild it whenever things change.</p>
      </section>

      <div className="lower-grid three first">
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">THIS PLAN</div><h2>{formatMinutes(totalMins)} planned</h2></div></div>
          {subjects.map(s => <div key={s.id} className="bar-row"><span>{s.short}</span><span className="bar-track"><i className={`tone-${s.tone}`} style={{ width: `${totalMins ? (balance[s.id] / totalMins) * 100 : 0}%` }} /></span><strong>{formatMinutes(balance[s.id])}</strong></div>)}
          <p className="muted-copy small">{doneThisWeek.length} sessions done in the last 7 days ({formatMinutes(doneThisWeek.reduce((n, s) => n + s.minutes, 0))}).</p>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">YOUR TIME</div><h2>Availability</h2></div></div>
          {([['weekday', 'School-day evenings'], ['saturday', 'Saturdays and holiday weekdays'], ['sunday', 'Sundays']] as const).map(([k, l]) => (
            <label key={k} className="avail-row"><span>{l}</span>
              <select className="small-select" value={state.availability[k]} onChange={e => setAvail(k, Number(e.target.value))}>{[0, 30, 45, 60, 90, 120, 150, 180, 240].map(m => <option key={m} value={m}>{m ? formatMinutes(m) : 'None'}</option>)}</select>
            </label>
          ))}
          <label className="inline-check"><input type="checkbox" checked={state.availability.useFreePeriods} onChange={e => store.update(s => ({ ...s, availability: { ...s.availability, useFreePeriods: e.target.checked } }))} /> Use free periods at school</label>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">ENERGY</div><h2>{state.energy}</h2></div></div>
          <div className="segmented">{(['Gentle', 'Focused', 'Intensive'] as Energy[]).map(e => <button key={e} className={state.energy === e ? 'on' : ''} onClick={() => store.set('energy', e)}>{e}</button>)}</div>
          <p className="muted-copy small">Gentle: shorter sessions, no brand-new topics, no NEA. Intensive: longer sessions and timed exam questions.</p>
          <button className="primary-button inline" onClick={regenerate}><RefreshCw size={13} /> {state.plan.some(s => s.date >= today) ? 'Rebuild plan' : 'Build my plan'}</button>
        </section>
      </div>

      <section className="panel" style={{ marginTop: 17 }}>
        <div className="panel-heading"><div><div className="section-kicker">NEXT 7 DAYS</div><h2>Sessions</h2></div><label className="inline-check"><input type="checkbox" checked={showDone} onChange={e => setShowDone(e.target.checked)} /> Show done and skipped</label></div>
        {Object.keys(byDay).length === 0 ? (
          <p className="muted-copy">No sessions planned yet. Set your availability above, then press <strong>Build my plan</strong>.</p>
        ) : Object.entries(byDay).map(([date, list]) => {
          const d = parseLocal(date)
          return (
            <div key={date} className="plan-day">
              <div className="video-group-title">{date === today ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
              {list.map(sess => {
                const t = topicById[sess.topicId]
                const s = subjectById[sess.subject]
                return (
                  <div key={sess.id} className={`plan-session ${sess.status}`}>
                    <span className="plan-time"><strong>{sess.start}</strong><small>{sess.minutes} min</small></span>
                    <span className={`suggestion-dot ${s.tone}`} />
                    <span className="suggestion-copy">
                      <Link to={sess.topicId === 'cs-nea-3' ? '/nea' : `/subjects/${s.id}/topic/${sess.topicId}`}><strong>{sess.topicId === 'cs-nea-3' ? 'StageSeat NEA' : `${s.short} · ${t?.topic.title}`}</strong></Link>
                      <span>{sess.method} · {sess.where}</span>
                    </span>
                    {sess.status === 'planned' ? (
                      <span className="plan-actions">
                        <button className="mini-toggle" onClick={() => setStatus(sess, 'done')}><Check size={12} /> Done</button>
                        <button className="mini-toggle icon" onClick={() => swap(sess)} aria-label="Swap for another topic" title="Swap topic"><Shuffle size={12} /></button>
                        <button className="mini-toggle icon" onClick={() => setStatus(sess, 'skipped')} aria-label="Skip" title="Skip"><SkipForward size={12} /></button>
                      </span>
                    ) : <button className="mini-toggle" onClick={() => setStatus(sess, 'planned')}><Undo2 size={12} /> {sess.status === 'done' ? 'Done' : 'Skipped'}</button>}
                  </div>
                )
              })}
            </div>
          )
        })}
        <p className="muted-copy small">Marking a session done records revision time. It doesn't change your topic status. Skipped sessions are just dropped: no catching up, no guilt.</p>
      </section>
      <div style={{ marginTop: 17 }}><TimetableGrid /></div>
    </>
  )
}
