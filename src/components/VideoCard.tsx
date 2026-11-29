import { useState } from 'react'
import { Bookmark, BookmarkCheck, CheckCircle2, Circle, ExternalLink, Play, X } from 'lucide-react'
import type { Video } from '../data/videoLibrary'
import { useStore } from '../state/store'
import { creatorNames, kindLabels, thumbUrl, videoPlace, youtubeUrl } from '../lib/videos'

export const canEmbed = () => !(window as Window & { claude?: unknown }).claude && !import.meta.env.VITE_SINGLEFILE

export function openVideo(v: Video, onPlay: (v: Video) => void) {
  if (canEmbed()) onPlay(v)
  else window.open(youtubeUrl(v), '_blank', 'noopener,noreferrer')
}

export function VideoCard({ v, onPlay, showPlace = true }: { v: Video; onPlay: (v: Video) => void; showPlace?: boolean }) {
  const store = useStore()
  const rec = store.state.videos[v.id] ?? {}
  const [thumbOk, setThumbOk] = useState(true)
  const toggleDone = () => {
    store.update(s => ({ ...s, videos: { ...s.videos, [v.id]: { ...s.videos[v.id], done: rec.done ? undefined : new Date().toISOString() } } }))
    if (!rec.done) store.log({ kind: 'video', subject: v.subject, topicId: v.topics[0], text: `Watched “${v.title}”` })
  }
  const toggleMark = () => store.update(s => ({ ...s, videos: { ...s.videos, [v.id]: { ...s.videos[v.id], bookmarked: !rec.bookmarked } } }))
  return (
    <div className={`video-card ${rec.done ? 'watched' : ''}`}>
      <button className="video-thumb" onClick={() => openVideo(v, onPlay)} aria-label={`Play ${v.title}`}>
        {thumbOk ? <img src={thumbUrl(v.id)} alt="" loading="lazy" onError={() => setThumbOk(false)} /> : <span className={`thumb-fallback tone-${v.subject}`} />}
        <span className="thumb-play"><Play size={16} /></span>
        <span className="thumb-dur">{v.duration}</span>
      </button>
      <div className="video-body">
        <strong className="video-title" title={v.title}>{v.title}</strong>
        <small>{creatorNames[v.creator]} · {kindLabels[v.kind]}</small>
        {showPlace && <small className="faint">{videoPlace(v)}</small>}
        <div className="video-actions">
          <button className={`mini-toggle ${rec.done ? 'on' : ''}`} onClick={toggleDone} aria-pressed={!!rec.done}>{rec.done ? <CheckCircle2 size={13} /> : <Circle size={13} />} {rec.done ? 'Watched' : 'Mark watched'}</button>
          <button className={`mini-toggle icon ${rec.bookmarked ? 'on' : ''}`} onClick={toggleMark} aria-pressed={!!rec.bookmarked} aria-label={rec.bookmarked ? 'Remove bookmark' : 'Bookmark'}>{rec.bookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}</button>
        </div>
      </div>
    </div>
  )
}

export function VideoPlayer({ v, onClose }: { v: Video | null; onClose: () => void }) {
  if (!v) return null
  return (
    <div className="modal-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label={v.title}>
      <div className="modal video-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head"><strong>{v.title}</strong><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
        <div className="video-frame">
          <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`} title={v.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <div className="modal-foot">
          <span className="muted-copy small">If the player stays blank, this view doesn't allow embedded video. Open it on YouTube instead. Watching doesn't change your topic status.</span>
          <a className="primary-button" href={youtubeUrl(v)} target="_blank" rel="noopener noreferrer">Open on YouTube <ExternalLink size={12} /></a>
        </div>
      </div>
    </div>
  )
}
