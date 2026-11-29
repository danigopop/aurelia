import { Fragment, useState } from 'react'
import { Coffee } from 'lucide-react'
import { neaDeadlines } from '../data/exams'
import { subjectById } from '../data/subjects'
import { dayNames, days, periods, timetable, type Week } from '../data/timetable'
import { countdownLabel, daysUntil, mondayOf, parseLocal, schoolWeek, useNow, weekFor } from '../lib/time'

export function TimetableGrid() {
  const now = useNow()
  const current = weekFor(now)
  const sw = schoolWeek(now)
  const [week, setWeek] = useState<Week>(current ?? 'A')
  const mon = now.getDay() === 0 || now.getDay() === 6 ? new Date(mondayOf(now).getTime() + 7 * 86400000) : mondayOf(now)
  const todayIdx = now.getDay() >= 1 && now.getDay() <= 5 ? now.getDay() - 1 : -1
  const free = days.reduce((n, d) => n + timetable[week][d].filter(s => s.kind === 'study' || s.kind === 'none').length, 0)
  return (
<section className="panel">
        <div className="panel-heading">
          <div><div className="section-kicker">YOUR TIMETABLE</div><h2>Week {week}{current === week && <span className="exam-year">{now.getDay() === 0 || now.getDay() === 6 ? 'Next week' : 'This week'} · w/c {mon.getDate()} {mon.toLocaleDateString('en-GB', { month: 'short' })}</span>}</h2></div>
          <div className="segmented" role="tablist">
            {(['A', 'B'] as Week[]).map(w => <button key={w} role="tab" aria-selected={week === w} className={week === w ? 'on' : ''} onClick={() => setWeek(w)}>Week {w}</button>)}
          </div>
        </div>
        <div className="tt-grid-wrap">
          <table className="tt-grid">
            <thead><tr><th />{days.map((d, i) => <th key={d} className={current === week && i === todayIdx ? 'today' : ''}>{dayNames[d]}</th>)}</tr></thead>
            <tbody>
              {periods.map((p, pi) => (
                <Fragment key={p.id}>
                  {pi === 2 && <tr className="tt-break"><td>Break</td><td colSpan={5}>10:40 – 11:00</td></tr>}
                  {pi === 4 && <tr className="tt-break"><td>Lunch</td><td colSpan={5}>12:40 – 13:30</td></tr>}
                  <tr>
                    <th scope="row">{p.label}<small>{p.start}–{p.end}</small></th>
                    {days.map(d => {
                      const s = timetable[week][d][pi]
                      const tone = s.subject ? subjectById[s.subject].tone : s.kind
                      return (
                        <td key={d} className={`tt-cell ${s.kind} tone-${tone}`}>
                          {s.kind === 'home' ? <span className="faint">Home</span> : s.kind === 'none' ? <span className="faint">Free</span> : (
                            <>
                              <strong>{s.kind === 'study' ? <><Coffee size={11} /> Study</> : s.title}</strong>
                              <small>{s.room}{s.kind !== 'study' && s.teacher ? ` · ${s.teacher}` : ''}</small>
                            </>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <div className="muted-copy small">{free} free or private study periods in Week {week}. Transcribed from your timetable dated 12 October 2026. {sw.kind === 'term' ? `${sw.term.name} runs until ${parseLocal(sw.term.end).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.` : sw.kind === 'holiday' ? `It's a holiday week${sw.nextTerm ? `; ${sw.nextTerm.name} starts ${parseLocal(sw.nextTerm.start).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} on Week ${sw.nextTerm.startWeek}` : ''}.` : "You're on exam leave."} Weeks pause during holidays.</div>
        <div className="deadline-strip">
          {neaDeadlines.map(d => <span key={d.id}>{d.label}{d.approx ? ' (approx.)' : ''}: <strong>{countdownLabel(daysUntil(d.iso, now))}</strong></span>)}
        </div>
      </section>
  )
}
