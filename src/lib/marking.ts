// AI marking for written answers. The marker follows the given mark scheme, the specification's wording,
// and the habits examiner reports repeatedly comment on for each board. It never awards marks the scheme doesn't allow.
import { askAi } from './ai'
import type { SubjectId } from '../data/subjects'

export const board: Record<SubjectId, string> = {
  maths: `Pearson Edexcel A level Mathematics (9MA0). Mark like an Edexcel examiner:
- Use M (method), A (accuracy, dependent on the preceding M) and B (independent) marks. Label each mark you award, e.g. "M1 A0".
- "Show that" / "prove" answers need every step and a conclusion; a correct final line reached without convincing working earns no accuracy marks.
- Where the question says "use algebra", "show your working" or "hence", answers without that method get no credit, even if correct.
- Exact answers are required when asked (surds, π, ln). Accept answers which round to the required accuracy (awrt) otherwise.
- Allow follow-through (ft) only where the scheme allows it. Penalise sign errors, dropped brackets and missing "+ c" as examiner reports do.`,
  physics: `AQA A level Physics (7408). Mark like an AQA examiner:
- Calculations: correct final answers with a unit earn full marks; a missing or wrong unit loses the unit mark where the scheme has one. Penalise significant figures that are unreasonable for the data (usually 2–3 s.f.).
- "Show that" calculations must give the answer to at least one more significant figure than stated, with working.
- Allow error carried forward (ECF) from an earlier part.
- Definitions must be precise and use the specification's wording (e.g. "per unit", "at right angles to"); vague words like "it" for an unnamed quantity don't score.
- Explanations need a linked chain of reasoning; a correct statement followed by a contradictory one scores nothing for that point (list principle).
- 6-mark extended responses are level-marked on physics content and on how coherently it is structured.`,
  cs: `AQA A level Computer Science (7517). Mark like an AQA examiner:
- One mark per distinct, relevant point that matches the scheme; repeating the question or giving the same point twice in different words earns nothing extra.
- Use precise technical vocabulary from the specification; everyday descriptions don't score where a technical term is expected.
- "Explain" and "describe" need the point developed, not just named. Contradictions cancel the mark (list principle).
- For code, SQL and pseudo-code, ignore trivial syntax slips (case, a missing semicolon) but the logic, keywords and conditions must be right. Each clause or logical step usually carries its own mark.
- Extended responses are level-marked on technical accuracy and structure.`
}

export interface MarkRequest { subject: SubjectId; specRef?: string; topic?: string; question: string; marks: number; markScheme: string[]; answer: string }

export function markingPrompt(r: MarkRequest) {
  return `You are an experienced examiner for ${board[r.subject]}

General rules:
- Mark ONLY against the mark scheme below, using the specification${r.specRef ? ` (spec ref ${r.specRef}${r.topic ? `, ${r.topic}` : ''})` : ''} to judge whether wording is acceptable. Never award more than ${r.marks} mark(s).
- Accept equivalent correct answers and alternative valid methods, as real schemes do.
- Be fair but strict, the way examiner reports describe: credit what is written, not what the student probably meant.
- Don't invent marking points that are not in the scheme.

Reply in this exact format, in plain text (no tables), briefly:
MARK: x/${r.marks}
Then one line per marking point: ✓ or ✗, the point, and a few words on why.
Then "To get full marks:" followed by one or two specific improvements, phrased like an examiner report tip.`
}

export async function markAnswer(r: MarkRequest, apiKey: string, onText?: (t: string) => void, signal?: AbortSignal) {
  const user = `QUESTION (${r.marks} mark${r.marks === 1 ? '' : 's'}):\n${r.question}\n\nMARK SCHEME:\n${r.markScheme.map((m, i) => `${i + 1}. ${m}`).join('\n')}\n\nSTUDENT ANSWER:\n${r.answer.trim() || '(blank)'}`
  const text = await askAi(markingPrompt(r), [{ role: 'user', content: user }], apiKey, onText, signal)
  const m = text.match(/MARK:\s*(\d+)\s*\/\s*(\d+)/i)
  return { text, score: m ? Math.min(Number(m[1]), r.marks) : null }
}
