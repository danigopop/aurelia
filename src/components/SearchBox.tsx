import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { allTopics, subjects } from '../data/subjects'
import { navItems, settingsItem } from '../data/nav'

interface Result { key: string; label: string; detail: string; path: string; tone?: string }

export function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        input.current?.focus()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo<Result[]>(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const pages: Result[] = [...navItems, settingsItem]
      .filter(n => n.label.toLowerCase().includes(term))
      .map(n => ({ key: n.path, label: n.label, detail: 'Page', path: n.path }))
    const subs: Result[] = subjects
      .filter(s => `${s.name} ${s.board} ${s.code}`.toLowerCase().includes(term))
      .map(s => ({ key: s.id, label: s.name, detail: `${s.board} · ${s.code}`, path: `/subjects/${s.id}`, tone: s.tone }))
    const sections: Result[] = subjects.flatMap(s => s.sections
      .filter(sec => sec.title.toLowerCase().includes(term))
      .map(sec => ({ key: sec.id + s.id, label: sec.title, detail: `${s.name} · section`, path: `/subjects/${s.id}?section=${sec.id}`, tone: s.tone })))
    const topics: Result[] = allTopics
      .filter(t => `${t.topic.title} ${t.topic.ref}`.toLowerCase().includes(term))
      .map(t => ({ key: t.topic.id, label: t.topic.title, detail: `${t.subject.name} · ${t.section.title} · ${t.topic.ref}`, path: `/subjects/${t.subject.id}/topic/${t.topic.id}`, tone: t.subject.tone }))
    return [...pages, ...subs, ...sections, ...topics].slice(0, 12)
  }, [q])

  const go = (r: Result) => {
    navigate(r.path)
    setQ('')
    setOpen(false)
    input.current?.blur()
    onNavigate?.()
  }

  return (
    <div className="search-wrap">
      <label className="search-box">
        <Search size={16} />
        <input
          ref={input}
          value={q}
          placeholder="Search topics, pages..."
          aria-label="Search topics and pages"
          onChange={e => { setQ(e.target.value); setOpen(true); setCursor(0) }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          onKeyDown={e => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setCursor(c => Math.min(c + 1, results.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)) }
            if (e.key === 'Enter' && results[cursor]) go(results[cursor])
            if (e.key === 'Escape') { setOpen(false); input.current?.blur() }
          }}
        />
        <kbd>⌘ K</kbd>
      </label>
      {open && q.trim() && (
        <div className="search-results" role="listbox">
          {results.length === 0 && <div className="search-empty">No matching topics or pages</div>}
          {results.map((r, i) => (
            <button key={r.key} role="option" aria-selected={i === cursor} className={i === cursor ? 'hot' : ''} onMouseDown={e => e.preventDefault()} onClick={() => go(r)}>
              <span className={`tiny-dot ${r.tone ? r.tone + '-dot' : 'gold-dot'}`} />
              <span><strong>{r.label}</strong><small>{r.detail}</small></span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
