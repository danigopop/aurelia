import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { SubjectId } from '../data/subjects'
import { createSync, type SyncStatus } from '../lib/sync'

export type Energy = 'Gentle' | 'Focused' | 'Intensive'
export type TopicStatus = 'not-started' | 'learning' | 'practising' | 'confident' | 'revisit'
export type Grade = 'A*' | 'A' | 'B' | 'C' | 'D' | 'E'

export const statusLabels: Record<TopicStatus, string> = {
  'not-started': 'Not started',
  learning: 'Learning',
  practising: 'Getting there', // learnt it, not confident yet (key kept so saved progress still works)
  confident: 'Confident',
  revisit: 'Needs revisiting'
}
export const statusOrder: TopicStatus[] = ['not-started', 'learning', 'practising', 'confident', 'revisit']

export interface TopicRecord {
  status: TopicStatus
  confidence?: number // self-rated 1–5, separate from status
  notes?: string
  lastOpened?: string
  updated?: string
}

export interface ActivityItem {
  id: string
  at: string
  kind: 'status' | 'confidence' | 'opened' | 'goal' | 'note' | 'video' | 'lesson' | 'practice' | 'flashcards' | 'diagnostic' | 'paper' | 'session' | 'nea'
  subject?: SubjectId
  topicId?: string
  text: string
}

export interface Goal { id: string; text: string; done: boolean; created: string }

export type MistakeKind = 'knowledge' | 'calculation' | 'application' | 'technique' | 'misread'
export const mistakeLabels: Record<MistakeKind, string> = {
  knowledge: 'Knowledge gap',
  calculation: 'Calculation slip',
  application: 'Applying the idea',
  technique: 'Exam technique',
  misread: 'Misread the question'
}
export interface Attempt { id: string; qid: string; subject: SubjectId; topicId: string; correct: boolean; at: string; mistake?: MistakeKind; source: 'practice' | 'diagnostic' | 'lesson' }
export interface CardState { box: number; due: string; reviews: number; lapses: number }
export interface DiagnosticResult { id: string; subject: SubjectId; sectionId: string; at: string; score: number; total: number }
export interface PaperRecord { id: string; name: string; subject?: SubjectId; added: string; pages?: number; lastPage?: number; bytes: number }
export interface PaperResult { id: string; subject: SubjectId; paper: string; date: string; score: number; max: number; notes?: string }
export type SessionStatus = 'planned' | 'done' | 'skipped'
export interface PlanSession { id: string; date: string; start: string; minutes: number; subject: SubjectId; topicId: string; method: string; where: string; status: SessionStatus; manual?: boolean }
export interface ChatMessage { role: 'user' | 'assistant'; content: string; at: string }
export type NeaStatus = 'todo' | 'doing' | 'done'
export interface NeaTask { id: string; stage: 'impl' | 'test' | 'eval'; text: string; done: boolean; status?: NeaStatus }
export interface Availability { weekday: number; saturday: number; sunday: number; useFreePeriods: boolean }

export interface AppState {
  version: 1
  theme: 'dark' | 'light'
  textScale: number
  displayName: string
  /** Profile picture: a small JPEG data URL (about 10 KB), so it syncs with everything else. */
  avatar?: string
  energy: Energy
  defaultEnergy: Energy
  targets: Partial<Record<SubjectId, Grade>>
  topics: Record<string, TopicRecord>
  activity: ActivityItem[]
  goals: Goal[]
  videos: Record<string, { done?: string; bookmarked?: boolean }>
  lessons: Record<string, { done?: string; opened?: string }>
  cards: Record<string, CardState>
  attempts: Attempt[]
  diagnostics: DiagnosticResult[]
  papers: PaperRecord[]
  results: PaperResult[]
  plan: PlanSession[]
  availability: Availability
  chats: Record<string, ChatMessage[]>
  aiKey: string
  nea: { tasks: NeaTask[]; background: string; notes: string }
  gizmo: { id: string; title: string; url: string; subject?: SubjectId }[]
  reduceMotion: boolean
  showOtherOptions: boolean
  skeleton?: { done: string[] }
  /** What happens when a lesson is finished: popup + move on after 5 min (default), popup only, or nothing. */
  upNext?: 'auto' | 'ask' | 'off'
}

const KEY = 'aurelia-state-v1'

const defaults: AppState = {
  version: 1,
  theme: 'dark',
  textScale: 1,
  displayName: 'Danielle',
  energy: 'Focused',
  defaultEnergy: 'Focused',
  targets: {},
  topics: {},
  activity: [],
  goals: [],
  videos: {},
  lessons: {},
  cards: {},
  attempts: [],
  diagnostics: [],
  papers: [],
  results: [],
  plan: [],
  availability: { weekday: 60, saturday: 120, sunday: 90, useFreePeriods: true },
  chats: {},
  aiKey: '',
  nea: { tasks: [], background: '', notes: '' },
  gizmo: [],
  reduceMotion: false,
  showOtherOptions: false
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return { ...defaults, ...parsed, availability: { ...defaults.availability, ...parsed.availability }, nea: { ...defaults.nea, ...parsed.nea }, energy: parsed.defaultEnergy ?? parsed.energy ?? defaults.energy }
  } catch {
    return defaults
  }
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

interface Store {
  state: AppState
  set: <K extends keyof AppState>(key: K, value: AppState[K]) => void
  topic: (id: string) => TopicRecord
  setStatus: (id: string, subject: SubjectId, title: string, status: TopicStatus) => void
  setConfidence: (id: string, subject: SubjectId, title: string, confidence: number | undefined) => void
  setNotes: (id: string, notes: string) => void
  markOpened: (id: string, subject: SubjectId, title: string) => void
  addGoal: (text: string) => void
  toggleGoal: (id: string) => void
  removeGoal: (id: string) => void
  setTarget: (subject: SubjectId, grade: Grade | undefined) => void
  resetAll: () => void
  update: (fn: (s: AppState) => AppState) => void
  log: (item: Omit<ActivityItem, 'id' | 'at'>) => void
  syncStatus: SyncStatus
  toast: string
  notify: (message: string) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load)
  const [toast, setToast] = useState('')
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('off')
  const sync = useRef<ReturnType<typeof createSync> | null>(null)
  const prev = useRef<AppState | null>(null)

  useEffect(() => {
    const engine = createSync(patch => setState(s => {
      const next = { ...s, ...patch } as AppState
      prev.current = next // remote changes shouldn't bounce straight back
      return next
    }), setSyncStatus)
    sync.current = engine
    prev.current = state
    engine.start(state as unknown as Record<string, unknown>)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const before = prev.current
    prev.current = state
    if (!before || !sync.current) return
    for (const k of Object.keys(state) as (keyof AppState)[]) if (state[k] !== before[k]) sync.current.push(k, state[k])
  }, [state])

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable: keep working in memory */ }
  }, [state])

  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', String(state.textScale))
    document.body.style.background = state.theme === 'dark' ? '#17141d' : '#f5f1f0'
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', state.theme === 'dark' ? '#17141d' : '#f5f1f0')
    document.documentElement.classList.toggle('reduce-motion', state.reduceMotion)
  }, [state.textScale, state.theme, state.reduceMotion])

  const notify = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout((notify as unknown as { t?: number }).t)
    ;(notify as unknown as { t?: number }).t = window.setTimeout(() => setToast(''), 2600)
  }, [])

  const log = (s: AppState, item: Omit<ActivityItem, 'id' | 'at'>): ActivityItem[] =>
    [{ ...item, id: uid(), at: new Date().toISOString() }, ...s.activity].slice(0, 300)

  const patchTopic = (s: AppState, id: string, patch: Partial<TopicRecord>): Record<string, TopicRecord> => ({
    ...s.topics,
    [id]: { ...(s.topics[id] ?? { status: 'not-started' as TopicStatus }), ...patch }
  })

  const store = useMemo<Store>(() => ({
    state,
    syncStatus,
    toast,
    notify,
    set: (key, value) => setState(s => ({ ...s, [key]: value })),
    topic: id => state.topics[id] ?? { status: 'not-started' },
    setStatus: (id, subject, title, status) => setState(s => ({
      ...s,
      topics: patchTopic(s, id, { status, updated: new Date().toISOString() }),
      activity: log(s, { kind: 'status', subject, topicId: id, text: `Marked ${title} as ${statusLabels[status].toLowerCase()}` })
    })),
    setConfidence: (id, subject, title, confidence) => setState(s => ({
      ...s,
      topics: patchTopic(s, id, { confidence, updated: new Date().toISOString() }),
      activity: confidence ? log(s, { kind: 'confidence', subject, topicId: id, text: `Rated confidence in ${title} as ${confidence}/5` }) : s.activity
    })),
    setNotes: (id, notes) => setState(s => ({ ...s, topics: patchTopic(s, id, { notes }) })),
    markOpened: (id, subject, title) => setState(s => {
      const last = s.activity[0]
      const recentSame = last && last.kind === 'opened' && last.topicId === id && Date.now() - Date.parse(last.at) < 30 * 60000
      return {
        ...s,
        topics: patchTopic(s, id, { lastOpened: new Date().toISOString() }),
        activity: recentSame ? s.activity : log(s, { kind: 'opened', subject, topicId: id, text: `Opened ${title}` })
      }
    }),
    addGoal: text => setState(s => ({ ...s, goals: [...s.goals, { id: uid(), text, done: false, created: new Date().toISOString() }] })),
    toggleGoal: id => setState(s => {
      const goal = s.goals.find(g => g.id === id)
      const goals = s.goals.map(g => (g.id === id ? { ...g, done: !g.done } : g))
      return { ...s, goals, activity: goal && !goal.done ? log(s, { kind: 'goal', text: `Completed goal: ${goal.text}` }) : s.activity }
    }),
    removeGoal: id => setState(s => ({ ...s, goals: s.goals.filter(g => g.id !== id) })),
    setTarget: (subject, grade) => setState(s => ({ ...s, targets: { ...s.targets, [subject]: grade } })),
    resetAll: () => setState({ ...defaults }),
    update: fn => setState(fn),
    log: item => setState(s => ({ ...s, activity: log(s, item) }))
  }), [state, toast, notify, syncStatus])

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export const defaultState = defaults

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore outside provider')
  return ctx
}
