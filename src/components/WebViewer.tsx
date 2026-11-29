import { ExternalLink, X } from 'lucide-react'

// Shows an external page inside Aurelia. Some sites forbid being framed; then the panel stays blank
// and the "Open on site" button is the way through. We can't detect that reliably from the page.
export function WebViewer({ url, title, onClose }: { url: string | null; title: string; onClose: () => void }) {
  if (!url) return null
  return (
    <div className="modal-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal web-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <strong>{title}</strong>
          <a className="ghost-button" href={url} target="_blank" rel="noopener noreferrer">Open on site <ExternalLink size={12} /></a>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="web-frame"><iframe src={url} title={title} referrerPolicy="no-referrer" /></div>
        <div className="modal-foot"><span className="muted-copy small">If this stays blank, the site doesn't allow being shown inside other sites. Use “Open on site”. Downloaded PDFs can be opened and written on in the Exam centre.</span></div>
      </div>
    </div>
  )
}
