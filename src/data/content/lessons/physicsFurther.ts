import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// AQA 7408 sections 3.6.1.1, 3.6.1.3, 3.6.1.4 (circular motion, simple harmonic systems with RP7, forced vibrations and
// resonance) and 3.6.2 (thermal energy transfer, ideal gases with RP8, molecular kinetic theory). SHM basics are l-phys-shm.
// g = 9.81 m s⁻², R = 8.31 J mol⁻¹ K⁻¹, k = 1.38 × 10⁻²³ J K⁻¹, N_A = 6.02 × 10²³ mol⁻¹. All numbers checked with Python.

const F1 = 'physics-further-1', F3 = 'physics-further-3', F4 = 'physics-further-4', F5 = 'physics-further-5', F6 = 'physics-further-6', F7 = 'physics-further-7'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c: string = col.gold, r = 5) => circle(x, y, r, { fill: c, color: c })

const circPic = svg(660, 220, [
  circle(150, 110, 80, { color: col.faint, opacity: 0.5 }), dot(150, 110, 'currentColor', 3), lbl(140, 128, 'centre', undefined, 'end', 9.5),
  dot(206.6, 53.4, col.gold, 8), line(150, 110, 206.6, 53.4, { dash: '4 3' }), lbl(170, 76, 'r', undefined, 'middle', 11),
  arrow(206.6, 53.4, 263, 110, { color: col.blue, width: 2 }), lbl(262, 92, 'v (tangent)', col.blue, 'start', 10.5),
  arrow(206.6, 53.4, 172, 88, { color: col.rose, width: 2 }), lbl(158, 60, 'F, a', col.rose, 'end', 10.5),
  path('M 230 110 A 80 80 0 0 0 206.6 53.4', { color: col.green, width: 1.4 }), lbl(240, 70, 'θ', col.green, 'start', 11),
  lbl(330, 40, 'ω = Δθ/Δt = v/r = 2πf', undefined, 'start', 11),
  lbl(330, 66, 'a = v²/r = ω²r   (towards the centre)', col.rose, 'start', 11),
  lbl(330, 92, 'F = mv²/r = mω²r', col.rose, 'start', 11),
  lbl(330, 124, 'Speed is constant, but direction changes,', undefined, 'start', 10), lbl(330, 140, 'so velocity changes: the object accelerates.', undefined, 'start', 10),
  lbl(330, 166, 'F is perpendicular to v, so it does no work:', undefined, 'start', 10), lbl(330, 182, 'kinetic energy stays constant.', undefined, 'start', 10)
].join(''))

const loopPic = svg(660, 210, [
  circle(150, 105, 75, { color: col.faint, opacity: 0.5 }),
  dot(150, 30, col.gold, 7), arrow(158, 30, 158, 74, { color: col.rose, width: 2 }), lbl(166, 60, 'mg', col.rose, 'start', 10.5), arrow(142, 22, 142, 64, { color: col.blue, width: 2 }), lbl(134, 52, 'R', col.blue, 'end', 10.5), lbl(150, 14, 'track pushes down on the car', col.blue, 'middle', 9.5),
  dot(150, 180, col.gold, 7), arrow(150, 180, 150, 140, { color: col.blue, width: 2 }), lbl(158, 152, 'R', col.blue, 'start', 10.5), arrow(150, 186, 150, 206, { color: col.rose, width: 2 }), lbl(158, 202, 'mg', col.rose, 'start', 10.5),
  lbl(320, 40, 'Top: R + mg = mv²/r', col.gold, 'start', 11), lbl(320, 60, 'Minimum speed when R = 0: v = √(gr)', undefined, 'start', 10.5),
  lbl(320, 104, 'Bottom: R − mg = mv²/r', col.gold, 'start', 11), lbl(320, 124, 'R = mg + mv²/r: you feel heavier', undefined, 'start', 10.5),
  lbl(320, 166, 'The resultant force always points', undefined, 'start', 10), lbl(320, 182, 'to the centre and equals mv²/r', undefined, 'start', 10)
].join(''))

const systemsPic = svg(660, 220, [
  line(40, 20, 160, 20, { width: 2.5 }), path('M 100 20 l 0 10 l -12 6 l 24 8 l -24 8 l 24 8 l -24 8 l 24 8 l -12 6 l 0 10', { color: col.blue }),
  box(80, 92, 40, 30, 'm', { color: col.gold }), arrow(140, 96, 140, 136, { color: col.rose }), arrow(140, 136, 140, 96, { color: col.rose }), lbl(148, 120, 'A', col.rose, 'start', 10.5),
  lbl(100, 160, 'Mass–spring', col.blue, 'middle', 11), lbl(100, 182, 'T = 2π√(m/k)', col.gold, 'middle', 12), lbl(100, 202, 'independent of g and amplitude', undefined, 'middle', 9.5),
  line(240, 20, 360, 20, { width: 2.5 }), line(300, 20, 300, 132, { dash: '4 3', opacity: 0.5 }), line(300, 20, 340, 126), dot(340, 128, col.gold, 9), lbl(326, 74, 'l', undefined, 'start', 11),
  path('M 300 60 A 40 40 0 0 0 314 58', { color: col.green }), lbl(308, 52, 'θ', col.green, 'start', 10),
  lbl(300, 160, 'Simple pendulum', col.blue, 'middle', 11), lbl(300, 182, 'T = 2π√(l/g)', col.gold, 'middle', 12), lbl(300, 202, 'small angles only (θ < about 10°)', undefined, 'middle', 9.5),
  lbl(420, 40, 'Both are SHM because the', undefined, 'start', 10.5), lbl(420, 56, 'restoring force ∝ −displacement', undefined, 'start', 10.5),
  lbl(420, 90, 'RP7 graphs', col.gold, 'start', 11), lbl(420, 110, 'T² against m: gradient 4π²/k', undefined, 'start', 10.5), lbl(420, 130, 'T² against l: gradient 4π²/g', undefined, 'start', 10.5),
  lbl(420, 164, 'Time 10 oscillations, ÷ 10;', undefined, 'start', 10), lbl(420, 180, 'start timing at the centre', undefined, 'start', 10), lbl(420, 196, '(fastest, so clearest moment)', undefined, 'start', 10)
].join(''))

const energyPic = (() => {
  const out: string[] = [], x0 = 60, cx = 200, y0 = 180
  out.push(line(x0, y0, 340, y0), line(cx, y0, cx, 30), lbl(340, y0 + 16, 'x', undefined, 'end', 11), lbl(cx + 6, 38, 'E', undefined, 'start', 11))
  out.push(plot(80, y0, 240, 130, t => t * t, -1, 1, 0, 1, { color: col.blue }), plot(80, y0, 240, 130, t => 1 - t * t, -1, 1, 0, 1, { color: col.rose }), line(80, 50, 320, 50, { color: col.gold, width: 2, dash: '6 4' }))
  out.push(lbl(80, y0 + 16, '−A', undefined, 'middle', 10), lbl(320, y0 + 16, '+A', undefined, 'middle', 10))
  out.push(lbl(380, 50, 'Total energy = ½kA² (constant)', col.gold, 'start', 10.5), lbl(380, 80, 'Potential energy ½kx²: max at ±A', col.blue, 'start', 10.5), lbl(380, 110, 'Kinetic energy ½k(A² − x²): max at x = 0', col.rose, 'start', 10.5), lbl(380, 150, 'With damping, the total falls', undefined, 'start', 10), lbl(380, 166, 'as energy is transferred to the surroundings', undefined, 'start', 10))
  return svg(660, 200, out.join(''))
})()

const resPic = (() => {
  const out: string[] = [], x0 = 60, y0 = 180
  out.push(axes(x0, y0, 330, 160, 'driving frequency', 'amplitude'))
  const A = (fr: number, b: number) => 1 / Math.sqrt((1 - fr * fr) ** 2 + (b * fr) ** 2)
  const sets: [number, string, string][] = [[0.18, col.rose, 'light damping'], [0.45, col.gold, 'moderate'], [1.1, col.blue, 'heavy damping']]
  sets.forEach(([b, c]) => out.push(plot(x0, y0, 300, 150, t => Math.min(A(t, b), 5.8), 0.02, 2, 0, 6, { color: c })))
  out.push(line(x0 + 150 * 0.99, y0, x0 + 150 * 0.99, 26, { dash: '4 3', opacity: 0.6 }), lbl(x0 + 148, y0 + 16, 'f₀', undefined, 'middle', 11))
  sets.forEach(([, c, s], i) => out.push(lbl(420, 50 + i * 20, s, c, 'start', 10.5)))
  out.push(lbl(420, 120, 'More damping: lower, broader peak,', undefined, 'start', 10), lbl(420, 136, 'resonant frequency slightly lower', undefined, 'start', 10), lbl(420, 166, 'Phase (displacement behind driver):', undefined, 'start', 10), lbl(420, 182, '0 below, π/2 at, π above resonance', col.green, 'start', 10))
  return svg(660, 200, out.join(''))
})()

const heatPic = (() => {
  const X = (t: number) => 60 + t * 3, Y = (T: number) => 150 - T * 1.0, out: string[] = []
  out.push(axes(60, Y(-30) , 330, 175, 'time (constant power)', 'θ / °C'), line(60, Y(0), 380, Y(0), { dash: '3 3', opacity: 0.4 }), lbl(54, Y(0) + 3, '0', undefined, 'end', 9), lbl(54, Y(100) + 3, '100', undefined, 'end', 9))
  const pts: [number, number][] = [[0, -20], [8, 0], [40, 0], [62, 100], [100, 100]]
  out.push(path('M ' + pts.map(([t, T]) => `${X(t)} ${Y(T)}`).join(' L '), { color: col.blue, width: 2.2 }))
  out.push(lbl(X(3), Y(-20) - 8, 'ice', undefined, 'start', 9.5), lbl(X(24), Y(0) - 8, 'melting: Q = ml_f', col.gold, 'middle', 10), lbl(X(46), Y(55), 'water: Q = mcΔθ', col.rose, 'end', 10), lbl(X(81), Y(100) - 8, 'boiling: Q = ml_v', col.gold, 'middle', 10))
  out.push(lbl(420, 50, 'Sloping parts: molecules gain', col.rose, 'start', 10.5), lbl(420, 66, 'kinetic energy, temperature rises', col.rose, 'start', 10.5), lbl(420, 100, 'Flat parts (change of state):', col.gold, 'start', 10.5), lbl(420, 116, 'potential energy increases as bonds', col.gold, 'start', 10.5), lbl(420, 132, 'break; KE and temperature constant', col.gold, 'start', 10.5), lbl(420, 166, 'Boiling plateau is longer: l_v > l_f', undefined, 'start', 10))
  return svg(660, 200, out.join(''))
})()

const gasPic = (() => {
  const out: string[] = []
  const panels: [string, string, string, string][] = [['Boyle (constant T)', '1/V', 'p', 'pV = constant'], ['Charles (constant p)', 'θ / °C', 'V', 'V/T = constant'], ['Pressure law (constant V)', 'T / K', 'p', 'p/T = constant']]
  panels.forEach(([name, xl, yl, law], i) => {
    const x0 = 30 + i * 215 + (i === 1 ? 70 : 0), y0 = 150
    if (i === 1) { out.push(line(30 + 215 + 10, y0, x0 + 132, y0), line(x0, y0, x0, 30), lbl(x0 + 132, y0 + 16, xl, undefined, 'end', 10.5), lbl(x0 + 6, 38, yl, undefined, 'start', 10.5)); out.push(line(30 + 215 + 14, y0, x0 + 125, 50, { color: col.gold, dash: '4 3' }), line(x0, y0 - ((x0 - 259) / (x0 + 125 - 259)) * 100, x0 + 125, 50, { color: col.gold, width: 2.2 }), lbl(30 + 215 + 14, y0 + 16, '−273', col.rose, 'middle', 9.5)) }
    else { out.push(axes(x0, y0, 170, 120, xl, yl), line(x0, y0, x0 + 150, 50, { color: col.gold, width: 2.2 })) }
    out.push(lbl(30 + i * 215 + 88, 182, name, col.blue, 'middle', 10.5), lbl(30 + i * 215 + 88, 198, law, undefined, 'middle', 10))
  })
  return svg(660, 208, out.join(''))
})()

const kineticPic = svg(660, 200, [
  box(30, 30, 220, 140, '', { color: col.blue }),
  ...[[60, 60], [110, 140], [150, 70], [200, 120], [80, 110], [180, 50], [220, 150], [130, 100]].map(([x, y]) => dot(x, y, col.faint, 4)),
  dot(200, 90, col.gold, 6), arrow(206, 90, 244, 90, { color: col.gold, width: 2 }), lbl(222, 82, 'u', col.gold, 'middle', 10.5),
  lbl(140, 190, 'side length l', undefined, 'middle', 10),
  lbl(290, 40, 'One molecule hits the wall: Δp = 2mu', undefined, 'start', 10.5),
  lbl(290, 60, 'Time between hits on that wall = 2l/u', undefined, 'start', 10.5),
  lbl(290, 80, 'Force = Δp / Δt = mu²/l', undefined, 'start', 10.5),
  lbl(290, 100, 'Sum over N molecules, three directions:', undefined, 'start', 10.5),
  lbl(290, 124, 'pV = ⅓ N m (c_rms)²', col.gold, 'start', 12),
  lbl(290, 152, 'Combine with pV = NkT:', undefined, 'start', 10.5),
  lbl(290, 174, '½ m (c_rms)² = (3/2) kT', col.rose, 'start', 12)
].join(''))

export const physicsFurtherLessons: Lesson[] = [
  {
    id: 'l-phys-circular', topicId: F1, subject: 'physics', title: 'Circular motion', minutes: 45, mode: 'learn',
    intro: 'An object moving in a circle at constant speed is accelerating, because its direction keeps changing. This lesson covers radians and angular speed, centripetal acceleration and force, and solving problems including vertical circles.',
    blocks: [
      spec('Motion in a circular path at constant speed implies there is an acceleration and requires a centripetal force (3.6.1.1)', 'Magnitude of angular speed ω = v/r = 2πf', 'Radian measure of angle', 'Direction of angular velocity will not be considered', 'Centripetal acceleration a = v²/r = ω²r', 'The derivation of the centripetal acceleration formula will not be examined', 'Centripetal force F = mv²/r = mω²r'),
      keyterms([['Radian', 'The angle subtended at the centre by an arc equal in length to the radius; 2π rad = 360°.'], ['Angular speed ω', 'Angle swept per second, ω = Δθ/Δt (rad s⁻¹).'], ['Frequency f / period T', 'Revolutions per second / time for one revolution; ω = 2πf = 2π/T.'], ['Centripetal acceleration', 'Acceleration towards the centre, a = v²/r.'], ['Centripetal force', 'The resultant force towards the centre needed for circular motion, F = mv²/r.']]),
      prior(['180° in radians', 'π'], ['Circumference of a circle radius r', '2πr'], ['F = ma with m = 900 kg, a = 4.5 m s⁻²', '4050 N']),
      h('Skill 1: angular speed'),
      p('In one revolution an object travels 2πr in time T, so v = 2πr/T. It sweeps 2π radians in the same time, so ω = 2π/T = 2πf. Dividing gives **v = ωr**: points further from the centre move faster even though every point on a rigid wheel has the same ω.'),
      ex('Example 1.1', 'A record turns at 33⅓ revolutions per minute. Find its angular speed and the speed of a point 0.15 m from the centre.', ['f = 33.33 ÷ 60 = 0.556 Hz', 'ω = 2πf = 3.49 rad s⁻¹', 'v = ωr = 3.49 × 0.15'], 'ω = 3.49 rad s⁻¹; v = 0.52 m s⁻¹'),
      tryIt(num('lpcirm-1', F1, 1, 'Angular speed (rad s⁻¹, 3 s.f., in units of 10⁻⁵) of the Earth spinning once per 24 h?', 7.27, 0.01, '2π ÷ 86 400.')),
      h('Skill 2: centripetal acceleration and force'),
      diagram(circPic, 'Velocity is tangential; acceleration and resultant force point to the centre.'),
      f('a = v²/r = ω²r        F = mv²/r = mω²r'),
      p('**Why there must be a force:** velocity is a vector, so changing direction is a change in velocity, which is an acceleration. By Newton\'s second law an acceleration needs a resultant force, and it must point towards the centre to turn the object without speeding it up. Centripetal force is not a new kind of force: it is provided by tension, friction, gravity, a normal reaction, or a combination.'),
      ex('Example 2.1', 'A 900 kg car travels round a bend of radius 50 m at 15 m s⁻¹. Find the centripetal acceleration and force. What provides the force?', ['a = v²/r = 15² ÷ 50 = 4.5 m s⁻²', 'F = ma = 900 × 4.5', 'Friction between the tyres and the road'], '4.5 m s⁻²; 4050 N (friction)'),
      ex('Example 2.2: maximum speed', 'The maximum sideways friction on a 1200 kg car is 6000 N. Find the maximum speed round a flat bend of radius 40 m.', ['Friction provides the centripetal force: 6000 = mv²/r', 'v² = 6000 × 40 ÷ 1200 = 200'], 'v = 14.1 m s⁻¹'),
      mistake('Never draw "centripetal force" as an extra arrow on a free-body diagram. Draw the real forces (weight, tension, friction, reaction); their resultant is the centripetal force.'),
      h('Skill 3: vertical circles'),
      diagram(loopPic, 'In a vertical loop the resultant towards the centre must equal mv²/r at every point.'),
      p('**At the top** both the weight and the track\'s reaction point down, towards the centre: R + mg = mv²/r. The slowest the car can go is when R = 0, so mg = mv²/r and v = √(gr). Any slower and gravity alone provides more than enough centripetal force, so the car falls inwards. **At the bottom** the reaction must exceed the weight: R = mg + mv²/r, which is why riders feel heavier.'),
      ex('Example 3.1', 'Find the minimum speed at the top of a loop of radius 8.0 m.', ['At minimum speed R = 0', 'mg = mv²/r → v = √(gr) = √(9.81 × 8.0)'], '8.9 m s⁻¹'),
      exercise('Exercise A · Circular motion', [
        q('A wheel of radius 0.30 m turns at 5.0 revolutions per second. Find ω and the rim speed.', 'ω = 31.4 rad s⁻¹; v = 9.4 m s⁻¹'),
        q('A 0.20 kg ball on a 0.50 m string is whirled horizontally at 4.0 m s⁻¹. Find the tension (ignore gravity).', 'T = mv²/r = 6.4 N'),
        q('A 60 kg rider on a big wheel of radius 10 m moves at 5.0 m s⁻¹. Find the reaction force at the top and bottom.', 'Top: 589 − 150 = 439 N; bottom: 589 + 150 = 739 N', undefined, 'P'),
        q('Explain why an object moving in a circle at constant speed has constant kinetic energy but is accelerating.', 'Speed constant so KE constant; direction changes so velocity changes; force is perpendicular to motion so does no work', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why a body moving in a circle at constant speed is accelerating. [2]', 2, ['Velocity is a vector / direction is continuously changing (B1)', 'So velocity changes, and acceleration is rate of change of velocity (towards the centre) (B1)']),
      exam('A satellite moves in a circular orbit of radius 7.0 × 10⁶ m with period 98 minutes. Calculate its centripetal acceleration. [2]', 2, ['ω = 2π ÷ (98 × 60) = 1.07 × 10⁻³ rad s⁻¹ (C1)', 'a = ω²r = 8.0 m s⁻² (A1)']),
      stretch('Banked tracks', [p('On a banked curve the normal reaction tilts towards the centre, so its horizontal component can provide the centripetal force without relying on friction. At the design speed, tan θ = v²/(rg), where θ is the bank angle. Velodromes and motorway slip roads are banked for exactly this reason.')]),
      link('PMT\'s AQA Physics 3.6 notes on circular motion are on the Notes tab.')
    ],
    summary: ['ω = v/r = 2πf = 2π/T (rad s⁻¹)', 'a = v²/r = ω²r towards the centre', 'F = mv²/r = mω²r: resultant of real forces', 'Force ⊥ velocity: no work done, KE constant', 'Top of loop: minimum speed √(gr)'],
    checks: [mcq('lc-pcirm-1', F1, 1, 'The centripetal acceleration of an object in uniform circular motion is directed…', ['towards the centre', 'along the tangent', 'away from the centre', 'along the radius outwards'], 'Centripetal = centre-seeking.')],
    quiz: [
      num('lq-pcirm-1', F1, 1, 'Centripetal acceleration (m s⁻²) at 15 m s⁻¹ on a 50 m radius?', 4.5, 0.01, 'v²/r.'),
      num('lq-pcirm-2', F1, 2, 'Max speed (m s⁻¹): friction 6000 N, mass 1200 kg, radius 40 m?', 14.1, 0.1, '√(Fr/m).'),
      num('lq-pcirm-3', F1, 2, 'Minimum speed (m s⁻¹) at the top of a loop of radius 8.0 m?', 8.86, 0.05, '√(gr).'),
      mcq('lq-pcirm-4', F1, 2, 'The work done by the centripetal force over one revolution is…', ['zero', 'mv²', '2πr × F', 'F × r'], 'Force ⊥ displacement.'),
      short('lq-pcirm-5', F1, 2, 'Explain why a rider feels heavier at the bottom of a big wheel.', ['Resultant upward force needed: R − mg = mv²/r', 'So R > mg; the reaction (felt as weight) is larger'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-shmsystems', topicId: F3, subject: 'physics', title: 'Simple harmonic systems: springs, pendulums and energy (Required Practical 7)', minutes: 45, mode: 'learn',
    intro: 'Two systems turn up again and again: a mass on a spring and a simple pendulum. This lesson covers their period equations, why each is SHM, energy changes during an oscillation, damping, and Required Practical 7.',
    blocks: [
      spec('Study of mass–spring system: T = 2π√(m/k) (3.6.1.3)', 'Study of simple pendulum: T = 2π√(l/g); questions may involve other harmonic oscillators (e.g. liquid in U-tube) but full information will be supplied in such cases', 'Variation of Eₖ, Eₚ, and total energy with both displacement and time; effects of damping on oscillations', 'Required practical 7: investigation into simple harmonic motion using a mass–spring system and a simple pendulum'),
      keyterms([['Spring constant k', 'Force per unit extension (N m⁻¹).'], ['Period T', 'Time for one complete oscillation.'], ['Isochronous', 'Period does not depend on amplitude (true for SHM).'], ['Damping', 'Energy loss from an oscillating system, reducing amplitude over time.']]),
      prior(['Condition for SHM', 'a = −ω²x: acceleration ∝ −displacement'], ['ω = 2π/T: T if ω = 7.9 rad s⁻¹', '0.80 s'], ['Energy stored in a spring', '½kx²']),
      h('Skill 1: the two systems'),
      diagram(systemsPic, 'Mass–spring and simple pendulum, with the graphs used in RP7.'),
      f('T = 2π√(m/k)        T = 2π√(l/g)'),
      p('**Why a mass–spring is SHM:** displaced by x from equilibrium, the extra spring force is −kx, so ma = −kx and a = −(k/m)x. Comparing with a = −ω²x gives ω² = k/m, so T = 2π/ω = 2π√(m/k). **Why a pendulum is SHM only for small angles:** the restoring force is mg sin θ, and for small θ, sin θ ≈ θ = x/l, giving a = −(g/l)x, so T = 2π√(l/g). At large angles sin θ < θ and the period gets longer.'),
      ex('Example 1.1', 'A 0.40 kg mass hangs from a spring of k = 25 N m⁻¹. Find the period, and the maximum speed for amplitude 5.0 cm.', ['T = 2π√(0.40 ÷ 25) = 0.795 s', 'ω = 2π/T = 7.91 rad s⁻¹', 'v_max = ωA = 7.91 × 0.050'], 'T = 0.79 s; v_max = 0.40 m s⁻¹'),
      tryIt(num('lpshs-1', F3, 1, 'Period (s) of a simple pendulum of length 1.00 m (g = 9.81)?', 2.01, 0.01, '2π√(1/9.81).')),
      mistake('The mass of the bob does not appear in T = 2π√(l/g), and g does not appear in T = 2π√(m/k). A spring oscillates with the same period on the Moon; a pendulum does not.'),
      h('Skill 2: energy in SHM'),
      diagram(energyPic, 'Energy is continually exchanged between kinetic and potential; with no damping the total stays constant.'),
      p('At the extremes the object is momentarily at rest, so all the energy is potential (½kA² for a spring). At the centre the potential energy is zero and the speed is maximum, so all the energy is kinetic. Against **time**, Eₖ and Eₚ each vary as sin² and cos², oscillating at **twice** the frequency of the motion, because they peak twice per cycle.'),
      ex('Example 2.1', 'Find the total energy of the 0.40 kg, k = 25 N m⁻¹ oscillator with amplitude 5.0 cm, and its kinetic energy at x = 3.0 cm.', ['Total = ½kA² = ½ × 25 × 0.050² = 0.031 J', 'Eₚ at 3.0 cm = ½ × 25 × 0.030² = 0.011 J', 'Eₖ = 0.031 − 0.011'], '0.031 J; 0.020 J'),
      watch('With damping, the amplitude decreases but the period stays almost the same (for light damping), because the period depends only on m and k (or l and g), not on amplitude.'),
      h('Skill 3: Required Practical 7'),
      p('**Mass–spring:** add masses m in steps, displace slightly, and time 10 oscillations (repeat and average); T = time ÷ 10. Plot T² against m: a straight line through the origin with gradient 4π²/k, so k = 4π²/gradient. **Pendulum:** vary l (measured to the centre of mass of the bob), time 10 small oscillations, plot T² against l; gradient = 4π²/g, so g = 4π²/gradient.'),
      p('**Why time 10 oscillations:** the human reaction time (about 0.2 s) is a fixed error, so spreading it over 10 cycles reduces its percentage effect tenfold. **Why start at the centre:** the bob moves fastest there, so the moment it passes a fiducial marker is sharp and easy to judge.'),
      ex('Example 3.1', 'A 0.50 m pendulum has a period of 1.42 s. Find g.', ['g = 4π²l/T²', '= 4π² × 0.50 ÷ 1.42²'], '9.79 m s⁻²'),
      exercise('Exercise B · SHM systems', [
        q('What length of pendulum has a period of 1.00 s?', 'l = gT²/4π² = 0.248 m'),
        q('A spring\'s period is 0.60 s with 0.20 kg attached. Find k.', 'k = 4π²m/T² = 21.9 N m⁻¹'),
        q('The mass on a spring is quadrupled. What happens to the period?', 'T ∝ √m, so it doubles', undefined, 'P'),
        q('Explain why the pendulum equation only holds for small amplitudes.', 'Derivation uses sin θ ≈ θ; at large angles the restoring force is not proportional to displacement, so not SHM', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe how a student could use a simple pendulum to determine g. [4]', 4, ['Measure length l to centre of bob with a metre rule (B1)', 'Time 10 small oscillations, repeat and average; T = t/10 (B1)', 'Repeat for several lengths; plot T² against l (B1)', 'g = 4π² / gradient (B1)']),
      exam('A mass–spring system has k = 25 N m⁻¹ and mass 0.40 kg. Calculate the frequency of oscillation. [2]', 2, ['T = 2π√(0.40/25) = 0.795 s (C1)', 'f = 1.26 Hz (A1)']),
      stretch('Springs in series and parallel', [p('Two identical springs side by side (parallel) share the load, so each stretches half as much: k doubles and T falls by √2. Joined end to end (series), each spring takes the full load and stretches the full amount: total extension doubles, k halves, and T rises by √2.')]),
      link('PMT\'s AQA Physics 3.6 notes on SHM and the RP7 guide are on the Notes tab.')
    ],
    summary: ['Mass–spring: T = 2π√(m/k); pendulum: T = 2π√(l/g)', 'Both: restoring force ∝ −displacement; pendulum only for small angles', 'Energy: Eₚ max at extremes, Eₖ max at centre, total ½kA²', 'Eₖ and Eₚ vary at twice the oscillation frequency', 'RP7: T² vs m (gradient 4π²/k), T² vs l (gradient 4π²/g)'],
    checks: [mcq('lc-pshs-1', F3, 2, 'Doubling the length of a pendulum multiplies its period by…', ['√2', '2', '4', '1/√2'], 'T ∝ √l.')],
    quiz: [
      num('lq-pshs-1', F3, 1, 'Period (s) of 0.40 kg on k = 25 N m⁻¹?', 0.795, 0.005, '2π√(m/k).'),
      num('lq-pshs-2', F3, 2, 'g (m s⁻²) from a 0.50 m pendulum with T = 1.42 s?', 9.79, 0.02, '4π²l/T².'),
      num('lq-pshs-3', F3, 2, 'Total energy (J) for k = 25 N m⁻¹, A = 0.050 m?', 0.03125, 0.0005, '½kA².'),
      mcq('lq-pshs-4', F3, 2, 'In RP7, the gradient of T² against m equals…', ['4π²/k', 'k/4π²', '2π/k', '4π²k'], 'T² = (4π²/k)m.'),
      short('lq-pshs-5', F3, 2, 'Explain why timing 10 oscillations improves the measurement of T.', ['Reaction time error is the same for 10 as for 1 oscillation', 'So its percentage uncertainty is divided by 10'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-resonance', topicId: F4, subject: 'physics', title: 'Free and forced vibrations, resonance and damping', minutes: 35, mode: 'learn',
    intro: 'Push a swing at the right moments and it goes higher and higher. This lesson covers free and forced vibrations, natural frequency and resonance, the effect of damping on the resonance curve, phase relationships, and where resonance is useful or dangerous.',
    blocks: [
      spec('Qualitative treatment of free and forced vibrations (3.6.1.4)', 'Resonance and the effects of damping on the sharpness of resonance', 'Examples of these effects in mechanical systems and situations involving stationary waves', 'Phase difference between driver and displacement of oscillator in relation to resonance'),
      keyterms([['Free vibration', 'Oscillation at the natural frequency with no external driving force after release.'], ['Natural frequency f₀', 'The frequency at which a system oscillates freely.'], ['Forced vibration', 'Oscillation driven by a periodic external force at the driving frequency.'], ['Resonance', 'Large amplitude when the driving frequency equals the natural frequency; maximum energy transfer from driver.'], ['Critical damping', 'Returns to equilibrium in the shortest time without oscillating.']]),
      prior(['Natural frequency of 0.40 kg on k = 25 N m⁻¹', '1.26 Hz'], ['What does damping do to amplitude?', 'Reduces it'], ['π/2 rad in degrees', '90°']),
      h('Skill 1: free and forced vibrations'),
      p('Pull a mass on a spring and let go: it oscillates freely at its natural frequency, with amplitude set by the energy given to it. Attach the spring to a vibration generator and it is forced to oscillate at the **driving frequency**, whatever its natural frequency. The amplitude of a forced vibration depends on how close the driving frequency is to the natural frequency.'),
      h('Skill 2: resonance and damping'),
      diagram(resPic, 'Resonance curves for the same system with different amounts of damping.'),
      p('**Why amplitude peaks at f₀:** at resonance the driving force is in step with the velocity of the oscillator, so the driver does positive work on it throughout every cycle, transferring energy as efficiently as possible. The amplitude grows until the energy lost to damping per cycle equals the energy supplied. **More damping** removes more energy per cycle, so the peak is lower and broader (less sharp), and occurs at a slightly lower frequency.'),
      table(['Damping', 'Free oscillations', 'Resonance peak'], [['Light', 'Amplitude decays slowly over many cycles', 'Tall, sharp'], ['Critical', 'Returns to equilibrium fastest, no overshoot', 'Very small'], ['Heavy (overdamped)', 'Returns slowly, no oscillation', 'Hardly any peak']]),
      tryIt(mcq('lpres-1', F4, 2, 'Increasing the damping of a driven oscillator makes the resonance peak…', ['lower and broader', 'higher and sharper', 'move to a much higher frequency', 'disappear only at f₀'], 'More energy lost per cycle.')),
      h('Skill 3: phase'),
      p('Well below f₀ the oscillator follows the driver: displacement in phase (phase difference 0). At resonance the displacement lags the driver by **π/2** (a quarter cycle), so force and velocity are in phase, which is why energy transfer is maximised. Well above f₀ the oscillator cannot keep up and moves in antiphase (**π** behind).'),
      h('Skill 4: useful and harmful resonance'),
      table(['Useful', 'Harmful (so damping is added)'], [['Musical instruments: air columns and strings resonate (stationary waves)', 'Bridges: the Millennium Bridge swayed as walkers fell into step; dampers were fitted'], ['Microwave ovens: water molecules absorb energy at resonance', 'Buildings in earthquakes: tuned mass dampers in skyscrapers'], ['Tuning a radio: circuit resonates at the station frequency', 'Car suspension: critically damped shock absorbers stop bouncing'], ['MRI: nuclei resonate in a magnetic field', 'Machinery: vibrations at resonance can crack components']]),
      mistake('The Tacoma Narrows Bridge collapse (1940) is often called simple resonance, but it was a more complex aeroelastic flutter. In exams, the Millennium Bridge is a safer example of resonance from a periodic driving force.'),
      exercise('Exercise C · Resonance', [
        q('Define resonance.', 'When the driving frequency equals the natural frequency, the amplitude of the forced oscillation is a maximum'),
        q('State the phase difference between driver and oscillator at resonance.', 'π/2 rad (oscillator lags by a quarter cycle)'),
        q('Explain why car suspension is critically damped.', 'Returns to equilibrium quickly without oscillating, so the car does not keep bouncing after a bump', undefined, 'P'),
        q('Explain, in terms of energy, why the amplitude at resonance stops growing.', 'Energy lost to damping per cycle increases with amplitude until it equals the energy supplied per cycle by the driver', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Sketch and explain how the amplitude of a forced oscillation varies with driving frequency for light and heavy damping. [4]', 4, ['Curve with peak at natural frequency (B1)', 'Heavier damping: lower peak (B1)', 'Heavier damping: broader peak / peak shifted slightly lower in frequency (B1)', 'Explanation: more energy dissipated per cycle (B1)']),
      exam('State one example where resonance is useful and one where it must be avoided. [2]', 2, ['Useful: e.g. musical instrument / microwave / radio tuning (B1)', 'Avoid: e.g. bridge / building / machinery (B1)']),
      stretch('Q factor', [p('Engineers describe the sharpness of resonance with the quality factor Q = f₀ ÷ (width of the peak at 1/√2 of maximum amplitude). A quartz watch crystal has Q around 10⁴ to 10⁵, so it only responds at one very precise frequency, which is what makes it such a good timekeeper.')]),
      link('PMT\'s AQA Physics 3.6 notes on forced vibrations and resonance are on the Notes tab.')
    ],
    summary: ['Free vibration: at natural frequency f₀', 'Forced vibration: at driving frequency', 'Resonance: driving f = f₀, maximum amplitude and energy transfer', 'More damping: lower, broader peak, slightly lower frequency', 'Phase lag: 0 below, π/2 at, π above resonance'],
    checks: [mcq('lc-pres-1', F4, 1, 'Resonance occurs when the driving frequency…', ['equals the natural frequency', 'is zero', 'is twice the natural frequency', 'is much higher than the natural frequency'], 'f = f₀.')],
    quiz: [
      mcq('lq-pres-1', F4, 1, 'A forced oscillator vibrates at…', ['the driving frequency', 'its natural frequency always', 'zero frequency', 'twice the driving frequency'], 'Forced.'),
      mcq('lq-pres-2', F4, 2, 'At resonance the displacement lags the driver by…', ['π/2', '0', 'π', '2π'], 'Quarter cycle.'),
      mcq('lq-pres-3', F4, 2, 'Critical damping…', ['returns to equilibrium fastest without oscillating', 'oscillates for a long time', 'never returns to equilibrium', 'increases amplitude'], 'Definition.'),
      mcq('lq-pres-4', F4, 2, 'Which is an example of useful resonance?', ['A microwave oven heating water', 'A bridge swaying', 'A cracked engine mount', 'A building shaking'], 'Energy transfer.'),
      short('lq-pres-5', F4, 2, 'Describe the effect of increased damping on a resonance curve.', ['Peak amplitude is lower', 'Peak is broader / less sharp (and slightly lower frequency)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-thermal', topicId: F5, subject: 'physics', title: 'Thermal energy transfer: internal energy, specific heat and latent heat', minutes: 40, mode: 'learn',
    intro: 'Heating a substance either raises its temperature or changes its state. This lesson covers internal energy, specific heat capacity, specific latent heat, heating curves, and energy-balance problems such as mixing.',
    blocks: [
      spec('Internal energy is the sum of the randomly distributed kinetic energies and potential energies of the particles in a body (3.6.2.1)', 'The internal energy of a system is increased when energy is transferred to it by heating or when work is done on it (and vice versa), e.g. a qualitative treatment of the first law of thermodynamics', 'Appreciation that during a change of state the potential energies of the particle ensemble are changing but not the kinetic energies', 'Calculations involving transfer of energy; for a change of temperature: Q = mcΔθ where c is specific heat capacity; calculations including continuous flow; for a change of state: Q = ml where l is the specific latent heat'),
      keyterms([['Internal energy', 'Sum of the random kinetic and potential energies of all the particles.'], ['Specific heat capacity c', 'Energy to raise 1 kg by 1 K without change of state (J kg⁻¹ K⁻¹).'], ['Specific latent heat l', 'Energy to change the state of 1 kg without change of temperature (J kg⁻¹); l_f for fusion, l_v for vaporisation.'], ['First law of thermodynamics', 'Increase in internal energy = energy transferred by heating + work done on the system.']]),
      prior(['Q = mcΔθ: 1 kg water, 1 K, c = 4200', '4200 J'], ['20 °C to 100 °C: Δθ', '80 K'], ['P = E/t: E for 2.4 kW for 100 s', '240 kJ']),
      h('Skill 1: internal energy'),
      p('Particles in any substance move randomly (kinetic energy) and have potential energy from the forces between them. Their sum is the internal energy. Temperature is a measure of the average random kinetic energy only. You can increase internal energy by heating (energy flows because of a temperature difference) or by doing work on the system (e.g. compressing a gas, rubbing your hands); this is the first law of thermodynamics, a statement of energy conservation.'),
      h('Skill 2: heating curves'),
      diagram(heatPic, 'Temperature against time for ice heated at constant power.'),
      p('**Why the temperature stops rising during a change of state:** the energy supplied is used to break (or loosen) the bonds between particles, increasing their potential energy. The average kinetic energy does not change, so the temperature stays constant. Boiling takes much longer than melting because separating particles completely into a gas needs far more energy than loosening them into a liquid.'),
      f('Q = mcΔθ        Q = ml'),
      ex('Example 2.1', 'How much energy is needed to heat 2.0 kg of water from 20 °C to 100 °C? (c = 4200 J kg⁻¹ K⁻¹)', ['Δθ = 80 K', 'Q = 2.0 × 4200 × 80'], '6.72 × 10⁵ J'),
      ex('Example 2.2', 'A 2.4 kW kettle holds 1.5 kg of water at 15 °C. Estimate the time to bring it to the boil, and state an assumption.', ['Q = 1.5 × 4200 × 85 = 535 500 J', 't = Q/P = 535 500 ÷ 2400', 'Assume all the electrical energy heats the water (no losses to the kettle or surroundings)'], '≈ 223 s (3.7 minutes)'),
      tryIt(num('lpthm-1', F5, 1, 'Energy (kJ) to melt 0.50 kg of ice at 0 °C (l_f = 3.34 × 10⁵ J kg⁻¹)?', 167, 0.5, 'Q = ml.')),
      h('Skill 3: energy balance (mixing)'),
      p('When hot and cold substances are mixed in an insulated container, **energy lost by the hot = energy gained by the cold**. Set up the equation and solve for the final temperature. If ice melts, include the latent heat term for the ice, then the heating of the melted water.'),
      ex('Example 3.1', '0.20 kg of water at 80 °C is mixed with 0.30 kg of water at 20 °C. Find the final temperature θ.', ['Energy lost: 0.20 × 4200 × (80 − θ)', 'Energy gained: 0.30 × 4200 × (θ − 20)', 'c cancels: 0.20(80 − θ) = 0.30(θ − 20) → 16 + 6 = 0.50θ'], 'θ = 44 °C'),
      ex('Example 3.2: with ice', '0.10 kg of ice at 0 °C is dropped into 0.40 kg of water at 30 °C. Find the final temperature.', ['Energy available from water cooling to 0 °C: 0.40 × 4200 × 30 = 50 400 J, more than the 33 400 J to melt the ice, so all the ice melts', 'Energy balance: 0.40 × 4200 × (30 − θ) = 0.10 × 3.34 × 10⁵ + 0.10 × 4200 × θ', '50 400 − 1680θ = 33 400 + 420θ → 2100θ = 17 000'], 'θ = 8.1 °C'),
      mistake('Always check whether there is enough energy to melt all the ice before assuming it all melts. If not, the final temperature is 0 °C with some ice left.'),
      watch('Continuous-flow problems (e.g. an electric shower) use mass per second: P = (m/t)cΔθ. A 9.0 kW shower heating water by 25 K delivers 9000 ÷ (4200 × 25) = 0.086 kg s⁻¹.'),
      exercise('Exercise D · Thermal energy', [
        q('A 0.50 kg aluminium block (c = 900 J kg⁻¹ K⁻¹) is heated by 50 W for 5.0 minutes. Find the temperature rise.', 'Q = 15 000 J; Δθ = 33 K'),
        q('Energy to turn 0.20 kg of water at 100 °C to steam (l_v = 2.26 × 10⁶ J kg⁻¹)?', '4.52 × 10⁵ J'),
        q('Explain why the temperature of a substance does not change while it melts.', 'Energy increases potential energy of particles (breaking bonds), not their kinetic energy; temperature depends on mean KE', undefined, 'P'),
        q('A student measures c for a metal block using an electrical heater and gets a value larger than the accepted one. Explain why.', 'Energy lost to surroundings means more energy is supplied than heats the block; Q/mΔθ is too big. Insulate the block', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define specific latent heat of fusion. [1]', 1, ['Energy required to change 1 kg of a substance from solid to liquid without a change in temperature (B1)']),
      exam('0.20 kg of water at 80 °C is mixed with 0.30 kg of water at 20 °C in an insulated cup. Calculate the final temperature. [3]', 3, ['Energy lost = energy gained (M1)', '0.20 × c × (80 − θ) = 0.30 × c × (θ − 20) (M1)', 'θ = 44 °C (A1)']),
      stretch('Why water has such a high c', [p('Water\'s specific heat capacity (4200 J kg⁻¹ K⁻¹) is about five times that of rock. Hydrogen bonds between molecules absorb energy as the molecules jostle, so more energy is needed for the same rise in average kinetic energy. This is why coastal climates are milder and why water is used in central heating and car cooling systems.')]),
      link('PMT\'s AQA Physics 3.6 notes on thermal energy transfer are on the Notes tab.')
    ],
    summary: ['Internal energy = sum of random KE and PE of particles', 'First law: ΔU = heating + work done on system', 'Q = mcΔθ (temperature change); Q = ml (change of state)', 'Change of state: PE changes, KE (temperature) constant', 'Mixing: energy lost = energy gained; check ice fully melts'],
    checks: [mcq('lc-pthm-1', F5, 2, 'During melting, the internal energy of a substance…', ['increases because potential energy increases', 'stays constant', 'increases because kinetic energy increases', 'decreases'], 'Bonds loosened.')],
    quiz: [
      num('lq-pthm-1', F5, 1, 'Energy (kJ) to heat 2.0 kg water by 80 K (c = 4200)?', 672, 1, 'mcΔθ.'),
      num('lq-pthm-2', F5, 2, 'Time (s) for a 2.4 kW kettle to heat 1.5 kg water from 15 °C to 100 °C?', 223, 2, '535 500 ÷ 2400.'),
      num('lq-pthm-3', F5, 2, 'Final temperature (°C): 0.20 kg at 80 °C + 0.30 kg at 20 °C?', 44, 0.1, 'Energy balance.'),
      mcq('lq-pthm-4', F5, 1, 'Temperature is a measure of the particles\'…', ['average random kinetic energy', 'total potential energy', 'internal energy', 'mass'], 'Mean KE.'),
      short('lq-pthm-5', F5, 2, 'Explain why boiling takes longer than melting on a heating curve at constant power.', ['Specific latent heat of vaporisation is much larger than that of fusion', 'More energy needed to separate particles completely'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-idealgas', topicId: F6, subject: 'physics', title: 'Ideal gases: gas laws, absolute zero and pV = nRT (Required Practical 8)', minutes: 45, mode: 'learn',
    intro: 'The pressure, volume and temperature of a gas are linked by simple laws discovered by experiment. This lesson covers Boyle\'s, Charles\'s and the pressure law, absolute zero, the ideal gas equation in moles and molecules, work done by a gas, and Required Practical 8.',
    blocks: [
      spec('Gas laws as experimental relationships between p, V, T and the mass of the gas (3.6.2.2)', 'Concept of absolute zero of temperature', 'Ideal gas equation: pV = nRT for n moles and pV = NkT for N molecules', 'Work done = pΔV', 'Avogadro constant N_A, molar gas constant R, Boltzmann constant k; molar mass and molecular mass', 'Required practical 8: investigation of Boyle\'s (constant temperature) law and Charles\'s (constant pressure) law for a gas'),
      keyterms([['Absolute zero', '0 K = −273.15 °C: the temperature at which particles have minimum internal energy.'], ['Mole', 'Amount containing N_A = 6.02 × 10²³ particles.'], ['Molar mass', 'Mass of one mole (kg mol⁻¹), e.g. 0.028 kg mol⁻¹ for N₂.'], ['Ideal gas', 'A gas that obeys pV = nRT exactly at all pressures and temperatures.'], ['Boltzmann constant k', 'k = R/N_A = 1.38 × 10⁻²³ J K⁻¹.']]),
      prior(['20 °C in kelvin', '293 K'], ['If pV = constant and V halves, p…', 'doubles'], ['1 litre in m³', '1 × 10⁻³ m³']),
      h('Skill 1: the three gas laws'),
      diagram(gasPic, 'Each law holds a fixed mass of gas with one variable kept constant. Charles\'s line extrapolates to −273 °C.'),
      table(['Law', 'Constant', 'Relationship'], [['Boyle\'s law', 'Temperature (and mass)', 'pV = constant, p ∝ 1/V'], ['Charles\'s law', 'Pressure (and mass)', 'V/T = constant, V ∝ T'], ['Pressure law', 'Volume (and mass)', 'p/T = constant, p ∝ T']]),
      p('**Absolute zero:** plotting V (or p) against temperature in °C gives straight lines that all extrapolate to zero at about −273 °C, whatever the gas. This is absolute zero, where the particles have the minimum possible internal energy. The kelvin scale starts there, so T(K) = θ(°C) + 273, and the laws only work as proportions when T is in kelvin.'),
      mistake('Always convert to kelvin. Doubling the temperature from 20 °C to 40 °C does not double the volume; 293 K to 313 K is only a 7% rise.'),
      ex('Example 1.1: Boyle', 'A gas at 2.0 × 10⁵ Pa occupies 3.0 L. It is compressed to 1.5 L at constant temperature. Find the new pressure.', ['p₁V₁ = p₂V₂', 'p₂ = 2.0 × 10⁵ × 3.0 ÷ 1.5'], '4.0 × 10⁵ Pa'),
      ex('Example 1.2: Charles', '0.50 L of air at 20 °C is heated to 80 °C at constant pressure. Find the new volume.', ['Convert: 293 K and 353 K', 'V₂ = V₁ × T₂/T₁ = 0.50 × 353 ÷ 293'], '0.60 L'),
      h('Skill 2: the ideal gas equation'),
      f('pV = nRT        pV = NkT        k = R/N_A'),
      p('Combining the three laws gives pV/T = constant for a fixed mass. The constant is proportional to the amount of gas: nR for n moles, or Nk for N molecules. R = 8.31 J mol⁻¹ K⁻¹ is the same for every ideal gas, which is remarkable: at the same p, V and T, every gas has the same number of molecules (Avogadro\'s law).'),
      ex('Example 2.1', 'How many moles and molecules are in 0.024 m³ of gas at 1.0 × 10⁵ Pa and 290 K?', ['n = pV/RT = 1.0 × 10⁵ × 0.024 ÷ (8.31 × 290)', '= 0.996 mol', 'N = nN_A = 0.996 × 6.02 × 10²³'], '1.0 mol; 6.0 × 10²³ molecules'),
      tryIt(num('lpgas-1', F6, 2, 'p (kPa) of 2.0 mol in 0.050 m³ at 300 K?', 99.7, 0.5, 'nRT/V = 99 720 Pa.')),
      h('Skill 3: work done by a gas'),
      p('When a gas expands at constant pressure p by ΔV, it pushes a piston of area A a distance d: work = force × distance = pA × d = pΔV. On a p–V graph, the work done is the **area under the curve**, which also works when p varies. Example: a gas at 1.0 × 10⁵ Pa expanding by 2.0 × 10⁻³ m³ does 200 J of work.'),
      h('Skill 4: Required Practical 8'),
      p('**Boyle\'s law:** trap air in a sealed syringe or tube connected to a pressure gauge. Change the pressure (pump or press) in steps, wait for the temperature to return to room temperature each time, and record p and V. Plot p against 1/V: a straight line through the origin confirms p ∝ 1/V. **Charles\'s law:** trap air in a capillary tube with a bead of concentrated sulfuric acid (open end, so pressure is atmospheric) in a water bath. Heat in steps, stir, and record the length of the air column (∝ V) and temperature. Plot V against θ and extrapolate to find absolute zero.'),
      watch('Safety and accuracy: compress slowly so the temperature stays constant; read the scale at eye level; wear eye protection with the acid and with pressurised equipment.'),
      exercise('Exercise E · Ideal gases', [
        q('A gas at 300 K and 1.0 × 10⁵ Pa is heated at constant volume to 450 K. Find the new pressure.', '1.5 × 10⁵ Pa'),
        q('Find the mass of 1.0 mol of nitrogen molecules (molar mass 0.028 kg mol⁻¹) and the mass of one molecule.', '0.028 kg; 4.65 × 10⁻²⁶ kg'),
        q('A tyre contains 0.020 m³ of air at 2.5 × 10⁵ Pa and 288 K. How many molecules?', 'N = pV/kT = 1.26 × 10²⁴', undefined, 'P'),
        q('Explain how the Charles\'s law experiment can be used to estimate absolute zero.', 'Plot V (or column length) against θ in °C; extrapolate the straight line back to V = 0; the intercept is about −273 °C', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A fixed mass of gas has volume 0.50 L at 20 °C. It is heated at constant pressure to 80 °C. Calculate the new volume. [2]', 2, ['Use kelvin: V₂ = 0.50 × 353/293 (C1)', '0.60 L (A1)']),
      exam('Calculate the number of molecules in 0.024 m³ of an ideal gas at 1.0 × 10⁵ Pa and 290 K. [2]', 2, ['N = pV/kT (C1)', '= 6.0 × 10²³ (A1)']),
      stretch('Real gases', [p('Real gases deviate from pV = nRT at high pressure and low temperature. Molecules then take up a significant fraction of the volume, and attractive forces between them reduce the pressure on the walls. The van der Waals equation adds corrections for both effects. At room temperature and atmospheric pressure, air behaves very nearly ideally.')]),
      link('PMT\'s AQA Physics 3.6 notes on ideal gases and the RP8 guide are on the Notes tab.')
    ],
    summary: ['Boyle: pV const (T const); Charles: V/T const (p const); pressure law: p/T const (V const)', 'Always use kelvin: T = θ + 273', 'pV = nRT = NkT; k = R/N_A', 'Work done by gas = pΔV = area under p–V graph', 'RP8: p vs 1/V straight line; V vs θ extrapolates to −273 °C'],
    checks: [mcq('lc-pgas-1', F6, 1, 'Absolute zero is…', ['−273 °C', '0 °C', '−100 °C', '273 °C'], '0 K.')],
    quiz: [
      num('lq-pgas-1', F6, 1, 'p₂ (Pa, ×10⁵) when 2.0 × 10⁵ Pa at 3.0 L is compressed to 1.5 L (constant T)?', 4, 0.01, 'Boyle.'),
      num('lq-pgas-2', F6, 2, 'New volume (L): 0.50 L at 20 °C heated to 80 °C at constant p?', 0.602, 0.005, '0.50 × 353/293.'),
      num('lq-pgas-3', F6, 2, 'Moles in 0.024 m³ at 1.0 × 10⁵ Pa, 290 K?', 0.996, 0.01, 'pV/RT.'),
      num('lq-pgas-4', F6, 1, 'Work (J) done by gas expanding 2.0 × 10⁻³ m³ at 1.0 × 10⁵ Pa?', 200, 0.5, 'pΔV.'),
      short('lq-pgas-5', F6, 2, 'Explain why temperatures must be in kelvin in gas law calculations.', ['Gas laws are proportionalities with zero at absolute zero', 'Kelvin scale starts at absolute zero, so V ∝ T only in kelvin'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-kinetic', topicId: F7, subject: 'physics', title: 'Molecular kinetic theory', minutes: 45, mode: 'learn',
    intro: 'The gas laws can be explained by molecules bouncing off walls. This lesson covers Brownian motion as evidence, the assumptions of the kinetic model, the derivation of pV = ⅓Nm(c_rms)², root mean square speed, mean kinetic energy and temperature, and how the model developed.',
    blocks: [
      spec('Brownian motion as evidence for existence of atoms (3.6.2.3)', 'Explanation of relationships between p, V and T in terms of a simple molecular model', 'Students should understand that the gas laws are empirical in nature whereas the kinetic theory model arises from theory', 'Assumptions leading to pV = ⅓Nm(c_rms)² including derivation of the equation and calculations', 'A simple algebraic approach involving conservation of momentum is required', 'Appreciation that for an ideal gas internal energy is kinetic energy of the atoms', 'Use of average molecular kinetic energy = ½m(c_rms)² = (3/2)kT = 3RT/2N_A', 'Appreciation of how knowledge and understanding of the behaviour of a gas has changed over time'),
      keyterms([['Brownian motion', 'Random, jerky motion of small particles (e.g. smoke) caused by collisions with unseen fast-moving molecules.'], ['Root mean square speed c_rms', 'Square root of the mean of the squared speeds.'], ['Empirical law', 'A relationship found from experiment (the gas laws).'], ['Theoretical model', 'A relationship derived from assumptions (kinetic theory).']]),
      prior(['Change in momentum of a ball bouncing elastically', '2mu'], ['Force = rate of change of…', 'momentum'], ['pV = NkT: what is N?', 'Number of molecules']),
      h('Skill 1: evidence and assumptions'),
      p('**Brownian motion:** smoke particles viewed under a microscope jiggle randomly. They are being hit unevenly by air molecules too small to see, which must be moving fast and randomly. This was strong evidence that atoms and molecules exist (explained quantitatively by Einstein in 1905).'),
      table(['Assumption', 'Why it matters'], [['Very large number of molecules moving randomly', 'Statistical averages are reliable; pressure is the same on all walls'], ['Collisions with walls and each other are elastic', 'No kinetic energy is lost, so temperature stays constant'], ['Molecules have negligible volume compared with the container', 'The whole volume V is available for motion'], ['No forces between molecules except during collisions', 'No potential energy: internal energy is all kinetic'], ['Collisions take negligible time compared with time between them', 'Molecules move in straight lines between collisions'], ['Newton\'s laws apply', 'Momentum calculations are valid']]),
      h('Skill 2: deriving pV = ⅓Nm(c_rms)²'),
      diagram(kineticPic, 'One molecule in a cube, then summed over all molecules and directions.'),
      p('**Step by step:** a molecule of mass m moving at u towards a wall rebounds at −u, so its momentum change is 2mu. It travels 2l before hitting the same wall again, taking 2l/u. Force on the wall = Δp/Δt = 2mu ÷ (2l/u) = mu²/l. Pressure = force ÷ area l² = mu²/l³ = mu²/V. For N molecules, use the mean of u²: p = Nm(mean u²)/V. Motion is random, so mean u² = mean v² = mean w² and c² = u² + v² + w², so mean u² = ⅓(c_rms)². Therefore **pV = ⅓Nm(c_rms)²**.'),
      h('Skill 3: temperature and kinetic energy'),
      f('½m(c_rms)² = (3/2)kT = 3RT / 2N_A'),
      p('Setting ⅓Nm(c_rms)² equal to NkT gives the mean kinetic energy per molecule: ½m(c_rms)² = (3/2)kT. **Absolute temperature is proportional to the mean kinetic energy of the molecules.** For an ideal gas there is no potential energy, so internal energy = N × (3/2)kT. Doubling T (in kelvin) doubles the mean KE and multiplies c_rms by √2.'),
      ex('Example 3.1', 'Find the mean kinetic energy of a gas molecule at 300 K, and the rms speed of nitrogen molecules (m = 4.65 × 10⁻²⁶ kg).', ['Mean KE = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J', 'c_rms = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 300 ÷ 4.65 × 10⁻²⁶)'], '6.2 × 10⁻²¹ J; 517 m s⁻¹'),
      tryIt(num('lpkin-1', F7, 2, 'Mean KE (×10⁻²¹ J) of a molecule at 600 K?', 12.4, 0.1, '1.5kT.')),
      mistake('The rms speed is not the mean speed. For speeds 1, 2, 3 m s⁻¹, the mean is 2 but the rms is √((1 + 4 + 9)/3) = 2.16 m s⁻¹. Square, mean, then root.'),
      h('Skill 4: explaining the gas laws'),
      table(['Law', 'Molecular explanation'], [['Boyle (T constant)', 'Same mean speed; smaller volume means molecules hit the walls more often, so pressure rises'], ['Pressure law (V constant)', 'Higher T means faster molecules: harder and more frequent collisions, so pressure rises'], ['Charles (p constant)', 'Higher T means faster molecules; volume must increase so the collision rate per area (and pressure) stays the same']]),
      p('**How understanding changed:** Boyle (1662) and Charles (1787) found their laws by experiment, without knowing what a gas was made of. Bernoulli proposed a kinetic model in 1738, but it was not accepted until Clausius, Maxwell and Boltzmann developed it in the 1800s, and Brownian motion (explained 1905, confirmed by Perrin) convinced the remaining sceptics that atoms were real. The gas laws are empirical; kinetic theory is a theoretical model that explains them.'),
      exercise('Exercise F · Kinetic theory', [
        q('Find the rms speed of 1, 2, 3, 4 and 5 m s⁻¹.', '√(55/5) = 3.32 m s⁻¹'),
        q('The temperature of a gas rises from 300 K to 1200 K. By what factor does c_rms change?', 'T × 4, so c_rms × 2'),
        q('State and explain which assumption fails for a real gas at high pressure.', 'Molecular volume not negligible (molecules closer together) / intermolecular forces significant', undefined, 'P'),
        q('Use kinetic theory to explain why the pressure of a gas increases when it is heated at constant volume.', 'Mean KE ∝ T so molecules move faster; they hit the walls more often and with greater momentum change per collision; greater force per unit area', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State four assumptions of the kinetic theory of an ideal gas. [4]', 4, ['Large number of molecules in random motion (B1)', 'Elastic collisions (B1)', 'Negligible molecular volume compared with container (B1)', 'No intermolecular forces except during collisions / collisions take negligible time (B1)']),
      exam('Calculate the rms speed of nitrogen molecules at 300 K. Mass of a molecule = 4.65 × 10⁻²⁶ kg. [2]', 2, ['½m(c_rms)² = 1.5kT (C1)', 'c_rms = 517 m s⁻¹ (A1)']),
      stretch('Maxwell–Boltzmann distribution', [p('Molecules in a gas do not all have the same speed: the Maxwell–Boltzmann distribution gives the fraction at each speed. It rises from zero, peaks, and has a long tail of very fast molecules. Heating moves the peak to higher speeds and flattens it. The fast tail explains evaporation and why reactions speed up so much with temperature.')]),
      link('PMT\'s AQA Physics 3.6 notes on kinetic theory are on the Notes tab.')
    ],
    summary: ['Brownian motion: evidence for molecules', 'Assumptions: random, elastic, negligible volume, no forces, brief collisions', 'pV = ⅓Nm(c_rms)² from momentum change 2mu', '½m(c_rms)² = (3/2)kT: T ∝ mean KE', 'Gas laws are empirical; kinetic theory is a model that explains them'],
    checks: [mcq('lc-pkin-1', F7, 2, 'If the kelvin temperature of a gas is doubled, c_rms…', ['increases by a factor of √2', 'doubles', 'quadruples', 'stays the same'], 'c_rms ∝ √T.')],
    quiz: [
      num('lq-pkin-1', F7, 2, 'Mean KE (×10⁻²¹ J) of a molecule at 300 K?', 6.21, 0.05, '1.5 × 1.38 × 10⁻²³ × 300.'),
      num('lq-pkin-2', F7, 3, 'c_rms (m s⁻¹) of N₂ at 300 K (m = 4.65 × 10⁻²⁶ kg)?', 517, 3, '√(3kT/m).'),
      mcq('lq-pkin-3', F7, 1, 'Brownian motion is evidence for…', ['the existence of molecules', 'absolute zero', 'gravity', 'elastic collisions only'], 'Collisions with unseen molecules.'),
      mcq('lq-pkin-4', F7, 2, 'For an ideal gas, internal energy is…', ['entirely kinetic energy of the molecules', 'entirely potential energy', 'zero', 'half kinetic, half potential'], 'No intermolecular forces.'),
      short('lq-pkin-5', F7, 2, 'Explain, using kinetic theory, why pressure increases when a gas is compressed at constant temperature.', ['Mean speed unchanged (same T)', 'Molecules hit the walls more frequently (smaller volume) so greater force per unit area'], 'Two points.', 2)
    ]
  }
]
