import { exams, neaDeadlines } from '../data/exams'
import { subjects, type Subject, type Topic, type Section, type SubjectId } from '../data/subjects'
import type { AppState, Energy, TopicStatus } from '../state/store'
import { daysUntil } from './time'

export interface Suggestion {
  key: string
  title: string
  subject: Subject
  topic?: Topic
  section?: Section
  minutes: number
  reason: string
  path: string
}

const methods: Record<Energy, Partial<Record<TopicStatus, [string, number]>>> = {
  Gentle: {
    revisit: ['Flashcard recall', 10],
    learning: ['Short video recap', 15],
    practising: ['Light recall: blurt the key points', 10],
    'not-started': ['Watch a short intro video', 15]
  },
  Focused: {
    revisit: ['Targeted revision', 30],
    learning: ['Worked examples', 30],
    practising: ['Topic questions', 30],
    'not-started': ['Quick diagnostic, then a lesson', 35]
  },
  Intensive: {
    revisit: ['Timed exam questions on weak spots', 45],
    learning: ['Challenging problems', 45],
    practising: ['Timed exam questions', 45],
    confident: ['Extended exam practice', 60],
    'not-started': ['Lesson, then exam questions', 50]
  }
}

const statusReason: Record<TopicStatus, string> = {
  revisit: 'You marked this as needs revisiting',
  learning: "You're currently learning this",
  practising: "You've learnt this but it isn't solid yet",
  confident: "You're confident here, so keep it exam-sharp",
  'not-started': 'Next unstarted topic in spec order'
}

function pickTopic(subject: Subject, state: AppState, energy: Energy) {
  const order: TopicStatus[] = energy === 'Intensive'
    ? ['revisit', 'practising', 'learning', 'confident', 'not-started']
    : energy === 'Gentle'
      ? ['revisit', 'learning', 'practising', 'not-started']
      : ['revisit', 'learning', 'practising', 'not-started']
  for (const want of order) {
    // most recently touched first for in-progress statuses; spec order for not started
    const matches = subject.sections.flatMap(section => section.topics
      .filter(t => (state.topics[t.id]?.status ?? 'not-started') === want)
      .map(topic => ({ topic, section, touched: state.topics[topic.id]?.updated ?? '' })))
    if (!matches.length) continue
    if (want !== 'not-started') matches.sort((a, b) => b.touched.localeCompare(a.touched))
    return { ...matches[0], status: want }
  }
  return undefined
}

export function nextExamFor(subject: SubjectId, now: Date) {
  return exams.find(e => e.subject === subject && daysUntil(e.iso, now) >= 0)
}

export function suggestions(state: AppState, energy: Energy, now: Date): Suggestion[] {
  // order subjects by their next exam, so the nearest exam leads without dropping the others
  const ordered = [...subjects].sort((a, b) => {
    const da = nextExamFor(a.id, now)
    const db = nextExamFor(b.id, now)
    return (da ? daysUntil(da.iso, now) : 9999) - (db ? daysUntil(db.iso, now) : 9999)
  })
  const out: Suggestion[] = []
  const nea = neaDeadlines.find(d => daysUntil(d.iso, now) >= 0)
  const neaDays = nea ? daysUntil(nea.iso, now) : undefined

  if (nea && neaDays !== undefined && neaDays <= 30 && energy !== 'Gentle') {
    const cs = subjects.find(s => s.id === 'cs')!
    const neaSection = cs.sections.find(s => s.id === 'nea')!
    const topic = nea.id === 'nea-impl' ? neaSection.topics[2] : nea.id === 'nea-test' ? neaSection.topics[3] : neaSection.topics[4]
    out.push({
      key: 'nea',
      title: nea.id === 'nea-impl' ? 'StageSeat: one implementation task' : `StageSeat: ${nea.label.replace('NEA ', '')}`,
      subject: cs,
      topic,
      section: neaSection,
      minutes: energy === 'Intensive' ? 60 : 40,
      reason: `${nea.label} is due in ${neaDays} days`,
      path: `/subjects/cs/topic/${topic.id}`
    })
  }

  for (const subject of ordered) {
    if (out.length >= 3) break
    if (out.some(s => s.subject.id === subject.id)) continue
    const pick = pickTopic(subject, state, energy)
    if (!pick) continue
    const [method, mins] = methods[energy][pick.status] ?? methods[energy]['not-started']!
    const exam = nextExamFor(subject.id, now)
    const examNote = exam && out.length === 0 ? ` · ${exam.paper} is your next exam` : ''
    out.push({
      key: pick.topic.id,
      title: method,
      subject,
      topic: pick.topic,
      section: pick.section,
      minutes: mins,
      reason: statusReason[pick.status] + examNote,
      path: `/subjects/${subject.id}/topic/${pick.topic.id}`
    })
  }
  return out
}
