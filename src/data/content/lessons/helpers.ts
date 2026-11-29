import type { ExerciseItem, LessonBlock, McqQuestion, NumericQuestion, Question, ShortQuestion } from '../types'

// Small builders so long lessons stay readable. MCQ answers are always the first option (shuffled at render).
export const h = (text: string): LessonBlock => ({ type: 'heading', text })
export const p = (text: string): LessonBlock => ({ type: 'text', text })
export const f = (text: string, label?: string): LessonBlock => ({ type: 'formula', text, label })
export const tip = (text: string): LessonBlock => ({ type: 'tip', text })
export const mistake = (text: string): LessonBlock => ({ type: 'mistake', text })
export const code = (text: string, caption?: string): LessonBlock => ({ type: 'code', text, caption })
export const table = (head: string[], rows: string[][]): LessonBlock => ({ type: 'table', head, rows })
export const ex = (title: string, question: string, steps: string[], answer: string): LessonBlock => ({ type: 'example', title, question, steps, answer })
export const exam = (question: string, marks: number, markScheme: string[], examTip?: string, solution?: string[]): LessonBlock => ({ type: 'exam', question, marks, markScheme, tip: examTip, solution })
export const spec = (...points: string[]): LessonBlock => ({ type: 'spec', points })
export const keyterms = (terms: [string, string][]): LessonBlock => ({ type: 'keyterms', terms })
export const stretch = (title: string, blocks: LessonBlock[]): LessonBlock => ({ type: 'stretch', title, blocks })
export const recap = (title: string, blocks: LessonBlock[]): LessonBlock => ({ type: 'recap', title, blocks })
export const diagram = (svg: string, caption: string): LessonBlock => ({ type: 'diagram', svg, caption })
export const prior = (...items: [string, string][]): LessonBlock => ({ type: 'prior', items })
export const watch = (text: string): LessonBlock => ({ type: 'note', kind: 'watch', text })
export const notation = (text: string): LessonBlock => ({ type: 'note', kind: 'notation', text })
export const problem = (text: string): LessonBlock => ({ type: 'note', kind: 'problem', text })
export const link = (text: string): LessonBlock => ({ type: 'note', kind: 'link', text })
export const exercise = (title: string, items: ExerciseItem[]): LessonBlock => ({ type: 'exercise', title, items })
// q(question, answer, parts?) - answer may be one string or one per part. tag P = problem-solving, E = exam-style.
export const q = (question: string, answer: string | string[], parts?: string[], tag?: 'P' | 'E'): ExerciseItem => ({ q: question, answer, parts, tag })
export const tryIt = (q: Question): LessonBlock => ({ type: 'try', q })

type D = 1 | 2 | 3
export const mcq = (id: string, topicId: string, difficulty: D, prompt: string, options: string[], solution: string): McqQuestion =>
  ({ id, topicId, kind: 'mcq', difficulty, prompt, options, answer: 0, solution })
export const num = (id: string, topicId: string, difficulty: D, prompt: string, answer: number, tolerance: number, solution: string, unit?: string): NumericQuestion =>
  ({ id, topicId, kind: 'numeric', difficulty, prompt, answer, tolerance, solution, unit })
export const short = (id: string, topicId: string, difficulty: D, prompt: string, markScheme: string[], solution: string, marks?: number): ShortQuestion =>
  ({ id, topicId, kind: 'short', difficulty, prompt, markScheme, solution, marks: marks ?? markScheme.length })
