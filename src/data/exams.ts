import type { SubjectId } from './subjects'

export interface Exam {
  id: string
  iso: string // start date-time, Europe/London local
  session: 'AM' | 'PM'
  subject: SubjectId
  paper: string
  duration: string
}

// 2027 exam timetable, exactly as supplied by Danielle. AM assumed 09:00, PM 13:30 for countdowns.
export const exams: Exam[] = [
  { id: 'phys-1', iso: '2027-05-21T09:00', session: 'AM', subject: 'physics', paper: 'Physics Paper 1', duration: '2 hours' },
  { id: 'maths-1', iso: '2027-05-26T13:30', session: 'PM', subject: 'maths', paper: 'Pure Mathematics Paper 1', duration: '2 hours' },
  { id: 'phys-2', iso: '2027-05-27T13:30', session: 'PM', subject: 'physics', paper: 'Physics Paper 2', duration: '2 hours' },
  { id: 'cs-1', iso: '2027-06-07T13:30', session: 'PM', subject: 'cs', paper: 'Computer Science Paper 1', duration: '2 hours 30 minutes' },
  { id: 'phys-3', iso: '2027-06-08T09:00', session: 'AM', subject: 'physics', paper: 'Physics Paper 3', duration: '2 hours' },
  { id: 'maths-2', iso: '2027-06-09T13:30', session: 'PM', subject: 'maths', paper: 'Pure Mathematics Paper 2', duration: '2 hours' },
  { id: 'cs-2', iso: '2027-06-15T09:00', session: 'AM', subject: 'cs', paper: 'Computer Science Paper 2', duration: '2 hours 30 minutes' },
  { id: 'maths-3', iso: '2027-06-16T13:30', session: 'PM', subject: 'maths', paper: 'Statistics and Mechanics', duration: '2 hours' }
]

export interface Deadline { id: string; iso: string; label: string; approx?: boolean }

export const neaDeadlines: Deadline[] = [
  { id: 'nea-impl', iso: '2026-12-17T23:59', label: 'NEA implementation' },
  { id: 'nea-test', iso: '2027-01-07T23:59', label: 'NEA testing' },
  { id: 'nea-eval', iso: '2027-01-29T23:59', label: 'NEA evaluation', approx: true }
]
