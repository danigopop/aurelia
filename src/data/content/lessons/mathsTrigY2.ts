import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { axes, circle, col, line, path, plot, svg, text } from './svg'

// Trigonometry and modelling (Edexcel 9MA0 Pure 5.5–5.10, Year 2 chapter 7) at full depth, in the l-mrev-parametric format.
// Every answer checked numerically in Python.

const T = 'maths-pure2-7'
const D = Math.PI / 180

// Geometric proof of sin(A + B): A = 30°, B = 25°, OQ = 1 drawn at 300 px.
const L = 255, A0 = 30 * D, B0 = 25 * D, O = [60, 262]
const P = [O[0] + L * Math.cos(B0) * Math.cos(A0), O[1] - L * Math.cos(B0) * Math.sin(A0)]
const Q = [O[0] + L * Math.cos(A0 + B0), O[1] - L * Math.sin(A0 + B0)]
const S = [P[0], O[1]], R = [Q[0], O[1]], Tt = [Q[0], P[1]]
const pt = (a: number[]) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`
const additionProof = svg(640, 290, [
  line(40, O[1], 420, O[1], { opacity: 0.5 }),
  path(`M${pt(O)} L${pt(P)} L${pt(Q)} Z`, { fill: col.blue, opacity: 0.1, color: col.blue }),
  line(Q[0], Q[1], R[0], R[1], { color: col.gold, width: 2.2 }), line(P[0], P[1], S[0], S[1], { color: col.purple, width: 1.8 }),
  line(P[0], P[1], Tt[0], Tt[1], { dash: '4 3', opacity: 0.7 }),
  text(O[0] - 8, O[1] + 4, 'O', { size: 12, anchor: 'end', weight: 700 }), text(P[0] + 8, P[1] + 4, 'P', { size: 12, anchor: 'start', weight: 700 }),
  text(Q[0] - 4, Q[1] - 8, 'Q', { size: 12, weight: 700 }), text(R[0], R[1] + 16, 'R', { size: 12, weight: 700 }), text(S[0], S[1] + 16, 'S', { size: 12, weight: 700 }),
  text(Tt[0] - 8, Tt[1] - 4, 'T', { size: 12, anchor: 'end', weight: 700 }),
  text(O[0] + 70, O[1] - 12, 'A', { size: 11, weight: 700 }), text(O[0] + 62, O[1] - 44, 'B', { size: 11, weight: 700 }),
  text(Q[0] + 12, Q[1] + 32, 'A', { size: 11, weight: 700 }),
  text((O[0] + Q[0]) / 2 - 12, (O[1] + Q[1]) / 2, '1', { size: 12, weight: 700, color: col.blue }),
  text((O[0] + P[0]) / 2 + 10, (O[1] + P[1]) / 2 + 18, 'cos B', { size: 11, color: col.blue }),
  text((P[0] + Q[0]) / 2 + 10, (P[1] + Q[1]) / 2 - 2, 'sin B', { size: 11, anchor: 'start', color: col.blue }),
  text(430, 40, 'QR = sin(A + B), as OQ = 1', { size: 11, anchor: 'start', color: col.gold, weight: 700 }),
  text(430, 66, 'PS = OP sin A = cos B sin A', { size: 11, anchor: 'start', color: col.purple }),
  text(430, 90, 'Angle TQP = A (angle chasing), so', { size: 11, anchor: 'start' }),
  text(430, 110, 'QT = PQ cos A = sin B cos A', { size: 11, anchor: 'start' }),
  text(430, 140, 'QR = TR + QT = PS + QT', { size: 11, anchor: 'start', weight: 700 }),
  text(430, 164, 'sin(A + B) = sin A cos B + cos A sin B', { size: 11.5, anchor: 'start', weight: 700, color: col.gold })
].join(''))

// 3 sin θ + 4 cos θ = 5 sin(θ + 53.13°) over 0° to 360°.
const rx = (d: number) => 60 + 460 * d / 360, ry = (v: number) => 120 - 18 * v
const rForm = svg(600, 250, [
  axes(60, 120, 500, 105, 'θ (°)', 'y', 105),
  plot(60, 228, 460, 216, t => 3 * Math.sin(t * D), 0, 360, -6, 6, { color: col.purple, width: 1.4, dash: '4 3' }),
  plot(60, 228, 460, 216, t => 4 * Math.cos(t * D), 0, 360, -6, 6, { color: col.green, width: 1.4, dash: '4 3' }),
  plot(60, 228, 460, 216, t => 3 * Math.sin(t * D) + 4 * Math.cos(t * D), 0, 360, -6, 6, { color: col.gold, width: 2.6 }),
  line(rx(36.87), ry(5), rx(36.87), 120, { dash: '3 3', opacity: 0.6 }), circle(rx(36.87), ry(5), 4, { fill: col.gold, color: col.gold }),
  text(rx(36.87) + 8, ry(5) - 6, 'max 5 at θ = 36.9°', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  circle(rx(216.87), ry(-5), 4, { fill: col.gold, color: col.gold }), text(rx(216.87) + 8, ry(-5) + 14, 'min −5 at θ = 216.9°', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  ...[90, 180, 270, 360].map(d => text(rx(d), 134, String(d), { size: 10.5 })),
  text(54, ry(5) + 4, '5', { size: 10.5, anchor: 'end' }), text(54, ry(-5) + 4, '−5', { size: 10.5, anchor: 'end' }),
  text(70, 160, '3 sin θ', { size: 11, anchor: 'start', color: col.purple }), text(70, 176, '4 cos θ', { size: 11, anchor: 'start', color: col.green }),
  text(70, 194, '3 sin θ + 4 cos θ', { size: 11, anchor: 'start', weight: 700, color: col.gold }), text(70, 210, '= 5 sin(θ + 53.1°)', { size: 11, anchor: 'start', weight: 700, color: col.gold })
].join(''))

// Right-angled triangle for R and α.
const rTriangle = svg(520, 200, [
  path('M60 170 L300 170 L300 50 Z', { fill: col.blue, opacity: 0.12, color: col.blue }),
  line(288, 170, 288, 158, { width: 1.2 }), line(288, 158, 300, 158, { width: 1.2 }),
  text(180, 188, 'R cos α = 3', { size: 11.5, weight: 700, color: col.purple }), text(310, 114, 'R sin α = 4', { size: 11.5, anchor: 'start', weight: 700, color: col.green }),
  text(165, 100, 'R = √(3² + 4²) = 5', { size: 11.5, weight: 700, color: col.gold, anchor: 'end' }),
  path('M100 170 A40 40 0 0 0 96 154', { color: col.gold, width: 1.6 }), text(108, 162, 'α', { size: 12, weight: 700, color: col.gold, anchor: 'start' }),
  text(330, 160, 'tan α = 4/3, α = 53.13°', { size: 11.5, anchor: 'start' })
].join(''))

export const mathsTrigY2Lessons: Lesson[] = [
  {
    id: 'l-mrev-trig', topicId: T, subject: 'maths', title: 'Trigonometry and modelling: every skill, exam standard', minutes: 150, mode: 'revise',
    intro: 'Everything Edexcel can ask from Year 2 trigonometry: the addition formulae and their geometric proof, exact values, the double-angle formulae, solving equations, the R-form a sin θ + b cos θ = R sin(θ + α) with maxima and minima, proving identities, and modelling with trig functions. Each skill explains why it works, then builds from basic examples to exam level.',
    blocks: [
      spec(
        'Understand and use the addition formulae for sin(A ± B), cos(A ± B) and tan(A ± B), and understand the geometrical proofs of these formulae (Pure 5.6)',
        'Understand and use the double-angle formulae; use them to solve equations and prove identities (Pure 5.6)',
        'Understand and use expressions for a cos θ + b sin θ in the equivalent forms R cos(θ ± α) or R sin(θ ± α) (Pure 5.6)',
        'Solve simple trigonometric equations in a given interval, including quadratic equations in sin, cos and tan and equations involving multiples of the unknown angle (Pure 5.7)',
        'Construct proofs involving sin, cos, tan, sec, cosec and cot (Pure 5.8)',
        'Use trigonometric functions to solve problems in context, including problems involving vectors, kinematics and forces (Pure 5.9)'
      ),
      keyterms([
        ['Addition formula', 'A formula for sin, cos or tan of a sum or difference of two angles, e.g. sin(A + B) = sin A cos B + cos A sin B.'],
        ['Double-angle formula', 'The addition formula with B = A, e.g. sin 2A = 2 sin A cos A.'],
        ['R-form (harmonic form)', 'a sin θ + b cos θ written as a single wave R sin(θ + α), with R = √(a² + b²).'],
        ['Identity (≡)', 'True for every value of the variable, not just some. Proved, not solved.'],
        ['Principal value', 'The value your calculator gives for sin⁻¹, cos⁻¹ or tan⁻¹. Other solutions come from symmetry.'],
        ['Amplitude', 'The maximum distance of a wave from its centre line: R in R sin(θ + α).']
      ]),
      prior(
        ['Write down the exact values of sin 30°, cos 45° and tan 60°.', '½, √2/2, √3'],
        ['Solve sin x = 0.5 for 0° ≤ x < 360°.', 'x = 30°, 150°'],
        ['State the identity linking sin² x and cos² x, and the one linking tan x with sin x and cos x.', 'sin² x + cos² x ≡ 1; tan x ≡ sin x / cos x'],
        ['If sin A = 3/5 and A is acute, find cos A.', '4/5 (3-4-5 triangle)'],
        ['Factorise 6c² − c − 1.', '(3c + 1)(2c − 1)']
      ),

      h('Skill 1: the addition formulae, and why they are true'),
      p('sin(A + B) is **not** sin A + sin B (try A = B = 90°: sin 180° = 0, but 1 + 1 = 2). The correct formulae mix sines and cosines:'),
      f('sin(A ± B) ≡ sin A cos B ± cos A sin B\ncos(A ± B) ≡ cos A cos B ∓ sin A sin B\ntan(A ± B) ≡ (tan A ± tan B) / (1 ∓ tan A tan B)', 'Addition formulae (in the formula booklet)'),
      notation('∓ means "the opposite sign": cos(A + B) has a minus, cos(A − B) has a plus. The tan formula has the same sign as the bracket on top and the opposite sign underneath.'),
      p('**Geometric proof of sin(A + B).** Build a right-angled triangle OPQ with hypotenuse OQ = 1 and angle B at O, sitting on a line at angle A to the horizontal. Then OP = cos B and PQ = sin B. Drop perpendiculars from P and Q to the horizontal (S and R), and from P to QR (T).'),
      diagram(additionProof, 'QR is the height of Q above the line, which is sin(A + B) because OQ = 1. It splits into TR (equal to PS) and QT. Angle TQP equals A because QT is perpendicular to the horizontal and PQ is perpendicular to OP.'),
      table(['Step', 'Reasoning'], [
        ['QR = sin(A + B)', 'In right triangle OQR, the angle at O is A + B and the hypotenuse is 1'],
        ['PS = cos B sin A', 'In right triangle OPS, the hypotenuse is OP = cos B and the angle at O is A'],
        ['TR = PS', 'PSRT is a rectangle'],
        ['Angle TQP = A', 'QT is perpendicular to OR and QP is perpendicular to OP. The angle between two lines equals the angle between their perpendiculars, so angle TQP = angle ROP = A'],
        ['QT = sin B cos A', 'In right triangle QTP, the hypotenuse is PQ = sin B and the angle at Q is A'],
        ['sin(A + B) = QR = TR + QT', 'Hence sin(A + B) = sin A cos B + cos A sin B']
      ]),
      p('The others follow algebraically. Replacing B by −B (sin(−B) = −sin B, cos(−B) = cos B) gives sin(A − B). For tan, divide sin(A + B) by cos(A + B), then divide top and bottom by cos A cos B.'),
      ex('Example 1.1: deriving tan(A + B)', 'Use the formulae for sin(A + B) and cos(A + B) to show that tan(A + B) ≡ (tan A + tan B)/(1 − tan A tan B).',
        ['tan(A + B) = sin(A + B)/cos(A + B) = (sin A cos B + cos A sin B)/(cos A cos B − sin A sin B)', 'Divide every term, top and bottom, by cos A cos B', 'Top: sin A/cos A + sin B/cos B = tan A + tan B. Bottom: 1 − tan A tan B'],
        'Shown'),
      watch('Edexcel can ask you to "prove" or "show" an addition formula, starting from a given one. Write each line as an identity and finish with a statement.'),

      h('Skill 2: exact values with the addition formulae'),
      p('Split an awkward angle into two angles you know exactly (30°, 45°, 60°, 90° and their radian versions), then expand.'),
      ex('Example 2.1', 'Find the exact value of sin 75°.',
        ['75° = 45° + 30°', 'sin 75° = sin 45° cos 30° + cos 45° sin 30° = (√2/2)(√3/2) + (√2/2)(½)', '= (√6 + √2)/4'],
        '(√6 + √2)/4'),
      ex('Example 2.2', 'Show that tan 15° = 2 − √3.',
        ['15° = 45° − 30°: tan 15° = (1 − 1/√3)/(1 + 1/√3)', 'Multiply top and bottom by √3: (√3 − 1)/(√3 + 1)', 'Rationalise: (√3 − 1)²/(3 − 1) = (4 − 2√3)/2 = 2 − √3'],
        '2 − √3'),
      ex('Example 2.3: given ratios', 'Given that sin A = 3/5 and cos B = 5/13, where A and B are both acute, find the exact values of sin(A + B), cos(A − B) and tan(A + B).',
        ['Right triangles: cos A = 4/5, tan A = 3/4; sin B = 12/13, tan B = 12/5', 'sin(A + B) = (3/5)(5/13) + (4/5)(12/13) = 15/65 + 48/65 = 63/65', 'cos(A − B) = (4/5)(5/13) + (3/5)(12/13) = 20/65 + 36/65 = 56/65',
          'tan(A + B) = (3/4 + 12/5)/(1 − 9/5) = (63/20)/(−4/5) = −63/16', 'Check: cos(A + B) = 20/65 − 36/65 = −16/65, and (63/65)/(−16/65) = −63/16 ✓ (A + B is obtuse)'],
        '63/65; 56/65; −63/16'),
      tip('When a ratio is given, sketch a right-angled triangle to get the other ratios. If the angle is obtuse or reflex, use the CAST diagram to fix the sign.'),
      tryIt(mcq('ltr-1', T, 2, 'cos 75° equals…', ['(√6 − √2)/4', '(√6 + √2)/4', '(√3 − 1)/2', '√3/2 − √2/2'], 'cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30° = (√6 − √2)/4.')),
      exercise('Exercise A · Skills 1 and 2', [
        q('Find the exact value of (a) cos 15° (b) sin 105° (c) tan 75°.', ['(a) (√6 + √2)/4', '(b) (√6 + √2)/4', '(c) 2 + √3']),
        q('Simplify (a) sin 40° cos 10° − cos 40° sin 10° (b) cos 3x cos x − sin 3x sin x.', ['(a) sin 30° = ½', '(b) cos 4x']),
        q('Given tan A = ¼ and tan(A + B) = 2, find the exact value of tan B.', 'tan B = tan((A + B) − A) = (2 − ¼)/(1 + ½) = 7/6'),
        q('Show that sin(x + 60°) + sin(x − 60°) ≡ sin x.', '2 sin x cos 60° = sin x'),
        q('Given sin A = 8/17 (A acute) and cos B = −4/5 (B obtuse), find the exact value of cos(A + B).', '(15/17)(−4/5) − (8/17)(3/5) = −84/85', undefined, 'P'),
        q('Prove that cos(A − B) ≡ cos A cos B + sin A sin B, starting from the formula for cos(A + B).', 'Replace B with −B: cos A cos(−B) − sin A sin(−B) = cos A cos B + sin A sin B', undefined, 'E')
      ]),

      h('Skill 3: the double-angle formulae'),
      p('Put B = A in the addition formulae. cos 2A has three forms because cos² A and sin² A can be swapped using sin² A + cos² A = 1:'),
      f('sin 2A ≡ 2 sin A cos A\ncos 2A ≡ cos² A − sin² A ≡ 2 cos² A − 1 ≡ 1 − 2 sin² A\ntan 2A ≡ 2 tan A / (1 − tan² A)', 'Double-angle formulae'),
      p('Rearranging two of the cos 2A forms gives the "squared" versions, which are essential for integration (∫ sin² x dx) and for solving:'),
      f('cos² A ≡ ½(1 + cos 2A)     sin² A ≡ ½(1 − cos 2A)', 'Power-reduction'),
      table(['Choose this form of cos 2A…', '…when the rest of the equation is in'], [
        ['2 cos² A − 1', 'cos A only'],
        ['1 − 2 sin² A', 'sin A only'],
        ['cos² A − sin² A', 'both, or when factorising as a difference of squares']
      ]),
      ex('Example 3.1: given one ratio', 'Given cos x = −⅓ and 90° < x < 180°, find the exact values of sin 2x, cos 2x and tan 2x.',
        ['sin x > 0 in the second quadrant: sin x = √(1 − 1/9) = √8/3 = 2√2/3', 'sin 2x = 2(2√2/3)(−⅓) = −4√2/9', 'cos 2x = 2 cos² x − 1 = 2/9 − 1 = −7/9', 'tan 2x = (−4√2/9)/(−7/9) = 4√2/7'],
        '−4√2/9; −7/9; 4√2/7'),
      ex('Example 3.2: a triple-angle identity', 'Show that cos 3x ≡ 4 cos³ x − 3 cos x.',
        ['cos 3x = cos(2x + x) = cos 2x cos x − sin 2x sin x', '= (2 cos² x − 1) cos x − 2 sin x cos x · sin x', '= 2 cos³ x − cos x − 2 sin² x cos x', 'Replace sin² x with 1 − cos² x: = 2 cos³ x − cos x − 2 cos x + 2 cos³ x', '= 4 cos³ x − 3 cos x'],
        'Shown'),
      ex('Example 3.3: half angles', 'Express cos² (x/2) in terms of cos x, and hence find the exact value of cos 22.5°.',
        ['Use cos² A ≡ ½(1 + cos 2A) with A = x/2: cos²(x/2) ≡ ½(1 + cos x)', 'With x = 45°: cos² 22.5° = ½(1 + √2/2) = (2 + √2)/4', 'cos 22.5° > 0, so cos 22.5° = √(2 + √2)/2'],
        '√(2 + √2)/2'),
      mistake('2 sin x is not sin 2x. Also, sin 2x/2 does not "cancel" to sin x: write sin 2x = 2 sin x cos x first.'),

      h('Skill 4: solving trigonometric equations'),
      p('The method for every type is the same: (1) use identities to get a single trig function of a single angle; (2) solve for that function (often a quadratic); (3) find all angles in the interval, adjusting the interval first if the angle is a multiple like 2x or x + 30°.'),
      table(['Type', 'Method'], [
        ['Contains sin 2x and sin x (or cos x)', 'Write sin 2x = 2 sin x cos x, then factorise. Never divide by sin x: you would lose the solutions sin x = 0'],
        ['Contains cos 2x and cos x', 'Use cos 2x = 2 cos² x − 1 to get a quadratic in cos x'],
        ['Contains cos 2x and sin x', 'Use cos 2x = 1 − 2 sin² x to get a quadratic in sin x'],
        ['sin(x + 30°) = k', 'Let u = x + 30°, shift the interval by 30°, solve for u, subtract 30°'],
        ['a sin x + b cos x = c', 'Use the R-form (Skill 5)']
      ]),
      ex('Example 4.1', 'Solve 3 cos 2x − cos x + 2 = 0 for 0° ≤ x < 360°, giving answers to 1 d.p.',
        ['cos x only, so cos 2x = 2 cos² x − 1: 3(2c² − 1) − c + 2 = 0, i.e. 6c² − c − 1 = 0', '(3c + 1)(2c − 1) = 0, so cos x = ½ or cos x = −⅓', 'cos x = ½: x = 60°, 300°', 'cos x = −⅓: principal value 109.5°; the other is 360° − 109.5° = 250.5°'],
        'x = 60°, 109.5°, 250.5°, 300°'),
      ex('Example 4.2: do not divide', 'Solve sin 2x = sin x for 0 ≤ x ≤ 2π.',
        ['2 sin x cos x − sin x = 0', 'Factorise: sin x(2 cos x − 1) = 0', 'sin x = 0: x = 0, π, 2π', 'cos x = ½: x = π/3, 5π/3'],
        'x = 0, π/3, π, 5π/3, 2π'),
      tryIt(mcq('lmt-2', T, 2, 'Which form of cos 2x should you use to solve cos 2x + cos x = 0?', ['2 cos² x − 1', '1 − 2 sin² x', 'cos² x − sin² x', 'None: divide by cos x'], 'Everything in cos x gives a quadratic in cos x.')),
      ex('Example 4.3: a multiple angle', 'Solve tan 2θ = −1 for 0° ≤ θ < 360°.',
        ['If 0° ≤ θ < 360°, then 0° ≤ 2θ < 720°: two full cycles, so expect twice as many solutions.', 'tan 2θ = −1: principal value −45°. tan repeats every 180°: 2θ = 135°, 315°, 495°, 675°', 'Divide by 2'],
        'θ = 67.5°, 157.5°, 247.5°, 337.5°'),
      watch('When the angle is 2x, double the interval before solving, and only halve at the very end. Most lost marks on these questions are missing solutions from the second cycle.'),
      exercise('Exercise B · Skills 3 and 4', [
        q('Given sin x = ⅗ with x obtuse, find the exact values of sin 2x and cos 2x.', ['sin 2x = −24/25', 'cos 2x = 7/25']),
        q('Solve cos 2x + cos x = 0 for 0° ≤ x < 360°.', 'x = 60°, 180°, 300°'),
        q('Solve 2 sin 2x = cos x for 0 ≤ x < 2π, giving answers to 3 s.f.', 'cos x = 0 or sin x = ¼: x = 0.253, 1.57, 2.89, 4.71'),
        q('Solve cos 2θ = 5 sin θ − 2 for 0° ≤ θ < 360°.', '2 sin² θ + 5 sin θ − 3 = 0, sin θ = ½: θ = 30°, 150°'),
        q('Solve sin(2x − 30°) = 0.6 for 0° ≤ x < 360°, to 1 d.p.', 'x = 33.4°, 86.6°, 213.4°, 266.6°', undefined, 'P'),
        q('Show that tan 2x ≡ 2 tan x/(1 − tan² x) and hence solve tan 2x = 3 tan x for 0° ≤ x < 180°.', ['tan x(3 tan² x − 1) = 0', 'x = 0°, 30°, 150°'], undefined, 'E')
      ]),

      h('Skill 5: the R-form, a sin θ + b cos θ = R sin(θ + α)'),
      p('Adding a sine wave and a cosine wave of the same period always gives another wave of that period, just stretched and shifted. Writing it as a single wave tells you its maximum, minimum and where they happen, and turns an awkward equation into a simple one.'),
      diagram(rForm, '3 sin θ (dashed) plus 4 cos θ (dashed) gives a single sine wave of amplitude 5, shifted 53.1° to the left.'),
      p('**Method (comparing coefficients).** Expand the target form and match it to the given expression:'),
      f('R sin(θ + α) ≡ R sin θ cos α + R cos θ sin α', 'Expand'),
      p('Matching 3 sin θ + 4 cos θ gives **R cos α = 3** and **R sin α = 4**. These are the sides of a right-angled triangle with hypotenuse R:'),
      diagram(rTriangle, 'Squaring and adding: R² (cos² α + sin² α) = 3² + 4², so R = 5. Dividing: tan α = 4/3.'),
      table(['Form', 'Expand to', 'Then'], [
        ['R sin(θ + α)', 'R sin θ cos α + R cos θ sin α', 'Use for a sin θ + b cos θ'],
        ['R sin(θ − α)', 'R sin θ cos α − R cos θ sin α', 'Use for a sin θ − b cos θ'],
        ['R cos(θ + α)', 'R cos θ cos α − R sin θ sin α', 'Use for a cos θ − b sin θ'],
        ['R cos(θ − α)', 'R cos θ cos α + R sin θ sin α', 'Use for a cos θ + b sin θ']
      ]),
      p('In every case R = √(a² + b²), and tan α is (the coefficient matched with sin α) ÷ (the coefficient matched with cos α). With positive a and b, α is acute.'),
      ex('Example 5.1', 'Express 3 sin θ + 4 cos θ in the form R sin(θ + α), where R > 0 and 0 < α < 90°. Hence find the maximum value and the smallest positive θ at which it occurs.',
        ['R cos α = 3, R sin α = 4', 'R = √(9 + 16) = 5; tan α = 4/3, α = 53.13°', '3 sin θ + 4 cos θ = 5 sin(θ + 53.13°)', 'Max of sin is 1, so the max value is 5, when θ + 53.13° = 90°, θ = 36.87°'],
        '5 sin(θ + 53.1°); max 5 at θ = 36.9°'),
      ex('Example 5.2: solving with the R-form', 'Solve 3 sin θ + 4 cos θ = 2 for 0° ≤ θ < 360°.',
        ['5 sin(θ + 53.13°) = 2, so sin(θ + 53.13°) = 0.4', 'Interval for θ + 53.13°: 53.13° ≤ θ + 53.13° < 413.13°', 'Principal value 23.58° is outside the interval. Other solutions: 180° − 23.58° = 156.42°, and 23.58° + 360° = 383.58°', 'Subtract 53.13°'],
        'θ = 103.3°, 330.4°'),
      ex('Example 5.3: a cos form', 'Express 2 cos x − 5 sin x in the form R cos(x + α), 0 < α < π/2, and find the minimum value of 1/(8 + 2 cos x − 5 sin x).',
        ['R cos(x + α) = R cos x cos α − R sin x sin α: R cos α = 2, R sin α = 5', 'R = √29, tan α = 5/2, α = 1.19 rad', '2 cos x − 5 sin x = √29 cos(x + 1.19)', 'The fraction is smallest when the denominator is largest: 8 + √29', 'Minimum value = 1/(8 + √29) ≈ 0.0747'],
        '√29 cos(x + 1.19); 1/(8 + √29)'),
      tryIt(num('lmt-1', T, 2, 'Find the minimum value of 7 + 5 sin θ − 12 cos θ.', -6, 0.001, 'R = √(25 + 144) = 13, so the minimum is 7 − 13 = −6.')),
      mistake('tan α = a/b instead of b/a. Do not memorise which way round: write R cos α = … and R sin α = … from your expansion, then divide sin by cos.'),
      exercise('Exercise C · R-forms', [
        q('Express sin θ + √3 cos θ in the form R sin(θ + α), 0 < α < 90°.', '2 sin(θ + 60°)'),
        q('Express 5 cos x + 12 sin x in the form R cos(x − α), and state the maximum value and the smallest positive x where it occurs.', ['13 cos(x − 67.4°)', 'max 13 at x = 67.4°']),
        q('Solve 5 cos x + 12 sin x = 6.5 for 0° ≤ x < 360°.', 'cos(x − 67.38°) = ½: x = 7.4°, 127.4°'),
        q('Find the maximum and minimum values of 1/(10 + 3 sin θ + 4 cos θ).', ['max 1/5 (when the sine part is −5)', 'min 1/15']),
        q('Express 7 sin 2x − 24 cos 2x in the form R sin(2x − α) and hence solve 7 sin 2x − 24 cos 2x = 12.5 for 0° ≤ x < 180°.', ['25 sin(2x − 73.74°)', 'sin(2x − 73.74°) = ½: x = 51.9°, 111.9°'], undefined, 'P'),
        q('Show that a sin θ + b cos θ can always be written as R sin(θ + α), giving R and tan α in terms of a and b.', 'R cos α = a, R sin α = b; R = √(a² + b²), tan α = b/a', undefined, 'E')
      ]),

      h('Skill 6: proving identities'),
      p('A proof shows that two expressions are equal for every value. Do not treat it as an equation: never "do the same thing to both sides". Start with the more complicated side and transform it, one justified line at a time, into the other side.'),
      table(['Tactic', 'When'], [
        ['Write everything in sin and cos', 'Lots of tan, sec, cosec, cot'],
        ['Expand double angles', 'One side has 2θ and the other θ'],
        ['Combine fractions over a common denominator', 'A sum or difference of fractions'],
        ['Use sin² + cos² = 1, 1 + tan² = sec², 1 + cot² = cosec²', 'Squared terms appear'],
        ['Factorise', 'Common factors or a difference of squares appear']
      ]),
      ex('Example 6.1', 'Prove that (1 − cos 2θ)/sin 2θ ≡ tan θ.',
        ['LHS = (1 − (1 − 2 sin² θ))/(2 sin θ cos θ)', '= 2 sin² θ/(2 sin θ cos θ)', '= sin θ/cos θ = tan θ = RHS'],
        'Proved'),
      ex('Example 6.2', 'Prove that cot θ − tan θ ≡ 2 cot 2θ.',
        ['LHS = cos θ/sin θ − sin θ/cos θ = (cos² θ − sin² θ)/(sin θ cos θ)', 'Top: cos 2θ. Bottom: ½ sin 2θ', '= cos 2θ/(½ sin 2θ) = 2 cot 2θ = RHS'],
        'Proved'),
      ex('Example 6.3', 'Prove that (sin 3x)/(sin x) − (cos 3x)/(cos x) ≡ 2.',
        ['Common denominator: (sin 3x cos x − cos 3x sin x)/(sin x cos x)', 'Top is sin(3x − x) = sin 2x (addition formula)', '= sin 2x/(sin x cos x) = 2 sin x cos x/(sin x cos x) = 2'],
        'Proved'),
      watch('Use ≡ (or "LHS = … = RHS") and end with a conclusion. Edexcel withholds the final mark if the argument works backwards from the answer or has steps missing.'),
      exercise('Exercise D · Proofs', [
        q('Prove that (sin 2x)/(1 + cos 2x) ≡ tan x.', '2 sin x cos x/(2 cos² x) = tan x'),
        q('Prove that cos⁴ x − sin⁴ x ≡ cos 2x.', '(cos² x − sin² x)(cos² x + sin² x) = cos 2x × 1'),
        q('Prove that tan x + cot x ≡ 2 cosec 2x.', '(sin² x + cos² x)/(sin x cos x) = 1/(½ sin 2x) = 2 cosec 2x'),
        q('Prove that sin(A + B) sin(A − B) ≡ sin² A − sin² B.', 'Expand: sin² A cos² B − cos² A sin² B; replace cos² by 1 − sin² and simplify', undefined, 'P'),
        q('Prove that (1 + sin 2x + cos 2x)/(1 + sin 2x − cos 2x) ≡ cot x.', 'Top: 2 cos² x + 2 sin x cos x = 2 cos x(cos x + sin x); bottom: 2 sin² x + 2 sin x cos x = 2 sin x(sin x + cos x); ratio cot x', undefined, 'E')
      ]),

      h('Skill 7: modelling with trigonometric functions'),
      p('Anything that repeats regularly (tides, temperatures through a day, a Ferris wheel, a spring) can be modelled by a sine or cosine wave. For a model like H = c + R sin(kt + α):'),
      table(['Part', 'Meaning'], [
        ['c', 'The centre line (mean value)'],
        ['R', 'The amplitude: max = c + R, min = c − R'],
        ['k', 'Sets the period: period = 360°/k (or 2π/k in radians)'],
        ['α', 'The phase shift: when the peaks happen']
      ]),
      ex('Example 7.1', 'The depth of water in a harbour, D metres, t hours after midnight, is modelled by D = 5 + 1.5 sin(30t)° + 2 cos(30t)°. Find the maximum depth and the first time it occurs.',
        ['1.5 sin(30t) + 2 cos(30t) = R sin(30t + α): R cos α = 1.5, R sin α = 2', 'R = √(2.25 + 4) = 2.5, tan α = 4/3, α = 53.13°', 'D = 5 + 2.5 sin(30t + 53.13°)°: max depth 7.5 m', 'When 30t + 53.13 = 90: t = 1.229 h, about 1 h 14 min after midnight'],
        '7.5 m at about 01:14'),
      ex('Example 7.2', 'The temperature θ °C, t hours after midnight, is modelled by θ = 12 + 5 sin(15t − 120)°. Find the maximum and minimum temperatures and when they occur, and the period.',
        ['Max 12 + 5 = 17 °C when 15t − 120 = 90, t = 14 (2 pm)', 'Min 12 − 5 = 7 °C when 15t − 120 = −90, t = 2 (2 am)', 'Period 360/15 = 24 hours: one cycle per day, as expected'],
        '17 °C at 2 pm; 7 °C at 2 am; 24 h'),
      problem('Typical criticism questions: the model predicts exactly the same pattern every day; real tides vary with the moon\'s cycle and weather; the model may give impossible values outside the time range it was built for.'),
      link('Small-angle approximations (sin θ ≈ θ, cos θ ≈ 1 − θ²/2, tan θ ≈ θ) and the reciprocal and inverse trig functions are in the Trigonometric functions and Radians lessons.'),

      h('Exam questions'),
      exam('(a) Express 2 sin θ − 1.5 cos θ in the form R sin(θ − α), where R > 0 and 0 < α < π/2. Give α to 4 decimal places. [3]\n(b) Hence find the maximum value of 2 sin θ − 1.5 cos θ and the smallest positive θ at which it occurs. [3]\n(c) Solve 2 sin θ − 1.5 cos θ = 1 for 0 ≤ θ < 2π. [4]', 10,
        ['(a) R = √(4 + 2.25) = 2.5 (B1)', '(a) tan α = 1.5/2 (M1)', '(a) α = 0.6435 (A1)', '(b) Max = 2.5 (B1)', '(b) θ − 0.6435 = π/2 (M1)', '(b) θ = 2.2143 (A1)',
          '(c) sin(θ − 0.6435) = 0.4 (M1)', '(c) θ − 0.6435 = 0.4115 or π − 0.4115 (M1)', '(c) θ = 1.055 (A1)', '(c) θ = 3.374 (A1)'],
        'In (c), check the interval for θ − α: −0.6435 ≤ θ − α < 5.6397, so 0.4115 and 2.7301 are the only values.',
        ['(a) 2.5 sin(θ − 0.6435)', '(b) max 2.5 at θ = π/2 + 0.6435 = 2.2143', '(c) θ = 0.4115 + 0.6435 = 1.055 and 2.7301 + 0.6435 = 3.374']),
      exam('(a) Show that cos 2x + sin x can be written as 1 + sin x − 2 sin² x. [1]\n(b) Hence solve cos 2x + sin x = 1 for 0° ≤ x < 360°. [4]\n(c) Prove that (cos 2x + sin x − 1)/(cos x) ≡ tan x(1 − 2 sin x), stating any values of x for which it is not valid. [3]', 8,
        ['(a) Uses cos 2x = 1 − 2 sin² x (B1)', '(b) sin x − 2 sin² x = 0 (M1)', '(b) sin x(1 − 2 sin x) = 0 (M1)', '(b) x = 0°, 180° (A1)', '(b) x = 30°, 150° (A1)',
          '(c) Numerator = sin x − 2 sin² x = sin x(1 − 2 sin x) (M1)', '(c) Divides by cos x to get tan x(1 − 2 sin x) (A1)', '(c) Not valid where cos x = 0 (x = 90°, 270°) (B1)'],
        'Do not divide by sin x in (b): you would lose x = 0° and 180°.'),
      exam('Given that sin A = 4/5 and A is obtuse, and cos B = 12/13 and B is acute:\n(a) find the exact value of sin(A − B). [3]\n(b) find the exact value of tan 2A. [3]', 6,
        ['(a) cos A = −3/5, sin B = 5/13 (B1)', '(a) sin A cos B − cos A sin B (M1)', '(a) 48/65 + 15/65 = 63/65 (A1)', '(b) tan A = −4/3 (B1)', '(b) 2 tan A/(1 − tan² A) (M1)', '(b) (−8/3)/(1 − 16/9) = 24/7 (A1)'],
        'Obtuse means second quadrant: cos and tan are negative there.'),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('Find the exact value of cos 105° − cos 15°.', '−√6/2 (cos 105° = (√2 − √6)/4 and cos 15° = (√6 + √2)/4)'),
        q('Solve 2 cos 2x = 1 − sin x for 0 ≤ x < 2π.', '4 sin² x − sin x − 1 = 0; sin x = 0.640 or −0.390: x = 0.695, 2.45, 3.54, 5.88'),
        q('Express 4 sin x + 3 cos x as R sin(x + α) and find the range of f(x) = 4 sin x + 3 cos x + 2.', ['5 sin(x + 36.87°)', '−3 ≤ f(x) ≤ 7']),
        q('Prove that sin 3x ≡ 3 sin x − 4 sin³ x.', 'sin(2x + x) = 2 sin x cos² x + (1 − 2 sin² x) sin x; use cos² x = 1 − sin² x'),
        q('Hence solve sin 3x = 2 sin x for 0° < x < 180°.', '3 − 4 sin² x = 2 (sin x ≠ 0): sin x = ½, x = 30°, 150°', undefined, 'P'),
        q('A Ferris wheel car has height h = 20 − 18 cos(12t)° metres, t minutes after boarding. Find the period, the maximum height, and the total time per revolution that the car is above 29 m.', ['period 30 min', 'max 38 m', 'cos(12t) < −½: 10 < t < 20, so 10 minutes'], undefined, 'E')
      ]),
      stretch('Sums to products, and tan(θ/2)', [
        p('Adding sin(A + B) and sin(A − B) gives 2 sin A cos B. Setting P = A + B and Q = A − B turns this round: sin P + sin Q ≡ 2 sin((P + Q)/2) cos((P − Q)/2). These factor formulae make some equations very quick.'),
        ex('Stretch example', 'Solve sin 5x + sin x = 0 for 0 < x < π/2.',
          ['2 sin 3x cos 2x = 0', 'sin 3x = 0: 3x = π, so x = π/3', 'cos 2x = 0: 2x = π/2, so x = π/4'],
          'x = π/4, π/3'),
        p('The substitution t = tan(θ/2) gives sin θ = 2t/(1 + t²) and cos θ = (1 − t²)/(1 + t²), which turns any a sin θ + b cos θ = c into a quadratic in t. It is not on the Edexcel A level spec, but is a favourite in STEP and MAT.')
      ])
    ],
    summary: [
      'sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B; tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B)',
      'sin 2A = 2 sin A cos A; cos 2A = cos² A − sin² A = 2cos² A − 1 = 1 − 2 sin² A; tan 2A = 2 tan A/(1 − tan² A)',
      'Exact values: split into 30°, 45°, 60°; use a right triangle and CAST for given ratios',
      'Equations: one function of one angle; factorise, never divide by sin x; adjust the interval for 2x or x + α',
      'a sin θ + b cos θ = R sin(θ + α): R = √(a² + b²), find α from R cos α and R sin α. Max R, min −R',
      'Proofs: start from the harder side, one justified line at a time, finish with "= RHS"',
      'Models: c ± R are the max and min; period = 360°/k'
    ],
    checks: [
      mcq('lc-mt-1', T, 1, 'R for 5 sin θ + 12 cos θ is…', ['13', '17', '7', '√17'], '√(25 + 144) = 13.')
    ],
    quiz: [
      mcq('lq-mt-1', T, 1, 'sin(A + B) ≡ ?', ['sin A cos B + cos A sin B', 'sin A + sin B', 'sin A sin B + cos A cos B', 'sin A cos B − cos A sin B'], 'The addition formula.'),
      mcq('lq-mt-2', T, 2, 'The exact value of sin 75° is…', ['(√6 + √2)/4', '(√6 − √2)/4', '(√3 + 1)/2', '√3/2 + √2/2'], 'sin(45° + 30°).'),
      mcq('lq-mt-3', T, 2, 'To solve 3 cos 2x − cos x + 2 = 0 you replace cos 2x with…', ['2 cos² x − 1', '1 − 2 sin² x', '2 sin x cos x', 'cos² x + sin² x'], 'Keep everything in cos x.'),
      num('lq-mt-4', T, 2, 'How many solutions does sin 2x = sin x have for 0 ≤ x ≤ 2π?', 5, 0.001, 'sin x = 0 gives 0, π, 2π; cos x = ½ gives π/3, 5π/3.'),
      num('lq-mt-5', T, 2, '3 sin θ + 4 cos θ = R sin(θ + α). α in degrees (1 d.p.)?', 53.1, 0.05, 'tan α = 4/3.', '°'),
      num('lq-mt-6', T, 2, 'Maximum value of 1/(10 + 3 sin θ + 4 cos θ)?', 0.2, 0.001, 'The denominator is smallest at 10 − 5 = 5.'),
      num('lq-mt-7', T, 3, 'D = 5 + 1.5 sin(30t)° + 2 cos(30t)°. Maximum depth (m)?', 7.5, 0.01, 'R = 2.5, so 5 + 2.5.', 'm'),
      short('lq-mt-8', T, 2, 'Explain why you must not divide both sides of sin 2x = sin x by sin x.', ['Dividing by sin x assumes sin x ≠ 0', 'It loses the solutions where sin x = 0 (x = 0, π, 2π)'], 'Factorise instead.', 2)
    ]
  }
]
