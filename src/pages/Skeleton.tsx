import { Fragment, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Brain, Check, Copy, Download, RotateCcw } from 'lucide-react'
import { game1File, skeletonCode, skeletonNotes, skeletonQuestions, skeletonTasks } from '../data/skeleton'
import { classDiagram } from '../data/skeletonDiagram'
import { useStore } from '../state/store'

const tabs = [['overview', 'Overview'], ['code', 'Code'], ['file', 'File format'], ['play', 'Play it'], ['questions', 'Questions'], ['tasks', 'Programming tasks']] as const
type Tab = typeof tabs[number][0]

function download(name: string, text: string) {
  try {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    a.download = name; document.body.appendChild(a); a.click(); a.remove()
  } catch { /* viewer may block downloads */ }
}

export function SkeletonPage() {
  const [params, setParams] = useSearchParams()
  const tab = (params.get('tab') as Tab) || 'overview'
  const setTab = (t: Tab) => setParams(t === 'overview' ? {} : { tab: t }, { replace: true })
  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> COMPUTER SCIENCE · PAPER 1 · SUMMER 2027</div>
        <h1>Skeleton program<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">The tile-matching game from your Paper 1 preliminary material: what every part does, a version you can play, likely questions and Section D-style programming tasks with tested solutions. Notes are based on the code; check details against AQA's preliminary material.</p>
      </section>
      <div className="segmented skel-tabs" role="tablist">
        {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>)}
      </div>
      {tab === 'overview' && <Overview go={setTab} />}
      {tab === 'code' && <CodeView />}
      {tab === 'file' && <FileFormat />}
      {tab === 'play' && <Play />}
      {tab === 'questions' && <Questions />}
      {tab === 'tasks' && <Tasks />}
    </>
  )
}

function Overview({ go }: { go: (t: Tab) => void }) {
  return (
    <div className="skel-grid">
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">WHAT THE PROGRAM DOES</div><h2>A memory and matching game</h2></div></div>
        <div className="skel-prose">
          <p>The board is a square grid of <strong>piles</strong> of letter <strong>tiles</strong>. On each turn a player picks two piles by their (x, y) coordinates. If the <em>top</em> tiles of both piles have the same symbol, both are moved to the discard and the player scores the two tiles' points added together. If not, the program tells them both symbols, which they have to remember for later.</p>
          <p>The board display only shows <strong>how many</strong> tiles are in each pile, never the symbols. The game ends when a player reaches the maximum score or every pile is empty.</p>
          <ul>
            <li><strong>Default game</strong> (press Enter at the start): 36 piles on a 6 × 6 grid, every pile A1, B2, A1 with A on top, players "Player 1" and "Player 2", first to 10.</li>
            <li><strong>game1.txt</strong>: 16 piles on a 4 × 4 grid with mixed tiles and bonuses, players Boris and Poppy, first to 15.</li>
          </ul>
          <p>Coordinates start at (1, 1) in the <strong>bottom-left</strong>. The board is stored as a one-dimensional list and <code>__GetIndex</code> converts: index = (x − 1) + (y − 1) × GridSize.</p>
        </div>
        <div className="settings-actions">
          <button className="primary-button" onClick={() => go('play')}>Play it</button>
          <button className="ghost-button" onClick={() => go('tasks')}>Programming tasks</button>
          <Link className="ghost-button" to="/tutors?tutor=cs&mode=skeleton"><Brain size={14} /> Ask the CS tutor</Link>
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">FILES</div><h2>Your copies</h2></div></div>
        <p className="muted-copy">Open these in your Python IDE to practise. Python 3.9, as the exam uses.</p>
        <div className="settings-actions">
          <button className="ghost-button" onClick={() => download('Paper1_ALvl_2027_Version1_Python.py', skeletonCode)}><Download size={14} /> Skeleton .py</button>
          <button className="ghost-button" onClick={() => download('game1.txt', game1File)}><Download size={14} /> game1.txt</button>
          <button className="ghost-button" onClick={() => navigator.clipboard?.writeText(skeletonCode)}><Copy size={14} /> Copy code</button>
        </div>
        <div className="section-kicker skel-gap">OOP IN THE PROGRAM</div>
        <ul className="muted-copy skel-list">
          <li><strong>Encapsulation:</strong> Game's attributes and helper methods are private (<code>__</code>, name-mangled); Tile, Player and Pile use protected (<code>_</code>) attributes with getters.</li>
          <li><strong>Aggregation:</strong> Game has Piles, Players and a discard of Tiles; a Pile has Tiles. All are created outside and passed in.</li>
          <li><strong>No inheritance or polymorphism yet.</strong> A task adding a subclass (e.g. a special tile) is very possible.</li>
          <li><strong>Data structures:</strong> each Pile is a bounded <strong>stack</strong> (top at index 0); the board is a 2D grid stored in a 1D list; the discard is a list.</li>
        </ul>
      </section>
      <section className="panel skel-wide">
        <div className="panel-heading"><div><div className="section-kicker">CLASS DIAGRAM</div><h2>How the classes fit together</h2></div></div>
        <figure className="lesson-diagram"><div dangerouslySetInnerHTML={{ __html: classDiagram }} /></figure>
      </section>
      <section className="panel skel-wide">
        <div className="panel-heading"><div><div className="section-kicker">WORTH NOTICING</div><h2>Weaknesses that tasks often target</h2></div></div>
        <ul className="muted-copy skel-list">
          <li>Menu choices are case-sensitive and invalid choices get no message (line 89).</li>
          <li><code>__ChoosePile</code> has no validation: letters crash it, x = 0 picks the last pile, x too big wraps to another row, y too big crashes (lines 178–183).</li>
          <li><code>Pile._Bonus</code> is loaded but never used (line 232).</li>
          <li><code>TurnsSinceMatch</code> is counted but never used, and there is no way to save a game.</li>
          <li>The winner check only looks at the first two players and prints nothing for a draw (lines 123–126).</li>
          <li>A game can never end if the remaining top tiles all differ.</li>
          <li>If a file fails part-way through loading, the default piles are added on top of the ones already loaded (a 52-pile, 7 × 7 board). Checked by running it.</li>
          <li>The board display assumes one character per count, so 10+ tiles or a grid wider than 9 misaligns.</li>
        </ul>
      </section>
    </div>
  )
}

const KW = /\b(def|class|return|if|elif|else|for|while|in|not|and|or|try|except|with|as|import|True|False|None|self|range|len|int|print|input|open)\b/
function highlight(line: string) {
  const out: JSX.Element[] = []
  const re = /(#.*$)|(f?"(?:[^"\\]|\\.)*")|(\b\d+\b)|(\b[A-Za-z_]\w*\b)/g
  let last = 0, m: RegExpExecArray | null, k = 0
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(<Fragment key={k++}>{line.slice(last, m.index)}</Fragment>)
    const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-n' : KW.test(m[4]) && m[4].match(KW)?.[0] === m[4] ? 'tk-k' : /^[A-Z]/.test(m[4]) && /^(Game|Tile|Player|Pile)$/.test(m[4]) ? 'tk-t' : ''
    out.push(cls ? <span key={k++} className={cls}>{m[0]}</span> : <Fragment key={k++}>{m[0]}</Fragment>)
    last = m.index + m[0].length
  }
  if (last < line.length) out.push(<Fragment key={k++}>{line.slice(last)}</Fragment>)
  return out
}

function CodeView() {
  const lines = useMemo(() => skeletonCode.split('\n'), [])
  const [note, setNote] = useState(skeletonNotes[0])
  const jump = (n: typeof skeletonNotes[number]) => { setNote(n); document.getElementById(`sk-l${n.line}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }) }
  const noteAt = useMemo(() => Object.fromEntries(skeletonNotes.map(n => [n.line, n])), [])
  return (
    <div className="skel-code-layout">
      <section className="panel skel-notes">
        <div className="section-kicker">JUMP TO</div>
        <div className="chip-row">{skeletonNotes.map(n => <button key={n.line} className={`chip ${note.line === n.line ? 'on' : ''}`} onClick={() => jump(n)}>{n.name}</button>)}</div>
        <div className="skel-note"><strong>{note.name}</strong> <span className="muted-copy small">line {note.line}</span><p>{note.note}</p></div>
      </section>
      <section className="panel skel-code-panel">
        <pre className="skel-code">{lines.map((l, i) => {
          const n = noteAt[i + 1]
          return <div key={i} id={`sk-l${i + 1}`} className={`skel-line ${note.line === i + 1 ? 'hl' : ''} ${n ? 'has-note' : ''}`} onClick={n ? () => setNote(n) : undefined}><span className="ln">{i + 1}</span><code>{highlight(l)}{'\n'}</code></div>
        })}</pre>
      </section>
    </div>
  )
}

function FileFormat() {
  const lines = game1File.split('\n')
  const n = Number(lines[0])
  const g = Math.round(Math.sqrt(n))
  const explain = (i: number) => {
    if (i === 0) return `Number of piles (${n}, so a ${g} × ${g} grid)`
    if (i <= n) { const idx = i - 1; const items = lines[i].split(','); return `Pile ${idx} = (${idx % g + 1}, ${Math.floor(idx / g) + 1}): bonus ${items[0]}, ${(items.length - 1) / 2} tiles, top tile ${items[1]}` }
    if (i === n + 1) return 'Number of players'
    const p = Number(lines[n + 1])
    if (i <= n + 1 + p) return 'Player name, score'
    return ['Discard as symbol,points pairs (empty here)', 'Maximum score', 'Whose turn (0 = first player)', 'Turns since the last match'][i - n - 2 - p] ?? ''
  }
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">GAME1.TXT, LINE BY LINE</div><h2>The save-file format</h2></div></div>
      <p className="muted-copy">Each pile line is the bonus, then a symbol and points for each tile. The <strong>first tile written is the top</strong> of the pile, because LoadGame reads the pairs backwards and Add pushes each one on top. Piles are listed in board index order: the first row (y = 1) left to right, then y = 2, and so on.</p>
      <div className="skel-file">
        {lines.filter((_, i) => i < lines.length - (lines[lines.length - 1] === '' ? 1 : 0)).map((l, i) => <div key={i} className="skel-file-row"><span className="ln">{i + 1}</span><code>{l || '(blank)'}</code><span className="muted-copy small">{explain(i)}</span></div>)}
      </div>
    </section>
  )
}

// A faithful port of the game logic so it can be played in the browser.
type PTile = { s: string; p: number }
type PPile = { bonus: number; tiles: PTile[] }
type PGame = { piles: PPile[]; players: { name: string; score: number }[]; discard: PTile[]; whose: number; max: number; tsm: number; over: boolean }
function defaultGame(): PGame {
  return { piles: Array.from({ length: 36 }, () => ({ bonus: 0, tiles: [{ s: 'A', p: 1 }, { s: 'B', p: 2 }, { s: 'A', p: 1 }] })), players: [{ name: 'Player 1', score: 0 }, { name: 'Player 2', score: 0 }], discard: [], whose: 0, max: 10, tsm: 0, over: false }
}
function loadGame1(): PGame {
  const L = game1File.split('\n'); let i = 0
  const n = Number(L[i++]); const piles: PPile[] = []
  for (let k = 0; k < n; k++) { const it = L[i++].split(','); const tiles: PTile[] = []; for (let t = 1; t < it.length; t += 2) tiles.push({ s: it[t], p: Number(it[t + 1]) }); piles.push({ bonus: Number(it[0]), tiles }) }
  const np = Number(L[i++]); const players = []
  for (let k = 0; k < np; k++) { const [name, sc] = L[i++].split(','); players.push({ name, score: Number(sc) }) }
  const d = L[i++].split(','); const discard: PTile[] = []
  for (let k = 0; k < d.length - 1; k += 2) discard.push({ s: d[k], p: Number(d[k + 1]) })
  return { piles, players, discard, max: Number(L[i++]), whose: Number(L[i++]), tsm: Number(L[i++]), over: false }
}

function Play() {
  const [g, setG] = useState<PGame>(loadGame1)
  const [sel, setSel] = useState<number[]>([])
  const [msg, setMsg] = useState<string[]>(['Boris to play. Pick two piles.'])
  const [reveal, setReveal] = useState(false)
  const size = Math.floor(Math.sqrt(g.piles.length))
  const restart = (which: 'game1' | 'default') => { const ng = which === 'game1' ? loadGame1() : defaultGame(); setG(ng); setSel([]); setMsg([`${ng.players[0].name} to play. Pick two piles.`]) }
  const pick = (idx: number) => {
    if (g.over || sel.includes(idx)) return
    if (sel.length === 0) { setSel([idx]); return }
    const [a, b] = [sel[0], idx]
    const ng: PGame = structuredClone(g)
    const out: string[] = []
    const P1 = ng.piles[a], P2 = ng.piles[b], me = ng.players[ng.whose]
    ng.tsm++
    if (P1.tiles.length && P2.tiles.length) {
      if (P1.tiles[0].s === P2.tiles[0].s) {
        ng.tsm = 0
        const t1 = P1.tiles.shift()!, t2 = P2.tiles.shift()!
        ng.discard.push(t1, t2); me.score += t1.p + t2.p
        out.push(`${me.name}, you had two matching ${t1.s} tiles; your score has increased by ${t1.p + t2.p}`)
      } else out.push('You did not find a matching pair.', `The first pile you chose had a ${P1.tiles[0].s}`, `The second pile you chose had a ${P2.tiles[0].s}`)
    } else out.push('You chose an empty pile')
    ng.whose = (ng.whose + 1) % ng.players.length
    ng.over = ng.players.some(p => p.score >= ng.max) || ng.piles.every(p => !p.tiles.length)
    if (ng.over) {
      const [p0, p1] = ng.players
      out.push(p0.score > p1.score ? `${p0.name} has won!` : p1.score > p0.score ? `${p1.name} has won!` : '(Scores are level: the Skeleton Program prints nothing here.)')
    } else out.push(`${ng.players[ng.whose].name} to play.`)
    setG(ng); setSel([]); setMsg(out)
  }
  const xy = (i: number) => `(${i % size + 1}, ${Math.floor(i / size) + 1})`
  return (
    <div className="skel-grid">
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">{g.piles.length === 16 ? 'GAME1.TXT' : 'DEFAULT GAME'} · FIRST TO {g.max}</div><h2>{g.over ? 'Game over' : `${g.players[g.whose].name}'s turn`}</h2></div></div>
        <div className="skel-board" style={{ gridTemplateColumns: `24px repeat(${size}, 1fr)` }}>
          {Array.from({ length: size }, (_, r) => size - r).map(y => (
            <Fragment key={y}>
              <span className="skel-axis">{y}</span>
              {Array.from({ length: size }, (_, c) => c + 1).map(x => {
                const i = x - 1 + (y - 1) * size, p = g.piles[i]
                return <button key={i} className={`skel-pile ${sel.includes(i) ? 'on' : ''} ${p.tiles.length ? '' : 'empty'}`} onClick={() => pick(i)} aria-label={`Pile ${xy(i)}, ${p.tiles.length} tiles`}>
                  <strong>{p.tiles.length}</strong>{reveal && p.tiles.length > 0 && <span>{p.tiles[0].s}{p.bonus ? ` +${p.bonus}` : ''}</span>}
                </button>
              })}
            </Fragment>
          ))}
          <span />{Array.from({ length: size }, (_, c) => <span key={c} className="skel-axis">{c + 1}</span>)}
        </div>
        <div className="skel-log" aria-live="polite">{sel.length === 1 && <div>First pile {xy(sel[0])}. Now pick the second.</div>}{msg.map((m, i) => <div key={i}>{m}</div>)}</div>
        <div className="settings-actions">
          <button className="ghost-button" onClick={() => restart('game1')}><RotateCcw size={13} /> game1.txt</button>
          <button className="ghost-button" onClick={() => restart('default')}><RotateCcw size={13} /> Default game</button>
          <label className="inline-check"><input type="checkbox" checked={reveal} onChange={e => setReveal(e.target.checked)} /> Show top tiles (testing mode)</label>
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><div className="section-kicker">SCORES AND DISCARD</div><h2>{g.players.map(p => `${p.name} ${p.score}`).join(' · ')}</h2></div></div>
        <p className="muted-copy">Discard: {g.discard.length ? g.discard.map(t => t.s).join(', ') : 'Empty'}</p>
        <p className="muted-copy">Turns since a match: {g.tsm}</p>
        <p className="muted-copy small">This follows the Skeleton Program's rules exactly, including its quirks: you can pick an empty pile, bonuses do nothing, and a draw gets no message. Numbers show tiles per pile, as option B does.</p>
      </section>
    </div>
  )
}

function Questions() {
  const [open, setOpen] = useState<Record<number, boolean>>({})
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">SECTION B AND C STYLE</div><h2>{skeletonQuestions.length} questions on the code</h2></div><Link className="ghost-button" to="/tutors?tutor=cs&mode=skeleton"><Brain size={14} /> Quiz me with the tutor</Link></div>
      <p className="muted-copy">Answer in your head or on paper first, then reveal. Mark allocations are a guide.</p>
      <ol className="skel-questions">
        {skeletonQuestions.map((q, i) => (
          <li key={i}><p>{q.q} <span className="muted-copy small">[{q.marks}]</span></p>
            {open[i] ? <div className="callout"><span>{q.a}</span></div> : <button className="text-button" onClick={() => setOpen({ ...open, [i]: true })}>Show answer</button>}
          </li>
        ))}
      </ol>
    </section>
  )
}

function Tasks() {
  const store = useStore()
  const done = store.state.skeleton?.done ?? []
  const toggle = (id: string) => store.update(s => { const d = s.skeleton?.done ?? []; return { ...s, skeleton: { ...s.skeleton, done: d.includes(id) ? d.filter(x => x !== id) : [...d, id] } } })
  const [show, setShow] = useState<Record<string, 'hints' | 'solution' | undefined>>({})
  return (
    <section className="panel">
      <div className="panel-heading"><div><div className="section-kicker">SECTION D STYLE · {done.length}/{skeletonTasks.length} DONE</div><h2>Programming tasks</h2></div></div>
      <p className="muted-copy">Try each one in your IDE on a fresh copy of the code before looking. Every model solution was run against the real Skeleton Program. In the exam you'd also show a screenshot of your test.</p>
      <div className="skel-tasks">
        {skeletonTasks.map((t, i) => (
          <div key={t.id} className={`skel-task ${done.includes(t.id) ? 'done' : ''}`}>
            <div className="skel-task-head">
              <button className={`skel-check ${done.includes(t.id) ? 'on' : ''}`} onClick={() => toggle(t.id)} aria-label={done.includes(t.id) ? 'Mark not done' : 'Mark done'}>{done.includes(t.id) && <Check size={12} />}</button>
              <strong>{i + 1}. {t.title}</strong><span className="q-diff">{['', 'Warm-up', 'Standard', 'Stretch'][t.level]}</span>
            </div>
            <p>{t.brief}</p>
            <div className="settings-actions">
              <button className="text-button" onClick={() => setShow({ ...show, [t.id]: show[t.id] === 'hints' ? undefined : 'hints' })}>Hints</button>
              <button className="text-button" onClick={() => setShow({ ...show, [t.id]: show[t.id] === 'solution' ? undefined : 'solution' })}>Model solution</button>
            </div>
            {show[t.id] === 'hints' && <ul className="muted-copy skel-list">{t.hints.map(h => <li key={h}>{h}</li>)}</ul>}
            {show[t.id] === 'solution' && <div>{t.steps.map((s, j) => <div key={j} className="code-block"><div className="muted-copy small">{s.where}</div><pre><code>{s.code}</code></pre></div>)}<p className="muted-copy small"><strong>Test:</strong> {t.test}</p></div>}
          </div>
        ))}
      </div>
    </section>
  )
}
