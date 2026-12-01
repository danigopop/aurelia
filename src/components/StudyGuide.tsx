import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../state/store'
import { useNow } from '../lib/time'
import { activeStudy } from '../lib/studyPeriod'
import { subjectById } from '../data/subjects'
import { tutorById } from '../data/tutors'
import { Nudge } from './Nudge'

const SEEN = 'aurelia-study-nudges'
const readSeen = (): string[] => { try { return JSON.parse(localStorage.getItem(SEEN) ?? '[]') } catch { return [] } }
const saveSeen = (keys: string[]) => { try { localStorage.setItem(SEEN, JSON.stringify(keys.slice(-60))) } catch { /* private mode: fine */ } }
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`

/** During a free period with a planned session, nudges Dani from one page of the session to the next. */
export function StudyGuide() {
  const store = useStore()
  const { state } = store
  const now = useNow(15000)
  const navigate = useNavigate()
  const loc = useLocation()
  const [seen, setSeen] = useState<string[]>(readSeen)
  const mode = state.upNext ?? 'auto'
  const act = mode === 'off' ? null : activeStudy(state, now)
  const periodEnd = act ? Number(act.period.end.slice(0, 2)) * 60 + Number(act.period.end.slice(3)) : 0
  const wrap = !!act && act.nowMins >= periodEnd - 5
  const key = act ? `${act.session.id}:${wrap ? 'wrap' : `step${act.step}`}` : ''
  const step = act?.steps[act.step]
  const here = !!step && !wrap && (loc.pathname + loc.search).startsWith(step.path.split('&')[0]) && (!step.path.includes('topic=') || loc.search.includes(act!.session.topicId))
  const markSeen = () => { const next = [...seen, key]; setSeen(next); saveSeen(next) }
  // Already on the page this step wants: nothing to say.
  useEffect(() => { if (key && here && !seen.includes(key)) markSeen() }, [key, here]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!act || !step || seen.includes(key) || here) return null

  const tutor = act.session.topicId.startsWith('cs-nea') ? tutorById.stageseat : tutorById[act.session.subject]
  const subj = subjectById[act.session.subject]
  if (wrap) {
    return <Nudge key={key} kicker={`STUDY PERIOD · ${act.period.label} ENDS AT ${act.period.end}`} title="Nearly time to pack up. Mark this session as done?" detail={`${subj.short}: ${act.session.method}`}
      chibi={tutor.chibi} alt={tutor.name} goLabel="Mark done" stayLabel="Not yet" auto={false}
      onGo={() => { store.update(s => ({ ...s, plan: s.plan.map(p => (p.id === act.session.id ? { ...p, status: 'done' } : p)) })); markSeen() }} onStay={markSeen} />
  }
  return <Nudge key={key} kicker={`STUDY PERIOD · ${act.period.label} · STEP ${act.step + 1} OF ${act.steps.length}`}
    title={act.step === 0 ? `Time to start. ${step.label}` : `Time to move on. ${step.label}`}
    detail={`${subj.short} · until ${hhmm(act.endMins)}`}
    chibi={tutor.chibi} alt={tutor.name} auto={mode === 'auto'}
    onGo={() => { markSeen(); navigate(step.path) }} onStay={markSeen} />
}
