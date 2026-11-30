// Tiny SVG builders for lesson diagrams. Colours match Aurelia's palette; text uses currentColor so it works in both themes.
export const col = { gold: '#d8b779', purple: '#b99add', blue: '#7ea8d5', rose: '#e5a4c2', green: '#8fc6a4', faint: 'currentColor' }
type Opt = { color?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number; dash?: string; width?: number; italic?: boolean }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif" font-size="12" fill="currentColor">${body}</svg>`
export const text = (x: number, y: number, s: string, o: Opt = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.anchor ?? 'middle'}" font-size="${o.size ?? 12}" font-weight="${o.weight ?? 400}"${o.color ? ` fill="${o.color}"` : ''}${o.opacity ? ` fill-opacity="${o.opacity}"` : ''}${o.italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`
export const line = (x1: number, y1: number, x2: number, y2: number, o: Opt = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color ?? 'currentColor'}" stroke-width="${o.width ?? 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.opacity ? ` stroke-opacity="${o.opacity}"` : ''}/>`
export const box = (x: number, y: number, w: number, h: number, label: string, o: Opt = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${o.color ?? col.blue}" fill-opacity=".14" stroke="${o.color ?? col.blue}" stroke-width="1.5"/>` +
  (label ? text(x + w / 2, y + h / 2 + 4.5, label, { weight: o.weight ?? 600, size: o.size }) : '')
export function arrow(x1: number, y1: number, x2: number, y2: number, o: Opt = {}) {
  const c = o.color ?? 'currentColor', a = Math.atan2(y2 - y1, x2 - x1), s = 8
  const p = (t: number) => `${x2 - s * Math.cos(a - t)},${y2 - s * Math.sin(a - t)}`
  return line(x1, y1, x2, y2, o) + `<polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`
}
// Relationship line with a crow's foot at (x2, y2) when many2, and at (x1, y1) when many1.
export function rel(x1: number, y1: number, x2: number, y2: number, many2 = true, many1 = false, o: Opt = {}) {
  const foot = (ex: number, ey: number, fx: number, fy: number) => {
    const L = Math.hypot(ex - fx, ey - fy), dx = (ex - fx) / L, dy = (ey - fy) / L, nx = -dy, ny = dx
    const px = ex - dx * 14, py = ey - dy * 14
    return [line(px, py, ex + nx * 8, ey + ny * 8, o), line(px, py, ex, ey, o), line(px, py, ex - nx * 8, ey - ny * 8, o)].join('')
  }
  return line(x1, y1, x2, y2, o) + (many2 ? foot(x2, y2, x1, y1) : '') + (many1 ? foot(x1, y1, x2, y2) : '')
}
// A small table: header row, then rows. pk/fk = column indexes to highlight.
export function grid(x: number, y: number, title: string, cols: string[], rows: string[][], widths: number[], o: { pk?: number[]; fk?: number[]; hl?: number[] } = {}) {
  const rh = 22; let out = text(x, y - 7, title, { anchor: 'start', weight: 700, size: 12 })
  let cx = x
  cols.forEach((c, i) => {
    const w = widths[i], tone = o.pk?.includes(i) ? col.gold : o.fk?.includes(i) ? col.purple : undefined
    out += `<rect x="${cx}" y="${y}" width="${w}" height="${rh}" fill="${tone ?? 'currentColor'}" fill-opacity="${tone ? 0.22 : 0.08}" stroke="currentColor" stroke-opacity=".3"/>`
    out += text(cx + w / 2, y + 15, c, { size: 10.5, weight: 700, color: tone })
    rows.forEach((r, j) => {
      const hl = o.hl?.includes(j)
      out += `<rect x="${cx}" y="${y + rh * (j + 1)}" width="${w}" height="${rh}" fill="${hl ? col.green : 'none'}" fill-opacity="${hl ? 0.16 : 0}" stroke="currentColor" stroke-opacity=".3"/>`
      out += text(cx + w / 2, y + rh * (j + 1) + 15, r[i], { size: 10.5 })
    })
    cx += w
  })
  return out
}
export const legend = (x: number, y: number, items: [string, string][]) =>
  items.map(([c, l], i) => `<rect x="${x}" y="${y + i * 18 - 9}" width="11" height="11" rx="2" fill="${c}" fill-opacity=".45"/>` + text(x + 17, y + i * 18, l, { anchor: 'start', size: 10.5 })).join('')
// Axes with arrowheads and labels. Origin at (x0, y0); positive y goes up the page.
export const axes = (x0: number, y0: number, w: number, hUp: number, xl: string, yl: string, hDown = 0) =>
  arrow(x0, y0, x0 + w, y0, { width: 1.3 }) + arrow(x0, y0 + hDown, x0, y0 - hUp, { width: 1.3 }) +
  text(x0 + w - 2, y0 + 16, xl, { anchor: 'end', size: 11 }) + text(x0 + 6, y0 - hUp + 4, yl, { anchor: 'start', size: 11 })
// Plot fn over [a, b] into a box: x maps [a,b] → [x0, x0+w]; y maps [lo, hi] → [y0, y0 - h].
export function plot(x0: number, y0: number, w: number, h: number, fn: (t: number) => number, a: number, b: number, lo: number, hi: number, o: Opt = {}) {
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) { const t = a + (b - a) * i / 120; pts.push(`${(x0 + w * (t - a) / (b - a)).toFixed(1)},${(y0 - h * (fn(t) - lo) / (hi - lo)).toFixed(1)}`) }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${o.color ?? col.blue}" stroke-width="${o.width ?? 2.2}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`
}
export const circle = (cx: number, cy: number, r: number, o: Opt & { fill?: string } = {}) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill ?? 'none'}" stroke="${o.color ?? 'currentColor'}" stroke-width="${o.width ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.opacity ? ` stroke-opacity="${o.opacity}"` : ''}/>`
export const path = (d: string, o: Opt & { fill?: string } = {}) =>
  `<path d="${d}" fill="${o.fill ?? 'none'}" stroke="${o.color ?? 'currentColor'}" stroke-width="${o.width ?? 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.opacity ? ` fill-opacity="${o.opacity}"` : ''}/>`
// Field into / out of the page.
export const dotGrid = (x: number, y: number, cols: number, rows: number, gap: number, out = true, color = col.blue) => {
  let s = ''
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const cx = x + i * gap, cy = y + j * gap
    s += out ? circle(cx, cy, 2, { fill: color, color, width: 1 }) : line(cx - 3, cy - 3, cx + 3, cy + 3, { color, width: 1.3 }) + line(cx - 3, cy + 3, cx + 3, cy - 3, { color, width: 1.3 })
  }
  return s
}
