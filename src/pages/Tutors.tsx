import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Brain, Info, Send, Square, Trash2, Drama } from 'lucide-react'
import { tutors, tutorById, modeInstructions, type TutorId } from '../data/tutors'
import { board } from '../lib/marking'
import { subjectById, topicById, allTopics, type SubjectId } from '../data/subjects'
import { statusLabels, useStore, type AppState, type ChatMessage } from '../state/store'
import { askAi, detectProvider, providerLabel, type AiProvider } from '../lib/ai'
import { neaDeadlines } from '../data/exams'
import { countdownLabel, daysUntil } from '../lib/time'
import { Rich } from '../components/Rich'
import { SubjectIcon } from '../components/SubjectIcon'
import { stageseatKnowledgeVersion } from '../data/stageseatKnowledge'

function contextFor(tutor: TutorId, state: AppState, topicId: string | null, mode: string): string {
  const lines = [modeInstructions[mode] ?? '', `Her selected energy today: ${state.energy}. Gentle = short, low-pressure steps; Focused = normal; Intensive = exam-level challenge.`]
  if (tutor === 'stageseat') {
    const tasks = state.nea.tasks.map(t => `- [${t.stage}] ${t.text}: ${t.status ?? (t.done ? 'done' : 'todo')}`).join('\n')
    lines.push(`Today is ${new Date().toDateString()}. Deadlines: ${neaDeadlines.map(d => `${d.label} ${d.iso}${d.approx ? ' (approx.)' : ''}`).join('; ')}.`)
    if (tasks) lines.push(`Her current tracker in Aurelia:\n${tasks}`)
    if (state.nea.notes.trim()) lines.push(`Her recorded decisions and open questions:\n${state.nea.notes.trim()}`)
    return lines.join('\n')
  }
  const s = subjectById[tutor as SubjectId]
  const target = state.targets[s.id]
  lines.push(target ? `Her target grade in ${s.name}: ${target}. Pitch stretch content accordingly.` : 'Her target grade is not set yet.')
  const weak = allTopics.filter(t => t.subject.id === s.id && ['revisit', 'learning'].includes(state.topics[t.topic.id]?.status ?? '')).slice(0, 12)
  if (weak.length) lines.push(`Topics she has marked as learning or needing revisiting: ${weak.map(t => `${t.topic.title} (${statusLabels[state.topics[t.topic.id].status]})`).join(', ')}.`)
  const t = topicId ? topicById[topicId] : undefined
  if (t && t.subject.id === s.id) lines.push(`She opened you from the topic "${t.topic.title}" (spec ${t.topic.ref}, ${t.section.title}). Focus on it unless she asks otherwise.`)
  return lines.join('\n')
}

export function TutorsPage() {
  const store = useStore()
  const { state } = store
  const [params, setParams] = useSearchParams()
  const tutorId = ((params.get('tutor') ?? params.get('subject')) as TutorId) || 'maths'
  const tutor = tutorById[tutorId] ?? tutors[0]
  const topicId = params.get('topic')
  const [mode, setMode] = useState(tutor.modes.find(m => m.id === params.get('mode'))?.id ?? tutor.modes[0].id)
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [provider, setProvider] = useState<AiProvider | 'checking'>('checking')
  const abort = useRef<AbortController | null>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const chat: ChatMessage[] = state.chats[tutor.id] ?? []
  const topic = topicId ? topicById[topicId] : undefined

  useEffect(() => { const want = params.get('mode'); setMode(tutor.modes.find(m => m.id === want)?.id ?? tutor.modes[0].id); setError('') }, [tutor.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { let live = true; detectProvider(state.aiKey).then(p => live && setProvider(p)); return () => { live = false } }, [state.aiKey])
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }) }, [chat.length, streaming])

  const pick = (id: TutorId) => setParams(id === 'stageseat' ? { tutor: id } : { subject: id })

  const send = async (text: string) => {
    const content = text.trim()
    if (!content || busy) return
    setInput(''); setError(''); setBusy(true); setStreaming('')
    const userMsg: ChatMessage = { role: 'user', content, at: new Date().toISOString() }
    const history = [...chat, userMsg]
    store.update(s => ({ ...s, chats: { ...s.chats, [tutor.id]: history } }))
    const ctrl = new AbortController(); abort.current = ctrl
    const marking = tutor.id === 'stageseat' ? '' : `\n\nWhen she asks you to mark an answer, mark it as an examiner for ${board[tutor.id as SubjectId]}\nQuote the specification wording where it matters, give a mark out of the total, and finish with an examiner-report style tip.`
    const system = `${tutor.system}\n\n${contextFor(tutor.id, state, topicId, mode)}${marking}`
    try {
      const reply = await askAi(system, history.slice(-20).map(m => ({ role: m.role, content: m.content })), state.aiKey, t => setStreaming(t), ctrl.signal)
      store.update(s => ({ ...s, chats: { ...s.chats, [tutor.id]: [...history, { role: 'assistant', content: reply, at: new Date().toISOString() }] } }))
    } catch (e) {
      const err = e as { message?: string; code?: string; text?: string }
      if (err?.text) store.update(s => ({ ...s, chats: { ...s.chats, [tutor.id]: [...history, { role: 'assistant', content: err.text + '\n\n(stopped)', at: new Date().toISOString() }] } }))
      if (err?.code === 'not_granted') setError('AI access was declined for this page. You can allow it from the page\'s permissions menu.')
      else if ((e as Error)?.name !== 'AbortError') setError(err?.message ?? 'Something went wrong talking to the tutor.')
    } finally {
      setBusy(false); setStreaming(''); abort.current = null
    }
  }

  const connected = provider === 'claude-artifact' || provider === 'api-key'
  const toneClass = tutor.tone === 'gold' ? 'gold' : tutor.tone
  const placeholder = useMemo(() => tutor.modes.find(m => m.id === mode)?.hint ?? 'Ask anything', [tutor, mode])

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> TEACH · GUIDE · TEST · MARK</div>
        <h1>AI tutors<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Elara for Maths, Nova for Physics, Pearl for Computer Science and Atlas for your StageSeat NEA. All four can teach, guide, test and mark, each in their own way. They know your board, your target grade and the topics you've flagged. Chats are saved on this device.</p>
      </section>

      <div className="tutor-picker">
        {tutors.map(t => (
          <button key={t.id} className={`tutor-tab ${t.tone === 'gold' ? 'gold' : t.tone} ${t.id === tutor.id ? 'on' : ''}`} onClick={() => pick(t.id)} aria-pressed={t.id === tutor.id}>
            <span className="subject-icon">{t.id === 'stageseat' ? <Drama size={16} /> : <SubjectIcon id={t.id as SubjectId} size={16} />}</span>
            <span><strong>{t.name}{t.title ? <em className="tutor-title"> · {t.title}</em> : null}</strong><small>{t.role}</small></span>
          </button>
        ))}
      </div>

      <div className={`info-banner ${connected ? 'ok' : ''}`}>
        <strong>{provider === 'checking' ? 'Checking AI connection…' : providerLabel[provider]}.</strong>{' '}
        {provider === 'none' && <>The tutors need an AI connection. Inside Claude this is automatic; on your own hosted copy, add an Anthropic API key in <Link to="/settings">Settings</Link>. Nothing here is simulated.</>}
        {provider === 'claude-artifact' && <>Answers come from Claude. The first message may ask you to allow it.</>}
        {provider === 'api-key' && <>Using the key saved on this device. Usage is billed to that key.</>}
        {tutor.placeholderName && <> Tutor names and personalities are still to be chosen, so these are placeholders.</>}
      </div>

      <div className="tutor-layout">
        <section className={`panel chat-panel ${toneClass}`}>
          <div className="panel-heading">
            <div><div className="section-kicker"><Brain size={13} /> {tutor.role.toUpperCase()}</div><h2>{tutor.name}</h2></div>
            {chat.length > 0 && <button className="ghost-button" onClick={() => store.update(s => ({ ...s, chats: { ...s.chats, [tutor.id]: [] } }))}><Trash2 size={13} /> Clear chat</button>}
          </div>
          <div className="mode-row" role="radiogroup" aria-label="Mode">
            {tutor.modes.map(m => <button key={m.id} role="radio" aria-checked={mode === m.id} className={`chip ${mode === m.id ? 'on' : ''}`} onClick={() => setMode(m.id)}>{m.label}</button>)}
          </div>
          {topic && topic.subject.id === tutor.id && <div className="muted-copy small">Focused on <strong>{topic.topic.title}</strong>. <button className="text-button inline" onClick={() => pick(tutor.id)}>Clear</button></div>}
          <div className="chat-log" aria-live="polite">
            {chat.length === 0 && !busy && (
              <div className="chat-empty">
                <p className="muted-copy">{tutor.style}</p>{tutor.signature && <p className="tutor-signature">“{tutor.signature}”</p>}<p className="muted-copy">Try one of these:</p>
                <div className="chip-row">{tutor.starters.map(s => <button key={s} className="chip" disabled={!connected} onClick={() => send(s)}>{s}</button>)}</div>
              </div>
            )}
            {chat.map((m, i) => <div key={i} className={`bubble ${m.role}`}><Rich as="div" text={m.content} /></div>)}
            {busy && <div className="bubble assistant">{streaming ? <Rich as="div" text={streaming} /> : <span className="typing">Thinking…</span>}</div>}
            <div ref={endRef} />
          </div>
          {error && <div className="info-note error"><Info size={14} /> {error}</div>}
          <form className="chat-input" onSubmit={e => { e.preventDefault(); send(input) }}>
            <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={connected ? placeholder : 'Connect an AI provider to chat'} disabled={!connected}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }} aria-label="Message" rows={2} />
            {busy
              ? <button type="button" className="primary-button" onClick={() => abort.current?.abort()}><Square size={13} /> Stop</button>
              : <button type="submit" className="primary-button" disabled={!connected || !input.trim()}><Send size={13} /> Send</button>}
          </form>
        </section>

        <aside className="topic-side">
          {tutor.id === 'stageseat' ? (
            <section className="panel">
              <div className="panel-heading"><div><div className="section-kicker">BACKGROUND KNOWLEDGE</div><h2>StageSeat</h2></div></div>
              <p className="muted-copy">Knowledge base v{stageseatKnowledgeVersion}. The tutor also sees your tracker, decisions and the deadlines below. Share your latest code in the chat when you want code-specific help.</p>
              <div className="deadline-list">{neaDeadlines.map(d => <div key={d.id} className="deadline-row"><span>{d.label}{d.approx ? ' (approx.)' : ''}</span><strong>{countdownLabel(daysUntil(d.iso, new Date()))}</strong></div>)}</div>
              <Link className="primary-button inline" to="/nea">Open NEA workspace</Link>
            </section>
          ) : (
            <section className="panel">
              <div className="panel-heading"><div><div className="section-kicker">WHAT THE TUTOR KNOWS</div><h2>Your context</h2></div></div>
              <ul className="summary-list compact">
                <li>Board: {tutor.role}</li>
                <li>Target grade: {state.targets[tutor.id as SubjectId] ?? 'not set'} {!state.targets[tutor.id as SubjectId] && <Link to="/settings">(set it)</Link>}</li>
                <li>Energy today: {state.energy}</li>
                <li>Topics you've flagged as learning or needing revisiting</li>
              </ul>
              <p className="muted-copy small">Chatting doesn't change any topic status.</p>
            </section>
          )}
        </aside>
      </div>
    </>
  )
}
