import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, plot, svg, text } from './svg'

// AQA 7408 section 3.5.1 (current electricity): basics, I–V characteristics, resistivity (RP5), circuits, potential
// dividers, emf and internal resistance (RP6). e = 1.60 × 10⁻¹⁹ C. All numbers checked with Python.

const E1 = 'physics-elec-1', E2 = 'physics-elec-2', E3 = 'physics-elec-3', E4 = 'physics-elec-4', E5 = 'physics-elec-5', E6 = 'physics-elec-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const res = (cx: number, cy: number, label: string, vert = false, c: string = col.blue, thermistor = false) =>
  (vert ? `<rect x="${cx - 7}" y="${cy - 20}" width="14" height="40" ${panel} stroke="${c}" stroke-width="1.6"/>` + lbl(cx + 14, cy + 4, label, c, 'start', 10.5)
    : `<rect x="${cx - 20}" y="${cy - 7}" width="40" height="14" ${panel} stroke="${c}" stroke-width="1.6"/>` + lbl(cx, cy - 13, label, c, 'middle', 10.5)) +
  (thermistor ? line(cx - 14, cy + 14, cx + 14, cy - 14, { color: c }) : '')
const cell = (cx: number, cy: number, vert = false) => vert
  ? `<rect x="${cx - 16}" y="${cy - 6}" width="32" height="12" ${panel} stroke="none"/>` + line(cx - 14, cy - 4, cx + 14, cy - 4, { width: 2 }) + line(cx - 7, cy + 4, cx + 7, cy + 4, { width: 3.2 })
  : `<rect x="${cx - 6}" y="${cy - 16}" width="12" height="32" ${panel} stroke="none"/>` + line(cx - 4, cy - 14, cx - 4, cy + 14, { width: 2 }) + line(cx + 4, cy - 7, cx + 4, cy + 7, { width: 3.2 })
const meter = (cx: number, cy: number, s: string, c: string = col.gold) => `<circle cx="${cx}" cy="${cy}" r="12" ${panel} stroke="${c}" stroke-width="1.6"/>` + lbl(cx, cy + 4, s, c, 'middle', 11)
const W = (pts: [number, number][]) => pts.slice(1).map((pt, i) => line(pts[i][0], pts[i][1], pt[0], pt[1])).join('')

const basicsPic = svg(660, 215, [
  W([[60, 40], [340, 40], [340, 160], [60, 160], [60, 40]]),
  cell(200, 40), lbl(186, 22, '+', undefined, 'middle', 12), lbl(214, 22, '−', undefined, 'middle', 12),
  meter(60, 100, 'A'), res(200, 160, 'R'),
  W([[170, 160], [170, 192], [188, 192]]), W([[212, 192], [230, 192], [230, 160]]), meter(200, 192, 'V'),
  arrow(340, 120, 340, 80, { color: col.rose }), lbl(350, 104, 'I', col.rose, 'start', 12),
  lbl(390, 40, 'I = ΔQ / Δt   (1 A = 1 C s⁻¹)', undefined, 'start', 10.5),
  lbl(390, 62, 'V = W / Q   (1 V = 1 J C⁻¹)', undefined, 'start', 10.5),
  lbl(390, 84, 'R = V / I   (1 Ω = 1 V A⁻¹)', undefined, 'start', 10.5),
  lbl(390, 118, 'Ammeter: in series,', col.gold, 'start', 10.5), lbl(390, 134, 'ideally zero resistance', col.gold, 'start', 10.5),
  lbl(390, 160, 'Voltmeter: in parallel,', col.gold, 'start', 10.5), lbl(390, 176, 'ideally infinite resistance', col.gold, 'start', 10.5),
  lbl(390, 200, 'Conventional current: + to − outside the cell', col.rose, 'start', 9.5)
].join(''))

const ivPic = (() => {
  const out: string[] = []
  const curves: [string, (t: number) => number, number, string][] = [
    ['Ohmic conductor (constant T)', t => 0.85 * t, 1, col.blue], ['Filament lamp', t => 0.9 * Math.tanh(1.8 * t), 1, col.gold], ['Semiconductor diode', t => t < 0 ? -0.015 : 0.002 * (Math.exp(9 * t) - 1), 0.69, col.green]]
  curves.forEach(([name, fn, b, c], i) => {
    const x0 = 15 + i * 215, cx = x0 + 100, cy = 110
    out.push(line(x0 + 10, cy, x0 + 192, cy), line(cx, 28, cx, 192), lbl(x0 + 192, cy + 16, 'V', undefined, 'end', 11), lbl(cx + 6, 36, 'I', undefined, 'start', 11))
    out.push(plot(cx - 85, cy + 80, 85 * (b + 1), 160, fn, -1, b, -1, 1, { color: c }))
    out.push(lbl(cx, 208, name, c, 'middle', 10.5))
  })
  out.push(lbl(15 + 430 + 100 + 51, 128, '≈ 0.6 V', col.green, 'middle', 9.5), line(15 + 430 + 100 + 51, 106, 15 + 430 + 100 + 51, 114, { color: col.green }))
  return svg(660, 218, out.join(''))
})()

const tempPic = (() => {
  const out: string[] = []
  const sets: [string, (t: number) => number, string][] = [['Metal: R rises with T', t => 0.3 + 0.55 * t, col.blue], ['NTC thermistor: R falls with T', t => 0.08 + 0.85 * Math.exp(-3.2 * t), col.gold], ['Superconductor: R = 0 below T꜀', t => t < 0.35 ? 0 : 0.35 + 0.5 * t, col.purple]]
  sets.forEach(([name, fn, c], i) => {
    const x0 = 30 + i * 215
    out.push(axes(x0, 160, 170, 130, 'T', 'R'))
    if (i < 2) out.push(plot(x0 + 4, 160, 160, 120, fn, 0, 1, 0, 1, { color: c }))
    else out.push(plot(x0 + 4, 160, 56, 120, () => 0, 0, 0.35, 0, 1, { color: c }), line(x0 + 60, 160, x0 + 60, 160 - 120 * 0.525, { color: c, width: 2.2 }), plot(x0 + 60, 160, 104, 120, t => 0.35 + 0.5 * t, 0.35, 1, 0, 1, { color: c }), lbl(x0 + 60, 178, 'T꜀', c, 'middle', 10.5))
    out.push(lbl(x0 + 85, 198, name, c, 'middle', 10.5))
  })
  return svg(660, 208, out.join(''))
})()

const rp5Pic = svg(660, 215, [
  `<rect x="40" y="70" width="290" height="10" ${panel} stroke="currentColor" stroke-width="1"/>`,
  ...Array.from({ length: 11 }, (_, i) => line(40 + i * 29, 70, 40 + i * 29, 76, { width: 1 })),
  line(40, 64, 330, 64, { color: col.rose, width: 2 }), lbl(330, 58, 'test wire', col.rose, 'end', 10),
  circle(40, 64, 4, { color: col.gold, fill: col.gold }), circle(250, 64, 4, { color: col.gold, fill: col.gold }), lbl(242, 98, 'sliding clip: vary L', col.gold, 'end', 10),
  W([[40, 64], [20, 64], [20, 160], [108, 160]]), cell(120, 160), W([[132, 160], [208, 160]]), meter(220, 160, 'A'), W([[232, 160], [360, 160], [360, 110], [250, 110], [250, 64]]),
  W([[40, 64], [40, 26], [133, 26]]), meter(145, 26, 'V'), W([[157, 26], [250, 26], [250, 64]]),
  lbl(110, 42, 'L', undefined, 'middle', 11), arrow(60, 46, 230, 46, { color: col.faint, width: 1 }), arrow(230, 46, 60, 46, { color: col.faint, width: 1 }),
  lbl(40, 196, 'Micrometer: measure d at several points and angles; mean d → A = πd²/4', undefined, 'start', 10),
  axes(420, 175, 220, 145, 'L / m', 'R / Ω'), line(420, 175, 620, 60, { color: col.blue, width: 2.2 }),
  ...[[0.2, 0], [0.4, 0], [0.6, 0], [0.8, 0]].map(([t]) => circle(420 + t * 250, 175 - t * 250 * 115 / 200, 3, { color: col.blue, fill: col.blue })),
  lbl(560, 140, 'gradient = ρ / A', col.blue, 'start', 10.5), lbl(560, 156, 'ρ = gradient × A', col.gold, 'start', 10.5)
].join(''))

const circuitPic = svg(660, 215, [
  W([[40, 40], [330, 40], [330, 160], [290, 160]]), W([[170, 160], [40, 160], [40, 40]]),
  W([[170, 130], [170, 190]]), W([[290, 130], [290, 190]]), W([[170, 130], [290, 130]]), W([[170, 190], [290, 190]]),
  cell(185, 40), lbl(185, 22, '12 V', undefined, 'middle', 10.5),
  res(100, 160, '4 Ω'), res(230, 130, '6 Ω'), res(230, 190, '12 Ω', false, col.purple),
  arrow(40, 70, 40, 110, { color: col.rose }), lbl(48, 94, '1.5 A', col.rose, 'start', 10),
  lbl(268, 120, '1.0 A', col.rose, 'middle', 9.5), lbl(268, 182, '0.5 A', col.rose, 'middle', 9.5),
  lbl(370, 40, 'Parallel: 1/R = 1/6 + 1/12 → R = 4 Ω', undefined, 'start', 10.5),
  lbl(370, 62, 'Total: 4 + 4 = 8 Ω', undefined, 'start', 10.5),
  lbl(370, 84, 'I = 12 ÷ 8 = 1.5 A', col.rose, 'start', 10.5),
  lbl(370, 110, 'V across 4 Ω = 1.5 × 4 = 6 V', undefined, 'start', 10.5),
  lbl(370, 132, 'V across parallel pair = 12 − 6 = 6 V', undefined, 'start', 10.5),
  lbl(370, 154, '6 Ω: 6/6 = 1.0 A;  12 Ω: 6/12 = 0.5 A', undefined, 'start', 10.5),
  lbl(370, 176, 'Check: 1.0 + 0.5 = 1.5 A (charge conserved)', col.green, 'start', 10.5)
].join(''))

const dividerPic = svg(660, 225, [
  lbl(50, 34, '9 V', undefined, 'end', 11), lbl(50, 204, '0 V', undefined, 'end', 11),
  W([[56, 30], [130, 30], [130, 200], [56, 200]]), res(130, 72, 'R₁ = 2 kΩ', true), res(130, 158, 'R₂ = 1 kΩ', true, col.purple),
  W([[130, 115], [220, 115]]), W([[130, 200], [220, 200]]), circle(220, 115, 3, { fill: 'currentColor' }), circle(220, 200, 3, { fill: 'currentColor' }),
  arrow(232, 192, 232, 123, { color: col.gold }), lbl(240, 162, 'V_out = 3 V', col.gold, 'start', 10.5),
  lbl(40, 220, 'V_out = V_in × R₂ / (R₁ + R₂)', col.gold, 'start', 10.5),
  lbl(400, 34, '12 V', undefined, 'end', 11), lbl(400, 204, '0 V', undefined, 'end', 11),
  W([[406, 30], [480, 30], [480, 200], [406, 200]]), res(480, 72, 'fixed 4.7 kΩ', true), res(480, 158, 'thermistor', true, col.rose, true),
  W([[480, 115], [570, 115]]), W([[480, 200], [570, 200]]), circle(570, 115, 3, { fill: 'currentColor' }), circle(570, 200, 3, { fill: 'currentColor' }),
  arrow(582, 192, 582, 123, { color: col.gold }), lbl(590, 152, 'V_out', col.gold, 'start', 10.5),
  lbl(380, 220, 'Warmer → thermistor R falls → V_out falls', col.rose, 'start', 10.5)
].join(''))

const emfPic = svg(660, 215, [
  `<rect x="112" y="45" width="160" height="50" fill="none" stroke="${col.faint}" stroke-width="1" stroke-dasharray="4 4"/>`, lbl(192, 110, 'the cell', undefined, 'middle', 9.5),
  W([[60, 70], [330, 70], [330, 113]]), W([[330, 137], [330, 180], [60, 180], [60, 70]]),
  cell(150, 70), lbl(150, 40, 'ε', col.gold, 'middle', 12), res(230, 70, 'r', false, col.rose),
  meter(330, 125, 'A'), res(195, 180, 'R (external)'),
  W([[95, 70], [95, 22], [180, 22]]), W([[204, 22], [295, 22], [295, 70]]), meter(192, 22, 'V'),
  lbl(370, 40, 'ε = I(R + r)', col.gold, 'start', 11.5),
  lbl(370, 64, 'Terminal pd V = IR', undefined, 'start', 10.5),
  lbl(370, 86, 'Lost volts = Ir', col.rose, 'start', 10.5),
  lbl(370, 108, 'V = ε − Ir', col.blue, 'start', 11),
  lbl(370, 140, 'ε = 1.5 V, r = 0.50 Ω, R = 2.5 Ω:', undefined, 'start', 10.5),
  lbl(370, 160, 'I = 1.5 ÷ 3.0 = 0.50 A', undefined, 'start', 10.5),
  lbl(370, 180, 'V = 1.25 V; lost volts 0.25 V', undefined, 'start', 10.5)
].join(''))

const rp6Pic = (() => {
  const X = (i: number) => 60 + i * 150, Y = (v: number) => 175 - v * 75, out: string[] = []
  out.push(axes(60, 175, 310, 150, 'I / A', 'V / V'), line(X(0), Y(1.58), X(1.86), Y(0), { color: col.blue, width: 2.2 }))
  ;[0.1, 0.3, 0.5, 0.7, 0.9, 1.1].forEach(i => { const v = 1.58 - 0.85 * i, x = X(i), y = Y(v); out.push(line(x - 4, y - 4, x + 4, y + 4, { color: col.gold }), line(x - 4, y + 4, x + 4, y - 4, { color: col.gold })) })
  out.push(circle(X(0), Y(1.58), 4, { color: col.rose, fill: col.rose }), lbl(X(0) + 10, Y(1.58) - 8, 'y-intercept = ε = 1.58 V', col.rose, 'start', 10.5))
  out.push(lbl(X(1.1), Y(1.25), 'gradient = −r = −0.85 Ω', col.blue, 'start', 10.5), lbl(X(1.86), Y(0) - 8, 'ε/r', undefined, 'middle', 9.5))
  out.push(lbl(410, 40, 'RP6 method', col.gold, 'start', 11), lbl(410, 62, 'Vary the external resistance', undefined, 'start', 10), lbl(410, 80, 'Record terminal pd V and current I', undefined, 'start', 10), lbl(410, 98, 'Open the switch between readings', undefined, 'start', 10), lbl(410, 114, 'so the cell does not warm (r changes)', undefined, 'start', 10), lbl(410, 132, 'Protective resistor limits I', undefined, 'start', 10), lbl(410, 156, 'V = −rI + ε  ↔  y = mx + c', col.blue, 'start', 10.5))
  return svg(660, 200, out.join(''))
})()

export const physicsElecLessons: Lesson[] = [
  {
    id: 'l-phys-elecbasics', topicId: E1, subject: 'physics', title: 'Current, potential difference and resistance', minutes: 35, mode: 'learn',
    intro: 'Electricity at A-level starts with three precise definitions. This lesson covers current as rate of flow of charge, potential difference as energy transferred per unit charge, resistance, the units that follow from them, and how ammeters and voltmeters are connected.',
    blocks: [
      spec('Electric current as the rate of flow of charge; potential difference as work done per unit charge: I = ΔQ/Δt, V = W/Q (3.5.1.1)', 'Resistance defined by R = V/I'),
      keyterms([['Current I', 'Rate of flow of charge, I = ΔQ/Δt; unit ampere (A) = C s⁻¹.'], ['Charge Q', 'Measured in coulombs (C); an electron carries −1.60 × 10⁻¹⁹ C.'], ['Potential difference V', 'Work done (energy transferred) per unit charge, V = W/Q; unit volt = J C⁻¹.'], ['Resistance R', 'R = V/I; unit ohm (Ω) = V A⁻¹.']]),
      prior(['Charge on an electron', '−1.60 × 10⁻¹⁹ C'], ['2 minutes in seconds', '120 s'], ['Rearrange V = W/Q for W', 'W = QV']),
      h('Skill 1: current and charge'),
      diagram(basicsPic, 'A simple circuit with the ammeter in series and the voltmeter in parallel across the component.'),
      f('I = ΔQ / Δt'),
      p('**Why current is a rate:** current measures how much charge passes a point each second, just as flow rate measures litres per second in a pipe. A current of 1 A means 1 C passes each second, which is about 6.25 × 10¹⁸ electrons. In metals the charge carriers are free electrons drifting from − to +, but we still draw **conventional current** from + to −, the direction positive charge would move.'),
      ex('Example 1.1: charge and electrons', 'A current of 3.0 A flows for 2.0 minutes. Find the charge and the number of electrons.', ['ΔQ = IΔt = 3.0 × 120', '= 360 C', 'Number of electrons = 360 ÷ 1.60 × 10⁻¹⁹'], '360 C; 2.25 × 10²¹ electrons'),
      tryIt(num('lpbas-1', E1, 1, 'How much charge flows when 0.50 A flows for 40 s? (C)', 20, 0.01, 'Q = It.')),
      h('Skill 2: potential difference'),
      f('V = W / Q'),
      p('**Why pd is energy per charge:** a battery does work on each coulomb, and each coulomb gives that energy up in the components. Saying a lamp has 6 V across it means each coulomb transfers 6 J of energy in the lamp. Dividing by charge makes pd independent of how much current flows, so it describes the component\'s energy transfer per unit of charge.'),
      ex('Example 2.1: energy transferred', 'A 12 V supply moves 360 C of charge through a heater. How much energy is transferred?', ['W = QV', '= 360 × 12'], '4320 J'),
      h('Skill 3: resistance'),
      f('R = V / I'),
      p('Resistance tells you how much pd is needed to drive each ampere of current through a component. This is a **definition**, true for any component at any instant. Ohm\'s law is a separate statement: for some conductors at constant temperature, I is proportional to V, so R is constant. Those components are called ohmic.'),
      ex('Example 3.1', 'A component has 6.0 V across it and 0.25 A through it. Find its resistance.', ['R = V/I = 6.0 ÷ 0.25'], '24 Ω'),
      watch('An ideal ammeter has zero resistance so it does not change the current it measures; an ideal voltmeter has infinite resistance so it draws no current from the circuit.'),
      mistake('R = V/I does not mean Ohm\'s law holds. A filament lamp has R = V/I at every point, but R changes as V changes, so it is non-ohmic.'),
      exercise('Exercise A · Basics', [
        q('A charge of 90 C passes in 1.5 minutes. Find the current.', '90 ÷ 90 = 1.0 A'),
        q('How many electrons pass a point each second when the current is 2.0 mA?', '2.0 × 10⁻³ ÷ 1.60 × 10⁻¹⁹ = 1.25 × 10¹⁶'),
        q('A lamp transfers 540 J when 45 C pass through it. Find the pd.', '12 V'),
        q('Show that 1 Ω = 1 J s C⁻².', 'Ω = V A⁻¹ = (J C⁻¹)(C s⁻¹)⁻¹ = J s C⁻²', undefined, 'P'),
        q('Explain why an ideal voltmeter should have infinite resistance.', 'So it draws no current, leaving the current and pd in the circuit unchanged', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define the potential difference between two points. [1]', 1, ['Work done / energy transferred per unit charge (moved between the points) (B1)']),
      exam('A current of 0.40 A flows through a resistor for 5.0 minutes. Calculate the number of electrons that pass through it. [2]', 2, ['Q = 0.40 × 300 = 120 C (C1)', 'N = 120 ÷ 1.6 × 10⁻¹⁹ = 7.5 × 10²⁰ (A1)']),
      stretch('Drift velocity', [p('Electrons in a copper wire carrying 1 A drift at well under a millimetre per second, yet a lamp lights almost instantly. The signal travels at a large fraction of the speed of light because the electric field is set up along the whole wire at once, so all the free electrons start drifting together.')]),
      link('PMT\'s AQA Physics 3.5 notes on current electricity are on the Notes tab.')
    ],
    summary: ['I = ΔQ/Δt (A = C s⁻¹)', 'V = W/Q (V = J C⁻¹)', 'R = V/I (Ω = V A⁻¹), a definition for any component', 'Ammeter in series (R ≈ 0); voltmeter in parallel (R → ∞)', 'Conventional current flows + to −'],
    checks: [mcq('lc-pbas-1', E1, 1, 'One volt is equal to…', ['one joule per coulomb', 'one coulomb per second', 'one joule per second', 'one ohm per ampere'], 'V = W/Q.')],
    quiz: [
      num('lq-pbas-1', E1, 1, 'Charge (C) for 3.0 A flowing for 2.0 minutes?', 360, 0.5, 'Q = It.'),
      num('lq-pbas-2', E1, 1, 'Energy (J) when 360 C moves through a pd of 12 V?', 4320, 1, 'W = QV.'),
      num('lq-pbas-3', E1, 1, 'Resistance (Ω) with 6.0 V and 0.25 A?', 24, 0.01, 'R = V/I.'),
      mcq('lq-pbas-4', E1, 2, 'An ideal ammeter has…', ['zero resistance', 'infinite resistance', 'resistance equal to the circuit', '1 Ω resistance'], 'It must not change the current.'),
      short('lq-pbas-5', E1, 2, 'Define electric current and state its unit in base units.', ['Rate of flow of charge, I = ΔQ/Δt', 'Ampere (A), a base unit; 1 A = 1 C s⁻¹'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-ivchar', topicId: E2, subject: 'physics', title: 'Current–voltage characteristics', minutes: 35, mode: 'learn',
    intro: 'An I–V graph is a component\'s fingerprint. This lesson covers how to obtain the characteristic, the graphs for an ohmic conductor, a filament lamp and a semiconductor diode, why each has its shape, and Ohm\'s law as a special case.',
    blocks: [
      spec('Current–voltage characteristics for an ohmic conductor, semiconductor diode, and filament lamp (3.5.1.2)', 'Ohm\'s law as a special case where I ∝ V under constant physical conditions', 'Unless specifically stated in questions, ammeters and voltmeters should be treated as ideal (having zero and infinite resistance respectively)'),
      keyterms([['I–V characteristic', 'Graph of current against pd for a component, including negative (reversed) values.'], ['Ohmic conductor', 'Obeys Ohm\'s law: I ∝ V at constant temperature, so a straight line through the origin.'], ['Forward bias', 'Diode connected so it conducts (above its threshold pd of about 0.6 V for silicon).'], ['Reverse bias', 'Diode connected the other way: very high resistance, almost no current.']]),
      prior(['R = V/I: what is R if V = 2 V and I = 0.5 A?', '4 Ω'], ['Gradient of a straight line through the origin is…', 'constant'], ['What happens to a metal\'s resistance when it gets hot?', 'It increases']),
      h('Skill 1: getting the characteristic'),
      p('Connect the component in series with an ammeter and a variable supply (or a potential divider, which lets V go all the way down to zero), with a voltmeter in parallel across it. Record I for a range of V, then reverse the connections to get negative values. Plot I on the y-axis against V on the x-axis.'),
      h('Skill 2: the three graphs'),
      diagram(ivPic, 'I–V characteristics. The resistance at any point is V/I, not the gradient.'),
      table(['Component', 'Shape', 'Why'], [
        ['Ohmic conductor (e.g. resistor at constant T)', 'Straight line through origin', 'Resistance is constant, so I ∝ V; the same for both directions'],
        ['Filament lamp', 'S-shaped: gets less steep at higher |V|', 'Larger current heats the filament; metal ions vibrate more, electrons collide more, so R rises'],
        ['Semiconductor diode', 'No current until ≈ 0.6 V forward, then rises steeply; almost zero in reverse', 'Only conducts in one direction; low resistance in forward bias above the threshold']
      ]),
      p('**Why the lamp curve bends:** as the current increases, the filament gets hotter. The positive ions in the metal lattice vibrate with bigger amplitude, so the free electrons collide with them more often, which increases the resistance. Each extra volt therefore produces less extra current, and the graph flattens. The graph is symmetrical because the heating does not depend on direction.'),
      ex('Example 2.1: resistance from the graph', 'On a filament lamp\'s characteristic, the point (2.0 V, 0.80 A) and the point (12 V, 2.0 A) lie on the curve. Find the resistance at each and explain the difference.', ['R = V/I at each point: 2.0 ÷ 0.80 = 2.5 Ω', '12 ÷ 2.0 = 6.0 Ω', 'The filament is hotter at the higher current, so its resistance is larger'], '2.5 Ω and 6.0 Ω'),
      mistake('Resistance is V/I at a point, not the gradient of the I–V graph (and not 1/gradient unless the line passes through the origin). For a curve always use the coordinates of the point.'),
      tryIt(mcq('lpivc-1', E2, 2, 'Which component\'s resistance increases as the current increases?', ['Filament lamp', 'Ohmic resistor', 'Diode in forward bias', 'NTC thermistor'], 'Filament heats up.')),
      h('Skill 3: Ohm\'s law'),
      p('**Ohm\'s law:** the current through a conductor is directly proportional to the pd across it, **provided physical conditions such as temperature stay constant**. It is a special case, not a general law: it describes metallic conductors kept at constant temperature, but not lamps, diodes or thermistors. A component that obeys it is called ohmic.'),
      tip('If a question asks whether a component obeys Ohm\'s law, check for a straight line **through the origin**. A straight line that misses the origin is not ohmic.'),
      exercise('Exercise B · I–V characteristics', [
        q('Sketch and label the I–V characteristic of a silicon diode.', 'Zero current in reverse (tiny leakage), zero until about 0.6 V forward, then a steep rise'),
        q('A resistor carries 0.15 A at 3.0 V and 0.30 A at 6.0 V. Is it ohmic? Explain.', 'Yes: R = 20 Ω at both, I ∝ V'),
        q('Explain why the I–V graph of a filament lamp is symmetrical.', 'Heating effect is the same whichever direction the current flows', undefined, 'P'),
        q('Explain, in terms of electrons and ions, why the resistance of a filament lamp increases with current.', 'Higher current → hotter → lattice ions vibrate more → more frequent collisions with free electrons → greater resistance', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State Ohm\'s law. [2]', 2, ['Current is (directly) proportional to pd (B1)', 'Provided physical conditions / temperature remain constant (B1)']),
      exam('Describe and explain the I–V characteristic of a filament lamp. [3]', 3, ['Gradient decreases as V increases / curve flattens; symmetrical for negative values (B1)', 'Current causes heating so temperature rises (B1)', 'Ions vibrate more, more collisions with electrons, resistance increases (B1)']),
      stretch('LEDs and photons', [p('An LED is a diode whose threshold pd depends on its colour: around 1.8 V for red and 3 V for blue. At threshold, each electron crossing the junction loses energy eV, released as one photon, so eV ≈ hc/λ. Measuring the threshold pd for several LEDs and plotting V against 1/λ gives a gradient of hc/e, an experimental way to find the Planck constant.')]),
      link('PMT\'s AQA Physics 3.5 notes on I–V characteristics are on the Notes tab.')
    ],
    summary: ['Ohmic conductor: straight line through origin, constant R', 'Filament lamp: S-shape; heating raises R', 'Diode: conducts forward above ≈ 0.6 V, blocks reverse', 'R = V/I at a point, not the gradient', 'Ohm\'s law: I ∝ V only at constant temperature'],
    checks: [mcq('lc-pivc-1', E2, 1, 'A straight line through the origin on an I–V graph shows the component…', ['is ohmic', 'is a diode', 'is a filament lamp', 'has zero resistance'], 'I ∝ V.')],
    quiz: [
      num('lq-pivc-1', E2, 1, 'Lamp at 12 V carries 2.0 A. Resistance (Ω)?', 6, 0.01, 'V/I.'),
      mcq('lq-pivc-2', E2, 2, 'A silicon diode starts to conduct at about…', ['0.6 V forward', '0 V', '6 V forward', '0.6 V reverse'], 'Threshold pd.'),
      mcq('lq-pivc-3', E2, 2, 'Ohm\'s law requires…', ['constant temperature', 'constant current', 'a diode', 'zero resistance'], 'Constant physical conditions.'),
      mcq('lq-pivc-4', E2, 2, 'The resistance at a point on a curved I–V graph is found from…', ['V/I at that point', 'the gradient', '1/gradient', 'the area under the graph'], 'Definition of R.'),
      short('lq-pivc-5', E2, 3, 'Explain why a filament lamp is non-ohmic.', ['Current heats the filament / temperature increases', 'Resistance increases so I is not proportional to V'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-resistivity', topicId: E3, subject: 'physics', title: 'Resistivity, thermistors and superconductivity (Required Practical 5)', minutes: 45, mode: 'learn',
    intro: 'Resistance depends on the shape of a conductor; resistivity is a property of the material. This lesson covers ρ = RA/L, the effect of temperature on metals and thermistors, superconductivity, and Required Practical 5.',
    blocks: [
      spec('Resistivity, ρ = RA/L (3.5.1.3)', 'Description of the qualitative effect of temperature on the resistance of metal conductors and thermistors; only negative temperature coefficient (ntc) thermistors will be considered; applications of thermistors to include temperature sensors and resistance–temperature graphs', 'Superconductivity as a property of certain materials which have zero resistivity at and below a critical temperature which depends on the material; applications (e.g. very strong electromagnets, power cables)', 'Required practical 5: determination of resistivity of a wire using a micrometer, ammeter and voltmeter'),
      keyterms([['Resistivity ρ', 'ρ = RA/L; unit Ω m. A property of the material at a given temperature.'], ['NTC thermistor', 'Semiconductor component whose resistance falls as temperature rises.'], ['Superconductor', 'Material with zero resistivity at and below its critical temperature.'], ['Critical temperature T꜀', 'The temperature at and below which a material becomes superconducting.']]),
      prior(['Area of a circle of diameter 0.40 mm (m²)', '1.26 × 10⁻⁷ m²'], ['1 mm in m', '1 × 10⁻³ m'], ['R = V/I with 1.2 V and 0.40 A', '3.0 Ω']),
      h('Skill 1: resistivity'),
      f('R = ρL / A        ρ = RA / L'),
      p('**Why R ∝ L and R ∝ 1/A:** a wire twice as long is like two identical wires in series, so its resistance doubles. A wire with twice the cross-sectional area is like two identical wires side by side in parallel, so its resistance halves. Resistivity is the constant left over once length and area are accounted for, so it depends only on the material (and temperature): copper is about 1.7 × 10⁻⁸ Ω m, constantan about 4.9 × 10⁻⁷ Ω m.'),
      ex('Example 1.1', 'Find the resistance of 2.0 m of copper wire of diameter 0.40 mm (ρ = 1.7 × 10⁻⁸ Ω m).', ['Radius = 0.20 mm = 0.20 × 10⁻³ m', 'A = πr² = 1.26 × 10⁻⁷ m²', 'R = ρL/A = 1.7 × 10⁻⁸ × 2.0 ÷ 1.26 × 10⁻⁷'], '0.27 Ω'),
      mistake('Use the radius, in metres, in πr². Using the diameter makes A four times too big; leaving it in mm makes A a million times too big.'),
      tryIt(num('lprho-1', E3, 2, 'A wire of length 0.80 m and area 2.0 × 10⁻⁷ m² has resistance 2.0 Ω. Resistivity in 10⁻⁷ Ω m?', 5, 0.01, 'ρ = RA/L = 5.0 × 10⁻⁷.')),
      h('Skill 2: Required Practical 5'),
      diagram(rp5Pic, 'RP5: vary the length between the clips, measure V and I, and plot R against L.'),
      p('**Method:** measure the diameter with a micrometer at several points along the wire and in different orientations, and take the mean. Connect the wire as shown and use the sliding contact to set lengths L (e.g. 0.10 m to 1.00 m) measured with a metre rule. For each L, record V and I and calculate R = V/I. Plot R against L: the gradient is ρ/A, so ρ = gradient × A.'),
      p('**Why plot a graph instead of using one reading:** the gradient averages many readings, and any constant extra resistance (from the clips and contact resistance) only shifts the line up, without changing the gradient. **Why keep the current small and switch off between readings:** current heats the wire, which raises its resistance and changes ρ.'),
      ex('Example 2.1: from the graph', 'In RP5 the gradient of R against L is 6.9 Ω m⁻¹ and the mean diameter is 0.30 mm. Find ρ.', ['A = π(0.15 × 10⁻³)² = 7.07 × 10⁻⁸ m²', 'ρ = gradient × A = 6.9 × 7.07 × 10⁻⁸'], '4.9 × 10⁻⁷ Ω m (constantan)'),
      watch('The diameter has the biggest percentage uncertainty: d is small, and A ∝ d² doubles its percentage uncertainty. Zero the micrometer first to remove any zero error.'),
      h('Skill 3: temperature, thermistors and superconductors'),
      diagram(tempPic, 'How resistance varies with temperature for three types of material.'),
      p('**Metals:** heating makes the lattice ions vibrate more, so free electrons collide more often and resistance rises. **NTC thermistors** are made of semiconductor; heating frees many more charge carriers, and this increase in the number of carriers outweighs the extra vibration, so resistance falls sharply. That large, predictable change makes thermistors ideal temperature sensors (in thermostats, fire alarms and car engines).'),
      p('**Superconductors:** below a critical temperature, some materials have exactly zero resistivity. Current then flows with no energy dissipated as heat. Applications include very strong electromagnets (MRI scanners, particle accelerators, maglev trains) and power cables that lose no energy. The drawback is cooling: many need liquid helium (about 4 K); "high-temperature" ceramics such as YBCO work below about 93 K, so cheaper liquid nitrogen (77 K) is enough.'),
      exercise('Exercise C · Resistivity', [
        q('A nichrome heater wire (ρ = 1.1 × 10⁻⁶ Ω m) has diameter 0.50 mm and resistance 20 Ω. Find its length.', 'L = RA/ρ = 20 × 1.96 × 10⁻⁷ ÷ 1.1 × 10⁻⁶ = 3.6 m'),
        q('A wire is stretched to twice its length with constant volume. By what factor does its resistance change?', 'L doubles and A halves, so R × 4', undefined, 'P'),
        q('Explain why the R–L graph in RP5 may not pass through the origin.', 'Contact resistance at the clips / resistance of the leads adds a constant; the gradient is unaffected', undefined, 'P'),
        q('Explain why the resistance of an NTC thermistor decreases as temperature increases.', 'More charge carriers are released as temperature rises; this outweighs increased lattice vibration', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe how the resistivity of a metal wire can be determined in the laboratory. [6]', 6, ['Micrometer to measure diameter at several places/orientations, mean taken (B1)', 'Calculate A = πd²/4 (B1)', 'Measure V and I for a range of lengths L using a metre rule; R = V/I (B1)', 'Plot R against L (B1)', 'Gradient = ρ/A so ρ = gradient × A (B1)', 'Low current / switch off between readings to avoid heating (B1)']),
      exam('State what is meant by a superconductor and give one application. [2]', 2, ['A material with zero resistivity at and below a critical temperature (B1)', 'e.g. strong electromagnets for MRI / power cables with no energy loss (B1)']),
      stretch('Why semiconductors behave differently', [p('In a metal the number of free electrons is fixed and huge, so only how often they collide changes with temperature. In a semiconductor, very few electrons are free at room temperature; heating gives more electrons enough energy to break free, and the number of carriers can rise exponentially. Resistance depends on both factors, and in semiconductors the number of carriers wins.')]),
      link('PMT\'s AQA Physics 3.5 notes on resistivity and the RP5 guide are on the Notes tab.')
    ],
    summary: ['ρ = RA/L (Ω m), a property of the material', 'R ∝ L, R ∝ 1/A; use radius in metres', 'RP5: micrometer for d, R = V/I for several L, ρ = gradient × A', 'Metals: R rises with T; NTC thermistor: R falls with T', 'Superconductor: zero resistivity at and below T꜀'],
    checks: [mcq('lc-prho-1', E3, 1, 'The unit of resistivity is…', ['Ω m', 'Ω m⁻¹', 'Ω', 'Ω m²'], 'ρ = RA/L: Ω × m² ÷ m.')],
    quiz: [
      num('lq-prho-1', E3, 2, 'Resistance (Ω) of 2.0 m of copper, diameter 0.40 mm, ρ = 1.7 × 10⁻⁸ Ω m?', 0.27, 0.01, 'ρL/A.'),
      mcq('lq-prho-2', E3, 2, 'In RP5, the gradient of R against L equals…', ['ρ/A', 'ρA', 'A/ρ', 'ρ'], 'R = (ρ/A)L.'),
      mcq('lq-prho-3', E3, 1, 'As temperature rises, an NTC thermistor\'s resistance…', ['decreases', 'increases', 'stays the same', 'becomes zero'], 'Negative temperature coefficient.'),
      mcq('lq-prho-4', E3, 2, 'A superconductor has zero resistivity…', ['at and below its critical temperature', 'above its critical temperature', 'at all temperatures', 'only at 0 K'], 'Critical temperature.'),
      short('lq-prho-5', E3, 2, 'Explain why the wire in RP5 should not carry a large current.', ['Current heats the wire', 'Temperature rise increases resistance / resistivity, giving an inaccurate value'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-circuits', topicId: E4, subject: 'physics', title: 'Circuits: series, parallel, power and conservation', minutes: 50, mode: 'learn',
    intro: 'Every circuit question rests on two conservation laws: charge and energy. This lesson covers resistors in series and parallel, combined circuits, electrical power and energy, and cells in series and parallel.',
    blocks: [
      spec('Resistors in series: R_T = R₁ + R₂ + R₃ + …; resistors in parallel: 1/R_T = 1/R₁ + 1/R₂ + 1/R₃ + … (3.5.1.4)', 'Energy and power equations: E = IVt; P = IV = I²R = V²/R', 'The relationship between currents, voltages and resistances in series and parallel circuits, including cells in series and identical cells in parallel', 'Conservation of charge and conservation of energy in dc circuits'),
      keyterms([['Conservation of charge', 'Total current into a junction equals total current out (Kirchhoff\'s first law).'], ['Conservation of energy', 'Around any closed loop, the sum of emfs equals the sum of pds (Kirchhoff\'s second law).'], ['Power P', 'Rate of energy transfer, P = IV; unit watt (W) = J s⁻¹.'], ['Equivalent resistance', 'The single resistance that would draw the same current from the same supply.']]),
      prior(['1/6 + 1/12 = ?', '1/4'], ['P = IV with 230 V and 10 A', '2300 W'], ['3 minutes in seconds', '180 s']),
      h('Skill 1: series and parallel rules'),
      table(['', 'Series', 'Parallel'], [['Current', 'Same through every component', 'Splits; branch currents add to the total'], ['pd', 'Shared; component pds add to the supply pd', 'Same across every branch'], ['Resistance', 'R_T = R₁ + R₂ + …', '1/R_T = 1/R₁ + 1/R₂ + …']]),
      p('**Why the rules hold:** in series there is only one path, so the same charge must flow through each component (conservation of charge), and each coulomb gives up some of its energy in each one, so the pds add (conservation of energy). In parallel each charge passes through only one branch, so the currents add, and every charge drops from the same start potential to the same end potential, so each branch has the same pd. Adding a parallel branch gives the charge another route, so the total resistance always falls, below the smallest single resistor.'),
      tryIt(num('lpcirc-1', E4, 1, 'Equivalent resistance (Ω) of 3 Ω and 6 Ω in parallel?', 2, 0.01, '1/R = 1/3 + 1/6 = 1/2.')),
      h('Skill 2: solving combined circuits'),
      diagram(circuitPic, 'Reduce the parallel pair, find the total current, then work back out to each branch.'),
      p('**Method:** (1) replace each parallel group by its equivalent resistance; (2) add series resistances to get the total; (3) I = V/R_T; (4) work back through the circuit using V = IR for each part, with the current splitting at junctions in inverse proportion to resistance. Check that branch currents add up and that pds round the loop add to the emf.'),
      ex('Example 2.1', 'A 9.0 V supply (no internal resistance) is connected to a 10 Ω resistor in series with a 20 Ω and a 30 Ω resistor in parallel. Find the current from the supply and the pd across the parallel pair.', ['Parallel: 20 × 30 ÷ (20 + 30) = 12 Ω (product over sum, for two resistors)', 'Total: 10 + 12 = 22 Ω', 'I = 9.0 ÷ 22 = 0.41 A', 'pd across pair = 0.409 × 12 = 4.9 V'], '0.41 A; 4.9 V'),
      mistake('Product over sum only works for two resistors at a time. For three, use 1/R_T = 1/R₁ + 1/R₂ + 1/R₃, and remember to take the reciprocal at the end.'),
      h('Skill 3: power and energy'),
      f('P = IV = I²R = V²/R        E = Pt = IVt'),
      p('**Where the forms come from:** P = IV because V is energy per coulomb and I is coulombs per second, so IV is energy per second. Substituting V = IR gives I²R; substituting I = V/R gives V²/R. Choose the form that uses the quantities you know: I²R when the current is shared (series), V²/R when the pd is shared (parallel).'),
      ex('Example 3.1', 'A 2.3 kW kettle runs from 230 V for 3.0 minutes. Find the current, its resistance, and the energy transferred.', ['I = P/V = 2300 ÷ 230 = 10 A', 'R = V/I = 23 Ω (or V²/P)', 'E = Pt = 2300 × 180'], '10 A; 23 Ω; 4.14 × 10⁵ J'),
      h('Skill 4: cells in series and parallel'),
      p('**In series**, emfs add (taking direction into account) and internal resistances add: three 1.5 V cells each of internal resistance 0.20 Ω give 4.5 V with 0.60 Ω. **Identical cells in parallel** give the same emf as one cell, but the internal resistance is divided by the number of cells, and each cell supplies only part of the current, so they last longer.'),
      ex('Example 4.1', 'Three 1.5 V cells, each with internal resistance 0.20 Ω, are connected in series to a 4.0 Ω resistor. Find the current and the pd across the resistor.', ['Total emf 4.5 V; total internal resistance 0.60 Ω', 'I = ε/(R + r) = 4.5 ÷ 4.6', 'V = IR = 0.978 × 4.0'], '0.98 A; 3.9 V'),
      exercise('Exercise D · Circuits', [
        q('Three 6.0 Ω resistors are in parallel. Find the equivalent resistance.', '2.0 Ω'),
        q('A 12 Ω and a 4 Ω resistor are in parallel across 6.0 V. Find the current in each and the total.', '0.50 A, 1.5 A; 2.0 A'),
        q('A 60 W lamp operates at 12 V. Find the current and the energy used in 15 minutes.', '5.0 A; 54 kJ'),
        q('A heater dissipates 1.0 kW at 230 V. What power does it dissipate at 115 V (same resistance)?', 'P ∝ V², so 250 W', undefined, 'P'),
        q('Explain, using conservation laws, why the pds across parallel branches are equal.', 'Energy conservation: each coulomb goes from the same start point to the same end point, so transfers the same energy per coulomb in each branch', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A 4.0 Ω resistor is in series with a 6.0 Ω and a 12 Ω resistor in parallel, connected to a 12 V supply of negligible internal resistance. Calculate the current in the 12 Ω resistor. [3]', 3, ['Parallel combination = 4.0 Ω; total = 8.0 Ω (C1)', 'Supply current = 1.5 A; pd across parallel = 6.0 V (C1)', 'I = 6.0 ÷ 12 = 0.50 A (A1)']),
      exam('State Kirchhoff\'s first law and explain which conservation law it follows from. [2]', 2, ['The sum of currents into a junction equals the sum of currents out (B1)', 'Conservation of charge (B1)']),
      stretch('Why 1/R adds in parallel', [p('In parallel the pd V is common and I_T = I₁ + I₂. Dividing by V gives I_T/V = I₁/V + I₂/V, so 1/R_T = 1/R₁ + 1/R₂. In other words, conductance (1/R) adds in parallel just as resistance adds in series.')]),
      link('PMT\'s AQA Physics 3.5 notes on circuits are on the Notes tab.')
    ],
    summary: ['Series: same I, pds add, R_T = ΣR', 'Parallel: same V, currents add, 1/R_T = Σ1/R', 'Kirchhoff 1 (charge), Kirchhoff 2 (energy)', 'P = IV = I²R = V²/R; E = IVt', 'Cells in series: emfs and r add; identical in parallel: same emf, r/n'],
    checks: [mcq('lc-pcirc-1', E4, 1, 'Adding another resistor in parallel makes the total resistance…', ['decrease', 'increase', 'stay the same', 'become infinite'], 'Extra path for charge.')],
    quiz: [
      num('lq-pcirc-1', E4, 2, 'Total resistance (Ω): 4 Ω in series with (6 Ω ∥ 12 Ω)?', 8, 0.01, '4 + 4.'),
      num('lq-pcirc-2', E4, 1, 'Current (A) drawn by a 2.3 kW kettle at 230 V?', 10, 0.01, 'P/V.'),
      num('lq-pcirc-3', E4, 2, 'Energy (kJ) used by a 2.3 kW kettle in 3.0 minutes?', 414, 1, 'Pt.'),
      mcq('lq-pcirc-4', E4, 2, 'Kirchhoff\'s second law is a consequence of conservation of…', ['energy', 'charge', 'momentum', 'mass'], 'Sum of emfs = sum of pds.'),
      short('lq-pcirc-5', E4, 2, 'Explain why the current is the same at all points in a series circuit.', ['Only one path for the charge', 'Charge is conserved so the same charge per second passes every point'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-potdivider', topicId: E5, subject: 'physics', title: 'Potential dividers and sensor circuits', minutes: 35, mode: 'learn',
    intro: 'A potential divider splits a supply pd in a chosen ratio. This lesson covers the divider equation, why it works, potentiometers giving a variable output, and sensor circuits with thermistors and LDRs.',
    blocks: [
      spec('The potential divider used to supply constant or variable potential difference from a power supply (3.5.1.5)', 'The use of the potentiometer as a measuring instrument is not required', 'Examples should include the use of variable resistors, thermistors, and light dependent resistors (LDR) in the potential divider'),
      keyterms([['Potential divider', 'Two (or more) resistors in series across a supply; the pd is shared in the ratio of their resistances.'], ['Potentiometer', 'A variable resistor with a sliding contact used as a continuously variable potential divider.'], ['LDR', 'Light-dependent resistor: resistance falls as light intensity increases.']]),
      prior(['In series, how is pd shared?', 'In proportion to resistance'], ['9 × 1/3 = ?', '3'], ['NTC thermistor: what happens to R when heated?', 'It falls']),
      h('Skill 1: the divider equation'),
      diagram(dividerPic, 'Left: a fixed divider. Right: a temperature sensor using an NTC thermistor.'),
      f('V_out = V_in × R₂ / (R₁ + R₂)        V₁ / V₂ = R₁ / R₂'),
      p('**Why it works:** the same current I = V_in/(R₁ + R₂) flows through both resistors because they are in series. The pd across R₂ is IR₂ = V_in × R₂/(R₁ + R₂). So the bigger resistor always gets the bigger share of the pd. Only the ratio of resistances matters, not their actual values.'),
      ex('Example 1.1', 'A 9.0 V supply is connected across R₁ = 2.0 kΩ and R₂ = 1.0 kΩ in series. Find V_out across R₂.', ['V_out = 9.0 × 1.0 ÷ (2.0 + 1.0)', 'R₂ has one third of the total resistance, so it gets one third of the pd'], '3.0 V'),
      tryIt(num('lpdiv-1', E5, 1, 'V_in = 12 V, R₁ = 3 kΩ, R₂ = 1 kΩ. V_out across R₂ (V)?', 3, 0.01, '12 × 1/4.')),
      h('Skill 2: variable output with a potentiometer'),
      p('A potentiometer has a resistance track with a sliding contact. Moving the contact changes the ratio of the two parts of the track, so the output can be set anywhere from 0 V to V_in. This is why a potentiometer is used, instead of a simple variable resistor in series, when an I–V characteristic must start from exactly 0 V.'),
      h('Skill 3: sensor circuits'),
      p('Replace one resistor with a thermistor or LDR and V_out depends on temperature or light. **Reasoning chain for the thermistor circuit on the right:** temperature rises → thermistor resistance falls → it takes a smaller share of the pd → V_out across the thermistor falls (and the pd across the fixed resistor rises). Swap the positions to make V_out rise with temperature instead.'),
      ex('Example 3.1: thermistor sensor', 'A 12 V supply, a fixed 4.7 kΩ resistor and a thermistor are in series; V_out is across the thermistor. Find V_out at 25 °C (thermistor 10 kΩ) and when hot (2.0 kΩ).', ['At 25 °C: V_out = 12 × 10 ÷ (4.7 + 10) = 8.2 V', 'Hot: V_out = 12 × 2.0 ÷ (4.7 + 2.0) = 3.6 V', 'Lower resistance when hot, so a smaller share of the pd'], '8.2 V; 3.6 V'),
      ex('Example 3.2: LDR night light', 'An LDR (100 kΩ dark, 1.0 kΩ bright) is in series with a 10 kΩ resistor across 6.0 V. Find V across the LDR in the dark and in bright light.', ['Dark: 6.0 × 100 ÷ 110 = 5.5 V', 'Bright: 6.0 × 1.0 ÷ 11 = 0.55 V', 'A high V_out in the dark can switch a lamp on'], '5.5 V dark; 0.55 V bright'),
      mistake('Connecting a voltmeter or other load across R₂ puts a resistance in parallel with it, lowering the resistance of that part and therefore V_out. Two 10 kΩ resistors on 12 V give 6.0 V, but a 10 kΩ voltmeter across one gives only 4.0 V.'),
      exercise('Exercise E · Potential dividers', [
        q('V_in = 5.0 V, R₁ = 1.5 kΩ, R₂ = 3.5 kΩ. Find V_out across R₂.', '3.5 V'),
        q('What value of R₂ with R₁ = 2.2 kΩ gives V_out = 3.0 V from 9.0 V?', 'V₂/V₁ = 3/6 so R₂ = 1.1 kΩ'),
        q('Two 10 kΩ resistors are across 12 V. A 10 kΩ voltmeter is connected across one. What does it read?', 'Parallel 5 kΩ; 12 × 5/15 = 4.0 V', undefined, 'P'),
        q('Design a circuit whose output rises when it gets dark. Explain how it works.', 'LDR as R₂ (output across LDR) with fixed R₁: dark → LDR resistance rises → larger share of pd → V_out rises', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A potential divider has a fixed resistor and an NTC thermistor; V_out is across the fixed resistor. Explain what happens to V_out as the temperature increases. [3]', 3, ['Thermistor resistance decreases (B1)', 'Fixed resistor now has a larger share of the total resistance (B1)', 'So V_out increases (B1)']),
      exam('Calculate the output of a potential divider with R₁ = 2.0 kΩ, R₂ = 1.0 kΩ and V_in = 9.0 V, with V_out across R₂. [1]', 1, ['3.0 V (B1)']),
      stretch('Choosing the fixed resistor', [p('A sensor circuit is most sensitive when the fixed resistor roughly equals the sensor\'s resistance in the middle of the range being measured. Then a small change in sensor resistance gives the largest change in V_out. That is why thermostats often pair a 10 kΩ (at 25 °C) thermistor with a 10 kΩ fixed resistor.')]),
      link('PMT\'s AQA Physics 3.5 notes on potential dividers are on the Notes tab.')
    ],
    summary: ['V_out = V_in × R₂/(R₁ + R₂); pd shared in ratio of resistance', 'Potentiometer: variable output from 0 to V_in', 'Thermistor: hotter → lower R → smaller share of pd', 'LDR: brighter → lower R → smaller share of pd', 'A load across the output lowers V_out'],
    checks: [mcq('lc-pdiv-1', E5, 2, 'In a divider, the output across an LDR in brighter light…', ['decreases', 'increases', 'stays the same', 'becomes V_in'], 'Lower resistance, smaller share.')],
    quiz: [
      num('lq-pdiv-1', E5, 1, 'V_in = 9.0 V, R₁ = 2.0 kΩ, R₂ = 1.0 kΩ: V_out across R₂ (V)?', 3, 0.01, '9 × 1/3.'),
      num('lq-pdiv-2', E5, 2, '12 V, fixed 4.7 kΩ, thermistor 10 kΩ: V across thermistor (V)?', 8.2, 0.1, '12 × 10/14.7.'),
      mcq('lq-pdiv-3', E5, 2, 'A potentiometer is used instead of a series variable resistor because it…', ['can give an output down to 0 V', 'has lower resistance', 'uses less power', 'measures current'], 'Full range.'),
      num('lq-pdiv-4', E5, 3, 'Two 10 kΩ resistors across 12 V; 10 kΩ voltmeter across one. Reading (V)?', 4, 0.01, '12 × 5/15.'),
      short('lq-pdiv-5', E5, 3, 'Explain why the output of a thermistor divider (output across thermistor) falls as temperature rises.', ['Thermistor resistance falls as temperature rises', 'It has a smaller share of total resistance, so a smaller share of the pd'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-emf', topicId: E6, subject: 'physics', title: 'EMF and internal resistance (Required Practical 6)', minutes: 45, mode: 'learn',
    intro: 'Real cells waste some energy inside themselves. This lesson covers emf, internal resistance, terminal pd and lost volts, the equation ε = I(R + r), and Required Practical 6, finding ε and r from a graph.',
    blocks: [
      spec('ε = E/Q; ε = I(R + r) (3.5.1.6)', 'Terminal pd; emf', 'Students will be expected to understand and perform calculations for circuits in which the internal resistance of the supply is not negligible', 'Required practical 6: investigation of the emf and internal resistance of electric cells and batteries by measuring the variation of the terminal pd of the cell with current in it'),
      keyterms([['EMF ε', 'Energy transferred to electrical energy per unit charge by the source, ε = E/Q (V).'], ['Internal resistance r', 'Resistance inside the source, which dissipates energy as heat.'], ['Terminal pd V', 'The pd across the terminals of the source, V = IR = ε − Ir.'], ['Lost volts', 'Ir: energy per coulomb wasted inside the source.']]),
      prior(['y = mx + c: what is c?', 'The y-intercept'], ['I = V/R with 1.5 V and 3.0 Ω', '0.50 A'], ['Total resistance of R and r in series', 'R + r']),
      h('Skill 1: emf and terminal pd'),
      diagram(emfPic, 'A real cell is an ideal emf in series with an internal resistance.'),
      f('ε = I(R + r)        V = ε − Ir'),
      p('**Why there are lost volts:** emf is the energy given to each coulomb by the chemical reaction. Some of that energy is used getting the charge through the cell itself, because the cell has internal resistance r. That energy per coulomb, Ir, is "lost" as heat inside the cell, so only V = ε − Ir is available at the terminals. When no current flows (I = 0), V = ε, which is why a high-resistance voltmeter across an open-circuit cell reads close to its emf.'),
      ex('Example 1.1', 'A cell of emf 1.5 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. Find the current, terminal pd and lost volts.', ['I = ε/(R + r) = 1.5 ÷ 3.0 = 0.50 A', 'V = IR = 0.50 × 2.5 = 1.25 V', 'Lost volts = Ir = 0.25 V (check: 1.25 + 0.25 = 1.5)'], '0.50 A; 1.25 V; 0.25 V'),
      tryIt(num('lpemf-1', E6, 2, 'A 1.5 V, 0.50 Ω cell is short-circuited. Current (A)?', 3, 0.01, 'I = ε/r.')),
      mistake('Emf is not a force, and it is not the same as terminal pd. Terminal pd is always less than emf when current flows (if the cell is supplying energy).'),
      p('**Why it matters:** a car battery must have very low internal resistance (about 0.01 Ω) to supply hundreds of amps to the starter motor. A high-voltage supply has a very high internal resistance deliberately, so that if someone touches it, the current is limited to a safe value.'),
      h('Skill 2: Required Practical 6'),
      diagram(rp6Pic, 'Plotting terminal pd against current gives a straight line: intercept ε, gradient −r.'),
      p('**Method:** connect the cell in series with an ammeter, a variable resistor, a small protective resistor and a switch, with a voltmeter across the cell\'s terminals. Change the variable resistance to get a range of currents, recording V and I each time. Plot V against I. Rearranging ε = I(R + r) gives V = −rI + ε, the form y = mx + c: the y-intercept is ε and the gradient is −r.'),
      p('**Why open the switch between readings:** current warms the cell, and both ε and r change with temperature. Keeping the switch closed only while reading keeps conditions steady. **Why a protective resistor:** at very low variable resistance the current could be large enough to damage the cell or heat it.'),
      ex('Example 2.1: from the graph', 'An RP6 graph of V against I has y-intercept 1.58 V and passes through (1.0 A, 0.73 V). Find ε and r.', ['ε = intercept = 1.58 V', 'Gradient = (0.73 − 1.58) ÷ 1.0 = −0.85 V A⁻¹', 'r = −gradient'], 'ε = 1.58 V; r = 0.85 Ω'),
      watch('A voltmeter connected directly across a cell with nothing else reads slightly less than ε, because a real voltmeter draws a tiny current. The graph method avoids relying on a single reading.'),
      exercise('Exercise F · EMF and internal resistance', [
        q('A battery of emf 9.0 V has terminal pd 8.4 V when delivering 0.30 A. Find r.', 'Lost volts 0.6 V; r = 2.0 Ω'),
        q('A cell (ε = 2.0 V, r = 0.40 Ω) supplies 1.5 A. Find the terminal pd and the power wasted inside.', 'V = 1.4 V; I²r = 0.90 W'),
        q('Show that the power delivered to R is greatest when R = r, and find it for ε = 1.5 V, r = 0.50 Ω.', 'P = ε²R/(R + r)², maximum at R = r; P = ε²/4r = 1.125 W', undefined, 'P'),
        q('Explain why the headlights of a car dim when the starter motor is operated.', 'Starter draws a very large current, so lost volts Ir are large and terminal pd falls', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain what is meant by the emf of a cell. [1]', 1, ['Energy transferred (to electrical) per unit charge passing through the cell (B1)']),
      exam('A cell of emf 1.5 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. Calculate the terminal pd. [2]', 2, ['I = 1.5 ÷ 3.0 = 0.50 A (C1)', 'V = 0.50 × 2.5 = 1.25 V (A1)']),
      exam('Describe how to determine the emf and internal resistance of a cell experimentally. [4]', 4, ['Circuit: cell, ammeter, variable resistor in series; voltmeter across cell (B1)', 'Vary resistance and record V and I for several values (B1)', 'Plot V against I (B1)', 'ε = y-intercept; r = −gradient (B1)']),
      stretch('Maximum power transfer', [p('The power delivered to the external resistor is P = ε²R/(R + r)². Differentiating and setting dP/dR = 0 shows the maximum is at R = r, when P = ε²/4r. At this point the efficiency is only 50%, because as much energy is wasted in r as is delivered to R, so matching is used in signal circuits (aerials, amplifiers), not in power supplies.')]),
      link('PMT\'s AQA Physics 3.5 notes on emf and the RP6 guide are on the Notes tab.')
    ],
    summary: ['ε = E/Q: energy given per coulomb by the source', 'ε = I(R + r); terminal pd V = ε − Ir', 'Lost volts Ir: energy per coulomb dissipated in the cell', 'RP6: plot V against I; intercept ε, gradient −r', 'Short-circuit current = ε/r; max power to R when R = r'],
    checks: [mcq('lc-pemf-1', E6, 2, 'On a graph of terminal pd against current, the gradient is…', ['−r', 'ε', 'r', 'R'], 'V = −rI + ε.')],
    quiz: [
      num('lq-pemf-1', E6, 2, 'ε = 1.5 V, r = 0.50 Ω, R = 2.5 Ω. Terminal pd (V)?', 1.25, 0.01, 'I = 0.5 A; V = IR.'),
      num('lq-pemf-2', E6, 2, 'ε = 9.0 V, V = 8.4 V at 0.30 A. Internal resistance (Ω)?', 2, 0.01, '0.6/0.3.'),
      mcq('lq-pemf-3', E6, 1, 'When no current flows, the terminal pd equals…', ['the emf', 'zero', 'the lost volts', 'Ir'], 'No lost volts.'),
      mcq('lq-pemf-4', E6, 2, 'In RP6, the switch is opened between readings to…', ['stop the cell warming and r changing', 'reset the ammeter', 'increase the emf', 'measure the lost volts'], 'Temperature affects r.'),
      short('lq-pemf-5', E6, 2, 'Explain why the terminal pd of a cell is less than its emf when it supplies a current.', ['The cell has internal resistance', 'Some energy per coulomb (Ir, lost volts) is dissipated inside the cell'], 'Two points.', 2)
    ]
  }
]
