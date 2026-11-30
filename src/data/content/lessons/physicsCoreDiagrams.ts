import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// Photoelectric effect: photocell and the Ek(max)–f graph.
export const photocell = svg(640, 280, [
  path('M60 60 A60 60 0 0 1 60 180', { color: col.blue, width: 2.5 }), text(60, 205, 'metal cathode', { size: 10.5 }),
  line(210, 90, 210, 150, { width: 3 }), text(218, 124, 'anode', { size: 10.5, anchor: 'start' }),
  ...[0, 1, 2].map(i => arrow(30 + i * 30, 14, 92 + i * 6, 80 + i * 14, { color: col.purple })), text(130, 24, 'photons, energy hf', { size: 10.5, color: col.purple, anchor: 'start' }),
  ...[0, 1].map(i => arrow(104, 108 + i * 22, 200, 108 + i * 22, { color: col.gold, width: 1.3 })), text(152, 168, 'electrons', { size: 10.5, color: col.gold }),
  path('M44 150 L20 150 L20 250 L270 250 L270 120 L210 120', { width: 1.4 }), box(115, 238, 60, 24, 'μA', { color: col.green, size: 11 }),
  axes(350, 200, 270, 180, 'f', 'Eₖ(max)', 70),
  line(350 + 26 * 3, 200, 350 + 26 * 10, 200 - 20 * 7, { color: col.gold, width: 2.4 }),
  line(350, 200 + 20 * 3, 350 + 26 * 3, 200, { dash: '4 3', color: col.gold }),
  text(350 + 78, 216, 'f₀', { size: 11, weight: 700 }), text(344, 200 + 60 + 4, '−φ', { size: 11, anchor: 'end', weight: 700 }),
  text(470, 70, 'gradient = h', { size: 11, weight: 700, color: col.gold, anchor: 'start' })
].join(''))

// RC discharge and charge, plus ln V graph.
export const rcCurves = (() => {
  const x0 = 40, y0 = 190, w = 250, hgt = 150
  let s = axes(x0, y0, w + 15, hgt + 15, 't', 'V')
  s += plot(x0, y0, w, hgt, t => Math.exp(-t), 0, 5, 0, 1, { color: col.blue }) + plot(x0, y0, w, hgt, t => 1 - Math.exp(-t), 0, 5, 0, 1, { color: col.gold })
  s += line(x0 + w / 5, y0, x0 + w / 5, y0 - hgt * 0.37, { dash: '3 3', opacity: 0.6 }) + line(x0, y0 - hgt * 0.37, x0 + w / 5, y0 - hgt * 0.37, { dash: '3 3', opacity: 0.6 })
  s += line(x0, y0 - hgt * 0.63, x0 + w / 5, y0 - hgt * 0.63, { dash: '3 3', opacity: 0.6 })
  s += text(x0 + w / 5, y0 + 14, 'RC', { size: 10.5 }) + text(x0 - 4, y0 - hgt * 0.37 + 4, '0.37V₀', { size: 9.5, anchor: 'end' }) + text(x0 - 4, y0 - hgt * 0.63 + 4, '0.63V₀', { size: 9.5, anchor: 'end' })
  s += text(x0 + 190, y0 - 110, 'charging', { size: 11, color: col.gold, weight: 700 }) + text(x0 + 190, y0 - 18, 'discharging', { size: 11, color: col.blue, weight: 700 })
  const X = 360
  s += axes(X, y0 - 60, 230, 120, 't', 'ln V', 60)
  s += line(X, y0 - 140, X + 210, y0 - 20, { color: col.blue, width: 2.2 })
  s += text(X + 130, y0 - 95, 'gradient = −1/RC', { size: 11, weight: 700, anchor: 'start' }) + text(X - 4, y0 - 140 + 4, 'ln V₀', { size: 10, anchor: 'end' })
  return svg(620, 215, s)
})()

// SHM graphs: x, v, a against t, with phase relationships.
export const shmGraphs = (() => {
  const rows: [string, (t: number) => number, string][] = [['x', t => Math.cos(t), col.blue], ['v', t => -Math.sin(t), col.gold], ['a', t => -Math.cos(t), col.rose]]
  let s = ''
  rows.forEach(([lab, f, c], i) => {
    const y0 = 50 + i * 85
    s += line(40, y0, 560, y0, { opacity: 0.5 }) + text(30, y0 + 4, lab, { size: 12, weight: 700, anchor: 'end', color: c })
    s += plot(40, y0 + 30, 500, 60, f, 0, 4 * Math.PI, -1, 1, { color: c })
  })
  for (let k = 0; k <= 4; k++) { const x = 40 + 500 * k / 4; s += line(x, 15, x, 260, { dash: '2 4', opacity: 0.35 }); s += text(x, 280, k === 0 ? '0' : k === 2 ? 'T' : k === 4 ? '2T' : k === 1 ? 'T/2' : '3T/2', { size: 10.5 }) }
  s += text(570, 135, 'v leads x by T/4', { size: 10.5, anchor: 'start' }) + text(570, 215, 'a is in antiphase', { size: 10.5, anchor: 'start' }) + text(570, 231, 'with x', { size: 10.5, anchor: 'start' })
  return svg(700, 290, s)
})()

// SHM energy against displacement.
export const shmEnergy = (() => {
  const x0 = 320, y0 = 200, w = 220, hgt = 150
  let s = arrow(x0 - w - 20, y0, x0 + w + 20, y0, { width: 1.3 }) + arrow(x0, y0, x0, y0 - hgt - 25, { width: 1.3 })
  s += text(x0 + w + 18, y0 + 16, 'x', { size: 11 }) + text(x0 + 6, y0 - hgt - 20, 'E', { size: 11, anchor: 'start' })
  s += plot(x0 - w, y0, 2 * w, hgt, x => x * x, -1, 1, 0, 1, { color: col.purple }) + plot(x0 - w, y0, 2 * w, hgt, x => 1 - x * x, -1, 1, 0, 1, { color: col.gold })
  s += line(x0 - w, y0 - hgt, x0 + w, y0 - hgt, { color: col.green, width: 2 })
  s += text(x0 - w, y0 + 16, '−A', { size: 11 }) + text(x0 + w, y0 + 16, '+A', { size: 11 })
  s += text(x0 + w - 10, y0 - hgt - 8, 'total', { size: 11, color: col.green, weight: 700 }) + text(x0 - 130, y0 - 60, 'Eₚ', { size: 12, color: col.purple, weight: 700 }) + text(x0 + 40, y0 - 120, 'Eₖ', { size: 12, color: col.gold, weight: 700 })
  return svg(640, 220, s)
})()

// Radioactive decay curve with half-lives marked.
export const decayCurve = (() => {
  const x0 = 50, y0 = 210, w = 480, hgt = 170
  let s = axes(x0, y0, w + 20, hgt + 30, 'time', 'N')
  s += plot(x0, y0, w, hgt, t => 2 ** -t, 0, 4, 0, 1, { color: col.blue })
  ;[1, 2, 3].forEach(k => {
    const x = x0 + w * k / 4, y = y0 - hgt * 2 ** -k
    s += line(x, y0, x, y, { dash: '3 3', opacity: 0.6 }) + line(x0, y, x, y, { dash: '3 3', opacity: 0.6 })
    s += text(x, y0 + 14, `${k}T½`, { size: 10.5 }) + text(x0 - 4, y + 4, ['', 'N₀/2', 'N₀/4', 'N₀/8'][k], { size: 10, anchor: 'end' })
  })
  s += text(x0 - 4, y0 - hgt + 4, 'N₀', { size: 10, anchor: 'end' }) + circle(x0, y0 - hgt, 3, { fill: col.blue, color: col.blue })
  s += text(360, 60, 'Each half-life halves what is left,', { size: 10.5, anchor: 'start' }) + text(360, 76, 'whatever the starting amount.', { size: 10.5, anchor: 'start' })
  return svg(600, 235, s)
})()
