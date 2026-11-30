import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// Refracting telescope in normal adjustment (geometry computed: fₒ = 280, fₑ = 60 units).
export const refractorRays = (() => {
  const xo = 120, xf = 400, xe = 460, s = 0.1, yi = 110 + s * (xf - xo)
  const outSlope = (110 - yi) / (xe - xf)
  let g = line(20, 110, 590, 110, { dash: '4 4', opacity: 0.4 })
  g += `<ellipse cx="${xo}" cy="110" rx="9" ry="70" fill="${col.blue}" fill-opacity=".18" stroke="${col.blue}" stroke-width="1.6"/>`
  g += `<ellipse cx="${xe}" cy="110" rx="6" ry="45" fill="${col.blue}" fill-opacity=".18" stroke="${col.blue}" stroke-width="1.6"/>`
  for (const y0 of [70, 110, 150]) {
    const ye = yi + (yi - y0) / (xf - xo) * (xe - xf)
    g += line(20, y0 - s * (xo - 20), xo, y0, { color: col.gold, width: 1.4 }) + line(xo, y0, xf, yi, { color: col.gold, width: 1.4 }) + line(xf, yi, xe, ye, { color: col.gold, width: 1.4 }) + line(xe, ye, 580, ye + outSlope * (580 - xe), { color: col.gold, width: 1.4 })
  }
  g += line(xf, 40, xf, 185, { dash: '3 3', color: col.rose }) + text(xf, 200, 'shared focal point', { size: 10.5, color: col.rose })
  g += text(xo, 200, 'objective (fₒ, long)', { size: 10.5 }) + text(xe + 40, 172, 'eyepiece (fₑ)', { size: 10.5 })
  g += line(xo, 22, xf, 22, { width: 1 }) + text((xo + xf) / 2, 16, 'fₒ', { size: 11 }) + line(xf, 22, xe, 22, { width: 1 }) + text((xf + xe) / 2, 16, 'fₑ', { size: 11 })
  g += text(30, 52, 'α', { size: 13, color: col.gold, anchor: 'start' }) + text(560, 60, 'β', { size: 13, color: col.gold })
  g += text(600, 140, 'M = β/α = fₒ/fₑ', { size: 11.5, weight: 700, color: col.gold, anchor: 'end' })
  return svg(600, 210, g)
})()

// Cassegrain reflector.
export const cassegrain = svg(600, 200, [
  path('M 470 30 Q 500 100 470 170', { color: col.blue, width: 4 }), text(500, 190, 'concave parabolic primary', { size: 10.5 }),
  line(470, 92, 470, 108, { color: '#17141d', width: 6 }), text(470, 22, 'hole', { size: 10 }),
  path('M 200 85 Q 192 100 200 115', { color: col.purple, width: 4 }), text(200, 140, 'convex secondary', { size: 10.5 }),
  ...[45, 155].map(y => line(20, y, 478 - Math.abs(y - 100) * 0.1, y, { color: col.gold, width: 1.4 })),
  line(476, 45, 200, 88, { color: col.gold, width: 1.4 }), line(476, 155, 200, 112, { color: col.gold, width: 1.4 }),
  line(200, 88, 560, 104, { color: col.gold, width: 1.4 }), line(200, 112, 560, 96, { color: col.gold, width: 1.4 }),
  box(560, 88, 30, 24, '', { color: col.green }), text(575, 80, 'eyepiece', { size: 10 }),
  text(60, 36, 'light from a distant star', { size: 10.5, anchor: 'start' })
].join(''))

// Atmospheric windows.
export const windows = svg(600, 170, [
  ...[['γ', 0.02, false], ['X-ray', 0.1, false], ['UV', 0.1, false], ['visible', 0.92, true], ['IR', 0.25, false], ['microwave', 0.15, false], ['radio', 0.95, true]].map(([l, tr, ok], i) => {
    const x = 20 + i * 82, hh = 110 * (tr as number)
    return `<rect x="${x}" y="${130 - hh}" width="70" height="${hh}" rx="4" fill="${ok ? col.green : col.rose}" fill-opacity=".35"/>` + text(x + 35, 148, l as string, { size: 11 })
  }).join(''),
  line(15, 130, 590, 130, { opacity: 0.5 }), text(20, 14, 'How much reaches the ground (sketch). Green = atmospheric window', { anchor: 'start', size: 10.5 }),
  text(300, 165, '← shorter wavelength            longer wavelength →', { size: 10.5 })
].join(''))

// Rayleigh criterion.
export const rayleigh = svg(700, 200, [
  axes(30, 170, 500, 150, 'angle', 'intensity'),
  plot(30, 170, 480, 140, x => { const u = x - 0.4; return u === 0 ? 1 : (Math.sin(8 * u) / (8 * u)) ** 2 }, 0, 1.2, 0, 1, { color: col.blue }),
  plot(30, 170, 480, 140, x => { const u = x - 0.4 - Math.PI / 8; return Math.abs(u) < 1e-9 ? 1 : (Math.sin(8 * u) / (8 * u)) ** 2 }, 0, 1.2, 0, 1, { color: col.gold }),
  line(30 + 480 * 0.4 / 1.2, 25, 30 + 480 * 0.4 / 1.2, 170, { dash: '3 3', opacity: 0.5 }), line(30 + 480 * (0.4 + Math.PI / 8) / 1.2, 25, 30 + 480 * (0.4 + Math.PI / 8) / 1.2, 170, { dash: '3 3', opacity: 0.5 }),
  text(540, 50, 'Just resolved: the central', { anchor: 'start', size: 10.5 }), text(540, 66, 'maximum of one image falls', { anchor: 'start', size: 10.5 }), text(540, 82, 'on the first minimum of the', { anchor: 'start', size: 10.5 }), text(540, 98, 'other. θ ≈ λ/D', { anchor: 'start', size: 10.5, weight: 700 })
].join(''))

// Magnitude scale.
export const magScale = svg(600, 120, [
  arrow(30, 60, 580, 60, { width: 1.4 }),
  ...[[-27, 'Sun'], [-12.7, 'full Moon'], [-4.6, 'Venus'], [-1.5, 'Sirius'], [0, 'Vega'], [6, 'naked-eye limit'], [31, 'Hubble limit']].map(([m, l], i) => {
    const x = 40 + ((m as number) + 27) / 58 * 520
    return line(x, 52, x, 68, { width: 2 }) + text(x, 44 - (i % 2) * 14, `${m}`, { size: 10.5, weight: 700 }) + text(x, 84 + (i % 2) * 14, l as string, { size: 10 })
  }).join(''),
  text(30, 112, '← brighter (more negative)', { anchor: 'start', size: 10.5, color: col.gold }), text(580, 112, 'fainter →', { anchor: 'end', size: 10.5 })
].join(''))

// Parallax.
export const parallax = svg(600, 200, [
  `<ellipse cx="90" cy="100" rx="50" ry="70" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="4 4"/>`,
  circle(90, 100, 9, { fill: col.gold, color: col.gold }), text(90, 120, 'Sun', { size: 10 }),
  circle(90, 30, 5, { fill: col.blue, color: col.blue }), circle(90, 170, 5, { fill: col.blue, color: col.blue }), text(70, 26, 'Earth (Jan)', { size: 10, anchor: 'end' }), text(70, 178, 'Earth (Jul)', { size: 10, anchor: 'end' }),
  line(90, 30, 540, 100, { color: col.rose, width: 1.3 }), line(90, 170, 540, 100, { color: col.rose, width: 1.3 }), line(90, 100, 540, 100, { dash: '4 4', opacity: 0.6 }),
  circle(540, 100, 6, { fill: col.rose, color: col.rose }), text(550, 104, 'star', { anchor: 'start', size: 11 }),
  path('M 500 94 A 40 40 0 0 1 500 106', { color: col.gold }), text(486, 92, 'θ', { size: 12, color: col.gold }),
  text(100, 66, '1 AU', { anchor: 'start', size: 10.5 }), text(300, 120, 'd = 1/θ (d in pc, θ in arcseconds)', { size: 11, weight: 700 }),
  text(300, 140, '1 pc: distance at which 1 AU subtends 1 arcsecond', { size: 10.5 })
].join(''))

// Black-body curves.
const planck = (lam: number, T: number) => 1 / (lam ** 5 * (Math.exp(1.4388e-2 / (lam * T)) - 1))
export const blackBody = svg(600, 230, [
  `<rect x="${60 + 500 * (400 - 100) / 2400}" y="20" width="${500 * 300 / 2400}" height="170" fill="url(#vis)" opacity=".25"/>`,
  `<defs><linearGradient id="vis"><stop offset="0" stop-color="#8a5cff"/><stop offset=".35" stop-color="#3fa9ff"/><stop offset=".55" stop-color="#4be36b"/><stop offset=".75" stop-color="#ffd84b"/><stop offset="1" stop-color="#ff4b4b"/></linearGradient></defs>`,
  axes(60, 190, 520, 175, 'wavelength / nm', 'intensity'),
  ...[[7000, col.blue], [5500, col.gold], [4000, col.rose]].map(([T, c]) => plot(60, 190, 500, 165, nm => planck(nm * 1e-9, T as number) / planck(2.9e-3 / 7000, 7000), 100, 2500, 0, 1, { color: c as string })),
  text(170, 40, '7000 K', { size: 11, color: col.blue, anchor: 'start' }), text(230, 100, '5500 K', { size: 11, color: col.gold, anchor: 'start' }), text(330, 150, '4000 K', { size: 11, color: col.rose, anchor: 'start' }),
  text(560, 60, 'Hotter: higher peak at a', { anchor: 'end', size: 10.5 }), text(560, 76, 'shorter wavelength (Wien),', { anchor: 'end', size: 10.5 }), text(560, 92, 'much more power (Stefan)', { anchor: 'end', size: 10.5 }),
  text(60 + 500 * 300 / 2400 + 60, 205, 'visible', { size: 10 })
].join(''))

// Spectral classes.
export const spectralBar = svg(600, 110, [
  ...[['O', '>25 000 K', '#9bb0ff', 'He⁺, He, H'], ['B', '11 000–25 000', '#aabfff', 'He, H'], ['A', '7500–11 000', '#cad7ff', 'H strongest'], ['F', '6000–7500', '#f8f7ff', 'ionised metals'], ['G', '5000–6000', '#fff4ea', 'ionised + neutral metals'], ['K', '3500–5000', '#ffd2a1', 'neutral metals'], ['M', '<3500 K', '#ffb56c', 'neutral atoms, TiO']].map(([c, tr, colr, lines], i) =>
    `<rect x="${10 + i * 83}" y="14" width="78" height="40" rx="6" fill="${colr}" fill-opacity=".85"/>` + text(49 + i * 83, 40, c, { size: 16, weight: 800, color: '#17141d' }) + text(49 + i * 83, 70, tr, { size: 9.5 }) + text(49 + i * 83, 86, lines, { size: 9 })).join(''),
  text(300, 106, 'hottest (blue-white) ← → coolest (red)', { size: 10.5 })
].join(''))

// Hubble graph.
export const hubbleGraph = svg(520, 220, [
  axes(60, 190, 420, 170, 'distance / Mpc', 'v / km s⁻¹'), line(60, 190, 450, 40, { color: col.gold, width: 2.2 }),
  ...[[0.2, 0.16], [0.35, 0.36], [0.5, 0.47], [0.62, 0.66], [0.8, 0.74], [0.9, 0.93]].map(([a, b]) => circle(60 + 390 * a, 190 - 150 * b, 4, { fill: col.blue, color: col.blue })).join(''),
  text(90, 50, 'gradient = H₀', { anchor: 'start', size: 12, color: col.gold, weight: 700 }), text(90, 68, 'age of the Universe ≈ 1/H₀', { anchor: 'start', size: 11 })
].join(''))

// Redshift of absorption lines.
export const redshift = svg(600, 140, [
  `<defs><linearGradient id="spec"><stop offset="0" stop-color="#8a5cff"/><stop offset=".3" stop-color="#3fa9ff"/><stop offset=".5" stop-color="#4be36b"/><stop offset=".72" stop-color="#ffd84b"/><stop offset="1" stop-color="#ff4b4b"/></linearGradient></defs>`,
  `<rect x="60" y="20" width="480" height="34" fill="url(#spec)"/>`, `<rect x="60" y="80" width="480" height="34" fill="url(#spec)"/>`,
  ...[140, 260, 330, 470].map(x => line(x, 20, x, 54, { color: '#111', width: 3 }) + line(x + 26, 80, x + 26, 114, { color: '#111', width: 3 })).join(''),
  text(54, 42, 'lab', { anchor: 'end', size: 11 }), text(54, 102, 'galaxy', { anchor: 'end', size: 11 }),
  arrow(300, 68, 340, 68, { color: col.rose }), text(350, 72, 'every line shifted to longer λ: receding', { anchor: 'start', size: 10.5 }),
  text(300, 134, 'z = Δλ/λ ≈ v/c (for v ≪ c)', { size: 11.5, weight: 700 })
].join(''))

// Transit light curve and radial velocity.
export const exoplanetGraphs = svg(600, 200, [
  axes(30, 170, 260, 150, 'time', 'brightness'),
  path('M 30 50 L 110 50 L 125 80 L 185 80 L 200 50 L 280 50', { color: col.gold, width: 2.2 }), text(155, 100, 'dip = (r/R)²', { size: 10.5 }),
  axes(330, 100, 260, 80, 'time', 'v (radial)', 70), plot(330, 160, 250, 120, t => Math.sin(t), 0, 4 * Math.PI, -1, 1, { color: col.blue }),
  text(150, 196, 'transit method', { size: 10.5, weight: 700 }), text(460, 196, 'radial velocity (Doppler wobble)', { size: 10.5, weight: 700 })
].join(''))
