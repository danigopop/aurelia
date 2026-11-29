import type { SubjectId } from './subjects'

// Danielle's school timetable (13S), transcribed from the photo dated 12/10/2026.
export interface Period { id: string; label: string; start: string; end: string }

export const periods: Period[] = [
  { id: 'P1', label: 'P1', start: '09:00', end: '09:50' },
  { id: 'P2', label: 'P2', start: '09:50', end: '10:40' },
  { id: 'P3', label: 'P3', start: '11:00', end: '11:50' },
  { id: 'P4', label: 'P4', start: '11:50', end: '12:40' },
  { id: 'P5', label: 'P5', start: '13:30', end: '14:20' },
  { id: 'P6', label: 'P6', start: '14:20', end: '15:10' }
]

export type LessonKind = 'lesson' | 'study' | 'other' | 'none' | 'home'

export interface Slot {
  kind: LessonKind
  title: string
  subject?: SubjectId
  room?: string
  teacher?: string
}

const L = (subject: SubjectId, room: string, teacher: string): Slot => ({
  kind: 'lesson',
  subject,
  room,
  teacher,
  title: subject === 'maths' ? 'Mathematics' : subject === 'physics' ? 'Physics' : 'Computer Science'
})
const S = (room: string, teacher: string): Slot => ({ kind: 'study', title: 'Private study', room, teacher })
const O = (title: string, room: string, teacher: string): Slot => ({ kind: 'other', title, room, teacher })
const N: Slot = { kind: 'none', title: 'No timetabled lesson' }
// Tuesday: school finishes after P5.
const H: Slot = { kind: 'home', title: 'School finished' }

export type Day = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'
export const days: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
export const dayNames: Record<Day, string> = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' }

export type Week = 'A' | 'B'

// timetable[week][day] = [P1..P6]
export const timetable: Record<Week, Record<Day, Slot[]>> = {
  A: {
    Mon: [L('physics', 'H004', 'Dr L R Webster'), L('physics', 'H004', 'Dr L R Webster'), L('maths', 'D309', 'Mr K Okyere'), L('maths', 'D309', 'Mr K Okyere'), S('K104', 'Ms P Murphy'), S('K104', 'Miss S Premachandra')],
    Tue: [S('K104', 'Ms P Murphy'), S('K104', 'Mr L Valles'), L('cs', 'W205', 'Mr T W Byrne'), L('cs', 'W205', 'Mr T W Byrne'), O('PSHCE', 'H004', 'Dr L R Webster'), H],
    Wed: [O('Study Skills', 'H004', 'Dr L R Webster'), L('maths', 'D309', 'Mr K Okyere'), L('cs', 'W204', 'Mr A C Phillips'), L('cs', 'W204', 'Mr A C Phillips'), S('K104', 'Mr L Valles'), S('K104', 'Miss K Jemal')],
    Thu: [L('physics', 'H003', 'Mr R O Paton'), L('physics', 'H003', 'Mr R O Paton'), S('D109', 'Miss K Jemal'), S('D109', 'Ms P Murphy'), L('maths', 'D309', 'Mr K Okyere'), L('maths', 'D309', 'Mr K Okyere')],
    Fri: [L('cs', 'W205', 'Mr T W Byrne'), L('cs', 'W205', 'Mr T W Byrne'), S('K104', 'Miss K Jemal'), S('K104', 'Miss S Premachandra'), L('physics', 'H004', 'Dr L R Webster'), L('physics', 'H004', 'Dr L R Webster')]
  },
  B: {
    Mon: [S('K104', 'Miss S Premachandra'), S('K104', 'Mr L Valles'), L('maths', 'D309', 'Mr K Okyere'), L('maths', 'D309', 'Mr K Okyere'), L('physics', 'H003', 'Mr R O Paton'), L('cs', 'W204', 'Mr A C Phillips')],
    Tue: [S('K104', 'Miss S Premachandra'), S('K104', 'Mr L Valles'), L('maths', 'D309', 'Mr K Okyere'), L('maths', 'D309', 'Mr K Okyere'), O('PSHCE', 'H004', 'Dr L R Webster'), H],
    Wed: [S('K201', 'Miss S Premachandra'), S('K104', 'Miss K Jemal'), S('K104', 'Miss S Premachandra'), S('K104', 'Ms P Murphy'), L('physics', 'H004', 'Dr L R Webster'), L('physics', 'H004', 'Dr L R Webster')],
    Thu: [L('cs', 'W205', 'Mr T W Byrne'), L('cs', 'W205', 'Mr T W Byrne'), L('maths', 'D309', 'Mr K Okyere'), L('maths', 'D309', 'Mr K Okyere'), L('physics', 'H003', 'Mr R O Paton'), L('physics', 'H003', 'Mr R O Paton')],
    Fri: [L('cs', 'W205', 'Mr T W Byrne'), L('cs', 'W205', 'Mr T W Byrne'), S('K104', 'Ms P Murphy'), S('K104', 'Miss S Premachandra'), S('K104', 'Miss L A McCormack'), S('K104', 'Miss K Jemal')]
  }
}

// Term dates supplied by Danielle. Week A/B alternates within a term and pauses during holidays.
export interface Term { name: string; start: string; end: string; startWeek: Week }
export const terms: Term[] = [
  { name: 'Term 2', start: '2026-11-05', end: '2026-12-18', startWeek: 'A' },
  { name: 'Term 3', start: '2027-01-05', end: '2027-02-12', startWeek: 'B' },
  { name: 'Term 4', start: '2027-02-22', end: '2027-03-25', startWeek: 'B' },
  { name: 'Term 5 (first half)', start: '2027-04-12', end: '2027-05-14', startWeek: 'A' }
]
// From w/b 17 May to w/b 14 June 2027 Danielle is on exam leave.
export const examPeriod = { start: '2027-05-17', end: '2027-06-18' }
