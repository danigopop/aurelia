import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Brain, Info, Send, Square, Trash2, BookOpen, Compass, ListChecks, PenLine, type LucideIcon } from 'lucide-react'
import { tutors, tutorById, modeInstructions, type TutorId } from '../data/tutors'
import { board } from '../lib/marking'
import { subjectById, topicById, allTopics, type SubjectId } from '../data/subjects'
import { statusLabels, useStore, type AppState, type ChatMessage } from '../state/store'
import { askAi, detectProvider, providerLabel, type AiProvider } from '../lib/ai'
import { neaDeadlines } from '../data/exams'
import { countdownLabel, daysUntil } from '../lib/time'
import { Rich } from '../components/Rich'
import { stageseatKnowledgeVersion } from '../data/stageseatKnowledge'

const actionBlurbs: Record<string, { icon: LucideIcon; blurb: string }> = {
  teach: { icon: BookOpen, blurb: 'Learn a topic step by step' },
  guide: { icon: Compass, blurb: 'Work through a problem' },
  test: { icon: ListChecks, blurb: 'Check your understanding' },
  mark: { icon: PenLine, blurb: 'Get feedback and corrections' }
}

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
  const inputRef = useRef<HTMLTextAreaElement>(null)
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

  const actionModes = tutor.modes.filter(m => actionBlurbs[m.id])
  const moreModes = tutor.modes.filter(m => !actionBlurbs[m.id])
  const choose = (id: string) => { setMode(id); requestAnimationFrame(() => { inputRef.current?.focus(); inputRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }) }) }
  const tutorStyle = { '--tutor': tutor.accent, '--tutor-soft': tutor.accentSoft } as CSSProperties

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> AI TUTORS</div>
        <h1>Your personal tutors<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Choose who you'd like to learn with today.</p>
      </section>

      <nav className="tutor-strip" aria-label="Tutors">
        {tutors.map(t => (
          <button key={t.id} className={`tutor-chip ${t.id === tutor.id ? 'on' : ''}`} style={{ '--tutor': t.accent, '--tutor-soft': t.accentSoft } as CSSProperties} onClick={() => pick(t.id)} aria-pressed={t.id === tutor.id}>
            <img src={t.chibi} alt="" className="tutor-chip-img" />
            <span><strong>{t.name}</strong><small>{t.subject}</small></span>
          </button>
        ))}
      </nav>

      <div className="tutor-stage" style={tutorStyle}>
      <section className="tutor-intro panel">
        <div className="tutor-portrait"><img src={tutor.full} alt={`${tutor.name}, ${tutor.look.toLowerCase()}`} /></div>
        <div className="tutor-intro-copy">
          <div className="tutor-intro-head">
            <div>
              <h2>{tutor.name} <span className="tutor-kicker">· {tutor.kicker}</span></h2>
              <p className="tutor-intro-line">{tutor.intro}</p>
            </div>
            <span className={`tutor-status ${connected ? 'on' : ''}`}><i />{provider === 'checking' ? 'Connecting…' : connected ? 'Available' : 'Needs an AI connection'}</span>
          </div>
          <h3 className="tutor-ask">What would you like to do?</h3>
          <div className="tutor-actions">
            {actionModes.map(m => {
              const A = actionBlurbs[m.id]
              return (
                <button key={m.id} className={`tutor-action ${mode === m.id ? 'on' : ''}`} onClick={() => choose(m.id)} aria-pressed={mode === m.id}>
                  <span className="tutor-action-icon"><A.icon size={17} /></span>
                  <strong>{m.label}</strong><small>{A.blurb}</small>
                </button>
              )
            })}
          </div>
          {moreModes.length > 0 && (
            <div className="mode-row more" role="radiogroup" aria-label="More modes">
              <span className="muted-copy small">More:</span>
              {moreModes.map(m => <button key={m.id} role="radio" aria-checked={mode === m.id} className={`chip ${mode === m.id ? 'on' : ''}`} onClick={() => choose(m.id)}>{m.label}</button>)}
            </div>
          )}
        </div>
      </section>

      {!connected && provider !== 'checking' && (
        <div className="info-banner">
          <strong>{providerLabel[provider]}.</strong>{' '}
          The tutors need an AI connection. Inside Claude this is automatic; on your own hosted copy, add an API key in <Link to="/settings">Settings</Link>. Nothing here is simulated.
        </div>
      )}

      <div className="tutor-layout">
        <section className={`panel chat-panel ${toneClass}`}>
          <div className="panel-heading">
            <div className="chat-head"><img src={tutor.chibi} alt="" className="chat-head-img" /><div><div className="section-kicker"><Brain size={13} /> {mode ? (tutor.modes.find(m => m.id === mode)?.label ?? '').toUpperCase() : ''}</div><h2>Chat with {tutor.name}</h2></div></div>
            {chat.length > 0 && <button className="ghost-button" onClick={() => store.update(s => ({ ...s, chats: { ...s.chats, [tutor.id]: [] } }))}><Trash2 size={13} /> Clear chat</button>}
          </div>
          {provider === 'claude-artifact' && chat.length === 0 && <p className="muted-copy small">Answers come from Claude. The first message may ask you to allow it.</p>}
          {provider === 'api-key' && chat.length === 0 && <p className="muted-copy small">Using the key saved on this device. Usage is billed to that key.</p>}
          {topic && topic.subject.id === tutor.id && <div className="muted-copy small">Focused on <strong>{topic.topic.title}</strong>. <button className="text-button inline" onClick={() => pick(tutor.id)}>Clear</button></div>}
          <div className="chat-log" aria-live="polite">
            {chat.length === 0 && !busy && (
              <div className="chat-empty">
                <img src={tutor.chibi} alt="" className="chat-empty-img" />
                <p className="muted-copy">{tutor.style}</p>{tutor.signature && <p className="tutor-signature">“{tutor.signature}”</p>}<p className="muted-copy">Try one of these:</p>
                <div className="chip-row">{tutor.starters.map(s => <button key={s} className="chip" disabled={!connected} onClick={() => send(s)}>{s}</button>)}</div>
              </div>
            )}
            {chat.map((m, i) => m.role === 'assistant'
              ? <div key={i} className="msg-row"><img src={tutor.chibi} alt={tutor.name} className="msg-avatar" /><div className="bubble assistant"><Rich as="div" text={m.content} /></div></div>
              : <div key={i} className={`bubble ${m.role}`}><Rich as="div" text={m.content} /></div>)}
            {busy && <div className="msg-row"><img src={tutor.chibi} alt={tutor.name} className={`msg-avatar ${streaming ? '' : 'thinking'}`} /><div className="bubble assistant">{streaming ? <Rich as="div" text={streaming} /> : <span className="typing">{tutor.name} is thinking…</span>}</div></div>}
            <div ref={endRef} />
          </div>
          {error && <div className="info-note error"><Info size={14} /> {error}</div>}
          <form className="chat-input" onSubmit={e => { e.preventDefault(); send(input) }}>
            <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} placeholder={connected ? placeholder : 'Connect an AI provider to chat'} disabled={!connected}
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
      </div>
    </>
  )
}
