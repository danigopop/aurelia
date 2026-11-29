import { useState } from 'react'
import { ExternalLink, FileText } from 'lucide-react'
import { subjectById, type SubjectId } from '../data/subjects'
import { mathsSheet, pmtDocsForTopic, pmtPagesForSection, type PmtDoc } from '../data/content/pmtNotes'
import { PaperViewer, type RemoteDoc } from './PaperViewer'

function DocButton({ doc, site, onOpen }: { doc: PmtDoc; site: string; onOpen: (d: RemoteDoc) => void }) {
  return (
    <button className="pmt-doc" onClick={() => onOpen({ id: doc.id, name: doc.label === doc.kind ? doc.kind : `${doc.label} (${doc.kind})`, url: doc.url, site })}>
      <FileText size={14} />
      <span><strong>{doc.label}</strong>{doc.label !== doc.kind && <small>{doc.kind}</small>}</span>
    </button>
  )
}

/** Every PMT notes PDF for a subject, grouped by Aurelia section. */
export function PmtNotesLibrary({ subject }: { subject: SubjectId }) {
  const [open, setOpen] = useState<RemoteDoc | null>(null)
  const s = subjectById[subject]
  return (
    <>
      <div className="pmt-sections">
        {s.sections.map(sec => {
          if (subject === 'maths') {
            const sheets = sec.topics.map(t => ({ t, m: mathsSheet(t.id) }))
            return (
              <details key={sec.id} className="pmt-section">
                <summary><strong>{sec.title}</strong><small>{sheets.filter(x => x.m?.doc).length} cheat sheets</small></summary>
                <div className="pmt-docs">
                  {sheets.map(({ t, m }) => m?.doc
                    ? <DocButton key={t.id} doc={{ ...m.doc, label: t.title }} site={m.site} onOpen={setOpen} />
                    : <a key={t.id} className="pmt-doc" href={m?.site} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /><span><strong>{t.title}</strong><small>No cheat sheet yet · PMT page</small></span></a>)}
                </div>
              </details>
            )
          }
          const pages = pmtPagesForSection(sec.id)
          if (!pages.length || sec.id === 'nea' || sec.id === 'maths-skills') return null
          const count = pages.reduce((n, p) => n + p.docs.length, 0)
          return (
            <details key={sec.id} className="pmt-section">
              <summary><strong>{sec.title}</strong><small>{count} PDFs</small></summary>
              {pages.map(p => (
                <div key={p.slug} className="pmt-docs">
                  {pages.length > 1 && <div className="pmt-sub">{p.title}</div>}
                  {p.docs.map(d => <DocButton key={d.id} doc={d} site={p.site} onOpen={setOpen} />)}
                  <a className="pmt-doc subtle" href={p.site} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /><span><strong>PMT page</strong><small>Topic questions and more</small></span></a>
                </div>
              ))}
            </details>
          )
        })}
      </div>
      {open && <PaperViewer remote={open} onClose={() => setOpen(null)} />}
    </>
  )
}

/** The PMT notes for one topic, shown on the topic page. */
export function PmtNotesForTopic({ subject, sectionId, topicId }: { subject: SubjectId; sectionId: string; topicId: string }) {
  const [open, setOpen] = useState<RemoteDoc | null>(null)
  const { docs, site } = pmtDocsForTopic(subject, sectionId, topicId)
  return (
    <>
      <div className="pmt-docs">
        {docs.map(d => <DocButton key={d.id} doc={d} site={site} onOpen={setOpen} />)}
        <a className="pmt-doc subtle" href={site} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /><span><strong>PMT page</strong><small>{docs.length ? 'Topic questions and more' : 'Notes and questions on PMT'}</small></span></a>
      </div>
      {open && <PaperViewer remote={open} onClose={() => setOpen(null)} />}
    </>
  )
}
