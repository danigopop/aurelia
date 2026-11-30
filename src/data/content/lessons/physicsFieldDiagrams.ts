import { arrow, axes, box, circle, col, dotGrid, line, path, plot, svg, text } from './svg'

// Capacitor charging circuit and Q–V graph.
export const capCircuit = svg(600, 230, [
  // circuit
  line(40, 40, 260, 40), line(40, 40, 40, 190), line(40, 190, 120, 190), line(160, 190, 260, 190), line(260, 40, 260, 95), line(260, 135, 260, 190),
  line(118, 172, 118, 208, { width: 2.5 }), line(130, 180, 130, 200, { width: 4 }), text(124, 225, 'battery', { size: 10.5 }), line(130, 190, 160, 190),
  line(235, 95, 285, 95, { width: 4, color: col.rose }), line(235, 135, 285, 135, { width: 4, color: col.blue }),
  text(300, 99, '+Q', { anchor: 'start', color: col.rose, weight: 700 }), text(300, 139, '−Q', { anchor: 'start', color: col.blue, weight: 700 }),
  text(300, 119, 'insulator: no charge crosses', { anchor: 'start', size: 10 }),
  arrow(200, 190, 245, 190, { color: col.blue, width: 1.4 }), text(205, 182, 'e⁻', { size: 10.5, color: col.blue }),
  arrow(250, 60, 210, 40, { color: col.blue, width: 1.4 }), text(236, 30, 'e⁻', { size: 10.5, color: col.blue }),
  // graph
  axes(430, 190, 150, 150, 'V', 'Q'), line(430, 190, 570, 60, { color: col.gold, width: 2.4 }),
  text(530, 120, 'gradient = C', { size: 11, anchor: 'start', color: col.gold }), text(505, 215, 'Q ∝ V for a capacitor', { size: 10.5 })
].join(''))

// Polar molecules lining up in a dielectric.
export const dielectric = svg(560, 200, [
  line(60, 20, 60, 180, { width: 5, color: col.rose }), line(300, 20, 300, 180, { width: 5, color: col.blue }),
  text(60, 196, '+ plate', { size: 10.5, color: col.rose }), text(300, 196, '− plate', { size: 10.5, color: col.blue }),
  ...[0, 1, 2].flatMap(i => [0, 1, 2, 3].map(j => {
    const x = 105 + i * 70, y = 40 + j * 38
    return `<ellipse cx="${x}" cy="${y}" rx="22" ry="10" fill="none" stroke="currentColor" stroke-opacity=".6"/>` + text(x - 11, y + 4, '−', { size: 12, color: col.blue, weight: 700 }) + text(x + 11, y + 4, '+', { size: 12, color: col.rose, weight: 700 })
  })),
  arrow(330, 60, 520, 60, { color: col.gold }), text(425, 50, 'applied field E₀', { size: 11 }),
  arrow(520, 110, 400, 110, { color: col.purple }), text(460, 100, 'opposing field', { size: 11 }),
  text(425, 150, 'Resultant field is smaller, so', { size: 11 }), text(425, 166, 'V = Ed is smaller for the same Q', { size: 11 }), text(425, 182, '→ C = Q/V is bigger', { size: 11, weight: 700 })
].join(''))

// Energy = area under V–Q graph.
export const energyArea = svg(420, 220, [
  `<polygon points="60,190 330,190 330,40" fill="${col.gold}" fill-opacity=".22"/>`,
  axes(60, 190, 320, 170, 'Q', 'V'), line(60, 190, 330, 40, { color: col.gold, width: 2.4 }),
  `<rect x="230" y="96" width="18" height="94" fill="${col.blue}" fill-opacity=".35"/>`, text(239, 206, 'ΔQ', { size: 10.5 }),
  text(254, 90, 'strip: ΔE ≈ VΔQ', { size: 10.5, anchor: 'start' }), line(330, 190, 330, 40, { dash: '4 3', opacity: 0.6 }),
  text(150, 160, 'Area = ½QV = energy stored', { size: 11.5, weight: 700, anchor: 'start' })
].join(''))

// Wire in a magnetic field, Fleming's left-hand rule, and the balance practical graph.
export const wireForce = svg(600, 230, [
  box(30, 50, 70, 120, 'N', { color: col.rose, size: 18 }), box(250, 50, 70, 120, 'S', { color: col.blue, size: 18 }),
  ...[75, 100, 125, 150].map(y => arrow(105, y, 245, y, { color: col.faint, width: 1, opacity: 0.45 })),
  circle(175, 110, 12, { width: 2, color: col.gold }), line(168, 103, 182, 117, { color: col.gold, width: 2 }), line(168, 117, 182, 103, { color: col.gold, width: 2 }),
  arrow(175, 128, 175, 200, { color: col.green, width: 2.6 }), text(185, 190, 'F', { anchor: 'start', weight: 700, color: col.green }),
  text(175, 30, 'current into page (⊗), field N → S: force down', { size: 10.5 }),
  axes(400, 190, 180, 160, 'I / A', 'F / N'), line(400, 190, 570, 60, { color: col.gold, width: 2.4 }),
  text(470, 110, 'gradient = Bl', { size: 11, anchor: 'start', color: col.gold }), text(490, 215, 'Required practical 10', { size: 10.5 })
].join(''))

// Charged particle in a circle; field out of the page.
export const circlePath = svg(560, 240, [
  dotGrid(40, 30, 10, 8, 26, true, col.blue),
  circle(160, 120, 80, { color: col.gold, width: 2.4 }),
  circle(160, 40, 7, { fill: col.rose, color: col.rose }), text(160, 44, '+', { size: 11, weight: 700, color: '#17141d' }),
  arrow(167, 40, 230, 40, { color: col.green, width: 2.2 }), text(234, 44, 'v', { anchor: 'start', weight: 700, color: col.green }),
  arrow(160, 48, 160, 100, { color: col.purple, width: 2.2 }), text(166, 86, 'F = BQv', { anchor: 'start', size: 11, color: col.purple }),
  text(390, 60, '• = B out of the page', { anchor: 'start', size: 11 }), text(390, 90, 'F is always ⊥ v:', { anchor: 'start', size: 11, weight: 700 }),
  text(390, 108, 'speed stays constant,', { anchor: 'start', size: 11 }), text(390, 126, 'direction keeps turning', { anchor: 'start', size: 11 }),
  text(390, 156, 'BQv = mv²/r', { anchor: 'start', size: 12, weight: 700, color: col.gold }), text(390, 176, 'r = mv / BQ', { anchor: 'start', size: 12, weight: 700, color: col.gold })
].join(''))

// Coil at an angle to the field: flux linkage uses the angle to the normal.
export const fluxAngle = svg(560, 220, [
  ...[40, 75, 110, 145, 180].map(y => arrow(20, y, 300, y, { color: col.blue, width: 1, opacity: 0.6 })), text(30, 28, 'B', { anchor: 'start', weight: 700, color: col.blue }),
  `<ellipse cx="160" cy="110" rx="18" ry="70" fill="${col.gold}" fill-opacity=".12" stroke="${col.gold}" stroke-width="2.4" transform="rotate(-35 160 110)"/>`,
  arrow(160, 110, 160 + 90 * Math.cos(-35 * Math.PI / 180), 110 + 90 * Math.sin(-35 * Math.PI / 180), { color: col.rose, width: 2 }), text(245, 52, 'normal', { anchor: 'start', size: 11, color: col.rose }),
  path('M 205 110 A 45 45 0 0 0 197 84', { color: col.rose }), text(212, 100, 'θ', { anchor: 'start', size: 12, color: col.rose }),
  text(340, 70, 'NΦ = BAN cos θ', { anchor: 'start', weight: 700, size: 13, color: col.gold }),
  text(340, 100, 'θ = 0: coil faces B, maximum', { anchor: 'start', size: 11 }), text(340, 120, 'θ = 90°: coil edge-on, zero', { anchor: 'start', size: 11 }),
  text(340, 150, 'θ is measured to the NORMAL,', { anchor: 'start', size: 11 }), text(340, 168, 'not to the plane of the coil', { anchor: 'start', size: 11 })
].join(''))

// Rotating coil: flux linkage (cos) and e.m.f. (sin), on a shared time axis.
export const rotatingCoil = svg(600, 230, [
  line(50, 70, 560, 70, { opacity: 0.4 }), line(50, 160, 560, 160, { opacity: 0.4 }),
  plot(50, 110, 500, 80, t => Math.cos(t), 0, 4 * Math.PI, -1, 1, { color: col.blue }),
  plot(50, 200, 500, 80, t => Math.sin(t), 0, 4 * Math.PI, -1, 1, { color: col.gold }),
  text(42, 74, 'NΦ', { anchor: 'end', size: 11, color: col.blue }), text(42, 164, 'ε', { anchor: 'end', size: 11, color: col.gold }),
  ...[1, 3, 5, 7].map(k => line(50 + 500 * k / 8, 22, 50 + 500 * k / 8, 205, { dash: '3 4', opacity: 0.35 })),
  text(560, 18, 'NΦ = BAN cos ωt (blue)   ε = BANω sin ωt (gold)', { anchor: 'end', size: 10.5 }),
  text(300, 224, 'Dashed lines: NΦ = 0 but changing fastest, so ε is at a peak', { size: 10.5 })
].join(''))

// Oscilloscope screen.
export const scope = (() => {
  let g = `<rect x="40" y="20" width="320" height="200" rx="6" fill="#0f1a14" stroke="${col.green}" stroke-opacity=".6"/>`
  for (let i = 1; i < 8; i++) g += line(40 + i * 40, 20, 40 + i * 40, 220, { color: col.green, width: 0.6, opacity: 0.35 })
  for (let j = 1; j < 5; j++) g += line(40, 20 + j * 40, 360, 20 + j * 40, { color: col.green, width: 0.6, opacity: 0.35 })
  g += plot(40, 220, 320, 200, t => 3 * Math.sin(t), 0, 4 * Math.PI, -5, 5, { color: col.green, width: 2.2 })
  g += arrow(380, 120, 380, 60, { color: col.gold, width: 1.4 }) + text(388, 94, 'peak: 1.5 div', { anchor: 'start', size: 11 })
  g += line(40, 236, 200, 236, { color: col.gold }) + text(120, 250, 'one cycle: 4 div', { size: 11 })
  g += text(400, 150, 'Y-gain 2 V/div → V₀ = 3.0 V', { anchor: 'start', size: 11 }) + text(400, 170, 'time base 5 ms/div → T = 20 ms', { anchor: 'start', size: 11 }) + text(400, 190, 'f = 1/T = 50 Hz', { anchor: 'start', size: 11, weight: 700 })
  return svg(600, 260, g)
})()

// Transformer.
export const transformer = svg(600, 220, [
  `<rect x="120" y="30" width="260" height="160" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="16"/>`,
  ...[0, 1, 2, 3, 4].map(i => path(`M 104 ${60 + i * 22} q 16 -8 32 0`, { color: col.rose, width: 3 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => path(`M 364 ${52 + i * 15} q 16 -7 32 0`, { color: col.blue, width: 3 })),
  text(70, 120, 'primary', { size: 11, color: col.rose }), text(70, 136, 'Nₚ turns', { size: 10.5 }), text(440, 120, 'secondary', { size: 11, color: col.blue }), text(440, 136, 'Nₛ turns', { size: 10.5 }),
  arrow(200, 38, 300, 38, { color: col.gold, width: 1.6 }), arrow(300, 182, 200, 182, { color: col.gold, width: 1.6 }), text(250, 110, 'laminated soft iron core', { size: 11 }), text(250, 128, 'carries the changing flux', { size: 10.5 }),
  text(520, 90, 'Vₛ / Vₚ = Nₛ / Nₚ', { size: 12.5, weight: 700, color: col.gold }), text(520, 112, 'here a step-up', { size: 10.5 }), text(520, 128, 'transformer', { size: 10.5 })
].join(''))

// Inverse square law: F against r.
export const inverseSquare = svg(560, 220, [
  axes(50, 190, 300, 170, 'r', 'force'), plot(50, 190, 280, 160, r => 1 / (r * r), 1, 5, 0, 1, { color: col.gold }),
  ...[[1, 'F'], [2, 'F/4'], [3, 'F/9']].map(([r, l]) => { const x = 50 + 280 * ((r as number) - 1) / 4, y = 190 - 160 / ((r as number) ** 2); return circle(x, y, 4, { fill: col.rose, color: col.rose }) + text(x + 8, y - 6, l as string, { anchor: 'start', size: 11 }) + line(x, y, x, 190, { dash: '3 3', opacity: 0.4 }) }).join(''),
  text(50, 206, 'r', { size: 10.5 }), text(120, 206, '2r', { size: 10.5 }), text(190, 206, '3r', { size: 10.5 }),
  text(380, 80, 'Double the distance:', { anchor: 'start', size: 11, weight: 700 }), text(380, 98, 'force falls to a quarter.', { anchor: 'start', size: 11 }),
  text(380, 128, 'Triple it: one ninth.', { anchor: 'start', size: 11 }), text(380, 158, 'F ∝ 1/r²', { anchor: 'start', size: 14, weight: 800, color: col.gold })
].join(''))

// Radial and uniform field lines.
export const fieldLines = svg(600, 220, [
  ...Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return arrow(110 + 22 * Math.cos(a), 105 + 22 * Math.sin(a), 110 + 85 * Math.cos(a), 105 + 85 * Math.sin(a), { color: col.rose, width: 1.3 }) }),
  circle(110, 105, 16, { fill: col.rose, color: col.rose }), text(110, 110, '+', { size: 16, weight: 800, color: '#17141d' }), text(110, 212, 'radial: lines spread out, E ∝ 1/r²', { size: 10.5 }),
  line(330, 30, 330, 180, { width: 5, color: col.rose }), line(520, 30, 520, 180, { width: 5, color: col.blue }),
  text(330, 22, '+', { size: 14, weight: 800, color: col.rose }), text(520, 22, '−', { size: 14, weight: 800, color: col.blue }),
  ...[50, 80, 110, 140, 170].map(y => arrow(336, y, 512, y, { color: col.gold, width: 1.3 })),
  text(425, 205, 'uniform: equally spaced, parallel; E = V/d', { size: 10.5 })
].join(''))

// Electron deflected between plates.
export const deflection = svg(600, 200, [
  line(150, 40, 420, 40, { width: 5, color: col.rose }), line(150, 160, 420, 160, { width: 5, color: col.blue }),
  text(430, 44, '+ plate', { anchor: 'start', size: 11, color: col.rose }), text(430, 164, '− plate', { anchor: 'start', size: 11, color: col.blue }),
  line(20, 100, 150, 100, { color: col.green, width: 2.2 }), plot(150, 100, 270, 40, x => x * x, 0, 1, 0, 1, { color: col.green }),
  arrow(420, 60, 560, 25, { color: col.green, width: 2.2 }), text(30, 92, 'electron, speed v', { anchor: 'start', size: 11 }),
  arrow(285, 128, 285, 98, { color: col.purple, width: 2 }), text(292, 124, 'F = eE (constant)', { anchor: 'start', size: 11, color: col.purple }),
  text(285, 190, 'along plates: constant v (x = vt)   ·   across: constant a = eE/m (y = ½at²)', { size: 10.5 }), text(470, 20, 'straight line after leaving', { size: 10.5, anchor: 'start' })
].join(''))

// Equipotentials around a point charge, and V–r / E–r graphs.
export const equipotentials = svg(600, 230, [
  ...[30, 50, 75, 105].map((r, i) => circle(115, 115, r, { color: col.blue, dash: '5 4', opacity: 0.9 - i * 0.15 })),
  ...Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return arrow(115 + 14 * Math.cos(a), 115 + 14 * Math.sin(a), 115 + 108 * Math.cos(a), 115 + 108 * Math.sin(a), { color: col.rose, width: 1, opacity: 0.7 }) }),
  circle(115, 115, 10, { fill: col.rose, color: col.rose }),
  text(115, 228, 'dashed = equipotentials, always ⊥ field lines', { size: 10.5 }),
  axes(330, 110, 240, 90, 'r', 'V'), plot(330, 110, 230, 85, r => 1 / r, 0.6, 5, 0, 1 / 0.6, { color: col.blue }), text(470, 60, 'V ∝ 1/r', { size: 11, color: col.blue, anchor: 'start' }),
  axes(330, 215, 240, 90, 'r', 'E'), plot(330, 215, 230, 85, r => 1 / (r * r), 0.6, 5, 0, 1 / 0.36, { color: col.gold }), text(470, 175, 'E ∝ 1/r² (falls faster)', { size: 11, color: col.gold, anchor: 'start' })
].join(''))
