declare const __BUILD__: string
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CalendarDays, Check, ChevronDown, ChevronRight, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sparkles, Sun, X } from 'lucide-react'
import { navItems, settingsItem } from '../data/nav'
import { subjects, subjectById, topicById, type SubjectId } from '../data/subjects'
import { useStore } from '../state/store'
import { longDate, useNow } from '../lib/time'
import { SearchBox } from './SearchBox'
import { StudyGuide } from './StudyGuide'
import { SubjectIcon } from './SubjectIcon'
import { lessons } from '../data/content/lessons'

export function BrandMark({ size = 37 }: { size?: number }) {
  return (
    <svg className="brand-logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="brand-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd3a2" /><stop offset=".55" stopColor="#d2ad73" /><stop offset="1" stopColor="#b28fcf" /></linearGradient>
        <radialGradient id="brand-bg" cx=".3" cy=".2" r="1"><stop offset="0" stopColor="#2a2233" /><stop offset="1" stopColor="#17141d" /></radialGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#brand-bg)" stroke="rgba(201,168,110,.45)" strokeWidth="1.2" />
      <path d="M18 48 L32 15 L46 48" fill="none" stroke="url(#brand-g)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="32" cy="37" rx="21" ry="6.2" fill="none" stroke="url(#brand-g)" strokeWidth="2.4" transform="rotate(-16 32 37)" />
      <path d="M48.5 12.5 l1.5 3.6 3.6 1.5 -3.6 1.5 -1.5 3.6 -1.5 -3.6 -3.6 -1.5 3.6 -1.5z" fill="#ecd3a2" />
    </svg>
  )
}

const HOME_TITLE = 'Aurelia - Your learning. Your pace.'
function usePageTitle(crumbs: string[]) {
  const { pathname, search } = useLocation()
  useEffect(() => {
    const subj = subjectById[new URLSearchParams(search).get('subject') as SubjectId]
    const m = pathname.match(/^\/lessons\/([^/]+)/)
    const lesson = m ? lessons.find(l => l.id === m[1]) : undefined
    let page = pathname === '/' ? '' : lesson ? lesson.title : crumbs[crumbs.length - 1]
    if (subj && !lesson && !pathname.startsWith('/subjects')) page += ` (${subj.short})`
    document.title = page ? `${page} - Aurelia` : HOME_TITLE
  }, [pathname, search, crumbs.join('/')]) // eslint-disable-line react-hooks/exhaustive-deps
}

function useCrumbs(): string[] {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return ['Dashboard']
  if (parts[0] === 'subjects') {
    const crumbs = ['My subjects']
    const subject = subjectById[parts[1] as SubjectId]
    if (subject) crumbs.push(subject.name)
    if (parts[2] === 'topic' && topicById[parts[3]]) crumbs.push(topicById[parts[3]].topic.title)
    return crumbs
  }
  const item = [...navItems, settingsItem].find(n => n.path === `/${parts[0]}`)
  return [item?.label ?? 'Page']
}

export function Layout() {
  const { state, set, toast } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navHidden, setNavHidden] = useState(() => { try { return localStorage.getItem('aurelia-nav-hidden') === '1' } catch { return false } })
  const toggleNav = () => setNavHidden(h => { try { localStorage.setItem('aurelia-nav-hidden', h ? '0' : '1') } catch { /* private mode */ } return !h })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '\\' && (e.metaKey || e.ctrlKey) && !el.closest('input, textarea, [contenteditable]')) { e.preventDefault(); toggleNav() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const location = useLocation()
  const navigate = useNavigate()
  const now = useNow()
  const crumbs = useCrumbs()
  usePageTitle(crumbs)
  const currentSubject = location.pathname.match(/^\/subjects\/(maths|physics|cs)/)?.[1] as SubjectId | undefined
  const [expanded, setExpanded] = useState<SubjectId | null>(currentSubject ?? null)

  useEffect(() => { if (currentSubject) setExpanded(currentSubject) }, [currentSubject])
  useEffect(() => { setMobileOpen(false); document.querySelector('.main')?.scrollTo?.(0, 0); window.scrollTo(0, 0) }, [location.pathname])

  const initial = (state.displayName.trim()[0] ?? 'A').toUpperCase()

  return (
    <div className={`app ${state.theme}${navHidden ? ' nav-hidden' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="brand">
          <NavLink to="/" className="brand-link" aria-label="Aurelia dashboard">
            <BrandMark />
            <div><div className="brand-name">aurelia</div><div className="brand-tag">YOUR LEARNING. YOUR PACE.</div></div>
          </NavLink>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <SearchBox onNavigate={() => setMobileOpen(false)} />

        <div className="nav-caption">WORKSPACE</div>
        <nav className="main-nav">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <NavLink key={item.path} to={item.path} end={item.path === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Icon size={17} /><span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="nav-caption subjects-caption">YOUR SUBJECTS</div>
        <div className="subject-nav">
          {subjects.map(subject => {
            const isOpen = expanded === subject.id
            const selected = currentSubject === subject.id
            return (
              <div className="subject-nav-group" key={subject.id}>
                <div className={`subject-nav-head ${selected ? 'selected' : ''}`}>
                  <button className="subject-nav-main" onClick={() => { navigate(`/subjects/${subject.id}`); setExpanded(subject.id) }}>
                    <span className={`subject-mini-icon ${subject.tone}`}><SubjectIcon id={subject.id} size={14} /></span>
                    <span>{subject.name}</span>
                  </button>
                  <button className="subject-nav-toggle" aria-expanded={isOpen} aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${subject.name} sections`} onClick={() => setExpanded(isOpen ? null : subject.id)}>
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>
                </div>
                {isOpen && (
                  <div className="topic-subnav">
                    {subject.sections.map(sec => (
                      <button key={sec.id} onClick={() => navigate(`/subjects/${subject.id}?section=${sec.id}`)}>{sec.title}</button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="sidebar-bottom">
          <div className="streak-card">
            <div className="streak-icon"><Sparkles size={16} /></div>
            <div><strong>Your pace, your progress</strong><p>Small steps still count.</p></div>
          </div>
          <NavLink to="/settings" className={({ isActive }) => `nav-link settings-link ${isActive ? 'active' : ''}`}><settingsItem.icon size={17} /><span>Settings</span></NavLink>
          <NavLink to="/settings" className="profile">
            <div className="avatar">{state.avatar ? <img src={state.avatar} alt="" /> : initial}</div>
            <div className="profile-copy"><strong>{state.displayName || 'Your study space'}</strong><span>Year 13 · A-Level</span></div>
            <ChevronRight size={16} />
          </NavLink>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <button className="icon-btn nav-toggle" onClick={toggleNav} aria-label={navHidden ? 'Show sidebar' : 'Hide sidebar'} title={`${navHidden ? 'Show' : 'Hide'} sidebar (Ctrl/⌘ + \\)`}>{navHidden ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}</button>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span>Workspace</span>
              {crumbs.map((c, i) => <span key={c + i} className="crumb"><ChevronRight size={14} />{i === crumbs.length - 1 ? <strong>{c}</strong> : <span>{c}</span>}</span>)}
            </nav>
          </div>
          <div className="topbar-actions">
            <div className="date-label"><CalendarDays size={15} /> {longDate(now)}</div>
            <button className="theme-toggle" onClick={() => set('theme', state.theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">
              {state.theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{state.theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>
            <NavLink to="/settings" className="avatar top-avatar" aria-label="Settings and profile">{state.avatar ? <img src={state.avatar} alt="" /> : initial}</NavLink>
          </div>
        </header>
        <div className="content" id="main-content">
          <Outlet />
          <StudyGuide />
          <footer className="footer"><span>✦</span> Aurelia <i>·</i> Your learning. Your pace. <span className="footer-right">Updated {__BUILD__}</span></footer>
        </div>
      </main>
      {toast && <div className="toast" role="status"><Check size={16} />{toast}</div>}
    </div>
  )
}
