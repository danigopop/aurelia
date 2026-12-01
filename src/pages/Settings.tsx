import { SETUP_SQL, connectSb, disconnectSb, readSbConfig, sbToken } from '../lib/supabase'
import { PROXY_CODE, PROXY_NAME } from '../lib/fetchPdf'
import { useState } from 'react'
import { subjects } from '../data/subjects'
import { terms } from '../data/timetable'
import { useStore, type Energy, type Grade } from '../state/store'
import { isoDate, parseLocal, useNow, weekFor } from '../lib/time'
import { saveFile } from '../lib/download'
import { Link } from 'react-router-dom'

const grades: Grade[] = ['A*', 'A', 'B', 'C', 'D', 'E']

// Profile picture: cropped to a centred square and shrunk to 160 px, so it stays tiny and syncs across devices.
function AvatarPicker() {
  const { state, update, notify } = useStore()
  const pick = (file?: File) => {
    if (!file) return
    const url = URL.createObjectURL(file), img = new Image()
    img.onload = () => {
      const n = 160, c = document.createElement('canvas'); c.width = c.height = n
      const side = Math.min(img.width, img.height)
      c.getContext('2d')!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, n, n)
      const data = c.toDataURL('image/jpeg', 0.85)
      URL.revokeObjectURL(url)
      update(s => ({ ...s, avatar: data }))
      notify('Profile picture updated')
    }
    img.onerror = () => { URL.revokeObjectURL(url); notify('That file couldn\'t be read as an image') }
    img.src = url
  }
  const initial = (state.displayName.trim()[0] ?? 'A').toUpperCase()
  return (
    <div className="field"><span>Profile picture</span>
      <div className="avatar-picker">
        <div className="avatar big">{state.avatar ? <img src={state.avatar} alt="Your profile picture" /> : initial}</div>
        <label className="ghost-button">Choose a photo<input type="file" accept="image/*" hidden onChange={e => { pick(e.target.files?.[0]); e.target.value = '' }} /></label>
        {state.avatar && <button className="ghost-button" onClick={() => update(s => ({ ...s, avatar: undefined }))}>Remove</button>}
      </div>
    </div>
  )
}

export function SettingsPage() {
  const store = useStore()
  const { state, set } = store
  const now = useNow()
  const [confirmReset, setConfirmReset] = useState(false)
  const current = weekFor(now)

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> PREFERENCES</div>
        <h1>Settings<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub">Everything here is saved on this device and takes effect straight away.</p>
      </section>

      <div className="settings-grid">
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">PERSONALISATION</div><h2>You</h2></div></div>
          <AvatarPicker />
          <label className="field"><span>Display name</span><input value={state.displayName} onChange={e => set('displayName', e.target.value)} /></label>
          <div className="field"><span>Target grades</span>
            <div className="target-grid">
              {subjects.map(s => (
                <label key={s.id} className="target-select row"><span>{s.name}</span>
                  <select value={state.targets[s.id] ?? ''} onChange={e => store.setTarget(s.id, (e.target.value || undefined) as Grade | undefined)}>
                    <option value="">Not set</option>{grades.map(g => <option key={g}>{g}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">APPEARANCE AND ACCESSIBILITY</div><h2>Display</h2></div></div>
          <div className="field"><span>Theme</span>
            <div className="segmented">
              {(['dark', 'light'] as const).map(t => <button key={t} className={state.theme === t ? 'on' : ''} aria-pressed={state.theme === t} onClick={() => set('theme', t)}>{t === 'dark' ? 'Dark' : 'Light'}</button>)}
            </div>
          </div>
          <div className="field"><span>Text size</span>
            <div className="segmented">
              {[[1, 'Default'], [1.15, 'Larger'], [1.3, 'Largest']].map(([v, l]) => <button key={l} className={state.textScale === v ? 'on' : ''} aria-pressed={state.textScale === v} onClick={() => set('textScale', v as number)}>{l}</button>)}
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">STUDY PREFERENCES</div><h2>Energy</h2></div></div>
          <div className="field"><span>Default energy when you open Aurelia</span>
            <div className="segmented">
              {(['Gentle', 'Focused', 'Intensive'] as Energy[]).map(e => <button key={e} className={state.defaultEnergy === e ? 'on' : ''} aria-pressed={state.defaultEnergy === e} onClick={() => set('defaultEnergy', e)}>{e}</button>)}
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">SCHOOL TIMETABLE</div><h2>Term dates</h2></div>{current && <span className="stage-badge">This week: Week {current}</span>}</div>
          {terms.map(t => (
            <div key={t.name} className="deadline-row">
              <span><strong>{t.name}</strong><small>{parseLocal(t.start).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – {parseLocal(t.end).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</small></span>
              <em>Starts Week {t.startWeek}</em>
            </div>
          ))}
          <div className="deadline-row"><span><strong>Exam leave</strong><small>w/b 17 May – w/b 14 June 2027</small></span><em>No lessons</em></div>
          <div className="muted-copy small">Week A/B alternates within each term and pauses in holidays. To change these dates, just tell Claude in the project chat.</div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">DATA AND SYNC</div><h2>Your saved data</h2></div><span className={`stage-badge sync-${store.syncStatus}`}>{{ off: 'Sync off', connecting: 'Connecting…', synced: 'Synced', error: 'Sync problem' }[store.syncStatus]}</span></div>
          <div className="muted-copy">{store.syncStatus === 'synced' ? ((window as Window & { claude?: unknown }).claude ? 'Your progress syncs across every device where you open Aurelia while signed in to Claude.' : 'Your progress syncs through your Supabase project to every device you connect.') : store.syncStatus === 'off' ? 'Sync is off here, so this device keeps its own copy. Connect sync below to share progress across your laptop, iPad and phone, or use backup and restore.' : store.syncStatus === 'error' ? 'Sync hit a problem. Your changes are safe on this device and will retry.' : 'Connecting to sync…'} Uploaded papers and Pencil ink stay on the device they were added on.</div>
          <div className="settings-actions">
            <button className="ghost-button" onClick={async () => {
              const { aiKey: _omit, ...safe } = state
              const ok = await saveFile(`aurelia-backup-${isoDate(now)}.json`, JSON.stringify(safe, null, 2))
              if (!ok) store.notify('The download was cancelled')
            }}>Download a backup</button>
            <label className="ghost-button">Restore a backup
              <input type="file" accept="application/json" hidden onChange={async e => {
                const file = e.target.files?.[0]; if (!file) return
                try {
                  const data = JSON.parse(await file.text())
                  if (data?.version !== 1) throw new Error('bad')
                  store.update(s => ({ ...s, ...data, aiKey: s.aiKey }))
                  store.notify('Backup restored')
                } catch { store.notify('That file is not an Aurelia backup') }
              }} />
            </label>
            {!confirmReset
              ? <button className="ghost-button danger" onClick={() => setConfirmReset(true)}>Reset everything…</button>
              : <span className="confirm-row">Delete all statuses, notes, practice, flashcards, plans, chats and activity? <button className="ghost-button danger" onClick={() => { store.resetAll(); setConfirmReset(false); store.notify('Aurelia has been reset') }}>Yes, reset</button><button className="ghost-button" onClick={() => setConfirmReset(false)}>Cancel</button></span>}
          </div>
        </section>

        {!(window as Window & { claude?: unknown }).claude && <SupabaseSync />}

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">AI TUTORS</div><h2>AI connection</h2></div></div>
          <div className="muted-copy">Inside Claude, the tutors use your Claude account automatically. A key here is a backup: it's used when Aurelia is opened outside Claude, or if Claude is unavailable. Keys starting sk-ant- use Claude; other sk- keys use OpenAI's small, cheap models. The key is stored only on this device and never synced or included in backups.</div>
          <label className="field"><span>AI key (optional): Anthropic or OpenAI</span><input type="password" autoComplete="off" value={state.aiKey} onChange={e => set('aiKey', e.target.value)} placeholder="sk-ant-… or sk-…" /></label>
          {state.aiKey && <button className="ghost-button" onClick={() => set('aiKey', '')}>Remove key</button>}
        </section>

        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">PLANNER AND VIDEOS</div><h2>Study time</h2></div></div>
          <div className="muted-copy">Evenings {state.availability.weekday} min, Saturdays {state.availability.saturday} min, Sundays {state.availability.sunday} min{state.availability.useFreePeriods ? ', plus free periods' : ''}. <Link to="/planner">Change in the planner</Link>.</div>
          <label className="inline-check"><input type="checkbox" checked={state.showOtherOptions} onChange={e => set('showOtherOptions', e.target.checked)} /> Show Physics videos for options you don't take</label>
          <label className="inline-check">Up-next pop-ups (after a lesson, and during study periods):{' '}
            <select className="small-select" value={state.upNext ?? 'auto'} onChange={e => set('upNext', e.target.value as 'auto' | 'ask' | 'off')} aria-label="Up-next pop-ups">
              <option value="auto">Show what's next, and move on after 5 minutes</option>
              <option value="ask">Show what's next, but wait for me</option>
              <option value="off">Don't show anything</option>
            </select>
          </label>
          <label className="inline-check"><input type="checkbox" checked={state.reduceMotion} onChange={e => set('reduceMotion', e.target.checked)} /> Reduce motion and animations</label>
        </section>
      </div>
    </>
  )
}

function SupabaseSync() {
  const cfg = readSbConfig()
  const [f, setF] = useState({ url: '', key: '', email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [showSql, setShowSql] = useState(false)
  if (cfg) return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">SYNC</div><h2>Connected to Supabase</h2></div></div>
      <div className="muted-copy">Signed in as {cfg.email}. Changes sync within about 20 seconds, and straight away when you switch back to Aurelia. Your AI key, uploaded papers and ink stay on this device.</div>
      <div className="settings-actions"><button className="ghost-button" onClick={() => { disconnectSb(); location.reload() }}>Disconnect this device</button></div>
      <PdfLinkSetup />
    </section>
  )
  const go = async () => {
    setBusy(true); setErr('')
    try { await connectSb(f.url, f.key, f.email, f.password); location.reload() } catch (e) { setErr(e instanceof Error ? e.message : 'Could not connect') } finally { setBusy(false) }
  }
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">SYNC</div><h2>Sync across your devices</h2></div></div>
      <div className="muted-copy">Connect each device to your free Supabase project with the same details. Everything is stored only on this device; the password is used once to sign in and isn't saved.</div>
      <label className="field"><span>Project URL</span><input value={f.url} onChange={e => setF({ ...f, url: e.target.value })} placeholder="https://xxxx.supabase.co" autoCapitalize="off" autoCorrect="off" /></label>
      <label className="field"><span>Publishable (anon) key</span><input value={f.key} onChange={e => setF({ ...f, key: e.target.value })} placeholder="sb_publishable_… or eyJ…" autoCapitalize="off" autoCorrect="off" /></label>
      <label className="field"><span>Email</span><input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} autoCapitalize="off" /></label>
      <label className="field"><span>Password</span><input type="password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} onKeyDown={e => e.key === 'Enter' && go()} /></label>
      {err && <div className="callout mistake"><span>{err}</span></div>}
      <div className="settings-actions">
        <button className="ghost-button" disabled={busy || !f.url || !f.key || !f.email || !f.password} onClick={go}>{busy ? 'Connecting…' : 'Connect sync'}</button>
        <button className="text-button" onClick={() => setShowSql(!showSql)}>{showSql ? 'Hide' : 'Show'} setup SQL</button>
      </div>
      {showSql && <div className="code-block"><pre><code>{SETUP_SQL}</code></pre><button className="ghost-button" onClick={() => navigator.clipboard?.writeText(SETUP_SQL)}>Copy SQL</button></div>}
    </section>
  )
}

// Paste-a-link PDFs: most exam board and PMT sites block other websites from downloading their files, so
// the download goes through a tiny function in Dani's own Supabase project. Added once, from any device.
function PdfLinkSetup() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const test = async () => {
    const c = readSbConfig(); if (!c) return
    setStatus('Checking…')
    try {
      const r = await fetch(`${c.url}/functions/v1/${PROXY_NAME}?url=x`, { headers: { apikey: c.key, Authorization: `Bearer ${await sbToken()}` } })
      setStatus(r.status === 400 ? 'Working. Paste-a-link is ready in the Exam centre.' : r.status === 404 ? 'Not found yet. Check the function is named fetch-pdf and has finished deploying.' : `It answered ${r.status}. Check the code was pasted in full.`)
    } catch { setStatus('Couldn\'t reach it. Check the function is named fetch-pdf and has finished deploying.') }
  }
  return (
    <div className="pdf-link-setup">
      <button className="text-button" onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Set up'} paste-a-link for PDFs</button>
      {open && <>
        <ol className="muted-copy setup-steps">
          <li>In Supabase, click <strong>Edge Functions</strong> in the left menu, then <strong>Deploy a new function</strong> and choose <strong>Via Editor</strong>.</li>
          <li>Name it <code>{PROXY_NAME}</code>, delete the example code, and paste the code below. Leave <strong>Verify JWT</strong> switched on, so only your account can use it.</li>
          <li>Click <strong>Deploy function</strong>, wait for it to finish, then press <em>Test it</em> here.</li>
        </ol>
        <div className="code-block"><pre><code>{PROXY_CODE}</code></pre><button className="ghost-button" onClick={() => navigator.clipboard?.writeText(PROXY_CODE)}>Copy code</button></div>
        <div className="settings-actions"><button className="ghost-button" onClick={test}>Test it</button>{status && <span className="muted-copy small">{status}</span>}</div>
      </>}
    </div>
  )
}
