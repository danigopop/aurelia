import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// Forces and motion (Edexcel 9MA0 Mechanics 8.1–8.4): Newton's laws, connected particles and pulleys, at full depth.
// Every answer checked numerically in Python with g = 9.8.

const T = 'maths-mech-3'
const lab = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'middle') => text(x, y, s, { size: 11, weight: 700, color: c, anchor })

// Two particles hanging over a smooth pulley.
const atwood = svg(640, 270, [
  circle(280, 50, 40, { color: col.faint, width: 2, opacity: 0.8 }), circle(280, 50, 4, { fill: 'currentColor' }), line(280, 50, 280, 6, { opacity: 0.5 }), line(250, 6, 310, 6, { width: 3, opacity: 0.6 }),
  text(326, 22, 'smooth pulley', { size: 10.5, anchor: 'start', opacity: 0.8 }),
  line(240, 50, 240, 170, { width: 1.4 }), line(320, 50, 320, 110, { width: 1.4 }),
  box(210, 170, 60, 44, '5 kg'), box(290, 110, 60, 44, '3 kg', { color: col.purple }),
  arrow(226, 166, 226, 128, { color: col.green }), lab(216, 146, 'T', col.green, 'end'),
  arrow(334, 106, 334, 70, { color: col.green }), lab(344, 92, 'T', col.green, 'start'),
  arrow(240, 216, 240, 252, { color: col.rose }), lab(250, 248, '5g', col.rose, 'start'),
  arrow(320, 156, 320, 192, { color: col.rose }), lab(330, 188, '3g', col.rose, 'start'),
  arrow(185, 176, 185, 212, { color: col.gold, width: 2.2 }), lab(176, 198, 'a', col.gold, 'end'),
  arrow(372, 150, 372, 114, { color: col.gold, width: 2.2 }), lab(381, 136, 'a', col.gold, 'start'),
  text(410, 60, 'F = ma for each particle, in its own direction:', { size: 10.5, anchor: 'start' }),
  lab(420, 86, '5 kg (down +):  5g − T = 5a', undefined, 'start'),
  lab(420, 110, '3 kg (up +):  T − 3g = 3a', col.purple, 'start'),
  text(420, 136, 'Add: 2g = 8a, so a = g/4 = 2.45 m s⁻²', { size: 11, anchor: 'start' }),
  text(420, 158, 'T = 3(g + a) = 36.75 N', { size: 11, anchor: 'start' }),
  text(420, 190, 'Same T on both sides: light string,', { size: 10.5, anchor: 'start', opacity: 0.85 }),
  text(420, 206, 'smooth pulley. Same a: inextensible.', { size: 10.5, anchor: 'start', opacity: 0.85 })
].join(''))

// A particle on a smooth table connected over a pulley to a hanging particle.
const tableSvg = svg(640, 270, [
  line(30, 114, 340, 114, { width: 3 }), line(60, 114, 60, 260, { width: 2, opacity: 0.6 }), line(320, 114, 320, 260, { width: 2, opacity: 0.6 }),
  text(185, 132, 'smooth table', { size: 10.5, opacity: 0.8 }),
  box(110, 78, 70, 36, '4 kg'),
  circle(340, 106, 10, { width: 1.6 }), line(320, 114, 340, 106, { width: 1.4, opacity: 0.7 }),
  line(180, 96, 340, 96, { width: 1.4 }), line(350, 106, 350, 190, { width: 1.4 }),
  box(320, 190, 60, 40, '2 kg', { color: col.purple }),
  arrow(145, 78, 145, 40, { color: col.blue }), lab(155, 50, 'R', col.blue, 'start'),
  arrow(128, 114, 128, 150, { color: col.rose }), lab(118, 146, '4g', col.rose, 'end'),
  arrow(186, 86, 236, 86, { color: col.green }), lab(212, 78, 'T', col.green),
  arrow(186, 62, 246, 62, { color: col.gold, width: 2.2 }), lab(254, 66, 'a', col.gold, 'start'),
  arrow(364, 186, 364, 150, { color: col.green }), lab(374, 170, 'T', col.green, 'start'),
  arrow(350, 232, 350, 262, { color: col.rose }), lab(360, 256, '2g', col.rose, 'start'),
  arrow(300, 196, 300, 232, { color: col.gold, width: 2.2 }), lab(291, 218, 'a', col.gold, 'end'),
  lab(420, 70, '4 kg (→ +):  T = 4a', undefined, 'start'),
  lab(420, 94, '2 kg (↓ +):  2g − T = 2a', col.purple, 'start'),
  text(420, 120, 'Add: 2g = 6a, a = 3.27 m s⁻²', { size: 11, anchor: 'start' }),
  text(420, 142, 'T = 4a = 13.1 N', { size: 11, anchor: 'start' }),
  text(420, 174, 'Vertically for the 4 kg: R = 4g', { size: 10.5, anchor: 'start', opacity: 0.85 }),
  text(420, 190, '(no vertical acceleration)', { size: 10.5, anchor: 'start', opacity: 0.85 })
].join(''))

// Car towing a trailer.
const carTrailer = svg(640, 200, [
  box(50, 70, 150, 50, 'trailer 400 kg', { color: col.purple }), line(200, 95, 262, 95, { width: 3 }), box(262, 60, 180, 60, 'car 1200 kg'),
  circle(85, 126, 8), circle(165, 126, 8), circle(300, 126, 8), circle(405, 126, 8),
  arrow(448, 90, 528, 90, { color: col.green, width: 2.2 }), lab(488, 82, '2400 N', col.green),
  arrow(380, 152, 330, 152, { color: col.rose }), lab(390, 156, '400 N', col.rose, 'start'),
  arrow(150, 152, 100, 152, { color: col.rose }), lab(160, 156, '200 N', col.rose, 'start'),
  arrow(204, 84, 236, 84, { color: col.blue }), lab(220, 76, 'T', col.blue),
  arrow(258, 108, 226, 108, { color: col.blue }), lab(242, 124, 'T', col.blue),
  arrow(260, 36, 360, 36, { color: col.gold, width: 2.2 }), lab(370, 40, 'a (same for both)', col.gold, 'start'),
  text(320, 186, 'The tow bar pulls the trailer forwards and the car backwards with equal force T (Newton\'s third law).', { size: 10.5 })
].join(''))

// Person in a lift.
const liftSvg = svg(560, 220, [
  `<rect x="60" y="20" width="140" height="180" rx="6" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/>`,
  line(130, 20, 130, 2, { width: 2, opacity: 0.6 }),
  box(105, 120, 50, 80, '60 kg'),
  arrow(130, 120, 130, 70, { color: col.blue }), lab(140, 82, 'R', col.blue, 'start'),
  arrow(118, 200, 118, 218, { color: col.rose }), lab(108, 214, '60g', col.rose, 'end'),
  arrow(230, 150, 230, 90, { color: col.gold, width: 2.2 }), lab(240, 110, 'a', col.gold, 'start'),
  lab(290, 50, 'Up positive: R − 60g = 60a', undefined, 'start'),
  text(290, 80, 'Accelerating up at 1.5:  R = 60(9.8 + 1.5) = 678 N', { size: 11, anchor: 'start' }),
  text(290, 104, 'Constant speed (a = 0):  R = 588 N', { size: 11, anchor: 'start' }),
  text(290, 128, 'Accelerating down at 1.5:  R = 60(9.8 − 1.5) = 498 N', { size: 11, anchor: 'start' }),
  text(290, 160, 'R is what a set of scales in the lift would read.', { size: 10.5, anchor: 'start', opacity: 0.85 })
].join(''))

export const mathsForcesLessons: Lesson[] = [
  {
    id: 'l-maths-forces', topicId: T, subject: 'maths', title: 'Forces and motion: Newton\'s laws, connected particles and pulleys', minutes: 150, mode: 'revise',
    intro: 'Everything Edexcel can ask about forces and motion in one dimension: force diagrams and Newton\'s laws, lifts, forces as vectors, connected particles (cars and trailers, trains, lifts with loads), and pulleys, including what happens when a particle hits the floor and the string goes slack. Each skill explains why the method works and what each modelling word ("light", "smooth", "inextensible") lets you assume.',
    blocks: [
      spec(
        "Understand the concept of a force; understand and use Newton's first law (Mechanics 8.1)",
        "Understand and use Newton's second law for motion in a straight line, restricted to forces in two perpendicular directions or simple cases of forces given as 2D vectors (Mechanics 8.2)",
        'Understand and use weight and motion in a straight line under gravity; gravitational acceleration g and its value in S.I. units to varying degrees of accuracy (Mechanics 8.3)',
        "Understand and use Newton's third law; equilibrium of forces on a particle and motion in a straight line; application to problems involving smooth pulleys and connected particles (Mechanics 8.4)"
      ),
      keyterms([
        ['Resultant force', 'The single force with the same effect as all the forces acting. F = ma uses the resultant.'],
        ['Weight (W = mg)', 'The force of gravity on a mass m, acting vertically downwards. g = 9.8 m s⁻².'],
        ['Normal reaction (R)', 'The contact force from a surface, perpendicular to it.'],
        ['Tension (T)', 'The pulling force in a string, rope or rod. It pulls away from the particle along the string.'],
        ['Thrust', 'A pushing force in a rod (e.g. a tow bar when the car brakes). A string cannot provide thrust.'],
        ['Light', 'Mass is ignored. For a string: the tension is the same all along it.'],
        ['Inextensible', 'Does not stretch. Connected particles then have accelerations of the same size.'],
        ['Smooth', 'No friction. A smooth pulley does not change the tension from one side to the other.'],
        ['Equilibrium', 'Resultant force zero: the particle is at rest or moving at constant velocity.']
      ]),
      prior(
        ['A car accelerates from rest at 2 m s⁻² for 5 s. Find its speed.', '10 m s⁻¹'],
        ['Find the weight of a 3 kg mass (g = 9.8).', '29.4 N'],
        ['Find the magnitude of the vector 6i + 8j.', '10'],
        ['A particle travels 1.2 m from rest with acceleration 2.45 m s⁻². Find its speed.', 'v² = 2 × 2.45 × 1.2 = 5.88, v = 2.42 m s⁻¹'],
        ['Solve the simultaneous equations 5g − T = 5a and T − 3g = 3a for a, with g = 9.8.', 'Add: 2g = 8a, a = 2.45']
      ),

      h("Skill 1: force diagrams and Newton's laws"),
      p("Every mechanics question starts with a **force diagram**: draw the particle, then every force acting **on it** as an arrow from it. Go through the list: weight (always), contact with a surface (normal reaction, and friction if rough), strings (tension), and any given driving or resistance forces. Then mark the acceleration with a separate double-headed arrow, so you never confuse it with a force."),
      table(['Law', 'Statement', 'What it lets you do'], [
        ["Newton's first law", 'A particle stays at rest or moves with constant velocity unless a resultant force acts', 'Constant velocity or at rest ⇒ forces balance (equilibrium)'],
        ["Newton's second law", 'F = ma, where F is the resultant force in the direction of a', 'Find a from forces, or a force from a'],
        ["Newton's third law", 'If A exerts a force on B, B exerts an equal and opposite force on A', 'The tow bar pulls the trailer and pushes back on the car equally; the floor pushes up on you as you push down on it']
      ]),
      f('F = ma     (resultant force in N = mass in kg × acceleration in m s⁻²)', "Newton's second law"),
      p('To use F = ma: choose the direction of acceleration as positive, then resultant = (forces that way) − (forces the other way). Perpendicular to the motion there is no acceleration, so those forces balance.'),
      ex('Example 1.1', 'A box of mass 5 kg is pulled along a smooth horizontal floor by a horizontal force of 20 N against a resistance of 6 N. Find its acceleration and the normal reaction.',
        ['Horizontally (→ +): 20 − 6 = 5a, so a = 2.8 m s⁻²', 'Vertically: no vertical acceleration, so R = 5g = 49 N'],
        'a = 2.8 m s⁻²; R = 49 N'),
      ex('Example 1.2: vertical motion with a string', 'A particle of mass 2 kg is raised vertically by a light string. Find the tension when it (a) accelerates upwards at 1.2 m s⁻², (b) moves at constant speed, (c) accelerates downwards at 1.2 m s⁻².',
        ['Up positive: T − 2g = 2a', '(a) T = 2(9.8 + 1.2) = 22 N', '(b) a = 0: T = 2g = 19.6 N (first law)', '(c) a = −1.2: T = 2(9.8 − 1.2) = 17.2 N'],
        '22 N; 19.6 N; 17.2 N'),
      h('Lifts'),
      diagram(liftSvg, 'A person in a lift. The reaction from the floor is what scales would read: more than the weight when accelerating upwards, less when accelerating downwards.'),
      ex('Example 1.3: a person in a lift', 'A woman of mass 60 kg stands in a lift. Find the reaction from the floor when the lift (a) accelerates upwards at 1.5 m s⁻², (b) moves upwards at constant speed, (c) moves upwards and decelerates at 1.5 m s⁻².',
        ['Up positive: R − 60g = 60a', '(a) R = 60(9.8 + 1.5) = 678 N', '(b) R = 588 N', '(c) Moving up but slowing: a = −1.5. R = 60(9.8 − 1.5) = 498 N'],
        '678 N; 588 N; 498 N'),
      watch('"Decelerating while moving upwards" means the acceleration is downwards. The direction of the acceleration, not the direction of motion, decides the sign in F = ma.'),
      h('Forces given as vectors'),
      p('If forces are given in i, j form, add them to get the resultant vector, then a = F/m is a vector too. Its magnitude is found with Pythagoras and its direction with trigonometry.'),
      ex('Example 1.4', 'Forces (3i + 4j) N and (i − 2j) N act on a particle of mass 2 kg. Find the acceleration vector, its magnitude, and the angle it makes with i.',
        ['Resultant F = 4i + 2j', 'a = F/m = (2i + j) m s⁻²', '|a| = √(4 + 1) = √5 = 2.24 m s⁻²', 'Angle with i: tan⁻¹(1/2) = 26.6°'],
        '(2i + j) m s⁻²; 2.24 m s⁻²; 26.6°'),
      tryIt(num('lfm-1', T, 1, 'A lift of mass 800 kg is pulled up by a cable with tension 9000 N. Find its acceleration (m s⁻², 2 d.p.).', 1.45, 0.005, '9000 − 800 × 9.8 = 800a, so a = 1160/800 = 1.45 m s⁻².', 'm s⁻²')),
      exercise("Exercise A · Newton's laws, lifts and vectors", [
        q('A resultant force of 12 N acts on a 3 kg particle. Find its acceleration.', '4 m s⁻²'),
        q('A 2 kg particle is pulled vertically upwards by a string with tension 25 N. Find its acceleration.', '2.7 m s⁻² upwards'),
        q('Forces (2i − 3j) N and (4i + 7j) N act on a particle of mass 0.5 kg. Find the magnitude of its acceleration.', '|12i + 8j| = √208 = 14.4 m s⁻²'),
        q('A man of mass 75 kg stands in a lift moving downwards. The lift slows down at 0.8 m s⁻². Find the reaction from the floor.', '795 N (acceleration is upwards: R = 75(9.8 + 0.8))'),
        q('A woman of mass 55 kg in a lift experiences a reaction of 600 N. Find the acceleration and describe two ways the lift could be moving.', ['a = 1.11 m s⁻² upwards', 'Moving up and speeding up, or moving down and slowing down'], undefined, 'P'),
        q('Use Newton\'s second law to explain why the tension in a light string is the same all along it.', 'For any piece of the string, (T₁ − T₂) = m × a with m = 0, so T₁ − T₂ = 0: the tension at each end is equal.', undefined, 'E')
      ]),

      h('Skill 2: connected particles in a line'),
      p('When two objects are joined (a car and trailer, an engine and carriages, a lift and a box inside it) and move together, they have the **same acceleration**. The force in the connection is **internal**: it acts in opposite directions on the two objects (Newton\'s third law).'),
      diagram(carTrailer, 'A car towing a trailer. The tension T appears in the trailer\'s equation (forwards) and in the car\'s equation (backwards), so it cancels when you treat the two as one system.'),
      table(['Approach', 'Equation', 'Good for'], [
        ['Whole system', 'Use the total mass and external forces only; internal forces (T) cancel', 'Finding the acceleration quickly'],
        ['Each part separately', 'Include T on each part, in opposite directions', 'Finding T (pick the part with fewer forces)'],
        ['Check', 'The two separate equations add up to the whole-system equation', 'Catching sign errors']
      ]),
      ex('Example 2.1: car and trailer', 'A car of mass 1200 kg tows a trailer of mass 400 kg with a light horizontal tow bar. The car\'s engine gives a driving force of 2400 N. Resistances are 400 N on the car and 200 N on the trailer. Find the acceleration and the tension in the tow bar.',
        ['Whole system (→ +): 2400 − 400 − 200 = 1600a, so a = 1.125 m s⁻²', 'Trailer only: T − 200 = 400 × 1.125, so T = 650 N', 'Check with the car: 2400 − 400 − T = 1200 × 1.125 gives T = 650 ✓'],
        'a = 1.125 m s⁻²; T = 650 N'),
      ex('Example 2.2: braking, so the tow bar pushes', 'The car in Example 2.1 now brakes. The driving force is replaced by a braking force of 3000 N on the car; the resistances are unchanged. Find the deceleration and the force in the tow bar.',
        ['Whole system (→ +): −3000 − 400 − 200 = 1600a, so a = −2.25 m s⁻²', 'Trailer: take T as a tension (pulling the trailer forwards): T − 200 = 400 × (−2.25) = −900', 'T = −700 N. The negative sign means the force acts the other way: a thrust of 700 N'],
        'Deceleration 2.25 m s⁻²; thrust 700 N'),
      tip('You can always label the force in a rod as a tension T. If the answer comes out negative, the rod is in thrust (compression). Say so in words: "the tow bar is in thrust of 700 N". A string cannot do this: a negative tension in a string means it has gone slack.'),
      ex('Example 2.3: a box in a lift', 'A lift of mass 500 kg carries a box of mass 50 kg. The tension in the lift cable is 6000 N. Find the acceleration and the reaction between the box and the lift floor.',
        ['Whole system (up +): 6000 − 550g = 550a, so a = (6000 − 5390)/550 = 1.11 m s⁻²', 'Box: R − 50g = 50a, so R = 50(9.8 + 1.109) = 545 N'],
        '1.11 m s⁻²; 545 N'),
      mistake('Including the tension in the whole-system equation. It is an internal force: it pulls one part forwards and the other backwards by the same amount, so it cancels.'),
      exercise('Exercise B · Connected particles in a line', [
        q('A car of mass 1000 kg tows a trailer of mass 300 kg. The driving force is 2000 N and resistances are 300 N (car) and 100 N (trailer). Find the acceleration and the tension in the tow bar.', ['1.23 m s⁻²', '469 N']),
        q('The car in the previous question switches off its engine (no driving force); resistances are unchanged. Find the deceleration and the force in the tow bar, stating whether it is a tension or a thrust.', ['0.308 m s⁻²', 'Tension of 7.69 N (T = 100 − 300 × 0.308)']),
        q('An engine of mass 40 000 kg pulls two trucks, each of mass 10 000 kg. The driving force is 30 000 N; resistances are 2000 N on the engine and 500 N on each truck. Find the acceleration and the tension in each coupling.', ['0.45 m s⁻²', 'engine–truck 1: 10 000 N', 'truck 1–truck 2: 5000 N'], undefined, 'P'),
        q('A car of mass 1200 kg tows a trailer of mass 600 kg. It brakes with a force of 2500 N on the car; resistances are 150 N on each. Find the force in the tow bar.', 'Thrust of 783 N (a = −1.56 m s⁻²)', undefined, 'P'),
        q('A lift of mass 400 kg carries a man of mass 80 kg. The reaction on the man is 900 N. Find the tension in the cable.', 'a = 1.45 m s⁻²; T = 480 × 11.25 = 5400 N', undefined, 'E')
      ]),

      h('Skill 3: pulleys'),
      p('In a pulley system, two particles are joined by a string that passes over a pulley, so they move in **different directions** (one up, one down; or one across a table, one down). You cannot simply treat them as one block moving in a straight line. Instead, write **F = ma for each particle separately**, each in its own direction of motion.'),
      table(['The question says…', 'So you can assume…', 'Where you use it'], [
        ['light string', 'The tension is the same all along the string', 'Same T in both equations'],
        ['smooth pulley', 'The pulley does not change the tension', 'Same T on both sides of the pulley'],
        ['inextensible string', 'If one particle moves 1 m, so does the other', 'Same size of acceleration a in both equations'],
        ['released from rest', 'u = 0 for both', 'suvat afterwards'],
        ['the string is taut', 'There is tension (T > 0)', 'Both particles move together']
      ]),
      diagram(atwood, 'Two particles over a smooth pulley. The heavier one accelerates down and the lighter one up, with the same tension T in both parts of the string.'),
      ex('Example 3.1: two hanging particles', 'Particles of mass 5 kg and 3 kg are attached to the ends of a light inextensible string passing over a smooth fixed pulley. The system is released from rest. Find the acceleration, the tension, and the force on the pulley.',
        ['The 5 kg particle moves down, the 3 kg up.', '5 kg (down positive): 5g − T = 5a', '3 kg (up positive): T − 3g = 3a', 'Add the equations (T cancels): 2g = 8a, so a = 2.45 m s⁻²', 'T = 3g + 3a = 3(9.8 + 2.45) = 36.75 N', 'The pulley is pulled down by both strands: force = 2T = 73.5 N'],
        'a = 2.45 m s⁻²; T = 36.75 N; 73.5 N on the pulley'),
      watch('Check that T lies between the two weights: 3g = 29.4 < 36.75 < 49 = 5g. It must, because T accelerates the light particle up (T > 3g) but cannot stop the heavy one falling (T < 5g).'),
      diagram(tableSvg, 'One particle on a smooth table, one hanging. The table particle has no vertical acceleration, so R balances its weight; only T acts horizontally on it.'),
      ex('Example 3.2: table and pulley', 'A particle of mass 4 kg rests on a smooth horizontal table. It is attached by a light inextensible string, over a smooth pulley at the edge of the table, to a particle of mass 2 kg hanging freely. Find the acceleration and the tension.',
        ['4 kg (towards the pulley +): T = 4a', '2 kg (down +): 2g − T = 2a', 'Add: 2g = 6a, so a = 3.27 m s⁻²', 'T = 4a = 13.1 N'],
        'a = 3.27 m s⁻²; T = 13.1 N'),
      ex('Example 3.3: with a resistance', 'Repeat Example 3.2, but now the table is rough and there is a constant resistance of 6 N on the 4 kg particle.',
        ['4 kg: T − 6 = 4a', '2 kg: 2g − T = 2a', 'Add: 2g − 6 = 6a, a = (19.6 − 6)/6 = 2.27 m s⁻²', 'T = 6 + 4a = 15.1 N'],
        'a = 2.27 m s⁻²; T = 15.1 N'),
      tryIt(num('lfm-2', T, 2, 'Particles of 6 kg and 4 kg hang over a smooth pulley and are released from rest. Find the tension (N, 3 s.f.).', 47.0, 0.1, 'a = 2g/10 = 1.96; T = 4(9.8 + 1.96) = 47.04 N.', 'N')),

      h('Skill 4: when a particle hits the floor, or the string breaks'),
      p('Many pulley questions have a second stage. When the falling particle hits the floor, the string goes **slack** (T = 0). From then on each particle moves on its own: the other particle carries on with the speed it had at that instant, but now under gravity alone (or at constant speed on a smooth table). This is a multi-stage journey: the end velocity of stage 1 is the start velocity of stage 2.'),
      table(['Stage', 'Forces', 'Acceleration'], [
        ['1: string taut', 'Tension and weights', 'From the two F = ma equations'],
        ['2: string slack, rising particle', 'Weight only', 'g downwards: it keeps rising, slows, stops, then falls'],
        ['2: string slack, particle on a smooth table', 'None horizontally', '0: constant speed until it reaches the pulley']
      ]),
      ex('Example 4.1: the extra height', 'In Example 3.1 the 5 kg particle starts 1.2 m above the floor. Find (a) its speed when it hits the floor, (b) the time taken, (c) the greatest height reached by the 3 kg particle above its starting point (it does not reach the pulley).',
        ['(a) Stage 1: u = 0, a = 2.45, s = 1.2. v² = 2 × 2.45 × 1.2 = 5.88, v = 2.42 m s⁻¹', '(b) s = ½at²: 1.2 = 1.225t², t = 0.990 s',
          '(c) The 3 kg particle has also risen 1.2 m and is moving up at 2.42 m s⁻¹ when the string goes slack.', 'Stage 2 (up +): u² = 5.88, v = 0, a = −9.8: s = 5.88/19.6 = 0.3 m', 'Greatest height above start = 1.2 + 0.3 = 1.5 m'],
        '2.42 m s⁻¹; 0.990 s; 1.5 m'),
      ex('Example 4.2: table particle after the string goes slack', 'In Example 3.2 the 2 kg particle starts 0.6 m above the floor and the 4 kg particle is 1.5 m from the pulley. Find the time for the 4 kg particle to reach the pulley.',
        ['Stage 1: a = 3.27 (exactly g/3), s = 0.6. v² = 2(g/3)(0.6) = 3.92, v = 1.98 m s⁻¹; t₁ = v/a = 0.606 s', 'Stage 2: the table is smooth and the string is slack, so no horizontal force: constant speed 1.98 m s⁻¹', 'Remaining distance 1.5 − 0.6 = 0.9 m: t₂ = 0.9/1.98 = 0.455 s', 'Total 1.06 s'],
        '1.06 s'),
      mistake('Keeping the stage 1 acceleration after the string goes slack. Once T = 0, the forces change, so the acceleration changes.'),
      problem('The string breaks or goes slack in the same way when "the string is cut" or "a particle is removed". Ask: which forces are still acting on each particle now?'),
      exercise('Exercise C · Pulleys and slack strings', [
        q('Particles of 6 kg and 4 kg hang over a smooth pulley. Find the acceleration, the tension and the force on the pulley.', ['1.96 m s⁻²', '47.0 N', '94.1 N']),
        q('A 5 kg particle on a smooth table is connected over a smooth pulley at the edge to a 3 kg hanging particle. Find the acceleration and tension.', ['3.68 m s⁻²', '18.4 N']),
        q('As in the previous question, but with a resistance of 6 N on the table particle.', ['2.93 m s⁻²', '20.6 N']),
        q('Particles of 2 kg and m kg (m > 2) hang over a smooth pulley and accelerate at g/5. Find m.', 'm = 3', undefined, 'P'),
        q('Particles of 7 kg and 3 kg hang over a smooth pulley. The 7 kg particle is 0.8 m above the floor when released from rest. Find the greatest height the 3 kg particle rises above its starting point.', ['a = 3.92; v² = 6.272 when the 7 kg hits the floor', 'Extra rise 6.272/19.6 = 0.32 m; total 1.12 m'], undefined, 'P'),
        q('In a pulley question, say where in your working you use (a) "light", (b) "inextensible", (c) "smooth pulley".', ['(a) and (c): the same T acts on both particles', '(b): both particles have the same size of acceleration'], undefined, 'E')
      ]),

      h('Exam questions'),
      exam('Particle A, of mass 3 kg, rests on a smooth horizontal table. It is attached to one end of a light inextensible string which passes over a small smooth pulley at the edge of the table. Particle B, of mass 2 kg, hangs freely from the other end, 0.6 m above the floor. A is 1.5 m from the pulley. The system is released from rest.\n(a) Find the acceleration of A and the tension in the string. [5]\n(b) Find the speed of B as it hits the floor. [2]\n(c) Find the time from release until A reaches the pulley. [4]\n(d) State where in your working you used the fact that the table is smooth. [1]', 12,
        ['(a) A: T = 3a (M1 A1)', '(a) B: 2g − T = 2a (M1 A1)', '(a) a = 3.92 m s⁻², T = 11.8 N (A1)', '(b) v² = 2 × 3.92 × 0.6 (M1)', '(b) v = 2.17 m s⁻¹ (A1)',
          '(c) t₁ = 2.17/3.92 = 0.553 s (B1)', '(c) After B lands, A moves at constant speed (M1)', '(c) t₂ = 0.9/2.17 = 0.415 s (A1)', '(c) total 0.968 s (A1)', '(d) No friction on A, so A moves at constant speed once the string is slack (or: only T acts horizontally on A) (B1)'],
        'In (c), say why A moves at constant speed: the string is slack and the table is smooth, so there is no horizontal force.',
        ['(a) Add: 2g = 5a, a = 3.92; T = 3 × 3.92 = 11.76 N', '(b) v = √4.704 = 2.17 m s⁻¹', '(c) 0.553 + 0.9/2.169 = 0.553 + 0.415 = 0.968 s']),
      exam('A car of mass 900 kg tows a trailer of mass 300 kg along a straight horizontal road using a light rigid tow bar. The engine gives a driving force of 2400 N. The resistances to motion are 200 N on the car and 100 N on the trailer.\n(a) Find the acceleration. [2]\n(b) Find the tension in the tow bar. [3]\nThe car later brakes. The driving force is replaced by a braking force of F N on the car; the resistances are unchanged. The tow bar is now in thrust with magnitude 400 N.\n(c) Find F. [4]', 9,
        ['(a) 2400 − 300 = 1200a (M1)', '(a) a = 1.75 m s⁻² (A1)', '(b) Trailer: T − 100 = 300 × 1.75 (M1 A1)', '(b) T = 625 N (A1)',
          '(c) Trailer: −400 − 100 = 300a (M1)', '(c) a = −5/3 m s⁻² (A1)', '(c) Whole system: −F − 300 = 1200 × (−5/3) (M1)', '(c) F = 1700 N (A1)'],
        'For (c), start with the trailer: it has only two horizontal forces, so you can find a without knowing F.'),
      exam('Particles P, of mass 4 kg, and Q, of mass m kg (m < 4), are attached to the ends of a light inextensible string passing over a smooth fixed pulley. The system is released from rest with the string taut. P descends 1.5 m in 1.25 s.\n(a) Find the acceleration of P. [2]\n(b) Find the tension in the string. [3]\n(c) Find m. [3]\n(d) Find the magnitude of the force exerted by the string on the pulley. [2]', 10,
        ['(a) 1.5 = ½a(1.25)² (M1)', '(a) a = 1.92 m s⁻² (A1)', '(b) P: 4g − T = 4a (M1 A1)', '(b) T = 31.5 N (A1)', '(c) Q: T − mg = ma (M1 A1)', '(c) m = 31.52/11.72 = 2.69 (A1)', '(d) 2T (M1)', '(d) 63.0 N (A1)'],
        'Use exact values (a = 1.92, T = 31.52) in later parts, then round at the end.'),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('A particle of mass 0.4 kg falls from rest through 20 m in 2.5 s against a constant air resistance. Find the resistance.', 'a = 6.4 m s⁻²; resistance = 0.4(9.8 − 6.4) = 1.36 N'),
        q('A lift accelerates upwards from rest at 2 m s⁻² for 3 s, then moves at constant speed. A 70 kg man is inside. Find the reaction on him in each stage.', ['826 N', '686 N']),
        q('A 3 kg particle on a smooth table is joined over a pulley at the edge to a 1 kg hanging particle. When the system has moved 0.5 m from rest, the string breaks. Find the speed of the 3 kg particle when it has moved a further 0.4 m along the table.', 'a = 2.45, v = 1.57 m s⁻¹; it continues at constant speed, 1.57 m s⁻¹'),
        q('A car of mass 1500 kg tows a caravan of mass 1000 kg along a horizontal road. The tension in the tow bar is 1200 N, the caravan\'s resistance is 450 N and the car\'s resistance is 600 N. Find the acceleration and the driving force.', ['a = 0.75 m s⁻²', 'Driving force = 2500 × 0.75 + 1050 = 2925 N'], undefined, 'P'),
        q('Particles of mass 3m and m hang over a smooth pulley. Show that the acceleration is g/2 and the tension is 3mg/2, whatever the value of m.', '3mg − T = 3ma, T − mg = ma ⇒ 2mg = 4ma ⇒ a = g/2, T = 3mg/2', undefined, 'P'),
        q('In Example 4.1, the 3 kg particle eventually falls back and the string becomes taut again. Explain why the model predicts a jerk at that moment, and one reason the model is unrealistic.', ['The 3 kg particle is falling at 2.42 m s⁻¹ while the 5 kg rests on the floor, so the string tightens suddenly (an impulse)', 'Real strings stretch; the pulley has mass/friction; air resistance'], undefined, 'E')
      ]),
      stretch('Pulleys on slopes and the force on a pulley', [
        p('With a particle on a smooth inclined plane, resolve its weight: mg sin θ acts down the slope, and mg cos θ is balanced by the normal reaction. Then write F = ma along the slope.'),
        ex('Stretch example', 'A 4 kg particle on a smooth plane inclined at 30° is joined by a light inextensible string, over a smooth pulley at the top of the plane, to a 3 kg particle hanging freely. Find the acceleration, the tension, and the force on the pulley.',
          ['Hanging 3 kg (down +): 3g − T = 3a', '4 kg (up the slope +): T − 4g sin 30° = 4a, i.e. T − 2g = 4a', 'Add: g = 7a, a = 1.4 m s⁻²; T = 3(9.8 − 1.4) = 25.2 N',
            'The two strands make 60° with each other (one vertical, one along the slope at 30° below the horizontal).', 'Resultant on the pulley = 2T cos 30° = 43.6 N, along the bisector of the angle between the strands'],
          'a = 1.4 m s⁻²; T = 25.2 N; 43.6 N'),
        link('Friction on slopes (F ≤ μR) and resolving in two directions are in the Year 2 lesson on forces and friction.')
      ])
    ],
    summary: [
      'Draw a force diagram for each particle: weight, reaction, tension, friction or resistance, driving force',
      'F = ma with F the resultant in the direction of a; perpendicular forces balance',
      'Lifts: R − mg = ma (up +). The sign of a follows the acceleration, not the motion',
      'Connected in a line: whole system for a (tension cancels), one part for T; negative T in a rod = thrust',
      'Pulleys: F = ma for each particle in its own direction, same T (light, smooth) and same a (inextensible)',
      'Hanging over one pulley: force on pulley = 2T',
      'String slack (particle hits floor): T = 0, so the other particle moves under gravity or at constant speed'
    ],
    checks: [
      mcq('lc-fm-1', T, 1, 'Which modelling assumption means two particles joined by a string have the same size of acceleration?', ['The string is inextensible', 'The string is light', 'The pulley is smooth', 'The particles are small'], 'Inextensible: if one moves 1 m, so does the other.')
    ],
    quiz: [
      num('lq-fm-1', T, 1, 'A 60 kg woman in a lift accelerating upwards at 1.5 m s⁻². Reaction from the floor (N)?', 678, 0.5, 'R = 60(9.8 + 1.5).', 'N'),
      num('lq-fm-2', T, 2, 'Car 1200 kg, trailer 400 kg, driving force 2400 N, resistances 400 N and 200 N. Tension in the tow bar (N)?', 650, 0.5, 'a = 1.125; T = 200 + 400 × 1.125.', 'N'),
      num('lq-fm-3', T, 2, 'Particles of 5 kg and 3 kg over a smooth pulley. Acceleration (m s⁻²)?', 2.45, 0.005, '2g = 8a.', 'm s⁻²'),
      num('lq-fm-4', T, 2, 'For those particles, force on the pulley (N)?', 73.5, 0.1, 'T = 36.75; 2T = 73.5.', 'N'),
      mcq('lq-fm-5', T, 2, 'A falling particle hits the floor and the string goes slack. The other (hanging, rising) particle then…', ['keeps rising, decelerating at g, then falls', 'stops immediately', 'keeps the same acceleration', 'moves at constant speed'], 'Only its weight acts, so a = g downwards.'),
      mcq('lq-fm-6', T, 2, 'When a car towing a trailer brakes, the tow bar force came out as T = −700 N. This means…', ['a thrust of 700 N', 'a tension of 700 N', 'the tow bar has broken', 'an error: T cannot be negative'], 'A rod can push: negative tension means thrust.'),
      num('lq-fm-7', T, 3, '5 kg and 3 kg over a pulley; the 5 kg starts 1.2 m above the floor. Greatest height (m) the 3 kg rises above its start?', 1.5, 0.01, '1.2 m while taut, then 5.88/19.6 = 0.3 m under gravity.', 'm'),
      short('lq-fm-8', T, 2, 'Explain why you cannot treat two particles over a pulley as a single particle of total mass with F = ma along one line, the way you can with a car and trailer.', ['They move in different directions (one up, one down / one across)', 'Their weights act in different directions relative to their motion, so write F = ma for each separately'], 'Separate equations, each in its own direction of motion.', 2)
    ]
  }
]
