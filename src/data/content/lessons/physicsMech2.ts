import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7408 sections 3.4.1.6 to 3.4.2.2: momentum, work/energy/power, conservation of energy, bulk properties of solids,
// the Young modulus (with RP4). g = 9.81 m s⁻². All numbers checked with Python.

const T6 = 'physics-mechmat-6', T7 = 'physics-mechmat-7', T8 = 'physics-mechmat-8', T9 = 'physics-mechmat-9', T10 = 'physics-mechmat-10'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const collisionPic = svg(660, 190, [
  lbl(20, 22, 'Before', col.gold, 'start', 11.5),
  box(40, 40, 80, 40, '2.0 kg', { color: col.blue }), arrow(124, 60, 184, 60, { color: col.blue }), lbl(154, 52, '3.0 m s⁻¹', col.blue, 'middle', 10),
  box(250, 40, 60, 40, '1.0 kg', { color: col.purple }), lbl(280, 96, 'at rest', col.purple, 'middle', 10),
  lbl(20, 132, 'After (stuck together)', col.gold, 'start', 11.5),
  box(150, 145, 140, 40, '3.0 kg', { color: col.green }), arrow(294, 165, 354, 165, { color: col.green }), lbl(324, 157, '2.0 m s⁻¹', col.green, 'middle', 10),
  lbl(400, 50, 'Momentum before = 2.0 × 3.0 = 6.0 N s', undefined, 'start', 10.5),
  lbl(400, 72, 'Momentum after = 3.0 × v = 6.0, v = 2.0 m s⁻¹', undefined, 'start', 10.5),
  lbl(400, 106, 'KE before = ½(2.0)(3.0)² = 9.0 J', col.rose, 'start', 10.5),
  lbl(400, 128, 'KE after = ½(3.0)(2.0)² = 6.0 J', col.rose, 'start', 10.5),
  lbl(400, 156, 'KE lost: inelastic collision', col.gold, 'start', 11),
  lbl(400, 174, '(momentum is still conserved)', undefined, 'start', 10)
].join(''))

const impulsePic = (() => {
  const X = (t: number) => 60 + t * 6000, Y = (F: number) => 170 - F * 0.33
  return svg(660, 200, [
    arrow(60, 170, 420, 170, { width: 1.2, opacity: 0.6 }), arrow(60, 170, 60, 20, { width: 1.2, opacity: 0.6 }),
    lbl(420, 186, 't / s', undefined, 'end', 10), lbl(66, 24, 'F / N', undefined, 'start', 10),
    `<path d="M ${X(0)} 170 L ${X(0.025)} ${Y(400)} L ${X(0.05)} 170 Z" fill="${col.green}" fill-opacity=".2" stroke="${col.green}" stroke-width="2"/>`,
    lbl(X(0.025), Y(400) - 6, '400 N peak', col.green, 'middle', 10), lbl(X(0.05), 186, '0.050', undefined, 'middle', 10),
    lbl(X(0.025), 150, 'area = impulse', col.gold, 'middle', 10.5),
    lbl(450, 50, 'Impulse = FΔt = Δ(mv)', col.gold, 'start', 11.5),
    lbl(450, 76, 'Area = ½ × 0.050 × 400', undefined, 'start', 10.5), lbl(450, 94, '= 10 N s', undefined, 'start', 10.5),
    lbl(450, 128, 'Same impulse spread over', undefined, 'start', 10), lbl(450, 142, 'a longer time means a', undefined, 'start', 10), lbl(450, 156, 'smaller peak force:', undefined, 'start', 10), lbl(450, 170, 'airbags, crumple zones.', undefined, 'start', 10)
  ].join(''))
})()

const coasterPic = (() => {
  let d = 'M 40 50'
  for (let i = 1; i <= 100; i++) { const x = 40 + i * 4, y = 50 + 130 * (1 - Math.cos(Math.PI * Math.min(i, 50) / 50)) / 2 - (i > 50 ? 70 * (1 - Math.cos(Math.PI * (i - 50) / 50)) / 2 : 0); d += ` L ${x} ${y.toFixed(1)}` }
  return svg(660, 210, [
    path(d, { color: col.blue, width: 2.2 }), line(30, 180, 460, 180, { opacity: 0.4 }),
    circle(40, 44, 6, { color: col.gold, fill: col.gold }), lbl(48, 34, 'A: 30 m up, 2.0 m s⁻¹', col.gold, 'start', 10),
    circle(240, 174, 6, { color: col.green, fill: col.green }), lbl(240, 198, 'B: bottom, 24.3 m s⁻¹', col.green, 'middle', 10),
    line(20, 50, 20, 180, { dash: '3 3', opacity: 0.5 }), lbl(24, 118, '30 m', undefined, 'start', 10),
    lbl(480, 50, 'Ignoring friction:', col.gold, 'start', 11),
    lbl(480, 74, 'loss of GPE = gain of KE', undefined, 'start', 10.5),
    lbl(480, 98, 'mgΔh = ½mv² − ½mu²', undefined, 'start', 10.5),
    lbl(480, 122, 'v² = u² + 2gΔh', undefined, 'start', 10.5),
    lbl(480, 146, 'v = √(4 + 588.6) = 24.3 m s⁻¹', col.green, 'start', 10.5),
    lbl(480, 176, 'Mass cancels: every car', undefined, 'start', 10), lbl(480, 190, 'reaches the same speed.', undefined, 'start', 10)
  ].join(''))
})()

const hookePic = (() => {
  const X = (e: number) => 60 + e * 30, Y = (F: number) => 180 - F * 1.4
  return svg(660, 210, [
    arrow(60, 180, 420, 180, { width: 1.2, opacity: 0.6 }), arrow(60, 180, 60, 20, { width: 1.2, opacity: 0.6 }),
    lbl(420, 196, 'extension ΔL', undefined, 'end', 10), lbl(66, 24, 'force F', undefined, 'start', 10),
    `<path d="M ${X(0)} ${Y(0)} L ${X(4)} ${Y(80)} L ${X(4)} ${Y(0)} Z" fill="${col.green}" fill-opacity=".18"/>`,
    path(`M ${X(0)} ${Y(0)} L ${X(4)} ${Y(80)} Q ${X(5)} ${Y(96)} ${X(7)} ${Y(100)} L ${X(10)} ${Y(104)}`, { color: col.blue, width: 2.2 }),
    path(`M ${X(10)} ${Y(104)} L ${X(4.8)} ${Y(0)}`, { color: col.rose, dash: '5 4' }),
    circle(X(4), Y(80), 4, { color: col.gold, fill: col.gold }), lbl(X(4) - 6, Y(80) - 8, 'limit of proportionality', col.gold, 'end', 10),
    circle(X(5), Y(93), 4, { color: col.purple, fill: col.purple }), lbl(X(5) + 6, Y(93) - 12, 'elastic limit', col.purple, 'start', 10),
    lbl(X(2.6), Y(14), 'area = ½FΔL', col.green, 'middle', 10), lbl(X(2.6), Y(4), '(elastic strain energy)', col.green, 'middle', 9.5),
    lbl(X(8), Y(60), 'unloading after', col.rose, 'start', 10), lbl(X(8), Y(50), 'plastic deformation:', col.rose, 'start', 10), lbl(X(8), Y(40), 'permanent extension', col.rose, 'start', 10),
    lbl(450, 60, 'Hooke\'s law region:', col.blue, 'start', 11), lbl(450, 82, 'F = kΔL', undefined, 'start', 11), lbl(450, 104, 'k = gradient (N m⁻¹)', undefined, 'start', 10.5),
    lbl(450, 140, 'Beyond the elastic limit', undefined, 'start', 10), lbl(450, 154, 'the material does not return', undefined, 'start', 10), lbl(450, 168, 'to its original length.', undefined, 'start', 10)
  ].join(''))
})()

const stressStrain = (() => {
  const X = (e: number) => 60 + e * 1500, Y = (s: number) => 180 - s * 0.28
  return svg(660, 210, [
    arrow(60, 180, 400, 180, { width: 1.2, opacity: 0.6 }), arrow(60, 180, 60, 20, { width: 1.2, opacity: 0.6 }),
    lbl(400, 196, 'strain', undefined, 'end', 10), lbl(66, 24, 'stress / MPa', undefined, 'start', 10),
    path(`M ${X(0)} ${Y(0)} L ${X(0.0015)} ${Y(300)} Q ${X(0.004)} ${Y(360)} ${X(0.08)} ${Y(420)} Q ${X(0.15)} ${Y(440)} ${X(0.2)} ${Y(400)}`, { color: col.blue, width: 2.2 }),
    lbl(X(0.2) - 2, Y(400) + 16, 'ductile (copper)', col.blue, 'end', 10),
    path(`M ${X(0)} ${Y(0)} L ${X(0.002)} ${Y(500)}`, { color: col.rose, width: 2.2 }), circle(X(0.002), Y(500), 4, { color: col.rose, fill: col.rose }),
    lbl(X(0.002) + 8, Y(500), 'brittle (glass): breaks', col.rose, 'start', 10), lbl(X(0.002) + 8, Y(500) + 14, 'with no plastic region', col.rose, 'start', 10),
    lbl(X(0.15), Y(440) - 8, 'UTS', col.gold, 'middle', 10),
    lbl(430, 60, 'E = stress / strain', col.gold, 'start', 12), lbl(430, 84, '= gradient of the straight part', undefined, 'start', 10.5),
    lbl(430, 116, 'stress = F / A   (Pa)', undefined, 'start', 10.5), lbl(430, 136, 'strain = ΔL / L   (no unit)', undefined, 'start', 10.5),
    lbl(430, 168, 'Area under = energy per m³', undefined, 'start', 10)
  ].join(''))
})()

const rp4Pic = svg(660, 170, [
  line(30, 60, 470, 60, { width: 2 }), `<rect x="20" y="40" width="14" height="40" fill="currentColor" fill-opacity=".4"/>`,
  circle(480, 68, 10, { color: col.faint }), line(490, 68, 490, 120), box(475, 120, 30, 30, 'F', { color: col.gold }),
  line(330, 52, 330, 68, { color: col.rose, width: 3 }), lbl(330, 44, 'marker', col.rose, 'middle', 10),
  `<rect x="300" y="72" width="140" height="10" fill="${col.blue}" fill-opacity=".25" stroke="${col.blue}"/>`, lbl(370, 98, 'fixed ruler', col.blue, 'middle', 10),
  lbl(180, 52, 'long thin wire (≈ 2 m): original length L to the marker', undefined, 'middle', 10),
  lbl(560, 50, 'Micrometer: d at', undefined, 'start', 10), lbl(560, 64, 'several points', undefined, 'start', 10),
  lbl(560, 96, 'Add masses, read', undefined, 'start', 10), lbl(560, 110, 'ΔL each time', undefined, 'start', 10),
  lbl(250, 140, 'Plot F against ΔL: gradient = EA / L, so E = gradient × L / A', col.gold, 'middle', 11)
].join(''))

export const physicsMech2Lessons: Lesson[] = [
  {
    id: 'l-phys-momentum', topicId: T6, subject: 'physics', title: 'Momentum, impulse and collisions', minutes: 40, mode: 'revise',
    intro: 'Momentum is mass × velocity, and in a closed system it is always conserved. This lesson covers conservation in collisions and explosions, elastic and inelastic collisions, force as rate of change of momentum, impulse as the area under a force–time graph, and why safety features lengthen impact times.',
    blocks: [
      spec('Momentum = mass × velocity; conservation of linear momentum; principle applied quantitatively to problems in one dimension (3.4.1.6)', 'Force as the rate of change of momentum, F = Δ(mv)/Δt; impulse = change in momentum, FΔt = Δ(mv), where F is constant; significance of area under a force–time graph', 'Quantitative questions may be set on forces that vary with time; impact forces are related to contact times (e.g. kicking a football, crumple zones, packaging)', 'Elastic and inelastic collisions; explosions; appreciation of momentum conservation issues in the context of ethical transport design'),
      keyterms([['Momentum p', 'Mass × velocity (kg m s⁻¹ or N s); a vector.'], ['Conservation of momentum', 'In a closed system (no external forces), total momentum before = total momentum after.'], ['Impulse', 'Force × time (FΔt) = change in momentum.'], ['Elastic collision', 'Kinetic energy is conserved as well as momentum.'], ['Inelastic collision', 'Some kinetic energy is transferred to other forms (heat, sound, deformation).']]),
      prior(['Momentum of 2 kg at 3 m s⁻¹', '6 kg m s⁻¹'], ['KE formula', '½mv²'], ['Newton\'s third law', 'Equal and opposite forces on different objects']),
      h('Skill 1: conservation of momentum'),
      diagram(collisionPic, 'Two trolleys collide and stick together.'),
      p('**Why momentum is conserved:** during a collision, A pushes B and B pushes A with equal and opposite forces (Newton\'s third law) for exactly the same time. So A gains as much momentum one way as B gains the other way. The total cannot change unless an external force acts.'),
      ex('Example 1.1', 'A 2.0 kg trolley at 3.0 m s⁻¹ hits a stationary 1.0 kg trolley and they stick together. Find their final velocity and decide whether the collision is elastic.',
        ['Before: 2.0 × 3.0 + 0 = 6.0 kg m s⁻¹', 'After: 3.0v = 6.0, v = 2.0 m s⁻¹', 'KE before = 9.0 J, KE after = 6.0 J', 'KE is lost, so inelastic'],
        '2.0 m s⁻¹; inelastic (3.0 J transferred)'),
      ex('Example 1.2: explosion', 'Two ice skaters, 60 kg and 40 kg, stand at rest and push apart. The 40 kg skater moves off at 1.5 m s⁻¹. Find the velocity of the other.',
        ['Total momentum before = 0', '0 = 40(1.5) + 60v', 'v = −1.0 m s⁻¹'],
        '1.0 m s⁻¹ in the opposite direction'),
      mistake('Momentum is a vector. Choose a positive direction and give velocities in the other direction a minus sign; otherwise explosion and head-on collision answers come out wrong.'),
      tryIt(num('lpmom2-1', T6, 2, 'A 0.50 kg ball at 4.0 m s⁻¹ hits a stationary 1.5 kg ball and stops. Speed (m s⁻¹, 2 s.f.) of the 1.5 kg ball?', 1.3, 0.05, '2.0 = 1.5v.')),
      h('Skill 2: force and impulse'),
      f('F = Δ(mv)/Δt        impulse = FΔt = Δ(mv)'),
      ex('Example 2.1', 'A 0.15 kg cricket ball arrives at 30 m s⁻¹ and is hit straight back at 40 m s⁻¹. Contact lasts 2.0 ms. Find the impulse and the average force.',
        ['Take the return direction positive: change = 0.15(40) − 0.15(−30) = 10.5 N s', 'F = 10.5 / 0.0020'],
        '10.5 N s; 5250 N'),
      mistake('When an object reverses, the change in velocity is the sum of the speeds (40 + 30 = 70), not the difference.'),
      diagram(impulsePic, 'The area under a force–time graph is the impulse.'),
      p('**Why airbags and crumple zones save lives:** in a crash, a passenger\'s change in momentum is fixed (from their speed down to zero). Since FΔt = Δp, making the stopping time Δt longer makes the force F smaller. A 70 kg passenger stopping from 15 m s⁻¹ in 0.10 s feels 10 500 N; stopping in 0.010 s against a dashboard means 105 000 N. Helmets, packaging, gym mats and bending your knees when landing all work the same way.'),
      ex('Example 2.2: continuous flow', 'A hose fires 2.0 kg of water per second at 10 m s⁻¹ horizontally at a wall, where it stops. Find the force on the wall.',
        ['Each second, momentum lost = 2.0 × 10 = 20 kg m s⁻¹', 'F = Δp/Δt = 20/1'],
        '20 N'),
      h('Skill 3: elastic or inelastic?'),
      p('Momentum is conserved in every collision without external forces. Kinetic energy is conserved only in elastic collisions (approximately: snooker balls, gas molecules). In real collisions some KE becomes heat, sound and deformation. A perfectly inelastic collision is one where the objects stick together, which loses the most KE possible while conserving momentum. An explosion is the reverse: KE increases, from stored chemical or elastic energy.'),
      exercise('Exercise A · Momentum', [
        q('A 1200 kg car at 15 m s⁻¹ rear-ends a stationary 800 kg car and they lock together. Find their speed.', '9.0 m s⁻¹'),
        q('A 5.0 kg gun fires a 0.020 kg bullet at 400 m s⁻¹. Find the recoil velocity.', '1.6 m s⁻¹ backwards'),
        q('A 0.45 kg football is kicked from rest to 25 m s⁻¹ with a contact time of 8.0 ms. Find the average force.', '1410 N', undefined, 'P'),
        q('A 1.0 kg ball at 4.0 m s⁻¹ hits an identical stationary ball elastically head-on. Show that the first ball stops and the second moves at 4.0 m s⁻¹.', 'Momentum: 4 = v₁ + v₂; KE: 16 = v₁² + v₂²; solutions v₁ = 0, v₂ = 4 satisfy both', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the principle of conservation of momentum. [2]', 2,
        ['Total momentum of a system remains constant / before = after (B1)', 'Provided no external (resultant) force acts / closed system (B1)']),
      exam('Explain, using momentum, why a car with crumple zones is safer in a collision. [3]', 3,
        ['The change in momentum of the car / passengers is the same (B1)', 'Crumple zones increase the time over which the momentum changes (B1)', 'F = Δp/Δt, so the force on the passengers is smaller (B1)']),
      stretch('Rockets', [p('A rocket pushes exhaust gas backwards; by conservation of momentum the rocket gains forward momentum. Thrust = rate of change of momentum of the gas = (mass flow rate) × (exhaust speed). A rocket ejecting 200 kg s⁻¹ at 3000 m s⁻¹ gets 600 kN of thrust. Note this needs no air to push against, which is why rockets work in space.')]),
      link('PMT\'s AQA Physics 3.4 notes on momentum are on the Notes tab.')
    ],
    summary: ['p = mv, a vector', 'Closed system: total momentum conserved in collisions and explosions', 'F = Δ(mv)/Δt; impulse = FΔt = Δp = area under F–t graph', 'Longer contact time → smaller force (crumple zones, airbags)', 'Elastic: KE conserved; inelastic: KE lost; momentum always conserved'],
    checks: [mcq('lc-pmom2-1', T6, 1, 'Impulse is equal to…', ['change in momentum', 'change in kinetic energy', 'force × distance', 'mass × acceleration'], 'FΔt = Δp.')],
    quiz: [
      num('lq-pmom2-1', T6, 2, 'Final speed (m s⁻¹) when 2.0 kg at 3.0 m s⁻¹ sticks to 1.0 kg at rest?', 2, 0, '6.0/3.0.'),
      num('lq-pmom2-2', T6, 2, 'Average force (N) on a 0.15 kg ball reversed from 30 to 40 m s⁻¹ in 2.0 ms?', 5250, 10, '10.5/0.002.'),
      num('lq-pmom2-3', T6, 2, 'Impulse (N s) for a triangular force pulse of peak 400 N lasting 0.050 s?', 10, 0, '½ × 0.05 × 400.'),
      mcq('lq-pmom2-4', T6, 2, 'In an inelastic collision…', ['momentum is conserved but KE is not', 'KE is conserved but momentum is not', 'neither is conserved', 'both are always lost'], 'Momentum always conserved.'),
      short('lq-pmom2-5', T6, 2, 'Explain why bending your knees when landing from a jump reduces the force on your legs.', ['Increases the time taken to stop', 'Same change in momentum, so F = Δp/Δt is smaller'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-workpower', topicId: T7, subject: 'physics', title: 'Work, energy and power, and efficiency', minutes: 35, mode: 'revise',
    intro: 'Work is done when a force moves its point of application. This lesson covers W = Fs cos θ, work as the area under a force–displacement graph, power as the rate of doing work including P = Fv, and efficiency.',
    blocks: [
      spec('Energy transferred, W = Fs cos θ; rate of doing work = rate of energy transfer, P = ΔW/Δt = Fv (3.4.1.7)', 'Quantitative questions may be set on variable forces; significance of the area under a force–displacement graph', 'Efficiency = useful output power / input power; efficiency can be expressed as a percentage'),
      keyterms([['Work done', 'Energy transferred by a force: force × distance moved in the direction of the force (J).'], ['Power', 'Rate of doing work or transferring energy (W = J s⁻¹).'], ['Efficiency', 'Useful output ÷ total input (energy or power).'], ['Joule', 'Work done when a 1 N force moves 1 m in its own direction.']]),
      prior(['cos 90°', '0'], ['Weight of 500 kg', '4905 N'], ['1 kW in W', '1000 W']),
      h('Skill 1: work done'),
      f('W = Fs cos θ   (θ between the force and the displacement)'),
      p('**Why cos θ:** only the component of the force along the direction of motion transfers energy. A force at 90° to the motion does no work, which is why gravity does no work on a satellite in a circular orbit and the normal reaction does no work on a box sliding along the floor.'),
      ex('Example 1.1', 'A sledge is pulled 20 m along flat ground by a rope at 30° to the horizontal with a tension of 50 N. Find the work done.',
        ['W = 50 × 20 × cos 30°'],
        '866 J'),
      ex('Example 1.2: variable force', 'A spring is stretched by 0.12 m. The force rises steadily from 0 to 3.0 N. Find the work done.',
        ['Work = area under the F–s graph = triangle', '½ × 0.12 × 3.0'],
        '0.18 J'),
      tryIt(num('lpwk-1', T7, 1, 'Work (J) to lift a 2.0 kg book 1.5 m vertically (g = 9.81)?', 29.4, 0.1, 'mg × h.')),
      h('Skill 2: power'),
      f('P = ΔW / Δt        P = Fv'),
      p('**Where P = Fv comes from:** P = W/t = Fs/t, and s/t = v. So a force F moving at velocity v delivers power Fv. At constant speed the driving force equals the resistive forces, so the engine\'s power equals resistance × speed.'),
      ex('Example 2.1', 'A car travels at a steady 30 m s⁻¹ against total resistive forces of 600 N. Find the output power of the engine.',
        ['Constant speed: driving force = 600 N', 'P = Fv = 600 × 30'],
        '18 kW'),
      ex('Example 2.2', 'A lift of mass 500 kg is raised 20 m at constant speed in 25 s. Find the useful power.',
        ['Work = mgh = 500 × 9.81 × 20 = 98 100 J', 'P = 98 100 / 25'],
        '3.92 kW'),
      mistake('Power is the rate of doing work, not the amount of work. Two cranes lifting the same load to the same height do the same work; the faster one has the higher power.'),
      h('Skill 3: efficiency'),
      f('efficiency = useful output / total input  (× 100%)'),
      ex('Example 3.1', 'The motor for the lift in Example 2.2 takes 5.0 kW from the supply. Find its efficiency and the wasted power.',
        ['Efficiency = 3.92/5.0 = 0.78 = 78%', 'Wasted = 5.0 − 3.92 = 1.08 kW (heat in the motor, friction, sound)'],
        '78%; about 1.1 kW wasted'),
      p('**Why efficiency is always below 100%:** whenever energy is transferred, some is dissipated as heat through friction and electrical resistance. It is not destroyed (conservation of energy), but it spreads into the surroundings where it is no longer useful.'),
      exercise('Exercise B · Work and power', [
        q('A 60 kg student runs up 4.0 m of stairs in 5.0 s. Find their useful power.', '471 W'),
        q('A boat\'s engine produces 120 kW at a top speed of 15 m s⁻¹. Find the resistive force.', '8.0 kN'),
        q('A crate is pushed 8.0 m up a ramp with a 200 N force along the ramp; it rises 1.5 m. Its weight is 900 N. Find the efficiency of the process.', 'Useful = 900 × 1.5 = 1350 J; input = 1600 J; 84%', undefined, 'P'),
        q('A force–extension graph for a rubber band is curved. Describe how you would find the work done stretching it.', 'Find the area under the curve by counting squares (or trapezia); each square represents (force unit × extension unit) joules', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Show that power = force × velocity. [2]', 2,
        ['P = W/t and W = Fs (B1)', 'P = Fs/t = Fv since v = s/t (B1)']),
      exam('A cyclist travelling at a constant 8.0 m s⁻¹ produces a power of 240 W. Of this, 40 W is wasted in the bike\'s mechanism. Calculate the resistive force on the bike and the efficiency of the bike. [3]', 3,
        ['Useful power = 200 W (C1)', 'F = P/v = 200/8.0 = 25 N (A1)', 'Efficiency = 200/240 = 83% (B1)']),
      stretch('Power and top speed', [p('Air resistance is roughly proportional to v², so the power needed to beat it is roughly proportional to v³ (P = Fv). Doubling a car\'s top speed would need eight times the power. That is why top speeds rise only slowly as engines get more powerful, and why motorway speed has such an effect on fuel use.')]),
      link('PMT\'s AQA Physics 3.4 notes on work, energy and power are on the Notes tab.')
    ],
    summary: ['W = Fs cos θ; no work if the force is perpendicular to motion', 'Area under F–s graph = work done', 'P = W/t = Fv', 'At constant speed, driving force = resistive force', 'Efficiency = useful output / input'],
    checks: [mcq('lc-pwk-1', T7, 1, 'The unit of power is…', ['W', 'J', 'N m', 'N s'], 'J s⁻¹.')],
    quiz: [
      num('lq-pwk-1', T7, 2, 'Work (J) pulling a sledge 20 m with 50 N at 30° to the horizontal?', 866, 1, '50 × 20 × cos 30°.'),
      num('lq-pwk-2', T7, 2, 'Engine power (kW) at a steady 30 m s⁻¹ against 600 N?', 18, 0, 'P = Fv.'),
      num('lq-pwk-3', T7, 2, 'Efficiency (%) of a motor giving 3.9 kW from 5.0 kW?', 78, 0.5, '3.9/5.0.'),
      mcq('lq-pwk-4', T7, 2, 'The normal reaction on a box sliding along a floor does…', ['no work', 'positive work', 'negative work', 'work equal to friction'], 'It is perpendicular to the motion.'),
      short('lq-pwk-5', T7, 2, 'Explain why a car at constant speed still needs engine power.', ['There are resistive forces (drag, friction)', 'The engine must do work against them at a rate P = Fv'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-energycons', topicId: T8, subject: 'physics', title: 'Conservation of energy: kinetic and gravitational potential energy', minutes: 35, mode: 'revise',
    intro: 'Energy cannot be created or destroyed, only transferred. This lesson covers kinetic energy ½mv², gravitational potential energy mgΔh, exchanges between them for falling objects, pendulums and roller coasters, and how to include work done against friction.',
    blocks: [
      spec('Principle of conservation of energy; ΔEp = mgΔh and Ek = ½mv² (3.4.1.8)', 'Quantitative and qualitative application of energy conservation to examples involving gravitational potential energy, kinetic energy, and work done against resistive forces'),
      keyterms([['Conservation of energy', 'In a closed system the total energy is constant; it is transferred between stores, never created or destroyed.'], ['Kinetic energy', '½mv², energy due to motion.'], ['Gravitational potential energy', 'mgΔh near the Earth\'s surface, energy due to position in a gravitational field.'], ['Dissipation', 'Energy spreading into the surroundings, usually as heat, so it is no longer useful.']]),
      prior(['KE of 2 kg at 3 m s⁻¹', '9 J'], ['GPE gained lifting 1 kg by 1 m', '9.81 J'], ['√(2 × 9.81 × 5)', '9.90']),
      h('Skill 1: KE and GPE exchanges'),
      f('Eₖ = ½mv²        ΔEₚ = mgΔh'),
      p('**Where ½mv² comes from:** accelerate a mass from rest with a constant force F over distance s: work done = Fs = mas, and from suvat v² = 2as, so Fs = ½mv². The work done becomes kinetic energy.'),
      ex('Example 1.1', 'A ball is dropped from 5.0 m. Ignoring air resistance, find its speed just before landing.',
        ['GPE lost = KE gained: mgh = ½mv²', 'm cancels: v = √(2gh) = √(2 × 9.81 × 5.0)'],
        '9.90 m s⁻¹'),
      diagram(coasterPic, 'A roller coaster car loses 30 m of height.'),
      ex('Example 1.2: roller coaster', 'A car passes point A, 30 m above the bottom, at 2.0 m s⁻¹. Ignoring friction, find its speed at the bottom.',
        ['½mv² = ½mu² + mgΔh', 'v² = 2.0² + 2 × 9.81 × 30 = 592.6'],
        '24.3 m s⁻¹'),
      ex('Example 1.3: pendulum', 'A pendulum bob is released from rest 0.20 m above its lowest point. Find its speed at the bottom.',
        ['v = √(2 × 9.81 × 0.20)'],
        '1.98 m s⁻¹'),
      tip('If the question gives no mass, it probably cancels. Write mgh = ½mv² and divide through by m before substituting.'),
      tryIt(num('lpcons-1', T8, 2, 'Speed (m s⁻¹, 3 s.f.) after falling 2.0 m from rest?', 6.26, 0.02, 'v = √(2 × 9.81 × 2.0).')),
      h('Skill 2: including resistive forces'),
      f('GPE lost = KE gained + work done against friction'),
      ex('Example 2.1', 'A 25 kg sledge starts from rest and slides 40 m down a slope, dropping 8.0 m in height. Its speed at the bottom is 10 m s⁻¹. Find the work done against friction and the average frictional force.',
        ['GPE lost = 25 × 9.81 × 8.0 = 1962 J', 'KE gained = ½ × 25 × 10² = 1250 J', 'Work against friction = 1962 − 1250 = 712 J', 'Average friction = 712 / 40 (distance along the slope)'],
        '712 J; 17.8 N'),
      mistake('Work done against friction uses the distance travelled along the surface (40 m), not the vertical drop (8 m).'),
      p('**Where the "lost" energy goes:** the 712 J is not destroyed. It heats the runners and the snow and makes sound. Total energy is still conserved; it has just been dissipated into less useful stores.'),
      exercise('Exercise C · Conservation of energy', [
        q('A 0.50 kg ball is thrown up at 12 m s⁻¹. Find its maximum height using energy.', '7.34 m'),
        q('A skier of mass 70 kg starts at rest and descends 50 m vertically, reaching 25 m s⁻¹. Find the energy dissipated.', '34 335 − 21 875 = 12 460 J ≈ 12.5 kJ'),
        q('A 2.0 kg trolley rolls down a 0.40 m high ramp and then travels 3.0 m along a flat floor against a constant 1.5 N friction. Find its speed at the end of the floor (start from rest).', 'GPE 7.85 J − 4.5 J = 3.35 J; v = 1.83 m s⁻¹', undefined, 'P'),
        q('Explain why a roller coaster\'s first hill must be the highest.', 'Energy is dissipated by friction throughout; the car can never regain the height of its starting point, so later hills must be lower', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A 0.060 kg ball is dropped from 1.8 m and rebounds to 1.2 m. Calculate the energy lost in the bounce and the speed just after the bounce. [3]', 3,
        ['Energy lost = mg(1.8 − 1.2) = 0.060 × 9.81 × 0.6 = 0.353 J (C1 A1)', 'v after = √(2 × 9.81 × 1.2) = 4.85 m s⁻¹ (A1)']),
      exam('State the principle of conservation of energy. [1]', 1, ['Energy cannot be created or destroyed, only transferred from one form/store to another (B1)']),
      stretch('Why mgΔh is only an approximation', [p('mgΔh assumes g is constant, which is true near the surface. For large heights, g weakens with distance, and the correct expression is ΔEₚ = GMm(1/r₁ − 1/r₂), met in the gravitational fields topic. For a 1 km climb the error in mgΔh is about 0.03%, so it is an excellent approximation everywhere on Earth.')]),
      link('PMT\'s AQA Physics 3.4 notes on conservation of energy are on the Notes tab.')
    ],
    summary: ['Eₖ = ½mv², ΔEₚ = mgΔh', 'Without friction: GPE lost = KE gained; mass cancels', 'With friction: GPE lost = KE gained + work against friction', 'Work against friction uses distance along the path', 'Dissipated energy heats surroundings; total energy conserved'],
    checks: [mcq('lc-pcons-1', T8, 1, 'Ignoring air resistance, the speed of a falling object depends on…', ['the height fallen only', 'its mass', 'its shape', 'its volume'], 'm cancels.')],
    quiz: [
      num('lq-pcons-1', T8, 2, 'Speed (m s⁻¹, 3 s.f.) after a 5.0 m drop?', 9.9, 0.05, '√(2gh).'),
      num('lq-pcons-2', T8, 2, 'Speed (m s⁻¹, 3 s.f.) at the bottom of a 30 m drop starting at 2.0 m s⁻¹?', 24.3, 0.1, 'v² = u² + 2gh.'),
      num('lq-pcons-3', T8, 2, 'Average friction (N) on the 25 kg sledge (712 J over 40 m)?', 17.8, 0.1, '712/40.'),
      mcq('lq-pcons-4', T8, 1, 'Energy "lost" to friction is…', ['transferred to heat in the surroundings', 'destroyed', 'turned into mass', 'stored as GPE'], 'Conservation.'),
      short('lq-pcons-5', T8, 2, 'Derive Eₖ = ½mv² from work done.', ['Work = Fs = mas', 'v² = 2as from rest, so Fs = ½mv²'], 'Two steps.', 2)
    ]
  },

  {
    id: 'l-phys-bulkprops', topicId: T9, subject: 'physics', title: 'Bulk properties of solids: density, Hooke\'s law and elastic strain energy', minutes: 35, mode: 'revise',
    intro: 'How materials respond to forces. This lesson covers density, Hooke\'s law and the spring constant, the limit of proportionality and elastic limit, elastic and plastic behaviour, loading and unloading curves, and elastic strain energy as the area under a force–extension graph.',
    blocks: [
      spec('Density, ρ = m/V; Hooke\'s law, elastic limit, F = kΔL, k as stiffness and spring constant (3.4.2.1)', 'Tensile strain and tensile stress; elastic strain energy, breaking stress; energy stored = ½FΔL = area under force–extension graph', 'Description of plastic behaviour, fracture and brittle behaviour linked to force–extension graphs; quantitative and qualitative application of energy conservation to examples involving elastic strain energy and energy to deform; spring energy transformed to kinetic and gravitational potential energy; interpretation of simple stress–strain curves; appreciation of energy conservation issues in the context of ethical transport design'),
      keyterms([['Density ρ', 'Mass per unit volume, kg m⁻³.'], ['Hooke\'s law', 'Extension is proportional to force, up to the limit of proportionality: F = kΔL.'], ['Elastic limit', 'The maximum force beyond which the material will not return to its original length.'], ['Plastic deformation', 'Permanent change in shape after the force is removed.'], ['Elastic strain energy', 'Energy stored in a stretched (or compressed) material: ½FΔL in the Hooke\'s law region.']]),
      prior(['1 cm³ in m³', '1 × 10⁻⁶ m³'], ['Area of a triangle', '½ × base × height'], ['KE formula', '½mv²']),
      h('Skill 1: density'),
      f('ρ = m / V'),
      ex('Example 1.1', 'A solid cube of side 4.0 cm has mass 0.50 kg. Find its density.',
        ['V = (0.040)³ = 6.4 × 10⁻⁵ m³', 'ρ = 0.50 / 6.4 × 10⁻⁵'],
        '7.8 × 10³ kg m⁻³ (about the density of iron)'),
      mistake('Convert cm to m before cubing: 4.0 cm = 0.040 m, so the volume is 6.4 × 10⁻⁵ m³, not 64 m³ or 6.4 × 10⁻² m³.'),
      h('Skill 2: Hooke\'s law and the force–extension graph'),
      diagram(hookePic, 'Force–extension for a metal wire, including loading beyond the elastic limit and unloading.'),
      f('F = kΔL        k = spring constant (N m⁻¹), the gradient of F against ΔL'),
      p('**What the graph shows:** in the straight section, extension is proportional to force (Hooke\'s law), and the wire returns to its original length when unloaded. Past the limit of proportionality the line curves. Past the elastic limit the deformation is plastic: atoms slide past each other into new positions, so when unloaded the wire follows a line parallel to the original one and keeps a permanent extension.'),
      ex('Example 2.1', 'A spring of spring constant 25 N m⁻¹ is stretched by 0.12 m. Find the force and the energy stored.',
        ['F = kΔL = 25 × 0.12 = 3.0 N', 'E = ½FΔL = ½ × 3.0 × 0.12 (or ½kΔL²)'],
        '3.0 N; 0.18 J'),
      tryIt(num('lpbulk-1', T9, 1, 'Spring constant (N m⁻¹) of a spring that extends 0.040 m under 2.0 N?', 50, 0, 'k = F/ΔL.')),
      h('Skill 3: elastic strain energy'),
      f('E = ½FΔL = ½kΔL²   (area under the force–extension graph)'),
      p('**Why it is the area:** work done = force × distance, and the force rises steadily from 0 to F while the extension goes from 0 to ΔL. The average force is ½F, so the work done (stored as elastic energy) is ½FΔL: the area of the triangle. If the graph is curved, count squares.'),
      ex('Example 3.1: spring launcher', 'A spring of k = 400 N m⁻¹ is compressed by 0.050 m and launches a 0.020 kg ball horizontally. Find the launch speed, assuming all the energy transfers.',
        ['Elastic energy = ½ × 400 × 0.050² = 0.50 J', '½mv² = 0.50, v = √(2 × 0.50 / 0.020)'],
        '7.1 m s⁻¹'),
      p('**Loading and unloading in rubber:** for a rubber band, the unloading curve lies below the loading curve. The area between them is energy dissipated as heat in each cycle (hysteresis). That is why repeatedly stretched rubber warms up, and why rubber is used to absorb vibration.'),
      h('Skill 4: describing materials'),
      table(['Term', 'Meaning', 'Example'], [
        ['Elastic', 'Returns to original shape when the force is removed', 'Steel below its elastic limit, rubber'],
        ['Plastic', 'Permanent deformation', 'Copper wire beyond its elastic limit, Plasticine'],
        ['Ductile', 'Can be drawn into wires; large plastic region before breaking', 'Copper'],
        ['Brittle', 'Breaks with little or no plastic deformation', 'Glass, cast iron, ceramics'],
        ['Stiff', 'Large force needed for a small extension (high k or E)', 'Steel']
      ]),
      exercise('Exercise D · Bulk properties', [
        q('Find the density of a 2.7 kg block measuring 10 cm × 10 cm × 10 cm.', '2700 kg m⁻³'),
        q('A spring stores 0.25 J when stretched 0.050 m. Find its spring constant.', '200 N m⁻¹'),
        q('A 0.10 kg mass is hung from a spring (k = 20 N m⁻¹). Find the extension and the elastic energy stored at equilibrium.', 'ΔL = 0.981/20 = 0.049 m; E = 0.024 J', undefined, 'P'),
        q('Explain why a car bumper made from a material that deforms plastically is safer for pedestrians than one that deforms elastically.', 'Plastic deformation absorbs the energy (does work deforming) rather than storing and returning it, so less energy is returned to the pedestrian', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Distinguish between the limit of proportionality and the elastic limit. [2]', 2,
        ['Limit of proportionality: the point beyond which force is no longer proportional to extension (B1)', 'Elastic limit: the point beyond which the material does not return to its original length when the force is removed (B1)']),
      exam('A catapult is stretched 0.15 m with a final force of 60 N, obeying Hooke\'s law. It fires a 0.025 kg stone vertically. Calculate the maximum height, ignoring air resistance and assuming all elastic energy is transferred. [3]', 3,
        ['E = ½ × 60 × 0.15 = 4.5 J (C1)', 'mgh = 4.5 (C1)', 'h = 4.5 / (0.025 × 9.81) = 18.3 m (A1)']),
      stretch('Springs in series and parallel', [p('Two identical springs of constant k side by side (parallel) share the load, so each stretches half as much: combined k = 2k. End to end (series), each carries the full load, so the total extension doubles: combined k = k/2. In general 1/k = 1/k₁ + 1/k₂ for series and k = k₁ + k₂ for parallel, the reverse of resistors.')]),
      link('PMT\'s AQA Physics 3.4 notes on bulk properties of solids are on the Notes tab.')
    ],
    summary: ['ρ = m/V; convert to m³', 'F = kΔL up to the limit of proportionality', 'Beyond the elastic limit: plastic, permanent extension', 'E = ½FΔL = ½kΔL² = area under F–ΔL', 'Brittle: no plastic region; ductile: large plastic region'],
    checks: [mcq('lc-pbulk-1', T9, 1, 'Energy stored in a stretched spring obeying Hooke\'s law is…', ['½FΔL', 'FΔL', '2FΔL', 'F/ΔL'], 'Area of the triangle.')],
    quiz: [
      num('lq-pbulk-1', T9, 2, 'Density (kg m⁻³) of a 0.50 kg cube of side 4.0 cm?', 7812.5, 15, '0.50 / 6.4e−5.'),
      num('lq-pbulk-2', T9, 2, 'Energy (J) stored stretching a 25 N m⁻¹ spring by 0.12 m?', 0.18, 0.005, '½kΔL².'),
      num('lq-pbulk-3', T9, 2, 'Launch speed (m s⁻¹, 2 s.f.) from 0.50 J into a 0.020 kg ball?', 7.1, 0.05, '√(2E/m).'),
      mcq('lq-pbulk-4', T9, 1, 'A brittle material…', ['breaks with little plastic deformation', 'stretches a lot before breaking', 'obeys Hooke\'s law forever', 'is always soft'], 'Glass.'),
      short('lq-pbulk-5', T9, 2, 'Explain why the unloading line of a wire stretched past its elastic limit does not pass through the origin.', ['Plastic deformation has occurred: atoms have moved to new positions', 'So the wire has a permanent extension when the force is zero'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-youngmod', topicId: T10, subject: 'physics', title: 'Stress, strain and the Young modulus (Required Practical 4)', minutes: 40, mode: 'revise',
    intro: 'Stress and strain describe a material independently of the size of the sample, and their ratio, the Young modulus, measures its stiffness. This lesson covers the definitions, stress–strain graphs for ductile and brittle materials, the ultimate tensile stress, and Required Practical 4.',
    blocks: [
      spec('Young modulus = tensile stress / tensile strain = FL/(AΔL) (3.4.2.2)', 'Use of stress–strain graphs to find the Young modulus; one simple method of measurement is required', 'Required practical 4: determination of the Young modulus by a simple method'),
      keyterms([['Tensile stress', 'Force per unit cross-sectional area, σ = F/A (Pa).'], ['Tensile strain', 'Extension per unit original length, ε = ΔL/L (no unit).'], ['Young modulus E', 'Stress ÷ strain in the elastic region (Pa).'], ['Ultimate tensile stress (UTS)', 'The maximum stress a material can withstand before breaking.'], ['Breaking stress', 'The stress at which the material actually fractures.']]),
      prior(['Area of a circle of diameter 0.50 mm', '1.96 × 10⁻⁷ m²'], ['1 GPa in Pa', '1 × 10⁹ Pa'], ['k = F/ΔL', 'Spring constant']),
      h('Skill 1: stress, strain and E'),
      f('stress = F / A        strain = ΔL / L        E = stress / strain = FL / (AΔL)'),
      p('**Why we need stress and strain, not just F and ΔL:** a thick wire needs more force to stretch than a thin one of the same metal, and a long wire stretches more than a short one. Dividing by area and by length removes the size of the sample, so E is a property of the material itself: steel is about 200 GPa whatever the shape.'),
      ex('Example 1.1', 'A steel wire of length 2.0 m and diameter 0.50 mm extends by 2.5 mm under a load of 50 N. Find the stress, strain and Young modulus.',
        ['A = π(0.25 × 10⁻³)² = 1.96 × 10⁻⁷ m²', 'Stress = 50 / 1.96 × 10⁻⁷ = 2.55 × 10⁸ Pa', 'Strain = 2.5 × 10⁻³ / 2.0 = 1.25 × 10⁻³', 'E = 2.55 × 10⁸ / 1.25 × 10⁻³'],
        '2.0 × 10¹¹ Pa (200 GPa)'),
      mistake('Use the radius, not the diameter, in πr², and convert mm to m first. Using the diameter makes the area (and so E) wrong by a factor of 4.'),
      tryIt(num('lpym-1', T10, 2, 'Extension (mm, 2 s.f.) of a 1.5 m copper wire, diameter 0.40 mm, under 30 N (E = 1.2 × 10¹¹ Pa)?', 3, 0.1, 'ΔL = FL/(AE).')),
      h('Skill 2: stress–strain graphs'),
      diagram(stressStrain, 'Stress–strain curves for a ductile and a brittle material.'),
      table(['Feature', 'Meaning'], [
        ['Gradient of the straight section', 'Young modulus E'],
        ['Top of the curve', 'Ultimate tensile stress (UTS): the strongest the material gets'],
        ['End of the curve', 'Breaking point'],
        ['Area under the curve', 'Energy stored (or absorbed) per unit volume, J m⁻³'],
        ['Long plastic region', 'Ductile; none means brittle']
      ]),
      p('**Why a ductile wire\'s curve falls before it breaks:** after the UTS, the wire starts to "neck" (thin at one point). The engineering stress uses the original area, so the calculated stress drops even though the actual stress in the neck is still rising.'),
      h('Skill 3: Required Practical 4'),
      diagram(rp4Pic, 'A simple method: a long wire over a pulley with a marker against a fixed ruler.'),
      table(['Step', 'Method', 'Why'], [
        ['1', 'Use a long, thin wire (about 2 m)', 'Larger extension for a given load, so a smaller percentage uncertainty'],
        ['2', 'Measure diameter with a micrometer at several points and orientations; average', 'The wire may not be perfectly round or uniform; d is squared, so its uncertainty doubles in A'],
        ['3', 'Measure L from the clamp to the marker with a metre ruler', 'L is the length that actually stretches'],
        ['4', 'Add masses in equal steps; record ΔL each time; also unload and check it returns', 'Confirms you stayed in the elastic region'],
        ['5', 'Plot F against ΔL; gradient = EA/L', 'Using the gradient averages the readings and removes zero errors']
      ]),
      p('**Safety:** wear goggles in case the wire snaps and whips; keep feet clear of the masses and put a cushion under them. Using a second, unloaded reference wire alongside (Searle\'s method) cancels out temperature changes and sagging of the support.'),
      ex('Example 3.1', 'In RP4 the gradient of F against ΔL is 2.0 × 10⁴ N m⁻¹ for a wire of length 2.0 m and diameter 0.50 mm. Find E.',
        ['E = gradient × L / A = 2.0 × 10⁴ × 2.0 / 1.96 × 10⁻⁷'],
        '2.0 × 10¹¹ Pa, typical of steel'),
      tip('The biggest percentage uncertainty is usually in ΔL (small) or d (squared). Say so in evaluation questions, and suggest a longer wire or a micrometer, travelling microscope or vernier scale to reduce it.'),
      exercise('Exercise E · Young modulus', [
        q('Calculate the strain in a 3.0 m wire extended by 1.2 mm.', '4.0 × 10⁻⁴'),
        q('A 1.0 mm diameter nylon line has UTS 5.0 × 10⁷ Pa. Find the maximum load it can hold.', 'A = 7.85 × 10⁻⁷ m², F = 39 N'),
        q('A 2.0 m steel wire of cross-section 1.96 × 10⁻⁷ m² has UTS 4.0 × 10⁸ Pa. Find the breaking force.', '78.5 N', undefined, 'P'),
        q('Explain why the diameter measurement contributes so much uncertainty to E in RP4.', 'A = πd²/4, so the percentage uncertainty in d is doubled in A and hence in E; d is small, so even a 0.01 mm reading error is a large percentage', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define the Young modulus and state its unit. [2]', 2,
        ['Tensile stress divided by tensile strain (in the elastic / proportional region) (B1)', 'Pa or N m⁻² (B1)']),
      exam('Describe how the Young modulus of a metal wire could be determined in the laboratory. Include the measurements made and how the result is obtained from a graph. [6]', 6,
        ['Long wire clamped at one end, over a pulley with masses / marker and fixed scale (B1)', 'Measure original length L with metre ruler (B1)', 'Measure diameter with micrometer at several places, average; A = πd²/4 (B1)', 'Add masses in steps, measure extension each time (B1)', 'Plot F against ΔL (or stress against strain) (B1)', 'E = gradient × L / A (or gradient of stress–strain) (B1)']),
      stretch('Energy per unit volume', [p('In the elastic region, energy stored per unit volume = ½ × stress × strain (the area under the stress–strain line). Show this from E = ½FΔL by dividing by volume AL. For the steel wire in Example 1.1 it is ½ × 2.55 × 10⁸ × 1.25 × 10⁻³ = 1.6 × 10⁵ J m⁻³, and multiplying by the wire\'s volume (3.9 × 10⁻⁷ m³) gives 0.063 J, matching ½ × 50 × 0.0025 ✓.')]),
      link('PMT\'s AQA Physics 3.4 notes on the Young modulus and the RP4 guide are on the Notes tab.')
    ],
    summary: ['Stress = F/A (Pa); strain = ΔL/L (no unit)', 'E = stress/strain = FL/(AΔL), a property of the material', 'Stress–strain: gradient = E; peak = UTS; area = energy per m³', 'RP4: long thin wire, micrometer for d, plot F vs ΔL, E = gradient × L/A', 'Use radius in πr²; convert mm to m'],
    checks: [mcq('lc-pym-1', T10, 1, 'Strain has units of…', ['none', 'Pa', 'm', 'N m⁻¹'], 'Length ÷ length.')],
    quiz: [
      num('lq-pym-1', T10, 2, 'Young modulus (× 10¹¹ Pa, 2 s.f.) for the steel wire example (50 N, 2.0 m, 0.50 mm, 2.5 mm)?', 2, 0.05, 'Stress / strain.'),
      mcq('lq-pym-2', T10, 1, 'The gradient of the linear part of a stress–strain graph is…', ['the Young modulus', 'the UTS', 'the spring constant', 'the breaking stress'], 'E = stress/strain.'),
      num('lq-pym-3', T10, 2, 'Breaking force (N, 3 s.f.) for A = 1.96 × 10⁻⁷ m² and UTS 4.0 × 10⁸ Pa?', 78.5, 0.5, 'F = σA.'),
      mcq('lq-pym-4', T10, 2, 'In RP4 a long wire is used because…', ['it gives a larger extension, reducing percentage uncertainty', 'it is stronger', 'it has a larger Young modulus', 'it avoids the elastic limit'], 'Bigger ΔL.'),
      short('lq-pym-5', T10, 2, 'Explain why the Young modulus is a property of the material, not the sample.', ['Stress divides out the cross-sectional area', 'Strain divides out the original length, so size and shape cancel'], 'Two points.', 2)
    ]
  }
]
