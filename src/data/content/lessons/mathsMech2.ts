import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Mechanics Year 2 chapters 6 (projectiles), 7 (applications of forces: particle statics, ladders,
// connected particles on slopes) and 8 (further kinematics with vectors and calculus). Revision style in the
// l-mrev-parametric format. g = 9.8 m s⁻². All numbers checked in Python.

const M7 = 'maths-mech-7', M8 = 'maths-mech-8', M9 = 'maths-mech-9'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const dot = (x: number, y: number, c: string = col.gold, r = 4) => circle(x, y, r, { fill: c, color: c })

// Trajectory of u = 25, α = 40°: range 62.8 m, max height 13.2 m. Scale 5 px per metre.
const projPic = (() => {
  const ux = 25 * Math.cos(40 * Math.PI / 180), uy = 25 * Math.sin(40 * Math.PI / 180), T = 2 * uy / 9.8, k = 5, X0 = 50, Y0 = 190
  const out: string[] = [line(30, Y0, 400, Y0, { opacity: 0.6 })]
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) { const t = T * i / 60; pts.push(`${(X0 + k * ux * t).toFixed(1)},${(Y0 - k * (uy * t - 4.9 * t * t)).toFixed(1)}`) }
  out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2.2"/>`)
  out.push(arrow(X0, Y0, X0 + 60 * Math.cos(0.698), Y0 - 60 * Math.sin(0.698), { color: col.gold, width: 2 }), lbl(X0 + 50, Y0 - 50, 'u = 25', col.gold, 'start', 10.5))
  out.push(path(`M ${X0 + 26} ${Y0} A 26 26 0 0 0 ${X0 + 26 * Math.cos(0.698)} ${Y0 - 26 * Math.sin(0.698)}`, { color: col.green }), lbl(X0 + 30, Y0 - 6, '40°', col.green, 'start', 10))
  const xm = X0 + k * ux * T / 2, ym = Y0 - k * uy * uy / 19.6
  out.push(line(xm, ym, xm, Y0, { dash: '4 3', opacity: 0.6 }), lbl(xm - 6, Y0 - 8, 'max height 13.2 m', undefined, 'end', 10))
  out.push(arrow(xm, ym, xm + 40, ym, { color: col.purple, width: 2 }), lbl(xm + 44, ym + 4, 'only uₓ remains', col.purple, 'start', 10))
  out.push(line(X0, Y0 + 14, X0 + k * ux * T, Y0 + 14, { color: col.faint }), lbl((X0 + X0 + k * ux * T) / 2, Y0 + 28, 'range 62.8 m, time of flight 3.28 s', undefined, 'middle', 10))
  out.push(lbl(430, 50, 'Horizontal: no acceleration', col.purple, 'start', 10.5), lbl(430, 68, 'x = (u cos α) t', undefined, 'start', 10.5),
    lbl(430, 100, 'Vertical: a = −g', col.rose, 'start', 10.5), lbl(430, 118, 'y = (u sin α) t − ½gt²', undefined, 'start', 10.5),
    lbl(430, 150, 'Time links the two.', col.gold, 'start', 10.5))
  return svg(660, 230, out.join(''))
})()

const forcesPic = svg(660, 210, [
  line(80, 20, 520, 20, { width: 3 }),
  line(144, 20, 300, 110, { color: col.blue }), line(352, 20, 300, 110, { color: col.green }),
  dot(300, 110, 'currentColor', 6), arrow(300, 116, 300, 180, { color: col.rose, width: 2 }), lbl(308, 172, '5g = 49 N', col.rose, 'start', 10.5),
  lbl(214, 72, 'T₁', col.blue, 'end', 12), lbl(338, 72, 'T₂', col.green, 'start', 12),
  path('M 184 20 A 40 40 0 0 1 178.6 40', { color: col.blue }), lbl(190, 38, '30°', col.blue, 'start', 10),
  path('M 322 20 A 30 30 0 0 0 337 46', { color: col.green }), lbl(318, 40, '60°', col.green, 'end', 10),
  lbl(540, 80, 'Horizontal:', undefined, 'start', 10.5), lbl(540, 96, 'T₁ cos 30° = T₂ cos 60°', undefined, 'start', 10), lbl(540, 124, 'Vertical:', undefined, 'start', 10.5), lbl(540, 140, 'T₁ sin 30° + T₂ sin 60°', undefined, 'start', 10), lbl(540, 154, '= 49', undefined, 'start', 10)
].join(''))

// Ladder AB, length 4 m, foot A on rough ground, top B on smooth wall, 60° to the ground.
const ladderPic = (() => {
  const s = 45, Ax = 150, Ay = 200, Bx = Ax + 4 * s * Math.cos(Math.PI / 3), By = Ay - 4 * s * Math.sin(Math.PI / 3)
  const Gx = (Ax + Bx) / 2, Gy = (Ay + By) / 2
  return svg(660, 230, [
    line(40, Ay, 330, Ay, { width: 2 }), line(Bx + 4, 20, Bx + 4, Ay, { width: 3 }),
    line(Ax, Ay, Bx, By, { color: col.gold, width: 5 }), lbl(Ax - 6, Ay + 16, 'A', undefined, 'middle', 11), lbl(Bx - 12, By - 4, 'B', undefined, 'middle', 11),
    path(`M ${Ax + 28} ${Ay} A 28 28 0 0 0 ${Ax + 28 * Math.cos(Math.PI / 3)} ${Ay - 28 * Math.sin(Math.PI / 3)}`, { color: col.green }), lbl(Ax + 32, Ay - 8, '60°', col.green, 'start', 10),
    arrow(Ax, Ay, Ax, Ay - 70, { color: col.blue, width: 2 }), lbl(Ax - 6, Ay - 60, 'R', col.blue, 'end', 12),
    arrow(Ax, Ay, Ax + 60, Ay, { color: col.purple, width: 2 }), lbl(Ax + 64, Ay + 14, 'F (friction)', col.purple, 'start', 10.5),
    arrow(Bx, By, Bx - 60, By, { color: col.blue, width: 2 }), lbl(Bx - 64, By - 6, 'S', col.blue, 'end', 12),
    dot(Gx, Gy, col.rose), arrow(Gx, Gy, Gx, Gy + 60, { color: col.rose, width: 2 }), lbl(Gx + 8, Gy + 50, '15g', col.rose, 'start', 10.5),
    lbl(380, 50, 'Smooth wall: S is perpendicular to it', undefined, 'start', 10.5), lbl(380, 68, '(no friction at B).', undefined, 'start', 10.5),
    lbl(380, 100, 'R(↑): R = 15g', undefined, 'start', 10.5), lbl(380, 120, 'R(→): F = S', undefined, 'start', 10.5),
    lbl(380, 140, 'M(A): S × 4 sin 60° = 15g × 2 cos 60°', col.gold, 'start', 10.5),
    lbl(380, 172, 'Moments about A remove R and F,', undefined, 'start', 10.5), lbl(380, 190, 'leaving one unknown.', undefined, 'start', 10.5)
  ].join(''))
})()

const pulleyPic = (() => {
  const th = Math.PI / 6, A = [40, 200], len = 320
  const C = [A[0] + len * Math.cos(th), A[1] - len * Math.sin(th)]
  const bx = A[0] + 190 * Math.cos(th), by = A[1] - 190 * Math.sin(th)
  const c = Math.cos(th), s = Math.sin(th)
  const corner = (dx: number, dy: number) => [bx + dx * c + dy * s, by - dx * s + dy * c]
  const p1 = corner(-18, 0), p2 = corner(18, 0), p3 = corner(18, -26), p4 = corner(-18, -26)
  const mid = corner(0, -13)
  return svg(660, 240, [
    `<path d="M ${A[0]} ${A[1]} L ${C[0]} ${C[1]} L ${C[0]} ${A[1]} z" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    `<polygon points="${[p1, p2, p3, p4].map(q => q.join(',')).join(' ')}" ${panel} stroke="${col.blue}" stroke-width="1.6"/>`, lbl(mid[0] - 30, mid[1] - 22, '3 kg', col.blue, 'end', 11),
    circle(C[0] + 6, C[1] - 6, 10), line(mid[0] + 18 * c, mid[1] - 18 * s, C[0] + 4, C[1] - 15),
    line(C[0] + 16, C[1] - 6, C[0] + 16, C[1] + 70), `<rect x="${C[0] + 2}" y="${C[1] + 70}" width="28" height="30" rx="3" ${panel} stroke="${col.rose}" stroke-width="1.6"/>`, lbl(C[0] + 38, C[1] + 90, '5 kg', col.rose, 'start', 11),
    path(`M ${A[0] + 44} ${A[1]} A 44 44 0 0 0 ${A[0] + 44 * c} ${A[1] - 44 * s}`, { color: col.green }), lbl(A[0] + 50, A[1] - 8, '30°', col.green, 'start', 10),
    lbl(440, 40, 'Rough plane, μ = 0.2', undefined, 'start', 10.5),
    lbl(440, 70, '5 kg: 5g − T = 5a', col.rose, 'start', 10.5), lbl(440, 90, '3 kg: T − 3g sin 30° − F = 3a', col.blue, 'start', 10.5), lbl(440, 110, 'F = 0.2 × 3g cos 30°', undefined, 'start', 10.5),
    lbl(440, 140, 'a = 3.65 m s⁻²,  T = 30.7 N', col.gold, 'start', 10.5)
  ].join(''))
})()

// Path of r = (2t² − 3t)i + (t³ − 12t)j for 0 ≤ t ≤ 4, with the velocity at t = 2 (parallel to i).
const pathPic = (() => {
  const k = 5, X0 = 120, Y0 = 130
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) { const t = 4 * i / 80; pts.push(`${(X0 + k * (2 * t * t - 3 * t)).toFixed(1)},${(Y0 - k * (t ** 3 - 12 * t) / 2).toFixed(1)}`) }
  const P = (t: number) => [X0 + k * (2 * t * t - 3 * t), Y0 - k * (t ** 3 - 12 * t) / 2]
  const [x2, y2] = P(2), [x0, y0] = P(0), [x4, y4] = P(4)
  return svg(660, 230, [
    axes(X0, Y0, 230, 110, 'i', 'j', 90),
    `<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2.2"/>`,
    dot(x0, y0, col.faint), lbl(x0 + 8, y0 - 8, 't = 0', undefined, 'start', 10),
    dot(x2, y2, col.gold), arrow(x2, y2, x2 + 50, y2, { color: col.gold, width: 2 }), lbl(x2 + 4, y2 + 18, 't = 2: v = 5i', col.gold, 'start', 10),
    dot(x4, y4, col.faint), lbl(x4 + 8, y4 + 4, 't = 4', undefined, 'start', 10),
    lbl(400, 50, 'r = (2t² − 3t)i + (t³ − 12t)j', col.blue, 'start', 10.5), lbl(400, 76, 'v = dr/dt = (4t − 3)i + (3t² − 12)j', undefined, 'start', 10.5),
    lbl(400, 102, 'a = dv/dt = 4i + 6tj', undefined, 'start', 10.5), lbl(400, 134, 'Moving parallel to i when the', col.gold, 'start', 10.5), lbl(400, 152, 'j-component of v is 0: t = 2', col.gold, 'start', 10.5),
    lbl(400, 190, '(j-axis drawn at half scale)', undefined, 'start', 9.5)
  ].join(''))
})()

export const mathsMech2Lessons: Lesson[] = [
  {
    id: 'l-mrev-projectiles', topicId: M7, subject: 'maths', title: 'Projectiles: horizontal and vertical motion', minutes: 55, mode: 'revise',
    intro: 'Mechanics Year 2 chapter 6. A projectile moves with constant horizontal velocity and constant downward acceleration at the same time. This lesson covers horizontal projection, projection at an angle, time of flight, range and greatest height, projection from a height, and deriving the trajectory equation.',
    blocks: [
      spec('Model motion under gravity in a vertical plane using vectors; projectiles (Mech 7.5)', 'Derive formulae for time of flight, range and greatest height, and the equation of the path of a projectile'),
      keyterms([['Projectile', 'A particle moving freely under gravity alone (no air resistance, no spin).'], ['Components', 'u cos α horizontally, u sin α vertically, for speed u at angle α above the horizontal.'], ['Time of flight', 'Time from projection until the particle lands.'], ['Range', 'Horizontal distance travelled when it lands back at its starting level.']]),
      prior(['s = ut + ½at², with u = 0, a = 9.8, t = 2', '19.6 m'], ['25 cos 40° and 25 sin 40°', '19.15 and 16.07'], ['sin 2α in terms of sin α, cos α', '2 sin α cos α']),
      h('Skill 1: the model'),
      diagram(projPic, 'A ball projected at 25 m s⁻¹ at 40°. Horizontal and vertical motion are independent; time links them.'),
      p('**Why split into components:** gravity acts only vertically, so it cannot change the horizontal velocity. Horizontally the particle moves at constant speed u cos α. Vertically it behaves exactly like a ball thrown straight up at u sin α, with a = −g, so suvat applies. The only quantity shared by the two directions is **time**, so the method is always: use one direction to find t, then use t in the other.'),
      h('Skill 2: horizontal projection'),
      ex('Example 2.1', 'A ball is thrown horizontally at 15 m s⁻¹ from the top of a 20 m cliff. Find the time to reach the sea, the distance from the foot of the cliff, and its speed and direction on impact.', ['Vertical (down positive): u = 0, a = 9.8, s = 20: 20 = 4.9t² → t = 2.02 s', 'Horizontal: x = 15 × 2.02 = 30.3 m', 'Vertical velocity on impact: v = 9.8 × 2.02 = 19.8 m s⁻¹; horizontal still 15', 'Speed = √(15² + 19.8²) = 24.8 m s⁻¹; angle below horizontal = tan⁻¹(19.8/15) = 52.9°'], 't = 2.02 s, 30.3 m, 24.8 m s⁻¹ at 52.9° below the horizontal'),
      tryIt(num('lmproj-1', M7, 1, 'A stone is thrown horizontally from 4.9 m above the ground. How long (s) until it lands?', 1, 0.01, '4.9 = 4.9t², so t = 1 s.')),
      h('Skill 3: projection at an angle'),
      ex('Example 3.1', 'A ball is kicked from ground level at 25 m s⁻¹ at 40° above the horizontal. Find the time of flight, the range and the greatest height.', ['uₓ = 25 cos 40° = 19.15; u_y = 25 sin 40° = 16.07', 'Lands when y = 0: 16.07t − 4.9t² = 0 → t = 16.07/4.9 = 3.28 s', 'Range = 19.15 × 3.28 = 62.8 m', 'Greatest height when v_y = 0: 0 = 16.07² − 2(9.8)s → s = 13.2 m'], 'T = 3.28 s, R = 62.8 m, H = 13.2 m'),
      ex('Example 3.2: from a height', 'A ball is thrown at 20 m s⁻¹ at 30° above the horizontal from a point 2 m above the ground. Find the horizontal distance when it lands.', ['u_y = 10, uₓ = 17.32; lands at y = −2 (up positive)', '−2 = 10t − 4.9t² → 4.9t² − 10t − 2 = 0', 't = (10 + √(100 + 39.2)) / 9.8 = 2.22 s (reject the negative root)', 'x = 17.32 × 2.224'], '38.5 m'),
      mistake('Choose a positive direction and stick to it. With up positive, a = −9.8 and a landing point below the start has negative displacement. Mixing signs is the most common projectile error.'),
      h('Skill 4: the general formulae'),
      f('T = 2u sin α / g        R = u² sin 2α / g        H = u² sin² α / (2g)'),
      p('**Derivations.** Time of flight: 0 = (u sin α)t − ½gt² gives t = 2u sin α / g. Range: R = (u cos α)T = 2u² sin α cos α / g = u² sin 2α / g. **Why 45° gives the greatest range:** sin 2α has its maximum value 1 when 2α = 90°. Complementary angles (e.g. 30° and 60°) give the same range, since sin 60° = sin 120°.'),
      f('y = x tan α − gx² / (2u² cos² α)', 'Equation of the trajectory'),
      p('**Deriving it:** from x = (u cos α)t, t = x / (u cos α). Substitute into y = (u sin α)t − ½gt²: the first term becomes x tan α and the second gx²/(2u² cos² α). It is a quadratic in x, so the path is a **parabola**. Using sec² α = 1 + tan² α gives the useful form y = x tan α − gx²(1 + tan² α)/(2u²), a quadratic in tan α for finding the angle needed to hit a target.'),
      ex('Example 4.1', 'A ball is projected at 20 m s⁻¹ at 45°. Does it clear an 8 m wall 30 m away?', ['y = 30 tan 45° − 9.8 × 30² / (2 × 20² × cos² 45°)', '= 30 − 8820/400 = 30 − 22.05 = 7.95 m'], 'No: at the wall it is 7.95 m high, 5 cm too low'),
      watch('If a question says "show that" the range is u² sin 2α / g, the examiner wants the derivation from suvat, not just quoting the formula. Only quote general formulae when the question allows it.'),
      exercise('Exercise A · Projectiles', [
        q('A ball is thrown horizontally at 12 m s⁻¹ from 30 m up. Find the horizontal distance travelled.', 't = √(60/9.8) = 2.47 s; x = 29.7 m'),
        q('Find the range of a projectile with u = 30 m s⁻¹ at 25° on level ground.', 'R = 900 sin 50° / 9.8 = 70.3 m'),
        q('Find the greatest height reached by a ball projected at 18 m s⁻¹ at 60°.', 'H = (18 sin 60°)² / 19.6 = 12.4 m'),
        q('A golf ball is hit at 35 m s⁻¹. Find the two angles that give a range of 100 m.', 'sin 2α = 100 × 9.8 / 1225 = 0.8 → α = 26.6° or 63.4°', undefined, 'P'),
        q('Show that the trajectory is y = x tan α − gx²/(2u² cos² α).', 'x = ut cos α → t = x/(u cos α); substitute into y = ut sin α − ½gt²', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A particle is projected from a point O on horizontal ground with speed 25 m s⁻¹ at 40° above the horizontal.\n(a) Find the greatest height above the ground. [3]\n(b) Find the time of flight. [3]\n(c) Find the horizontal range. [2]', 8, ['(a) 0 = (25 sin 40°)² − 2gH (M1 A1); H = 13.2 m (A1)', '(b) 0 = 25 sin 40° t − 4.9t² (M1 A1); t = 3.28 s (A1)', '(c) 25 cos 40° × 3.28 (M1); 62.8 m (A1)']),
      exam('A ball is thrown horizontally with speed 15 m s⁻¹ from a cliff 20 m above the sea. Find the speed of the ball as it hits the sea. [4]', 4, ['Vertical: v² = 0 + 2(9.8)(20) (M1)', 'v_y = 19.8 (A1)', 'Speed = √(15² + v_y²) (M1)', '24.8 m s⁻¹ (A1)']),
      stretch('Hitting a target: two angles', [p('To hit a point (x, y), substitute into y = x tan α − gx²(1 + tan² α)/(2u²) and solve the quadratic in tan α. Two real roots give two trajectories (a flat and a lofted one); a repeated root means the target is on the edge of what can be reached; no real roots means it is out of range. The boundary of all reachable points is itself a parabola, the "envelope".')]),
      link('PMT\'s Edexcel Mechanics cheat sheet on projectile motion is on the Notes tab.')
    ],
    summary: ['Horizontal: constant velocity u cos α', 'Vertical: suvat with a = −g, initial u sin α', 'Time links the two directions', 'T = 2u sin α/g, R = u² sin 2α/g, H = u² sin²α/(2g); max range at 45°', 'Trajectory y = x tan α − gx²/(2u² cos² α): a parabola'],
    checks: [mcq('lc-mproj-1', M7, 2, 'At the greatest height of a projectile, its velocity is…', ['horizontal, u cos α', 'zero', 'vertical', 'u'], 'Vertical component is zero.')],
    quiz: [
      num('lq-mproj-1', M7, 2, 'Time of flight (s) for u = 25 m s⁻¹ at 40° on level ground?', 3.28, 0.01, '2 × 25 sin 40° / 9.8.', 's'),
      num('lq-mproj-2', M7, 2, 'Range (m) for u = 20 m s⁻¹ at 45° on level ground?', 40.8, 0.1, '400 × 1 / 9.8.', 'm'),
      mcq('lq-mproj-3', M7, 1, 'The horizontal acceleration of a projectile is…', ['0', 'g', '−g', 'g cos α'], 'No horizontal force.'),
      mcq('lq-mproj-4', M7, 2, 'Which pair of angles gives the same range (same speed)?', ['20° and 70°', '20° and 40°', '30° and 45°', '10° and 100°'], 'Complementary angles.'),
      short('lq-mproj-5', M7, 3, 'A ball is thrown horizontally at 15 m s⁻¹ from 20 m high. Find the angle its velocity makes with the horizontal on impact.', ['v_y = √(2 × 9.8 × 20) = 19.8 (M1)', 'tan⁻¹(19.8/15) = 52.9° below horizontal (A1)'], 'Components.', 2)
    ]
  },
  {
    id: 'l-mrev-statics', topicId: M8, subject: 'maths', title: 'Applications of forces: statics, ladders and connected particles', minutes: 55, mode: 'revise',
    intro: 'Mechanics Year 2 chapter 7. This lesson puts resolving, friction and moments together: particles in equilibrium under several forces, ladders and rods leaning against walls (the classic exam question), and connected particles on rough inclined planes.',
    blocks: [
      spec('Static equilibrium of particles and rigid bodies under coplanar forces (Mech 8.4, 9.1)', 'Problems involving rigid bodies in equilibrium, including ladders and rods resting against walls; limiting equilibrium', 'Connected particles; motion on rough inclined planes'),
      keyterms([['Equilibrium', 'Resultant force zero and (for a rigid body) resultant moment zero.'], ['Smooth contact', 'No friction: the reaction is perpendicular to the surface.'], ['Rough contact', 'Friction acts along the surface, F ≤ μR.'], ['Limiting equilibrium', 'On the point of moving: F = μR.']]),
      prior(['Moment of force F at perpendicular distance d', 'Fd'], ['μ for a block about to slip on a 20° slope', 'tan 20° = 0.364'], ['15g with g = 9.8', '147 N']),
      h('Skill 1: particles in equilibrium'),
      diagram(forcesPic, 'A 5 kg mass held by two strings. Resolve horizontally and vertically.'),
      ex('Example 1.1', 'Find the tensions in the strings shown.', ['Horizontally: T₁ cos 30° = T₂ cos 60° → T₂ = √3 T₁', 'Vertically: T₁ sin 30° + T₂ sin 60° = 49', 'T₁(0.5 + √3 × √3/2) = 49 → 2T₁ = 49'], 'T₁ = 24.5 N, T₂ = 42.4 N'),
      p('**Why resolve horizontally and vertically here:** the weight is vertical, so one of the equations has the weight alone; choosing directions perpendicular to an unknown force removes it from an equation. On a slope the best directions are usually parallel and perpendicular to the plane.'),
      h('Skill 2: ladders and rods'),
      diagram(ladderPic, 'A uniform 4 m ladder of mass 15 kg rests at 60° on rough ground against a smooth wall.'),
      p('**The standard method.** (1) Draw every force: weight at the centre (uniform), normal reactions perpendicular to each surface, friction along any rough surface, opposing the way the ladder would slip (the foot slides out, so friction at the foot points towards the wall). (2) Resolve vertically and horizontally. (3) Take moments about the foot of the ladder, which removes two unknowns at once.'),
      ex('Example 2.1', 'The ladder is about to slip. Find μ.', ['R(↑): R = 15g', 'M(A): S × 4 sin 60° = 15g × 2 cos 60° → S = 15g × 1 / (4 × 0.866) = 0.2887 × 15g', 'R(→): F = S, and limiting: F = μR', 'μ = S/R = 0.2887'], 'μ = 0.289 (= 1/(2√3))'),
      ex('Example 2.2', 'With μ = 0.45, can a 70 kg man climb 3 m up the ladder safely?', ['R = 85g', 'M(A): S × 4 sin 60° = 15g × 2 cos 60° + 70g × 3 cos 60° → S = 34.64g', 'Friction needed F = S = 34.64g; maximum μR = 0.45 × 85g = 38.25g', '34.64g < 38.25g'], 'Yes: friction needed is less than the maximum. (It would slip if μ < 0.408.)'),
      p('**Why moments use the perpendicular distance:** the weight acts vertically, so its moment arm about A is the horizontal distance 2 cos 60°. S acts horizontally, so its moment arm is the vertical height 4 sin 60°. Drawing the right-angled triangles avoids mixing up sin and cos.'),
      tryIt(mcq('lmsta-1', M8, 2, 'At a smooth wall, the reaction on a ladder is…', ['perpendicular to the wall', 'parallel to the wall', 'along the ladder', 'vertical'], 'No friction, so only a normal force.')),
      mistake('Friction acts at the rough contact only. On a smooth wall there is no friction, however tempting it is to draw one. If both surfaces are rough, there are four unknown forces and the question will give you extra information (often limiting at both).'),
      h('Skill 3: connected particles on a rough slope'),
      diagram(pulleyPic, 'A 3 kg block on a rough 30° slope, connected over a smooth pulley to a hanging 5 kg mass.'),
      ex('Example 3.1', 'Find the acceleration of the system and the tension in the string.', ['5 kg moves down; 3 kg moves up the slope, so friction on it acts down the slope', 'F = 0.2 × 3g cos 30° = 5.09 N', 'Add the equations: 5g − 3g sin 30° − 5.09 = 8a → 49 − 14.7 − 5.09 = 8a', 'a = 3.65 m s⁻²; then T = 5g − 5a'], 'a = 3.65 m s⁻², T = 30.7 N'),
      p('**Why adding the equations works:** the tension appears as +T in one and −T in the other (light inextensible string over a smooth pulley), so adding eliminates it. Always check the direction first: if the hanging weight could not overcome the slope component plus maximum friction, the system would stay at rest.'),
      watch('A full force diagram for each particle separately is worth method marks even if the arithmetic goes wrong later.'),
      exercise('Exercise B · Applications of forces', [
        q('A 4 kg particle hangs from two strings at 45° to the horizontal each. Find the tension.', '2T sin 45° = 4g → T = 27.7 N'),
        q('A uniform 5 m ladder, mass 20 kg, rests against a smooth wall at 70° to rough ground and is about to slip. Find μ.', 'S × 5 sin 70° = 20g × 2.5 cos 70° → S/R = cos 70°/(2 sin 70°) = 0.182'),
        q('Why is it safer to place a ladder at a steeper angle?', 'S (and so the friction needed) is proportional to cot θ, which decreases as θ increases'),
        q('In Example 3.1, find the force exerted on the pulley by the string.', 'Two tensions of 30.7 N at 60° apart: 2 × 30.7 × cos 30° = 53.2 N', undefined, 'P'),
        q('A rod rests with one end on rough ground and the other on a smooth peg. Explain why the peg reaction is perpendicular to the rod.', 'Smooth contact gives no friction, so the only force is normal to the rod surface', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A uniform ladder AB, of length 4 m and mass 15 kg, rests with A on rough horizontal ground and B against a smooth vertical wall. The ladder makes an angle of 60° with the ground and is in limiting equilibrium. Find the coefficient of friction. [6]', 6, ['R = 15g (B1)', 'Moments about A: S × 4 sin 60° = 15g × 2 cos 60° (M1 A1)', 'F = S (B1)', 'F = μR (M1)', 'μ = 0.289 or 1/(2√3) (A1)']),
      exam('A block of mass 3 kg on a rough plane inclined at 30° (μ = 0.2) is connected by a light inextensible string over a smooth pulley to a 5 kg particle hanging freely. Find the acceleration and the tension. [7]', 7, ['R = 3g cos 30° and F = 0.2R (M1 A1)', '5g − T = 5a (M1 A1)', 'T − 3g sin 30° − F = 3a (M1 A1)', 'a = 3.65 m s⁻², T = 30.7 N (A1)']),
      stretch('Three-force equilibrium', [p('If a rigid body is in equilibrium under exactly three non-parallel forces, their lines of action must meet at a single point (otherwise one force would have a moment about the intersection of the other two). For a ladder with a rough foot, the total contact force at the foot (R and F combined) must pass through the point where the weight line meets the wall reaction line. This gives a fast geometric check.')]),
      link('PMT\'s Edexcel Mechanics cheat sheet on applications of forces is on the Notes tab.')
    ],
    summary: ['Equilibrium: resolve in two perpendicular directions', 'Smooth surfaces: reaction perpendicular, no friction', 'Ladders: resolve both ways + moments about the foot', 'Limiting: F = μR; check F needed ≤ μR', 'Connected particles: one equation each; add to remove T'],
    checks: [mcq('lc-msta-1', M8, 2, 'Taking moments about the foot of a ladder removes…', ['R and F', 'S and the weight', 'only R', 'nothing'], 'Both act at the foot.')],
    quiz: [
      num('lq-msta-1', M8, 3, 'Uniform ladder at 60° to rough ground against a smooth wall, about to slip. μ (3 d.p.)?', 0.289, 0.001, 'μ = cot 60° / 2.'),
      num('lq-msta-2', M8, 2, 'A 5 kg mass hangs from strings at 30° and 60° to the horizontal. Tension (N) in the 30° string?', 24.5, 0.1, 'Example 1.1.', 'N'),
      mcq('lq-msta-3', M8, 2, 'Friction at the foot of a ladder sliding outwards acts…', ['towards the wall', 'away from the wall', 'vertically up', 'along the ladder'], 'Opposes slipping.'),
      num('lq-msta-4', M8, 3, 'In the 3 kg / 5 kg rough slope system, find a (m s⁻², 2 d.p.).', 3.65, 0.01, '(49 − 14.7 − 5.09)/8.', 'm s⁻²'),
      short('lq-msta-5', M8, 3, 'Explain why a ladder is more likely to slip when a person climbs higher.', ['Moment of the person\'s weight about the foot increases (B1)', 'So S, and the friction needed (F = S), increases until it exceeds μR (B1)'], 'Moments.', 2)
    ]
  },
  {
    id: 'l-mrev-vectorkin', topicId: M9, subject: 'maths', title: 'Further kinematics: vectors and calculus in two dimensions', minutes: 50, mode: 'revise',
    intro: 'Mechanics Year 2 chapter 8. Everything from 1D kinematics works for vectors, one component at a time. This lesson covers constant acceleration with vectors, differentiating and integrating position and velocity vectors, and the classic questions: when is a particle moving parallel to a vector, or due north, and when do two particles meet.',
    blocks: [
      spec('Extend kinematics to motion in two dimensions using vectors; constant acceleration formulae in vector form (Mech 7.3, 9.2)', 'Use calculus in kinematics for motion in two dimensions, including differentiation and integration of vectors with respect to time'),
      keyterms([['Position vector r', 'Displacement from the origin O.'], ['Velocity v = dr/dt', 'Differentiate each component.'], ['Acceleration a = dv/dt', 'Differentiate again.'], ['Speed', 'Magnitude of velocity, |v|.']]),
      prior(['|3i − 4j|', '5'], ['d/dt (t³ − 12t)', '3t² − 12'], ['∫ 6t dt', '3t² + c']),
      h('Skill 1: constant acceleration with vectors'),
      f('v = u + at        r = r₀ + ut + ½at²'),
      p('**Why these still work:** each component obeys its own 1D suvat equation, and writing them as vectors simply does both at once. Here r₀ is the starting position (s = r − r₀).'),
      ex('Example 1.1', 'A particle starts at (2i + 3j) m with velocity (4i − j) m s⁻¹ and constant acceleration (−i + 2j) m s⁻². Find its position and speed at t = 3.', ['r = (2i + 3j) + 3(4i − j) + ½(9)(−i + 2j)', '= (2 + 12 − 4.5)i + (3 − 3 + 9)j = 9.5i + 9j', 'v = (4i − j) + 3(−i + 2j) = i + 5j', 'Speed = √(1 + 25) = √26'], 'r = (9.5i + 9j) m, speed = 5.10 m s⁻¹'),
      h('Skill 2: differentiating vectors'),
      diagram(pathPic, 'The path of r = (2t² − 3t)i + (t³ − 12t)j, with the velocity at t = 2.'),
      ex('Example 2.1', 'r = (2t² − 3t)i + (t³ − 12t)j. Find (a) the speed at t = 1, (b) when the particle is moving parallel to i, (c) the magnitude of the acceleration at that time.', ['v = (4t − 3)i + (3t² − 12)j', '(a) t = 1: v = i − 9j, speed √82 = 9.06 m s⁻¹', '(b) parallel to i: j-component zero, 3t² − 12 = 0, t = 2 (t ≥ 0); v = 5i', '(c) a = 4i + 6tj = 4i + 12j at t = 2; |a| = √160 = 12.6'], '9.06 m s⁻¹; t = 2 s; 12.6 m s⁻²'),
      p('**Direction conditions.** Moving parallel to i (due east): j-component of v is 0 (and the i-component positive for "east"). Moving due north: i-component 0 and j-component positive. Moving parallel to (pi + qj): the components of v are in the ratio p : q. At rest: both components zero at the same t.'),
      tryIt(mcq('lmvk-1', M9, 2, 'A particle with v = (t − 2)i + (t² − 4)j is instantaneously at rest when t = …', ['2', '−2', '4', 'never'], 'Both components zero at t = 2.')),
      h('Skill 3: integrating vectors'),
      ex('Example 3.1', 'a = 6t i − 4j. At t = 0 the particle is at O with velocity (2i + j). Find r at t = 2.', ['v = ∫a dt = 3t² i − 4t j + c; at t = 0, c = 2i + j', 'v = (3t² + 2)i + (1 − 4t)j', 'r = ∫v dt = (t³ + 2t)i + (t − 2t²)j + d; at t = 0 r = 0 so d = 0', 't = 2: r = 12i − 6j'], 'r = (12i − 6j) m'),
      mistake('The constant of integration is a **vector**. Find both components from the initial condition, not just one.'),
      h('Skill 4: two particles'),
      p('**Do they meet?** Write both position vectors with the same t. They meet only if the i-components and the j-components are equal at the **same** time. Solve one component equation for t, then check it in the other. **Distance between them:** find r_B − r_A, then its magnitude as a function of t; minimise it by differentiating its square.'),
      ex('Example 4.1', 'Particles A and B have r_A = (3t)i + (2 + t)j and r_B = (6 + t)i + (5 − 2t)j. Do they meet?', ['i: 3t = 6 + t → t = 3', 'j at t = 3: A gives 5, B gives 5 − 6 = −1', 'Not equal'], 'They do not meet (their paths cross, but not at the same time)'),
      watch('Speed is a scalar: give a number with units, not a vector. "Velocity" needs a vector or a magnitude and direction.'),
      exercise('Exercise C · Further kinematics', [
        q('A particle has u = (3i + 4j) and a = (i − 2j). Find v at t = 4.', '7i − 4j'),
        q('r = (t³ − 3t)i + (4t²)j. Find the acceleration at t = 2.', 'a = 6t i + 8j = 12i + 8j'),
        q('v = (2t − 6)i + (t − 3)j. When is the particle at rest?', 't = 3'),
        q('r = (t² − 4t)i + (t³ − 3t)j. Find when the particle moves parallel to (i + j).', 'v = (2t − 4)i + (3t² − 3)j; equal components: 3t² − 2t + 1 = 0 has no real roots, so never', undefined, 'P'),
        q('Explain why "moving due north" needs a condition on both components of v.', 'i-component must be zero AND j-component positive (zero j would be at rest; negative is south)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A particle P moves so that r = (2t² − 3t)i + (t³ − 12t)j m.\n(a) Find the velocity at time t. [2]\n(b) Find the time when P is moving parallel to i. [2]\n(c) Find the magnitude of the acceleration at this time. [3]', 7, ['(a) v = (4t − 3)i + (3t² − 12)j (M1 A1)', '(b) 3t² − 12 = 0 (M1); t = 2 (A1)', '(c) a = 4i + 6tj (M1); 4i + 12j (A1); √160 = 12.6 m s⁻² (A1)']),
      exam('A particle starts at O with velocity (2i + j) m s⁻¹ and has acceleration (6t i − 4j) m s⁻². Find its position vector at t = 2. [5]', 5, ['Integrate a (M1)', 'v = (3t² + 2)i + (1 − 4t)j with constant used (A1)', 'Integrate v (M1)', 'r = (t³ + 2t)i + (t − 2t²)j (A1)', '12i − 6j (A1)']),
      stretch('Closest approach', [p('If r_B − r_A = (6 − 2t)i + (3 − 3t)j, the squared distance is D² = (6 − 2t)² + (3 − 3t)². Differentiating, dD²/dt = −4(6 − 2t) − 6(3 − 3t) = 26t − 42 = 0 at t = 21/13. Minimising D² instead of D avoids differentiating a square root and gives the same t.')]),
      link('PMT\'s Edexcel Mechanics cheat sheet on further kinematics is on the Notes tab.')
    ],
    summary: ['Vector suvat: v = u + at, r = r₀ + ut + ½at²', 'v = dr/dt, a = dv/dt component by component', 'Integrate with a vector constant from initial conditions', 'Parallel to i: j-component of v = 0; at rest: both zero', 'Meet: equal components at the same t'],
    checks: [mcq('lc-mvk-1', M9, 2, 'If r = (t²)i + (3t)j, the velocity at t = 2 is…', ['4i + 3j', '2i + 3j', '4i + 6j', '4i'], 'Differentiate each component.')],
    quiz: [
      num('lq-mvk-1', M9, 2, 'r = (2t² − 3t)i + (t³ − 12t)j. Speed at t = 1 (m s⁻¹, 2 d.p.)?', 9.06, 0.01, 'v = i − 9j, √82.', 'm s⁻¹'),
      num('lq-mvk-2', M9, 2, 'u = 4i − j, a = −i + 2j. Speed at t = 3 (2 d.p.)?', 5.1, 0.01, 'v = i + 5j, √26.', 'm s⁻¹'),
      mcq('lq-mvk-3', M9, 2, 'A particle moves parallel to j when…', ['the i-component of v is zero', 'the j-component of v is zero', 'a = 0', 'r = 0'], 'Only a j-component.'),
      mcq('lq-mvk-4', M9, 2, 'When integrating a to get v, the constant is…', ['a vector found from the initial velocity', 'always zero', 'a scalar', 'the acceleration'], 'Vector constant.'),
      short('lq-mvk-5', M9, 3, 'Explain how to show two particles never meet.', ['Set components equal and solve one for t (M1)', 'Show the other component is not equal at that t (A1)'], 'Same time.', 2)
    ]
  }
]
