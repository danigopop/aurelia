import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, plot, svg, text } from './svg'

// AQA 7408 required practicals 1 to 6, each as a full practical page: aim, apparatus, method, what to measure,
// analysis by graph, uncertainties, safety and improvements. g = 9.81 N kg⁻¹ (AQA). Every number checked in Python.

const P1 = 'physics-practicals-1', P2 = 'physics-practicals-2', P3 = 'physics-practicals-3', P4 = 'physics-practicals-4', P5 = 'physics-practicals-5', P6 = 'physics-practicals-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const dot = (x: number, y: number, c: string = col.gold) => circle(x, y, 3.2, { fill: c, color: c })

const rp1Pic = (() => {
  const out: string[] = []
  out.push(box(20, 70, 90, 46, 'Vibration', { color: col.purple, size: 10.5 }), lbl(65, 132, 'generator', col.purple, 'middle', 10))
  out.push(line(110, 93, 520, 93, { opacity: 0.5 }))
  for (const sgn of [1, -1]) out.push(plot(110, 93, 410, 60, t => sgn * Math.sin(3 * Math.PI * t), 0, 1, -1, 1, { color: col.blue }))
  out.push(circle(530, 103, 12), line(530, 115, 530, 170), `<rect x="516" y="170" width="28" height="34" rx="3" ${panel} stroke="${col.gold}" stroke-width="1.6"/>`, lbl(552, 192, 'masses: T = mg', col.gold, 'start', 10))
  out.push(line(518, 93, 530, 91), lbl(546, 100, 'pulley', undefined, 'start', 10))
  for (const x of [110, 247, 383, 520]) out.push(dot(x, 93, col.rose))
  out.push(lbl(247, 140, 'nodes (rose)', col.rose, 'middle', 10), lbl(178, 30, 'antinode', col.blue, 'middle', 10), arrow(178, 34, 178, 50, { color: col.blue }))
  out.push(line(110, 225, 520, 225, { color: col.faint }), line(110, 219, 110, 231, { color: col.faint }), line(520, 219, 520, 231, { color: col.faint }), lbl(315, 218, 'l: vibrating length, measured with a metre ruler', undefined, 'middle', 10))
  return svg(660, 240, out.join(''))
})()

const rp2Pic = svg(660, 220, [
  box(20, 80, 80, 40, 'Laser', { color: col.rose }), line(100, 100, 220, 100, { color: col.rose, width: 2 }),
  `<rect x="220" y="60" width="8" height="34" ${panel} stroke="currentColor"/>`, `<rect x="220" y="104" width="8" height="36" ${panel} stroke="currentColor"/>`,
  lbl(224, 52, 'double slit, separation s', undefined, 'middle', 10),
  line(228, 97, 560, 40, { color: col.rose, opacity: 0.5 }), line(228, 103, 560, 160, { color: col.rose, opacity: 0.5 }), line(228, 100, 560, 100, { color: col.rose, opacity: 0.5, dash: '4 3' }),
  line(560, 30, 560, 170, { width: 3 }), lbl(552, 26, 'screen', undefined, 'end', 10),
  ...[40, 60, 80, 100, 120, 140, 160].map(y => `<rect x="563" y="${y - 3}" width="10" height="6" fill="${col.rose}" fill-opacity=".8"/>`),
  line(240, 190, 560, 190, { color: col.faint }), lbl(400, 206, 'D: slit-to-screen distance (several metres, tape measure)', undefined, 'middle', 10),
  lbl(600, 60, 'w = fringe', col.gold, 'start', 10), lbl(600, 74, 'spacing', col.gold, 'start', 10)
].join(''))

const rp3Pic = svg(660, 240, [
  `<rect x="60" y="20" width="60" height="24" rx="4" fill="${col.purple}" fill-opacity=".2" stroke="${col.purple}"/>`, lbl(130, 36, 'electromagnet (starts timer when switched off)', col.purple, 'start', 10),
  circle(90, 54, 10, { fill: col.gold, color: col.gold }), lbl(108, 58, 'steel ball', col.gold, 'start', 10),
  line(90, 66, 90, 180, { dash: '4 3', opacity: 0.6 }), arrow(40, 60, 40, 184, { color: col.faint }), arrow(40, 184, 40, 60, { color: col.faint }), lbl(32, 126, 'h', undefined, 'end', 12),
  `<rect x="60" y="184" width="60" height="8" fill="${col.blue}" fill-opacity=".3" stroke="${col.blue}"/>`, lbl(130, 192, 'trapdoor (stops timer)', col.blue, 'start', 10),
  axes(380, 200, 250, 170, 't² / s²', 'h / m'), line(380, 200, 610, 38, { color: col.blue }),
  ...[[0.04, 0.2], [0.081, 0.4], [0.122, 0.6], [0.163, 0.8], [0.204, 1.0]].map(([x, y]) => dot(380 + x / 0.22 * 230, 200 - y / 1.1 * 165)),
  lbl(400, 90, 'gradient = g / 2', col.blue, 'start', 11)
].join(''))

const rp4Pic = svg(660, 244, [
  line(20, 20, 300, 20, { width: 3 }), lbl(30, 14, 'rigid support', undefined, 'start', 10),
  line(80, 20, 80, 190), line(140, 20, 140, 170, { color: col.gold }),
  lbl(74, 110, 'reference wire', undefined, 'end', 10), lbl(148, 70, 'test wire', col.gold, 'start', 10), lbl(148, 84, '(original length L)', col.gold, 'start', 10),
  `<rect x="70" y="190" width="20" height="18" ${panel} stroke="currentColor"/>`, lbl(80, 222, 'fixed load', undefined, 'middle', 9.5),
  `<rect x="74" y="140" width="72" height="12" fill="${col.purple}" fill-opacity=".25" stroke="${col.purple}"/>`, lbl(150, 150, 'vernier scale reads extension', col.purple, 'start', 10),
  `<rect x="128" y="170" width="24" height="34" ${panel} stroke="${col.rose}"/>`, lbl(160, 192, 'added masses', col.rose, 'start', 10),
  axes(390, 200, 240, 170, 'extension / mm', 'F / N'), line(390, 200, 590, 60, { color: col.blue }),
  ...[1, 2, 3, 4, 5].map(i => dot(390 + i * 40, 200 - i * 28)),
  lbl(400, 90, 'gradient = EA / L', col.blue, 'start', 11), lbl(390, 234, 'Stay in the linear region (below the limit of proportionality)', undefined, 'start', 9.5)
].join(''))

const rp5Pic = svg(660, 210, [
  axes(60, 180, 260, 160, 'L / m', 'R / Ω'), line(60, 168, 300, 40, { color: col.blue }),
  ...[0.2, 0.4, 0.6, 0.8, 1.0].map(L => dot(60 + L * 240, 168 - L * 128)),
  lbl(64, 198, 'intercept: contact resistance', col.rose, 'start', 9.5), lbl(80, 80, 'gradient = ρ / A', col.blue, 'start', 11),
  lbl(360, 50, 'Measure d with a micrometer at several', undefined, 'start', 10.5), lbl(360, 68, 'points and orientations; take the mean.', undefined, 'start', 10.5),
  lbl(360, 100, 'A = πd²/4, so ρ = gradient × A', col.gold, 'start', 10.5),
  lbl(360, 132, 'Keep current low and switch off between', undefined, 'start', 10.5), lbl(360, 150, 'readings so the wire does not heat up', undefined, 'start', 10.5), lbl(360, 168, '(resistivity rises with temperature).', undefined, 'start', 10.5)
].join(''))

const rp6Pic = svg(660, 220, [
  `<rect x="40" y="30" width="200" height="140" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
  `<rect x="100" y="22" width="80" height="16" ${panel} stroke="none"/>`, line(130, 18, 130, 42, { width: 2 }), line(140, 24, 140, 36, { width: 3 }), lbl(135, 14, 'cell (ε, r)', undefined, 'middle', 10),
  `<rect x="110" y="162" width="60" height="16" ${panel} stroke="${col.blue}" stroke-width="1.6"/>`, arrow(100, 186, 180, 154, { color: col.blue }), lbl(140, 200, 'variable resistor', col.blue, 'middle', 10),
  circle(40, 100, 13, { color: col.gold }), `<rect x="26" y="88" width="28" height="24" ${panel} stroke="none"/>`, circle(40, 100, 13, { color: col.gold }), lbl(40, 104, 'A', col.gold, 'middle', 11),
  line(240, 70, 290, 70), line(240, 130, 290, 130), line(290, 70, 290, 87), line(290, 113, 290, 130), circle(290, 100, 13, { color: col.purple }), lbl(290, 104, 'V', col.purple, 'middle', 11),
  axes(380, 190, 250, 160, 'I / A', 'V / V'), line(380, 50, 610, 160, { color: col.blue }),
  ...[0.2, 0.4, 0.6, 0.8, 1.0].map(I => dot(380 + I * 200, 50 + I * 96)),
  lbl(370, 54, 'y-intercept = ε', col.gold, 'end', 10.5), lbl(500, 80, 'gradient = −r', col.blue, 'start', 11)
].join(''))

const commonSkills = (topic: string, id: string) => tryIt(mcq(id, topic, 1, 'Why are repeat readings taken and averaged?', ['To reduce the effect of random errors', 'To remove systematic errors', 'To make the graph pass through the origin', 'To increase the resolution of the instrument'], 'Averaging reduces random error; it cannot remove a systematic error.'))

export const physicsPracticals1Lessons: Lesson[] = [
  {
    id: 'l-phys-rp1', topicId: P1, subject: 'physics', title: 'RP1: stationary waves on a string', minutes: 35, mode: 'learn',
    intro: 'Required practical 1 investigates how the frequency of the first harmonic on a stretched string depends on its length, tension and mass per unit length. This page covers the set-up, how to find a node accurately, the graphs to plot and the uncertainty in each measurement.',
    blocks: [
      spec('Investigation into the variation of the frequency of stationary waves on a string with length, tension and mass per unit length of the string (RP1, 3.3.1.3)', 'f = (1/2l)√(T/μ) for the first harmonic'),
      keyterms([['First harmonic', 'Lowest frequency stationary wave: one loop, nodes at each end, l = λ/2.'], ['Mass per unit length μ', 'Mass of the string ÷ its length, in kg m⁻¹.'], ['Node', 'Point of zero amplitude on a stationary wave.']]),
      prior(['v = fλ: λ for the first harmonic on length l?', 'λ = 2l'], ['Wave speed on a string', 'v = √(T/μ)'], ['Tension from a 0.50 kg mass', '0.50 × 9.81 = 4.9 N']),
      h('Set-up and method'),
      diagram(rp1Pic, 'A vibration generator drives the string; hanging masses set the tension. This shows the third harmonic.'),
      p('**Method.** Clamp the vibration generator at one end and pass the string over a pulley to a mass hanger. Measure the vibrating length l between the generator and the pulley. Slowly increase the signal generator\'s frequency from low until the string shows one large loop: the first harmonic. Read f from the signal generator. Then change one variable at a time: l (move the generator), T (add masses) or μ (use different strings, finding μ by weighing a measured length).'),
      f('f = (1/2l) √(T/μ)', 'First harmonic'),
      p('**Why this formula:** the first harmonic fits half a wavelength into the length, so λ = 2l. The wave speed on a string is v = √(T/μ). Combining with f = v/λ gives the result. Each graph below tests one part of it.'),
      table(['Change', 'Plot', 'Expected', 'Gradient'], [['Length l', 'f against 1/l', 'Straight line through origin', '½√(T/μ) = v/2'], ['Tension T', 'f² against T', 'Straight line through origin', '1/(4l²μ)'], ['μ', 'f against 1/√μ', 'Straight line through origin', '√T/(2l)']]),
      ex('Example 1', 'With T = 4.9 N, a graph of f against 1/l has gradient 32 Hz m. Find the wave speed and μ.', ['Gradient = v/2, so v = 2 × 32 = 64 m s⁻¹', 'v² = T/μ, so μ = T/v² = 4.9/64²'], 'v = 64 m s⁻¹; μ = 1.2 × 10⁻³ kg m⁻¹'),
      h('Accuracy and uncertainties'),
      p('**Finding resonance precisely:** the amplitude grows sharply near the right frequency. Use the fine-tune control, and judge the node by eye, or better, place a stroboscope or a small paper rider on the string. Repeat with the frequency approached from above and below and average, which reduces random error from judging the peak.'),
      p('**Uncertainty:** l is about 0.80 m measured to ±1 mm, so 0.13%. The biggest uncertainty is usually judging the exact resonant frequency (often ±1 Hz in 40 Hz, 2.5%). The node at the generator is not quite fixed, as it vibrates slightly, so measure l from the first clear node.'),
      commonSkills(P1, 'lprp1-1'),
      mistake('T is the weight of the hanging masses, mg, not the mass. Forgetting to multiply by 9.81 gives μ wrong by a factor of 9.81.'),
      watch('Safety: masses can fall if the string snaps. Keep feet clear and use a box of padding under the hanger; wear eye protection if using wire under high tension.'),
      exercise('Exercise · RP1', [
        q('A 0.80 m string with μ = 1.2 × 10⁻³ kg m⁻¹ is under tension 4.9 N. Predict the first harmonic frequency.', 'f = (1/1.6)√(4.9/0.0012) = 40 Hz'),
        q('Why should f² be plotted against T rather than f against T?', 'f ∝ √T, so f² ∝ T gives a straight line through the origin'),
        q('The tension is quadrupled. What happens to f?', 'f doubles'),
        q('Suggest how to measure μ for a string.', 'Weigh a long measured length on a balance and divide mass by length', undefined, 'P'),
        q('Explain why the frequency is approached from both below and above.', 'Reduces random error in judging the peak; average of two readings', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how a student could use this apparatus to show that f is inversely proportional to l. [4]', 4, ['Keep T and μ constant (same string, same masses) (B1)', 'Vary l by moving the generator / pulley; measure l with metre ruler (B1)', 'For each l, adjust f until one loop (first harmonic) and record f (B1)', 'Plot f against 1/l: straight line through origin (B1)']),
      stretch('Higher harmonics as a check', [p('Once the first harmonic is found at f₁, the nth harmonic should appear at nf₁. Measuring several harmonics at fixed l and plotting f against n gives a line of gradient f₁, using more data to find one value and reducing random error.')]),
      link('PMT\'s AQA Physics required practical guide for RP1 is on the Notes tab.')
    ],
    summary: ['First harmonic: one loop, λ = 2l', 'f = (1/2l)√(T/μ)', 'f vs 1/l, f² vs T, f vs 1/√μ: straight lines through origin', 'T = mg; μ from mass ÷ length', 'Biggest uncertainty: judging resonance'],
    checks: [mcq('lc-prp1-1', P1, 2, 'To test f ∝ √T, plot…', ['f² against T', 'f against T', 'f against 1/T', 'f against T²'], 'Linearise.')],
    quiz: [
      mcq('lq-prp1-1', P1, 1, 'For the first harmonic on a string of length l, λ = …', ['2l', 'l', 'l/2', '4l'], 'Half a wavelength fits.'),
      num('lq-prp1-2', P1, 2, 'T = 4.9 N, μ = 1.2 × 10⁻³ kg m⁻¹. Wave speed in m s⁻¹?', 63.9, 0.5, '√(4.9/0.0012) = 63.9.', 'm s⁻¹'),
      mcq('lq-prp1-3', P1, 2, 'Doubling the length (same T and μ) makes f…', ['halve', 'double', 'quarter', 'stay the same'], 'f ∝ 1/l.'),
      mcq('lq-prp1-4', P1, 2, 'A graph of f against 1/l has gradient…', ['v/2', 'v', '2v', 'T/μ'], 'f = v/(2l).'),
      short('lq-prp1-5', P1, 2, 'State two ways to improve the accuracy of finding the resonant frequency.', ['Approach from above and below and average (B1)', 'Use a stroboscope / fine frequency control / judge the node rather than the antinode (B1)'], 'Improvements.', 2)
    ]
  },
  {
    id: 'l-phys-rp2', topicId: P2, subject: 'physics', title: 'RP2: Young\'s double slits and the diffraction grating', minutes: 35, mode: 'learn',
    intro: 'Required practical 2 measures the wavelength of laser light in two ways: from the fringe spacing of a double slit, and from the angles of the orders of a diffraction grating. This page covers both methods, laser safety, and why measuring across many fringes cuts the uncertainty.',
    blocks: [
      spec('Investigation of the interference effects to include the Young\'s slit experiment and interference by a diffraction grating (RP2, 3.3.2.1–2)', 'w = λD/s; d sin θ = nλ'),
      keyterms([['Fringe spacing w', 'Distance between centres of adjacent bright fringes.'], ['Slit separation s', 'Distance between the centres of the two slits.'], ['Grating spacing d', '1 ÷ (lines per metre).'], ['Order n', 'The number of the bright maximum counted from the centre (n = 0).']]),
      prior(['Convert 300 lines per mm to d', 'd = 1/300 000 m = 3.33 µm'], ['633 nm in m', '6.33 × 10⁻⁷ m']),
      h('Method 1: Young\'s double slits'),
      diagram(rp2Pic, 'Laser light through two slits makes equally spaced fringes on a distant screen.'),
      p('**Method.** Shine a laser through a double slit onto a screen several metres away in a darkened room. Measure D with a tape measure. Measure across as many fringes as possible with a metre ruler or vernier callipers and divide by the number of fringe spacings to get w. Get s from the slide or by measuring with a travelling microscope.'),
      f('λ = ws / D', 'Young\'s slits'),
      ex('Example 1', 'Ten fringe spacings span 30.4 mm on a screen 2.40 m from slits 0.50 mm apart. Find λ.', ['w = 30.4 ÷ 10 = 3.04 mm', 'λ = ws/D = 3.04 × 10⁻³ × 0.50 × 10⁻³ ÷ 2.40'], '6.33 × 10⁻⁷ m (633 nm)'),
      p('**Why measure across many fringes:** if each ruler reading is ±0.5 mm, measuring one 3 mm spacing gives about 17% uncertainty, but across ten spacings (30.4 mm) the same ±0.5 mm is only 1.6%. Also, a large D spreads the fringes out so w is bigger and its percentage uncertainty smaller.'),
      ex('Example 2: combined uncertainty', 'Uncertainties: w-measurement ±0.5 mm in 30.4 mm, D ±0.01 m in 2.40 m, s ±0.01 mm in 0.50 mm. Find the percentage uncertainty in λ.', ['w: 0.5/30.4 = 1.6%', 'D: 0.01/2.40 = 0.42%', 's: 0.01/0.50 = 2.0%', 'Multiply/divide: add percentages'], 'About 4.1%: s dominates'),
      h('Method 2: the diffraction grating'),
      p('**Method.** Replace the slits with a grating of known lines per mm, close to the laser and normal to the beam. Measure the distance from the central maximum to the nth order on each side (average them) and the grating-to-screen distance L. Then tan θ = x/L, and λ = d sin θ / n. Repeat for each visible order.'),
      ex('Example 3', 'A 300 lines/mm grating is used with a 633 nm laser. Find the angle of the first order and the highest order visible.', ['d = 1/300 000 = 3.33 × 10⁻⁶ m', 'sin θ = λ/d = 0.190, θ = 10.9°', 'n_max: sin θ ≤ 1 so n ≤ d/λ = 5.27'], 'θ₁ = 10.9°; highest order n = 5'),
      p('**Why the grating is more accurate:** with many slits the maxima are very sharp and bright, and widely spaced, so angles can be measured precisely. Plotting sin θ against n gives a gradient of λ/d, using every order.'),
      commonSkills(P2, 'lprp2-1'),
      watch('Laser safety: Class 2 lasers. Never look into the beam or its reflections, remove reflective jewellery, keep the beam below eye level, and put up a warning sign.'),
      mistake('With the grating, use x/L to find tan θ, then take θ, then sin θ. Using x/L as sin θ directly is wrong at the larger angles of higher orders.'),
      exercise('Exercise · RP2', [
        q('Slits 0.40 mm apart, screen 3.0 m away, λ = 590 nm. Find w.', 'w = λD/s = 590e-9 × 3.0 / 0.40e-3 = 4.4 mm'),
        q('Why is D made as large as practical?', 'Larger w, so smaller percentage uncertainty in measuring it'),
        q('A grating has 500 lines/mm. Find d.', '2.0 × 10⁻⁶ m'),
        q('The second-order maximum for a 600 lines/mm grating is at 49.4°. Find λ.', 'λ = d sin θ / 2 = 1.667e-6 × 0.759 / 2 = 633 nm', undefined, 'P'),
        q('Suggest why the fringes from double slits fade further from the centre.', 'The single-slit diffraction envelope of each slit reduces intensity at larger angles', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how to determine the wavelength of laser light using a diffraction grating. Include how to make the result accurate. [5]', 5, ['Laser normal to grating; screen at measured distance L (B1)', 'Measure x from central maximum to nth order (both sides, average) (B1)', 'θ = tan⁻¹(x/L); λ = d sin θ / n with d from lines per mm (B1)', 'Repeat for several orders; plot sin θ against n, gradient λ/d (B1)', 'Large L / darkened room / safety with laser (B1)']),
      stretch('Why the bright fringes are equally spaced', [p('The condition for a bright fringe is path difference = nλ. For a small angle, path difference ≈ s × (y/D), so y = nλD/s: positions go up in equal steps of λD/s. At larger angles the small-angle approximation fails, which is why the formula needs D ≫ w.')]),
      link('PMT\'s AQA Physics required practical guide for RP2 is on the Notes tab.')
    ],
    summary: ['λ = ws/D; measure across many fringes; large D', 'd sin θ = nλ; d = 1/(lines per m)', 'tan θ = x/L, then sin θ', 'Plot sin θ against n: gradient λ/d', 'Laser safety: never look into beam'],
    checks: [mcq('lc-prp2-1', P2, 2, 'Increasing D in Young\'s slits makes w…', ['larger', 'smaller', 'unchanged', 'zero'], 'w ∝ D.')],
    quiz: [
      mcq('lq-prp2-1', P2, 1, 'Fringe spacing is measured across ten fringes because…', ['it reduces percentage uncertainty', 'it removes systematic error', 'one fringe cannot be seen', 'it doubles the wavelength'], 'Bigger measured length.'),
      num('lq-prp2-2', P2, 2, 'w = 3.04 mm, s = 0.50 mm, D = 2.40 m. λ in nm?', 633, 2, 'ws/D.', 'nm'),
      num('lq-prp2-3', P2, 2, 'Highest visible order for d = 3.33 µm and λ = 633 nm?', 5, 0, 'd/λ = 5.27.'),
      mcq('lq-prp2-4', P2, 2, 'A graph of sin θ against n for a grating has gradient…', ['λ/d', 'd/λ', 'λd', 'nλ'], 'sin θ = (λ/d)n.'),
      short('lq-prp2-5', P2, 2, 'State two safety precautions when using a laser.', ['Never look directly into the beam / reflections (B1)', 'Remove reflective surfaces / keep beam below eye level / warning sign (B1)'], 'Safety.', 2)
    ]
  },
  {
    id: 'l-phys-rp3', topicId: P3, subject: 'physics', title: 'RP3: determination of g by a freefall method', minutes: 30, mode: 'learn',
    intro: 'Required practical 3 measures the acceleration due to gravity by timing a falling object over different heights. This page covers the electromagnet and light gate methods, the graph that gives g, and how to deal with the systematic error in the release.',
    blocks: [
      spec('Determination of g by a freefall method (RP3, 3.4.1.3)'),
      keyterms([['Freefall', 'Motion under gravity alone, with negligible air resistance.'], ['Systematic error', 'An error that shifts every reading the same way, e.g. a delay in release.'], ['Light gate', 'Records when an object breaks an infrared beam, with millisecond timing.']]),
      prior(['s = ut + ½at² with u = 0', 's = ½at²'], ['Rearrange h = ½gt² for g', 'g = 2h/t²']),
      h('Set-up and method'),
      diagram(rp3Pic, 'The electromagnet releases the ball and starts the timer; the trapdoor stops it. Plot h against t².'),
      p('**Method.** A steel ball is held by an electromagnet above a trapdoor. Switching off the magnet releases the ball and starts the timer; the ball hitting the trapdoor stops it. Measure h from the bottom of the ball to the trapdoor with a metre ruler and set square. Repeat each height three times and average, then repeat for about six heights.'),
      f('h = ½ g t²', 'u = 0'),
      p('**Why plot h against t²:** the equation has the form y = mx with y = h and x = t², so the graph is a straight line through the origin with gradient g/2. Using a gradient uses every reading at once and averages out random error.'),
      ex('Example 1', 'A ball falls 0.500 m in a mean time of 0.319 s. Find g, and its percentage uncertainty if h is ±1 mm and t is ±0.001 s.', ['g = 2h/t² = 2 × 0.500 / 0.319² = 9.83 m s⁻²', '%h = 0.1/50.0 = 0.2%; %t = 0.001/0.319 = 0.31%', '%g = %h + 2 × %t'], 'g = 9.83 m s⁻² ± 0.83%'),
      p('**The systematic error.** The magnet takes a moment to release the ball once switched off (magnetism decays, especially if the current is high), but the timer starts immediately. Every time is too long by the same amount. On an h–t² graph this shifts the line, giving a non-zero intercept, but the gradient, and so g, is barely affected. That is exactly why the graph method is better than one calculation.'),
      p('**Light-gate alternative.** Drop a card of known length through a light gate, or a picket fence through one gate, to get speeds at two points. With two gates a measured distance apart, v² = u² + 2gh gives g. Light gates remove human reaction time entirely.'),
      commonSkills(P3, 'lprp3-1'),
      mistake('Using a stopwatch by hand for a 0.3 s fall adds a reaction time of about 0.2 s, an enormous error. Always use electronic timing.'),
      watch('Use a small, dense ball (steel) so air resistance is negligible, and use the smallest magnet current that will hold it, to reduce the release delay.'),
      exercise('Exercise · RP3', [
        q('A ball falls 0.800 m in 0.404 s. Find g.', 'g = 2 × 0.800 / 0.404² = 9.80 m s⁻²'),
        q('The h–t² graph has gradient 4.90 m s⁻². Find g.', 'g = 2 × gradient = 9.80 m s⁻²'),
        q('Why is a steel ball used rather than a table tennis ball?', 'Dense, so air resistance is negligible compared with weight; also must be magnetic'),
        q('Explain the effect of a release delay on the h–t² graph.', 'Every t too large, so the line is shifted (non-zero intercept on t² axis); gradient almost unchanged', undefined, 'P'),
        q('Explain why the percentage uncertainty in t counts twice in g.', 'g = 2h/t²; t is squared, so its percentage uncertainty is doubled', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how g could be determined using an electromagnet, a steel ball and an electronic timer. [4]', 4, ['Ball released by switching off electromagnet, starting timer; stopped at trapdoor (B1)', 'Measure h with metre ruler; repeat t for each height and average (B1)', 'Vary h over a range (at least 5 values) (B1)', 'Plot h against t²; g = 2 × gradient (B1)']),
      stretch('Removing the delay algebraically', [p('If every time has the same extra delay δ, then the real fall time is t − δ and h = ½g(t − δ)². Taking square roots, √h = √(g/2) t − √(g/2) δ, so plotting √h against t gives a straight line of gradient √(g/2) whatever δ is, and the intercept reveals δ.')]),
      link('PMT\'s AQA Physics required practical guide for RP3 is on the Notes tab.')
    ],
    summary: ['h = ½gt² from rest', 'Plot h against t²: gradient g/2', 'Release delay: systematic, shifts line, gradient unaffected', '%g = %h + 2 × %t', 'Electronic timing, small dense ball'],
    checks: [mcq('lc-prp3-1', P3, 2, 'The gradient of h against t² equals…', ['g/2', 'g', '2g', '√g'], 'h = ½gt².')],
    quiz: [
      num('lq-prp3-1', P3, 2, 'A ball falls 0.500 m in 0.319 s from rest. g in m s⁻²?', 9.83, 0.02, '2h/t².', 'm s⁻²'),
      mcq('lq-prp3-2', P3, 2, 'A delay in the electromagnet releasing the ball is…', ['a systematic error', 'a random error', 'a zero error in the ruler', 'not an error'], 'Same shift every time.'),
      num('lq-prp3-3', P3, 2, 'h ±0.2%, t ±0.3%. Percentage uncertainty in g?', 0.8, 0.01, '0.2 + 2 × 0.3.', '%'),
      mcq('lq-prp3-4', P3, 1, 'Why use light gates rather than a stopwatch?', ['They remove human reaction time', 'They are cheaper', 'They measure height', 'They remove air resistance'], 'Electronic timing.'),
      short('lq-prp3-5', P3, 2, 'Explain why plotting a graph is better than calculating g from one height.', ['Uses many readings / averages random error (B1)', 'Systematic error from release delay affects intercept, not gradient (B1)'], 'Graph method.', 2)
    ]
  },
  {
    id: 'l-phys-rp4', topicId: P4, subject: 'physics', title: 'RP4: determination of the Young modulus', minutes: 35, mode: 'learn',
    intro: 'Required practical 4 finds the Young modulus of a metal wire by loading it and measuring tiny extensions. This page explains why the wire is long and thin, how the reference wire removes errors, and why the diameter measurement dominates the uncertainty.',
    blocks: [
      spec('Determination of the Young modulus by a simple method (RP4, 3.4.2.2)', 'Young modulus = tensile stress / tensile strain = FL / (AΔL)'),
      keyterms([['Tensile stress', 'Force ÷ cross-sectional area, F/A (Pa).'], ['Tensile strain', 'Extension ÷ original length, ΔL/L (no unit).'], ['Young modulus E', 'Stress ÷ strain in the linear region (Pa).'], ['Limit of proportionality', 'Beyond it, extension is no longer proportional to force.']]),
      prior(['Area of a wire of diameter 0.28 mm', 'π(0.14 × 10⁻³)² = 6.16 × 10⁻⁸ m²'], ['E for steel', 'About 2 × 10¹¹ Pa']),
      h('Set-up and method'),
      diagram(rp4Pic, 'Searle\'s-type apparatus: the reference wire carries the vernier scale; the test wire is loaded. Plot F against extension.'),
      p('**Method.** Hang two identical long wires (about 2 m) from the same support. The reference wire carries a fixed load to keep it straight and holds a vernier scale; the test wire carries a marker against it. Measure L with a metre ruler and the diameter with a micrometer at several places and angles. Add masses in equal steps, recording the extension each time, then remove them and check the wire returns to its original length (still elastic).'),
      f('E = (F/A) / (ΔL/L) = FL / (AΔL)', 'Young modulus'),
      p('**Why a long, thin wire:** for a given force, extension ΔL = FL/(AE), so a long L and small A give the largest, most measurable extension. Even so, a 2 m steel wire might stretch only about 1 mm, which is why a vernier scale is needed.'),
      p('**Why a reference wire:** if the support sags or the room warms, both wires move or expand together, so the vernier, which measures one wire relative to the other, ignores it. Only the extension caused by the added load is measured.'),
      ex('Example 1', 'A steel wire of length 2.00 m and diameter 0.28 mm gives a graph of F against extension with gradient 6.2 N mm⁻¹. Find E.', ['A = π(0.14 × 10⁻³)² = 6.16 × 10⁻⁸ m²', 'Gradient = 6.2 × 10³ N m⁻¹ = EA/L', 'E = gradient × L / A = 6.2 × 10³ × 2.00 / 6.16 × 10⁻⁸'], 'E = 2.0 × 10¹¹ Pa'),
      p('**Uncertainties.** The diameter is the biggest problem: a micrometer reads to ±0.01 mm, which on 0.28 mm is 3.6%, and since A ∝ d², that becomes 7.1% in A. L (2.00 m ± 1 mm, 0.05%) is tiny by comparison. So measuring d carefully, at several points and in perpendicular directions, matters most.'),
      commonSkills(P4, 'lprp4-1'),
      mistake('Use only the straight-line part of the graph. If the loads go past the limit of proportionality, the gradient falls and E comes out too small.'),
      watch('Safety: wear eye protection in case the wire snaps, and keep a box of padding under the masses so they do not land on feet.'),
      exercise('Exercise · RP4', [
        q('A 1.5 m wire of area 2.0 × 10⁻⁷ m² extends 0.60 mm under 16 N. Find E.', 'E = FL/(AΔL) = 16 × 1.5 / (2.0e-7 × 0.60e-3) = 2.0 × 10¹¹ Pa'),
        q('Why is the diameter measured in several places?', 'The wire may not be uniform / may not be perfectly circular; averaging reduces random error'),
        q('Why must the wire be straightened with a small load before measuring L?', 'Kinks would straighten out and add false extension'),
        q('d = 0.28 ± 0.01 mm. Find the percentage uncertainty in A.', '2 × 3.6% = 7.1%', undefined, 'P'),
        q('How would you check that the wire has not exceeded its elastic limit?', 'Unload and check the extension returns to zero', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Explain how the Young modulus can be found from a graph of force against extension. [3]', 3, ['Gradient = F/ΔL in linear region (B1)', 'E = gradient × L / A (B1)', 'A = πd²/4 with d measured by micrometer (B1)']),
      stretch('Energy stored', [p('The area under the force–extension graph is the elastic strain energy, ½FΔL in the linear region. Dividing by the wire\'s volume AL gives energy per unit volume = ½ × stress × strain, a quantity engineers use to compare materials for springs and shock absorbers.')]),
      link('PMT\'s AQA Physics required practical guide for RP4 is on the Notes tab.')
    ],
    summary: ['E = FL/(AΔL) in the linear region', 'Long, thin wire: bigger extension', 'Reference wire cancels sag and thermal expansion', 'Gradient of F–ΔL = EA/L', 'Diameter dominates uncertainty (counted twice)'],
    checks: [mcq('lc-prp4-1', P4, 2, 'The reference wire is used to…', ['cancel sagging of the support and temperature effects', 'increase the extension', 'measure the diameter', 'carry the added masses'], 'Relative measurement.')],
    quiz: [
      num('lq-prp4-1', P4, 2, 'Gradient 6.2 × 10³ N m⁻¹, L = 2.00 m, A = 6.16 × 10⁻⁸ m². E in units of 10¹¹ Pa?', 2.01, 0.03, 'E = gradient × L ÷ A = 2.01 × 10¹¹ Pa.'),
      mcq('lq-prp4-2', P4, 2, 'Which measurement contributes the largest percentage uncertainty?', ['Diameter', 'Original length', 'Mass of the loads', 'g'], 'Small and squared.'),
      mcq('lq-prp4-3', P4, 1, 'Strain has units of…', ['none', 'Pa', 'N', 'm'], 'Ratio of lengths.'),
      mcq('lq-prp4-4', P4, 2, 'Using loads beyond the limit of proportionality makes the calculated E…', ['too small', 'too large', 'unchanged', 'negative'], 'Extension grows faster.'),
      short('lq-prp4-5', P4, 2, 'Explain why the wire used is long and thin.', ['Extension ∝ L/A (B1)', 'Larger extension, so smaller percentage uncertainty (B1)'], 'Dimensions.', 2)
    ]
  },
  {
    id: 'l-phys-rp5', topicId: P5, subject: 'physics', title: 'RP5: resistivity of a wire', minutes: 25, mode: 'learn',
    intro: 'Required practical 5 finds the resistivity of a metal wire from a graph of resistance against length. The full theory is in the resistivity lesson; this page is the practical checklist: method, graph, uncertainties and what examiners look for.',
    blocks: [
      spec('Determination of resistivity of a wire using a micrometer, ammeter and voltmeter (RP5, 3.5.1.3)', 'ρ = RA/L'),
      keyterms([['Resistivity ρ', 'Resistance of a 1 m length with 1 m² cross-section; a property of the material (Ω m).'], ['Contact resistance', 'Extra resistance where the crocodile clips touch the wire.']]),
      prior(['Area from d = 0.30 mm', 'π(0.15 × 10⁻³)² = 7.07 × 10⁻⁸ m²'], ['R from V = 1.20 V, I = 0.40 A', '3.0 Ω']),
      diagram(rp5Pic, 'Plot R against L; the gradient is ρ/A.'),
      p('**Method.** Tape the wire to a metre ruler. Connect a power supply, ammeter and a crocodile clip at the zero end, with a second sliding clip, and a voltmeter across the length between the clips. For lengths from about 0.10 to 1.00 m, record V and I and find R = V/I. Measure the diameter with a micrometer at several points and angles. Switch off between readings.'),
      f('R = (ρ/A) L', 'so gradient = ρ/A'),
      ex('Example 1', 'The gradient of R against L is 6.9 Ω m⁻¹ and the mean diameter is 0.30 mm. Find ρ.', ['A = π(0.15 × 10⁻³)² = 7.07 × 10⁻⁸ m²', 'ρ = gradient × A = 6.9 × 7.07 × 10⁻⁸'], 'ρ = 4.9 × 10⁻⁷ Ω m (constantan)'),
      p('**Why a graph:** the clips add a constant contact resistance to every reading. This moves the line up (a positive intercept), but the gradient is unchanged, so ρ from the gradient is free of that systematic error.'),
      p('**Why switch off and keep the current low:** current heats the wire, and resistivity of a metal rises with temperature. Heating during the experiment would make later readings too high.'),
      commonSkills(P5, 'lprp5-1'),
      mistake('Measuring the diameter once and in one direction. Wires are not perfectly round or uniform; take at least five readings at different points and rotate the micrometer.'),
      watch('Check the micrometer for zero error before use, and correct every reading by it.'),
      exercise('Exercise · RP5', [
        q('Why is the wire taped to the ruler?', 'Keeps it straight so the measured length is accurate'),
        q('The graph has gradient 15.0 Ω m⁻¹ and A = 3.14 × 10⁻⁸ m². Find ρ.', '4.7 × 10⁻⁷ Ω m'),
        q('Explain why the R–L graph may not pass through the origin.', 'Contact resistance at the clips / resistance of leads adds a constant; gradient unaffected', undefined, 'P')
      ]),
      h('Exam question'),
      exam('Describe how a student could determine the resistivity of a wire. [5]', 5, ['Measure diameter with micrometer at several points; mean; A = πd²/4 (B1)', 'Circuit: ammeter in series, voltmeter across length between clips (B1)', 'Vary length; record V and I; R = V/I (B1)', 'Plot R against L; gradient = ρ/A (B1)', 'ρ = gradient × A; low current / switch off to avoid heating (B1)']),
      link('The full theory is in the resistivity lesson in Physics: electricity. PMT\'s RP5 guide is on the Notes tab.')
    ],
    summary: ['R = ρL/A; plot R against L', 'ρ = gradient × A', 'Micrometer: several readings, check zero error', 'Contact resistance: intercept only', 'Low current, switch off: avoid heating'],
    checks: [mcq('lc-prp5-1', P5, 2, 'Contact resistance at the clips affects the R–L graph\'s…', ['intercept only', 'gradient only', 'both', 'neither'], 'Constant addition.')],
    quiz: [
      num('lq-prp5-1', P5, 2, 'Gradient 6.9 Ω m⁻¹, d = 0.30 mm. ρ in units of 10⁻⁷ Ω m?', 4.88, 0.05, 'gradient × πd²/4.'),
      mcq('lq-prp5-2', P5, 1, 'The diameter is measured with a…', ['micrometer', 'metre ruler', 'protractor', 'voltmeter'], 'Resolution 0.01 mm.'),
      mcq('lq-prp5-3', P5, 2, 'Why should the current be kept low?', ['To stop the wire heating and its resistance rising', 'To protect the voltmeter', 'To make the graph curve', 'To increase contact resistance'], 'Temperature.'),
      short('lq-prp5-4', P5, 2, 'Explain why ρ is found from a gradient rather than a single reading.', ['Uses many readings / reduces random error (B1)', 'Contact/lead resistance only shifts the intercept (B1)'], 'Graph.', 2)
    ]
  },
  {
    id: 'l-phys-rp6', topicId: P6, subject: 'physics', title: 'RP6: emf and internal resistance', minutes: 25, mode: 'learn',
    intro: 'Required practical 6 finds the emf and internal resistance of a cell from a graph of terminal pd against current. This page covers the circuit, why the graph is a straight line, and how to stop the cell\'s internal resistance changing during the experiment.',
    blocks: [
      spec('Investigation of the emf and internal resistance of electric cells and batteries by measuring the variation of the terminal pd of the cell with current in it (RP6, 3.5.1.6)', 'ε = I(R + r); V = ε − Ir'),
      keyterms([['emf ε', 'Energy transferred per coulomb by the cell (V).'], ['Internal resistance r', 'Resistance inside the cell; it wastes energy as the current flows.'], ['Terminal pd V', 'The pd across the cell\'s terminals when a current flows.'], ['Lost volts', 'Ir: the pd across the internal resistance.']]),
      prior(['ε = 1.5 V, I = 0.4 A, r = 0.85 Ω: terminal pd?', '1.5 − 0.34 = 1.16 V'], ['y = mx + c: which is V = ε − Ir?', 'y = V, x = I, m = −r, c = ε']),
      diagram(rp6Pic, 'Vary the external resistance; plot terminal pd against current.'),
      p('**Method.** Connect the cell in series with an ammeter and a variable resistor (with a fixed protective resistor if the current could get too high), and a voltmeter across the cell\'s terminals. Change the resistance to get about six pairs of V and I readings. Open the switch between readings.'),
      f('V = ε − Ir', 'compare y = c + mx'),
      p('**Why a straight line:** rearranging gives V = −rI + ε. Plotting V (y-axis) against I (x-axis) gives a straight line with y-intercept ε (the pd when no current flows, so no lost volts) and gradient −r.'),
      ex('Example 1', 'A V–I graph has intercept 1.52 V and gradient −0.85 V A⁻¹. Find ε and r, and the terminal pd at 0.40 A.', ['ε = intercept = 1.52 V', 'r = −gradient = 0.85 Ω', 'V = 1.52 − 0.40 × 0.85'], 'ε = 1.52 V, r = 0.85 Ω, V = 1.18 V'),
      p('**Why open the switch between readings:** a current warms the cell and drains it, and both change ε and r during the experiment. Keeping currents short and small keeps them constant so the graph stays a straight line.'),
      commonSkills(P6, 'lprp6-1'),
      mistake('The voltmeter goes across the cell, not across the variable resistor. If it were across the resistor and the ammeter were also in that loop, the reading would include the ammeter\'s pd too.'),
      watch('Rechargeable cells can deliver very large currents if shorted and get hot. Always include a protective resistor and never connect the terminals directly together.'),
      exercise('Exercise · RP6', [
        q('A cell has ε = 1.6 V and r = 0.50 Ω. Find V when I = 0.80 A.', '1.6 − 0.40 = 1.2 V'),
        q('What does the x-intercept of the V–I graph represent?', 'The short-circuit current ε/r (when V = 0)'),
        q('Why is a high-resistance voltmeter needed?', 'So negligible current flows through it and it does not change the circuit'),
        q('Two readings: 1.30 V at 0.20 A and 1.00 V at 0.50 A. Find r and ε.', 'r = 0.30/0.30 = 1.0 Ω; ε = 1.30 + 0.20 × 1.0 = 1.50 V', undefined, 'P'),
        q('Explain why the graph may curve at high currents.', 'Cell heats / chemicals deplete, so r rises and ε falls during readings', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how to determine the emf and internal resistance of a cell. [4]', 4, ['Circuit: cell, ammeter, variable resistor in series; voltmeter across cell (B1)', 'Vary resistance; record V and I for at least five values (B1)', 'Plot V against I (B1)', 'ε = y-intercept; r = −gradient (B1)']),
      link('The full theory is in the emf and internal resistance lesson in Physics: electricity. PMT\'s RP6 guide is on the Notes tab.')
    ],
    summary: ['V = ε − Ir', 'Plot V against I', 'y-intercept = ε; gradient = −r', 'Open switch between readings; low current', 'Protective resistor; voltmeter across the cell'],
    checks: [mcq('lc-prp6-1', P6, 2, 'On a V–I graph for a cell, the gradient equals…', ['−r', 'ε', 'r/ε', '1/r'], 'V = ε − Ir.')],
    quiz: [
      num('lq-prp6-1', P6, 2, 'Intercept 1.52 V, gradient −0.85 V A⁻¹. Terminal pd at 0.40 A?', 1.18, 0.01, '1.52 − 0.34.', 'V'),
      mcq('lq-prp6-2', P6, 1, 'The y-intercept of the V–I graph is…', ['the emf', 'the internal resistance', 'the short-circuit current', 'zero'], 'No current, no lost volts.'),
      mcq('lq-prp6-3', P6, 2, 'Why open the switch between readings?', ['To stop the cell heating and its r changing', 'To reset the ammeter', 'To increase the emf', 'To reduce contact resistance'], 'Keep r constant.'),
      short('lq-prp6-4', P6, 2, 'Explain why the terminal pd falls as current increases.', ['More current means more lost volts Ir across internal resistance (B1)', 'V = ε − Ir, so V decreases (B1)'], 'Lost volts.', 2)
    ]
  }
]
