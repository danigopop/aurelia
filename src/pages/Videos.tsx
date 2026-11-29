import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronRight, Search } from 'lucide-react'
import { videoLibrary, type Video } from '../data/videoLibrary'
import { subjects, subjectById, topicById, type SubjectId } from '../data/subjects'
import { useStore } from '../state/store'
import { kindLabels } from '../lib/videos'
import { VideoCard, VideoPlayer } from '../components/VideoCard'
import { plural } from '../lib/util'

type Filter = 'all' | 'bookmarked' | 'unwatched' | 'watched'

export function VideosPage() {
  const store = useStore()
  const { state } = store
  const [params, setParams] = useSearchParams()
  const subject = (params.get('subject') as SubjectId) || 'maths'
  const topicFilter = params.get('topic') ?? ''
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<'' | Video['kind']>('')
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [playing, setPlaying] = useState<Video | null>(null)
  const s = subjectById[subject]

  const pass = (v: Video) => {
    if (v.subject !== subject) return false
    if (v.otherOption && !state.showOtherOptions) return false
    if (kind && v.kind !== kind) return false
    const rec = state.videos[v.id]
    if (filter === 'bookmarked' && !rec?.bookmarked) return false
    if (filter === 'watched' && !rec?.done) return false
    if (filter === 'unwatched' && rec?.done) return false
    if (q.trim() && !v.title.toLowerCase().includes(q.trim().toLowerCase())) return false
    return true
  }
  const list = useMemo(() => videoLibrary.filter(pass), [subject, kind, filter, q, state.videos, state.showOtherOptions]) // eslint-disable-line react-hooks/exhaustive-deps
  const total = videoLibrary.filter(v => v.subject === subject && (!v.otherOption || state.showOtherOptions)).length
  const watched = videoLibrary.filter(v => v.subject === subject && !v.otherOption && state.videos[v.id]?.done).length

  const setSubject = (id: SubjectId) => { setParams({ subject: id }); setOpen({}) }
  const flat = q.trim() !== '' || filter !== 'all'
  const topicLookup = topicFilter ? topicById[topicFilter] : undefined

  return (
    <>
      <section className="page-head">
        <div className="eyebrow"><span className="eyebrow-line" /> FROM YOUR PLAYLISTS · SORTED BY SPECIFICATION</div>
        <h1>Videos<span className="greeting-dot">.</span></h1>
        <p className="welcome-sub wide">Every video from your playlists, read one by one and filed under the spec topic it teaches. Marking a video as watched is tracked separately and never changes your topic status.</p>
      </section>

      <div className="toolbar">
        <div className="segmented" role="tablist">
          {subjects.map(x => <button key={x.id} role="tab" aria-selected={x.id === subject} className={x.id === subject ? 'on' : ''} onClick={() => setSubject(x.id)}>{x.short}</button>)}
        </div>
        <label className="search-inline"><Search size={14} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${s.short} videos`} aria-label="Search videos" /></label>
        <select className="small-select" value={kind} onChange={e => setKind(e.target.value as Video['kind'] | '')} aria-label="Video type">
          <option value="">All types</option>{Object.entries(kindLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <select className="small-select" value={filter} onChange={e => setFilter(e.target.value as Filter)} aria-label="Show">
          <option value="all">All videos</option><option value="unwatched">Not watched</option><option value="watched">Watched</option><option value="bookmarked">Bookmarked</option>
        </select>
      </div>
      <div className="muted-copy toolbar-note">{plural(total, 'video')} for {s.name} · {watched} watched{subject === 'physics' && <> · <label className="inline-check"><input type="checkbox" checked={state.showOtherOptions} onChange={e => store.set('showOtherOptions', e.target.checked)} /> show other options (Turning points, Engineering, Medical)</label></>}</div>

      {topicLookup && topicLookup.subject.id === subject && (
        <TopicStrip topicId={topicFilter} onPlay={setPlaying} onClear={() => setParams({ subject })} />
      )}

      {flat ? (
        <section className="panel">
          <div className="panel-heading"><div><div className="section-kicker">RESULTS</div><h2>{plural(list.length, 'video')}</h2></div></div>
          {list.length ? <div className="video-grid">{list.slice(0, 120).map(v => <VideoCard key={v.id} v={v} onPlay={setPlaying} />)}</div> : <p className="muted-copy">No videos match. Try clearing the filters.</p>}
          {list.length > 120 && <p className="muted-copy small">Showing the first 120. Narrow your search to see more.</p>}
        </section>
      ) : (
        <div className="section-list">
          {s.sections.map(sec => {
            const secVideos = list.filter(v => v.sections?.includes(sec.id))
            const byTopic = sec.topics.map(t => ({ t, vids: list.filter(v => v.topics.includes(t.id)) }))
            const count = new Set([...secVideos, ...byTopic.flatMap(x => x.vids)].map(v => v.id)).size
            if (!count) return null
            const isOpen = !!open[sec.id]
            return (
              <div key={sec.id} className={`spec-section ${isOpen ? 'open' : ''}`}>
                <button className="spec-section-head" onClick={() => setOpen(o => ({ ...o, [sec.id]: !isOpen }))} aria-expanded={isOpen}>
                  {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  <span className="spec-section-title"><strong>{sec.ref ? `${sec.ref} ` : ''}{sec.title}</strong><small>{plural(count, 'video')}</small></span>
                </button>
                {isOpen && (
                  <div className="video-section-body">
                    {secVideos.length > 0 && <VideoGroup title="Whole-section overviews" vids={secVideos} onPlay={setPlaying} />}
                    {byTopic.filter(x => x.vids.length).map(({ t, vids }) => <VideoGroup key={t.id} title={`${t.ref} ${t.title}`} vids={vids} onPlay={setPlaying} />)}
                  </div>
                )}
              </div>
            )
          })}
          {(() => {
            const rest = list.filter(v => v.wholeCourse || v.otherOption || (!v.topics.length && !v.sections?.length))
            if (!rest.length) return null
            const isOpen = !!open._rest
            return (
              <div className={`spec-section ${isOpen ? 'open' : ''}`}>
                <button className="spec-section-head" onClick={() => setOpen(o => ({ ...o, _rest: !isOpen }))} aria-expanded={isOpen}>
                  {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  <span className="spec-section-title"><strong>Whole course and general</strong><small>{plural(rest.length, 'video')}</small></span>
                </button>
                {isOpen && <div className="video-section-body"><VideoGroup title="" vids={rest} onPlay={setPlaying} /></div>}
              </div>
            )
          })()}
        </div>
      )}

      <VideoPlayer v={playing} onClose={() => setPlaying(null)} />
    </>
  )
}

function VideoGroup({ title, vids, onPlay }: { title: string; vids: Video[]; onPlay: (v: Video) => void }) {
  return (
    <div className="video-group">
      {title && <div className="video-group-title">{title}<span className="faint"> · {vids.length}</span></div>}
      <div className="video-grid">{vids.map(v => <VideoCard key={v.id} v={v} onPlay={onPlay} showPlace={!title} />)}</div>
    </div>
  )
}

function TopicStrip({ topicId, onPlay, onClear }: { topicId: string; onPlay: (v: Video) => void; onClear: () => void }) {
  const { state } = useStore()
  const lookup = topicById[topicId]
  const vids = videoLibrary.filter(v => (v.topics.includes(topicId) || v.sections?.includes(lookup.section.id)) && (!v.otherOption || state.showOtherOptions))
  return (
    <section className="panel" style={{ marginBottom: 15 }}>
      <div className="panel-heading"><div><div className="section-kicker">FOR THIS TOPIC</div><h2>{lookup.topic.title}</h2></div><button className="ghost-button" onClick={onClear}>Show all topics</button></div>
      {vids.length ? <div className="video-grid">{vids.map(v => <VideoCard key={v.id} v={v} onPlay={onPlay} showPlace={false} />)}</div> : <p className="muted-copy">None of your playlists cover this topic directly yet.</p>}
    </section>
  )
}
