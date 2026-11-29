import type { SubjectId } from '../subjects'

// Simple inline markup used in lessons, questions and cards:
// **bold**, *italic*, `code`, and line breaks. Maths uses Unicode (x², √, π, θ, ∫).

export interface QuestionBase {
  id: string
  topicId: string
  prompt: string
  solution: string
  difficulty: 1 | 2 | 3
  marks?: number
}
export interface McqQuestion extends QuestionBase { kind: 'mcq'; options: string[]; answer: number }
export interface NumericQuestion extends QuestionBase { kind: 'numeric'; answer: number; tolerance: number; unit?: string }
export interface ShortQuestion extends QuestionBase { kind: 'short'; markScheme: string[] }
export type Question = McqQuestion | NumericQuestion | ShortQuestion

export type LessonBlock =
  | { type: 'text'; text: string }
  | { type: 'formula'; text: string; label?: string }
  | { type: 'example'; title: string; question: string; steps: string[]; answer: string }
  | { type: 'tip'; text: string }
  | { type: 'mistake'; text: string }
  | { type: 'code'; text: string; caption?: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'heading'; text: string }
  | { type: 'try'; q: Question }
  | { type: 'exam'; question: string; marks: number; markScheme: string[]; tip?: string; solution?: string[] }
  | { type: 'spec'; points: string[] }
  | { type: 'keyterms'; terms: [string, string][] }
  | { type: 'stretch'; title: string; blocks: LessonBlock[] }
  | { type: 'recap'; title: string; blocks: LessonBlock[] }
  | { type: 'diagram'; svg: string; caption: string }
  | { type: 'prior'; items: [string, string][] }
  | { type: 'note'; kind: 'watch' | 'notation' | 'problem' | 'link'; text: string }
  | { type: 'exercise'; title: string; items: ExerciseItem[] }

export interface Lesson {
  id: string
  topicId: string
  subject: SubjectId
  title: string
  minutes: number
  /** 'learn' teaches from scratch; 'revise' assumes it's been taught and goes exam-first. */
  mode?: 'learn' | 'revise'
  intro: string
  blocks: LessonBlock[]
  summary: string[]
  checks: Question[]
  quiz?: Question[]  // extra wrap-up questions; the end-of-lesson quiz = checks + quiz
}

export interface Flashcard { id: string; topicId: string; front: string; back: string }

export interface CheatSheet { id: string; subject: SubjectId; sectionId: string; title: string; groups: { heading: string; items: [string, string][] }[] }

export type ExerciseItem = { q: string; parts?: string[]; answer: string | string[]; tag?: 'P' | 'E' }
