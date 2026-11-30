import { subjects, type Subject } from '../data/subjects'
import type { AppState, TopicStatus } from '../state/store'

export interface SubjectStats {
  total: number
  counts: Record<TopicStatus, number>
  covered: number // any status beyond not started
  confident: number
  coveragePct: number
  confidentPct: number
  rated: number
  avgConfidence?: number
}

export function subjectStats(subject: Subject, state: AppState): SubjectStats {
  const counts: Record<TopicStatus, number> = { 'not-started': 0, learning: 0, practising: 0, confident: 0, revisit: 0 }
  let total = 0
  let rated = 0
  let confSum = 0
  for (const section of subject.sections) {
    for (const topic of section.topics) {
      total++
      const rec = state.topics[topic.id]
      counts[rec?.status ?? 'not-started']++
      if (rec?.confidence) { rated++; confSum += rec.confidence }
    }
  }
  const covered = total - counts['not-started']
  return {
    total,
    counts,
    covered,
    confident: counts.confident,
    coveragePct: total ? Math.round((covered / total) * 100) : 0,
    confidentPct: total ? Math.round((counts.confident / total) * 100) : 0,
    rated,
    avgConfidence: rated ? Math.round((confSum / rated) * 10) / 10 : undefined
  }
}

export function overallStats(state: AppState) {
  const per = subjects.map(s => subjectStats(s, state))
  const total = per.reduce((n, s) => n + s.total, 0)
  const covered = per.reduce((n, s) => n + s.covered, 0)
  const confident = per.reduce((n, s) => n + s.confident, 0)
  const gettingThere = per.reduce((n, s) => n + s.counts.practising, 0)
  return { total, covered, confident, gettingThere, coveragePct: total ? Math.round((covered / total) * 100) : 0, confidentPct: total ? Math.round((confident / total) * 100) : 0 }
}
