import { useState, type CSSProperties } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Activity, BookOpen, Brain, Check, ChevronRight, Clock3, Coffee, Flag, Layers3, Play,
  Plus, School, Sparkles, Target, Trash2, Zap
} from 'lucide-react'
import { exams, neaDeadlines } from '../data/exams'
import { subjects, subjectById, topicById } from '../data/subjects'
import { dayNames, periods } from '../data/timetable'
import { useStore, type Energy } from '../state/store'
import { countdownLabel, daysUntil, greeting, isoDate, longDate, minutes, parseLocal, relativeTime, inTerm, schoolDay, schoolWeek, slotsFor, useNow, weekFor } from '../lib/time'
import { overallStats, subjectStats } from '../lib/progress'
import { suggestions } from '../lib/recommend'
import { SubjectIcon } from '../components/SubjectIcon'
import { tutors } from '../data/tutors'

const energyCopy: Record<Energy, string> = {
  Gentle: 'Short videos, flashcards, guided examples and light recall.',
  Focused: 'Lessons, worked examples, topic questions and targeted revision.',
  Intensive: 'Full papers, timed mocks, challenging problems and extended exam practice.'
}

function personalLine(activity: ReturnType<typeof useStore>['state']['activity'], covered: number, now: Date) {
  if (activity.length === 0 && covered === 0) return 'Welcome to Aurelia. A good first step is marking where you are up to in each subject.'
  const last = activity[0]
  if (!last) return 'Your topic map is set up. Pick something that suits your energy today.'
  const hours = (now.getTime() - Date.parse(last.at)) / 3600000
  const topic = last.topicId ? topicById[last.topicId]?.topic.title : undefined
  if (hours < 12) return topic ? `You last worked on ${topic}. Carry on, or choose something different.` : 'You have already made a start today.'
  if (hours < 72) return topic ? `Last time you were on ${topic}. Pick up there whenever you're ready.` : 'Pick up where you left off whenever you are ready.'
  return topic ? `Welcome back. ${topic} is waiting where you left it, with no pressure.` : 'Welcome back. Start with something gentle if you like.'
}

export function Dashboard() {
  const store = useStore()
  const { state, set } = store
  const now = useNow()
  const navigate = useNavigate()
  const [showAllExams, setShowAllExams] = useState(false)
  const [goalText, setGoalText] = useState('')

  const overall = overallStats(state)
  const todayKey = now.toDateString()
  const todaysSubjects = new Set(state.activity.filter(a => a.subject && a.kind !== 'opened' && new Date(a.at).toDateString() === todayKey).map(a => a.subject))
  const ringOffset = 264 - (264 * overall.coveragePct) / 100
  const C = 263.9
  const confLen = overall.total ? (C * overall.confident) / overall.total : 0
  const thereLen = overall.total ? (C * overall.gettingThere) / overall.total : 0
  const recs = suggestions(state, state.energy, now)
  const upcoming = exams.filter(e => daysUntil(e.iso, now) >= 0)
  const shownExams = showAllExams ? exams : upcoming.slice(0, 4)
  const lastTopic = state.activity.find(a => a.topicId && topicById[a.topicId])
  const lastLookup = lastTopic?.topicId ? topicById[lastTopic.topicId] : undefined

  // Timetable for today (or next school day on weekends / after school)
  const day = schoolDay(now)
  const todayWeek = weekFor(now)
  const endsEarly = !!(day && todayWeek && slotsFor(todayWeek, day)[5]?.kind === 'home')
  const afterSchool = minutes(`${now.getHours()}:${now.getMinutes()}`) > minutes(endsEarly ? '14:20' : '15:10')
  const showDate = new Date(now)
  if (!day || afterSchool || !inTerm(now)) {
    let guard = 0
    do { showDate.setDate(showDate.getDate() + 1); guard++ } while (!inTerm(showDate) && guard < 120)
  }
  const ttDay = schoolDay(showDate) ?? 'Mon'
  const week = inTerm(showDate) ? weekFor(showDate) : undefined
  const sw = schoolWeek(now)
  const isToday = showDate.toDateString() === now.toDateString()
  const slots = week ? slotsFor(week, ttDay) : []
  const nowMin = now.getHours() * 60 + now.getMinutes()
  const freePeriods = slots.filter(s => s.kind === 'study' || s.kind === 'none').length
  const todayPlan = state.plan.filter(s => s.date === isoDate(now) && s.status !== 'skipped').sort((x, y) => x.start.localeCompare(y.start))
  const offDayPlan = !inTerm(now) && todayPlan.length > 0
  const showIso = isoDate(showDate)
  const daySessions = state.plan.filter(s => s.date === showIso && s.status !== 'skipped')
  const sessionAt = (start: string) => daySessions.find(s => s.start === start)
  const periodStarts = new Set(periods.map(p => p.start))
  const laterSessions = daySessions.filter(s => !periodStarts.has(s.start)).sort((x, y) => x.start.localeCompare(y.start))

  const nextNea = neaDeadlines.find(d => daysUntil(d.iso, now) >= 0)

  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> {longDate(now).toUpperCase()}</div>
          <h1>{greeting(now)}{state.displayName ? `, ${state.displayName}` : ''}<span className="greeting-dot">.</span></h1>
          <p className="welcome-sub">{personalLine(state.activity, overall.covered, now)}</p>
        </div>
        <div className="welcome-decoration" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><Sparkles size={24} /></div></div>
      </section>

      <section className="hero-grid">
        <div className="hero-card">
          <div className="hero-card-top"><span className="pill"><span className="pulse" /> YOUR STUDY OVERVIEW</span><Link className="text-button" to="/progress">Progress <ChevronRight size={14} /></Link></div>
          <div className="hero-main">
            <div>
              <div className="hero-number">{todaysSubjects.size}<span> / 3</span></div>
              <div className="hero-label">subjects worked on today</div>
              <div className="hero-sub">{overall.covered} of {overall.total} spec topics started · {overall.confident} confident · {overall.gettingThere} getting there</div>
            </div>
            <div className="hero-rings">
            <div className="progress-ring" role="img" aria-label={`${overall.coveragePct}% of specification topics started`}>
              <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" /><circle className="ring-progress" cx="50" cy="50" r="42" style={{ strokeDashoffset: ringOffset }} /></svg>
              <div><strong>{overall.coveragePct}%</strong><span>spec started</span></div>
            </div>
            <Link to="/progress" className="progress-ring confidence-ring" role="img" aria-label={`${overall.confident} topics confident and ${overall.gettingThere} getting there, out of ${overall.total}`} title={`Confident ${overall.confident} · Getting there ${overall.gettingThere} · of ${overall.total} topics`}>
              <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" />
                {thereLen > 0 && <circle className="ring-there" cx="50" cy="50" r="42" style={{ strokeDasharray: `${thereLen} ${C}`, strokeDashoffset: -confLen }} />}
                {confLen > 0 && <circle className="ring-conf" cx="50" cy="50" r="42" style={{ strokeDasharray: `${confLen} ${C}` }} />}
              </svg>
              <div><strong>{overall.confidentPct}%</strong><span>confident</span></div>
            </Link>
            </div>
          </div>
          <div className="hero-divider" />
          <div className="hero-footer">
            {subjects.map(s => <Link key={s.id} to={`/subjects/${s.id}`}><span className={`tiny-dot ${s.tone}-dot`} /> {s.name} <em>{subjectStats(s, state).coveragePct}%</em></Link>)}
          </div>
        </div>

        <div className="energy-card">
          <div className="section-kicker"><Zap size={15} /> HOW ARE YOU FEELING?</div>
          <h3>Choose your energy</h3>
          <p>Suggestions below change with it. You can always pick something else.</p>
          <div className="energy-options" role="radiogroup" aria-label="Energy level">
            {(['Gentle', 'Focused', 'Intensive'] as Energy[]).map((level, i) => (
              <button key={level} role="radio" aria-checked={state.energy === level} onClick={() => set('energy', level)} className={`energy-option ${state.energy === level ? 'chosen' : ''}`}>
                <span className={`energy-symbol energy-${i}`}>{i === 0 ? <Sparkles size={15} /> : i === 1 ? <Brain size={15} /> : <Zap size={15} />}</span><span>{level}</span>{state.energy === level && <Check size={14} className="energy-check" />}
              </button>
            ))}
          </div>
          <div className="energy-footnote">{energyCopy[state.energy]}</div>
        </div>
      </section>

      {overall.covered === 0 && (
        <section className="setup-banner">
          <div className="empty-icon gold"><Flag size={19} /></div>
          <div><strong>Tell Aurelia where you're up to</strong><p>Everything starts as "Not started" so nothing is made up. Mark the topics you've already been taught and suggestions will get much more useful.</p></div>
          <Link className="primary-button" to="/subjects">Set up my topics <ChevronRight size={15} /></Link>
        </section>
      )}

      <section className="section-block">
        <div className="section-heading"><div><div className="section-kicker">YOUR A-LEVELS</div><h2>Your subjects</h2></div><Link className="text-button" to="/subjects">View all subjects <ChevronRight size={15} /></Link></div>
        <div className="subject-cards">
          {subjects.map(subject => {
            const st = subjectStats(subject, state)
            const exam = upcoming.find(e => e.subject === subject.id)
            return (
              <Link className={`subject-card ${subject.tone}`} key={subject.id} to={`/subjects/${subject.id}`}>
                <div className="subject-card-head"><span className="subject-icon"><SubjectIcon id={subject.id} size={19} /></span><span className="subject-arrow"><ChevronRight size={17} /></span></div>
                <div className="subject-card-title">{subject.name}</div>
                <div className="subject-exam">{subject.board} · {subject.code}{state.targets[subject.id] ? ` · Target ${state.targets[subject.id]}` : ''}</div>
                <div className="subject-card-bottom">
                  <span>{st.covered}/{st.total} topics started{exam ? ` · next exam ${countdownLabel(daysUntil(exam.iso, now)).toLowerCase()}` : ''}</span>
                  <span className="mini-progress"><i style={{ width: `${st.coveragePct}%` }} /></span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="lower-grid">
        <div className="panel continue-panel">
          <div className="panel-heading"><div><div className="section-kicker">PICK UP WHERE YOU LEFT OFF</div><h2>Continue learning</h2></div></div>
          {lastLookup ? (
            <Link className="empty-learning continue-link" to={`/subjects/${lastLookup.subject.id}/topic/${lastLookup.topic.id}`}>
              <div className={`empty-icon tone-${lastLookup.subject.tone}`}><SubjectIcon id={lastLookup.subject.id} size={20} /></div>
              <div><strong>{lastLookup.topic.title}</strong><p>{lastLookup.subject.name} · {lastLookup.section.title} · {relativeTime(lastTopic!.at, now)}</p></div>
              <span className="round-arrow"><ChevronRight size={17} /></span>
            </Link>
          ) : (
            <Link className="empty-learning continue-link" to="/subjects">
              <div className="empty-icon"><BookOpen size={21} /></div>
              <div><strong>Your learning journey starts here</strong><p>Open any topic and it will appear here next time.</p></div>
              <span className="round-arrow"><ChevronRight size={17} /></span>
            </Link>
          )}
          <div className="quick-actions">
            <Link to="/lessons"><BookOpen size={15} /> Browse lessons</Link>
            <Link to="/practice"><Target size={15} /> Practice</Link>
            <Link to="/tutors"><Brain size={15} /> Ask a tutor</Link>
            <Link to="/planner"><School size={15} /> Timetable</Link>
          </div>
          <div className="tutor-mini">
            <span className="tutor-mini-label">Your tutors</span>
            <div className="tutor-mini-row">
              {tutors.map(t => (
                <Link key={t.id} to={t.id === 'stageseat' ? '/tutors?tutor=stageseat' : `/tutors?subject=${t.id}`} style={{ '--tutor': t.accent, '--tutor-soft': t.accentSoft } as CSSProperties} title={`${t.name} · ${t.subject}`}>
                  <img src={t.chibi} alt="" /><span><strong>{t.name}</strong><small>{t.subject}</small></span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="panel plan-panel">
          <div className="panel-heading"><div><div className="section-kicker">A PLAN THAT ADAPTS TO YOU</div><h2>Today's suggestions</h2></div><span className="ai-tag" title="Simple rules based on your topic statuses, exam dates and energy. Not AI yet."><Sparkles size={12} /> RULE-BASED</span></div>
          <div className="plan-intro">For <strong>{state.energy.toLowerCase()}</strong> energy, from your topic statuses and exam dates.</div>
          <div className="suggestion-list">
            {recs.map(r => (
              <button className="suggestion" key={r.key} onClick={() => navigate(r.path)}>
                <span className={`suggestion-dot ${r.subject.tone}`} />
                <span className="suggestion-copy"><strong>{r.title}{r.topic ? `: ${r.topic.title}` : ''}</strong><span>{r.subject.name} · {r.reason}</span></span>
                <span className="suggestion-time"><Clock3 size={12} />{r.minutes} min</span>
                <span className="play-button" aria-hidden="true"><Play size={13} fill="currentColor" /></span>
              </button>
            ))}
          </div>
          <Link className="planner-link" to="/planner">Open study planner <ChevronRight size={15} /></Link>
        </div>
      </section>

      <section className="lower-grid three">
        <div className="panel">
          {offDayPlan ? (
            <>
              <div className="panel-heading">
                <div><div className="section-kicker">{sw.kind === 'holiday' ? 'HOLIDAY PLAN · TODAY' : sw.kind === 'exams' ? 'EXAM LEAVE PLAN · TODAY' : 'WEEKEND PLAN · TODAY'}</div><h2>{now.toLocaleDateString('en-GB', { weekday: 'long' })}</h2></div>
              </div>
              <div className="tt-later" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
                {todayPlan.map(ss => (
                  <Link key={ss.id} className={`tt-later-row ${ss.status}`} to={`/subjects/${ss.subject}/topic/${ss.topicId}`}>
                    <span className="tt-period">{ss.start}<small>{ss.minutes} min</small></span>
                    <span className={`tt-bar ${subjectById[ss.subject].tone}`} />
                    <span className="tt-copy"><strong>{ss.status === 'done' ? '✓ ' : ''}{topicById[ss.topicId]?.topic.title ?? 'Study'}</strong><small>{subjectById[ss.subject].short} · {ss.method}</small></span>
                  </Link>
                ))}
              </div>
              <div className="muted-copy small">{week ? `Back at school ${isToday ? 'today' : `${dayNames[ttDay]} ${showDate.getDate()} ${showDate.toLocaleDateString('en-GB', { month: 'short' })}`} (Week ${week}). ` : ''}<Link to="/planner">Open study planner</Link></div>
            </>
          ) : (
            <>
          <div className="panel-heading">
            <div><div className="section-kicker">{isToday ? 'TODAY AT SCHOOL' : sw.kind === 'holiday' ? 'HOLIDAY · FIRST DAY BACK' : sw.kind === 'exams' ? 'EXAM LEAVE' : 'NEXT SCHOOL DAY'}</div><h2>{isToday ? dayNames[ttDay] : `${dayNames[ttDay]} ${showDate.getDate()} ${showDate.toLocaleDateString('en-GB', { month: 'short' })}`}{week && <span className="exam-year">Week {week}</span>}</h2></div>
          </div>
          {!week ? (
            <div className="muted-copy">{sw.kind === 'exams' ? "You're on exam leave, so there are no timetabled lessons. Focus on the exams below, at your pace." : 'No more term dates have been added yet. Send the dates for after half term and the timetable will carry on.'}</div>
          ) : (
            <>
              <div className="tt-list">
                {slots.map((slot, i) => {
                  const p = periods[i]
                  const live = isToday && nowMin >= minutes(p.start) && nowMin < minutes(p.end)
                  const tone = slot.subject ? subjectById[slot.subject].tone : undefined
                  return (
                    <div key={p.id} className={`tt-row ${slot.kind} ${live ? 'live' : ''}`}>
                      <span className="tt-period">{p.label}<small>{p.start}</small></span>
                      <span className={`tt-bar ${tone ?? slot.kind}`} />
                      <span className="tt-copy"><strong>{slot.title}</strong>{slot.room && <small>{slot.room}{slot.kind === 'lesson' ? ` · ${slot.teacher}` : ''}</small>}</span>
                      {live && <span className="next-exam-label">NOW</span>}
                      {(slot.kind === 'study' || slot.kind === 'none') && !live && !sessionAt(p.start) && <Coffee size={13} className="tt-free" aria-label="Free period" />}
                      {(slot.kind === 'study' || slot.kind === 'none') && sessionAt(p.start) && (() => { const ss = sessionAt(p.start)!; const t = topicById[ss.topicId]; return (
                        <Link className={`tt-plan ${ss.status}`} to={`/subjects/${ss.subject}/topic/${ss.topicId}`} title={ss.method}>{ss.status === 'done' ? '✓ ' : ''}{subjectById[ss.subject].short}: {t?.topic.title ?? 'Study'}</Link>
                      ) })()}
                    </div>
                  )
                })}
              </div>
              {laterSessions.length > 0 && (
                <div className="tt-later">
                  <div className="section-kicker">AFTER SCHOOL · FROM YOUR PLAN</div>
                  {laterSessions.map(ss => (
                    <Link key={ss.id} className={`tt-later-row ${ss.status}`} to={`/subjects/${ss.subject}/topic/${ss.topicId}`}>
                      <span className="tt-period">{ss.start}<small>{ss.minutes} min</small></span>
                      <span className={`tt-bar ${subjectById[ss.subject].tone}`} />
                      <span className="tt-copy"><strong>{ss.status === 'done' ? '✓ ' : ''}{topicById[ss.topicId]?.topic.title ?? 'Study'}</strong><small>{subjectById[ss.subject].short} · {ss.method}</small></span>
                    </Link>
                  ))}
                </div>
              )}
              <div className="muted-copy small">{daySessions.length ? `${daySessions.length} planned session${daySessions.length > 1 ? 's' : ''} for this day. ` : `${freePeriods} free or private study periods. `}<Link to="/planner">{state.plan.some(s => s.date >= isoDate(now)) ? 'Open study planner' : 'Build a plan to fill them'}</Link></div>
            </>
          )}
            </>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading"><div><div className="section-kicker">YOUR OWN TARGETS</div><h2>Study goals</h2></div></div>
          <form className="goal-form" onSubmit={e => { e.preventDefault(); if (goalText.trim()) { store.addGoal(goalText.trim()); setGoalText('') } }}>
            <input value={goalText} onChange={e => setGoalText(e.target.value)} placeholder="e.g. Finish seat-finder algorithm" aria-label="New study goal" />
            <button type="submit" aria-label="Add goal"><Plus size={16} /></button>
          </form>
          <div className="goal-list">
            {state.goals.length === 0 && <div className="muted-copy">No goals yet. Add one that feels doable.</div>}
            {state.goals.map(g => (
              <div key={g.id} className={`goal ${g.done ? 'done' : ''}`}>
                <button className="goal-check" onClick={() => store.toggleGoal(g.id)} aria-label={g.done ? 'Mark not done' : 'Mark done'}>{g.done && <Check size={12} />}</button>
                <span>{g.text}</span>
                <button className="subtle-icon" onClick={() => store.removeGoal(g.id)} aria-label="Delete goal"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
          {nextNea && (
            <Link to="/subjects/cs?section=nea" className="nea-chip">
              <Layers3 size={14} /> {nextNea.label}{nextNea.approx ? ' (approx.)' : ''}: <strong>{countdownLabel(daysUntil(nextNea.iso, now))}</strong>
            </Link>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading"><div><div className="section-kicker">WHAT YOU'VE DONE</div><h2>Recent activity</h2></div></div>
          <div className="activity-list">
            {state.activity.length === 0 && <div className="muted-copy">Nothing yet. Activity appears here as you open topics, update statuses and complete goals.</div>}
            {state.activity.slice(0, 6).map(a => {
              const inner = (
                <>
                  <span className={`tiny-dot ${a.subject ? subjectById[a.subject].tone + '-dot' : 'gold-dot'}`} />
                  <span className="activity-copy"><span>{a.text}</span><small>{relativeTime(a.at, now)}</small></span>
                </>
              )
              return a.topicId && topicById[a.topicId]
                ? <Link key={a.id} className="activity-row" to={`/subjects/${topicById[a.topicId].subject.id}/topic/${a.topicId}`}>{inner}</Link>
                : <div key={a.id} className="activity-row">{inner}</div>
            })}
          </div>
          {state.activity.length > 0 && <Link className="planner-link" to="/progress"><Activity size={13} /> See progress</Link>}
        </div>
      </section>

      <section className="panel exams-panel">
        <div className="panel-heading">
          <div><div className="section-kicker">YOUR YEAR 13 EXAM SEASON</div><h2>Upcoming exams <span className="exam-year">2027</span></h2></div>
          <button className="text-button" onClick={() => setShowAllExams(!showAllExams)}>{showAllExams ? 'Show less' : 'View full timetable'} <ChevronRight size={15} /></button>
        </div>
        <div className="exam-list">
          {shownExams.map(exam => {
            const subject = subjectById[exam.subject]
            const d = parseLocal(exam.iso)
            const left = daysUntil(exam.iso, now)
            return (
              <Link className={`exam-row ${left < 0 ? 'passed' : ''}`} key={exam.id} to={`/subjects/${exam.subject}`}>
                <div className="exam-date"><strong>{d.getDate()} {d.toLocaleDateString('en-GB', { month: 'short' })}</strong><span>{d.toLocaleDateString('en-GB', { weekday: 'long' })}</span></div>
                <div className={`exam-subject-mark ${subject.tone}`}><SubjectIcon id={exam.subject} /></div>
                <div className="exam-details"><strong>{exam.paper}</strong><span>{exam.session} · {exam.duration}</span></div>
                <span className="exam-countdown">{countdownLabel(left)}</span>
                {upcoming[0]?.id === exam.id && <span className="next-exam-label">NEXT</span>}
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
