// Generates src/data/videoLibrary.ts from the raw playlist dumps in scripts/.
// Run: node scripts/gen-videos.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
mkdirSync('node_modules/.cache', { recursive: true })
buildSync({ entryPoints: ['src/data/subjects.ts'], bundle: true, format: 'cjs', platform: 'node', outfile: 'node_modules/.cache/subjects.cjs', logLevel: 'error' })
const { subjects } = require('../node_modules/.cache/subjects.cjs')
const topicIds = new Set(subjects.flatMap(s => s.sections.flatMap(sec => sec.topics.map(t => t.id))))
const sectionIds = new Set(subjects.flatMap(s => s.sections.map(sec => `${s.id}:${sec.id}`)))

const playlists = []
const videos = new Map()
const problems = []

const kindOf = title => {
  if (/\bEQ\b/.test(title)) return 'exam-question'
  if (/practice|questions/i.test(title)) return 'practice'
  if (/required practical/i.test(title)) return 'practical'
  if (/\ball of\b|in \d+ (mins|minutes|hours?)|ultimate guide/i.test(title)) return 'overview'
  return 'lesson'
}

const add = (v, playlistId, subject, creator) => {
  const prev = videos.get(v.id)
  if (prev) { if (!prev.playlists.includes(playlistId)) prev.playlists.push(playlistId); return prev }
  const rec = { id: v.id, title: v.title, duration: v.duration, subject, creator, playlists: [playlistId], topics: [], sections: [], kind: kindOf(v.title) }
  videos.set(v.id, rec)
  return rec
}
const pushTopic = (rec, id) => { if (!topicIds.has(id)) problems.push(`unknown topic ${id} (${rec.id})`); else if (!rec.topics.includes(id)) rec.topics.push(id) }

function parse(file) {
  const groups = []
  let cur
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue
    if (line.startsWith('#')) { const [id, title, topic] = line.slice(1).split('|'); cur = { id, title, topic, items: [] }; groups.push(cur); continue }
    const [id, title, duration, keys = ''] = line.split('|')
    cur.items.push({ id, title, duration, keys })
  }
  return groups
}

// ---- Maths (Zeeshan Zamurred). A numbered "N.M" title belongs to chapter N of the same book;
// cross-listed copies in other chapter playlists are not double-mapped. EQ/unnumbered videos map to every playlist they're in.
const maths = parse('scripts/raw-maths.txt')
const bookOf = t => t.replace(/ - Chapter.*/, '')
const chapOf = t => Number(t.match(/Chapter (\d+)/)?.[1])
const occurrences = new Map()
let order = 0
for (const g of maths) {
  playlists.push({ id: g.id, title: g.title, subject: 'maths', creator: 'zz', group: /Statistics/.test(g.title) ? 'Statistics' : /Mechanics/.test(g.title) ? 'Mechanics' : 'Pure', order: order++, topics: [g.topic], count: g.items.length })
  for (const v of g.items) {
    add(v, g.id, 'maths', 'zz')
    if (!occurrences.has(v.id)) occurrences.set(v.id, [])
    occurrences.get(v.id).push(g)
  }
}
for (const [id, gs] of occurrences) {
  const rec = videos.get(id)
  const n = Number(rec.title.match(/^(\d+)\.\d+/)?.[1])
  let targets = gs
  if (n) {
    const own = gs.filter(g => chapOf(g.title) === n)
    if (own.length) targets = own
    else {
      const sibling = maths.find(g => bookOf(g.title) === bookOf(gs[0].title) && chapOf(g.title) === n)
      targets = sibling ? [sibling] : [gs[0]]
    }
  }
  for (const g of targets) pushTopic(rec, g.topic)
}

// ---- Physics + CS: explicit per-video keys. "@sec" = whole section, "@*" = whole course, "!Name" = other option, "a-1..4" = range.
function applyKeys(rec, subject, keys) {
  for (const k of keys.split(',').map(s => s.trim()).filter(Boolean)) {
    if (k === '@*') { rec.wholeCourse = true; continue }
    if (k.startsWith('!')) { rec.otherOption = k.slice(1); continue }
    if (k.startsWith('@')) { const s = k.slice(1); if (!sectionIds.has(`${subject}:${s}`)) problems.push(`unknown section ${s}`); rec.sections.push(s); continue }
    const m = k.match(/^(.*)-(\d+)\.\.(\d+)$/)
    if (m) { for (let i = +m[2]; i <= +m[3]; i++) pushTopic(rec, `${subject}-${m[1]}-${i}`) } else pushTopic(rec, `${subject}-${k}`)
  }
}
for (const [file, subject, creatorOf] of [
  ['scripts/raw-physics.txt', 'physics', id => (id === 'PLSygKZqfTjPBdvJQtsf1h3MMLNbzPMYiG' ? 'zphysics' : 'scienceshorts')],
  ['scripts/raw-cs.txt', 'cs', () => 'craigndave']
]) {
  for (const g of parse(file)) {
    const creator = creatorOf(g.id)
    playlists.push({ id: g.id, title: g.title, subject, creator, group: subject === 'cs' ? 'Computer Science' : g.title.includes('Astro') ? 'Astrophysics' : 'Physics', order: order++, topics: [], count: g.items.length })
    for (const v of g.items) { const rec = add(v, g.id, subject, creator); applyKeys(rec, subject, v.keys) }
  }
}

const list = [...videos.values()].map(v => {
  const o = { ...v }
  if (!o.sections.length) delete o.sections
  return o
})
const unmapped = list.filter(v => !v.topics.length && !v.sections && !v.wholeCourse && !v.otherOption)
console.log(`${playlists.length} playlists, ${list.length} videos, ${unmapped.length} unmapped`, unmapped.map(v => v.title))
if (problems.length) { console.error(problems); process.exit(1) }

const header = `// GENERATED by scripts/gen-videos.mjs from the playlist dumps in scripts/. Do not edit by hand.
// Videos were read from Danielle's playlists on 29 Nov 2026 and mapped to spec topics one by one by title.
import type { SubjectId } from './subjects'

export type VideoKind = 'lesson' | 'exam-question' | 'practice' | 'practical' | 'overview'
export interface Video {
  id: string
  title: string
  duration: string
  subject: SubjectId
  creator: string
  playlists: string[]
  topics: string[]
  sections?: string[]
  wholeCourse?: boolean
  otherOption?: string
  kind: VideoKind
}
export interface PlaylistInfo {
  id: string
  title: string
  subject: SubjectId
  creator: string
  group: string
  order: number
  topics: string[]
  count: number
}
`
writeFileSync('src/data/videoLibrary.ts', header +
  `\nexport const playlistInfo: PlaylistInfo[] = ${JSON.stringify(playlists)}\n` +
  `\nexport const videoLibrary: Video[] = ${JSON.stringify(list)}\n`)
