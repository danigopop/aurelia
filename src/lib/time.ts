import { useEffect, useState } from 'react'
import { days, examPeriod, terms, timetable, type Day, type Term, type Week } from '../data/timetable'

export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(t)
  }, [intervalMs])
  return now
}

const greetingSets: Record<'late' | 'morning' | 'afternoon' | 'evening', string[]> = {
  late: ['Still up', 'Hello, night owl', 'Late one tonight', 'Quiet hours', 'Burning the midnight oil'],
  morning: ['Good morning', 'Morning', 'Rise and shine', 'Hello, early bird', 'Fresh start', 'Top of the morning', 'Morning, sunshine', 'Bright and early'],
  afternoon: ['Good afternoon', 'Hey there', 'Afternoon', 'Welcome back', 'Hello again', 'Nice to see you', 'Hi there'],
  evening: ['Good evening', 'Evening', 'Welcome back', 'Hello again', 'Winding down', 'Nice to see you', 'Hey there']
}

/** A greeting that suits the time of day and changes each day (and each part of the day). */
export const greeting = (d: Date) => {
  const h = d.getHours()
  const part = h < 5 ? 'late' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : h < 23 ? 'evening' : 'late'
  const list = greetingSets[part]
  const seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate() + part.length * 7
  return list[seed % list.length]
}

export const longDate = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export const parseLocal = (iso: string) => {
  const [date, time = '00:00'] = iso.split('T')
  const [y, m, dd] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  return new Date(y, m - 1, dd, hh, mm)
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

export const daysUntil = (iso: string, now: Date) =>
  Math.round((startOfDay(parseLocal(iso)).getTime() - startOfDay(now).getTime()) / 86400000)

export const countdownLabel = (n: number) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 0 ? 'Passed' : `${n} days`)

export const mondayOf = (d: Date) => {
  const s = startOfDay(d)
  const dow = (s.getDay() + 6) % 7 // Mon=0
  s.setDate(s.getDate() - dow)
  return s
}

export const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export type SchoolWeek =
  | { kind: 'term'; week: Week; term: Term }
  | { kind: 'holiday'; nextTerm?: Term }
  | { kind: 'exams' }

/** School status for the week containing `d` (weekends look at the coming week). */
export function schoolWeek(d: Date): SchoolWeek {
  const target = d.getDay() === 0 || d.getDay() === 6 ? new Date(mondayOf(d).getTime() + 7 * 86400000) : mondayOf(d)
  const friday = new Date(target.getTime() + 4 * 86400000)
  if (friday >= parseLocal(examPeriod.start) && target <= parseLocal(examPeriod.end)) return { kind: 'exams' }
  for (const term of terms) {
    const start = parseLocal(term.start)
    const end = parseLocal(term.end)
    if (friday >= start && target <= end) {
      const weeks = Math.round((target.getTime() - mondayOf(start).getTime()) / (7 * 86400000))
      const week = weeks % 2 === 0 ? term.startWeek : term.startWeek === 'A' ? 'B' : 'A'
      return { kind: 'term', week, term }
    }
  }
  return { kind: 'holiday', nextTerm: terms.find(t => parseLocal(t.start) > target) }
}

/** True when `d` itself is a school day inside a term. */
export const inTerm = (d: Date) => {
  if (!schoolDay(d)) return false
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  return terms.some(t => day >= parseLocal(t.start) && day <= parseLocal(t.end))
}

/** Week A/B for the week containing `d`, or undefined in holidays / exam leave. */
export function weekFor(d: Date): Week | undefined {
  const sw = schoolWeek(d)
  return sw.kind === 'term' ? sw.week : undefined
}

export const schoolDay = (d: Date): Day | undefined => {
  const i = (d.getDay() + 6) % 7
  return i < 5 ? days[i] : undefined
}

export const slotsFor = (week: Week, day: Day) => timetable[week][day]

export const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const relativeTime = (iso: string, now: Date) => {
  const diff = (now.getTime() - Date.parse(iso)) / 1000
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)} h ago`
  const days = Math.floor(diff / 86400)
  return days === 1 ? 'yesterday' : `${days} days ago`
}
