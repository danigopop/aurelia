import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// Diagrams for AQA 7408 section 3.8 Nuclear physics.

const small = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end' = 'middle', c?: string) => text(x, y, s, { size: 10.5, anchor, color: c })
const lab = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'middle') => text(x, y, s, { size: 11, weight: 700, color: c, anchor })
const dot = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".85" stroke="${c}"/>`
const wavy = (x: number, y1: number, y2: number, c: string) => {
  let d = `M${x} ${y1}`; const n = Math.floor((y2 - y1 - 10) / 8)
  for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -5 : 5)} ${y1 + 8 * (i + 0.5)}`
  return path(d + ` L${x} ${y2 - 9}`, { color: c, width: 1.8 }) + arrow(x, y2 - 10, x, y2, { color: c, width: 1.8 })
}

// Rutherford's apparatus.
export const rutherfordSetup = svg(620, 230, [
  `<rect x="20" y="16" width="580" height="200" rx="14" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="6 5"/>`, small(34, 34, 'evacuated chamber (vacuum)', 'start'),
  box(40, 98, 70, 34, 'α source', { color: col.faint, size: 10.5 }), small(75, 150, 'in a lead block', 'middle'),
  line(130, 104, 130, 126, { width: 4 }), small(130, 92, 'collimator slit', 'middle'),
  arrow(112, 115, 296, 115, { color: col.rose, width: 2 }), small(205, 108, 'narrow beam of α particles', 'middle', col.rose),
  line(300, 70, 300, 160, { color: col.gold, width: 3 }), small(300, 178, 'thin gold foil', 'middle', col.gold), small(300, 192, '(a few hundred atoms thick)', 'middle', col.gold),
  path('M316.5 21.4 A95 95 0 0 1 316.5 208.6', { color: col.faint, dash: '3 4' }),
  `<rect x="350" y="46" width="64" height="28" rx="6" transform="rotate(-35 382 60)" fill="${col.green}" fill-opacity=".14" stroke="${col.green}" stroke-width="1.5"/>`, small(382, 64, 'detector', 'middle'),
  arrow(303, 113, 360, 74, { color: col.rose, width: 1.4, dash: '4 3' }), path('M345 115 A45 45 0 0 0 337 89', { color: col.faint }), small(352, 104, 'θ', 'start'),
  small(520, 140, 'the detector moves round', 'middle'), small(520, 154, 'the foil, counting α at', 'middle'), small(520, 168, 'each angle θ', 'middle')
].join(''))

// What the α particles actually do near a nucleus.
export const rutherfordPaths = svg(620, 270, [
  dot(330, 135, 7, col.gold), small(344, 140, 'nucleus (+), hugely enlarged', 'start', col.gold),
  line(20, 30, 600, 30, { color: col.rose, width: 1.6 }), arrow(560, 30, 600, 30, { color: col.rose }),
  path('M20 85 L260 86 Q330 90 600 62', { color: col.rose, width: 1.6 }), arrow(590, 63, 600, 62, { color: col.rose }), small(600, 82, 'small deflection', 'end'),
  path('M20 112 L270 114 Q335 120 470 14', { color: col.rose, width: 1.6 }), arrow(465, 22, 470, 14, { color: col.rose }), small(478, 50, 'large deflection', 'start'),
  path('M20 132 L300 134 Q345 135 300 146 L40 205', { color: col.rose, width: 1.6 }), arrow(48, 203, 40, 205, { color: col.rose }),
  path('M20 160 L270 158 Q335 152 520 250', { color: col.rose, width: 1.6 }), arrow(513, 245, 520, 250, { color: col.rose }),
  line(20, 258, 420, 258, { color: col.rose, width: 1.6 }), arrow(380, 258, 420, 258, { color: col.rose }),
  small(30, 22, 'most pass straight through: the atom is mostly empty space', 'start'),
  small(48, 224, 'about 1 in 8000 bounces back (> 90°):', 'start', col.gold), small(48, 238, 'charge and mass concentrated in a tiny nucleus', 'start', col.gold)
].join(''))

// Penetration of α, β and γ.
export const absorption = svg(620, 220, [
  box(20, 30, 70, 160, 'source', { color: col.faint, size: 11 }),
  arrow(90, 55, 196, 55, { color: col.rose, width: 2 }), lab(140, 47, 'α', col.rose), `<rect x="200" y="35" width="6" height="40" fill="currentColor" fill-opacity=".5"/>`, small(218, 50, 'paper (or a few cm of air)', 'start'), small(218, 64, 'stops α', 'start', col.rose),
  arrow(90, 110, 356, 110, { color: col.blue, width: 2 }), lab(140, 102, 'β⁻', col.blue), `<rect x="360" y="88" width="12" height="44" fill="${col.faint}" fill-opacity=".35" stroke="currentColor" stroke-opacity=".4"/>`, small(382, 106, 'a few mm of aluminium', 'start'), small(382, 120, 'stops β', 'start', col.blue),
  arrow(90, 165, 470, 165, { color: col.purple, width: 2 }), lab(140, 157, 'γ', col.purple), `<rect x="474" y="140" width="36" height="50" fill="${col.faint}" fill-opacity=".6"/>`, small(492, 206, 'several cm of lead', 'middle'),
  line(512, 165, 600, 165, { color: col.purple, width: 1.2, dash: '3 4' }), small(556, 157, 'reduced,', 'middle', col.purple), small(556, 182, 'never zero', 'middle', col.purple)
].join(''))

// Inverse-square law for γ: count rate against distance, and the straight-line test.
export const inverseSquare = (() => {
  let s = axes(50, 210, 240, 180, 'distance x', 'count rate C')
  s += plot(50, 210, 220, 170, x => 1 / (x * x), 1, 5, 0, 1, { color: col.purple })
  s += small(170, 60, 'C = k / x²', 'middle', col.purple) + small(170, 76, 'double x → C falls to ¼', 'middle')
  s += axes(360, 210, 240, 180, 'x (measured)', '1/√C')
  s += line(360, 210 - 20, 580, 50, { color: col.gold, width: 2.2 })
  s += line(330, 210, 360, 190, { color: col.gold, dash: '4 3' }) + circle(330, 210, 3, { fill: col.gold, color: col.gold })
  s += small(330, 228, '−c', 'middle', col.gold) + small(520, 150, 'x-intercept = −c: the unknown', 'middle') + small(520, 164, 'offset of the source in its holder', 'middle')
  ;[[400, 0], [440, 0], [480, 0], [520, 0], [560, 0]].forEach(([x]) => { s += circle(x, 190 - (x - 360) * 140 / 220, 3.5, { fill: col.gold, color: col.gold }) })
  return svg(620, 255, s)
})()

// N–Z plot with the line of stability and the decay directions.
export const nzPlot = (() => {
  const x0 = 60, y0 = 270, w = 470, h = 240, zmax = 100, nmax = 160
  const X = (z: number) => x0 + w * z / zmax, Y = (n: number) => y0 - h * n / nmax
  let s = axes(x0, y0, w + 30, h + 15, 'proton number Z', 'neutron number N')
  s += line(X(0), Y(0), X(100), Y(100), { dash: '5 4', opacity: 0.6 }) + small(X(98), Y(100) + 16, 'N = Z', 'end')
  s += plot(x0, y0, w * 83 / zmax, h * 1, z => z + 0.0063 * z * z, 0, 83, 0, nmax, { color: col.green, width: 9 })
  s += small(X(62), Y(105) - 8, 'stable nuclei', 'end', col.green)
  s += arrow(X(26), Y(46), X(32), Y(40), { color: col.blue, width: 2 }) + small(X(20), Y(52) - 4, 'β⁻: too many neutrons', 'middle', col.blue)
  s += arrow(X(62), Y(56), X(56), Y(62), { color: col.rose, width: 2 }) + small(X(63), Y(48), 'β⁺ or electron capture:', 'start', col.rose) + small(X(63), Y(48) + 14, 'too many protons', 'start', col.rose)
  s += arrow(X(90), Y(142), X(80), Y(132), { color: col.gold, width: 2 }) + small(X(92), Y(150), 'α: too heavy', 'end', col.gold)
  ;[20, 40, 60, 80].forEach(z => { s += small(X(z), y0 + 14, String(z), 'middle') })
  ;[40, 80, 120].forEach(n => { s += small(x0 - 6, Y(n) + 4, String(n), 'end') })
  return svg(620, 295, s)
})()

// Co-60 decay: β⁻ to an excited Ni-60 nucleus, which then emits two γ photons.
export const gammaLevels = svg(620, 240, [
  line(40, 40, 170, 40, { width: 2.5 }), lab(105, 30, '⁶⁰Co'),
  arrow(170, 44, 296, 70, { color: col.blue, width: 1.8 }), small(232, 46, 'β⁻ decay', 'middle', col.blue),
  line(300, 70, 470, 70, { width: 2.5 }), small(480, 74, '2.51 MeV (excited)', 'start'),
  line(300, 140, 470, 140, { width: 2.5 }), small(480, 144, '1.33 MeV (excited)', 'start'),
  line(300, 210, 470, 210, { width: 2.5 }), small(480, 214, '0 (ground state)', 'start'), lab(385, 232, '⁶⁰Ni'),
  wavy(385, 72, 139, col.purple), small(398, 110, 'γ: 1.17 MeV', 'start', col.purple),
  wavy(385, 142, 209, col.purple), small(398, 180, 'γ: 1.33 MeV', 'start', col.purple),
  small(40, 120, 'The daughter nucleus is left', 'start'), small(40, 134, 'with excess energy; it drops', 'start'), small(40, 148, 'to lower levels by emitting', 'start'), small(40, 162, 'γ photons of exact energies.', 'start')
].join(''))

// Electron diffraction pattern and R against A^(1/3).
export const radiusGraphs = (() => {
  let s = axes(50, 200, 250, 170, 'angle θ', 'intensity')
  const f = (t: number) => Math.exp(-0.42 * t) * (0.12 + 0.88 * (Math.sin(t) / t) ** 2)
  s += plot(50, 200, 230, 160, f, 0.05, 8.5, 0, 1, { color: col.blue })
  const xm = 50 + 230 * (Math.PI - 0.05) / 8.45
  s += line(xm, 200, xm, 200 - 160 * f(Math.PI) - 20, { dash: '3 3', color: col.gold }) + small(xm, 214, 'θ(min)', 'middle', col.gold)
  s += small(170, 70, 'first minimum:', 'start') + small(170, 84, 'sin θ ≈ 0.61λ / R', 'start', col.gold)
  s += axes(370, 200, 230, 170, 'A^(1/3)', 'R / fm')
  const X = (a: number) => 370 + a * 32, Y = (r: number) => 200 - r * 19
  s += line(X(0), Y(0), X(6.2), Y(1.2 * 6.2), { color: col.gold, width: 2 })
  ;[[2.29, 2.7, 'C'], [2.52, 3.1, 'O'], [3.42, 4.0, 'Ca'], [5.92, 7.2, 'Pb']].forEach(([a, r, l]) => { s += circle(X(a as number), Y(r as number), 3.5, { fill: col.blue, color: col.blue }) + (l === 'C' ? small(X(a as number) - 7, Y(r as number) + 12, l as string, 'end') : small(X(a as number) + 8, Y(r as number) + (l === 'O' ? -6 : 14), l as string, 'start')) })
  s += small(460, 60, 'straight line through origin:', 'middle') + small(460, 74, 'R = R₀A^(1/3), gradient R₀', 'middle', col.gold)
  return svg(620, 225, s)
})()

// Binding energy per nucleon against nucleon number.
export const bindingCurve = (() => {
  const x0 = 60, y0 = 260, w = 500, h = 220
  const X = (a: number) => x0 + w * a / 250, Y = (b: number) => y0 - h * b / 10
  const be = (A: number) => { const Z = A / (2 + 0.0153 * A ** (2 / 3)); return 1.012 * (15.8 * A - 18.3 * A ** (2 / 3) - 0.714 * Z * Z / A ** (1 / 3) - 23.2 * (A - 2 * Z) ** 2 / A) / A }
  let s = axes(x0, y0, w + 30, h + 15, 'nucleon number A', 'binding energy per nucleon / MeV')
  s += plot(x0 + w * 7 / 250, y0, w * 233 / 250, h * 1, a => be(a), 7, 240, 0, 10, { color: col.blue })
  s += path(`M${X(2)} ${Y(1.11)} L${X(4)} ${Y(7.07)} L${X(6)} ${Y(5.33)} L${X(7)} ${Y(be(7))}`, { color: col.blue, width: 2.2, dash: '3 2' })
  ;[[2, 1.11, '²H'], [4, 7.07, '⁴He'], [56, 8.79, '⁵⁶Fe'], [235, 7.59, '²³⁵U']].forEach(([a, b, l]) => { s += circle(X(a as number), Y(b as number), 3.5, { fill: col.gold, color: col.gold }) + small(X(a as number) + 6, Y(b as number) - 8, l as string, 'start', col.gold) })
  s += arrow(X(20), Y(5.2), X(50), Y(5.2), { color: col.green, width: 2 }) + small(X(35), Y(5.2) + 16, 'fusion', 'middle', col.green)
  s += arrow(X(230), Y(6.2), X(130), Y(6.2), { color: col.rose, width: 2 }) + small(X(180), Y(6.2) + 16, 'fission', 'middle', col.rose)
  s += small(X(140), Y(3.6), 'Moving towards the peak (Fe/Ni) increases', 'middle') + small(X(140), Y(3.6) + 14, 'binding energy per nucleon: energy is released', 'middle')
  ;[50, 100, 150, 200].forEach(a => { s += small(X(a), y0 + 14, String(a), 'middle') })
  ;[2, 4, 6, 8].forEach(b => { s += small(x0 - 6, Y(b) + 4, String(b), 'end') })
  return svg(620, 285, s)
})()

// A chain reaction.
export const chainReaction = (() => {
  const n = (x: number, y: number) => dot(x, y, 4, col.blue)
  const U = (x: number, y: number) => dot(x, y, 14, col.purple) + text(x, y + 4, 'U', { size: 10, weight: 700 })
  const frag = (x: number, y: number) => dot(x, y, 9, col.gold)
  let s = n(24, 125) + arrow(30, 125, 82, 125, { color: col.blue }) + U(98, 125)
  s += frag(150, 70) + frag(150, 180) + line(108, 115, 142, 77, { opacity: 0.5 }) + line(108, 135, 142, 173, { opacity: 0.5 })
  ;[50, 125, 200].forEach(y => {
    s += arrow(112, 125, 214, y, { color: col.blue, width: 1.3 }) + U(230, y) + frag(272, y - 22) + frag(272, y + 22)
    ;[-26, 0, 26].forEach(dy => { s += arrow(244, y, 334, y + dy, { color: col.blue, width: 1.1 }) + n(340, y + dy) })
  })
  s += small(24, 150, 'neutron', 'middle', col.blue) + small(150, 205, 'fission fragments', 'middle', col.gold)
  ;['Each fission releases 2 or 3 neutrons.', 'Some escape or are absorbed', 'without causing fission.', '', 'Critical: on average exactly one', 'causes another fission (steady).', 'Supercritical: more than one', '(the rate grows exponentially).'].forEach((t, i) => { s += small(380, 70 + 16 * i, t, 'start') })
  return svg(620, 240, s)
})()

// Thermal fission reactor.
export const reactorPic = svg(620, 300, [
  `<rect x="30" y="40" width="300" height="230" rx="10" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="10"/>`, small(180, 290, 'thick concrete shielding', 'middle'),
  `<rect x="60" y="70" width="240" height="170" rx="6" fill="${col.blue}" fill-opacity=".14" stroke="${col.blue}"/>`, small(180, 232, 'moderator (water or graphite)', 'middle', col.blue),
  ...[90, 150, 210, 270].map(x => `<rect x="${x - 6}" y="95" width="12" height="120" rx="3" fill="${col.gold}" fill-opacity=".55" stroke="${col.gold}"/>`),
  ...[120, 180, 240].map(x => `<rect x="${x - 5}" y="20" width="10" height="140" rx="2" fill="${col.rose}" fill-opacity=".55" stroke="${col.rose}"/>`),
  small(90, 88, 'fuel', 'middle', col.gold), small(270, 88, 'fuel', 'middle', col.gold), small(180, 14, 'control rods (boron) move up/down', 'middle', col.rose),
  path('M300 110 L420 110', { color: col.rose, width: 3 }), path('M420 200 L300 200', { color: col.blue, width: 3 }), arrow(400, 110, 420, 110, { color: col.rose }), arrow(320, 200, 300, 200, { color: col.blue }),
  small(378, 100, 'hot coolant', 'middle', col.rose), small(380, 220, 'cooled coolant', 'middle', col.blue),
  box(420, 80, 170, 150, '', { color: col.green }), lab(505, 104, 'heat exchanger', col.green), small(505, 124, 'coolant heats water', 'middle'), small(505, 138, 'in a separate circuit', 'middle'), small(505, 152, 'into steam →', 'middle'), small(505, 166, 'turbine → generator', 'middle')
].join(''))
