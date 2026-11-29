import { Fragment, type ReactNode } from 'react'

// Renders Aurelia's light inline markup: **bold**, *italic*, `code`, and line breaks.
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('**')) out.push(<strong key={`${key}-${i++}`}>{t.slice(2, -2)}</strong>)
    else if (t.startsWith('`')) out.push(<code key={`${key}-${i++}`}>{t.slice(1, -1)}</code>)
    else out.push(<em key={`${key}-${i++}`}>{t.slice(1, -1)}</em>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Rich({ text, as = 'span' }: { text: string; as?: 'span' | 'p' | 'div' }) {
  const lines = text.split('\n')
  const content = lines.map((l, i) => <Fragment key={i}>{inline(l, String(i))}{i < lines.length - 1 && <br />}</Fragment>)
  if (as === 'p') return <p className="rich">{content}</p>
  if (as === 'div') return <div className="rich">{content}</div>
  return <span className="rich">{content}</span>
}
