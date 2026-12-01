import { periods, timetable, type Period } from '../data/timetable'
import { topicById } from '../data/subjects'
import { lessonsByTopic } from '../data/content/lessons'
import { questionsByTopic } from '../data/content/questions'
import type { AppState, PlanSession } from '../state/store'
import { inTerm, isoDate, minutes, schoolDay, weekFor } from './time'

export interface StudyStep { label: string; path: string }
export interface ActiveStudy { period: Period; session: PlanSession; steps: StudyStep[]; step: number; stepStart: number; endMins: number; nowMins: number }

/** The pages a planned session works through, in order: learn first, then practise. */
export function stepsFor(s: PlanSession): StudyStep[] {
  if (s.topicId.startsWith('cs-nea')) return [{ label: 'StageSeat NEA workspace', path: '/nea' }]
  const t = topicById[s.topicId]
  const name = t?.topic.title ?? 'this topic'
  const lesson = lessonsByTopic[s.topicId]?.[0]
  const learn: StudyStep = lesson ? { label: `Lesson: ${lesson.title}`, path: `/lessons/${lesson.id}` } : { label: `Videos: ${name}`, path: `/videos?subject=${s.subject}&topic=${s.topicId}` }
  const m = s.method.toLowerCase()
  const practise: StudyStep = m.includes('flashcard') && !m.includes('question')
    ? { label: `Flashcards: ${name}`, path: `/practice?tab=flashcards&topic=${s.topicId}` }
    : (questionsByTopic[s.topicId]?.length ? { label: `Practice questions: ${name}`, path: `/practice?tab=questions&topic=${s.topicId}` } : { label: `Test me with your tutor: ${name}`, path: `/tutors?subject=${s.subject}&topic=${s.topicId}&mode=test` })
  // Sessions that are only questions skip the lesson step.
  if (/^(timed exam|exam-style|practice questions)/.test(m)) return [practise]
  return [learn, practise]
}

/** The study (free) period happening now, if it has a planned session that isn't done. */
export function activeStudy(state: AppState, now: Date): ActiveStudy | null {
  const day = schoolDay(now), week = weekFor(now)
  if (!day || !week || !inTerm(now)) return null
  const nowMins = now.getHours() * 60 + now.getMinutes()
  const i = periods.findIndex(p => nowMins >= minutes(p.start) && nowMins < minutes(p.end))
  if (i < 0) return null
  const kind = timetable[week][day][i]?.kind
  if (kind !== 'study' && kind !== 'none') return null
  const period = periods[i]
  const session = state.plan.find(s => s.date === isoDate(now) && s.start === period.start && s.status === 'planned')
  if (!session) return null
  const steps = stepsFor(session)
  const start = minutes(period.start), endMins = Math.min(minutes(period.end), start + session.minutes)
  const each = (endMins - start) / steps.length
  const step = Math.min(steps.length - 1, Math.floor((nowMins - start) / each))
  return { period, session, steps, step, stepStart: start + step * each, endMins, nowMins }
}
