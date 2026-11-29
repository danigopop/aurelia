import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { exams } from '../data/exams'
import { subjects } from '../data/subjects'
import { useStore } from '../state/store'
import { subjectStats } from '../lib/progress'
import { countdownLabel, daysUntil, useNow } from '../lib/time'
import { SubjectIcon } from '../components/SubjectIcon'
import { StatusBar } from '../components/StatusBar'

export function MySubjects() {
  const { state } = useStore()
  const now = useNow()
  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> YEAR 13 · 2027 EXAMS</div>
        <h1>My subjects<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub">Choose a subject to see its specification topics, your progress and what to do next.</p>
      </section>
      <div className="my-subjects">
        {subjects.map(subject => {
          const st = subjectStats(subject, state)
          const next = exams.find(e => e.subject === subject.id && daysUntil(e.iso, now) >= 0)
          return (
            <Link key={subject.id} to={`/subjects/${subject.id}`} className={`subject-panel ${subject.tone}`}>
              <div className="subject-panel-top">
                <span className="subject-icon big"><SubjectIcon id={subject.id} size={24} /></span>
                <div className="subject-panel-title">
                  <h2>{subject.name}</h2>
                  <span>{subject.board} {subject.qualification} · {subject.code}</span>
                </div>
                <span className="round-arrow"><ChevronRight size={17} /></span>
              </div>
              <div className="subject-panel-stats">
                <div><strong>{st.coveragePct}%</strong><span>topics started</span></div>
                <div><strong>{st.confident}</strong><span>confident</span></div>
                <div><strong>{st.counts.revisit}</strong><span>to revisit</span></div>
                <div><strong>{state.targets[subject.id] ?? '—'}</strong><span>target grade</span></div>
              </div>
              <StatusBar stats={st} />
              <div className="subject-panel-sections">
                {subject.sections.map(sec => <span key={sec.id}>{sec.title}</span>)}
              </div>
              {next && <div className="subject-panel-foot">Next exam: <strong>{next.paper}</strong> · {countdownLabel(daysUntil(next.iso, now))}</div>}
            </Link>
          )
        })}
      </div>
    </>
  )
}
