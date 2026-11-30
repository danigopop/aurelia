import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Mechanics: Year 1 chapters 8 (modelling) and 11 (variable acceleration), Year 2 chapters 4 (moments)
// and 5 (forces and friction). Revision style in the l-mrev-parametric format. g = 9.8 m s⁻². All numbers checked in Python.

const M1 = 'maths-mech-1', M4 = 'maths-mech-4', M5 = 'maths-mech-5', M6 = 'maths-mech-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const dot = (x: number, y: number, c: string = col.gold, r = 4) => circle(x, y, r, { fill: c, color: c })

const modelPic = svg(660, 200, [
  `<circle cx="120" cy="40" r="18" ${panel} stroke="${col.faint}" stroke-width="1.6"/>`, dot(120, 40, 'currentColor', 2.5), line(120, 22, 120, 14, { width: 2 }), line(100, 14, 140, 14, { width: 2.5 }),
  line(102, 40, 102, 120, { color: col.blue }), line(138, 40, 138, 90, { color: col.blue }),
  box(82, 120, 40, 34, '3 kg', { color: col.gold }), box(118, 90, 40, 34, '2 kg', { color: col.gold }),
  lbl(20, 186, 'Real system', undefined, 'start', 10.5),
  lbl(200, 40, 'smooth pulley: no friction, so tension is the same on both sides', undefined, 'start', 10.5),
  lbl(200, 66, 'light string: no mass, so tension is the same all along it', undefined, 'start', 10.5),
  lbl(200, 92, 'inextensible: both masses have the same speed and acceleration', undefined, 'start', 10.5),
  lbl(200, 118, 'particles: size ignored, all forces act at one point, no rotation', undefined, 'start', 10.5),
  lbl(200, 144, 'air resistance ignored', undefined, 'start', 10.5),
  lbl(200, 178, 'Each assumption simplifies the maths, and each can be criticised', col.gold, 'start', 10.5)
].join(''))

const stPic = (() => {
  const out: string[] = [], X = (t: number) => 50 + t * 70, Ys = (s: number) => 100 - s * 15, Yv = (v: number) => 190 - v * 6
  out.push(axes(50, 100, 300, 80, 't', 's'), plot(50, 100, 280, 60, t => t ** 3 - 6 * t ** 2 + 9 * t, 0, 4, 0, 4, { color: col.blue }))
  ;[[1, 4], [3, 0]].forEach(([t, s]) => out.push(dot(X(t), Ys(s), col.gold)))
  out.push(lbl(X(1), Ys(4) - 8, 'v = 0', col.gold, 'middle', 9.5), lbl(X(3), Ys(0) - 8, 'v = 0', col.gold, 'middle', 9.5))
  out.push(lbl(370, 40, 's = t³ − 6t² + 9t', col.blue, 'start', 11), lbl(370, 62, 'v = ds/dt = 3t² − 12t + 9', col.rose, 'start', 11), lbl(370, 84, 'a = dv/dt = 6t − 12', col.green, 'start', 11))
  out.push(line(50, 190, 340, 190, { opacity: 0.5 }), lbl(44, 194, '0', undefined, 'end', 9), plot(50, 190 + 3 * 6, 280, 9 * 6 + 3 * 6, t => 3 * t * t - 12 * t + 9, 0, 4, -3, 9, { color: col.rose }), lbl(345, 194, 't', undefined, 'start', 10), lbl(44, 172, 'v', col.rose, 'end', 11))
  out.push(lbl(370, 130, 'At rest when v = 0: t = 1 and t = 3', col.gold, 'start', 10.5), lbl(370, 154, 'Distance in 0 ≤ t ≤ 4:', undefined, 'start', 10.5), lbl(370, 172, '4 + 4 + 4 = 12 m', undefined, 'start', 10.5), lbl(370, 190, '(displacement only 4 m)', undefined, 'start', 10))
  return svg(660, 212, out.join(''))
})()

const chainPic = svg(660, 110, [
  box(40, 30, 110, 44, 'displacement s', { color: col.blue }), box(275, 30, 110, 44, 'velocity v', { color: col.rose }), box(510, 30, 110, 44, 'acceleration a', { color: col.green }),
  arrow(152, 44, 273, 44, { color: col.gold }), lbl(212, 36, 'differentiate d/dt', col.gold, 'middle', 10),
  arrow(273, 62, 152, 62, { color: col.purple }), lbl(212, 82, 'integrate (+ c)', col.purple, 'middle', 10),
  arrow(387, 44, 508, 44, { color: col.gold }), lbl(447, 36, 'differentiate d/dt', col.gold, 'middle', 10),
  arrow(508, 62, 387, 62, { color: col.purple }), lbl(447, 82, 'integrate (+ c)', col.purple, 'middle', 10)
].join(''))

const plankPic = (() => {
  const X = (x: number) => 60 + x * 80, out: string[] = []
  out.push(`<rect x="${X(0)}" y="90" width="${X(6) - X(0)}" height="14" ${panel} stroke="${col.blue}" stroke-width="1.6"/>`)
  out.push(`<path d="M ${X(0.5)} 104 l -12 26 l 24 0 z" ${panel} stroke="currentColor" stroke-width="1.4"/>`, `<path d="M ${X(5)} 104 l -12 26 l 24 0 z" ${panel} stroke="currentColor" stroke-width="1.4"/>`)
  out.push(arrow(X(0.5), 88, X(0.5), 40, { color: col.green, width: 2 }), lbl(X(0.5), 32, 'R_A', col.green, 'middle', 11), arrow(X(5), 88, X(5), 40, { color: col.green, width: 2 }), lbl(X(5), 32, 'R_B', col.green, 'middle', 11))
  out.push(arrow(X(3), 104, X(3), 160, { color: col.rose, width: 2 }), lbl(X(3), 176, '20g (centre)', col.rose, 'middle', 10.5), arrow(X(1), 90, X(1), 150, { color: col.gold, width: 2 }), lbl(X(1) + 6, 60, '60g', col.gold, 'start', 10.5))
  ;[0, 0.5, 1, 3, 5, 6].forEach(x => out.push(lbl(X(x), 196, x + ' m', undefined, 'middle', 9.5)))
  out.push(lbl(X(0), 82, 'A', undefined, 'middle', 10), lbl(X(6), 82, 'end', undefined, 'end', 9.5))
  return svg(660, 206, out.join(''))
})()

const rodPic = svg(660, 190, [
  line(40, 30, 40, 170, { width: 3 }), circle(60, 120, 5, { color: col.faint }), `<rect x="60" y="114" width="300" height="12" ${panel} stroke="${col.blue}" stroke-width="1.6"/>`,
  line(360, 120, 40, 120 - 320 * Math.tan(Math.PI / 6) * 0.55, { color: col.gold, width: 1.6 }), lbl(200, 50, 'string', col.gold, 'middle', 10.5),
  path('M 320 120 A 40 40 0 0 0 323.5 101', { color: col.green }), lbl(312, 108, '30°', col.green, 'end', 10),
  arrow(210, 126, 210, 172, { color: col.rose, width: 2 }), lbl(218, 168, '5g', col.rose, 'start', 10.5), lbl(60, 146, 'A (hinge)', undefined, 'start', 10), lbl(360, 146, 'B', undefined, 'end', 10),
  lbl(400, 50, 'Take moments about A:', undefined, 'start', 10.5), lbl(400, 72, 'the hinge force has no moment there', undefined, 'start', 10), lbl(400, 100, 'T sin 30° × 2 = 5g × 1', col.gold, 'start', 11), lbl(400, 122, 'T = 5g = 49 N', col.gold, 'start', 11),
  lbl(400, 154, 'perpendicular distance', undefined, 'start', 10), lbl(400, 170, '× component perpendicular to rod', undefined, 'start', 10)
].join(''))

const slopePic = (() => {
  const out: string[] = [], th = Math.PI / 6, c = Math.cos(th), s = Math.sin(th)
  const A: [number, number] = [40, 180], B: [number, number] = [340, 180], Cc: [number, number] = [340, 180 - 300 * Math.tan(th)]
  out.push(`<path d="M ${A[0]} ${A[1]} L ${B[0]} ${B[1]} L ${Cc[0]} ${Cc[1]} z" fill="none" stroke="currentColor" stroke-width="1.6"/>`, path(`M ${A[0] + 46} 180 A 46 46 0 0 0 ${A[0] + 46 * c} ${180 - 46 * s}`, { color: col.green }), lbl(A[0] + 54, 172, '30°', col.green, 'start', 10))
  const bx = 200, by = 180 - 160 * Math.tan(th)
  out.push(`<g transform="rotate(-30 ${bx} ${by})"><rect x="${bx - 22}" y="${by - 30}" width="44" height="30" ${panel} stroke="${col.gold}" stroke-width="1.6"/></g>`)
  const cx = bx - 15 * s, cy = by - 15 * c
  out.push(arrow(cx, cy, cx - 60 * s, cy - 60 * c, { color: col.green, width: 2 }), lbl(cx - 66 * s - 4, cy - 66 * c, 'R', col.green, 'end', 11))
  out.push(arrow(cx, cy, cx + 55 * c, cy - 55 * s, { color: col.blue, width: 2 }), lbl(cx + 55 * c + 8, cy - 55 * s + 18, 'F', col.blue, 'start', 11))
  out.push(arrow(cx, cy, cx, cy + 70, { color: col.rose, width: 2 }), lbl(cx + 6, cy + 76, '5g', col.rose, 'start', 11))
  out.push(lbl(400, 40, 'Perpendicular: R = 5g cos 30° = 42.4 N', undefined, 'start', 10.5), lbl(400, 62, 'Max friction: μR = 0.3 × 42.4 = 12.7 N', col.blue, 'start', 10.5), lbl(400, 84, 'Down slope: 5g sin 30° = 24.5 N', col.rose, 'start', 10.5), lbl(400, 110, '24.5 > 12.7, so it slides:', undefined, 'start', 10.5), lbl(400, 130, '5a = 24.5 − 12.7', undefined, 'start', 10.5), lbl(400, 150, 'a = 2.35 m s⁻²', col.gold, 'start', 11.5))
  return svg(660, 196, out.join(''))
})()

export const mathsMech1Lessons: Lesson[] = [
  {
    id: 'l-mrev-modelling', topicId: M1, subject: 'maths', title: 'Modelling in mechanics: assumptions, quantities and units', minutes: 30, mode: 'revise',
    intro: 'Mechanics Year 1 chapter 8. Every mechanics question starts from a model. This lesson covers the standard modelling words and what each one lets you assume, SI units and derived quantities, scalars and vectors, and how to criticise and refine a model.',
    blocks: [
      spec('Understand and use fundamental quantities and units in the S.I. system: length, time, mass (Mech 6.1)', 'Understand and use derived quantities and units: velocity, acceleration, force, weight, moment', 'Understand the concept of a mathematical model and the use of the language of mechanics, including the terms particle, rigid body, light, inextensible, smooth, rough, equilibrium, uniform, plane, lamina, rod, string, peg, bead, wire (Mech 6.1)', 'Understand the limitations of modelling'),
      keyterms([['Particle', 'An object whose dimensions are negligible: mass at a point, no rotation, no air resistance from its shape.'], ['Rigid body', 'An object that does not bend or deform.'], ['Light', 'Negligible mass (string, rod, pulley).'], ['Inextensible', 'Does not stretch: connected objects have the same speed and acceleration.'], ['Smooth / rough', 'No friction / friction present.'], ['Uniform', 'Mass evenly distributed, so the centre of mass is at the geometric centre.'], ['Lamina', 'A flat object with negligible thickness.']]),
      prior(['Unit of force in base units', 'kg m s⁻²'], ['Is speed a scalar or vector?', 'Scalar'], ['Weight of 3 kg (g = 9.8)', '29.4 N']),
      h('Skill 1: the modelling cycle'),
      p('**Model:** a simplified version of a real situation, described with mathematics. **Cycle:** state the problem; make simplifying assumptions; build the mathematical model; solve it; compare predictions with reality; refine the assumptions and repeat. Every assumption makes the maths easier but less realistic, and exam questions often ask how an assumption affects an answer.'),
      diagram(modelPic, 'A pulley system and the assumptions behind the usual model.'),
      table(['Word', 'What you can assume', 'Effect of removing it'], [['Particle', 'Forces act at one point; ignore size and rotation', 'Must consider rotation, air resistance, centre of mass'], ['Light', 'Mass ignored; tension same throughout', 'Tension varies along the string'], ['Inextensible', 'Equal accelerations of connected objects', 'Objects could have different accelerations'], ['Smooth', 'No friction', 'Need F ≤ μR'], ['Uniform', 'Weight acts at the centre', 'Need to find the centre of mass'], ['Bead / peg / wire', 'Bead threads on a wire; peg is a smooth support', '']]),
      tryIt(mcq('lmmod-1', M1, 1, 'Modelling a string as inextensible means…', ['connected objects have the same acceleration', 'the string has no mass', 'there is no friction', 'the string can be ignored'], 'It does not stretch.')),
      h('Skill 2: quantities, units and vectors'),
      table(['Quantity', 'Unit', 'Base units', 'Scalar or vector'], [['Mass', 'kg', 'kg', 'Scalar'], ['Time', 's', 's', 'Scalar'], ['Displacement', 'm', 'm', 'Vector'], ['Velocity', 'm s⁻¹', 'm s⁻¹', 'Vector'], ['Acceleration', 'm s⁻²', 'm s⁻²', 'Vector'], ['Force, weight', 'N', 'kg m s⁻²', 'Vector'], ['Moment', 'N m', 'kg m² s⁻²', 'Vector (clockwise or anticlockwise sense)']]),
      p('**Weight vs mass:** mass is the amount of matter (kg) and does not change; weight is the gravitational force on it, W = mg (N). Edexcel uses g = 9.8 m s⁻² unless told otherwise, and answers using g = 9.8 should be given to 2 or 3 significant figures. A vector such as 3i − 4j has magnitude √(3² + 4²) = 5 and direction found with trigonometry (here 53.1° below the i direction).'),
      mistake('Do not give answers with g = 9.8 to more than 3 significant figures. g itself is only known to 2 s.f. in the model, so 29.4 N is fine but 29.40 N claims accuracy you do not have.'),
      exercise('Exercise A · Modelling', [
        q('State two assumptions made when modelling a football as a particle.', 'Ignore its size / rotation / spin; ignore air resistance'),
        q('A ladder is modelled as a uniform rod. Explain what "uniform" and "rod" mean here.', 'Uniform: weight acts at the midpoint; rod: one-dimensional, rigid, no thickness'),
        q('Find the magnitude and direction of the force (5i + 12j) N.', '13 N at 67.4° above the i direction'),
        q('A box is modelled as sliding on a smooth surface. State how the predicted acceleration compares with reality and why.', 'Too large: in reality friction acts opposing the motion', undefined, 'P'),
        q('Suggest a refinement to the model of a skydiver as a particle falling freely, and its effect.', 'Include air resistance (increasing with speed): acceleration decreases; terminal velocity reached', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A small stone is projected and modelled as a particle moving freely under gravity. State two limitations of this model. [2]', 2, ['Air resistance is ignored (B1)', 'Rotation / size of the stone ignored / g taken as constant (B1)']),
      exam('Two particles are connected by a light inextensible string passing over a smooth pulley. Explain how each of the words "light", "inextensible" and "smooth" is used in modelling. [3]', 3, ['Light: tension the same throughout the string (B1)', 'Inextensible: particles have the same magnitude of acceleration (B1)', 'Smooth: no friction, so tension the same on both sides of the pulley (B1)']),
      stretch('Dimensional analysis', [p('Checking units catches errors. If your formula for a time is √(2h/g), the units are √(m ÷ m s⁻²) = √(s²) = s, which is correct. If you had written √(2g/h) the units would be s⁻¹, so you would know immediately that it is wrong.')]),
      link('PMT\'s Edexcel Mechanics notes on modelling are on the Notes tab.')
    ],
    summary: ['Modelling cycle: assume → model → solve → compare → refine', 'Particle, light, inextensible, smooth, uniform, rigid: know what each implies', 'SI base units: kg, m, s; N = kg m s⁻²', 'Weight = mg (g = 9.8); give answers to 2 or 3 s.f.', 'Vectors: magnitude by Pythagoras, direction by trig'],
    checks: [mcq('lc-mmod-1', M1, 1, 'A "uniform" rod has…', ['its weight acting at its midpoint', 'no mass', 'no friction', 'variable density'], 'Mass evenly spread.')],
    quiz: [
      mcq('lq-mmod-1', M1, 1, 'A light string…', ['has negligible mass', 'does not stretch', 'has no friction', 'is very short'], 'Light = no mass.'),
      mcq('lq-mmod-2', M1, 1, 'Which is a vector?', ['Acceleration', 'Mass', 'Speed', 'Time'], 'Has direction.'),
      num('lq-mmod-3', M1, 1, 'Magnitude of 5i + 12j?', 13, 0, '√(25 + 144).'),
      mcq('lq-mmod-4', M1, 2, 'Modelling an object as a particle means…', ['its size and rotation are ignored', 'it has no mass', 'friction is ignored', 'it is uniform'], 'Point mass.'),
      short('lq-mmod-5', M1, 2, 'Explain the effect of modelling a surface as smooth.', ['No friction acts', 'Predicted acceleration larger / required force smaller than in reality'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-varaccel', topicId: M4, subject: 'maths', title: 'Variable acceleration: kinematics with calculus', minutes: 55, mode: 'revise',
    intro: 'Mechanics Year 1 chapter 11. When acceleration is not constant, suvat fails and calculus takes over. This lesson covers differentiating displacement to get velocity and acceleration, integrating back with constants from initial conditions, maxima and minima, distance versus displacement, and deriving suvat.',
    blocks: [
      spec('Use calculus in kinematics for motion in a straight line: v = dr/dt, a = dv/dt = d²r/dt², r = ∫v dt, v = ∫a dt (Mech 7.4)', 'Understand and use suvat formulae for constant acceleration; derivation using calculus'),
      keyterms([['Displacement s (or r)', 'Position relative to a fixed origin; can be negative.'], ['Velocity v = ds/dt', 'Rate of change of displacement.'], ['Acceleration a = dv/dt', 'Rate of change of velocity; = d²s/dt².'], ['At rest', 'v = 0.'], ['Maximum displacement', 'Where ds/dt = v = 0 (and a < 0).']]),
      prior(['Differentiate t³ − 6t² + 9t', '3t² − 12t + 9'], ['∫(4 − 2t) dt', '4t − t² + c'], ['Solve 3t² − 12t + 9 = 0', 't = 1, 3']),
      h('Skill 1: differentiating and integrating'),
      diagram(chainPic, 'Differentiate to move right; integrate to move left, adding a constant each time.'),
      p('**Why calculus:** velocity is the gradient of the displacement–time graph and acceleration is the gradient of the velocity–time graph, and differentiation gives gradients exactly. Going back, displacement is the area under the v–t graph, which is integration. Each integration introduces a constant, fixed by an initial condition such as "starts from rest at the origin".'),
      ex('Example 1.1', 'A particle moves in a straight line with s = t³ − 6t² + 9t metres. Find when it is at rest and its acceleration at those times.', ['v = ds/dt = 3t² − 12t + 9 = 3(t − 1)(t − 3)', 'At rest when v = 0: t = 1 and t = 3', 'a = dv/dt = 6t − 12: at t = 1, a = −6; at t = 3, a = 6'], 't = 1 s (a = −6 m s⁻²) and t = 3 s (a = 6 m s⁻²)'),
      h('Skill 2: distance versus displacement'),
      diagram(stPic, 'The particle moves forwards, back, then forwards again.'),
      p('**Displacement** is where the particle is relative to the origin; **distance** is the total path length. If the particle changes direction (v = 0) during the interval, split the interval at those times and add the sizes of each change. For s = t³ − 6t² + 9t over 0 ≤ t ≤ 4: s(0) = 0, s(1) = 4, s(3) = 0, s(4) = 4, so the distance is 4 + 4 + 4 = 12 m while the displacement is only 4 m.'),
      mistake('Do not just find s(4) − s(0) when asked for distance. Always check for changes of direction (v = 0) inside the interval first.'),
      tryIt(num('lmva-1', M4, 2, 'v = 6t − t² m s⁻¹, starting at the origin. Find the displacement at t = 6.', 36, 0.01, 's = 3t² − t³/3; s(6) = 108 − 72.')),
      h('Skill 3: integrating from acceleration'),
      ex('Example 3.1', 'A particle has a = 4 − 2t m s⁻² and initial velocity 3 m s⁻¹. Find v and when the particle is instantaneously at rest.', ['v = ∫(4 − 2t) dt = 4t − t² + c', 't = 0, v = 3: c = 3, so v = 3 + 4t − t²', 'At rest: t² − 4t − 3 = 0 → t = 2 ± √7', 't ≥ 0, so t = 2 + √7'], 'v = 3 + 4t − t²; t = 4.65 s'),
      ex('Example 3.2: maximum velocity', 'For v = 6t − t², find the maximum velocity.', ['Maximum when dv/dt = a = 0', 'a = 6 − 2t = 0 → t = 3', 'v(3) = 18 − 9; and d²v/dt² = −2 < 0 confirms a maximum'], '9 m s⁻¹ at t = 3 s'),
      h('Skill 4: deriving suvat'),
      p('With constant a: v = ∫a dt = at + c, and v = u when t = 0, so **v = u + at**. Then s = ∫(u + at) dt = ut + ½at² + c, and s = 0 when t = 0, so **s = ut + ½at²**. The other suvat equations follow by eliminating variables. This shows suvat is just the special case of calculus kinematics when a is constant, so it must never be used when a depends on t.'),
      watch('If a question gives a, v or s as a function of t, you need calculus. suvat only works for constant acceleration.'),
      exercise('Exercise B · Variable acceleration', [
        q('s = 2t³ − 9t² + 12t. Find when the particle is at rest.', 'v = 6t² − 18t + 12 = 6(t − 1)(t − 2): t = 1, 2'),
        q('v = 3t² − 4t + 1, s = 0 at t = 0. Find s at t = 2.', 's = t³ − 2t² + t; s(2) = 2 m'),
        q('a = 6t − 4, v = 2 when t = 0, s = 0 when t = 0. Find s when t = 3.', 'v = 3t² − 4t + 2; s = t³ − 2t² + 2t; s(3) = 15 m'),
        q('For s = t³ − 6t² + 9t, find the total distance travelled in the first 3 seconds.', 'Changes direction at t = 1: 4 + 4 = 8 m', undefined, 'P'),
        q('Show, using calculus, that v² = u² + 2as for constant acceleration.', 'Use v = u + at and s = ut + ½at²; eliminate t: s = (v² − u²)/2a', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A particle P moves along a straight line. At time t seconds its velocity is v = 6t − t² m s⁻¹ (0 ≤ t ≤ 6). P starts at O.\n(a) Find the maximum velocity of P. [3]\n(b) Find the displacement of P from O at t = 6. [3]', 6, ['(a) dv/dt = 6 − 2t = 0 (M1); t = 3 (A1); v = 9 m s⁻¹ (A1)', '(b) s = 3t² − t³/3 + c with c = 0 (M1 A1); s(6) = 36 m (A1)']),
      exam('A particle moves with a = 4 − 2t m s⁻². When t = 0, v = 3 m s⁻¹. Find the value of t at which the particle is instantaneously at rest. [4]', 4, ['Integrate: v = 4t − t² + c (M1)', 'c = 3 (A1)', 't² − 4t − 3 = 0 (M1)', 't = 2 + √7 (A1)']),
      stretch('Acceleration as a function of v', [p('Sometimes acceleration depends on velocity, for example with air resistance a = g − kv. Then dv/dt = g − kv is a differential equation, solved by separating variables (Pure Year 2): v = (g/k)(1 − e^(−kt)). As t → ∞, v → g/k, the terminal velocity.')]),
      link('PMT\'s Edexcel Mechanics notes on variable acceleration are on the Notes tab.')
    ],
    summary: ['v = ds/dt, a = dv/dt; s = ∫v dt, v = ∫a dt', 'Find constants from initial conditions', 'At rest: v = 0; max/min of s: v = 0; max/min of v: a = 0', 'Distance: split the interval where v = 0', 'suvat comes from integrating constant a'],
    checks: [mcq('lc-mva-1', M4, 1, 'To find velocity from displacement you…', ['differentiate', 'integrate', 'divide by t', 'use suvat'], 'v = ds/dt.')],
    quiz: [
      num('lq-mva-1', M4, 2, 's = t³ − 6t² + 9t. Total distance in 0 ≤ t ≤ 4 (m)?', 12, 0, '4 + 4 + 4.'),
      num('lq-mva-2', M4, 2, 'v = 6t − t². Maximum velocity (m s⁻¹)?', 9, 0, 'At t = 3.'),
      num('lq-mva-3', M4, 3, 'a = 4 − 2t, v(0) = 3. Time at rest (s, 3 s.f.)?', 4.65, 0.01, '2 + √7.'),
      mcq('lq-mva-4', M4, 2, 'suvat can be used when…', ['acceleration is constant', 'acceleration depends on t', 'velocity depends on t²', 'always'], 'Constant a only.'),
      short('lq-mva-5', M4, 2, 'Explain why the distance travelled may differ from the displacement.', ['The particle may change direction (v = 0) during the interval', 'Distance adds the lengths of each part; displacement is net change in position'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-moments', topicId: M5, subject: 'maths', title: 'Moments: equilibrium, centres of mass and tilting', minutes: 55, mode: 'revise',
    intro: 'Mechanics Year 2 chapter 4. A force can turn as well as push. This lesson covers the moment of a force, resultant moments, equilibrium of rigid bodies, non-uniform rods, tilting problems, and forces at angles.',
    blocks: [
      spec('Understand and use moments in simple static contexts (Mech 8.5)', 'Equilibrium of rigid bodies, including problems involving parallel and non-parallel coplanar forces; problems involving rods, ladders, and tilting'),
      keyterms([['Moment', 'Turning effect of a force about a point: force × perpendicular distance from the point to the line of action (N m).'], ['Equilibrium (rigid body)', 'Resultant force is zero AND the sum of moments about any point is zero.'], ['Centre of mass', 'The point where the weight can be taken to act.'], ['On the point of tilting', 'The reaction at the other support has just become zero.']]),
      prior(['Moment of 10 N at 3 m', '30 N m'], ['20g with g = 9.8', '196 N'], ['sin 30°', '0.5']),
      h('Skill 1: moments and equilibrium'),
      f('moment = F × d (perpendicular distance)        In equilibrium: Σ forces = 0 and Σ moments = 0'),
      p('**Why both conditions:** zero resultant force stops the body accelerating along a line; zero resultant moment stops it starting to rotate. A rigid body can have no resultant force yet still spin (two equal and opposite forces offset from each other, a couple), so both conditions are needed. **Choose the pivot wisely:** taking moments about a point where an unknown force acts removes that force from the equation.'),
      diagram(plankPic, 'A 6 m uniform plank of mass 20 kg on two supports, with a 60 kg person standing on it.'),
      ex('Example 1.1', 'Find the reactions at A and B for the plank shown (g = 9.8).', ['Moments about A (removes R_A): R_B × 4.5 = 20g × 2.5 + 60g × 0.5 = 80g', 'R_B = 80g/4.5 = 17.8g = 174 N', 'Resolve vertically: R_A + R_B = 80g, so R_A = 62.2g = 610 N'], 'R_A = 610 N, R_B = 174 N'),
      tryIt(num('lmmom-1', M5, 2, 'A uniform 4 m rod of mass 10 kg rests on supports at its ends. A 5 kg mass hangs 1 m from the left end. Find the left reaction (in units of g).', 8.75, 0.01, 'Moments about right end: R × 4 = 10g × 2 + 5g × 3 = 35g.')),
      h('Skill 2: tilting'),
      p('**On the point of tilting about a support, the reaction at the other support is zero.** The body is still (just) in equilibrium, so set that reaction to 0 and take moments about the tilting point. Example: how far along can the 60 kg person walk before the plank tips about B? With R_A = 0, moments about B: 60g × (x − 5) = 20g × (5 − 3), so x − 5 = 0.667 and x = 5.67 m. The plank is 6 m long, so the person cannot reach the end safely.'),
      mistake('Do not set both reactions to zero. Only the reaction at the support the body is lifting off becomes zero.'),
      h('Skill 3: non-uniform rods'),
      ex('Example 3.1', 'A non-uniform rod of length 4 m and mass 12 kg hangs horizontally from two vertical strings at its ends. The tension in the left string is 50 N. Find the distance of the centre of mass from the left end.', ['Resolve: T_left + T_right = 12g, so T_right = 117.6 − 50 = 67.6 N', 'Moments about left end: 67.6 × 4 = 12g × x', 'x = 270.4 ÷ 117.6'], '2.30 m from the left end'),
      h('Skill 4: forces at an angle'),
      diagram(rodPic, 'A uniform rod hinged at A, held horizontal by a string at 30°.'),
      p('For a force at an angle, either resolve it into components and use the component **perpendicular** to the rod, or use the perpendicular distance from the pivot to its line of action. Both give F sin θ × d. The component along the rod passes through the pivot and has no moment.'),
      exercise('Exercise C · Moments', [
        q('A uniform 3 m beam of mass 30 kg is supported at its ends. A 50 kg man stands 1 m from one end. Find both reactions.', 'Moments about the near end: 3R_far = 30g × 1.5 + 50g × 1, so R_far = 95g/3 = 310 N and R_near = 80g − R_far = 474 N'),
        q('A uniform 5 m plank of mass 40 kg rests on supports 1 m from each end. How far beyond a support can a 50 kg child stand before it tilts?', '40g × 1.5 = 50g × d → d = 1.2 m beyond the support (but plank only extends 1 m, so it never tilts)', undefined, 'P'),
        q('A uniform 2 m rod of mass 5 kg is hinged at one end and held horizontal by a string at the other end making 30° with the rod. Find the tension.', 'T sin 30° × 2 = 5g × 1 → T = 49 N'),
        q('Explain why a rigid body with zero resultant force may still not be in equilibrium.', 'Forces may form a couple, giving a non-zero resultant moment, so it rotates', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A uniform plank AB of length 6 m and mass 20 kg rests horizontally on supports at C and D, where AC = 0.5 m and DB = 1 m. A man of mass 60 kg stands 1 m from A.\n(a) Find the reactions at C and D. [4]\n(b) The man walks towards B. Find how far from A he is when the plank is about to tilt. [3]', 7, ['(a) Moments about C: 4.5R_D = 20g(2.5) + 60g(0.5) (M1 A1); R_D = 174 N (A1); R_C = 610 N (A1)', '(b) R_C = 0 (M1); 60g(x − 5) = 20g(2) (M1); x = 5.67 m (A1)']),
      exam('A non-uniform rod of length 4 m and mass 12 kg is held horizontally by two vertical strings at its ends. The tension in one string is 50 N. Find the distance of the centre of mass from that end. [4]', 4, ['T₂ = 12g − 50 = 67.6 N (M1 A1)', 'Moments: 67.6 × 4 = 12g × x (M1)', 'x = 2.30 m (A1)']),
      stretch('Couples', [p('Two equal, opposite, parallel forces F a distance d apart form a couple with moment Fd about every point. A couple produces rotation without translation: think of turning a steering wheel with both hands. This is why "sum of moments = 0" must be checked separately from "resultant force = 0".')]),
      link('PMT\'s Edexcel Mechanics notes on moments are on the Notes tab.')
    ],
    summary: ['Moment = force × perpendicular distance', 'Equilibrium: Σ forces = 0 and Σ moments = 0', 'Take moments about a point where unknown forces act', 'Tilting: reaction at the other support is zero', 'Angled forces: use the perpendicular component'],
    checks: [mcq('lc-mmom-1', M5, 2, 'When a plank is about to tilt about support B, the reaction at A is…', ['zero', 'equal to the reaction at B', 'the total weight', 'negative'], 'It just lifts off.')],
    quiz: [
      num('lq-mmom-1', M5, 2, 'Plank example: reaction at B (N)?', 174, 1, '80g/4.5.'),
      num('lq-mmom-2', M5, 3, 'Plank example: distance from A when about to tilt about B (m)?', 5.67, 0.01, '5 + 2/3.'),
      num('lq-mmom-3', M5, 2, 'Non-uniform rod: centre of mass from the 50 N end (m)?', 2.3, 0.01, '67.6 × 4 / 117.6.'),
      num('lq-mmom-4', M5, 2, 'Hinged 2 m rod, 5 kg, string at 30°: tension (N)?', 49, 0.1, 'T sin 30 × 2 = 5g.'),
      short('lq-mmom-5', M5, 2, 'State the two conditions for a rigid body to be in equilibrium.', ['Resultant force is zero', 'Sum of moments about any point is zero'], 'Two conditions.', 2)
    ]
  },

  {
    id: 'l-mrev-friction', topicId: M6, subject: 'maths', title: 'Forces and friction: resolving, inclined planes and F ≤ μR', minutes: 55, mode: 'revise',
    intro: 'Mechanics Year 2 chapter 5. This lesson covers resolving forces into components, the friction model F ≤ μR with limiting friction, particles on rough inclined planes, forces applied at angles, and finding the coefficient of friction.',
    blocks: [
      spec('Resolving forces in two dimensions; equilibrium of a particle under coplanar forces (Mech 8.4)', 'Understand and use addition of forces; resultant forces; dynamics for motion in a plane', 'Understand and use the F ≤ μR model for friction; coefficient of friction; motion of a body on a rough surface; limiting friction and statics'),
      keyterms([['Resolving', 'Splitting a force into perpendicular components: F cos θ and F sin θ.'], ['Coefficient of friction μ', 'A constant depending on the two surfaces.'], ['Limiting friction', 'Friction at its maximum, F = μR, when the object is moving or about to move.'], ['Normal reaction R', 'The contact force perpendicular to the surface.']]),
      prior(['cos 30° to 3 d.p.', '0.866'], ['5g sin 30° with g = 9.8', '24.5 N'], ['F = ma: F = 11.8, m = 5', 'a = 2.36']),
      h('Skill 1: the friction model'),
      f('F ≤ μR        F = μR when moving or on the point of moving (limiting)'),
      p('**What it means:** friction opposes motion (or the tendency to move) and adjusts itself up to a maximum of μR. A box on the floor with nobody pushing has zero friction; push gently and friction matches your push exactly; push harder than μR and the box slides, with friction stuck at μR. **Why R matters:** pressing surfaces together harder increases friction, which is why R, not the weight, appears in the formula. R is only equal to mg on a horizontal surface with no other vertical forces.'),
      h('Skill 2: inclined planes'),
      diagram(slopePic, 'A 5 kg block on a rough 30° slope with μ = 0.3.'),
      p('**Method:** resolve parallel and perpendicular to the slope. Perpendicular: R = mg cos θ (plus or minus components of any other forces). Parallel: compare the component of weight down the slope, mg sin θ, with the maximum friction μR. If mg sin θ is larger, the block slides and F = μR acts up the slope; use F = ma along the slope.'),
      ex('Example 2.1', 'A 5 kg block is released on a rough plane at 30° with μ = 0.3. Find its acceleration.', ['R = 5g cos 30° = 42.4 N', 'Maximum friction μR = 12.7 N; weight component down slope 5g sin 30° = 24.5 N', '24.5 > 12.7, so it slides: 5a = 24.5 − 12.7'], 'a = 2.35 m s⁻²'),
      ex('Example 2.2', 'Find the force P parallel to the slope needed to pull the block up at constant speed.', ['Moving up: friction acts down the slope, F = μR = 12.7 N', 'Constant speed: resultant zero: P = 5g sin 30° + 12.7'], 'P = 37.2 N'),
      tryIt(num('lmfric-1', M6, 2, 'A block is about to slip on a rough plane inclined at 20°. Find μ (3 d.p.).', 0.364, 0.001, 'Limiting: μ = tan 20°.')),
      mistake('Friction does not always act up the slope. It opposes the direction of motion (or of the tendency to move). If a force is pulling the block up the slope, friction acts down.'),
      h('Skill 3: forces at an angle on a horizontal surface'),
      ex('Example 3.1', 'A 2 kg box on a rough horizontal floor (μ = 0.4) is pulled by a 15 N force at 30° above the horizontal. Find its acceleration.', ['Vertically: R + 15 sin 30° = 2g → R = 19.6 − 7.5 = 12.1 N', 'Friction F = μR = 0.4 × 12.1 = 4.84 N', 'Horizontally: 15 cos 30° − 4.84 = 2a → 12.99 − 4.84 = 2a'], 'a = 4.08 m s⁻²'),
      p('**Why the angle helps:** pulling upwards at an angle reduces R, which reduces friction. That is why it is easier to pull a sledge with a rope angled upwards than to push it with your arms angled downwards (which increases R).'),
      watch('Always draw a full force diagram first, and resolve in the directions of motion and perpendicular to it. Most lost marks come from a missing component.'),
      exercise('Exercise D · Friction', [
        q('A 10 kg crate rests on rough horizontal ground (μ = 0.5). Find the least horizontal force that will move it.', 'μR = 0.5 × 98 = 49 N'),
        q('A 3 kg block slides down a 25° slope with μ = 0.2. Find its acceleration.', 'g sin 25° − 0.2g cos 25° = 4.14 − 1.78 = 2.37 m s⁻²'),
        q('A 4 kg box on a rough horizontal surface is pushed by 30 N at 20° below the horizontal and moves at constant speed. Find μ.', 'R = 4g + 30 sin 20° = 49.5; F = 30 cos 20° = 28.2; μ = 0.57', undefined, 'P'),
        q('Explain why the friction force on a stationary block on a slope is not necessarily μR.', 'Friction only takes the value needed for equilibrium, up to μR; it equals μR only in limiting equilibrium', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A particle of mass 5 kg is placed on a rough plane inclined at 30° to the horizontal. The coefficient of friction is 0.3. The particle is released from rest.\n(a) Show that the particle will slide down the plane. [3]\n(b) Find its acceleration. [3]', 6, ['(a) R = 5g cos 30° (M1); Fmax = 0.3R = 12.7 N (A1); 5g sin 30° = 24.5 > 12.7 so slides (A1)', '(b) 5a = 5g sin 30° − 0.3 × 5g cos 30° (M1 A1); a = 2.35 m s⁻² (A1)']),
      exam('A box of mass 2 kg is pulled along a rough horizontal floor by a force of 15 N acting at 30° above the horizontal. μ = 0.4. Find the acceleration. [5]', 5, ['R = 2g − 15 sin 30° (M1 A1)', 'F = 0.4R (M1)', '15 cos 30° − 0.4R = 2a (M1)', 'a = 4.08 m s⁻² (A1)']),
      stretch('Angle of friction', [p('On a rough plane, as you increase the slope angle the block first slips when tan θ = μ, so μ can be found experimentally by tilting a board until an object just slides. This angle λ = tan⁻¹ μ is the angle of friction; the total contact force (R and F combined) makes angle λ with the normal in limiting equilibrium.')]),
      link('PMT\'s Edexcel Mechanics notes on friction are on the Notes tab.')
    ],
    summary: ['F ≤ μR; F = μR when moving or limiting', 'Slope: R = mg cos θ, weight component mg sin θ', 'Friction opposes motion or the tendency to move', 'Angled pulls change R and therefore friction', 'Limiting on a slope with no other forces: μ = tan θ'],
    checks: [mcq('lc-mfric-1', M6, 2, 'On a slope of angle θ with only weight, R and friction, the normal reaction is…', ['mg cos θ', 'mg sin θ', 'mg', 'μmg'], 'Resolve perpendicular.')],
    quiz: [
      num('lq-mfric-1', M6, 2, '5 kg on 30° slope, μ = 0.3: acceleration (m s⁻²)?', 2.35, 0.02, '(24.5 − 12.7)/5.'),
      num('lq-mfric-2', M6, 2, 'Force (N) to pull it up at constant speed?', 37.2, 0.2, '24.5 + 12.7.'),
      num('lq-mfric-3', M6, 3, '2 kg, 15 N at 30° above horizontal, μ = 0.4: acceleration (m s⁻²)?', 4.08, 0.02, '(12.99 − 4.84)/2.'),
      num('lq-mfric-4', M6, 1, 'Least horizontal force (N) to move 10 kg with μ = 0.5?', 49, 0.1, 'μmg.'),
      short('lq-mfric-5', M6, 2, 'Explain why pulling a sledge with a rope angled upwards reduces friction.', ['The vertical component of the pull reduces the normal reaction R', 'F = μR so friction is smaller'], 'Two points.', 2)
    ]
  }
]
