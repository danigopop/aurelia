import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, X } from 'lucide-react'

export const NUDGE_MS = 5 * 60 * 1000

/** A corner card that suggests the next page. With auto on, it runs onGo itself after 5 minutes. */
export function Nudge({ kicker, title, detail, chibi, alt, goLabel = 'Go now', stayLabel = 'Stay here', auto, onGo, onStay, extra }: {
  kicker: string; title: string; detail?: ReactNode; chibi: string; alt: string; goLabel?: string; stayLabel?: string
  auto: boolean; onGo: () => void; onStay: () => void; extra?: ReactNode
}) {
  const [deadline] = useState(() => Date.now() + NUDGE_MS)
  const [left, setLeft] = useState(NUDGE_MS)
  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => {
      const ms = deadline - Date.now()
      if (ms <= 0) { window.clearInterval(id); onGo() } else setLeft(ms)
    }, 1000)
    return () => window.clearInterval(id)
  }, [auto, deadline]) // eslint-disable-line react-hooks/exhaustive-deps
  const secs = Math.ceil(left / 1000)
  return (
    <div className="up-next" role="dialog" aria-label={kicker}>
      <img src={chibi} alt={alt} className="up-next-img" />
      <div className="up-next-body">
        <div className="section-kicker">{kicker}</div>
        <strong>{title}</strong>
        <small>{detail}{auto ? <>{detail ? ' · ' : ''}moving on in <span className="up-next-time">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</span></> : null}</small>
        <div className="up-next-actions">
          <button className="primary-button" onClick={onGo}>{goLabel} <ArrowRight size={13} /></button>
          <button className="ghost-button" onClick={onStay}>{stayLabel}</button>
          {extra}
        </div>
      </div>
      <button className="up-next-close" onClick={onStay} aria-label="Close"><X size={14} /></button>
    </div>
  )
}
