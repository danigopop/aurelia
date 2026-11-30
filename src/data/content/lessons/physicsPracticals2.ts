import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// AQA 7408 required practicals 7 to 12, as full practical pages: aim, apparatus, method, analysis by graph,
// uncertainties, safety and improvements. g = 9.81 N kg⁻¹. Every number checked in Python.

const P7 = 'physics-practicals-7', P8 = 'physics-practicals-8', P9 = 'physics-practicals-9', P10 = 'physics-practicals-10', P11 = 'physics-practicals-11', P12 = 'physics-practicals-12'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const dot = (x: number, y: number, c: string = col.gold) => circle(x, y, 3.2, { fill: c, color: c })
const spring = (x: number, y0: number, y1: number, c: string) => {
  const n = 10, dy = (y1 - y0) / n
  let d = `M ${x} ${y0}`
  for (let i = 0; i < n; i++) d += ` L ${x + (i % 2 ? -8 : 8)} ${y0 + dy * (i + 0.5)}`
  return path(d + ` L ${x} ${y1}`, { color: c })
}

const rp7Pic = svg(660, 230, [
  line(20, 20, 260, 20, { width: 3 }),
  spring(70, 20, 110, col.blue), `<rect x="56" y="110" width="28" height="28" rx="3" ${panel} stroke="${col.blue}" stroke-width="1.6"/>`, lbl(70, 158, 'mass on spring', col.blue, 'middle', 10),
  line(66, 124, 104, 124, { dash: '3 3', color: col.gold }), lbl(108, 128, 'fiducial marker', col.gold, 'start', 9.5),
  line(200, 20, 160, 150, { color: col.green }), circle(158, 156, 8, { fill: col.green, color: col.green }), line(200, 20, 200, 170, { dash: '4 3', opacity: 0.5 }),
  lbl(206, 100, 'pendulum, length l', col.green, 'start', 10), lbl(206, 114, '(to centre of bob)', col.green, 'start', 9.5),
  axes(400, 200, 230, 170, 'm / kg', 'T² / s²'), line(400, 200, 610, 50, { color: col.blue }),
  ...[1, 2, 3, 4, 5].map(i => dot(400 + i * 40, 200 - i * 28.6)),
  lbl(410, 90, 'gradient = 4π²/k', col.blue, 'start', 11), lbl(410, 222, 'pendulum: T² against l, gradient 4π²/g', col.green, 'start', 9.5)
].join(''))

const rp8Pic = svg(660, 220, [
  axes(50, 190, 250, 160, '1/V', 'p'), line(50, 190, 280, 50, { color: col.blue }), ...[1, 2, 3, 4, 5].map(i => dot(50 + i * 42, 190 - i * 25.6)),
  lbl(70, 60, 'Boyle: p ∝ 1/V', col.blue, 'start', 11), lbl(70, 76, '(constant T, constant mass)', undefined, 'start', 9.5),
  line(330, 190, 640, 190, { width: 1.3 }), arrow(560, 200, 560, 40, { width: 1.3 }), lbl(566, 46, 'V', undefined, 'start', 11), lbl(636, 206, 'θ / °C', undefined, 'end', 10),
  line(345, 190, 630, 70, { color: col.rose, dash: '5 4' }), line(560, 99.5, 630, 70, { color: col.rose }),
  ...[0, 1, 2, 3].map(i => dot(570 + i * 18, 95.3 - i * 7.6, col.rose)),
  lbl(345, 210, '−273 °C', col.rose, 'middle', 10), lbl(340, 60, 'Charles: extrapolate to V = 0', col.rose, 'start', 10.5), lbl(340, 76, 'to find absolute zero', col.rose, 'start', 10.5),
  lbl(562, 204, '0', undefined, 'start', 9.5)
].join(''))

const rp9Pic = svg(660, 220, [
  axes(50, 190, 250, 160, 't / s', 'V / V'), plot(50, 190, 240, 150, t => Math.exp(-t / 22.09), 0, 90, 0, 1, { color: col.blue }),
  line(50, 115, 50 + 240 * 15.3 / 90, 115, { dash: '4 3', color: col.gold }), line(50 + 240 * 15.3 / 90, 115, 50 + 240 * 15.3 / 90, 190, { dash: '4 3', color: col.gold }),
  lbl(50 + 240 * 15.3 / 90 + 4, 108, 'V₀/2 at t½ = 0.69RC', col.gold, 'start', 10), lbl(130, 60, 'V = V₀ e^(−t/RC)', col.blue, 'start', 11),
  axes(380, 190, 250, 160, 't / s', 'ln V'), line(380, 50, 610, 160, { color: col.purple }), ...[0, 1, 2, 3, 4].map(i => dot(400 + i * 48, 59.6 + i * 23)),
  lbl(480, 70, 'gradient = −1/RC', col.purple, 'start', 11), lbl(386, 46, 'intercept ln V₀', undefined, 'start', 10)
].join(''))

const rp10Pic = svg(660, 220, [
  `<rect x="60" y="150" width="200" height="40" rx="6" ${panel} stroke="currentColor" stroke-width="1.6"/>`, lbl(160, 176, 'top-pan balance: 102.40 g', undefined, 'middle', 10.5),
  `<rect x="90" y="90" width="140" height="60" rx="4" fill="none" stroke="${col.faint}" stroke-width="1.6"/>`, lbl(160, 104, 'U-shaped steel yoke', undefined, 'middle', 9.5),
  `<rect x="96" y="110" width="44" height="34" fill="${col.rose}" fill-opacity=".3" stroke="${col.rose}"/>`, lbl(118, 131, 'N', col.rose, 'middle', 12),
  `<rect x="180" y="110" width="44" height="34" fill="${col.blue}" fill-opacity=".3" stroke="${col.blue}"/>`, lbl(202, 131, 'S', col.blue, 'middle', 12),
  line(20, 127, 300, 127, { color: col.gold, width: 3 }), lbl(20, 212, 'Gold: stiff wire, clamped, carrying current I', col.gold, 'start', 10),
  lbl(330, 50, 'The wire is fixed. The force on the wire is', undefined, 'start', 10.5), lbl(330, 68, 'matched by an equal and opposite force on', undefined, 'start', 10.5), lbl(330, 86, 'the magnets (Newton\'s third law), changing', undefined, 'start', 10.5), lbl(330, 104, 'the balance reading.', undefined, 'start', 10.5),
  lbl(330, 140, 'F = (change in mass reading) × g = BIl', col.gold, 'start', 10.5), lbl(330, 164, 'Plot Δm against I: gradient = Bl/g', col.blue, 'start', 10.5), lbl(330, 182, 'l = length of wire inside the field', undefined, 'start', 10)
].join(''))

const rp11Pic = svg(660, 210, [
  `<ellipse cx="120" cy="100" rx="30" ry="70" fill="none" stroke="${col.blue}" stroke-width="3"/>`, lbl(120, 190, 'field coil (ac supply)', col.blue, 'middle', 10),
  ...[60, 80, 100, 120, 140].map(y => arrow(150, y, 300, y, { color: col.faint, width: 1.2 })), lbl(225, 52, 'alternating B', undefined, 'middle', 10),
  `<ellipse cx="340" cy="100" rx="10" ry="30" fill="none" stroke="${col.gold}" stroke-width="3" transform="rotate(-30 340 100)"/>`, lbl(340, 150, 'search coil, N turns', col.gold, 'middle', 10),
  path('M 340 60 A 40 40 0 0 1 372 74', { color: col.green }), lbl(378, 70, 'θ', col.green, 'start', 12),
  line(350, 126, 470, 150), line(330, 126, 470, 160), box(470, 120, 150, 70, 'Oscilloscope', { color: col.purple, size: 11 }),
  lbl(460, 40, 'Peak emf ∝ peak flux linkage', undefined, 'start', 10.5), lbl(460, 58, 'NΦ = BAN cos θ', col.gold, 'start', 10.5), lbl(460, 76, 'Plot peak emf against cos θ', col.green, 'start', 10.5)
].join(''))

const rp12Pic = svg(660, 220, [
  `<rect x="40" y="90" width="40" height="30" rx="3" fill="${col.rose}" fill-opacity=".25" stroke="${col.rose}"/>`, lbl(60, 140, 'γ source', col.rose, 'middle', 10), lbl(60, 154, '(tongs only)', col.rose, 'middle', 9.5),
  `<rect x="220" y="92" width="90" height="26" rx="13" fill="none" stroke="${col.blue}" stroke-width="1.6"/>`, lbl(265, 140, 'GM tube', col.blue, 'middle', 10), line(310, 105, 340, 105), box(340, 88, 70, 34, 'Counter', { color: col.purple, size: 10 }),
  line(80, 170, 220, 170, { color: col.faint }), line(80, 164, 80, 176, { color: col.faint }), line(220, 164, 220, 176, { color: col.faint }), lbl(150, 190, 'd (metre ruler)', undefined, 'middle', 10),
  axes(450, 200, 190, 170, 'd / m', '1/√(C − C₀)'), line(430, 196, 630, 50, { color: col.green }), ...[1, 2, 3, 4, 5].map(i => dot(430 + i * 36 + 4, 196 - (i * 36 + 4) * 0.73)),
  lbl(446, 214, 'x-intercept = −e', col.green, 'start', 9.5), lbl(640, 170, 'straight line if', col.green, 'end', 10), lbl(640, 184, 'inverse-square law holds', col.green, 'end', 10)
].join(''))

export const physicsPracticals2Lessons: Lesson[] = [
  {
    id: 'l-phys-rp7', topicId: P7, subject: 'physics', title: 'RP7: simple harmonic motion, mass-spring and pendulum', minutes: 35, mode: 'learn',
    intro: 'Required practical 7 investigates how the period of a mass-spring system depends on the mass, and how the period of a simple pendulum depends on its length. This page covers timing many oscillations, the fiducial marker, the T² graphs, and finding k and g from gradients.',
    blocks: [
      spec('Investigation into simple harmonic motion using a mass–spring system and a simple pendulum (RP7, 3.6.1.3)', 'T = 2π√(m/k); T = 2π√(l/g)'),
      keyterms([['Period T', 'Time for one complete oscillation.'], ['Fiducial marker', 'A fixed reference mark at the equilibrium position to start and stop timing.'], ['Spring constant k', 'Force per unit extension (N m⁻¹).']]),
      prior(['T = 2π√(m/k): square both sides', 'T² = 4π²m/k'], ['30.0 s for 20 oscillations', 'T = 1.50 s']),
      h('Set-up and method'),
      diagram(rp7Pic, 'Time oscillations through the equilibrium position; plot T² against m (or l).'),
      p('**Mass-spring.** Hang a mass from a spring, pull it down a small distance and release. Time 20 oscillations with a stopwatch, starting and stopping as the mass passes the fiducial marker at the equilibrium position, and divide by 20. Repeat and average, then change the mass in steps.'),
      p('**Pendulum.** Measure l from the point of suspension to the centre of the bob. Displace by a small angle (under about 10°) and time 20 oscillations through the equilibrium position. Repeat for a range of lengths.'),
      f('T² = (4π²/k) m        T² = (4π²/g) l'),
      p('**Why time 20 oscillations:** human reaction time adds about ±0.1 s at the start and the end. Spread over 20 periods of about 1.5 s (30 s), that is under 1% instead of nearly 10% for a single period. **Why time at the equilibrium position:** the mass moves fastest there, so the moment it passes the marker is sharply defined; at the turning points it moves slowly and the exact moment is hard to judge.'),
      ex('Example 1', 'A graph of T² against m has gradient 1.60 s² kg⁻¹. Find k.', ['Gradient = 4π²/k', 'k = 4π² / 1.60'], 'k = 24.7 N m⁻¹'),
      ex('Example 2', 'A pendulum graph of T² against l has gradient 4.03 s² m⁻¹. Find g.', ['Gradient = 4π²/g', 'g = 4π² / 4.03'], 'g = 9.80 m s⁻²'),
      tryIt(num('lprp7-1', P7, 2, 'Find T (s) for a 0.50 kg mass on a spring with k = 24.7 N m⁻¹.', 0.894, 0.005, '2π√(0.50/24.7) = 0.894 s.', 's')),
      mistake('The pendulum formula only holds for small angles (sin θ ≈ θ). Large swings give a longer period than the formula predicts, so keep the angle under about 10°.'),
      watch('Plot T² rather than T. T ∝ √m gives a curve; T² ∝ m gives a straight line through the origin, whose gradient is easy to use.'),
      exercise('Exercise · RP7', [
        q('20 oscillations take 26.4 s. Find T.', '1.32 s'),
        q('Why is the mass of the spring a problem, and how does it show on the graph?', 'Part of the spring oscillates too, adding effective mass; the T²–m line has a small negative m-intercept (positive T² intercept)'),
        q('A pendulum has l = 0.80 m. Predict T.', '2π√(0.80/9.81) = 1.79 s'),
        q('Explain why the pendulum length is measured to the centre of the bob.', 'The bob behaves as if its mass is concentrated at its centre of mass', undefined, 'P'),
        q('Suggest an improvement over a stopwatch for timing.', 'A light gate / motion sensor and data logger at the equilibrium position, removing reaction time', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how a student could determine the spring constant k using the mass-spring system. [4]', 4, ['Time 10–20 oscillations, using fiducial marker at equilibrium; divide to get T (B1)', 'Repeat and average for each mass (B1)', 'Vary mass over a range (≥ 5 values) (B1)', 'Plot T² against m; k = 4π² / gradient (B1)']),
      stretch('Large-angle pendulum', [p('For amplitude θ₀ the period is approximately T₀(1 + θ₀²/16), with θ₀ in radians. At 10° (0.175 rad) the increase is only 0.2%, but at 30° it is 1.7%, already more than the timing uncertainty of a good experiment.')]),
      link('PMT\'s AQA Physics required practical guide for RP7 is on the Notes tab.')
    ],
    summary: ['Time 20 oscillations through equilibrium', 'Fiducial marker; small amplitude for pendulum', 'T² against m: gradient 4π²/k', 'T² against l: gradient 4π²/g', 'Repeat and average to cut random error'],
    checks: [mcq('lc-prp7-1', P7, 2, 'Timing starts as the mass passes the equilibrium position because…', ['it moves fastest there, so the moment is sharp', 'it is stationary there', 'the spring is longest there', 'the force is maximum there'], 'Speed is maximum.')],
    quiz: [
      num('lq-prp7-1', P7, 2, 'Gradient of T² against m is 1.60 s² kg⁻¹. k in N m⁻¹?', 24.7, 0.1, '4π²/1.60.', 'N m⁻¹'),
      num('lq-prp7-2', P7, 2, 'Gradient of T² against l is 4.03 s² m⁻¹. g in m s⁻²?', 9.80, 0.02, '4π²/4.03.', 'm s⁻²'),
      mcq('lq-prp7-3', P7, 1, 'Timing 20 oscillations rather than 1 mainly reduces…', ['the percentage uncertainty from reaction time', 'the amplitude', 'the spring constant', 'air resistance'], 'Spread the error.'),
      short('lq-prp7-4', P7, 2, 'Explain why the pendulum should be released from a small angle.', ['T = 2π√(l/g) assumes small-angle approximation / sin θ ≈ θ (B1)', 'Large angles increase the period / motion not SHM (B1)'], 'Small angle.', 2)
    ]
  },
  {
    id: 'l-phys-rp8', topicId: P8, subject: 'physics', title: 'RP8: Boyle\'s law and Charles\'s law', minutes: 35, mode: 'learn',
    intro: 'Required practical 8 investigates the gas laws: pressure against volume at constant temperature (Boyle) and volume against temperature at constant pressure (Charles), including estimating absolute zero by extrapolation.',
    blocks: [
      spec('Investigation of Boyle\'s (constant temperature) law and Charles\'s (constant pressure) law for a gas (RP8, 3.6.2.2)'),
      keyterms([['Boyle\'s law', 'For a fixed mass of gas at constant temperature, pV = constant.'], ['Charles\'s law', 'For a fixed mass of gas at constant pressure, V ∝ T (T in kelvin).'], ['Absolute zero', '0 K = −273 °C: where an ideal gas would have zero volume and pressure.']]),
      prior(['20 °C in kelvin', '293 K'], ['If pV is constant, what happens to p when V halves?', 'p doubles']),
      h('Boyle\'s law'),
      p('**Method.** Trap air in a sealed syringe or a tube of oil connected to a Bourdon gauge and pump. Change the pressure in steps and read the volume each time. **Wait** a minute after each change so the gas returns to room temperature, since compressing it warms it. Plot p against 1/V.'),
      diagram(rp8Pic, 'Left: p against 1/V is a straight line through the origin. Right: V against θ extrapolates to about −273 °C.'),
      p('**Why plot p against 1/V:** p = constant × (1/V) has the form y = mx, a straight line through the origin, which is easy to judge. A p–V graph is a curve (a hyperbola), and it is hard to tell by eye if a curve is exactly 1/V.'),
      h('Charles\'s law'),
      p('**Method.** A capillary tube with a bead of concentrated sulfuric acid trapping a column of air (or a syringe in a water bath) is heated in a water bath. Stir, wait for the temperature to settle, then read the length of the air column, which is proportional to its volume, against temperature. Plot V (or length) against θ in °C and extend the line back to V = 0.'),
      ex('Example 1', 'A trapped gas has volume 50.0 cm³ at 20 °C. Find its volume at 80 °C at constant pressure.', ['Use kelvin: T₁ = 293 K, T₂ = 353 K', 'V₂ = V₁ × T₂/T₁ = 50.0 × 353 / 293'], '60.2 cm³'),
      tryIt(mcq('lprp8-1', P8, 2, 'For Charles\'s law, extrapolating V against θ (°C) to V = 0 gives approximately…', ['−273 °C', '0 °C', '273 °C', '−100 °C'], 'Absolute zero.')),
      mistake('Always convert to kelvin in calculations. V ∝ T only for absolute temperature; doubling from 20 °C to 40 °C does not double the volume.'),
      watch('Safety: concentrated sulfuric acid is corrosive (eye protection, gloves); pressure apparatus can fail, so do not exceed the gauge\'s rated pressure and use safety screens.'),
      exercise('Exercise · RP8', [
        q('A gas at 100 kPa occupies 40 cm³. Find its pressure when compressed to 25 cm³ at constant temperature.', '160 kPa'),
        q('Why must you wait after compressing the gas before taking a reading?', 'Compression warms the gas; Boyle\'s law needs constant temperature'),
        q('Why is a narrow capillary tube useful in Charles\'s law?', 'Small volume changes give measurable length changes; volume ∝ length for uniform bore'),
        q('Explain why the Charles\'s-law line may give absolute zero slightly different from −273 °C.', 'Air is not a perfect ideal gas; temperature of gas lags the bath; uncertainty in reading length; long extrapolation magnifies errors', undefined, 'P'),
        q('Explain why the p–1/V line should pass through the origin.', 'pV = constant gives p = k(1/V), proportional, so zero intercept', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how to verify Boyle\'s law for a fixed mass of air. [4]', 4, ['Trap air; measure volume and pressure (gauge) (B1)', 'Change pressure in steps; wait for temperature to return to room temperature (B1)', 'Record V for at least 5 pressures (B1)', 'Plot p against 1/V: straight line through origin confirms (B1)']),
      stretch('Why a long extrapolation is risky', [p('In Charles\'s experiment data cover perhaps 20–80 °C, but the line is extended about 300 °C beyond the data. Any small error in the gradient swings the intercept by tens of degrees. Measuring over a wider temperature range, and using a line of best fit with error bars to find the steepest and shallowest lines, gives an uncertainty for the absolute zero estimate.')]),
      link('PMT\'s AQA Physics required practical guide for RP8 is on the Notes tab.')
    ],
    summary: ['Boyle: pV constant at constant T; plot p against 1/V', 'Wait after compressing so T returns to room temperature', 'Charles: V ∝ T at constant p; plot V against θ', 'Extrapolate to V = 0: about −273 °C', 'Use kelvin in calculations'],
    checks: [mcq('lc-prp8-1', P8, 2, 'To show Boyle\'s law with a straight line, plot…', ['p against 1/V', 'p against V', 'V against T', 'pV against p²'], 'Linearise.')],
    quiz: [
      num('lq-prp8-1', P8, 2, 'V = 50.0 cm³ at 20 °C. Volume at 80 °C at constant pressure (cm³)?', 60.2, 0.1, '50 × 353/293.', 'cm³'),
      num('lq-prp8-2', P8, 2, '100 kPa at 40 cm³ compressed to 25 cm³ at constant T. New p (kPa)?', 160, 0.5, '100 × 40/25.', 'kPa'),
      mcq('lq-prp8-3', P8, 2, 'Which variable must be kept constant in Boyle\'s law?', ['Temperature', 'Pressure', 'Volume', 'Density'], 'Isothermal.'),
      short('lq-prp8-4', P8, 2, 'Explain how Charles\'s law data can be used to estimate absolute zero.', ['Plot V against temperature in °C (B1)', 'Extrapolate line to V = 0; temperature at intercept ≈ absolute zero (B1)'], 'Extrapolate.', 2)
    ]
  },
  {
    id: 'l-phys-rp9', topicId: P9, subject: 'physics', title: 'RP9: charge and discharge of a capacitor', minutes: 35, mode: 'learn',
    intro: 'Required practical 9 records how the pd across a capacitor falls as it discharges through a resistor, and uses a log graph to find the time constant RC. This page covers the circuit, data logging versus stopwatch, the ln V graph and the half-life shortcut.',
    blocks: [
      spec('Investigation of the charge and discharge of capacitors; analysis techniques should include log-linear plotting leading to a determination of the time constant RC (RP9, 3.7.4.4)', 'V = V₀ e^(−t/RC)'),
      keyterms([['Time constant RC', 'Time for V (or Q, I) to fall to 1/e ≈ 37% of its starting value.'], ['Half-life t½', 'Time to halve: t½ = RC ln 2 ≈ 0.69RC.'], ['Log-linear plot', 'ln V against t: turns an exponential decay into a straight line.']]),
      prior(['ln(e^x)', 'x'], ['47 kΩ × 470 µF', '22.1 s']),
      h('Method'),
      p('**Method.** Charge a capacitor (e.g. 470 µF) through a two-way switch from a dc supply, then switch so it discharges through a large resistor (e.g. 47 kΩ). Record the pd across the capacitor with a voltmeter every 5 or 10 s, or with a data logger. A large RC (tens of seconds) makes manual readings practical. Repeat and average.'),
      diagram(rp9Pic, 'Left: exponential decay of V. Right: ln V against t is a straight line of gradient −1/RC.'),
      f('ln V = ln V₀ − t / RC'),
      p('**Why plot ln V:** taking natural logs of V = V₀e^(−t/RC) gives ln V = −(1/RC)t + ln V₀, which is y = mx + c. A straight line confirms the exponential model, and its gradient gives RC using all the data at once, rather than reading one point off a curve.'),
      ex('Example 1', 'R = 47 kΩ and C = 470 µF, charged to 12 V. Find RC, the gradient of ln V against t, the half-life, and V after 30 s.', ['RC = 47 × 10³ × 470 × 10⁻⁶ = 22.1 s', 'Gradient = −1/RC = −0.0453 s⁻¹', 't½ = 0.693 × 22.1 = 15.3 s', 'V = 12e^(−30/22.1)'], 'RC = 22.1 s, gradient −0.0453 s⁻¹, t½ = 15.3 s, V = 3.09 V'),
      tryIt(mcq('lprp9-1', P9, 2, 'A ln V against t graph has gradient −0.050 s⁻¹. RC = …', ['20 s', '0.050 s', '−20 s', '5 s'], 'RC = −1/gradient.')),
      mistake('Using log₁₀ by mistake. If you plot lg V the gradient is −1/(2.303RC), not −1/RC. Use ln throughout.'),
      watch('Capacitor tolerance is often ±20%, so RC from the graph may differ noticeably from the labelled values; this is a valid point in an evaluation. Electrolytic capacitors must be connected the right way round.'),
      exercise('Exercise · RP9', [
        q('Find RC for 100 kΩ and 220 µF.', '22 s'),
        q('V falls from 10 V to 5 V in 12 s. Find RC.', 'RC = 12 / ln 2 = 17.3 s'),
        q('Why is a large RC chosen when using a stopwatch?', 'Discharge is slow, so readings at regular intervals can be taken accurately by hand'),
        q('A ln V against t line has intercept 2.48. Find V₀.', 'e^2.48 = 11.9 V', undefined, 'P'),
        q('Explain why the voltmeter must have a very high resistance.', 'It is in parallel with the capacitor; a low resistance would provide another discharge path and reduce the effective R', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how the time constant of a capacitor-resistor circuit can be found experimentally. [4]', 4, ['Charge capacitor, then discharge through resistor (B1)', 'Record V at regular time intervals (stopwatch or data logger) (B1)', 'Plot ln V against t (B1)', 'RC = −1 / gradient (B1)']),
      stretch('Charging', [p('While charging, V rises as V = V₀(1 − e^(−t/RC)). To linearise, plot ln(V₀ − V) against t: again a straight line of gradient −1/RC. The current in both charging and discharging decays as I = I₀e^(−t/RC), so a microammeter reading over time works just as well.')]),
      link('PMT\'s AQA Physics required practical guide for RP9 is on the Notes tab.')
    ],
    summary: ['Discharge through R; record V at intervals', 'V = V₀e^(−t/RC)', 'Plot ln V against t: gradient −1/RC', 't½ = 0.69RC', 'Large RC for manual timing; high-resistance voltmeter'],
    checks: [mcq('lc-prp9-1', P9, 2, 'After one time constant, V has fallen to about…', ['37% of V₀', '50% of V₀', '63% of V₀', '0'], '1/e.')],
    quiz: [
      num('lq-prp9-1', P9, 2, 'RC for 47 kΩ and 470 µF (s)?', 22.1, 0.1, '47e3 × 470e-6.', 's'),
      num('lq-prp9-2', P9, 2, 'Half-life (s) when RC = 22.1 s?', 15.3, 0.1, '0.693 × 22.1.', 's'),
      mcq('lq-prp9-3', P9, 2, 'Why plot ln V rather than V against t?', ['To get a straight line whose gradient gives −1/RC', 'To make the graph curve', 'To remove the capacitor tolerance', 'To measure R directly'], 'Linearise.'),
      short('lq-prp9-4', P9, 2, 'A capacitor charged to 12 V discharges with RC = 22.1 s. Find V after 30 s.', ['V = 12e^(−30/22.1) (M1)', '3.09 V (A1)'], 'Exponential.', 2)
    ]
  },
  {
    id: 'l-phys-rp10', topicId: P10, subject: 'physics', title: 'RP10: force on a current-carrying wire', minutes: 30, mode: 'learn',
    intro: 'Required practical 10 measures the force on a current-carrying wire in a magnetic field using a top-pan balance, and uses it to find the magnetic flux density B. This page explains why the balance reading changes, and how to get B from a graph.',
    blocks: [
      spec('Investigate how the force on a wire varies with flux density, current and length of wire using a top pan balance (RP10, 3.7.5.2)', 'F = BIl'),
      keyterms([['Magnetic flux density B', 'Force per unit current per unit length on a wire perpendicular to the field (T).'], ['Fleming\'s left-hand rule', 'Field (first finger), current (second finger), force (thumb).']]),
      prior(['F = BIl: B = 0.20 T, I = 3.0 A, l = 0.05 m', '0.030 N'], ['A change of 2.4 g on a balance is what force?', '2.4 × 10⁻³ × 9.81 = 0.0235 N']),
      diagram(rp10Pic, 'Magnets on a balance, with a fixed wire passing between the poles.'),
      p('**Method.** Place a U-shaped yoke holding two magnets (opposite poles facing) on a top-pan balance and zero it. Clamp a stiff wire so it passes horizontally between the poles, perpendicular to the field, without touching. Pass a current I and record the new reading. Vary I in steps (and reverse it to check the reading changes the other way). Measure the length l of the wire inside the field (the width of the magnets).'),
      p('**Why the balance reading changes:** the field pushes the wire (say upwards). By Newton\'s third law the wire pushes the magnets down with an equal force, so the balance reads more. The change in reading Δm (in kg) times g is the force F.'),
      f('Δm g = BIl  so  Δm = (Bl/g) I'),
      ex('Example 1', 'Δm against I has gradient 2.4 g A⁻¹, and the magnets are 5.0 cm wide. Find B.', ['Gradient = 2.4 × 10⁻³ kg A⁻¹ = Bl/g', 'B = gradient × g / l = 2.4 × 10⁻³ × 9.81 / 0.050'], 'B = 0.47 T'),
      tryIt(mcq('lprp10-1', P10, 2, 'Reversing the current in the wire makes the balance reading…', ['decrease below the zeroed value', 'increase further', 'stay the same', 'become zero'], 'Force reverses.')),
      mistake('Forgetting that the balance reads in grams. Convert to kg and multiply by g to get newtons.'),
      watch('Keep currents moderate and switch off between readings: the wire heats up, and some power supplies cannot give large currents for long. The field is not uniform at the edges of the magnets, so l is an estimate, which is a source of systematic uncertainty.'),
      exercise('Exercise · RP10', [
        q('The reading rises by 1.8 g with I = 4.0 A and l = 4.0 cm. Find B.', 'F = 0.0177 N; B = F/(Il) = 0.11 T'),
        q('Why must the wire be perpendicular to the field?', 'F = BIl sin θ is maximum and equals BIl only when θ = 90°'),
        q('Why must the wire not touch the magnets or yoke?', 'It would transfer its weight/clamp force directly, giving a false reading'),
        q('Explain why the graph of Δm against I should pass through the origin.', 'No current means no force, so no change from the zeroed reading', undefined, 'P'),
        q('Suggest why the measured B may be lower than expected.', 'Field weaker near edges, so effective l smaller than measured; wire not fully perpendicular', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how a top-pan balance can be used to determine the magnetic flux density between two magnets. [5]', 5, ['Magnets on balance, wire clamped between poles perpendicular to field, zero balance (B1)', 'Pass current; record change in reading Δm (B1)', 'Vary I and record Δm for several values (B1)', 'Plot Δm against I; gradient = Bl/g (B1)', 'Measure l (length in field) with ruler; B = gradient × g / l (B1)']),
      link('PMT\'s AQA Physics required practical guide for RP10 is on the Notes tab.')
    ],
    summary: ['Magnets on balance; wire clamped between poles', 'Newton\'s 3rd law: force on wire = reaction on magnets', 'F = Δm × g = BIl', 'Plot Δm against I: gradient Bl/g', 'Convert grams to kg; l = length in field'],
    checks: [mcq('lc-prp10-1', P10, 2, 'The balance reading changes because…', ['the wire exerts an equal and opposite force on the magnets', 'the wire gets heavier', 'the magnets heat up', 'current flows into the balance'], 'Newton\'s third law.')],
    quiz: [
      num('lq-prp10-1', P10, 2, 'Gradient 2.4 g A⁻¹, l = 5.0 cm. B in T?', 0.471, 0.005, '2.4e-3 × 9.81 / 0.05.', 'T'),
      mcq('lq-prp10-2', P10, 1, 'In Fleming\'s left-hand rule, the thumb gives the direction of…', ['force (motion)', 'field', 'current', 'flux'], 'Thumb = thrust.'),
      mcq('lq-prp10-3', P10, 2, 'Doubling the current makes the force…', ['double', 'halve', 'quadruple', 'stay the same'], 'F ∝ I.'),
      short('lq-prp10-4', P10, 2, 'Explain why the length l used is not the full length of the wire.', ['Only the part inside the magnetic field experiences a force (B1)', 'So l is the width of the magnets / field region (B1)'], 'Length in field.', 2)
    ]
  },
  {
    id: 'l-phys-rp11', topicId: P11, subject: 'physics', title: 'RP11: search coil and magnetic flux linkage', minutes: 30, mode: 'learn',
    intro: 'Required practical 11 uses a small search coil and an oscilloscope to show how the flux linkage through a coil depends on its angle to an alternating magnetic field. This page explains why the emf measures flux linkage and why the peak emf follows cos θ.',
    blocks: [
      spec('Investigate, using a search coil and oscilloscope, the effect on magnetic flux linkage of varying the angle between a search coil and magnetic field direction (RP11, 3.7.5.4)', 'Flux linkage NΦ = BAN cos θ'),
      keyterms([['Magnetic flux Φ', 'Φ = BA when B is perpendicular to area A (Wb).'], ['Flux linkage NΦ', 'Flux × number of turns (Wb turns).'], ['Search coil', 'A small flat coil of many turns used to detect an alternating field.']]),
      prior(['cos 60°', '0.5'], ['Faraday\'s law', 'emf = rate of change of flux linkage']),
      diagram(rp11Pic, 'An ac field coil and a search coil at angle θ, connected to an oscilloscope.'),
      p('**Method.** Connect a large field coil to an ac supply to produce an alternating field. Place the search coil in the field with its plane perpendicular to the field (θ = 0, normal along the field). Read the peak emf from the oscilloscope. Rotate the coil in steps of 10° using a protractor, keeping its centre in the same place, and record the peak emf each time.'),
      p('**Why the emf measures flux linkage:** the field is alternating, so the flux linkage NΦ = BAN cos θ changes sinusoidally. By Faraday\'s law the induced emf is the rate of change, so its peak value is proportional to the peak flux linkage (at fixed frequency). Hence peak emf ∝ cos θ.'),
      f('peak ε ∝ BAN cos θ'),
      ex('Example 1', 'The peak emf is 2.4 V at θ = 0°. Predict it at 60° and at 90°.', ['ε ∝ cos θ', '60°: 2.4 × cos 60° = 1.2 V', '90°: cos 90° = 0'], '1.2 V and 0 V'),
      tryIt(mcq('lprp11-1', P11, 2, 'To show the relationship, plot peak emf against…', ['cos θ', 'θ', 'sin θ', '1/θ'], 'Straight line through origin.')),
      mistake('θ here is the angle between the field and the **normal** to the coil. When the plane of the coil is parallel to the field, θ = 90° and no flux links it.'),
      watch('Measure peak-to-peak on the oscilloscope and halve it: the trace is easier to read across its full height. Adjust volts/div so the trace fills most of the screen to reduce reading uncertainty.'),
      exercise('Exercise · RP11', [
        q('Peak emf is 3.0 V at 0°. Predict it at 45°.', '3.0 × cos 45° = 2.1 V'),
        q('At which angle is the flux linkage zero?', '90° (coil plane parallel to field)'),
        q('Why must the search coil stay at the same position as it rotates?', 'B varies with position; only θ should change'),
        q('Explain how the oscilloscope reading could be used to find the frequency of the supply.', 'Read the period from the time-base (divisions × s/div); f = 1/T', undefined, 'P'),
        q('Suggest why the measured emf does not fall exactly to zero at 90°.', 'Coil not exactly parallel; field not perfectly uniform; stray pickup in leads', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how a search coil and oscilloscope could be used to investigate how flux linkage depends on the angle between the coil and the field. [4]', 4, ['Alternating field from coil on ac supply; search coil connected to oscilloscope (B1)', 'Measure peak emf (from peak-to-peak / 2) at θ = 0 (B1)', 'Rotate coil in steps using protractor, keeping position fixed; record peak emf (B1)', 'Plot peak emf against cos θ: straight line through origin (B1)']),
      link('PMT\'s AQA Physics required practical guide for RP11 is on the Notes tab.')
    ],
    summary: ['ac field coil + search coil + oscilloscope', 'NΦ = BAN cos θ (θ from the normal)', 'Peak emf ∝ peak flux linkage', 'Plot peak emf against cos θ', 'Keep position fixed; use peak-to-peak / 2'],
    checks: [mcq('lc-prp11-1', P11, 2, 'Peak emf 2.4 V at 0°. At 60° it is…', ['1.2 V', '2.1 V', '0 V', '2.4 V'], '× cos 60°.')],
    quiz: [
      mcq('lq-prp11-1', P11, 1, 'Flux linkage is measured in…', ['Wb turns', 'T', 'V', 'A'], 'NΦ.'),
      num('lq-prp11-2', P11, 2, 'Peak emf 3.0 V at 0°. Peak emf (V) at 45°?', 2.12, 0.01, '3 × cos 45°.', 'V'),
      mcq('lq-prp11-3', P11, 2, 'An alternating field is needed because…', ['an emf is induced only when flux linkage changes', 'dc would damage the coil', 'the oscilloscope only shows ac', 'it makes B larger'], 'Faraday\'s law.'),
      short('lq-prp11-4', P11, 2, 'Explain why peak emf is proportional to cos θ.', ['Flux linkage = BAN cos θ (B1)', 'emf = rate of change of flux linkage, so peak emf ∝ peak flux linkage ∝ cos θ (B1)'], 'Faraday.', 2)
    ]
  },
  {
    id: 'l-phys-rp12', topicId: P12, subject: 'physics', title: 'RP12: inverse-square law for gamma radiation', minutes: 30, mode: 'learn',
    intro: 'Required practical 12 shows that the intensity of gamma radiation falls with the square of the distance from the source. This page covers background correction, the unknown source offset, the straight-line graph that handles it, and safe handling of radioactive sources.',
    blocks: [
      spec('Investigation of the inverse-square law for gamma radiation (RP12, 3.8.1.2)', 'I = k / x²'),
      keyterms([['Background count C₀', 'Count rate with no source present, from natural sources; subtracted from every reading.'], ['Corrected count rate', 'Measured count rate minus background.'], ['Source offset e', 'Unknown distance between the true source position and the measured reference point.']]),
      prior(['Double the distance: what happens to I if I ∝ 1/x²?', 'Quarters'], ['Unit of count rate', 'counts per minute or s⁻¹']),
      diagram(rp12Pic, 'GM tube at distance d from a gamma source; plot 1/√(C − C₀) against d.'),
      p('**Method.** First measure the background count over several minutes, with no source, and find the background count rate C₀. Then place the gamma source (handled only with tongs) at a measured distance d from the GM tube and record the count over a fixed time (e.g. 1 minute), repeating for a range of distances. Subtract C₀ from each to get the corrected count rate.'),
      f('C − C₀ = k / (d + e)²  ⇒  1/√(C − C₀) = (d + e)/√k'),
      p('**Why this graph:** the true distance is d + e, because the radioactive material sits somewhere inside its holder and the GM tube detects some way inside its window. We cannot measure e, so we cannot test 1/d² directly. But 1/√(C − C₀) against d is a straight line if the law holds, with gradient 1/√k and x-intercept −e. The graph both tests the law and finds the offset.'),
      ex('Example 1', 'At d = 10 cm the corrected count rate is 400 min⁻¹. Ignoring the offset, predict the corrected count rate at 20 cm.', ['Distance doubles', 'I ∝ 1/d², so rate falls by 2² = 4', '400 / 4'], '100 min⁻¹ (with a 0.5 cm offset it would be 105 min⁻¹)'),
      tryIt(mcq('lprp12-1', P12, 1, 'Why is the background count subtracted?', ['To leave only the count due to the source', 'To remove the offset e', 'To make the count rate larger', 'To protect the GM tube'], 'Corrected count.')),
      p('**Why gamma, and why at least several cm:** gamma rays are not absorbed significantly by air, so only spreading causes the fall-off. Alpha and beta are absorbed by air, so they do not follow the inverse-square law. Very close to the tube, dead time (the tube cannot count two arrivals too close together) makes the count too low.'),
      watch('Safety: handle the source with long tongs, keep it pointed away from people, minimise exposure time, keep your distance, and return it to its lead-lined box immediately after use. Radioactive decay is random, so count for long enough (large counts) to reduce the percentage uncertainty, which is about 1/√N.'),
      mistake('Not repeating the background count. It varies randomly too, so measure it for several minutes and average.'),
      exercise('Exercise · RP12', [
        q('A corrected count rate is 360 min⁻¹ at 15 cm. Predict it at 45 cm (ignore offset).', '360 / 9 = 40 min⁻¹'),
        q('Background is 24 counts per minute. A measured count of 1000 in 2 minutes has what corrected count rate?', '500 − 24 = 476 min⁻¹'),
        q('Why do alpha particles not obey the inverse-square law in air?', 'They are absorbed by a few cm of air, so intensity falls far faster than 1/x²'),
        q('A count of N has uncertainty √N. Find the percentage uncertainty in a count of 400 and of 10 000.', '5% and 1%', undefined, 'P'),
        q('Explain how the graph of 1/√(C − C₀) against d gives the offset e.', 'The line crosses the d-axis at d = −e, where (d + e) = 0', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe how to verify the inverse-square law for gamma radiation. Include safety precautions. [6]', 6, ['Measure background count rate without source (B1)', 'Source at measured distances d from GM tube; count for fixed time; repeat (B1)', 'Subtract background from each reading (B1)', 'Plot 1/√(C − C₀) against d: straight line confirms law (B1)', 'Handle source with tongs / keep at arm\'s length / minimise time (B1)', 'Store in lead box when not in use (B1)']),
      link('PMT\'s AQA Physics required practical guide for RP12 is on the Notes tab.')
    ],
    summary: ['Measure and subtract background C₀', 'C − C₀ = k/(d + e)²', 'Plot 1/√(C − C₀) against d: straight line, x-intercept −e', 'Only gamma follows 1/x² in air', 'Tongs, distance, short time, lead box'],
    checks: [mcq('lc-prp12-1', P12, 2, 'If the distance from a gamma source triples, the corrected count rate becomes…', ['one ninth', 'one third', 'three times', 'unchanged'], '1/3².')],
    quiz: [
      num('lq-prp12-1', P12, 2, 'Corrected rate 400 min⁻¹ at 10 cm. Predicted rate (min⁻¹) at 20 cm, no offset?', 100, 0.5, '400/4.', 'min⁻¹'),
      mcq('lq-prp12-2', P12, 2, 'The x-intercept of 1/√(C − C₀) against d gives…', ['−e, the source offset', 'the background count', 'k', 'the half-life'], 'Where d + e = 0.'),
      mcq('lq-prp12-3', P12, 1, 'Which is a correct safety precaution?', ['Handle the source with tongs', 'Hold the source in your hand to be accurate', 'Point it at the GM tube from close range for long periods', 'Leave it out between experiments'], 'Tongs.'),
      short('lq-prp12-4', P12, 2, 'Explain why counts are taken over a long time.', ['Decay is random (B1)', 'Larger count gives smaller percentage uncertainty (∝ 1/√N) (B1)'], 'Randomness.', 2)
    ]
  }
]
