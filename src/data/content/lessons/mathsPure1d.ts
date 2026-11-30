import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 1, chapters 9–10 (trigonometric ratios; trigonometric identities and equations),
// revision style in the l-mrev-parametric format. All values checked with Python.

const T9 = 'maths-pure1-9', T10 = 'maths-pure1-10'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
const rad = (d: number) => (d * Math.PI) / 180

const triLabels = svg(620, 220, [
  path('M60 180 L330 180 L230 40 Z', { color: col.blue, fill: 'none' }),
  lbl(48, 194, 'A', col.gold, 'middle', 13), lbl(342, 194, 'B', col.gold, 'middle', 13), lbl(230, 30, 'C', col.gold, 'middle', 13),
  lbl(195, 198, 'c', col.purple, 'middle', 13), lbl(292, 106, 'a', col.purple, 'middle', 13), lbl(132, 104, 'b', col.purple, 'middle', 13),
  lbl(380, 50, 'Side a is opposite angle A, and so on.', undefined, 'start', 11),
  lbl(380, 82, 'Cosine rule: a² = b² + c² − 2bc cos A', col.gold, 'start', 11),
  lbl(380, 104, 'Use with SAS or SSS', undefined, 'start', 10.5),
  lbl(380, 136, 'Sine rule: a/sin A = b/sin B = c/sin C', col.gold, 'start', 11),
  lbl(380, 158, 'Use with a side–angle pair', undefined, 'start', 10.5),
  lbl(380, 190, 'Area = ½ab sin C', col.gold, 'start', 11), lbl(380, 208, '(two sides and the angle between)', undefined, 'start', 10.5)
].join(''))

const ambiguous = (() => {
  // A at origin, AC = b = 10 at 40°, then a = 8 swings from C to two points on the base
  const s = 22, ox = 40, oy = 200
  const C = [10 * Math.cos(rad(40)), 10 * Math.sin(rad(40))]
  const c1 = 12.423, c2 = 2.898
  const P = (x: number, y: number) => `${(ox + x * s).toFixed(1)} ${(oy - y * s).toFixed(1)}`
  return svg(620, 230, [
    line(ox, oy, ox + 14 * s, oy, { opacity: 0.6 }),
    path(`M${P(0, 0)} L${P(C[0], C[1])} L${P(c1, 0)}`, { color: col.blue, fill: 'none' }),
    path(`M${P(C[0], C[1])} L${P(c2, 0)}`, { color: col.rose, fill: 'none', dash: '6 4' }),
    path(`M${P(c2 - 0.6, 0.8)} A ${8 * s} ${8 * s} 0 0 0 ${P(c1 + 0.4, 0.9)}`, { color: col.faint, fill: 'none', opacity: 0.35, dash: '3 4' }),
    dot(ox, oy), dot(ox + C[0] * s, oy - C[1] * s), dot(ox + c1 * s, oy, col.blue), dot(ox + c2 * s, oy, col.rose),
    lbl(ox - 6, oy + 16, 'A', col.gold, 'middle', 12), lbl(ox + C[0] * s, oy - C[1] * s - 10, 'C', col.gold, 'middle', 12),
    lbl(ox + c1 * s, oy + 18, 'B₁', col.blue, 'middle', 12), lbl(ox + c2 * s, oy + 18, 'B₂', col.rose, 'middle', 12),
    lbl(ox + 4 * s, oy - 4 * s, 'b = 10', undefined, 'end', 10.5), lbl(ox + 26, oy - 16, '40°', undefined, 'start', 10),
    lbl(400, 50, 'A = 40°, b = 10, a = 8', undefined, 'start', 11),
    lbl(400, 74, 'Side a (length 8) can swing to', undefined, 'start', 10.5), lbl(400, 90, 'meet the base in two places.', undefined, 'start', 10.5),
    lbl(400, 118, 'B₁ = 53.5° (acute)', col.blue, 'start', 11), lbl(400, 138, 'B₂ = 180° − 53.5° = 126.5°', col.rose, 'start', 11),
    lbl(400, 166, 'Both work, because 40° + 126.5° < 180°.', undefined, 'start', 10.5)
  ].join(''))
})()

const unitCircle = (() => {
  const cx = 160, cy = 130, R = 90, th = rad(35)
  const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th)
  return svg(620, 260, [
    arrow(cx - 120, cy, cx + 125, cy, { width: 1.2, opacity: 0.6 }), arrow(cx, cy + 115, cx, cy - 118, { width: 1.2, opacity: 0.6 }),
    circle(cx, cy, R, { color: col.blue, opacity: 0.8 }),
    line(cx, cy, px, py, { color: col.gold, width: 2 }), line(px, py, px, cy, { dash: '4 3', color: col.purple }),
    dot(px, py), lbl(px + 8, py - 6, '(cos θ, sin θ)', col.gold, 'start', 10.5), lbl(cx + 26, cy - 6, 'θ', undefined, 'start', 11),
    lbl(px + 4, cy - 30, 'sin θ', col.purple, 'start', 10), lbl((cx + px) / 2, cy + 14, 'cos θ', col.blue, 'middle', 10),
    lbl(cx + 60, cy - 70, 'A', col.green, 'middle', 14), lbl(cx - 60, cy - 70, 'S', col.green, 'middle', 14), lbl(cx - 60, cy + 80, 'T', col.green, 'middle', 14), lbl(cx + 60, cy + 80, 'C', col.green, 'middle', 14),
    lbl(340, 40, 'On a circle of radius 1:', undefined, 'start', 11),
    lbl(340, 60, 'x = cos θ, y = sin θ, gradient = tan θ', col.gold, 'start', 11),
    lbl(340, 92, 'CAST: which ratios are positive', col.green, 'start', 11),
    lbl(340, 112, 'A (0°–90°): all;  S (90°–180°): sin', undefined, 'start', 10.5),
    lbl(340, 130, 'T (180°–270°): tan;  C (270°–360°): cos', undefined, 'start', 10.5),
    lbl(340, 162, 'sin²θ + cos²θ = 1 is Pythagoras', col.purple, 'start', 11), lbl(340, 180, 'on this right-angled triangle.', undefined, 'start', 10.5),
    lbl(340, 212, 'Symmetries: sin(180° − θ) = sin θ', undefined, 'start', 10.5), lbl(340, 230, 'cos(360° − θ) = cos θ,  tan(180° + θ) = tan θ', undefined, 'start', 10.5)
  ].join(''))
})()

const solveSin = (() => {
  const X = (d: number) => 50 + d * 1.1, Y = (y: number) => 120 - y * 80
  return svg(620, 230, [
    arrow(50, Y(0), X(360) + 14, Y(0), { width: 1.2, opacity: 0.6 }), arrow(50, Y(-1.2), 50, Y(1.25), { width: 1.2, opacity: 0.6 }),
    plot(X(0), Y(-1.1), X(360) - X(0), Y(-1.1) - Y(1.1), d => Math.sin(rad(d)), 0, 360, -1.1, 1.1, { color: col.blue }),
    line(X(0), Y(0.4), X(360), Y(0.4), { color: col.gold, dash: '6 4' }),
    dot(X(23.58), Y(0.4)), dot(X(156.42), Y(0.4)),
    line(X(23.58), Y(0.4), X(23.58), Y(0), { dash: '3 3', opacity: 0.6 }), line(X(156.42), Y(0.4), X(156.42), Y(0), { dash: '3 3', opacity: 0.6 }),
    lbl(X(23.58), Y(0) + 16, '23.6°', col.gold, 'middle', 10), lbl(X(156.42), Y(0) + 16, '156.4°', col.gold, 'middle', 10),
    ...[90, 180, 270, 360].map(d => lbl(X(d), Y(0) + 30, `${d}°`, undefined, 'middle', 9.5)),
    lbl(X(360) - 4, Y(0.4) - 8, 'y = 0.4', col.gold, 'end', 10.5), lbl(X(270), Y(-1) + 20, 'y = sin x', col.blue, 'middle', 10.5),
    lbl(X(90), Y(1) - 10, 'symmetric about 90°', undefined, 'middle', 9.5),
    lbl(475, 60, 'Calculator gives 23.6°.', undefined, 'start', 10.5), lbl(475, 80, 'Symmetry gives', undefined, 'start', 10.5), lbl(475, 96, '180° − 23.6° = 156.4°.', col.gold, 'start', 10.5),
    lbl(475, 128, 'Then add 360° for', undefined, 'start', 10.5), lbl(475, 144, 'any later cycles in', undefined, 'start', 10.5), lbl(475, 160, 'the interval.', undefined, 'start', 10.5)
  ].join(''))
})()

export const mathsPure1dLessons: Lesson[] = [
  {
    id: 'l-mrev-trigratios', topicId: T9, subject: 'maths', title: 'Trigonometric ratios: sine and cosine rules, area and trig graphs', minutes: 85, mode: 'revise',
    intro: 'The cosine rule and sine rule (with when to use each and where they come from), the ambiguous case, area = ½ab sin C, problems with bearings, then sin, cos and tan for any angle using the unit circle, exact values, and the graphs and their transformations.',
    blocks: [
      spec(
        'Understand and use the sine and cosine rules and the area of a triangle in the form ½ab sin C (Pure 5.1)',
        'Understand and use the definitions of sine, cosine and tangent for all arguments; the sine, cosine and tangent functions; their graphs, symmetries and periodicity (Pure 5.1, 5.3)',
        'Know and use exact values of sin and cos for 0°, 30°, 45°, 60°, 90° and multiples thereof, and exact values of tan for 0°, 30°, 45°, 60° and multiples thereof (Pure 5.2)'
      ),
      keyterms([
        ['Cosine rule', 'a² = b² + c² − 2bc cos A. Rearranged: cos A = (b² + c² − a²)/(2bc).'],
        ['Sine rule', 'a/sin A = b/sin B = c/sin C.'],
        ['Ambiguous case', 'Given two sides and a non-included acute angle, there may be two possible triangles.'],
        ['Period', 'The length after which a graph repeats: 360° for sin and cos, 180° for tan.']
      ]),
      prior(['sin 30°', '½'], ['In a right-angled triangle, tan = ?', 'opposite/adjacent'], ['Which angle is opposite the longest side?', 'The largest angle']),

      h('Skill 1: the cosine rule'),
      diagram(triLabels, 'Label sides with lower-case letters opposite the matching capital angles.'),
      p('**Where it comes from:** drop a perpendicular from C and use Pythagoras in both right-angled triangles. The −2bc cos A term is the correction to Pythagoras: when A = 90°, cos A = 0 and it reduces to a² = b² + c².'),
      ex('Example 1.1: finding a side', 'In triangle ABC, CA = 7 cm, CB = 8 cm and angle C = 60°. Find AB.',
        ['Two sides and the angle between them: cosine rule', 'c² = 7² + 8² − 2(7)(8) cos 60°', '= 49 + 64 − 56 = 57', 'c = √57'],
        'AB = 7.55 cm (3 s.f.)'),
      ex('Example 1.2: finding an angle', 'A triangle has sides 5, 7 and 9 cm. Find its largest angle.',
        ['The largest angle is opposite the longest side (9)', 'cos θ = (5² + 7² − 9²)/(2 × 5 × 7) = −7/70 = −0.1', 'Why a negative cosine is fine: it means the angle is obtuse, and cos⁻¹ gives the obtuse angle directly'],
        '95.7°'),

      h('Skill 2: the sine rule and the ambiguous case'),
      ex('Example 2.1', 'In triangle ABC, A = 40°, B = 65° and a = 10 cm. Find b.',
        ['A side–angle pair (a and A) is known: sine rule', 'b/sin 65° = 10/sin 40°', 'b = 10 sin 65°/sin 40°'],
        'b = 14.1 cm'),
      diagram(ambiguous, 'Two triangles fit the same data: the side opposite the known angle is shorter than the other given side.'),
      ex('Example 2.2: the ambiguous case', 'In triangle ABC, A = 40°, b = 10 cm and a = 8 cm. Find the possible values of B.',
        ['sin B/10 = sin 40°/8, so sin B = 10 sin 40°/8 = 0.8035', 'B = 53.5° (calculator)', 'sin(180° − θ) = sin θ, so B = 180° − 53.5° = 126.5° also has this sine', 'Check: 40° + 126.5° = 166.5° < 180°, so a triangle still fits'],
        'B = 53.5° or 126.5°'),
      watch('The ambiguous case only happens when finding an angle with the sine rule. The cosine rule never gives two answers, so if you can use it to find an angle, do.'),
      p('**Area:** Area = ½ab sin C, where C is the angle between sides a and b. **Why:** the height from the top vertex is b sin C, so area = ½ × base × height = ½ × a × b sin C.'),
      ex('Example 2.3: a full problem', 'In triangle ABC, AB = 6 cm, BC = 9 cm and angle ABC = 110°. Find (a) AC (b) angle BAC (c) the area.',
        ['(a) Cosine rule: AC² = 36 + 81 − 108 cos 110° = 153.94, AC = 12.4 cm', '(b) Sine rule: sin A = 9 sin 110°/12.407 = 0.6816, A = 43.0°', 'A cannot be obtuse because B is already 110°, so there is no second answer', '(c) ½ × 6 × 9 × sin 110° = 25.4 cm²'],
        '12.4 cm; 43.0°; 25.4 cm²'),
      tip('Keep full calculator values (use ANS or store) between parts. Using the rounded 12.4 in part (b) can change the last digit.'),
      tryIt(mcq('lmtr-1', T9, 2, 'You know all three sides of a triangle. To find an angle, use…', ['the cosine rule', 'the sine rule', '½ab sin C', 'SOHCAHTOA'], 'SSS needs the cosine rule.')),

      h('Skill 3: trig ratios for any angle'),
      diagram(unitCircle, 'Defining sin and cos as coordinates on the unit circle works for every angle, not just acute ones.'),
      table(['θ', '0°', '30°', '45°', '60°', '90°'], [
        ['sin θ', '0', '½', '√2/2', '√3/2', '1'],
        ['cos θ', '1', '√3/2', '√2/2', '½', '0'],
        ['tan θ', '0', '√3/3', '1', '√3', 'undefined']
      ]),
      ex('Example 3.1: exact values', 'Find the exact values of (a) sin 210° (b) cos 300° (c) tan 135°.',
        ['(a) 210° is in the third quadrant (T: only tan positive); reference angle 30°; sin 210° = −sin 30°', '(b) 300° in the fourth quadrant (C: cos positive); reference 60°; cos 300° = +cos 60°', '(c) 135° in the second quadrant (S); reference 45°; tan 135° = −tan 45°'],
        '−½; ½; −1'),
      p('**Graphs:** y = sin x and y = cos x have period 360° and range −1 to 1; cos is sin shifted 90° left. y = tan x has period 180° and vertical asymptotes at 90°, 270°, … where cos x = 0. Transformations work as for any function: y = 2 sin x stretches vertically by 2; y = sin 2x squashes horizontally by ½ (period 180°); y = cos(x + 30°) shifts 30° left.'),
      exercise('Exercise A · Trig ratios', [
        q('Find the side c when a = 12, b = 15 and C = 40°.', 'c² = 144 + 225 − 360 cos 40° = 93.2, c = 9.65'),
        q('A triangle has sides 4, 6 and 8. Find the smallest angle.', 'Opposite 4: cos θ = (36 + 64 − 16)/96 = 0.875, θ = 29.0°'),
        q('Find the area of a triangle with sides 7 cm and 8 cm and an included angle of 60°.', '½ × 7 × 8 × sin 60° = 14√3 = 24.2 cm²'),
        q('In triangle PQR, P = 30°, q = 12 and p = 7. Show that there are two possible values for angle Q and find them.', 'sin Q = 12 sin 30°/7 = 0.857: Q = 59.0° or 121.0°, and 30° + 121° < 180°', undefined, 'P'),
        q('Ship B is 8 km from port A on a bearing of 050°. Ship C is 5 km from A on a bearing of 120°. Find the distance BC.', 'Angle BAC = 70°: BC² = 64 + 25 − 80 cos 70° = 61.6, BC = 7.85 km', undefined, 'P'),
        q('Sketch y = sin(x + 60°) for 0° ≤ x ≤ 360° and state where it crosses the x-axis.', 'Shift left 60°: crosses at x = 120° and 300°; y-intercept √3/2', undefined, 'P'),
        q('Show that the area of a triangle with sides a and b and included angle C is greatest when C = 90°.', '½ab sin C is greatest when sin C = 1, i.e. C = 90°', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('In triangle ABC, AB = 6 cm, BC = 9 cm and angle ABC = 110°.\n(a) Find the length AC. [2]\n(b) Find the size of angle BAC. [2]\n(c) Find the area of the triangle. [2]', 6,
        ['(a) AC² = 6² + 9² − 2(6)(9)cos 110° (M1)', '(a) AC = 12.4 cm (A1)', '(b) sin A/9 = sin 110°/12.4 (M1)', '(b) A = 43.0° (A1)', '(c) ½ × 6 × 9 × sin 110° (M1)', '(c) = 25.4 cm² (A1)'],
        'cos 110° is negative, so −2bc cos 110° adds: AC must be longer than √(36 + 81). That is a quick sense check.',
        ['AC² = 117 + 36.94 = 153.94', 'sin A = 0.682, A = 43.0°', 'Area = 27 sin 110° = 25.4']),
      exam('The triangle XYZ has XY = 10 cm, YZ = 8 cm and angle YXZ = 40°.\n(a) Find the two possible values of angle XZY, to 1 d.p. [3]\n(b) Find the length XZ in the case where angle XZY is obtuse. [3]', 6,
        ['(a) sin Z/10 = sin 40°/8 (M1)', '(a) Z = 53.5° (A1)', '(a) Z = 126.5° (A1)', '(b) Angle Y = 180° − 40° − 126.5° = 13.5° (M1)', '(b) XZ/sin 13.5° = 8/sin 40° (M1)', '(b) XZ = 2.90 cm (A1)'],
        undefined,
        ['sin Z = 10 sin 40°/8 = 0.8035', 'Z = 53.46° or 126.54°', 'Obtuse case: Y = 13.46°', 'XZ = 8 sin 13.46°/sin 40° = 2.90 cm']),
      stretch('Proving the sine rule', [
        p('Drop a perpendicular of height h from C to AB. In the left triangle h = b sin A; in the right one h = a sin B. So b sin A = a sin B, which rearranges to a/sin A = b/sin B. Dropping a perpendicular from a different vertex brings in c/sin C. The ratio a/sin A also equals the diameter of the circle through A, B and C.')
      ]),
      link('PMT\'s Pure Year 1 chapter 9 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Cosine rule for SAS (side) or SSS (angle); the largest angle is opposite the longest side', 'Sine rule when you know a side–angle pair; finding an angle may give two answers (θ and 180° − θ)', 'Area = ½ab sin C with C between a and b', 'Unit circle: cos θ = x, sin θ = y; CAST tells you the signs', 'sin and cos have period 360°, tan 180°; know the exact values for 30°, 45°, 60°'],
    checks: [mcq('lc-mtr-1', T9, 1, 'sin 150° = ?', ['½', '−½', '√3/2', '−√3/2'], 'sin(180° − 30°) = sin 30°.')],
    quiz: [
      mcq('lq-mtr-1', T9, 1, 'cos 300° = ?', ['½', '−½', '√3/2', '−√3/2'], 'Fourth quadrant: cos positive, reference 60°.'),
      mcq('lq-mtr-2', T9, 2, 'The period of y = tan x is…', ['180°', '360°', '90°', '720°'], 'tan repeats every 180°.'),
      num('lq-mtr-3', T9, 2, 'c² = 7² + 8² − 2·7·8·cos 60°. Find c (2 d.p.).', 7.55, 0.01, '√57.'),
      num('lq-mtr-4', T9, 2, 'Area of a triangle with sides 6 and 9 and included angle 110° (1 d.p.)?', 25.4, 0.1, '27 sin 110°.'),
      short('lq-mtr-5', T9, 3, 'A = 40°, b = 10, a = 8. Find both possible values of B.', ['sin B = 10 sin 40°/8', 'B = 53.5°', 'B = 126.5°'], 'Use sin(180° − θ) = sin θ.', 3)
    ]
  },

  {
    id: 'l-mrev-trigeqns', topicId: T10, subject: 'maths', title: 'Trigonometric identities and equations', minutes: 85, mode: 'revise',
    intro: 'The two Year 1 identities (tan θ = sin θ/cos θ and sin²θ + cos²θ = 1) and why they are true, proving identities, then solving equations in a given interval: simple equations, sin(nx) and sin(x + α), quadratics in sin or cos, and equations that need an identity first. Every solution is checked against the graph.',
    blocks: [
      spec(
        'Understand and use tan θ = sin θ/cos θ and sin²θ + cos²θ = 1 (Pure 5.3, 5.5)',
        'Solve simple trigonometric equations in a given interval, including quadratic equations in sin, cos and tan and equations involving multiples of the unknown angle (Pure 5.7)',
        'Construct proofs involving sin, cos and tan (Pure 5.5, 1.1)'
      ),
      keyterms([
        ['Identity (≡)', 'True for every value of the variable, e.g. sin²θ + cos²θ ≡ 1.'],
        ['Principal value', 'The angle your calculator gives for sin⁻¹, cos⁻¹ or tan⁻¹.'],
        ['Interval', 'The range of angles you want solutions in, e.g. 0° ≤ x < 360°.']
      ]),
      prior(['sin⁻¹(0.5)', '30°'], ['Factorise 2s² − s − 1', '(2s + 1)(s − 1)'], ['Which quadrants have cos negative?', 'Second and third']),

      h('Skill 1: the identities'),
      p('**Why they are true:** on the unit circle, the point at angle θ is (cos θ, sin θ). Pythagoras in the right-angled triangle gives cos²θ + sin²θ = 1. The gradient of the radius is rise/run = sin θ/cos θ, which is tan θ.'),
      f('tan θ ≡ sin θ/cos θ        sin²θ + cos²θ ≡ 1', 'Rearranged: sin²θ ≡ 1 − cos²θ,  cos²θ ≡ 1 − sin²θ'),
      ex('Example 1.1: proving an identity', 'Prove that tan θ + 1/tan θ ≡ 1/(sin θ cos θ).',
        ['Start with the more complicated side (the left)', 'Write in sin and cos: sin θ/cos θ + cos θ/sin θ', 'Common denominator: (sin²θ + cos²θ)/(sin θ cos θ)', 'Use sin²θ + cos²θ ≡ 1: = 1/(sin θ cos θ) = RHS'],
        'LHS ≡ RHS, proved'),
      watch('Prove identities by working on one side until it becomes the other. Do not write the identity down and manipulate both sides at once, which assumes what you are trying to prove.'),
      ex('Example 1.2: using a given value', 'Given sin θ = 3/5 and θ is obtuse, find the exact values of cos θ and tan θ.',
        ['cos²θ = 1 − 9/25 = 16/25, so cos θ = ±4/5', 'θ obtuse (second quadrant): cos negative, so cos θ = −4/5', 'tan θ = (3/5)/(−4/5) = −3/4'],
        'cos θ = −4/5, tan θ = −3/4'),

      h('Skill 2: solving simple equations'),
      diagram(solveSin, 'Every horizontal line cuts y = sin x twice per cycle. The graph shows where the second solution is.'),
      table(['Equation', 'Second solution in 0°–360°', 'Why'], [
        ['sin x = k', '180° − α', 'The sine graph is symmetric about 90°'],
        ['cos x = k', '360° − α', 'The cosine graph is symmetric about 0° (and 180°)'],
        ['tan x = k', 'α + 180°', 'tan has period 180°']
      ]),
      ex('Example 2.1', 'Solve, for 0° ≤ x < 360°: (a) sin x = 0.4 (b) cos x = −0.3 (c) tan x = 2.',
        ['(a) α = sin⁻¹ 0.4 = 23.6°; second: 180° − 23.6° = 156.4°', '(b) α = cos⁻¹(−0.3) = 107.5° (calculator already gives the obtuse one); second: 360° − 107.5° = 252.5°', '(c) α = 63.4°; second: 63.4° + 180° = 243.4°'],
        '23.6°, 156.4°; 107.5°, 252.5°; 63.4°, 243.4°'),
      ex('Example 2.2: a negative principal value', 'Solve sin x = −0.6 for −180° ≤ x ≤ 180°.',
        ['α = sin⁻¹(−0.6) = −36.9° (in the interval)', 'Symmetry about −90°: the other is −180° − (−36.9°) = −143.1°', 'Check with CAST: sine negative in the third and fourth quadrants ✓'],
        '−36.9°, −143.1°'),

      h('Skill 3: multiple and shifted angles'),
      p('**Method for sin(nx) = k:** let u = nx and transform the interval too (multiply it by n). Solve for u in the new, longer interval, then divide by n. **Why:** sin 2x completes two cycles in 0°–360°, so it has twice as many solutions; widening the interval for u finds them all.'),
      ex('Example 3.1', 'Solve sin 2x = √3/2 for 0° ≤ x < 360°.',
        ['Let u = 2x; then 0° ≤ u < 720°', 'sin u = √3/2: u = 60°, 120° (first cycle)', 'Add 360°: u = 420°, 480°', 'Divide by 2'],
        'x = 30°, 60°, 210°, 240°'),
      ex('Example 3.2: a shift', 'Solve cos(x − 30°) = 0.5 for 0° ≤ x < 360°.',
        ['Let u = x − 30°; then −30° ≤ u < 330°', 'cos u = 0.5: u = 60° or 300° (−60° is outside −30°)', 'x = u + 30°'],
        'x = 90°, 330°'),
      mistake('Dividing too early. Solving sin 2x = 0.5 by "x = ½ sin⁻¹ 0.5 = 15°" then using 180° − 15° gives 165°, which is wrong. Find all values of 2x first (30°, 150°, 390°, 510°), then halve.'),
      tryIt(mcq('lmte-1', T10, 2, 'How many solutions does sin 3x = 0.5 have for 0° ≤ x < 360°?', ['6', '2', '3', '4'], '3 cycles, two solutions each.')),

      h('Skill 4: quadratics and using identities'),
      ex('Example 4.1: a quadratic in sin', 'Solve 2sin²x − sin x − 1 = 0 for 0° ≤ x < 360°.',
        ['Treat as a quadratic in s = sin x: (2s + 1)(s − 1) = 0', 's = 1: x = 90°', 's = −½: x = 210°, 330° (third and fourth quadrants)'],
        'x = 90°, 210°, 330°'),
      ex('Example 4.2: using sin² + cos² = 1', 'Solve 2cos²x + 3 sin x = 3 for 0° ≤ x < 360°.',
        ['Mixed sin and cos: replace cos²x by 1 − sin²x', '2 − 2sin²x + 3 sin x = 3', '2sin²x − 3 sin x + 1 = 0 ⇒ (2 sin x − 1)(sin x − 1) = 0', 'sin x = ½: x = 30°, 150°; sin x = 1: x = 90°'],
        'x = 30°, 90°, 150°'),
      ex('Example 4.3: using tan', 'Solve 5 sin x = 3 cos x for 0° ≤ x < 360°.',
        ['Divide by cos x (allowed: if cos x = 0 then sin x = ±1 and the equation fails)', 'tan x = 3/5', 'x = 31.0°, 211.0°'],
        'x = 31.0°, 211.0°'),
      mistake('Never divide both sides by sin x or cos x when it could be zero, or you lose solutions. For sin x cos x = ½ sin x, factorise: sin x(cos x − ½) = 0, giving sin x = 0 as well as cos x = ½.'),
      exercise('Exercise A · Identities and equations', [
        q('Prove that (sin x + cos x)² ≡ 1 + 2 sin x cos x.', 'Expand: sin²x + 2 sin x cos x + cos²x = 1 + 2 sin x cos x'),
        q('Solve 3 tan x = −1 for 0° ≤ x < 360°.', 'α = −18.4°; x = 161.6°, 341.6°'),
        q('Solve tan 2x = 1/√3 for 0° ≤ x < 360°.', '2x = 30°, 210°, 390°, 570°: x = 15°, 105°, 195°, 285°'),
        q('Solve 4cos²x = 3 for 0° ≤ x < 360°.', 'cos x = ±√3/2: x = 30°, 150°, 210°, 330°', undefined, 'P'),
        q('Solve sin x = 2 cos x for −180° ≤ x ≤ 180°.', 'tan x = 2: x = 63.4°, −116.6°', undefined, 'P'),
        q('Solve 2sin²x + 5 cos x = −1 for 0° ≤ x < 360°.', '2 − 2cos²x + 5 cos x + 1 = 0 ⇒ 2cos²x − 5cos x − 3 = 0 ⇒ (2cos x + 1)(cos x − 3) = 0 ⇒ cos x = −½: 120°, 240°', undefined, 'P'),
        q('Solve sin x cos x = ½ sin x for 0° ≤ x ≤ 360°.', 'sin x(cos x − ½) = 0: x = 0°, 60°, 180°, 300°, 360°', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('(a) Show that 4sin²x + 9 cos x − 6 = 0 can be written as 4cos²x − 9 cos x + 2 = 0. [2]\n(b) Hence solve, for 0° ≤ x < 360°, 4sin²x + 9 cos x − 6 = 0, giving answers to 1 d.p. [4]\n(c) Hence find the smallest positive solution of 4sin²(2θ) + 9 cos(2θ) − 6 = 0. [2]', 8,
        ['(a) Replace sin²x with 1 − cos²x (M1)', '(a) 4 − 4cos²x + 9 cos x − 6 = 0 ⇒ 4cos²x − 9 cos x + 2 = 0 (A1*)', '(b) (4 cos x − 1)(cos x − 2) = 0 (M1)', '(b) cos x = ¼ (cos x = 2 has no solutions since −1 ≤ cos x ≤ 1) (A1)', '(b) x = 75.5° (A1)', '(b) x = 284.5° (A1)', '(c) 2θ = 75.5° (M1)', '(c) θ = 37.8° (A1)'],
        'State why cos x = 2 is rejected. In (c), "hence" means use (b): 2θ takes the values you just found.',
        ['4(1 − cos²x) + 9 cos x − 6 = 0', '4cos²x − 9 cos x + 2 = 0 = (4c − 1)(c − 2)', 'cos x = ¼: x = 75.52°, 284.48°', '2θ = 75.52° gives θ = 37.76°']),
      exam('(a) Given that 2 sin θ = 5 cos θ, find the value of tan θ. [1]\n(b) Hence solve 2 sin(x + 40°) = 5 cos(x + 40°) for 0° ≤ x < 360°, giving answers to 1 d.p. [4]', 5,
        ['(a) tan θ = 5/2 (B1)', '(b) tan(x + 40°) = 2.5 (M1)', '(b) x + 40° = 68.2° or 248.2° (interval 40° to 400°) (M1 A1)', '(b) x = 28.2°, 208.2° (A1)'],
        undefined,
        ['tan⁻¹ 2.5 = 68.20°', 'x + 40° in [40°, 400°): 68.20°, 248.20°', 'x = 28.2°, 208.2°']),
      stretch('Why cos⁻¹ never gives a negative angle', [
        p('sin, cos and tan are many-to-one, so the inverse functions must choose one answer. sin⁻¹ and tan⁻¹ give values from −90° to 90°, and cos⁻¹ gives values from 0° to 180°. Those ranges are chosen so each function is one-to-one there. This is why your calculator gives cos⁻¹(−0.3) = 107.5° directly, but sin⁻¹(−0.6) = −36.9°, a negative angle you may need to adjust into the interval.')
      ]),
      link('PMT\'s Pure Year 1 chapter 10 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['tan θ ≡ sin θ/cos θ; sin²θ + cos²θ ≡ 1 (Pythagoras on the unit circle)', 'Prove identities by changing one side into the other', 'Second solutions: sin 180° − α; cos 360° − α; tan α + 180°; then add 360° (180° for tan)', 'sin(nx) or sin(x + a): transform the interval first, solve, then transform back', 'Quadratics: replace cos² or sin² to get one function; factorise, never divide by something that could be 0'],
    checks: [mcq('lc-mte-1', T10, 1, 'If sin x = 0.4 has the solution 23.6°, the other solution in 0°–360° is…', ['156.4°', '336.4°', '203.6°', '66.4°'], '180° − 23.6°.')],
    quiz: [
      mcq('lq-mte-1', T10, 1, 'cos²θ is identical to…', ['1 − sin²θ', 'sin²θ − 1', '1 + sin²θ', 'tan²θ'], 'From sin² + cos² = 1.'),
      mcq('lq-mte-2', T10, 2, 'Solutions of tan x = 2 in 0°–360°?', ['63.4°, 243.4°', '63.4°, 116.6°', '63.4°, 296.6°', '63.4° only'], 'Period 180°.'),
      num('lq-mte-3', T10, 2, 'How many solutions does sin 2x = √3/2 have for 0° ≤ x < 360°?', 4, 0, '30°, 60°, 210°, 240°.'),
      num('lq-mte-4', T10, 3, 'Smallest positive x with cos(x − 30°) = 0.5?', 90, 0, 'u = 60° gives x = 90°.'),
      short('lq-mte-5', T10, 3, 'Solve 2sin²x − sin x − 1 = 0 for 0° ≤ x < 360°.', ['(2 sin x + 1)(sin x − 1) = 0', 'sin x = 1: 90°', 'sin x = −½: 210°, 330°'], 'Factorise as a quadratic in sin x.', 3)
    ]
  }
]
