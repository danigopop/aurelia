import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// AQA 7408 section 3.1 (measurements and their errors): SI units and prefixes, limitations of measurements
// (errors and uncertainties), estimation. All numbers checked with Python.

const T1 = 'physics-measure-1', T2 = 'physics-measure-2', T3 = 'physics-measure-3'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const prefixLadder = (() => {
  const pre: [string, string, number][] = [['f', 'femto', -15], ['p', 'pico', -12], ['n', 'nano', -9], ['μ', 'micro', -6], ['m', 'milli', -3], ['', '(none)', 0], ['k', 'kilo', 3], ['M', 'mega', 6], ['G', 'giga', 9], ['T', 'tera', 12]]
  const X = (e: number) => 40 + ((e + 15) / 27) * 560
  return svg(640, 170, [
    arrow(30, 70, 615, 70, { width: 1.4 }),
    ...pre.map(([s, n, e], i) => line(X(e), 62, X(e), 78) + text(X(e), 54, s || '1', { size: 13, weight: 700, color: e < 0 ? col.blue : e > 0 ? col.purple : col.gold }) +
      lbl(X(e), 96, `10${e === 0 ? '⁰' : e.toString().replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d])}`, undefined, 'middle', 10) + lbl(X(e), i % 2 ? 128 : 114, n, undefined, 'middle', 9.5)),
    lbl(320, 22, 'Each prefix is a power of ten, in steps of ×1000. Also know c (centi) = 10⁻².', undefined, 'middle', 11),
    lbl(320, 156, 'e.g.  450 nm = 4.50 × 10⁻⁷ m   ·   3.2 MΩ = 3.2 × 10⁶ Ω', col.gold, 'middle', 11)
  ].join(''))
})()

const voltTree = svg(640, 220, [
  box(250, 10, 140, 36, 'V = W / A', { color: col.gold }),
  arrow(290, 46, 200, 84), arrow(350, 46, 440, 84),
  box(120, 86, 160, 36, 'W = J s⁻¹', { color: col.blue }), box(380, 86, 120, 36, 'A (base)', { color: col.purple }),
  arrow(200, 122, 200, 150),
  box(90, 152, 220, 36, 'J = N m = kg m² s⁻²', { color: col.blue }),
  lbl(330, 172, 'so W = kg m² s⁻³', undefined, 'start', 11),
  lbl(470, 150, 'V = kg m² s⁻³ A⁻¹', col.gold, 'middle', 13),
  lbl(320, 210, 'Break a derived unit down using a defining equation at each step until only base units remain.', undefined, 'middle', 10.5)
].join(''))

const targets = (() => {
  const board = (cx: number, title: string, pts: [number, number][], c: string) =>
    circle(cx, 90, 52, { color: col.faint, opacity: 0.4 }) + circle(cx, 90, 32, { color: col.faint, opacity: 0.4 }) + circle(cx, 90, 10, { color: col.gold, opacity: 0.8 }) +
    pts.map(([dx, dy]) => circle(cx + dx, 90 + dy, 4, { fill: c, color: c })).join('') + lbl(cx, 168, title, undefined, 'middle', 10.5)
  return svg(640, 190, [
    board(80, 'accurate + precise', [[2, -3], [-3, 2], [3, 3], [-2, -2], [1, 1]], col.green),
    board(240, 'precise, not accurate', [[28, -26], [32, -22], [26, -20], [30, -28], [34, -24]], col.blue),
    board(400, 'accurate (on average), not precise', [[-30, 10], [25, -28], [10, 34], [-18, -30], [20, 22]], col.purple),
    board(560, 'neither', [[30, 30], [-10, 40], [40, 5], [20, 44], [44, 28]], col.rose),
    lbl(320, 18, 'Precise: readings close to each other. Accurate: close to the true value (the centre).', undefined, 'middle', 11)
  ].join(''))
})()

const gradBars = (() => {
  const X = (x: number) => 60 + x * 50, Y = (y: number) => 220 - y * 13
  const data: [number, number][] = [[1, 2.5], [2, 4.7], [3, 7.4], [4, 9.5], [5, 12.2], [6, 14.3]]
  return svg(640, 250, [
    arrow(60, 220, 400, 220, { width: 1.2, opacity: 0.6 }), arrow(60, 220, 60, 10, { width: 1.2, opacity: 0.6 }),
    ...data.map(([x, y]) => line(X(x), Y(y + 0.6), X(x), Y(y - 0.6), { color: col.blue }) + line(X(x) - 4, Y(y + 0.6), X(x) + 4, Y(y + 0.6), { color: col.blue }) + line(X(x) - 4, Y(y - 0.6), X(x) + 4, Y(y - 0.6), { color: col.blue }) + circle(X(x), Y(y), 3, { fill: col.blue, color: col.blue })),
    line(X(0.6), Y(0.6 * 2.4 + 0.1), X(6.4), Y(6.4 * 2.4 + 0.1), { color: col.gold, width: 2 }),
    line(X(0.8), Y(0.8 * 2.25 + 1.2), X(6.4), Y(6.4 * 2.25 + 1.2), { color: col.rose, dash: '6 4', width: 1.6 }),
    lbl(400, 236, 'x', undefined, 'end', 11), lbl(70, 18, 'y', undefined, 'start', 11),
    lbl(420, 50, 'Best-fit line (gold): gradient 2.40', col.gold, 'start', 11),
    lbl(420, 72, 'Worst acceptable line (dashed):', col.rose, 'start', 11), lbl(420, 88, 'steepest or shallowest line that', undefined, 'start', 10.5), lbl(420, 104, 'still passes through every error bar.', undefined, 'start', 10.5), lbl(420, 120, 'Gradient 2.25', col.rose, 'start', 11),
    lbl(420, 152, '% uncertainty in gradient', undefined, 'start', 11), lbl(420, 170, '= |2.40 − 2.25| / 2.40 × 100', undefined, 'start', 11), lbl(420, 188, '≈ 6%', col.gold, 'start', 12)
  ].join(''))
})()

const zeroError = (() => {
  const X = (x: number) => 60 + x * 55, Y = (y: number) => 200 - y * 30
  return svg(640, 230, [
    arrow(60, 200, 400, 200, { width: 1.2, opacity: 0.6 }), arrow(60, 200, 60, 10, { width: 1.2, opacity: 0.6 }),
    line(X(0), Y(0), X(5.8), Y(5.8), { color: col.green, width: 2 }), line(X(0), Y(0.8), X(5.8), Y(6.6), { color: col.rose, width: 2, dash: '6 4' }),
    lbl(X(5.8) + 4, Y(5.8) + 4, 'true', col.green, 'start', 10.5), lbl(X(0.1) + 4, Y(2.7), 'with zero error', col.rose, 'start', 10.5),
    lbl(68, Y(0.8) + 4, 'intercept', col.rose, 'start', 10),
    lbl(400, 216, 'x', undefined, 'end', 11),
    lbl(420, 50, 'Systematic error (e.g. a zero error)', col.rose, 'start', 11), lbl(420, 70, 'shifts EVERY reading the same way.', undefined, 'start', 10.5),
    lbl(420, 96, 'The gradient is unchanged, but the', undefined, 'start', 10.5), lbl(420, 112, 'line no longer passes through 0.', undefined, 'start', 10.5),
    lbl(420, 140, 'Repeating does NOT remove it.', col.gold, 'start', 11), lbl(420, 158, 'Fix: recalibrate / zero the meter,', undefined, 'start', 10.5), lbl(420, 174, 'or use the gradient instead.', undefined, 'start', 10.5)
  ].join(''))
})()

const magnitudeScale = (() => {
  const items: [number, string][] = [[-15, 'nucleus'], [-10, 'atom'], [-8, 'virus'], [-5, 'cell'], [0, 'person (1.7 m)'], [3, 'town'], [7, 'Earth'], [11, 'Earth–Sun'], [16, 'light year'], [21, 'galaxy']]
  const X = (e: number) => 40 + ((e + 16) / 38) * 560
  return svg(640, 150, [
    arrow(30, 70, 615, 70, { width: 1.4 }),
    ...items.map(([e, n], i) => line(X(e), 64, X(e), 76) + lbl(X(e), 56, `10${e.toString().replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d])}`, col.blue, 'middle', 10) + lbl(X(e), i % 2 ? 108 : 94, n, undefined, 'middle', 10)),
    lbl(320, 22, 'Sizes in metres, on a scale where each step multiplies by 10', undefined, 'middle', 11),
    lbl(320, 136, 'Order of magnitude = the nearest power of ten', col.gold, 'middle', 11)
  ].join(''))
})()

export const physicsMeasureLessons: Lesson[] = [
  {
    id: 'l-phys-si', topicId: T1, subject: 'physics', title: 'SI units, derived units and prefixes', minutes: 45, mode: 'revise',
    intro: 'The six SI base units AQA requires, how every other unit is built from them, checking an equation is homogeneous, all the prefixes from femto to tera, and the unit conversions that cost marks (kWh, eV, mm², cm³). Every conversion is shown step by step.',
    blocks: [
      spec(
        'Fundamental (base) units: mass kg, length m, time s, amount of substance mol, temperature K, electric current A (3.1.1)',
        'Use of SI prefixes T, G, M, k, c, m, μ, n, p, f; derived SI units; convert between units, e.g. J and eV, J and kWh (3.1.1)'
      ),
      keyterms([
        ['Base unit', 'One of the six units everything else is defined from: kg, m, s, A, K, mol.'],
        ['Derived unit', 'A unit made by combining base units, e.g. N = kg m s⁻².'],
        ['Homogeneous equation', 'Both sides have the same base units, so the equation could be correct.'],
        ['Prefix', 'A symbol that multiplies a unit by a power of ten, e.g. k = 10³.']
      ]),
      prior(['Write 0.00045 in standard form', '4.5 × 10⁻⁴'], ['What is F = ma in words?', 'Force = mass × acceleration'], ['Units of acceleration', 'm s⁻²']),

      h('Skill 1: base and derived units'),
      table(['Quantity', 'Base unit', 'Symbol'], [['Mass', 'kilogram', 'kg'], ['Length', 'metre', 'm'], ['Time', 'second', 's'], ['Electric current', 'ampere', 'A'], ['Temperature', 'kelvin', 'K'], ['Amount of substance', 'mole', 'mol']]),
      p('**Why only six:** every other quantity is defined by an equation linking it to these. So its unit follows from the equation. Force is defined by F = ma, so 1 N = 1 kg × 1 m s⁻² = 1 kg m s⁻².'),
      table(['Derived unit', 'From', 'Base units'], [
        ['newton N', 'F = ma', 'kg m s⁻²'],
        ['joule J', 'W = Fs', 'kg m² s⁻²'],
        ['watt W', 'P = E/t', 'kg m² s⁻³'],
        ['pascal Pa', 'p = F/A', 'kg m⁻¹ s⁻²'],
        ['coulomb C', 'Q = It', 'A s'],
        ['volt V', 'V = W/Q = P/I', 'kg m² s⁻³ A⁻¹'],
        ['ohm Ω', 'R = V/I', 'kg m² s⁻³ A⁻²']
      ]),
      diagram(voltTree, 'Reducing the volt to base units, one defining equation at a time.'),
      ex('Example 1.1: checking homogeneity', 'Show that the equation v² = u² + 2as is homogeneous.',
        ['v² and u²: (m s⁻¹)² = m² s⁻²', '2as: 2 has no unit; (m s⁻²)(m) = m² s⁻²', 'Every term has units m² s⁻²'],
        'Homogeneous (all terms m² s⁻²)'),
      watch('Homogeneous does not mean correct. E = ½mv² and E = mv² have the same units; the ½ is a pure number that units cannot detect.'),

      h('Skill 2: prefixes and conversions'),
      diagram(prefixLadder, 'The prefixes you must know. Each step along the line is a factor of 1000.'),
      ex('Example 2.1: area and volume prefixes', 'Convert (a) 3.0 mm² to m² (b) 1.0 g cm⁻³ to kg m⁻³.',
        ['(a) 1 mm = 10⁻³ m, so 1 mm² = (10⁻³ m)² = 10⁻⁶ m²', '3.0 mm² = 3.0 × 10⁻⁶ m²', '(b) 1 g = 10⁻³ kg; 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³', '1.0 g cm⁻³ = 10⁻³ kg / 10⁻⁶ m³ = 10³ kg m⁻³'],
        '3.0 × 10⁻⁶ m²; 1000 kg m⁻³'),
      mistake('Squaring and cubing the prefix is the classic error. A wire of diameter 0.32 mm has cross-section area π(0.16 × 10⁻³)² m², not π(0.16)² × 10⁻³.'),
      ex('Example 2.2: energy units', 'Convert (a) 5.2 kWh to joules (b) 2.0 MeV to joules.',
        ['(a) 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J', '5.2 × 3.6 × 10⁶ = 1.872 × 10⁷ J', '(b) 1 eV = 1.60 × 10⁻¹⁹ J (the energy an electron gains through 1 V)', '2.0 × 10⁶ × 1.60 × 10⁻¹⁹ = 3.2 × 10⁻¹³ J'],
        '1.87 × 10⁷ J; 3.2 × 10⁻¹³ J'),
      tryIt(mcq('lpsi-1', T1, 2, '450 nm in metres is…', ['4.50 × 10⁻⁷ m', '4.50 × 10⁻⁹ m', '4.50 × 10⁻⁶ m', '4.50 × 10⁻¹¹ m'], '450 × 10⁻⁹ = 4.5 × 10⁻⁷.')),
      exercise('Exercise A · Units and prefixes', [
        q('Express the joule in SI base units.', 'kg m² s⁻²'),
        q('Convert (a) 6.4 μC to C (b) 250 MHz to Hz (c) 0.75 GW to W.', ['6.4 × 10⁻⁶ C', '2.5 × 10⁸ Hz', '7.5 × 10⁸ W']),
        q('Show that the Young modulus (stress/strain) has the same base units as pressure.', 'Strain has no units, so E has units of stress = N m⁻² = kg m⁻¹ s⁻²'),
        q('Show that P = I²R is homogeneous.', 'I²R: A² × kg m² s⁻³ A⁻² = kg m² s⁻³ = W', undefined, 'P'),
        q('A kettle uses 2.4 kW for 3 minutes. How many kWh is that, and how many joules?', '2.4 × 0.05 = 0.12 kWh = 4.32 × 10⁵ J', undefined, 'P'),
        q('The drag force on a sphere is F = kηrv, where η is viscosity and k is a number. Find the base units of η.', 'η = F/(rv): kg m s⁻² / (m × m s⁻¹) = kg m⁻¹ s⁻¹', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Which of the following is equivalent to the volt?\nA  J C\nB  kg m² s⁻³ A⁻¹\nC  W A\nD  kg m s⁻² A⁻¹', 1,
        ['B (B1): V = W/A = kg m² s⁻³ / A'],
        'Work from a defining equation you trust (V = P/I) rather than trying to recognise the answer.'),
      exam('The speed v of a wave on a stretched string depends on the tension T and the mass per unit length μ, according to v = √(T/μ).\n(a) Show that this equation is homogeneous. [2]\n(b) A student suggests v = T/μ. Explain why this cannot be correct. [1]', 3,
        ['(a) T/μ: kg m s⁻² / kg m⁻¹ = m² s⁻² (M1)', '(a) √(m² s⁻²) = m s⁻¹, the units of v (A1)', '(b) T/μ has units m² s⁻², not m s⁻¹, so it is not homogeneous (B1)']),
      link('PMT\'s AQA Physics 3.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Six base units: kg, m, s, A, K, mol', 'Derived units come from defining equations (N = kg m s⁻², J = kg m² s⁻², V = kg m² s⁻³ A⁻¹)', 'Homogeneous = same base units on both sides; it cannot detect pure numbers', 'Prefixes f p n μ m c k M G T; square or cube the prefix for areas and volumes', '1 kWh = 3.6 × 10⁶ J; 1 eV = 1.60 × 10⁻¹⁹ J'],
    checks: [mcq('lc-psi-1', T1, 1, 'Which is NOT an SI base unit?', ['newton', 'kelvin', 'ampere', 'mole'], 'The newton is derived: kg m s⁻².')],
    quiz: [
      mcq('lq-psi-1', T1, 1, 'The base units of force are…', ['kg m s⁻²', 'kg m² s⁻²', 'kg m s⁻¹', 'kg s⁻²'], 'F = ma.'),
      mcq('lq-psi-2', T1, 2, '1 cm³ in m³ is…', ['10⁻⁶', '10⁻²', '10⁻³', '10⁻⁹'], '(10⁻²)³.'),
      num('lq-psi-3', T1, 2, 'How many joules in 1 kWh? (give in units of 10⁶ J)', 3.6, 0.01, '1000 × 3600.'),
      mcq('lq-psi-4', T1, 2, 'The pascal in base units is…', ['kg m⁻¹ s⁻²', 'kg m s⁻²', 'kg m² s⁻²', 'kg m⁻² s⁻²'], 'N/m² = kg m s⁻² / m².'),
      short('lq-psi-5', T1, 2, 'Show that E = mc² is homogeneous.', ['mc²: kg × (m s⁻¹)² = kg m² s⁻²', 'This equals the joule (base units of energy)'], 'Compare base units.', 2)
    ]
  },

  {
    id: 'l-phys-uncert', topicId: T2, subject: 'physics', title: 'Errors and uncertainties: random, systematic, combining and graphs', minutes: 70, mode: 'revise',
    intro: 'The vocabulary AQA tests word for word (precision, repeatability, reproducibility, resolution, accuracy), random vs systematic errors and how to reduce each, absolute, fractional and percentage uncertainties, combining them, uncertainties from repeats, error bars and the uncertainty in a gradient. Every rule says why it works.',
    blocks: [
      spec(
        'Random and systematic errors; precision, repeatability, reproducibility, resolution, accuracy (3.1.2)',
        'Uncertainty: absolute, fractional and percentage uncertainties represent uncertainty in the final answer for a quantity; combination of uncertainties (3.1.2)',
        'Uncertainties in data and results: error bars on graphs, uncertainties in gradients and intercepts (3.1.2)'
      ),
      keyterms([
        ['Precise', 'Repeated measurements are close to each other (little spread).'],
        ['Accurate', 'A measurement is close to the true value.'],
        ['Repeatable', 'The same person, method and equipment give the same results.'],
        ['Reproducible', 'Different people, methods or equipment give the same results.'],
        ['Resolution', 'The smallest change an instrument can detect.']
      ]),
      prior(['What is 0.1 as a percentage of 25?', '0.4%'], ['Mean of 2, 4, 6', '4'], ['What does a zero error mean on a balance?', 'It reads non-zero with nothing on it']),

      h('Skill 1: accuracy, precision and types of error'),
      diagram(targets, 'Precision is about spread; accuracy is about closeness to the true value.'),
      table(['', 'Random error', 'Systematic error'], [
        ['What it does', 'Readings scatter unpredictably either side of the true value', 'Every reading is shifted by the same amount or proportion'],
        ['Causes', 'Reaction time, fluctuating conditions, reading a scale by eye', 'Zero error, miscalibrated instrument, parallax always from the same side'],
        ['Affects', 'Precision', 'Accuracy'],
        ['Reduce by', 'Repeating and averaging; using a data logger or light gates', 'Calibrating; zeroing; changing technique; using a gradient'],
        ['Repeating helps?', 'Yes', 'No']
      ]),
      diagram(zeroError, 'A zero error moves the whole line up or down but leaves the gradient unchanged.'),
      p('**Why repeating cannot remove a systematic error:** averaging works because random errors are equally likely to be positive or negative, so they cancel. A systematic error has the same sign every time, so it survives in the mean.'),

      h('Skill 2: uncertainty in a single measurement'),
      table(['Situation', 'Uncertainty'], [
        ['One reading on an analogue scale (e.g. thermometer)', '± half the smallest division'],
        ['Digital meter', '± the last digit (the resolution), unless told otherwise'],
        ['Length from a ruler (two readings: both ends)', '± one division (½ at each end)'],
        ['Repeated readings', '± half the range: (max − min)/2']
      ]),
      f('percentage uncertainty = (absolute uncertainty / value) × 100%', 'Fractional uncertainty is the same without the × 100'),
      ex('Example 2.1: repeats', 'A student times a pendulum swing five times: 2.31, 2.35, 2.28, 2.33, 2.30 s. Find the mean, its absolute uncertainty and its percentage uncertainty.',
        ['Mean = 11.57/5 = 2.314 s, so 2.31 s (the data are to 2 d.p.)', 'Half range = (2.35 − 2.28)/2 = 0.035 s ≈ 0.04 s', '% = 0.035/2.314 × 100 ≈ 1.5%', 'Why half the range: it captures the spread of readings about the middle without relying on statistics'],
        '2.31 ± 0.04 s (about 1.5%)'),
      tip('Reduce the percentage uncertainty by making the measured quantity bigger: time 10 swings instead of 1 (the ±0.1 s reaction time then gives a 10 times smaller percentage).'),

      h('Skill 3: combining uncertainties'),
      table(['Calculation', 'Rule', 'Why'], [
        ['y = a + b or a − b', 'Add the absolute uncertainties', 'The worst case is both errors in the direction that makes y furthest from its value'],
        ['y = ab or a/b', 'Add the percentage uncertainties', 'A 1% bigger a and 1% bigger b gives about 2% bigger ab'],
        ['y = aⁿ', 'Multiply the percentage uncertainty by n', 'aⁿ is a × a × … n times, so add the % n times'],
        ['y = ka (k exact)', 'Same percentage as a', 'Multiplying by an exact number adds no uncertainty']
      ]),
      ex('Example 3.1: density of a cube', 'A metal cube has side 2.00 ± 0.02 cm and mass 64.0 ± 0.5 g. Find its density with an absolute uncertainty.',
        ['ρ = m/V = 64.0/(2.00)³ = 8.00 g cm⁻³', '% in side = 0.02/2.00 × 100 = 1.0%, so % in V = 3 × 1.0 = 3.0%', '% in mass = 0.5/64.0 × 100 = 0.78%', '% in ρ = 3.0 + 0.78 = 3.78%', 'Absolute = 3.78% of 8.00 = 0.30 g cm⁻³'],
        '8.0 ± 0.3 g cm⁻³'),
      ex('Example 3.2: g from a pendulum', 'g = 4π²L/T². L = 0.800 ± 0.002 m and T = 1.80 ± 0.02 s. Find g and its uncertainty.',
        ['g = 4π² × 0.800 / 1.80² = 9.75 m s⁻²', '% in L = 0.25%; % in T = 1.11%, so % in T² = 2.22%', '4π² is exact, so % in g = 0.25 + 2.22 = 2.47%', 'Absolute = 0.0247 × 9.75 = 0.24 m s⁻²'],
        'g = 9.7 ± 0.2 m s⁻²'),
      mistake('Do not add absolute uncertainties when multiplying or dividing: they have different units (cm and g) so adding them is meaningless. Convert to percentages first.'),
      watch('Give the final uncertainty to 1 (at most 2) significant figures, and round the value to the same decimal place: 9.75 ± 0.24 becomes 9.7 ± 0.2.'),

      h('Skill 4: error bars and gradient uncertainty'),
      diagram(gradBars, 'Draw the best-fit line and the steepest (or shallowest) line through all the error bars.'),
      f('% uncertainty in gradient = |best gradient − worst gradient| / best gradient × 100', 'Same idea for the intercept'),
      p('**Why this works:** any line through every error bar is consistent with the data. The best and worst acceptable lines give the range of believable gradients, and their difference is the uncertainty.'),
      tryIt(mcq('lpun-1', T2, 2, 'A quantity is found using x³. x has 2% uncertainty. The uncertainty in x³ is…', ['6%', '2%', '8%', '0.67%'], 'Multiply by the power: 3 × 2%.')),
      exercise('Exercise A · Uncertainties', [
        q('A length is measured as 25.0 cm with a ruler marked in mm. State the absolute and percentage uncertainty.', '±0.1 cm (two readings, ±0.05 each); 0.4%'),
        q('V = 6.0 ± 0.1 V and I = 0.25 ± 0.01 A. Find R = V/I with its uncertainty.', '24 Ω; 1.7% + 4% = 5.7%; ±1.4 Ω so 24 ± 1 Ω'),
        q('A wire\'s diameter is 0.32 ± 0.01 mm. Find the percentage uncertainty in its cross-sectional area.', '3.1% × 2 = 6.25% ≈ 6%'),
        q('Explain why a student timing 20 oscillations gets a smaller percentage uncertainty in the period than one timing a single oscillation.', 'The same absolute uncertainty (reaction time) is divided over a 20 times larger time', undefined, 'P'),
        q('A balance reads 0.02 g with nothing on it. What type of error is this and how should the student deal with it?', 'Systematic (zero) error; tare/zero the balance, or subtract 0.02 g from every reading', undefined, 'P'),
        q('A sphere\'s diameter is 12.0 ± 0.1 mm. Find its volume and the percentage uncertainty in the volume.', 'V = (4/3)π(6.0 × 10⁻³)³ = 9.0 × 10⁻⁷ m³; 3 × 0.83% = 2.5%', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A student determines the resistivity of a wire using ρ = RA/L.\nR = 4.8 ± 0.1 Ω, L = 0.500 ± 0.002 m and the diameter d = 0.32 ± 0.01 mm.\n(a) Calculate ρ. [2]\n(b) Calculate the percentage uncertainty in ρ. [3]\n(c) Suggest which measurement the student should improve first, and how. [2]', 7,
        ['(a) A = π(0.16 × 10⁻³)² = 8.04 × 10⁻⁸ m² (C1)', '(a) ρ = 4.8 × 8.04 × 10⁻⁸ / 0.500 = 7.7 × 10⁻⁷ Ω m (A1)', '(b) % R = 2.1%, % L = 0.4% (C1)', '(b) % A = 2 × 3.1% = 6.25% (C1)', '(b) total ≈ 8.7% (A1)', '(c) The diameter, which gives the largest contribution (B1)', '(c) Measure at several points along the wire with a micrometer and average (B1)'],
        'The area squares the diameter uncertainty, so the diameter almost always dominates in resistivity questions.',
        ['A = πd²/4 = 8.04 × 10⁻⁸ m²', 'ρ = 7.72 × 10⁻⁷ Ω m', '0.1/4.8 = 2.08%; 0.002/0.5 = 0.4%; 2 × 0.01/0.32 = 6.25%', 'Sum = 8.7%']),
      stretch('Why add percentages for a product?', [
        p('If y = ab and a, b have small fractional errors δa/a and δb/b, then y + δy = (a + δa)(b + δb) = ab + aδb + bδa + δaδb. Dividing by y = ab: δy/y = δa/a + δb/b + (δa/a)(δb/b). The last term is tiny (1% × 1% = 0.01%), so δy/y ≈ δa/a + δb/b. AQA uses this simple worst-case addition rather than the statistics-based rule used at university.')
      ]),
      link('PMT\'s AQA Physics 3.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Precise = little spread; accurate = close to true value', 'Random errors reduce precision and are reduced by repeating; systematic errors reduce accuracy and are not', 'Reading: ± half a division; ruler length: ± one division; repeats: ± half range', '+/−: add absolute; ×/÷: add %; powers: multiply % by n', 'Gradient uncertainty: compare the best and worst acceptable lines'],
    checks: [mcq('lc-pun-1', T2, 2, 'Which error is reduced by repeating readings and taking a mean?', ['Random', 'Systematic', 'Zero', 'Calibration'], 'Random errors cancel on averaging.')],
    quiz: [
      mcq('lq-pun-1', T2, 1, 'Readings close together but far from the true value are…', ['precise but not accurate', 'accurate but not precise', 'both', 'neither'], 'Small spread, wrong centre.'),
      mcq('lq-pun-2', T2, 2, 'Results are the same when another student repeats the experiment with different equipment. They are…', ['reproducible', 'repeatable', 'accurate', 'precise'], 'Different person or equipment.'),
      num('lq-pun-3', T2, 2, 'Percentage uncertainty of 2.31 ± 0.04 s? (1 d.p.)', 1.7, 0.1, '0.04/2.31 × 100.'),
      num('lq-pun-4', T2, 3, 'L has 0.25% and T has 1.11% uncertainty. % uncertainty in g = 4π²L/T²? (2 d.p.)', 2.47, 0.02, '0.25 + 2 × 1.11.'),
      short('lq-pun-5', T2, 2, 'Explain why repeating measurements does not reduce a systematic error.', ['A systematic error shifts every reading by the same amount/in the same direction', 'So it does not cancel when averaging'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-estimate', topicId: T3, subject: 'physics', title: 'Estimation and orders of magnitude', minutes: 35, mode: 'revise',
    intro: 'What an order of magnitude is, the everyday values worth knowing for estimation questions, and how to build an estimate step by step, stating every assumption. Worked through the kinds of estimate AQA sets: energy, power, mass and pressure.',
    blocks: [
      spec(
        'Estimation of approximate values of physical quantities; orders of magnitude (3.1.3)'
      ),
      keyterms([
        ['Order of magnitude', 'A value rounded to the nearest power of ten, e.g. 2240 J ~ 10³ J.'],
        ['Estimate', 'An approximate value from sensible assumptions, usually to 1 significant figure.'],
        ['Assumption', 'A value or simplification you choose and state, e.g. "a person has mass 70 kg".']
      ]),
      prior(['Write 2240 in standard form', '2.24 × 10³'], ['KE formula', '½mv²'], ['Density of water', '1000 kg m⁻³']),

      h('Skill 1: orders of magnitude'),
      diagram(magnitudeScale, 'Lengths in the universe span over 35 orders of magnitude.'),
      p('**Rounding to the nearest power of ten:** take log₁₀ of the value and round. 2240 has log₁₀ = 3.35, so its order of magnitude is 10³. A value like 4000 (log 3.6) rounds to 10⁴. "Within an order of magnitude" means within a factor of about 10.'),
      table(['Quantity', 'Useful estimate'], [
        ['Mass of an adult', '70 kg'], ['Height of an adult', '1.7 m'], ['Walking / running speed', '1.5 m s⁻¹ / 5–8 m s⁻¹'],
        ['Mass of a car', '1000–1500 kg'], ['Motorway speed', '30 m s⁻¹ (70 mph)'], ['Height of one storey', '3 m'],
        ['Density of air', '1.2 kg m⁻³'], ['Density of water', '1000 kg m⁻³'], ['Diameter of an atom / nucleus', '10⁻¹⁰ m / 10⁻¹⁵ m'],
        ['Area of a person\'s feet', '0.05 m² (both)'], ['Room size', '5 m × 4 m × 2.5 m']
      ]),

      h('Skill 2: building an estimate'),
      p('**Method:** write the physics equation, state an assumed value for each unknown with units, calculate, then round to 1 s.f. or an order of magnitude. Marks are for sensible assumptions shown clearly, not for the exact answer.'),
      ex('Example 2.1: kinetic energy', 'Estimate the kinetic energy of a sprinter.',
        ['Assume m = 70 kg, v = 8 m s⁻¹ (100 m in about 12 s)', 'KE = ½ × 70 × 8² = 2240 J', 'Round'],
        '≈ 2 × 10³ J (order 10³ J)'),
      ex('Example 2.2: power climbing stairs', 'Estimate the useful power of a student running up a flight of stairs.',
        ['Assume m = 60 kg, height of one storey 3 m, time 4 s', 'Gain in GPE = mgh = 60 × 9.81 × 3 = 1766 J', 'P = 1766/4 = 441 W'],
        '≈ 400 W'),
      ex('Example 2.3: mass of air', 'Estimate the mass of air in a classroom.',
        ['Assume 5 m × 4 m × 2.5 m = 50 m³', 'Air density 1.2 kg m⁻³', 'm = ρV = 1.2 × 50 = 60 kg'],
        '≈ 60 kg (most people are surprised it is that much)'),
      ex('Example 2.4: pressure under feet', 'Estimate the pressure a person exerts on the floor when standing.',
        ['Weight ≈ 70 × 9.81 ≈ 700 N', 'Area of both feet ≈ 0.05 m²', 'p = F/A = 700/0.05 = 14 000 Pa'],
        '≈ 1 × 10⁴ Pa'),
      mistake('Not stating assumptions. "KE ≈ 2000 J" with no working can score zero even if it is sensible; "assume m = 70 kg and v = 8 m s⁻¹" earns the method marks.'),
      tryIt(mcq('lpes-1', T3, 2, 'The best estimate of the kinetic energy of a car on a motorway is…', ['5 × 10⁵ J', '5 × 10³ J', '5 × 10⁷ J', '5 × 10¹ J'], '½ × 1200 × 30² = 5.4 × 10⁵ J.')),
      exercise('Exercise A · Estimation', [
        q('State the order of magnitude of (a) 0.0032 m (b) 7.8 × 10⁵ J (c) 3.1 × 10⁸ m s⁻¹.', ['10⁻² m (log₁₀ 0.0032 = −2.49, which rounds to −2)', '10⁶ J (log 5.89)', '10⁸ m s⁻¹ (log 8.49)']),
        q('Estimate the number of times a heart beats in an 80-year lifetime.', '70 per min × 60 × 24 × 365 × 80 ≈ 3 × 10⁹'),
        q('Estimate the energy needed to boil a kettle of water from 20 °C. (c = 4200 J kg⁻¹ K⁻¹)', '1.5 kg × 4200 × 80 ≈ 5 × 10⁵ J', undefined, 'P'),
        q('Estimate the momentum of a walking person.', '70 × 1.5 ≈ 100 kg m s⁻¹', undefined, 'P'),
        q('Estimate the mass of the Earth, given its radius is 6.4 × 10⁶ m and average rock density is about 5500 kg m⁻³.', '(4/3)π(6.4 × 10⁶)³ × 5500 ≈ 6 × 10²⁴ kg', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Estimate the average power developed by a person walking up a flight of stairs in a house. State clearly any assumptions you make. [3]', 3,
        ['Sensible mass (50–100 kg) and height (2–4 m) stated (B1)', 'Sensible time (3–10 s) and use of P = mgh/t (M1)', 'Answer in range 100–1000 W, to 1–2 s.f. (A1)'],
        'Any sensible assumptions score, but they must be stated with units. Give the answer to 1 or 2 s.f.; 441.45 W suggests a precision you do not have.'),
      link('PMT\'s AQA Physics 3.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Order of magnitude: round log₁₀ of the value to the nearest whole number', 'Learn the everyday values: 70 kg person, 30 m s⁻¹ motorway, 1.2 kg m⁻³ air, 3 m storey', 'State every assumption with units, use the physics equation, round to 1 s.f.', 'Marks are for the method and sensible values, not one exact answer'],
    checks: [mcq('lc-pes-1', T3, 1, 'The order of magnitude of 2240 J is…', ['10³ J', '10² J', '10⁴ J', '2 J'], 'log₁₀ 2240 = 3.35.')],
    quiz: [
      mcq('lq-pes-1', T3, 1, 'A sensible estimate for the mass of an adult is…', ['70 kg', '7 kg', '700 kg', '7000 kg'], 'Learn the everyday values.'),
      mcq('lq-pes-2', T3, 2, 'The diameter of an atom is of the order…', ['10⁻¹⁰ m', '10⁻¹⁵ m', '10⁻⁶ m', '10⁻³ m'], 'A nucleus is 10⁻¹⁵ m.'),
      num('lq-pes-3', T3, 2, 'Mass of air (kg) in a 5 m × 4 m × 2.5 m room, ρ = 1.2 kg m⁻³?', 60, 0.5, '1.2 × 50.'),
      num('lq-pes-4', T3, 2, 'Power (W) for 60 kg climbing 3 m in 4 s (g = 9.81)? Nearest whole number.', 441, 2, '60 × 9.81 × 3 / 4.'),
      short('lq-pes-5', T3, 2, 'Estimate the pressure under a standing person.', ['Weight ≈ 700 N (assume 70 kg)', 'Area ≈ 0.05 m²', 'p ≈ 1 × 10⁴ Pa'], 'State assumptions.', 3)
    ]
  }
]
