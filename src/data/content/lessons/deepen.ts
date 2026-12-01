import type { Lesson, LessonBlock, Question } from '../types'

// Deepening layer: extra blocks merged into existing lessons by id, so thin lessons can be brought up to the
// gold-standard depth without rewriting their files. pre = start of lesson, mid = just before the first exercise,
// quiz = extra wrap-up questions.
export interface LessonExtra { minutes?: number; pre?: LessonBlock[]; mid?: LessonBlock[]; quiz?: Question[] }

export function deepen(lessons: Lesson[], ...sets: Record<string, LessonExtra>[]): Lesson[] {
  const extras: Record<string, LessonExtra> = Object.assign({}, ...sets)
  return lessons.map(l => {
    const x = extras[l.id]
    if (!x) return l
    const blocks = [...l.blocks]
    const at = blocks.findIndex(b => b.type === 'exercise')
    const cut = at === -1 ? blocks.length : at
    return { ...l, minutes: x.minutes ?? l.minutes, blocks: [...(x.pre ?? []), ...blocks.slice(0, cut), ...(x.mid ?? []), ...blocks.slice(cut)], quiz: [...(l.quiz ?? []), ...(x.quiz ?? [])] }
  })
}
