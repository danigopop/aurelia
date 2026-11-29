import { useState } from 'react'
import { subjects } from '../data/subjects'
import { terms } from '../data/timetable'
import { useStore, type Energy, type Grade } from '../state/store'
import { isoDate, parseLocal, useNow, weekFor } from '../lib/time'
import { saveFile } from '../lib/download'
import { Link } from 'react-router-dom'

const grades: Grade[] = ['A*', 'A', 'B', 'C', 'D', 'E']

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
          <div className="muted-copy">{store.syncStatus === 'synced' ? 'Your progress syncs across every device where you open Aurelia while signed in to Claude.' : store.syncStatus === 'off' ? 'Sync is off here, so this device keeps its own copy. Open Aurelia from its claude.ai link while signed in to sync across your laptop, iPad and phone, or use backup and restore.' : store.syncStatus === 'error' ? 'Sync hit a problem. Your changes are safe on this device and will retry.' : 'Connecting to sync…'} Uploaded papers and Pencil ink stay on the device they were added on.</div>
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
          <label className="inline-check"><input type="checkbox" checked={state.reduceMotion} onChange={e => set('reduceMotion', e.target.checked)} /> Reduce motion and animations</label>
        </section>
      </div>
    </>
  )
}
