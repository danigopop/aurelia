import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { markAnswer, type MarkRequest } from '../lib/marking'
import { useStore } from '../state/store'

// "Mark it for me" button: sends the answer, question and mark scheme to the AI examiner.
export function AiMarker({ req, onScore }: { req: Omit<MarkRequest, 'answer'> & { answer: string }; onScore?: (score: number) => void }) {
  const { state } = useStore()
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const go = async () => {
    setBusy(true); setErr(''); setOut('')
    try {
      const r = await markAnswer(req, state.aiKey, t => setOut(t))
      setOut(r.text)
      if (r.score !== null) onScore?.(r.score)
    } catch (e) { setErr(e instanceof Error ? e.message : 'Marking failed') } finally { setBusy(false) }
  }
  return (
    <div className="ai-marker">
      <button className="ghost-button" disabled={busy || !req.answer.trim()} onClick={go}><Sparkles size={13} /> {busy ? 'Marking…' : out ? 'Mark again' : 'Mark it like an examiner (AI)'}</button>
      {err && <div className="muted-copy small">{err}</div>}
      {out && <div className="ai-mark-out"><div className="section-kicker">AI EXAMINER · MARKED AGAINST THE MARK SCHEME AND SPEC</div><pre>{out}</pre><div className="muted-copy small">AI marking can make mistakes. Check it against the mark scheme; your saved mark is the one you tick.</div></div>}
    </div>
  )
}
