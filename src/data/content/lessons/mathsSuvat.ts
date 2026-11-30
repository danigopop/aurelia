import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Constant acceleration (Edexcel 9MA0 Mechanics 7.1–7.3) at full depth, in the l-mrev-parametric format.
// Every answer checked numerically in Python.

const T = 'maths-mech-2'

// Ball thrown up at 14.7 m/s: velocity arrows on the way up and down, and its v–t graph crossing zero at the top.
const sPx = (m: number) => 220 - m * 15.4
const upDown = svg(640, 260, [
  line(40, 222, 220, 222, { opacity: 0.5 }), text(130, 242, 'point of projection (back here at 3 s, 14.7↓)', { size: 10.5, opacity: 0.8 }),
  ...[0, 0.5, 1].map(t => { const v = 14.7 - 9.8 * t, y = sPx(14.7 * t - 4.9 * t * t); return circle(95, y, 5, { fill: col.blue, color: col.blue }) + arrow(80, y, 80, y - v * 3.4, { color: col.green, width: 2 }) + text(70, y - v * 1.7 + 4, `${v.toFixed(1)}↑`, { size: 10, anchor: 'end', color: col.green }) }),
  ...[2, 2.5].map(t => { const v = 9.8 * t - 14.7, y = sPx(14.7 * t - 4.9 * t * t); return circle(165, y, 5, { fill: col.rose, color: col.rose }) + arrow(180, y, 180, y + v * 3.4, { color: col.rose, width: 2 }) + text(190, y + v * 1.7 + 4, `${v.toFixed(1)}↓`, { size: 10, anchor: 'start', color: col.rose }) }),
  circle(130, sPx(11.025), 6, { fill: col.gold, color: col.gold }), text(142, sPx(11.025) + 4, 'top: v = 0, a = −9.8', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(130, 18, 'Speeds (m s⁻¹) every 0.5 s', { size: 11, weight: 700 }),
  axes(330, 130, 280, 110, 't (s)', 'v (m s⁻¹)', 110),
  line(330, 30, 330, 230, { opacity: 0 }),
  plot(330, 230, 240, 200, t => 14.7 - 9.8 * t, 0, 3, -14.7, 14.7, { color: col.blue }),
  circle(450, 130, 5, { fill: col.gold, color: col.gold }), text(456, 120, 'v = 0 at t = 1.5 s (the top)', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(324, 34, '14.7', { size: 10.5, anchor: 'end' }), text(324, 234, '−14.7', { size: 10.5, anchor: 'end' }),
  text(342, 124, 'going up (v > 0)', { size: 10.5, anchor: 'start', color: col.green }), text(470, 200, 'coming down (v < 0)', { size: 10.5, anchor: 'end', color: col.rose }),
  text(470, 250, 'gradient = −9.8 the whole time', { size: 10.5, opacity: 0.85 })
].join(''))

const vtGraph = svg(560, 230, [
  axes(50, 190, 480, 170, 't (s)', 'v (m s⁻¹)'),
  path('M50 140 L410 50 L410 190 L50 190 Z', { fill: col.blue, opacity: 0.18, color: 'none' }),
  line(50, 140, 410, 50, { color: col.blue, width: 2.4 }),
  line(50, 140, 410, 140, { dash: '4 3', opacity: 0.6 }), line(410, 50, 410, 190, { dash: '4 3', opacity: 0.6 }),
  text(44, 144, 'u', { size: 12, anchor: 'end', weight: 700 }), text(44, 54, 'v', { size: 12, anchor: 'end', weight: 700 }), text(410, 206, 't', { size: 12, weight: 700 }),
  arrow(425, 140, 425, 52, { color: col.gold }), text(432, 100, 'v − u = at', { size: 11, anchor: 'start', color: col.gold }),
  text(230, 120, 'gradient = a', { size: 11, weight: 700, color: col.blue }), text(230, 172, 'area = s = ½(u + v)t', { size: 11, weight: 700 })
].join(''))

// v–t graph that crosses the axis: displacement vs distance.
const tx = (t: number) => 60 + 42 * t, vy = (v: number) => 120 - 14 * v
const crossV = svg(560, 240, [
  path(`M${tx(0)} ${vy(0)} L${tx(0)} ${vy(6)} L${tx(6)} ${vy(0)} Z`, { fill: col.green, opacity: 0.22, color: 'none' }),
  path(`M${tx(6)} ${vy(0)} L${tx(10)} ${vy(-4)} L${tx(10)} ${vy(0)} Z`, { fill: col.rose, opacity: 0.22, color: 'none' }),
  axes(60, 120, 470, 105, 't (s)', 'v (m s⁻¹)', 100),
  line(tx(0), vy(6), tx(10), vy(-4), { color: col.blue, width: 2.4 }),
  text(54, vy(6) + 4, '6', { size: 11, anchor: 'end' }), text(54, vy(-4) + 4, '−4', { size: 11, anchor: 'end' }),
  text(tx(6), 136, '6', { size: 11 }), text(tx(10), 108, '10', { size: 11 }),
  text(tx(1.7), vy(1.4), 'area 18', { size: 11, weight: 700, color: col.green }),
  text(tx(8.9), vy(-1.3), 'area 8', { size: 11, weight: 700, color: col.rose }),
  text(tx(6.6), vy(4.6), 'moving forwards (v > 0)', { size: 10.5, anchor: 'start', color: col.green }),
  text(tx(1), vy(-3), 'moving backwards (v < 0)', { size: 10.5, anchor: 'start', color: col.rose }),
  text(300, 228, 'displacement = 18 − 8 = 10 m  ·  distance = 18 + 8 = 26 m', { size: 11.5, weight: 700 })
].join(''))

// Multi-stage journey with an unknown time T (Example 6.4).
const mx = (t: number) => 60 + 7 * t, my = (v: number) => 190 - 18 * v
const multiStage = svg(560, 240, [
  path(`M${mx(0)} ${my(0)} L${mx(20)} ${my(8)} L${mx(20)} ${my(0)} Z`, { fill: col.purple, opacity: 0.2, color: 'none' }),
  path(`M${mx(20)} ${my(0)} L${mx(20)} ${my(8)} L${mx(60)} ${my(8)} L${mx(60)} ${my(0)} Z`, { fill: col.blue, opacity: 0.16, color: 'none' }),
  axes(60, 190, 470, 175, 't (s)', 'v (m s⁻¹)'),
  path(`M${mx(0)} ${my(0)} L${mx(20)} ${my(8)} L${mx(60)} ${my(8)}`, { color: col.blue, width: 2.4 }),
  line(mx(60), my(8), mx(60), my(0), { dash: '4 3', opacity: 0.6 }), line(mx(20), my(8), mx(20), my(0), { dash: '4 3', opacity: 0.6 }),
  text(54, my(8) + 4, '8', { size: 11, anchor: 'end' }), text(mx(20), 206, 'T', { size: 12, weight: 700, color: col.gold }), text(mx(60), 206, '60', { size: 11 }),
  text(mx(13), my(2), '½ × T × 8', { size: 11, weight: 700, color: col.purple }),
  text(mx(40), my(4), '8 × (60 − T)', { size: 11, weight: 700, color: col.blue }),
  text(mx(40), my(9.4), 'constant speed: a = 0', { size: 10.5 }),
  text(mx(4), my(5.6), 'gradient = a', { size: 10.5, anchor: 'start', color: col.purple }),
  text(300, 230, 'total area = 4T + 480 − 8T = 400, so T = 20', { size: 11.5, weight: 700, color: col.gold })
].join(''))

// Two cars: A from rest (s = t²) catches B at constant 12 m/s (s = 12t).
const gx = (t: number) => 60 + 30 * t, gy = (s: number) => 210 - 0.95 * s
const meeting = svg(560, 240, [
  axes(60, 210, 470, 195, 't (s)', 's (m)'),
  plot(60, 210, 420, 190, t => t * t, 0, 14, 0, 200, { color: col.purple }),
  plot(60, 210, 420, 190, t => 12 * t, 0, 14, 0, 200, { color: col.blue }),
  line(gx(6), gy(36), gx(6), gy(72), { color: col.gold, width: 2.2 }), line(gx(6) + 2, gy(36) + 3, 272, 186, { color: col.gold, width: 1, opacity: 0.7 }), text(276, 196, 'biggest gap 36 m at t = 6 (equal speeds)', { size: 10.5, anchor: 'start', color: col.gold }),
  circle(gx(12), gy(144), 5, { fill: col.gold, color: col.gold }), text(gx(12) - 8, gy(144) - 12, 'A catches B: t = 12, s = 144', { size: 11, anchor: 'end', weight: 700 }),
  text(gx(13) - 6, gy(190), 'A: s = t²', { size: 11, anchor: 'end', weight: 700, color: col.purple }),
  text(gx(13.6), gy(163) + 18, 'B: s = 12t', { size: 11, weight: 700, color: col.blue }),
  line(gx(12), gy(144), gx(12), 210, { dash: '3 3', opacity: 0.5 }), text(gx(12), 224, '12', { size: 11 })
].join(''))

export const mathsSuvatLessons: Lesson[] = [
  {
    id: 'l-maths-suvat', topicId: T, subject: 'maths', title: 'Constant acceleration (suvat): every skill, exam standard', minutes: 150, mode: 'revise',
    intro: 'Everything Edexcel can ask about motion in a straight line with constant acceleration, one skill at a time: the language of kinematics, displacement–time and velocity–time graphs, deriving and choosing the suvat equations, reading the values a question hides in words, vertical motion under gravity, multi-stage journeys, and two objects meeting. Each skill explains why the method works, then builds from basic examples to exam level.',
    blocks: [
      spec(
        'Understand and use fundamental quantities and units in the S.I. system: length, time, mass; and derived quantities and units: velocity, acceleration, force (Mechanics 6.1–6.2)',
        'Understand and use the language of kinematics: position, displacement, distance travelled, velocity, speed, acceleration (Mechanics 7.1)',
        'Understand, use and interpret graphs in kinematics for motion in a straight line: displacement against time and interpretation of gradient; velocity against time and interpretation of gradient and area under the graph (Mechanics 7.2)',
        'Understand, use and derive the formulae for constant acceleration for motion in a straight line (Mechanics 7.3)',
        'Model motion under gravity in a vertical plane using g = 9.8 m s⁻², and know the modelling assumptions involved'
      ),
      keyterms([
        ['Displacement (s)', 'Distance from a fixed point O in a stated direction. A vector: it can be negative.'],
        ['Distance travelled', 'The total length of path covered. A scalar: never negative, and never decreases.'],
        ['Velocity (u, v)', 'Rate of change of displacement. A vector: its sign shows the direction of motion.'],
        ['Speed', 'The magnitude (size) of the velocity. Never negative.'],
        ['Acceleration (a)', 'Rate of change of velocity. Negative acceleration with positive velocity means slowing down.'],
        ['Deceleration / retardation', 'An acceleration that opposes the motion. "Decelerates at 3 m s⁻²" means a = −3 if the direction of motion is positive.'],
        ['Particle', 'A modelling assumption: the object\'s size is ignored, so it moves as a single point and does not rotate.'],
        ['Uniform acceleration', 'Constant acceleration. The suvat equations only work when this is true.']
      ]),
      prior(
        ['Find the area of a trapezium with parallel sides 4 and 10 and height 6.', '½(4 + 10)(6) = 42'],
        ['What does the gradient of a velocity–time graph represent?', 'The acceleration.'],
        ['Solve 4.9t² − 8t − 20 = 0 to 3 s.f.', 't = 3.00 or t = −1.36'],
        ['Convert 72 km h⁻¹ into m s⁻¹.', '72 × 1000 ÷ 3600 = 20 m s⁻¹'],
        ['Make t the subject of v = u + at.', 't = (v − u)/a']
      ),

      h('Skill 1: the language of kinematics'),
      p('Mechanics questions are precise about words, and so is the mark scheme. The key distinction is between **vectors** (which have a direction, shown by a sign in one dimension) and **scalars** (size only).'),
      table(['Vector (has a sign)', 'Scalar (size only)', 'The difference'], [
        ['Displacement s', 'Distance', 'Walk 5 m forwards and 5 m back: displacement 0, distance 10 m'],
        ['Velocity v', 'Speed', 'v = −3 m s⁻¹ means speed 3 m s⁻¹ in the negative direction'],
        ['Acceleration a', '(magnitude of a)', 'a = −2 opposes motion in the positive direction']
      ]),
      f('average speed = total distance ÷ total time     average velocity = displacement ÷ total time', 'Averages'),
      notation('Choose a positive direction at the start and write it down (e.g. "taking up as positive" or "→ +"). Every s, u, v and a then gets a sign. Displacement is always measured from the starting point unless the question says otherwise.'),
      ex('Example 1.1: distance vs displacement', 'A particle moves 30 m east in 10 s, then 10 m west in 5 s. Find (a) the distance travelled, (b) the final displacement, (c) the average speed, (d) the average velocity.',
        ['(a) 30 + 10 = 40 m', '(b) East positive: 30 − 10 = 20 m east', '(c) 40 ÷ 15 = 2.67 m s⁻¹', '(d) 20 ÷ 15 = 1.33 m s⁻¹ east'],
        '40 m; 20 m east; 2.67 m s⁻¹; 1.33 m s⁻¹ east'),
      ex('Example 1.2: back to the start', 'A runner completes one 400 m lap of a track in 80 s, finishing where they started. Find the average speed and average velocity.',
        ['Average speed = 400 ÷ 80 = 5 m s⁻¹', 'Displacement = 0 (back at the start), so average velocity = 0'],
        '5 m s⁻¹; 0 m s⁻¹'),
      tip('Units: to convert km h⁻¹ to m s⁻¹, multiply by 1000 (km → m) and divide by 3600 (h → s), i.e. divide by 3.6. So 90 km h⁻¹ = 25 m s⁻¹. Always convert before using suvat.'),

      h('Skill 2: displacement–time and velocity–time graphs'),
      p('**Displacement–time graphs:** the gradient is the velocity. A straight line means constant velocity; a horizontal line means the particle is at rest; a line sloping down means it is moving back towards O (negative velocity). A curve means the velocity is changing.'),
      p('**Velocity–time graphs:** the gradient is the acceleration, and the area between the graph and the t-axis is the displacement. Why the area? Over a tiny time δt the velocity is almost constant, so the displacement is v × δt: a thin strip of area. Adding all the strips gives the whole area.'),
      p('When the graph goes **below** the t-axis the particle is moving backwards, and that area counts as **negative** displacement. To get the **distance**, add the sizes of the areas instead.'),
      diagram(crossV, 'A particle starts at 6 m s⁻¹ and decelerates at 1 m s⁻² for 10 s. It stops at t = 6 (where the graph crosses the axis), then moves backwards. Areas above and below the axis are subtracted for displacement and added for distance.'),
      ex('Example 2.1: a graph that crosses the axis', 'For the particle in the diagram, find (a) when it is instantaneously at rest, (b) its displacement after 10 s, (c) the distance it travels in 10 s.',
        ['(a) v = 6 − t = 0 when t = 6 s', '(b) Area above: ½ × 6 × 6 = 18. Area below: ½ × 4 × 4 = 8. Displacement = 18 − 8 = 10 m',
          '(c) Distance = 18 + 8 = 26 m', 'Check with suvat: s = ut + ½at² = 60 − 50 = 10 ✓ (suvat gives displacement, not distance)'],
        '6 s; 10 m; 26 m'),
      ex('Example 2.2: a displacement–time graph', 'A girl walks 120 m from home in 60 s, stops for 30 s, then walks home in 40 s. Find her velocity in each stage and her average speed.',
        ['Stage 1: gradient 120/60 = 2 m s⁻¹', 'Stage 2: horizontal, 0 m s⁻¹', 'Stage 3: gradient −120/40 = −3 m s⁻¹ (speed 3 m s⁻¹ towards home)', 'Average speed = 240 ÷ 130 = 1.85 m s⁻¹'],
        '2, 0, −3 m s⁻¹; 1.85 m s⁻¹'),
      mistake('suvat gives the **displacement**, not the distance. If the particle turns round, find when v = 0 and work out each part of the motion separately.'),
      tryIt(num('lsv-1', T, 2, 'A particle has v = 8 m s⁻¹ and decelerates uniformly at 2 m s⁻² for 6 s. Find the total distance travelled (m).', 20, 0.01, 'It stops at t = 4 after ½ × 4 × 8 = 16 m, then moves back ½ × 2 × 4 = 4 m. Distance 16 + 4 = 20 m (displacement 12 m).', 'm')),
      exercise('Exercise A · Skills 1 and 2', [
        q('Convert (a) 54 km h⁻¹ (b) 108 km h⁻¹ into m s⁻¹.', ['(a) 15 m s⁻¹', '(b) 30 m s⁻¹']),
        q('A car accelerates uniformly from rest to 12 m s⁻¹ in 4 s, then travels at 12 m s⁻¹ for 6 s. Sketch the v–t graph and find the acceleration and total distance.', ['a = 3 m s⁻²', '24 + 72 = 96 m']),
        q('A cyclist rides 3 km north in 10 minutes, then 1 km south in 5 minutes. Find the average speed and average velocity in m s⁻¹.', ['Average speed 4000 ÷ 900 = 4.44 m s⁻¹', 'Average velocity 2000 ÷ 900 = 2.22 m s⁻¹ north']),
        q('A ball is thrown up and caught at the same height. Explain why the areas above and below the t-axis on its v–t graph are equal.', 'Its final displacement is zero, so the positive area (going up) must equal the negative area (coming down).', undefined, 'P'),
        q('Explain, using small time intervals, why the area under a velocity–time graph gives the displacement.', 'In a short time δt, v is almost constant, so δs ≈ v δt, which is the area of a thin strip. Summing the strips (and letting δt → 0) gives the total area.', undefined, 'E')
      ]),

      h('Skill 3: deriving and choosing the suvat equations'),
      diagram(vtGraph, 'Velocity–time graph for constant acceleration from u to v in time t.'),
      p('Everything comes from this one graph. With constant acceleration the graph is a straight line from u to v over time t.'),
      table(['Step', 'Reasoning', 'Result'], [
        ['1', 'Gradient = acceleration: (v − u)/t = a', 'v = u + at'],
        ['2', 'Area = displacement, and the area is a trapezium with parallel sides u and v, width t', 's = ½(u + v)t'],
        ['3', 'Substitute v = u + at into step 2: s = ½(u + u + at)t', 's = ut + ½at²'],
        ['4', 'Substitute u = v − at into step 2: s = ½(v − at + v)t', 's = vt − ½at²'],
        ['5', 'Eliminate t: t = (v − u)/a in step 2 gives s = ½(u + v)(v − u)/a, so 2as = v² − u²', 'v² = u² + 2as']
      ]),
      f('v = u + at     s = ½(u + v)t     s = ut + ½at²     s = vt − ½at²     v² = u² + 2as', 'The suvat equations'),
      p('Each equation leaves out exactly one of the five variables. So the method is always the same: write s, u, v, a, t in a list, fill in the three you know, mark the one you want, and choose the equation that leaves out the fifth.'),
      table(['Leaves out', 'Use'], [['s', 'v = u + at'], ['a', 's = ½(u + v)t'], ['v', 's = ut + ½at²'], ['u', 's = vt − ½at²'], ['t', 'v² = u² + 2as']]),
      ex('Example 3.1', 'A car moving at 4 m s⁻¹ accelerates at 2.5 m s⁻² for 6 s. Find its final speed and the distance travelled.',
        ['u = 4, a = 2.5, t = 6. Want v (leave out s) and s (leave out v).', 'v = u + at = 4 + 2.5 × 6 = 19 m s⁻¹', 's = ut + ½at² = 4 × 6 + ½ × 2.5 × 36 = 24 + 45 = 69 m'],
        '19 m s⁻¹; 69 m'),
      ex('Example 3.2', 'A car travelling at 30 m s⁻¹ brakes uniformly and stops in 75 m. Find the deceleration and the time taken.',
        ['u = 30, v = 0 ("stops"), s = 75. Want a: leave out t, so v² = u² + 2as.', '0 = 900 + 150a, so a = −6 m s⁻²: deceleration 6 m s⁻²', 'Time: s = ½(u + v)t gives 75 = 15t, t = 5 s (using only given values, so an early slip cannot carry through)'],
        '6 m s⁻²; 5 s'),
      ex('Example 3.3: using s = vt − ½at²', 'A particle decelerates uniformly at 2 m s⁻², coming to rest after 5 s. How far does it travel in those 5 s?',
        ['v = 0, a = −2, t = 5. u is unknown and not wanted, so leave out u: s = vt − ½at²', 's = 0 − ½(−2)(25) = 25 m', 'Check: u = v − at = 10, and s = ½(10 + 0)(5) = 25 ✓'],
        '25 m'),
      tip('Where you can, use the values given in the question rather than ones you have calculated. If an earlier answer is wrong, the method marks for later parts are still available, but answers built on it will be wrong too.'),
      tryIt(mcq('lc-suvat-3', T, 1, 'Which equation does not involve t?', ['v² = u² + 2as', 'v = u + at', 's = ut + ½at²', 's = ½(u + v)t'], 'v² = u² + 2as is the only one without time.')),
      exercise('Exercise B · Choosing the equation', [
        q('A car accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 s. Find the distance travelled.', '45 m'),
        q('A particle moves 15 m while its speed increases from 2 m s⁻¹ to 8 m s⁻¹. Find a and t.', ['a = 2 m s⁻²', 't = 3 s']),
        q('A train slows uniformly from 30 m s⁻¹ to 10 m s⁻¹ over 400 m. Find the deceleration and the time taken.', ['1 m s⁻²', '20 s']),
        q('A cyclist accelerates uniformly from rest and covers 36 m in 6 s. Find the acceleration and final speed.', ['a = 2 m s⁻²', 'v = 12 m s⁻¹']),
        q('A particle starts from rest with acceleration 3 m s⁻². How far does it travel in the 4th second of its motion?', '10.5 m (s(4) − s(3) = 24 − 13.5)', undefined, 'P'),
        q('A particle with constant acceleration passes A at 3 m s⁻¹ and B 8 s later at 11 m s⁻¹. Find AB, and the speed as it passes the midpoint of AB.', ['AB = ½(3 + 11)(8) = 56 m', 'a = 1; v² = 9 + 2(1)(28) = 65, v = 8.06 m s⁻¹ (not 7: the particle passes the midpoint after the halfway time)'], undefined, 'E')
      ]),

      h('Skill 4: reading the question: values it gives you without numbers'),
      p('Most suvat questions hide one or two of the five values in words. Before choosing an equation, read the question for these phrases and write the value down next to s, u, v, a and t.'),
      table(['The question says…', 'So you write…', 'Why'], [
        ['"starts from rest", "released from rest", "dropped"', 'u = 0', 'Not moving at the start, so the initial velocity is zero.'],
        ['"comes to rest", "stops", "brought to rest"', 'v = 0', 'Not moving at the end of that stage.'],
        ['"greatest height", "highest point", "at the top"', 'v = 0', 'See Skill 5: velocity changes from up to down, so it passes through zero.'],
        ['"returns to the point of projection", "back to where it started"', 's = 0', 'Displacement is measured from the start, so being back there means zero displacement, even though it has travelled a distance.'],
        ['"hits the ground" from h metres above it (up positive)', 's = −h', 'The ground is below the start.'],
        ['"constant speed", "steady velocity"', 'a = 0', 'Velocity is not changing.'],
        ['"moves freely under gravity", "projected vertically"', 'a = −9.8 (up positive)', 'The only force is weight; air resistance is ignored.'],
        ['"decelerates at 3 m s⁻²", "retardation 3 m s⁻²"', 'a = −3', 'Acceleration against the direction of motion.'],
        ['"released from a balloon rising at 4 m s⁻¹"', 'u = +4, not 0', 'The object shares the velocity of whatever was carrying it.'],
        ['"in the third second"', 'from t = 2 to t = 3', 'The third second starts at the end of the second second.']
      ]),
      exercise('Exercise C · Hidden values', [
        q('For each, write down the value given in words: (a) a lift starts from rest; (b) a stone reaches its highest point; (c) a ball thrown up is caught at the height it was thrown from; (d) a train travels at a steady 25 m s⁻¹.', ['(a) u = 0', '(b) v = 0', '(c) s = 0', '(d) a = 0']),
        q('A stone is dropped from rest from a 45 m tower. Find the time to reach the ground and its speed on impact.', ['3.03 s', '29.7 m s⁻¹']),
        q('A sandbag is released from a balloon rising at 4 m s⁻¹, 30 m above the ground. Find the time for it to reach the ground.', '2.92 s (u = +4, s = −30: 4.9t² − 4t − 30 = 0)', undefined, 'P')
      ]),

      h('Skill 5: vertical motion under gravity'),
      p('An object moving freely under gravity has constant acceleration g = 9.8 m s⁻² **downwards**, whether it is going up, coming down, or momentarily at rest at the top. Taking up as positive, a = −9.8 throughout. The modelling assumptions are that the object is a particle and air resistance is ignored (and g is constant).'),
      diagram(upDown, 'A ball thrown up at 14.7 m s⁻¹. Velocity falls by 9.8 m s⁻¹ every second: positive on the way up, zero at the top, then negative on the way down.'),
      h('Why v = 0 at the top'),
      p('Take up as positive. On the way up the ball is moving upwards, so **v > 0**. On the way down it is moving downwards, so **v < 0**. Gravity changes the velocity smoothly by −9.8 m s⁻¹ every second, with no jumps. A quantity that goes smoothly from positive to negative has to pass through **zero**, and the instant it does is the instant the ball stops going up and starts coming down: the highest point.'),
      p('Another way to see it: if v were still positive, the ball would still be rising, so it would not yet be at the top. If v were negative, it would already be falling, so it has passed the top. The only possibility at the top itself is v = 0.'),
      mistake('**v = 0 does not mean a = 0.** At the top the ball is stationary for an instant, but gravity is still acting, so a = −9.8 m s⁻². If a were 0 there, the velocity would stay at 0 and the ball would hover. On the v–t graph, v = 0 is where the line crosses the t-axis; the gradient (a) is still −9.8.'),
      table(['Fact (from the straight v–t line)', 'Example (u = 14.7 m s⁻¹)'], [
        ['Time up = time down (back to the start)', '1.5 s up, 1.5 s down: back after 3.0 s, from 0 = 14.7t − 4.9t²'],
        ['Same speed at the same height, going up and coming down', 'Returns to the start at 14.7 m s⁻¹ downwards (v = −14.7)'],
        ['Two values of t for the same s (a quadratic)', 's = 9.8 at t = 1.0 (going up) and t = 2.0 (coming down)']
      ]),
      ex('Example 5.1: time to the top and greatest height', 'A ball is thrown vertically upwards at 14.7 m s⁻¹. Find the time to the top and the greatest height.',
        ['Up positive: u = 14.7, a = −9.8. "Greatest height" means v = 0 (it has stopped rising).', 'v = u + at: 0 = 14.7 − 9.8t, t = 1.5 s', 'v² = u² + 2as: 0 = 14.7² − 19.6s, s = 11.0 m'],
        '1.5 s; 11.0 m'),
      ex('Example 5.2: spotting the hidden values', 'A ball is thrown vertically upwards from ground level and returns to the ground 4 s later. Find the speed of projection and the greatest height.',
        ['"Returns to the ground" (its starting level): s = 0, t = 4, a = −9.8. Want u.', 's = ut + ½at²: 0 = 4u − 4.9 × 16, so u = 19.6 m s⁻¹', 'Greatest height: v = 0 at the top. v² = u² + 2as: 0 = 19.6² − 19.6s, s = 19.6 m', 'Check: time to top = 19.6/9.8 = 2 s, half of 4 s, as it should be.'],
        '19.6 m s⁻¹; 19.6 m'),
      ex('Example 5.3: landing below the start', 'A stone is thrown upwards at 8 m s⁻¹ from the top of a 20 m cliff. Find when it hits the sea and its speed then.',
        ['Up positive: s = −20 (the sea is below the start), u = 8, a = −9.8', '−20 = 8t − 4.9t², so 4.9t² − 8t − 20 = 0', 't = [8 + √(64 + 392)]/9.8 = 3.00 s (reject the negative root: it is before the throw)', 'v = 8 − 9.8 × 3.00 = −21.4, so speed 21.4 m s⁻¹ (downwards)'],
        '3.00 s; 21.4 m s⁻¹'),
      ex('Example 5.4: choosing down as positive', 'A stone is thrown vertically downwards at 3 m s⁻¹ from a bridge 25 m above the water. Find the time to reach the water and its speed then.',
        ['Everything happens downwards, so take down as positive: s = 25, u = 3, a = +9.8', '25 = 3t + 4.9t², so 4.9t² + 3t − 25 = 0', 't = [−3 + √(9 + 490)]/9.8 = 1.97 s', 'v = 3 + 9.8 × 1.973 = 22.3 m s⁻¹'],
        '1.97 s; 22.3 m s⁻¹'),
      ex('Example 5.5: time above a height', 'A ball is thrown up at 14.7 m s⁻¹. For how long is it at least 9.8 m above the point of projection?',
        ['9.8 = 14.7t − 4.9t², so 4.9t² − 14.7t + 9.8 = 0, i.e. t² − 3t + 2 = 0', '(t − 1)(t − 2) = 0: it passes 9.8 m going up at t = 1 and coming down at t = 2', 'It is above 9.8 m between these times'],
        '1.0 s'),
      watch('"Assume the stone is a particle" and "ignore air resistance" are the modelling assumptions. Edexcel often asks for one, or how a refinement would change the answer: with air resistance the greatest height would be lower and the time to fall longer.'),
      tryIt(num('lc-suvat-2', T, 2, 'A stone is dropped from rest from a 20 m cliff. How long does it take to hit the sea? (g = 9.8, 2 d.p.)', 2.02, 0.01, '20 = ½ × 9.8 × t², t² = 4.082, t = 2.02 s.', 's')),
      exercise('Exercise D · Vertical motion', [
        q('A ball thrown vertically upwards reaches a greatest height of 10 m above the point of projection. Find its speed of projection.', '14 m s⁻¹'),
        q('A stone is thrown upwards at 8 m s⁻¹ from a 20 m cliff. Find the time to reach the sea.', '3.00 s'),
        q('A ball is thrown up at 21 m s⁻¹. Find the total time for which it is more than 17.5 m above the point of projection.', '2.02 s (it passes 17.5 m at t = 1.13 going up and t = 3.15 coming down)'),
        q('Explain why a particle thrown vertically upwards has zero velocity but non-zero acceleration at its highest point.', 'Velocity changes smoothly from positive (up) to negative (down), so it passes through zero at the top; gravity still acts there, so a = −9.8 m s⁻² (otherwise it would stay at rest).', undefined, 'P'),
        q('A ball is projected vertically upwards from 1.5 m above the ground at 12 m s⁻¹. Find the time it is in the air, and state one way in which the model makes the answer inaccurate.', ['2.57 s', 'Air resistance is ignored (it would reduce the height and change the time); the ball is treated as a particle'], undefined, 'E')
      ]),

      h('Skill 6: multi-stage journeys'),
      p('suvat only works while the acceleration is **constant**. Real journeys often have several stages: speeding up, a steady speed, then braking. Each stage has its own constant acceleration, so treat each one as a separate suvat problem. Three facts join the stages together:'),
      table(['Link between stages', 'Why'], [
        ['The final velocity of one stage is the initial velocity of the next', 'Velocity cannot jump: the particle is moving at the same speed at the instant the stage changes'],
        ['Times add up to the total time', 'The stages happen one after another'],
        ['Displacements add up to the total displacement', 'Each stage starts where the last one ended']
      ]),
      p('**Always sketch a velocity–time graph first.** It turns the journey into a shape: each stage is a straight segment, the accelerations are the gradients, and the total distance is the total area (usually triangles, rectangles and trapezia). Label everything you know, and use letters (T, V) for unknowns. Many of these questions are quicker with the graph than with the equations.'),
      ex('Example 6.1: all values known', 'A train accelerates uniformly from rest to 20 m s⁻¹ in 8 s, travels at 20 m s⁻¹ for 20 s, then decelerates uniformly to rest in 5 s. Find the total distance and the deceleration.',
        ['Sketch: a trapezium. Stage 1 triangle, stage 2 rectangle, stage 3 triangle.', 'Area = ½ × 8 × 20 + 20 × 20 + ½ × 5 × 20 = 80 + 400 + 50 = 530 m', 'Deceleration = gradient of stage 3 = 20/5 = 4 m s⁻²'],
        '530 m; 4 m s⁻²'),
      ex('Example 6.2: unknown top speed', 'A car starts from rest and accelerates uniformly for 10 s to V m s⁻¹. It travels at V m s⁻¹ for 40 s, then decelerates uniformly to rest in 6 s. The total distance is 1440 m. Find V, the acceleration and the deceleration.',
        ['Sketch a trapezium with parallel sides 40 (top) and 56 (bottom), height V.', 'Area = ½ × 10V + 40V + ½ × 6V = 5V + 40V + 3V = 48V', '48V = 1440, so V = 30', 'Acceleration = 30/10 = 3 m s⁻²; deceleration = 30/6 = 5 m s⁻²'],
        'V = 30; 3 m s⁻²; 5 m s⁻²'),
      ex('Example 6.3: find the total time', 'A train travels between two stations 4.2 km apart. It starts from rest and accelerates at 0.5 m s⁻² up to 20 m s⁻¹, travels at 20 m s⁻¹, then decelerates at 0.4 m s⁻² to rest. Find the total time.',
        ['Stage 1: v = u + at: 20 = 0.5t, t = 40 s. Distance ½ × 40 × 20 = 400 m', 'Stage 3: 0 = 20 − 0.4t, t = 50 s. Distance ½ × 50 × 20 = 500 m', 'Stage 2: distance 4200 − 400 − 500 = 3300 m at 20 m s⁻¹: time 165 s', 'Total 40 + 165 + 50 = 255 s'],
        '255 s (4 min 15 s)'),
      diagram(multiStage, 'Example 6.4. The acceleration stage is a triangle and the constant-speed stage a rectangle. Writing both areas in terms of T gives one equation.'),
      ex('Example 6.4: unknown stage time', 'A cyclist accelerates uniformly from rest for T s up to 8 m s⁻¹, then rides at 8 m s⁻¹. The whole journey takes 60 s and covers 400 m. Find T and the acceleration.',
        ['Constant-speed stage lasts 60 − T seconds.', 'Area = ½ × T × 8 + 8(60 − T) = 4T + 480 − 8T = 480 − 4T', '480 − 4T = 400, so T = 20', 'Acceleration = gradient = 8/20 = 0.4 m s⁻²'],
        'T = 20; 0.4 m s⁻²'),
      ex('Example 6.5: the second stage starts moving', 'A particle passes A at 5 m s⁻¹ and accelerates at 2 m s⁻² for 3 s. It then decelerates at 1.5 m s⁻² until it stops at B. Find AB.',
        ['Stage 1: v = 5 + 2 × 3 = 11 m s⁻¹; s = 5 × 3 + ½ × 2 × 9 = 24 m', 'Stage 2 starts at u = 11 (the end of stage 1), v = 0, a = −1.5', 'v² = u² + 2as: 0 = 121 − 3s, s = 40.3 m', 'AB = 24 + 40.3 = 64.3 m'],
        '64.3 m'),
      mistake('Using one suvat equation across two stages, e.g. putting the total time into s = ut + ½at² with the first stage\'s acceleration. The acceleration changes between stages, so the equation is only valid within one stage.'),
      watch('Sketch questions ("sketch a velocity–time graph for the motion") are marked on shape and labels: straight lines for constant acceleration, a horizontal line for constant speed, starting and ending at the right values (e.g. 0 for rest), with key values marked on the axes.'),
      tryIt(num('lq-suvat-7', T, 2, 'A train accelerates from rest at 0.5 m s⁻² to 20 m s⁻¹, cruises, then decelerates at 0.4 m s⁻² to rest. The stations are 4.2 km apart. Total time (s)?', 255, 0.5, '40 s (400 m) + 165 s (3300 m) + 50 s (500 m) = 255 s.', 's')),
      exercise('Exercise E · Multi-stage journeys', [
        q('Find the total distance for the train in Example 6.1 if the constant-speed stage lasts 30 s instead.', '730 m'),
        q('A car accelerates from rest at 2 m s⁻² for 8 s, travels at constant speed for 20 s, then decelerates at 4 m s⁻² to rest. Find the total distance and total time.', ['v = 16 m s⁻¹', '64 + 320 + 32 = 416 m', '8 + 20 + 4 = 32 s']),
        q('A train runs between stations 2 km apart. It accelerates uniformly from rest to 25 m s⁻¹ in 50 s, travels at 25 m s⁻¹, then decelerates uniformly to rest in 30 s. Find the time at constant speed.', '40 s (625 m + 1000 m + 375 m)'),
        q('A car starts from rest and accelerates uniformly for T s to 15 m s⁻¹, travels at 15 m s⁻¹ for 3T s, then decelerates uniformly to rest in 10 s. The total distance is 1125 m. Find T and the acceleration.', ['7.5T + 45T + 75 = 1125, so T = 20', 'a = 0.75 m s⁻²'], undefined, 'P'),
        q('A particle accelerates from rest at 1.5 m s⁻² for 10 s, then decelerates uniformly, coming to rest after a further 25 m. Find the deceleration.', '4.5 m s⁻² (v = 15; 0 = 225 − 50d)', undefined, 'P'),
        q('A lift rises from rest with acceleration 1.2 m s⁻² until it reaches 3 m s⁻¹, moves at 3 m s⁻¹, then decelerates at 1.5 m s⁻² to rest. It rises 30 m in total. Find the total time.', ['2.5 s (3.75 m) + 7.75 s (23.25 m) + 2 s (3 m)', '12.25 s'], undefined, 'E')
      ]),

      h('Skill 7: two objects, meeting and overtaking'),
      p('When two objects move along the same line, write the **displacement of each from the same fixed point** as a function of the same t. They meet when they are in the same place at the same time, so set the two expressions equal and solve for t.'),
      table(['Situation', 'How to handle it'], [
        ['Both start at the same time', 'Use t for both'],
        ['One starts 3 s later', 'Its time is (t − 3), valid for t ≥ 3'],
        ['They start at different points', 'Add the starting distance, e.g. s_B = 48 + 14t'],
        ['They move towards each other', 'Measure both from one end: s_A + s_B = initial gap'],
        ['Greatest distance apart (before one catches the other)', 'When their velocities are equal: before that the gap grows, after it shrinks']
      ]),
      diagram(meeting, 'Example 7.1. The curve (A, accelerating) starts below the line (B, constant speed) and crosses it when A catches B. The gap is biggest when the gradients (velocities) are equal.'),
      ex('Example 7.1: catching up', 'Car A starts from rest at a junction with acceleration 2 m s⁻² just as car B passes it at a constant 12 m s⁻¹. When and where does A catch B? What is the greatest distance between them before then?',
        ['A: s = ½ × 2 × t² = t². B: s = 12t', 'Meet: t² = 12t, so t(t − 12) = 0. t = 0 is the start, so t = 12 s, at s = 144 m', 'Gap = 12t − t². Velocities equal when 2t = 12, t = 6: gap = 72 − 36 = 36 m', 'Check by completing the square: 12t − t² = 36 − (t − 6)² ≤ 36 ✓'],
        't = 12 s, 144 m from the junction; greatest gap 36 m'),
      ex('Example 7.2: different start times', 'P starts from rest at O with acceleration 2 m s⁻². Three seconds later Q starts from rest at O with acceleration 4 m s⁻², along the same line. When does Q catch P?',
        ['P: s = t². Q (has been moving for t − 3 seconds): s = ½ × 4 × (t − 3)² = 2(t − 3)²', 't² = 2(t − 3)², so t = √2(t − 3) (both positive for t > 3)', 't(√2 − 1) = 3√2, so t = 3√2/(√2 − 1) = 3√2(√2 + 1) = 6 + 3√2', 'Distance = t² = (6 + 3√2)² = 54 + 36√2 ≈ 105 m'],
        't = 6 + 3√2 ≈ 10.2 s after P starts'),
      ex('Example 7.3: vertical meeting', 'Ball A is dropped from the top of a 40 m tower at the same instant as ball B is thrown up at 20 m s⁻¹ from the ground directly below. When and where do they meet?',
        ['Heights above the ground (up positive): A: 40 − 4.9t². B: 20t − 4.9t²', 'Equal: 40 − 4.9t² = 20t − 4.9t², so 40 = 20t, t = 2 s', 'Height = 40 − 4.9 × 4 = 20.4 m', 'Gravity affects both equally, so the 4.9t² terms cancel: they close the 40 m gap at B\'s throwing speed.'],
        't = 2 s, 20.4 m above the ground'),
      ex('Example 7.4: moving towards each other', 'Cars A and B are 200 m apart on a straight road. A starts from rest towards B with acceleration 1 m s⁻²; at the same time B moves towards A at a constant 10 m s⁻¹. When do they meet?',
        ['Distances covered: A ½t², B 10t. They meet when these add to 200.', '½t² + 10t = 200, so t² + 20t − 400 = 0', 't = −10 + √500 = 12.4 s'],
        '12.4 s'),
      tryIt(num('lsv-2', T, 2, 'Car A starts from rest with acceleration 3 m s⁻² as car B passes it at a constant 18 m s⁻¹. How long until A catches B (s)?', 12, 0.01, '1.5t² = 18t, so t = 12 s (216 m).', 's')),
      exercise('Exercise F · Two objects', [
        q('In Example 7.1, find the speed of A when it catches B.', '24 m s⁻¹'),
        q('A stone is dropped from 60 m. One second later a second stone is thrown down at 15 m s⁻¹ from the same point. Which reaches the ground first, and by how much?', ['First stone: 3.50 s after its release', 'Second stone lands 1 + 2.29 = 3.29 s after the first was dropped', 'The second stone, by 0.21 s']),
        q('Two particles are 100 m apart and move towards each other from rest, with accelerations 2 m s⁻² and 3 m s⁻². Find when they meet.', '6.32 s (t² + 1.5t² = 100, t = √40)', undefined, 'P'),
        q('In Example 7.3, show that with tower height h and throwing speed u, the balls always meet after h/u seconds, whatever the value of g.', 'h − ½gt² = ut − ½gt² gives h = ut, so t = h/u; g cancels', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('A particle P is projected vertically upwards with speed 21 m s⁻¹ from a point A, 2.8 m above the ground. P moves freely under gravity until it hits the ground.\n(a) Find the greatest height of P above the ground. [3]\n(b) Find the time from projection to hitting the ground. [3]', 6,
        ['(a) 0 = 21² − 2 × 9.8 × s (M1)', '(a) s = 22.5 (A1)', '(a) height above ground 25.3 m (A1)', '(b) −2.8 = 21t − 4.9t² (M1)', '(b) Solves the quadratic correctly (M1)', '(b) t = 4.42 s (A1)'],
        'Give answers to 2 or 3 s.f. when g = 9.8 is used: Edexcel penalises over-precise answers.',
        ['(a) s = 441/19.6 = 22.5 m; 22.5 + 2.8 = 25.3 m', '(b) 4.9t² − 21t − 2.8 = 0, t = [21 + √(441 + 54.88)]/9.8 = (21 + 22.27)/9.8 = 4.42 s']),
      exam('A car moves along a straight road. It passes point A at 10 m s⁻¹ and accelerates uniformly for 8 s to 26 m s⁻¹. It then travels at 26 m s⁻¹ for T seconds, then decelerates uniformly at 2 m s⁻² until it comes to rest at B. The distance AB is 1093 m.\n(a) Sketch a speed–time graph for the motion from A to B. [2]\n(b) Find the acceleration in the first stage. [2]\n(c) Find the value of T. [5]', 9,
        ['(a) Correct shape: rising line from 10, horizontal, falling to 0 (B1)', '(a) 10, 26, 8 marked (B1)', '(b) (26 − 10)/8 (M1)', '(b) 2 m s⁻² (A1)',
          '(c) Stage 1 distance ½(10 + 26)(8) = 144 (B1)', '(c) Stage 3 time 13 s or distance 26²/4 = 169 (B1)', '(c) 144 + 26T + 169 = 1093 (M1 A1)', '(c) T = 30 (A1)'],
        'Use the graph: each area is a standard shape, so you rarely need suvat at all in (c).',
        ['(b) a = 16/8 = 2 m s⁻²', '(c) 144 + 26T + 169 = 1093, 26T = 780, T = 30']),
      exam('At time t = 0, car A passes point P travelling at 6 m s⁻¹ with constant acceleration 2 m s⁻². At the same instant, car B is 48 m ahead of P, moving in the same direction at a constant 14 m s⁻¹.\n(a) Find the time when A overtakes B. [4]\n(b) Find the distance from P at which this happens. [2]\n(c) Find the greatest distance between the cars before A overtakes B. [3]', 9,
        ['(a) s_A = 6t + t² (B1)', '(a) s_B = 48 + 14t (B1)', '(a) t² − 8t − 48 = 0 (M1)', '(a) t = 12 s (A1)', '(b) Substitutes t = 12 (M1)', '(b) 216 m (A1)',
          '(c) Gap = 48 + 8t − t² (M1)', '(c) Maximum when velocities equal: 6 + 2t = 14, t = 4 (M1)', '(c) 64 m (A1)'],
        'Reject the negative root explicitly (t = −4 is before the timing started).',
        ['(a) 6t + t² = 48 + 14t → (t − 12)(t + 4) = 0 → t = 12', '(b) 72 + 144 = 216 m', '(c) 48 + 32 − 16 = 64 m']),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('A car travelling at 90 km h⁻¹ brakes with deceleration 5 m s⁻². Find the braking distance. If the driver takes 0.8 s to react, find the total stopping distance.', ['25 m s⁻¹; braking distance 62.5 m', 'Thinking distance 20 m; total 82.5 m']),
        q('A stone is dropped down a well and hits the water 3 s later. Find the depth, and say whether the true depth is likely to be more or less.', ['44.1 m', 'Less: air resistance means it falls more slowly than modelled, so in 3 s it covers less than 44.1 m']),
        q('A particle has initial velocity 2 m s⁻¹ and acceleration 0.5 m s⁻². Find the distance it travels in the 5th second.', '4.25 m'),
        q('A ball is thrown up from 1.5 m above the ground at 12 m s⁻¹. Find how long it is in the air.', '2.57 s'),
        q('A particle with constant acceleration moves from A to B. Its speed at A is u and at B is v. Show that its speed at the midpoint of AB is √((u² + v²)/2).', 'v² = u² + 2a(AB); at the midpoint w² = u² + a(AB) = u² + (v² − u²)/2 = (u² + v²)/2', undefined, 'P'),
        q('A particle moves with constant deceleration. In the first 4 s it travels 40 m and in the next 4 s it travels 24 m. Find its initial speed and deceleration, and how much further it travels before stopping.', ['40 = 4u − 8d and 64 = 8u − 32d', 'u = 12 m s⁻¹, d = 1 m s⁻²', 'speed after 8 s is 4 m s⁻¹, so 8 m further'], undefined, 'E')
      ]),
      stretch('suvat with vectors (Year 2) and when suvat fails', [
        p('The same equations work in two dimensions with vectors, as long as the acceleration vector is constant: **v = u + at** and **r = ut + ½at²**, where r is the displacement vector. This is the basis of projectiles.'),
        ex('Stretch example', 'A particle has initial velocity (2i + 3j) m s⁻¹ and constant acceleration (i − j) m s⁻². Find its velocity and displacement after 4 s.',
          ['v = (2i + 3j) + 4(i − j) = 6i − j', 'r = 4(2i + 3j) + ½ × 16(i − j) = 8i + 12j + 8i − 8j = 16i + 4j'],
          'v = (6i − j) m s⁻¹; r = (16i + 4j) m'),
        problem('If a = 3t or v = t² − 4t, the acceleration is not constant, so suvat gives wrong answers. Use calculus instead (variable acceleration): v = ∫a dt and s = ∫v dt.'),
        link('Projectiles (Mechanics 7) and further kinematics use these vector suvat equations.')
      ]),
      keyterms([['Particle', 'Model in which an object\'s size is ignored, so it moves as a point.'], ['Displacement', 'Distance in a given direction from a fixed point.'], ['Deceleration', 'Negative acceleration (slowing down).']])
    ],
    summary: [
      'Displacement and velocity have signs; distance and speed do not. Pick a positive direction first',
      's–t: gradient = velocity. v–t: gradient = acceleration, area = displacement (areas below the axis count negative)',
      'v = u + at; s = ½(u + v)t; s = ut + ½at²; s = vt − ½at²; v² = u² + 2as: use the one missing the variable you neither know nor want',
      'Hidden values: from rest u = 0; stops or at the top v = 0; back to the start s = 0; steady speed a = 0',
      'At the top v = 0 but a = −9.8 still',
      'Multi-stage: sketch the v–t graph; the end velocity of one stage starts the next; total distance = total area',
      'Meeting: same position at the same time, so set the displacements equal; the gap is biggest when the velocities are equal',
      'Constant acceleration only: otherwise use calculus'
    ],
    checks: [
      num('lc-suvat-1', T, 1, 'A car accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 s. Find the distance travelled (m).', 45, 0.01, 's = ut + ½at² = 20 + 25 = 45 m.')
    ],
    quiz: [
      num('lq-suvat-1', T, 2, 'A car at 30 m s⁻¹ stops in 75 m. Deceleration (m s⁻²)?', 6, 0.01, '0 = 900 + 150a.', 'm s⁻²'),
      num('lq-suvat-2', T, 2, 'Greatest height (m, 1 d.p.) of a ball thrown up at 14.7 m s⁻¹.', 11.0, 0.05, '14.7²/19.6 = 11.0.', 'm'),
      num('lq-suvat-3', T, 2, 'Total distance (m) for: 0 → 20 m s⁻¹ in 8 s, 20 s at 20 m s⁻¹, then to rest in 5 s.', 530, 0.5, '80 + 400 + 50.', 'm'),
      mcq('lq-suvat-4', T, 1, 'With upwards positive, a particle thrown up has acceleration…', ['−9.8 m s⁻² throughout', '+9.8 m s⁻² on the way up', '0 at the top', '−9.8 only on the way down'], 'Gravity acts throughout, including at the top.'),
      mcq('lq-suvat-5', T, 1, 'Why is v = 0 at the greatest height of a ball thrown straight up?', ['Velocity changes from upwards to downwards, so it passes through zero at the top', 'Gravity stops acting at the top', 'The acceleration is zero there', 'Because s is greatest, v must be greatest'], 'v goes from positive to negative smoothly, so it is zero at the turning point. Gravity (a = −9.8) still acts.'),
      num('lq-suvat-6', T, 2, 'A ball thrown up from ground level lands 4 s later. Speed of projection (m s⁻¹)?', 19.6, 0.05, 's = 0, t = 4: 0 = 4u − 4.9 × 16, u = 19.6.', 'm s⁻¹'),
      mcq('lq-suvat-8', T, 2, 'A v–t graph has area 18 above the axis and 8 below. Which is correct?', ['Displacement 10, distance 26', 'Displacement 26, distance 10', 'Displacement 18, distance 8', 'Both are 26'], 'Below the axis is negative displacement; distance adds the sizes.'),
      num('lq-suvat-9', T, 2, 'A cyclist accelerates uniformly from rest for T s to 8 m s⁻¹, then rides at 8 m s⁻¹. Total time 60 s, total distance 400 m. T?', 20, 0.01, '4T + 8(60 − T) = 400 gives T = 20.', 's'),
      num('lq-suvat-10', T, 3, 'Car A starts from rest at 2 m s⁻² as car B passes at 12 m s⁻¹. Greatest gap (m) before A catches B?', 36, 0.01, 'Gap 12t − t² is greatest at t = 6 (equal speeds): 36 m.', 'm'),
      short('lq-suvat-11', T, 2, 'State two modelling assumptions used when a stone thrown upwards is modelled with suvat.', ['The stone is a particle', 'Air resistance is ignored', '(or) g is constant at 9.8 m s⁻²'], 'Any two of these.', 2)
    ]
  }
]
