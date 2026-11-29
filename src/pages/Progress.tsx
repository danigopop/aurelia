import { Link } from 'react-router-dom'
import { subjects, topicById, type SubjectId } from '../data/subjects'
import { lessons } from '../data/content/lessons'
import { videoLibrary } from '../data/videoLibrary'
import { mistakeLabels, statusLabels, useStore, type MistakeKind } from '../state/store'
import { subjectStats } from '../lib/progress'
import { StatusBar } from '../components/StatusBar'
import { SubjectIcon } from '../components/SubjectIcon'
import { formatMinutes } from '../lib/util'
import { isoDate, useNow } from '../lib/time'

export function ProgressPage() {
  const { state } = useStore()
  const now = useNow()
  const days = Array.from({ length: 14 }, (_, i) => isoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13 + i)))
  const perDay = days.map(d => state.activity.filter(a => a.kind !== 'opened' && isoDate(new Date(a.at)) === d).length)
  const maxDay = Math.max(1, ...perDay)
  const sessionMins = (sub?: SubjectId) => state.plan.filter(s => s.status === 'done' && (!sub || s.subject === sub)).reduce((n, s) => n + s.minutes, 0)

  // Weak areas: real evidence only (2+ attempts with under 60% correct), plus topics you flagged.
  const topicAcc = Object.entries(state.attempts.reduce((m, a) => { (m[a.topicId] ??= [0, 0]); m[a.topicId][1]++; if (a.correct) m[a.topicId][0]++; return m }, {} as Record<string, [number, number]>))
  const weak = topicAcc.filter(([, [c, n]]) => n >= 2 && c / n < 0.6).map(([id, [c, n]]) => ({ id, c, n })).sort((a, b) => a.c / a.n - b.c / b.n).slice(0, 8)
  const flagged = Object.entries(state.topics).filter(([, r]) => r.status === 'revisit').map(([id]) => id).slice(0, 8)
  const mistakeCounts = state.attempts.filter(a => a.mistake).reduce((m, a) => { m[a.mistake!] = (m[a.mistake!] ?? 0) + 1; return m }, {} as Record<string, number>)
  const topMistake = Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1])[0]

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> REAL ACTIVITY ONLY</div>
        <h1>Progress<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Everything here comes from what you've recorded and the results you've got. Topic statuses show coverage; practice and paper results show demonstrated knowledge. Nothing is estimated or invented.</p>
      </section>

      <section className="progress-grid first">
        {subjects.map(s => {
          const st = subjectStats(s, state)
          const att = state.attempts.filter(a => a.subject === s.id)
          const acc = att.length ? Math.round((att.filter(a => a.correct).length / att.length) * 100) : null
          const recent = att.filter(a => Date.now() - Date.parse(a.at) < 14 * 86400000)
          const recentAcc = recent.length ? Math.round((recent.filter(a => a.correct).length / recent.length) * 100) : null
          const cards = Object.entries(state.cards).filter(([id]) => topicById[id.replace(/^fc-\d+-/, '')]?.subject.id === s.id)
          const vids = videoLibrary.filter(v => v.subject === s.id && state.videos[v.id]?.done).length
          const lessonsDone = lessons.filter(l => l.subject === s.id && state.lessons[l.id]?.done).length
          const results = state.results.filter(r => r.subject === s.id).sort((a, b) => a.date.localeCompare(b.date))
          const avg = results.length ? Math.round(results.reduce((n, r) => n + r.score / r.max, 0) / results.length * 100) : null
          return (
            <div key={s.id} className={`panel progress-card ${s.tone}`}>
              <div className="panel-heading"><div><div className="section-kicker">{s.board.toUpperCase()} {s.code}</div><h2><Link to={`/subjects/${s.id}`}>{s.name}</Link></h2></div><span className="subject-icon"><SubjectIcon id={s.id} size={18} /></span></div>
              <div className="progress-figures"><div><strong>{st.coveragePct}%</strong><span>started</span></div><div><strong>{st.confidentPct}%</strong><span>confident</span></div><div><strong>{state.targets[s.id] ?? '—'}</strong><span>target</span></div></div>
              <StatusBar stats={st} />
              <div className="metric-list">
                <div><span>Practice accuracy</span><strong>{acc === null ? 'No answers yet' : `${acc}% of ${att.length}`}</strong></div>
                <div><span>Last 14 days</span><strong>{recentAcc === null ? '—' : `${recentAcc}% of ${recent.length}`}</strong></div>
                <div><span>Flashcards reviewed</span><strong>{cards.reduce((n, [, c]) => n + c.reviews, 0)} reviews · {cards.length} cards</strong></div>
                <div><span>Lessons completed</span><strong>{lessonsDone}</strong></div>
                <div><span>Videos watched</span><strong>{vids}</strong></div>
                <div><span>Planned sessions done</span><strong>{formatMinutes(sessionMins(s.id))}</strong></div>
                <div><span>Papers logged</span><strong>{results.length ? `${results.length} · average ${avg}%` : 'None yet'}</strong></div>
              </div>
              {results.length >= 2 && <Trend values={results.map(r => r.score / r.max)} />}
              <p className="muted-copy small">{results.length >= 3 ? 'Aurelia shows your average percentage but doesn\'t turn it into a grade, because grade boundaries change every year.' : 'A predicted grade needs real paper results. Log at least three papers in the Exam centre to see a trend.'}</p>
            </div>
          )
        })}
      </section>

      <div className="lower-grid">
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">FROM YOUR ANSWERS</div><h2>Areas to work on</h2></div></div>
          {weak.length === 0 && flagged.length === 0 && <p className="muted-copy">Nothing to flag yet. Topics show up here when you've answered at least two questions with under 60% correct, or marked a topic as needing revisiting.</p>}
          {weak.map(w => <Link key={w.id} to={`/subjects/${topicById[w.id]?.subject.id}/topic/${w.id}`} className="deadline-row link"><span>{topicById[w.id]?.subject.short} · {topicById[w.id]?.topic.title}</span><strong>{w.c}/{w.n} correct</strong></Link>)}
          {flagged.filter(id => !weak.some(w => w.id === id)).map(id => <Link key={id} to={`/subjects/${topicById[id]?.subject.id}/topic/${id}`} className="deadline-row link"><span>{topicById[id]?.subject.short} · {topicById[id]?.topic.title}</span><small>{statusLabels.revisit}</small></Link>)}
          {topMistake && <p className="muted-copy small">Your most common tagged mistake: <strong>{mistakeLabels[topMistake[0] as MistakeKind]}</strong> ({topMistake[1]}). See the <Link to="/practice?tab=mistakes">Mistakes</Link> tab.</p>}
        </section>
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">LAST 14 DAYS</div><h2>Activity</h2></div><span className="stage-badge">{formatMinutes(sessionMins())} in planned sessions</span></div>
          <div className="activity-bars" role="img" aria-label="Activity per day over the last 14 days">
            {perDay.map((n, i) => <div key={days[i]} className="activity-bar" title={`${days[i]}: ${n}`}><i style={{ height: `${(n / maxDay) * 100}%` }} /><small>{new Date(days[i]).toLocaleDateString('en-GB', { weekday: 'narrow' })}</small></div>)}
          </div>
          <p className="muted-copy small">Counts things you did: status changes, questions, flashcard sessions, lessons, videos and planned sessions. Rest days are part of the plan.</p>
        </section>
      </div>
    </>
  )
}

function Trend({ values }: { values: number[] }) {
  const w = 240, h = 60
  const pts = values.map((v, i) => [values.length === 1 ? w / 2 : (i / (values.length - 1)) * (w - 10) + 5, h - 5 - v * (h - 10)])
  return (
    <svg className="trend" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Paper scores: ${values.map(v => Math.round(v * 100) + '%').join(', ')}`}>
      <line x1="0" x2={w} y1={h - 5 - 0.5 * (h - 10)} y2={h - 5 - 0.5 * (h - 10)} className="trend-mid" />
      <polyline points={pts.map(p => p.join(',')).join(' ')} className="trend-line" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" className="trend-dot" />)}
    </svg>
  )
}
