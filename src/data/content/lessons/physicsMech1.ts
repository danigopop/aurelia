import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7408 section 3.4.1 (mechanics) part 1: scalars and vectors, moments, motion along a straight line (with RP3),
// projectile motion, Newton's laws. g = 9.81 m s⁻². All numbers checked with Python.

const T1 = 'physics-mechmat-1', T2 = 'physics-mechmat-2', T3 = 'physics-mechmat-3', T4 = 'physics-mechmat-4', T5 = 'physics-mechmat-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const D = Math.PI / 180

const resolvePic = svg(660, 220, [
  arrow(60, 180, 60 + 200 * Math.cos(30 * D), 180 - 200 * Math.sin(30 * D), { color: col.gold, width: 2.2 }),
  arrow(60, 180, 60 + 200 * Math.cos(30 * D), 180, { color: col.blue, dash: '5 4' }),
  arrow(60 + 200 * Math.cos(30 * D), 180, 60 + 200 * Math.cos(30 * D), 180 - 200 * Math.sin(30 * D), { color: col.purple, dash: '5 4' }),
  path(`M 110 180 A 50 50 0 0 0 ${60 + 50 * Math.cos(30 * D)} ${180 - 50 * Math.sin(30 * D)}`, { color: col.rose }), lbl(118, 172, '30°', col.rose, 'start', 10.5),
  lbl(140, 110, 'F = 50 N', col.gold, 'end', 11.5),
  lbl(146, 198, 'F cos θ = 43.3 N', col.blue, 'middle', 10.5), lbl(244, 134, 'F sin θ', col.purple, 'start', 10.5), lbl(244, 150, '= 25.0 N', col.purple, 'start', 10.5),
  `<polygon points="360,180 600,180 600,${180 - 240 * Math.tan(30 * D)}" fill="${col.blue}" fill-opacity=".08" stroke="${col.blue}"/>`,
  circle(490, 105, 6, { color: col.gold, fill: col.gold }),
  arrow(490, 105, 490, 175, { color: col.rose }), lbl(496, 178, 'W = 20 N', col.rose, 'start', 10),
  arrow(490, 105, 490 - 35 * Math.cos(30 * D), 105 + 35 * Math.sin(30 * D), { color: col.green }),
  arrow(490, 105, 490 + 60.6 * Math.sin(30 * D), 105 + 60.6 * Math.cos(30 * D), { color: col.purple }),
  lbl(452, 140, '10 N down slope', col.green, 'end', 10), lbl(452, 154, '(W sin 30°)', col.green, 'end', 10),
  lbl(528, 150, '17.3 N into slope', col.purple, 'start', 10), lbl(528, 164, '(W cos 30°)', col.purple, 'start', 10),
  lbl(395, 172, '30°', undefined, 'start', 10)
].join(''))

const momentPic = svg(660, 200, [
  `<rect x="60" y="90" width="400" height="14" rx="3" fill="${col.gold}" fill-opacity=".2" stroke="${col.gold}"/>`,
  `<polygon points="60,104 50,124 70,124" fill="${col.blue}" fill-opacity=".5"/>`, `<polygon points="460,104 450,124 470,124" fill="${col.blue}" fill-opacity=".5"/>`,
  arrow(60, 160, 60, 108, { color: col.blue }), lbl(60, 176, 'R_A = 550 N', col.blue, 'middle', 10.5),
  arrow(460, 160, 460, 108, { color: col.blue }), lbl(460, 176, 'R_B = 250 N', col.blue, 'middle', 10.5),
  arrow(160, 40, 160, 88, { color: col.rose }), lbl(160, 32, 'person 600 N', col.rose, 'middle', 10.5),
  arrow(260, 50, 260, 88, { color: col.purple }), lbl(260, 42, 'weight 200 N', col.purple, 'middle', 10.5), lbl(260, 128, '(centre)', col.purple, 'middle', 9.5),
  lbl(110, 82, '1.0 m', undefined, 'middle', 9.5), lbl(260, 150, '4.0 m uniform plank', undefined, 'middle', 10),
  lbl(490, 50, 'Moments about A:', col.gold, 'start', 11), lbl(490, 70, '4.0 R_B = 600(1.0) + 200(2.0)', undefined, 'start', 10), lbl(490, 88, 'R_B = 250 N', undefined, 'start', 10),
  lbl(490, 114, 'Up = down:', col.gold, 'start', 11), lbl(490, 134, 'R_A = 800 − 250 = 550 N', undefined, 'start', 10)
].join(''))

const vtPic = (() => {
  const X = (t: number) => 60 + t * 40, Y = (v: number) => 180 - v * 4.5
  return svg(660, 220, [
    arrow(60, 180, 460, 180, { width: 1.2, opacity: 0.6 }), arrow(60, 180, 60, 20, { width: 1.2, opacity: 0.6 }),
    lbl(460, 196, 't / s', undefined, 'end', 10), lbl(66, 24, 'v / m s⁻¹', undefined, 'start', 10),
    `<path d="M ${X(0)} ${Y(12)} L ${X(6)} ${Y(30)} L ${X(9)} ${Y(30)} L ${X(9)} 180 L ${X(0)} 180 Z" fill="${col.green}" fill-opacity=".15"/>`,
    path(`M ${X(0)} ${Y(12)} L ${X(6)} ${Y(30)} L ${X(9)} ${Y(30)}`, { color: col.blue, width: 2.2 }),
    lbl(X(0) - 6, Y(12) + 4, '12', undefined, 'end', 10), lbl(X(0) - 6, Y(30) + 4, '30', undefined, 'end', 10), lbl(X(6), 196, '6', undefined, 'middle', 10), lbl(X(9), 196, '9', undefined, 'middle', 10),
    line(X(0), Y(30), X(6), Y(30), { dash: '3 3', opacity: 0.4 }),
    lbl(X(3) + 10, Y(21) + 22, 'gradient = a = 3 m s⁻²', col.gold, 'start', 10.5),
    lbl(X(4.5), Y(8), 'area = displacement', col.green, 'middle', 10.5),
    lbl(500, 60, 'v–t graph', col.blue, 'start', 11.5), lbl(500, 84, 'gradient → acceleration', undefined, 'start', 10.5), lbl(500, 104, 'area → displacement', undefined, 'start', 10.5),
    lbl(500, 138, 's–t graph', col.purple, 'start', 11.5), lbl(500, 162, 'gradient → velocity', undefined, 'start', 10.5),
    lbl(500, 196, 'a–t: area → Δv', undefined, 'start', 10.5)
  ].join(''))
})()

const projPic = (() => {
  const ux = 17.32, uy = 10, g = 9.81, T = 2 * uy / g, X = (x: number) => 50 + x * 11, Y = (y: number) => 180 - y * 22
  let d = ''
  for (let i = 0; i <= 60; i++) { const t = (T * i) / 60; d += `${i ? ' L' : 'M'}${X(ux * t).toFixed(1)} ${Y(uy * t - 0.5 * g * t * t).toFixed(1)}` }
  let d2 = ''
  for (let i = 0; i <= 80; i++) { const t = (T * 1.1 * i) / 80, xx = ux * t * (1 - 0.12 * t), yy = uy * t - 0.5 * g * t * t * 1.05; if (yy < 0) break; d2 += `${i ? ' L' : 'M'}${X(xx).toFixed(1)} ${Y(yy).toFixed(1)}` }
  const pts = [0.35, 1.02, 1.7].map(t => [X(ux * t), Y(uy * t - 0.5 * g * t * t), uy - g * t] as [number, number, number])
  return svg(660, 210, [
    line(40, 180, 470, 180, { opacity: 0.5 }), path(d, { color: col.gold, width: 2 }), path(d2, { color: col.rose, dash: '5 4' }),
    ...pts.map(([x, y, vy]) => arrow(x, y, x + 40, y, { color: col.blue }) + arrow(x, y, x, y - vy * 4, { color: col.purple })),
    lbl(X(17.66), Y(5.1) - 10, 'max height 5.10 m (v_y = 0)', col.gold, 'middle', 10),
    lbl(X(35.3), 196, '35.3 m', col.gold, 'middle', 10), lbl(50, 196, '20 m s⁻¹ at 30°', undefined, 'start', 10),
    lbl(500, 50, 'Horizontal: constant v_x', col.blue, 'start', 10.5), lbl(500, 66, '(no horizontal force)', undefined, 'start', 10),
    lbl(500, 96, 'Vertical: a = −g', col.purple, 'start', 10.5), lbl(500, 112, '(v_y falls by 9.81 each s)', undefined, 'start', 10),
    lbl(500, 146, 'Dashed: with air resistance', col.rose, 'start', 10.5), lbl(500, 162, 'lower, shorter, steeper fall', undefined, 'start', 10)
  ].join(''))
})()

const liftPic = svg(660, 200, [
  `<rect x="60" y="30" width="120" height="150" fill="none" stroke="currentColor" stroke-opacity=".5"/>`, line(120, 0, 120, 30, { opacity: 0.5 }),
  circle(120, 80, 12, { color: col.gold }), line(120, 92, 120, 140, { color: col.gold }), line(120, 140, 106, 170, { color: col.gold }), line(120, 140, 134, 170, { color: col.gold }),
  arrow(150, 170, 150, 110, { color: col.blue }), lbl(156, 124, 'R', col.blue, 'start', 12),
  arrow(90, 100, 90, 175, { color: col.rose }), lbl(84, 160, 'W', col.rose, 'end', 12),
  arrow(210, 140, 210, 70, { color: col.green }), lbl(216, 100, 'a = 1.5 m s⁻²', col.green, 'start', 10.5),
  lbl(330, 46, 'Resultant force = ma', col.gold, 'start', 11.5),
  lbl(330, 72, 'R − mg = ma', undefined, 'start', 11), lbl(330, 92, 'R = 70(9.81 + 1.5) = 792 N', undefined, 'start', 11),
  lbl(330, 124, 'Accelerating down at 1.5: R = 582 N', undefined, 'start', 10.5),
  lbl(330, 144, 'Steady speed: R = mg = 687 N', undefined, 'start', 10.5),
  lbl(330, 172, 'R and W are NOT a third-law pair: both act on the person.', col.rose, 'start', 10)
].join(''))

export const physicsMech1Lessons: Lesson[] = [
  {
    id: 'l-phys-vectors', topicId: T1, subject: 'physics', title: 'Scalars and vectors: adding, resolving and equilibrium', minutes: 35, mode: 'revise',
    intro: 'Scalars have size only; vectors have size and direction. This lesson covers adding vectors by scale drawing and calculation, resolving a vector into perpendicular components, forces on slopes, and the conditions for equilibrium including the closed triangle of forces.',
    blocks: [
      spec('Nature of scalars and vectors; examples should include: velocity/speed, mass, force/weight, acceleration, displacement/distance (3.4.1.1)', 'Addition of vectors by calculation or scale drawing; calculations limited to two vectors at right angles; scale drawings may involve vectors at angles other than 90°', 'Resolution of vectors into two components at right angles to each other; examples should include components of forces along and perpendicular to an inclined plane', 'Problems may be solved either by the use of resolved forces or the use of a closed triangle; conditions for equilibrium for two or three coplanar forces acting at a point; appreciation of the meaning of equilibrium in the context of an object at rest or moving with constant velocity'),
      keyterms([['Scalar', 'A quantity with magnitude only, e.g. mass, speed, energy.'], ['Vector', 'A quantity with magnitude and direction, e.g. force, velocity, displacement.'], ['Resultant', 'The single vector with the same effect as two or more vectors combined.'], ['Resolving', 'Splitting a vector into two perpendicular components.'], ['Equilibrium', 'Resultant force (and moment) zero: at rest or constant velocity.']]),
      prior(['Pythagoras on 3 and 4', '5'], ['cos 30°', '0.866'], ['Is mass a vector?', 'No, a scalar']),
      h('Skill 1: scalars, vectors and adding'),
      table(['Scalar', 'Vector partner'], [['distance', 'displacement'], ['speed', 'velocity'], ['mass', 'weight (a force)'], ['energy, time, temperature', '(no direction)'], ['', 'acceleration, momentum, force']]),
      p('Add vectors tip to tail: the resultant runs from the start of the first to the end of the last. For two perpendicular vectors, use Pythagoras for the size and tan for the angle. For other angles, use a scale drawing (or resolve both into components and add).'),
      ex('Example 1.1', 'Forces of 3.0 N east and 4.0 N north act on an object. Find the resultant.',
        ['Size: √(3² + 4²) = 5.0 N', 'Angle: tan θ = 4/3, θ = 53.1° north of east'],
        '5.0 N at 53.1° north of east'),
      h('Skill 2: resolving'),
      diagram(resolvePic, 'Resolving a force (left) and a weight on a slope (right).'),
      f('Fₓ = F cos θ      F_y = F sin θ      (θ measured from the x-direction)'),
      p('**Why resolving works:** the two components, placed tip to tail, form a right-angled triangle whose hypotenuse is F, so together they have exactly the same effect as F. Perpendicular components are independent: a horizontal force cannot change vertical motion. That is why we resolve, solve each direction separately, then recombine.'),
      ex('Example 2.1', 'A box of weight 20 N rests on a slope at 30° to the horizontal. Find the components of its weight along and perpendicular to the slope.',
        ['Along the slope: W sin 30° = 20 × 0.5 = 10 N', 'Perpendicular: W cos 30° = 20 × 0.866 = 17.3 N'],
        '10 N down the slope; 17.3 N into the slope'),
      mistake('On a slope, the angle between the weight and the perpendicular to the slope equals the slope angle. So the component along the slope uses sin θ, not cos θ. Check with θ = 0: a flat surface has no component along it, and sin 0 = 0 ✓.'),
      ex('Example 2.2: adding at an angle by components', 'Find the resultant of 6.0 N east and 8.0 N at 60° north of east.',
        ['East: 6.0 + 8.0 cos 60° = 10.0 N', 'North: 8.0 sin 60° = 6.93 N', 'Size: √(10.0² + 6.93²) = 12.2 N; angle tan⁻¹(6.93/10.0) = 34.7°'],
        '12.2 N at 34.7° north of east'),
      tryIt(num('lpvec-1', T1, 1, 'Horizontal component (N, 3 s.f.) of a 50 N force at 30° above the horizontal?', 43.3, 0.1, '50 cos 30°.')),
      h('Skill 3: equilibrium'),
      p('An object is in equilibrium when the resultant force is zero: it is either at rest or moving at constant velocity. For three forces, drawing them tip to tail must give a closed triangle. Or resolve: the components in any two perpendicular directions must each sum to zero.'),
      ex('Example 3.1', 'A 40 N sign hangs from two cables, each at 30° to the horizontal. Find the tension in each cable.',
        ['By symmetry, both tensions T are equal', 'Vertical: 2T sin 30° = 40', 'T = 40 / (2 × 0.5)'],
        '40 N in each cable'),
      p('**Why the tension is so large:** only the vertical component of each cable holds up the sign. The flatter the cables, the smaller sin θ, so the tension must rise to compensate. Perfectly horizontal cables would need infinite tension, which is why a washing line always sags.'),
      exercise('Exercise A · Vectors', [
        q('A plane flies north at 200 m s⁻¹ with a crosswind of 50 m s⁻¹ east. Find its resultant velocity.', '206 m s⁻¹ at 14.0° east of north'),
        q('A 15 N force acts at 40° above the horizontal. Find its components.', '11.5 N horizontal, 9.64 N vertical'),
        q('A 5.0 kg block sits on a frictionless slope at 25°. Find the force needed parallel to the slope to hold it.', 'mg sin 25° = 49.05 × 0.423 = 20.7 N', undefined, 'P'),
        q('Three forces 5 N, 12 N and 13 N keep a point in equilibrium. Find the angle between the 5 N and 12 N forces.', '5, 12, 13 make a right-angled triangle, so the 5 N and 12 N forces are at 90° to each other', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the difference between a scalar and a vector quantity, giving an example of each. [2]', 2,
        ['Scalar has magnitude only; vector has magnitude and direction (B1)', 'Valid examples, e.g. speed and velocity (B1)']),
      exam('A child of weight 300 N sits on a swing. The swing is pulled back by a horizontal force F so the ropes make 20° with the vertical. Calculate F and the tension in the ropes. [3]', 3,
        ['Vertical: T cos 20° = 300, T = 319 N (C1 A1)', 'Horizontal: F = T sin 20° = 109 N (A1)'],
        'A closed triangle of forces gives the same answers: tan 20° = F/300.'),
      stretch('Non-perpendicular resolving', [p('You can resolve in any two perpendicular directions, not just horizontal and vertical. On a slope, resolving along and perpendicular to the slope makes the normal reaction appear in only one equation, which simplifies the algebra. Repeat Example 3.1 by resolving along one cable and check you get the same tension.')]),
      link('PMT\'s AQA Physics 3.4 notes on scalars and vectors are on the Notes tab.')
    ],
    summary: ['Scalars: size only; vectors: size and direction', 'Add tip to tail; perpendicular: Pythagoras and tan', 'Resolve: F cos θ and F sin θ', 'On a slope: W sin θ along, W cos θ perpendicular', 'Equilibrium: resultant zero, closed triangle of forces'],
    checks: [mcq('lc-pvec-1', T1, 1, 'Which is a vector?', ['displacement', 'speed', 'mass', 'energy'], 'Has direction.')],
    quiz: [
      num('lq-pvec-1', T1, 1, 'Resultant (N) of 3.0 N and 4.0 N at right angles?', 5, 0, 'Pythagoras.'),
      num('lq-pvec-2', T1, 2, 'Component of a 20 N weight along a 30° slope (N)?', 10, 0, '20 sin 30°.'),
      num('lq-pvec-3', T1, 2, 'Tension (N) in each of two cables at 30° to horizontal holding a 40 N sign?', 40, 0, '2T sin 30° = 40.'),
      mcq('lq-pvec-4', T1, 1, 'An object in equilibrium could be…', ['moving at constant velocity', 'accelerating slowly', 'moving in a circle', 'falling freely'], 'Resultant force zero.'),
      short('lq-pvec-5', T1, 2, 'Explain why a washing line can never be pulled perfectly horizontal.', ['Only the vertical component of tension supports the weight', 'As the angle tends to 0, sin θ → 0, so tension would need to be infinite'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-moments', topicId: T2, subject: 'physics', title: 'Moments, couples and centre of mass', minutes: 35, mode: 'revise',
    intro: 'A moment is the turning effect of a force. This lesson covers moment = force × perpendicular distance, the principle of moments, couples and torque, centre of mass and stability, and beams on two supports, a favourite Paper 1 calculation.',
    blocks: [
      spec('Moment of a force about a point; moment defined as force × perpendicular distance from the point to the line of action of the force (3.4.1.2)', 'Couple as a pair of equal and opposite coplanar forces; moment of couple defined as force × perpendicular distance between the lines of action of the forces', 'Principle of moments; centre of mass; knowledge that the position of the centre of mass of uniform regular solid is at its centre'),
      keyterms([['Moment', 'Force × perpendicular distance from the pivot to the line of action of the force (N m).'], ['Principle of moments', 'For equilibrium, the sum of clockwise moments about any point equals the sum of anticlockwise moments.'], ['Couple', 'Two equal, opposite, parallel forces whose lines of action do not coincide; causes rotation only.'], ['Centre of mass', 'The point through which the whole weight of an object appears to act.']]),
      prior(['Unit of moment', 'N m'], ['Weight of a 2.0 kg mass', '19.6 N'], ['Where is the centre of mass of a uniform rod?', 'At its midpoint']),
      h('Skill 1: moments and the principle of moments'),
      f('moment = F × d   (d perpendicular to the line of action)'),
      p('**Why perpendicular distance:** only the component of the force at right angles to the lever turns it. A force pointing straight through the pivot, however big, has zero moment. That is why door handles are far from the hinge and why you push perpendicular to a spanner.'),
      ex('Example 1.1: see-saw', 'A 400 N child sits 1.5 m from the pivot. Where must a 600 N adult sit to balance?',
        ['Anticlockwise = clockwise: 400 × 1.5 = 600 × d', 'd = 600/600'],
        '1.0 m from the pivot on the other side'),
      ex('Example 1.2: force at an angle', 'A 50 N force acts at the end of a 0.30 m spanner at 60° to the spanner. Find its moment.',
        ['Perpendicular component: 50 sin 60° = 43.3 N', 'Moment = 43.3 × 0.30'],
        '13 N m'),
      h('Skill 2: beams on two supports'),
      diagram(momentPic, 'Taking moments about one support removes that support\'s force from the equation.'),
      ex('Example 2.1', 'A uniform 4.0 m plank of weight 200 N rests on supports at each end, A and B. A 600 N person stands 1.0 m from A. Find the support forces.',
        ['Take moments about A (removes R_A): clockwise = 600(1.0) + 200(2.0) = 1000 N m', 'Anticlockwise = R_B × 4.0, so R_B = 250 N', 'Vertical equilibrium: R_A + R_B = 800, so R_A = 550 N'],
        'R_A = 550 N, R_B = 250 N'),
      tip('Always take moments about the point where an unknown force acts. That force has zero moment there, so it drops out and you have one unknown left.'),
      mistake('The weight of a uniform beam acts at its centre, not at the ends. Forgetting the beam\'s own weight is the most common lost mark.'),
      tryIt(num('lpmom-1', T2, 2, 'In Example 2.1, if the person moves to the middle, what is R_B (N)?', 400, 0, 'Symmetric: 800/2.')),
      h('Skill 3: couples'),
      f('torque of a couple = F × d   (d between the two lines of action)'),
      ex('Example 3.1', 'A steering wheel of diameter 0.40 m is turned by two hands each pushing with 15 N in opposite directions, tangentially. Find the torque.',
        ['Perpendicular distance between the forces = 0.40 m', 'Torque = 15 × 0.40'],
        '6.0 N m'),
      p('**Why a couple causes no translation:** the two forces are equal and opposite, so the resultant force is zero and the centre of mass does not accelerate. But their moments add in the same sense, so the object rotates.'),
      h('Skill 4: centre of mass and stability'),
      p('For a uniform regular solid, the centre of mass is at its geometric centre. An object is stable while the vertical line through its centre of mass falls inside its base. Tilt it beyond that, and its weight produces a moment that tips it over rather than back.'),
      p('**Why low, wide objects are stable:** a low centre of mass and a wide base mean you must tilt further before the line of action of the weight passes outside the base. Racing cars, buses with heavy engines low down, and wide-based lamps all use this.'),
      exercise('Exercise B · Moments', [
        q('A 0.25 m spanner is used to apply a moment of 40 N m. Find the minimum force needed.', '160 N (applied perpendicular)'),
        q('A uniform 2.0 m beam of weight 80 N is pivoted at its centre. A 30 N weight hangs 0.60 m from the pivot. Where must a 45 N weight hang to balance?', '0.40 m on the other side'),
        q('A uniform 6.0 m bridge of weight 12 kN rests on supports at each end. A 4.0 kN car is 2.0 m from one end. Find both support forces.', 'Moments about the far end: 8.7 kN at the support nearer the car, 7.3 kN at the other', undefined, 'P'),
        q('Explain why a double-decker bus is tested by tilting it to 28° without toppling, and why passengers are only allowed upstairs during the test as sandbags.', 'The weight must stay within the base at 28°; upper-deck mass raises the centre of mass, so the test uses the worst realistic loading', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the principle of moments. [2]', 2,
        ['For a body in equilibrium (B1)', 'The sum of clockwise moments about any point equals the sum of anticlockwise moments about that point (B1)']),
      exam('A uniform beam of length 3.0 m and weight 150 N is supported at one end and by a vertical cable 0.50 m from the other end. A 90 N load hangs from the free end. Calculate the tension in the cable. [3]', 3,
        ['Moments about the supported end: T × 2.5 = 150 × 1.5 + 90 × 3.0 (C1)', 'T × 2.5 = 495 (C1)', 'T = 198 N (A1)']),
      stretch('Centre of mass by moments', [p('A non-uniform rod rests in balance on a pivot 0.30 m from one end when a 2.0 N weight hangs at that end. With no weight it balances at 0.45 m. Taking moments about the pivot in the first case gives the rod\'s weight W: 2.0 × 0.30 = W × 0.15, so W = 4.0 N. This "balance and add a known weight" trick is how the centre of mass and weight of odd shapes are measured.')]),
      link('PMT\'s AQA Physics 3.4 notes on moments are on the Notes tab.')
    ],
    summary: ['Moment = F × perpendicular distance (N m)', 'Equilibrium: clockwise = anticlockwise about any point', 'Take moments about an unknown force to eliminate it', 'Couple: equal opposite forces; torque = F × separation', 'Stable while the weight\'s line of action stays inside the base'],
    checks: [mcq('lc-pmom-1', T2, 1, 'The unit of moment is…', ['N m', 'N', 'J m', 'kg m'], 'Force × distance.')],
    quiz: [
      num('lq-pmom-1', T2, 1, 'Distance (m) for a 600 N adult to balance a 400 N child at 1.5 m?', 1, 0, '400 × 1.5 / 600.'),
      num('lq-pmom-2', T2, 2, 'R_B (N) in the plank example (600 N at 1.0 m, 200 N plank, 4.0 m)?', 250, 0, 'Moments about A.'),
      num('lq-pmom-3', T2, 2, 'Torque (N m) of two 15 N forces 0.40 m apart?', 6, 0, '15 × 0.40.'),
      mcq('lq-pmom-4', T2, 2, 'A couple produces…', ['rotation but no translation', 'translation only', 'neither', 'both rotation and translation'], 'Zero resultant force.'),
      short('lq-pmom-5', T2, 2, 'Explain why a low centre of mass makes a vehicle more stable.', ['It must tilt further before the line of action of the weight passes outside the base', 'Until then, the weight gives a restoring moment'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-suvat', topicId: T3, subject: 'physics', title: 'Motion along a straight line: graphs, suvat and free fall (Required Practical 3)', minutes: 45, mode: 'revise',
    intro: 'Displacement, velocity and acceleration, and how to read them from motion graphs; the suvat equations for uniform acceleration; free fall and the measurement of g in Required Practical 3; and stopping distances.',
    blocks: [
      spec('Displacement, speed, velocity, acceleration; v = Δs/Δt, a = Δv/Δt; representation by graphical methods of uniform and non-uniform acceleration; significance of areas of velocity–time and acceleration–time graphs and gradients of displacement–time and velocity–time graphs for uniform and non-uniform acceleration (3.4.1.3)', 'Equations for uniform acceleration: v = u + at, s = (u + v)t/2, s = ut + ½at², v² = u² + 2as; acceleration due to gravity, g; detailed experimental methods of measuring g are not required', 'Required practical 3: determination of g by a free-fall method'),
      keyterms([['Displacement s', 'Distance in a given direction from a fixed point (vector).'], ['Velocity v', 'Rate of change of displacement (vector).'], ['Acceleration a', 'Rate of change of velocity (vector), m s⁻².'], ['Uniform acceleration', 'Constant acceleration; the only case where suvat applies.'], ['Free fall', 'Motion under gravity alone, with acceleration g = 9.81 m s⁻².']]),
      prior(['Gradient of a straight line', 'Δy/Δx'], ['Area of a trapezium', '½(a + b)h'], ['Solve 4.9t² = 20', 't = 2.02']),
      h('Skill 1: motion graphs'),
      diagram(vtPic, 'A car accelerates from 12 to 30 m s⁻¹ in 6 s, then travels at constant speed.'),
      table(['Graph', 'Gradient', 'Area under'], [['Displacement–time', 'Velocity', '(no meaning)'], ['Velocity–time', 'Acceleration', 'Displacement'], ['Acceleration–time', '(rate of change of a)', 'Change in velocity']]),
      p('**Why area under v–t is displacement:** in a tiny time Δt, displacement = v × Δt, which is a thin strip of area under the graph. Adding all the strips gives the total area. For a curved graph, count squares or split into trapezia; for non-uniform acceleration, draw a tangent to find the gradient at an instant.'),
      ex('Example 1.1', 'Using the graph: find the acceleration in the first 6 s and the total displacement in 9 s.',
        ['a = (30 − 12)/6 = 3.0 m s⁻²', 'Area 0 to 6 s (trapezium): ½(12 + 30) × 6 = 126 m', 'Area 6 to 9 s (rectangle): 30 × 3 = 90 m', 'Total = 216 m'],
        '3.0 m s⁻²; 216 m'),
      h('Skill 2: the suvat equations'),
      f('v = u + at      s = ½(u + v)t      s = ut + ½at²      v² = u² + 2as'),
      p('**Where they come from:** v = u + at is just the definition of constant acceleration. s = ½(u + v)t is the trapezium area under a straight v–t line. Substituting one into the other gives the last two. They only hold for constant acceleration.'),
      tip('Method: list s, u, v, a, t; mark the three you know and the one you want; pick the equation that contains exactly those four. Choose a positive direction and stick to it.'),
      ex('Example 2.1: thrown upwards', 'A ball is thrown vertically up at 15 m s⁻¹. Find the maximum height and the time to reach it.',
        ['Take up as positive: u = 15, v = 0 at the top, a = −9.81', 'v² = u² + 2as: 0 = 225 − 19.62s, s = 11.5 m', 'v = u + at: 0 = 15 − 9.81t, t = 1.53 s'],
        '11.5 m; 1.53 s'),
      mistake('At the top of its flight the ball\'s velocity is zero, but its acceleration is still 9.81 m s⁻² downwards. If acceleration were zero there, it would hover.'),
      ex('Example 2.2: stopping distance', 'A driver travelling at 25 m s⁻¹ has a reaction time of 0.70 s and then brakes at 6.5 m s⁻². Find the stopping distance.',
        ['Thinking distance (constant speed): 25 × 0.70 = 17.5 m', 'Braking distance: 0 = 625 − 2(6.5)s, s = 48.1 m', 'Total = 65.6 m'],
        '66 m'),
      p('**Why braking distance grows with v²:** from v² = u² + 2as, s = u²/2a. Doubling the speed quadruples the braking distance. Thinking distance only doubles. That is why speed limits near schools matter so much.'),
      tryIt(num('lpsuv-1', T3, 2, 'Time (s, 2 d.p.) for an object to fall 20 m from rest (g = 9.81)?', 2.02, 0.01, 's = ½gt².')),
      h('Skill 3: Required Practical 3, measuring g'),
      table(['Step', 'What to do', 'Why'], [
        ['1', 'Hold a steel ball by an electromagnet above a trapdoor (or use a light gate); switching off starts the timer', 'Removes human reaction time'],
        ['2', 'Measure height h from the bottom of the ball to the trapdoor with a metre ruler', 'h is the distance actually fallen'],
        ['3', 'Record the fall time t; repeat 3 times and average; vary h over a range (e.g. 0.2 to 1.2 m)', 'Reduces random error'],
        ['4', 'Plot h against t²: s = ½gt², so gradient = g/2', 'A straight line through the origin confirms uniform acceleration']
      ]),
      ex('Example 3.1', 'A ball falls 1.20 m in a mean time of 0.495 s. Estimate g.',
        ['g = 2h/t² = 2 × 1.20 / 0.495²'],
        '9.79 m s⁻²'),
      p('**Sources of error:** a delay in the electromagnet releasing (residual magnetism) adds a constant to every t, so the graph does not pass through the origin but the gradient is unaffected. Air resistance is negligible for a small, dense ball. Measuring h to the bottom of the ball avoids a systematic error of one diameter.'),
      watch('Search "required practical 3 determination of g AQA" for the method.'),
      exercise('Exercise C · Straight-line motion', [
        q('A train accelerates uniformly from rest to 20 m s⁻¹ in 40 s. Find a and the distance travelled.', '0.50 m s⁻², 400 m'),
        q('A stone is dropped from a bridge and hits the water 1.8 s later. How high is the bridge?', '15.9 m'),
        q('A car decelerates from 30 m s⁻¹ to 10 m s⁻¹ over 80 m. Find the deceleration and time taken.', '5.0 m s⁻², 4.0 s', undefined, 'P'),
        q('Sketch velocity–time for a ball dropped onto a hard floor that bounces back up twice. Explain the gradients and the sudden changes.', 'Straight lines all of gradient −g (up positive); at each bounce v jumps from negative to positive (smaller) in a very short time', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how the displacement of an object can be determined from its velocity–time graph. [1]', 1, ['The area under the graph (between the line and the time axis) (B1)']),
      exam('A ball is thrown vertically upwards at 12.0 m s⁻¹ from the edge of a cliff 30.0 m above the sea. Calculate the time taken to hit the sea. [3]', 3,
        ['Up positive: s = −30.0, u = 12.0, a = −9.81 (C1)', '−30.0 = 12.0t − 4.905t² ⇒ 4.905t² − 12.0t − 30.0 = 0 (C1)', 't = 3.98 s (A1)'],
        'Taking up as positive means the final displacement is −30 m. Reject the negative root of the quadratic.'),
      stretch('Non-uniform acceleration', [p('If a = kt (acceleration growing steadily), suvat fails. Instead v is the area under the a–t graph: v = ½kt², and s is the area under that v–t curve: s = ⅙kt³. This is integration in disguise, and it is how a phone\'s accelerometer works out how far you have moved.')]),
      link('PMT\'s AQA Physics 3.4 notes on motion and the RP3 guide are on the Notes tab.')
    ],
    summary: ['v–t: gradient = a, area = s; s–t: gradient = v; a–t: area = Δv', 'suvat only for constant acceleration', 'Choose a positive direction; at the top, v = 0 but a = −g', 'Braking distance ∝ v²', 'RP3: plot h against t², gradient = g/2'],
    checks: [mcq('lc-psuv-1', T3, 1, 'The gradient of a velocity–time graph gives…', ['acceleration', 'displacement', 'velocity', 'distance'], 'Δv/Δt.')],
    quiz: [
      num('lq-psuv-1', T3, 2, 'Maximum height (m, 3 s.f.) of a ball thrown up at 15 m s⁻¹?', 11.5, 0.1, 'v² = u² + 2as.'),
      num('lq-psuv-2', T3, 2, 'Displacement (m) in the first 6 s for 12 → 30 m s⁻¹ uniformly?', 126, 0, 'Trapezium area.'),
      mcq('lq-psuv-3', T3, 2, 'In RP3, plotting h against t² gives a gradient of…', ['g/2', 'g', '2g', '√g'], 's = ½gt².'),
      mcq('lq-psuv-4', T3, 2, 'Doubling speed makes the braking distance…', ['four times larger', 'twice as large', 'the same', 'half'], 's = u²/2a.'),
      short('lq-psuv-5', T3, 2, 'State the acceleration of a ball at the top of its flight and explain.', ['9.81 m s⁻² downwards', 'Gravity still acts; only the velocity is momentarily zero'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-projectiles', topicId: T4, subject: 'physics', title: 'Projectile motion and the effect of air resistance', minutes: 40, mode: 'revise',
    intro: 'A projectile\'s horizontal and vertical motions are independent: constant velocity sideways, constant acceleration g downwards. This lesson covers horizontal launches, launches at an angle, finding range, height and impact velocity, and the qualitative effect of air resistance including terminal speed.',
    blocks: [
      spec('Independent effect of motion in horizontal and vertical directions of a uniform gravitational field; problems will be solvable using the equations of uniform acceleration (3.4.1.4)', 'Qualitative treatment of friction; distinctions between static and dynamic friction will not be tested; qualitative treatment of lift and drag forces; terminal speed; knowledge that air resistance increases with speed; qualitative understanding of the effect of air resistance on the trajectory of a projectile and on the factors that affect the maximum speed of a vehicle'),
      keyterms([['Projectile', 'An object moving under gravity alone after being launched.'], ['Range', 'Horizontal distance travelled before landing.'], ['Drag', 'A resistive force from a fluid, increasing with speed.'], ['Terminal speed', 'The constant speed reached when drag equals the driving force (or weight).']]),
      prior(['sin 30°', '0.5'], ['suvat for time from v = u + at', 't = (v − u)/a'], ['Horizontal force on a projectile with no air resistance', 'Zero']),
      h('Skill 1: independence of horizontal and vertical motion'),
      diagram(projPic, 'Blue: constant horizontal velocity. Purple: vertical velocity falling steadily, zero at the top.'),
      p('**Why the motions are independent:** gravity acts only vertically, so it cannot change horizontal velocity. Horizontal velocity cannot affect vertical acceleration. A ball dropped and a ball fired horizontally from the same height hit the ground at the same moment. Time is the only quantity shared by both directions, so it links the two calculations.'),
      table(['', 'Horizontal', 'Vertical'], [['Acceleration', '0', '−g (up positive)'], ['Velocity', 'constant uₓ = u cos θ', 'starts at u sin θ, changes by −9.81 m s⁻¹ each second'], ['Equation', 's = uₓt', 'suvat']]),
      h('Skill 2: horizontal launch'),
      ex('Example 2.1', 'A ball is kicked horizontally at 15 m s⁻¹ off a cliff 20 m high. Find the time to land, the horizontal distance and the impact velocity.',
        ['Vertical (down positive): s = 20, u = 0, a = 9.81: 20 = 4.905t², t = 2.02 s', 'Horizontal: s = 15 × 2.02 = 30.3 m', 'At impact: vₓ = 15, v_y = 9.81 × 2.02 = 19.8 m s⁻¹', 'v = √(15² + 19.8²) = 24.8 m s⁻¹ at tan⁻¹(19.8/15) = 52.9° below horizontal'],
        '2.02 s; 30.3 m; 24.8 m s⁻¹ at 52.9° below horizontal'),
      tryIt(num('lpproj-1', T4, 2, 'A ball rolls off a 1.25 m table at 3.0 m s⁻¹. How far (m, 2 d.p.) from the table does it land?', 1.51, 0.02, 't = √(2 × 1.25/9.81) = 0.505 s.')),
      h('Skill 3: launch at an angle'),
      ex('Example 3.1', 'A ball is launched at 20 m s⁻¹ at 30° above horizontal ground. Find the time of flight, the range and the maximum height.',
        ['uₓ = 20 cos 30° = 17.3 m s⁻¹; u_y = 20 sin 30° = 10.0 m s⁻¹', 'Time of flight: vertical displacement 0: 0 = 10t − 4.905t², t = 2.04 s', 'Range = 17.3 × 2.04 = 35.3 m', 'Max height: v_y = 0: 0 = 100 − 19.62h, h = 5.10 m'],
        '2.04 s; 35.3 m; 5.10 m'),
      mistake('Do not use 20 m s⁻¹ in the vertical equations. Each direction only uses its own component: 10.0 vertically, 17.3 horizontally.'),
      tip('On level ground the path is symmetrical: time up = time down, and the speed at landing equals the launch speed. Range is greatest at 45° without air resistance.'),
      h('Skill 4: air resistance, drag and terminal speed'),
      p('Air resistance (drag) acts opposite to the velocity and increases with speed. On a projectile it reduces the horizontal velocity and opposes vertical motion, so the real path is lower, shorter, and no longer symmetrical: the descent is steeper than the climb.'),
      table(['Stage of a skydive', 'Forces', 'Motion'], [
        ['Just after jumping', 'Weight ≫ drag', 'Accelerates at nearly g'],
        ['Speeding up', 'Drag grows with speed, resultant force falls', 'Acceleration decreases'],
        ['Terminal speed', 'Drag = weight', 'Constant velocity (about 55 m s⁻¹ spread-eagled)'],
        ['Parachute opens', 'Drag ≫ weight', 'Decelerates to a new, lower terminal speed']
      ]),
      p('**Why vehicles have a top speed:** the driving force from the engine is roughly constant, but drag rises steeply with speed. At top speed, drag equals the maximum driving force, so the resultant force is zero. A more streamlined shape (lower drag) or a more powerful engine raises the top speed. Friction between tyres and road is what lets the car push forward at all, and lift on aircraft wings is a force at right angles to the airflow.'),
      exercise('Exercise D · Projectiles', [
        q('A stone is thrown horizontally at 8.0 m s⁻¹ from a 45 m cliff. How far out does it land?', 't = 3.03 s, 24.2 m'),
        q('A ball is kicked at 25 m s⁻¹ at 40° to the ground. Find its maximum height.', 'u_y = 16.1 m s⁻¹, h = 13.2 m'),
        q('For the ball in the previous question, find the range on level ground.', 't = 3.28 s, uₓ = 19.2 m s⁻¹, range 62.7 m', undefined, 'P'),
        q('Explain, in terms of forces, why a falling skydiver reaches terminal speed.', 'Weight constant; drag increases with speed; resultant decreases to zero when drag = weight; then constant velocity', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A golf ball is hit at 40 m s⁻¹ at 35° above the horizontal. Ignoring air resistance, calculate (a) the time to reach maximum height (b) the horizontal distance travelled in this time. [4]', 4,
        ['(a) u_y = 40 sin 35° = 22.9 m s⁻¹ (C1)', '(a) t = 22.9/9.81 = 2.34 s (A1)', '(b) uₓ = 40 cos 35° = 32.8 m s⁻¹ (C1)', '(b) 32.8 × 2.34 = 76.6 m (A1)']),
      exam('State and explain two differences in the path of the golf ball if air resistance is not negligible. [2]', 2,
        ['Lower maximum height: drag opposes upward motion (B1)', 'Shorter range / steeper descent / asymmetric path: drag reduces horizontal velocity throughout (B1)']),
      stretch('Range formula', [p('On level ground with no air resistance, time of flight T = 2u sin θ / g and range R = u cos θ × T = u² sin 2θ / g. sin 2θ is largest (1) when θ = 45°, giving R_max = u²/g. Check Example 3.1: 400 × sin 60° / 9.81 = 35.3 m ✓. Show that launch angles of 30° and 60° give the same range.')]),
      link('PMT\'s AQA Physics 3.4 notes on projectile motion are on the Notes tab.')
    ],
    summary: ['Horizontal: constant velocity; vertical: acceleration g', 'Time links the two directions', 'Resolve launch velocity: u cos θ, u sin θ', 'At the top, v_y = 0', 'Air resistance: lower, shorter, asymmetric path; terminal speed when drag = weight'],
    checks: [mcq('lc-pproj-1', T4, 1, 'Ignoring air resistance, the horizontal velocity of a projectile…', ['stays constant', 'increases', 'decreases', 'is zero at the top'], 'No horizontal force.')],
    quiz: [
      num('lq-pproj-1', T4, 2, 'Time (s, 2 d.p.) to fall from a 20 m cliff when kicked horizontally?', 2.02, 0.01, 'Same as dropping.'),
      num('lq-pproj-2', T4, 2, 'Range (m, 3 s.f.) for 20 m s⁻¹ at 30° on level ground?', 35.3, 0.2, 'uₓ × time of flight.'),
      num('lq-pproj-3', T4, 2, 'Maximum height (m, 3 s.f.) for 20 m s⁻¹ at 30°?', 5.1, 0.05, 'u_y² / 2g.'),
      mcq('lq-pproj-4', T4, 1, 'At terminal speed…', ['drag equals weight', 'drag is zero', 'acceleration equals g', 'weight is zero'], 'Resultant force zero.'),
      short('lq-pproj-5', T4, 2, 'Explain why a dropped ball and a ball fired horizontally from the same height land at the same time.', ['Vertical motion is independent of horizontal motion', 'Both start with zero vertical velocity and accelerate at g'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-newton', topicId: T5, subject: 'physics', title: 'Newton\'s laws of motion: free-body diagrams, F = ma and third-law pairs', minutes: 40, mode: 'revise',
    intro: 'Newton\'s three laws connect forces to motion. This lesson covers free-body diagrams, F = ma for single and connected bodies, lifts and apparent weight, and how to identify genuine Newton\'s third law pairs, a common source of lost marks.',
    blocks: [
      spec('Knowledge and application of the three laws of motion in appropriate situations; F = ma for situations where the mass is constant (3.4.1.5)'),
      keyterms([['First law', 'An object stays at rest or moves with constant velocity unless a resultant force acts on it.'], ['Second law', 'Resultant force = rate of change of momentum; for constant mass, F = ma.'], ['Third law', 'If A exerts a force on B, B exerts an equal and opposite force of the same type on A.'], ['Free-body diagram', 'A diagram of one object showing every force acting on it.'], ['Normal reaction R', 'The contact force perpendicular to a surface.']]),
      prior(['Weight of 70 kg (g = 9.81)', '687 N'], ['Unit of force in base units', 'kg m s⁻²'], ['What is equilibrium?', 'Zero resultant force']),
      h('Skill 1: the three laws'),
      table(['Law', 'Statement', 'Example'], [
        ['First', 'No resultant force → no change in velocity', 'A puck glides at constant velocity on ice; a car at steady 30 m s⁻¹ has driving force = drag'],
        ['Second', 'F = ma (resultant force, constant mass)', 'Doubling the resultant force doubles the acceleration'],
        ['Third', 'Equal and opposite forces on two different objects, same type', 'Earth pulls you down with 687 N; you pull Earth up with 687 N']
      ]),
      p('**Why third-law pairs never cancel:** the two forces act on different objects. Forces can only cancel if they act on the same object. Your weight and the floor\'s push on you act on the same object (you), so they can balance, but they are not a third-law pair: they are different types (gravitational and contact).'),
      h('Skill 2: F = ma'),
      ex('Example 2.1', 'A 5.0 kg box is pushed with 30 N against 12 N of friction. Find its acceleration.',
        ['Resultant force = 30 − 12 = 18 N', 'a = F/m = 18/5.0'],
        '3.6 m s⁻²'),
      mistake('F in F = ma is the resultant force. Using the applied force (30 N) without subtracting friction gives the wrong answer.'),
      ex('Example 2.2: connected bodies', 'A 1200 kg car tows a 400 kg trailer. The driving force is 2400 N and resistive forces are negligible. Find the acceleration and the tension in the tow bar.',
        ['Whole system: a = 2400/(1200 + 400) = 1.5 m s⁻²', 'Trailer alone: the only horizontal force is the tension T', 'T = 400 × 1.5'],
        '1.5 m s⁻²; 600 N'),
      tip('For connected bodies: find a from the whole system (internal forces like tension cancel), then isolate one body to find the internal force.'),
      tryIt(num('lpnew-1', T5, 2, 'A 2.0 kg trolley accelerates at 1.5 m s⁻². What resultant force (N) acts?', 3, 0, 'F = ma.')),
      h('Skill 3: lifts and apparent weight'),
      diagram(liftPic, 'A person in a lift. The scale reads the normal reaction R.'),
      ex('Example 3.1', 'A 70 kg person stands on scales in a lift. Find the reading when the lift (a) accelerates upwards at 1.5 m s⁻² (b) accelerates downwards at 1.5 m s⁻² (c) moves at constant speed.',
        ['Up positive: R − mg = ma', '(a) R = 70(9.81 + 1.5) = 792 N', '(b) R = 70(9.81 − 1.5) = 582 N', '(c) a = 0, R = mg = 687 N'],
        '792 N, 582 N, 687 N'),
      p('**Why you feel heavier when a lift starts going up:** to accelerate you upwards, the floor must push harder than your weight. You feel that push, not your weight, so you feel heavier. In free fall (cable snapped), R = 0 and you feel weightless, even though gravity still acts.'),
      h('Skill 4: free-body diagrams and third-law pairs'),
      table(['Force on the book (on a table)', 'Its third-law partner'], [['Weight: Earth pulls book down (gravitational)', 'Book pulls Earth up (gravitational)'], ['Normal reaction: table pushes book up (contact)', 'Book pushes table down (contact)']]),
      p('The book is in equilibrium because the weight and normal reaction on the book balance. These two are equal here only because the book is not accelerating; in an accelerating lift they differ, which proves they are not a third-law pair.'),
      exercise('Exercise E · Newton\'s laws', [
        q('A 1500 kg car accelerates from rest to 20 m s⁻¹ in 8.0 s. Find the resultant force.', '3750 N'),
        q('State the third-law partner of: the Sun pulling the Earth.', 'The Earth pulling the Sun, equal size, opposite direction, gravitational'),
        q('A 60 kg person in a lift reads 650 N on scales. Find the lift\'s acceleration and say whether it could be moving downwards.', 'a = (650 − 588.6)/60 = 1.02 m s⁻² upwards; yes, it could be moving down while slowing', undefined, 'P'),
        q('Two blocks of 2.0 kg and 3.0 kg on a smooth table are pushed by 10 N applied to the 2.0 kg block. Find the force between the blocks.', 'a = 2.0 m s⁻²; force on the 3.0 kg block = 6.0 N', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State Newton\'s third law of motion. [2]', 2,
        ['If body A exerts a force on body B, then B exerts a force on A (B1)', 'Equal in magnitude, opposite in direction, same type of force (B1)']),
      exam('A 800 kg lift is pulled up by a cable. It accelerates upwards at 0.80 m s⁻². Calculate the tension in the cable. [2]', 2,
        ['T − mg = ma (C1)', 'T = 800(9.81 + 0.80) = 8490 N (A1)']),
      stretch('Newton\'s second law as momentum', [p('Newton actually wrote F = Δ(mv)/Δt, the rate of change of momentum. F = ma is the special case where mass is constant. For a rocket burning fuel, or a conveyor belt gaining sand, the mass changes and you must use the momentum form. You will meet this in the momentum lesson.')]),
      link('PMT\'s AQA Physics 3.4 notes on Newton\'s laws are on the Notes tab.')
    ],
    summary: ['First: no resultant force, no change in velocity', 'Second: F = ma with resultant force', 'Third: equal, opposite, same type, on different objects', 'Connected bodies: whole system for a, then isolate one body', 'Lift: R − mg = ma; scales read R'],
    checks: [mcq('lc-pnew-1', T5, 2, 'Third-law pairs of forces act on…', ['different objects', 'the same object', 'only moving objects', 'only stationary objects'], 'So they never cancel.')],
    quiz: [
      num('lq-pnew-1', T5, 1, 'Acceleration (m s⁻²) of a 5.0 kg box: 30 N push, 12 N friction?', 3.6, 0.01, '18/5.'),
      num('lq-pnew-2', T5, 2, 'Tow-bar tension (N): 2400 N driving 1200 kg car + 400 kg trailer?', 600, 0, 'a = 1.5, T = 400a.'),
      num('lq-pnew-3', T5, 2, 'Scale reading (N, 3 s.f.) for 70 kg accelerating up at 1.5 m s⁻²?', 792, 1, '70 × 11.31.'),
      mcq('lq-pnew-4', T5, 2, 'The weight of a book and the normal reaction on it are…', ['not a third-law pair', 'a third-law pair', 'always unequal', 'the same type of force'], 'Both act on the book.'),
      short('lq-pnew-5', T5, 2, 'Explain why a person in a lift feels heavier when it starts moving up.', ['The floor must push up with more than their weight to give an upward resultant force', 'They feel the normal reaction, which is larger'], 'Two points.', 2)
    ]
  }
]
