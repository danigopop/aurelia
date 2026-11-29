import { allTopics, subjectById, type SubjectId } from '../data/subjects'
import { exams, neaDeadlines } from '../data/exams'
import { periods } from '../data/timetable'
import { uid, type AppState, type Energy, type PlanSession, type TopicStatus } from '../state/store'
import { inTerm, isoDate, parseLocal, schoolDay, weekFor } from './time'
import { timetable } from '../data/timetable'

// Rule-based adaptive planner. Inputs: timetable free periods, availability outside school,
// topic statuses, target grades, exam dates, NEA deadlines and today's energy. No AI, no invented data.

const statusWeight: Record<TopicStatus, number> = { revisit: 5, learning: 4, 'not-started': 3, practising: 2.2, confident: 0.6 }
const sessionLength: Record<Energy, number> = { Gentle: 25, Focused: 40, Intensive: 50 }

export function methodFor(status: TopicStatus, energy: Energy, daysToExam: number): string {
  if (energy === 'Gentle') return { 'not-started': 'Watch a video and jot key points', learning: 'Re-read a lesson, then flashcards', practising: 'Flashcards (10 min) and 3 questions', confident: 'Quick flashcard review', revisit: 'Blurting from memory, then check' }[status]
  if (energy === 'Intensive' && daysToExam < 70 && status !== 'not-started') return 'Timed exam questions, then mark with the scheme'
  return { 'not-started': 'Lesson or video, then make notes', learning: 'Worked examples, then practice questions', practising: 'Practice questions and mark them', confident: 'Exam-style questions', revisit: 'Blurting, flashcards, then questions' }[status]
}

const nextExamDays = (subject: SubjectId, d: Date) => {
  const left = exams.filter(e => e.subject === subject).map(e => Math.round((parseLocal(e.iso).getTime() - d.getTime()) / 86400000)).filter(n => n >= 0)
  return left.length ? Math.min(...left) : -1
}

interface Slot { start: string; minutes: number; where: string }

function slotsForDay(state: AppState, d: Date): Slot[] {
  const out: Slot[] = []
  const len = sessionLength[state.energy]
  const sd = schoolDay(d)
  const week = weekFor(d)
  if (sd && inTerm(d) && week) {
    if (state.availability.useFreePeriods) {
      timetable[week][sd].forEach((s, i) => {
        if (s.kind === 'study' || s.kind === 'none') out.push({ start: periods[i].start, minutes: state.energy === 'Gentle' ? 30 : 45, where: `${periods[i].label} free period` })
      })
    }
    let mins = state.availability.weekday
    // School ends after P5 on days whose P6 is 'home' (Tuesdays), so the evening can start earlier.
    let t = timetable[week][sd][5]?.kind === 'home' ? 15 * 60 + 30 : 17 * 60
    while (mins >= 20) { const m = Math.min(len, mins); out.push({ start: `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`, minutes: m, where: 'After school' }); t += m + 10; mins -= m }
  } else {
    let mins = d.getDay() === 0 ? state.availability.sunday : d.getDay() === 6 ? state.availability.saturday : state.availability.saturday
    let t = 10 * 60
    while (mins >= 20) { const m = Math.min(len, mins); out.push({ start: `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`, minutes: m, where: sd ? 'Holiday study' : 'Weekend' }); t += m + (t >= 12 * 60 && t < 13 * 60 ? 60 : 15); mins -= m }
  }
  return out
}

export function generatePlan(state: AppState, from: Date, days = 7): PlanSession[] {
  const keep = state.plan.filter(s => s.status !== 'planned' || s.manual || s.date < isoDate(from))
  const used = new Map<string, number>()
  keep.filter(s => s.date >= isoDate(from)).forEach(s => used.set(s.topicId, (used.get(s.topicId) ?? 0) + 1))
  const sessions: PlanSession[] = []
  const neaSoon = neaDeadlines.filter(n => { const dd = (parseLocal(n.iso).getTime() - from.getTime()) / 86400000; return dd >= 0 && dd <= 30 })

  for (let i = 0; i < days; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    const date = isoDate(d)
    const slots = slotsForDay(state, d)
    const examToday = exams.some(e => e.iso.startsWith(date))
    const perSubjectToday: Record<string, number> = {}
    keep.filter(s => s.date === date).forEach(s => { perSubjectToday[s.subject] = (perSubjectToday[s.subject] ?? 0) + 1 })
    const taken = keep.filter(s => s.date === date).map(s => s.start)
    const nowMins = from.getHours() * 60 + from.getMinutes()
    const free = slots.filter(s => !taken.includes(s.start) && (i > 0 || Number(s.start.slice(0, 2)) * 60 + Number(s.start.slice(3)) > nowMins)).slice(0, examToday ? 1 : 99)
    free.forEach((slot, si) => {
      // NEA: one slot a day near a deadline (not in Gentle mode), preferring evenings.
      if (neaSoon.length && state.energy !== 'Gentle' && !perSubjectToday.nea && (slot.where !== 'After school' || si === free.length - 1 || free.length === 1)) {
        if (slot.where === 'After school' || slot.where === 'Weekend' || slot.where === 'Holiday study') {
          perSubjectToday.nea = 1
          sessions.push({ id: uid(), date, start: slot.start, minutes: slot.minutes, subject: 'cs', topicId: 'cs-nea-3', method: `StageSeat: next task before ${neaSoon[0].label.replace('NEA ', '')}`, where: slot.where, status: 'planned' })
          return
        }
      }
      let best: { id: string; subject: SubjectId; score: number; status: TopicStatus; dte: number } | null = null
      for (const t of allTopics) {
        if (t.section.id === 'nea') continue
        const dte = nextExamDays(t.subject.id, d)
        if (dte < 0) continue
        const rec = state.topics[t.topic.id]
        const status = rec?.status ?? 'not-started'
        let score = statusWeight[status]
        score *= 1 + 25 / Math.max(dte, 10)
        const target = state.targets[t.subject.id]
        if ((target === 'A*' || target === 'A') && (status === 'practising' || status === 'confident')) score *= 1.25
        if (rec?.confidence) score *= 1 + (3 - rec.confidence) * 0.12
        score *= Math.pow(0.55, perSubjectToday[t.subject.id] ?? 0)
        score *= Math.pow(0.3, used.get(t.topic.id) ?? 0)
        // Gentle mode avoids brand-new topics.
        if (state.energy === 'Gentle' && status === 'not-started') score *= 0.4
        // Small deterministic tie-break so the plan doesn't always start at chapter 1.
        score *= 1 + ((t.index * 7 + i * 3) % 10) / 100
        if (!best || score > best.score) best = { id: t.topic.id, subject: t.subject.id, score, status, dte }
      }
      if (!best) return
      used.set(best.id, (used.get(best.id) ?? 0) + 1)
      perSubjectToday[best.subject] = (perSubjectToday[best.subject] ?? 0) + 1
      sessions.push({ id: uid(), date, start: slot.start, minutes: slot.minutes, subject: best.subject, topicId: best.id, method: methodFor(best.status, state.energy, best.dte), where: slot.where, status: 'planned' })
    })
  }
  return [...keep, ...sessions].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))
}

export function subjectBalance(plan: PlanSession[], fromIso: string) {
  const out: Record<SubjectId, number> = { maths: 0, physics: 0, cs: 0 }
  plan.filter(s => s.date >= fromIso && s.status !== 'skipped').forEach(s => { out[s.subject] += s.minutes })
  return out
}
export const subjectName = (id: SubjectId) => subjectById[id].short
