import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, plot, svg, text } from './svg'

// Deep-dive differentiation lessons (Edexcel 9MA0 Pure Year 2 chapter 9), one method per lesson, in the
// l-mrev-parametric format. The overview lesson is l-mrev-differentiation (mathsDiffY2.ts).

const T = 'maths-pure2-9'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(0), Y(ymin), X(0), Y(ymax) - 8, { width: 1.2, opacity: 0.6 }) +
    text(X(xmax) + 6, Y(0) + 16, 'x', { size: 11 }) + text(X(0) + 10, Y(ymax) - 2, 'y', { size: 11 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  return { X, Y, axes, curve }
}
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })

const chainMachine = svg(600, 170, [
  box(20, 60, 80, 44, 'x', { color: col.faint }), arrow(100, 82, 168, 82), lbl(134, 74, 'inner', undefined, 'middle'),
  box(170, 52, 150, 60, '', { color: col.blue }), text(245, 78, 'u = 3x² + 1', { size: 12, weight: 600 }), text(245, 96, 'du/dx = 6x', { size: 10.5, color: col.blue }),
  arrow(320, 82, 388, 82), lbl(354, 74, 'outer', undefined, 'middle'),
  box(390, 52, 150, 60, '', { color: col.purple }), text(465, 78, 'y = u⁵', { size: 12, weight: 600 }), text(465, 96, 'dy/du = 5u⁴', { size: 10.5, color: col.purple }),
  lbl(300, 140, 'dy/dx = (dy/du) × (du/dx) = 5u⁴ × 6x = 30x(3x² + 1)⁴', col.gold, 'middle', 12),
  lbl(300, 30, 'Each stage multiplies the rate of change: a small change in x changes u 6x times as fast, and u changes y 5u⁴ times as fast.', undefined, 'middle', 10)
].join(''))

const productArea = svg(600, 230, [
  `<rect x="60" y="40" width="220" height="130" fill="${col.blue}" fill-opacity=".16" stroke="${col.blue}"/>`, text(170, 110, 'uv', { size: 14, weight: 700 }),
  `<rect x="280" y="40" width="40" height="130" fill="${col.purple}" fill-opacity=".25" stroke="${col.purple}"/>`, text(300, 110, 'v δu', { size: 11 }),
  `<rect x="60" y="170" width="220" height="26" fill="${col.green}" fill-opacity=".25" stroke="${col.green}"/>`, text(170, 188, 'u δv', { size: 11 }),
  `<rect x="280" y="170" width="40" height="26" fill="${col.rose}" fill-opacity=".3" stroke="${col.rose}"/>`, text(300, 188, 'δuδv', { size: 9 }),
  lbl(170, 30, 'u', undefined, 'middle'), lbl(300, 30, 'δu', col.purple, 'middle'), lbl(46, 110, 'v', undefined, 'end'), lbl(46, 188, 'δv', col.green, 'end'),
  lbl(350, 60, 'A rectangle with sides u and v has area uv.', undefined, 'start', 11), lbl(350, 80, 'When x changes slightly, u grows by δu', undefined, 'start', 11), lbl(350, 96, 'and v by δv. The extra area is', undefined, 'start', 11),
  lbl(350, 120, 'δ(uv) = v δu + u δv + δu δv', col.gold, 'start', 11.5), lbl(350, 146, 'Divide by δx and let δx → 0: the tiny', undefined, 'start', 11), lbl(350, 162, 'corner δuδv/δx vanishes, leaving', undefined, 'start', 11),
  lbl(350, 188, 'd(uv)/dx = v du/dx + u dv/dx', col.gold, 'start', 12)
].join(''))

const concavity = (() => {
  const F = frame(30, 15, 300, 230, -0.6, 4.6, -1, 7)
  const fn = (x: number) => x ** 3 - 6 * x * x + 9 * x + 1
  return svg(580, 265, [
    `<rect x="${F.X(-0.6)}" y="15" width="${F.X(2) - F.X(-0.6)}" height="230" fill="${col.purple}" fill-opacity=".07"/>`, `<rect x="${F.X(2)}" y="15" width="${F.X(4.6) - F.X(2)}" height="230" fill="${col.green}" fill-opacity=".07"/>`,
    F.axes, F.curve(fn, -0.15, 4.3),
    dot(F.X(1), F.Y(5)), lbl(F.X(1), F.Y(5) - 10, 'max (1, 5)', col.gold, 'middle'), dot(F.X(3), F.Y(1)), lbl(F.X(3), F.Y(1) + 18, 'min (3, 1)', col.gold, 'middle'),
    dot(F.X(2), F.Y(3), col.rose), lbl(F.X(2) + 8, F.Y(3) - 4, 'inflection (2, 3)', col.rose),
    lbl(F.X(0.7), 34, 'concave: f″ < 0', col.purple, 'middle'), lbl(F.X(3.3), 34, 'convex: f″ > 0', col.green, 'middle'),
    lbl(360, 70, 'y = x³ − 6x² + 9x + 1', col.blue), lbl(360, 92, 'f′(x) = 3(x − 1)(x − 3)'), lbl(360, 110, 'f″(x) = 6x − 12'),
    lbl(360, 140, 'f″(1) = −6 < 0: maximum'), lbl(360, 158, 'f″(3) = 6 > 0: minimum'), lbl(360, 176, 'f″ changes sign at x = 2:', col.rose), lbl(360, 192, 'point of inflection', col.rose)
  ].join(''))
})()

const implicitCircle = (() => {
  const F = frame(30, 15, 240, 230, -4, 9, -9, 4)
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) { const a = (2 * Math.PI * i) / 90; pts.push(`${F.X(2 + 5 * Math.cos(a)).toFixed(1)},${F.Y(-3 + 5 * Math.sin(a)).toFixed(1)}`) }
  return svg(560, 265, [
    F.axes, `<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2.2"/>`,
    F.curve(x => 1 - 0.75 * (x - 5), 1.5, 8.5, col.gold), dot(F.X(5), F.Y(1)), lbl(F.X(5) + 8, F.Y(1) - 8, '(5, 1)', col.gold),
    dot(F.X(2), F.Y(-3), col.purple), lbl(F.X(2) + 6, F.Y(-3) + 14, 'centre (2, −3)', col.purple),
    lbl(300, 50, 'x² + y² − 4x + 6y = 12', col.blue), lbl(300, 72, 'Not a function: each x can give two y,'), lbl(300, 88, 'so we cannot write y = f(x) in one go.'),
    lbl(300, 116, 'Differentiate every term with respect to x,'), lbl(300, 132, 'treating y as a function of x:'), lbl(300, 150, 'd/dx(y²) = 2y dy/dx (chain rule)', col.purple),
    lbl(300, 178, 'dy/dx = (2 − x)/(y + 3)', col.gold), lbl(300, 196, 'At (5, 1): −3/4', col.gold)
  ].join(''))
})()

export const mathsDiffDeepLessons: Lesson[] = [
  {
    id: 'l-mdiff-chain', topicId: T, subject: 'maths', title: 'Deep dive: standard derivatives and the chain rule', minutes: 85, mode: 'revise',
    intro: 'The derivatives of sin, cos, eˣ, ln x and aˣ (with where they come from), then the chain rule in every form Edexcel uses: powers of brackets, functions inside eˣ, ln and trig, and dy/dx = 1 ÷ dx/dy. Every example says which function is "inside" and why the rule multiplies.',
    blocks: [
      spec(
        'Differentiate eᵏˣ, aᵏˣ, sin kx, cos kx, tan kx and ln x (Pure 7.2)',
        'Understand and use the derivatives of sin x and cos x from first principles (Pure 7.1)',
        'Differentiate using the chain rule, including problems involving connected rates of change and inverse functions (Pure 7.4)'
      ),
      keyterms([
        ['Composite function', 'A function of a function, e.g. (3x² + 1)⁵ is u⁵ with u = 3x² + 1.'],
        ['Inner function', 'The function applied first (u = 3x² + 1).'],
        ['Outer function', 'The function applied to the result (y = u⁵).'],
        ['Chain rule', 'dy/dx = (dy/du) × (du/dx).']
      ]),
      prior(['Differentiate 4x³ − 2x', '12x² − 2'], ['Write √x and 1/x² as powers', 'x^(1/2), x⁻²'], ['What is ln(eˣ)?', 'x']),

      h('Skill 1: the standard derivatives'),
      table(['y', 'dy/dx', 'Where it comes from'], [
        ['eˣ', 'eˣ', 'e ≈ 2.718 is defined as the base whose exponential graph has gradient equal to its height everywhere'],
        ['eᵏˣ', 'keᵏˣ', 'Chain rule with u = kx'],
        ['ln x', '1/x', 'ln x is the inverse of eˣ: if y = ln x then x = eʸ, dx/dy = eʸ = x, so dy/dx = 1/x'],
        ['aˣ', 'aˣ ln a', 'aˣ = e^(x ln a), then chain rule'],
        ['sin kx', 'k cos kx', 'From first principles using small angles (below), then chain rule'],
        ['cos kx', '−k sin kx', 'Same method; the minus sign: cos decreases where sin is positive'],
        ['tan kx', 'k sec² kx', 'tan = sin/cos and the quotient rule (next lesson)']
      ]),
      ex('Example 1.1: sin x from first principles', 'Prove that the derivative of sin x is cos x.',
        ['Gradient of the chord: [sin(x + h) − sin x]/h', 'Expand: sin(x + h) = sin x cos h + cos x sin h', 'So the chord gradient = [sin x (cos h − 1) + cos x sin h]/h = sin x (cos h − 1)/h + cos x (sin h)/h', 'As h → 0 (in radians): (cos h − 1)/h → 0 and (sin h)/h → 1 (small-angle approximations: cos h − 1 ≈ −h²/2, sin h ≈ h)', 'The limit is sin x × 0 + cos x × 1', 'Why radians are essential: sin h ≈ h only holds when h is in radians'],
        'd/dx(sin x) = cos x'),
      watch('Exam proofs need the words: write "as h → 0" and state both limits. Answers that just cancel the h without the limits lose the final marks.'),

      h('Skill 2: the chain rule, and why it multiplies'),
      diagram(chainMachine, 'A composite function as two machines. The overall rate of change is the product of the two rates.'),
      f('dy/dx = (dy/du) × (du/dx)', 'Chain rule'),
      p('**Shortcut for a bracket to a power:** d/dx[f(x)]ⁿ = n[f(x)]ⁿ⁻¹ × f′(x). "Differentiate the outside (leaving the inside alone), then multiply by the derivative of the inside."'),
      ex('Example 2.1', 'Differentiate (a) y = (3x² + 1)⁵ (b) y = √(4x − 1).',
        ['(a) Outside: 5( )⁴; inside: 3x² + 1 with derivative 6x', 'dy/dx = 5(3x² + 1)⁴ × 6x = 30x(3x² + 1)⁴', '(b) Write as (4x − 1)^(1/2). Outside: ½( )^(−1/2); inside derivative 4', 'dy/dx = ½(4x − 1)^(−1/2) × 4 = 2/√(4x − 1)', 'Why not expand (a)? It would take a degree-10 expansion; the chain rule does it in one line'],
        '30x(3x² + 1)⁴; 2/√(4x − 1)'),
      ex('Example 2.2: functions inside e, ln and trig', 'Differentiate (a) e^(x²) (b) ln(3x² + 2) (c) sin³x (d) cos(2x²) (e) ln(sin x).',
        ['(a) e^(u) with u = x²: e^(x²) × 2x', '(b) ln u with u = 3x² + 2: (1/u) × 6x = 6x/(3x² + 2). General pattern: d/dx ln f(x) = f′(x)/f(x)', '(c) sin³x means (sin x)³: 3sin²x × cos x', '(d) cos u with u = 2x²: −sin(2x²) × 4x', '(e) cos x / sin x = cot x'],
        '2x e^(x²); 6x/(3x² + 2); 3sin²x cos x; −4x sin(2x²); cot x'),
      mistake('d/dx e^(x²) is not x² e^(x²−1) and not e^(2x). The power rule does not apply to eˣ; e^(anything) differentiates to itself times the derivative of the anything.'),
      tryIt(mcq('lmdc-1', T, 2, 'Differentiate ln(5x).', ['1/x', '5/x', '1/(5x)', '5 ln x'], 'ln 5x = ln 5 + ln x, so the derivative is 1/x (or 5/(5x)).')),

      h('Skill 3: tangents, normals and stationary points with the chain rule'),
      ex('Example 3.1', 'Find the equation of the tangent to y = (2x − 3)⁴ at x = 2.',
        ['Point: y = (1)⁴ = 1, so (2, 1)', 'dy/dx = 4(2x − 3)³ × 2 = 8(2x − 3)³', 'At x = 2: 8 × 1 = 8', 'y − 1 = 8(x − 2)'],
        'y = 8x − 15'),
      ex('Example 3.2', 'Find the exact coordinates of the stationary point of y = e^(2x) − 6x.',
        ['dy/dx = 2e^(2x) − 6', 'Set to 0: e^(2x) = 3', 'Take ln: 2x = ln 3, x = ½ ln 3', 'y = e^(ln 3) − 3 ln 3 = 3 − 3 ln 3', 'Why e^(2 × ½ln 3) = 3: e^(ln 3) = 3 since ln and e are inverses'],
        '(½ ln 3, 3 − 3 ln 3)'),

      h('Skill 4: dy/dx = 1 ÷ dx/dy'),
      p('If x is given in terms of y, differentiate to get dx/dy, then flip it. **Why:** by the chain rule (dy/dx)(dx/dy) = dy/dy = 1.'),
      ex('Example 4.1', 'A curve has equation x = y² + 3y. Find the gradient at the point (4, 1).',
        ['dx/dy = 2y + 3', 'dy/dx = 1/(2y + 3)', 'At y = 1: 1/5', 'Check the point: 1 + 3 = 4 ✓'],
        '1/5'),
      exercise('Exercise A · Standard derivatives and chain rule', [
        q('Differentiate (a) (5 − 2x)⁶ (b) 1/(3x + 1)² (c) e^(4x−1) (d) 3^x.', ['−12(5 − 2x)⁵', '−6(3x + 1)⁻³', '4e^(4x−1)', '3^x ln 3']),
        q('Differentiate (a) ln(x² + 1) (b) sin(3x − π/4) (c) cos²x (d) tan 2x.', ['2x/(x² + 1)', '3cos(3x − π/4)', '−2 sin x cos x = −sin 2x', '2 sec² 2x']),
        q('Find the gradient of y = √(x² + 9) at x = 4.', 'x/√(x² + 9) = 4/5'),
        q('Given x = e^y + 2y, find dy/dx in terms of y.', '1/(e^y + 2)'),
        q('Find the stationary point of y = ln x − 2x and determine its nature.', 'y′ = 1/x − 2 = 0: x = ½, y = −ln 2 − 1; y″ = −1/x² < 0: maximum', undefined, 'P'),
        q('Prove from first principles that d/dx(cos x) = −sin x.', 'cos(x + h) = cos x cos h − sin x sin h; chord gradient = cos x (cos h − 1)/h − sin x (sin h)/h → −sin x as h → 0', undefined, 'P'),
        q('Show that the curve y = e^(−x²) has points of inflection at x = ±1/√2.', 'y′ = −2xe^(−x²), y″ = (4x² − 2)e^(−x²) = 0 at x² = ½, and y″ changes sign there', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('The curve C has equation y = √(x² − 4x + 5).\n(a) Show that dy/dx = (x − 2)/√(x² − 4x + 5). [2]\n(b) Find the coordinates of the stationary point of C. [2]\n(c) Find the equation of the normal to C at the point where x = 0. [3]', 7,
        ['(a) ½(x² − 4x + 5)^(−1/2) × (2x − 4) (M1)', '(a) Simplifies to (x − 2)/√(x² − 4x + 5) (A1*)', '(b) x = 2 (M1)', '(b) (2, 1) (A1)', '(c) At x = 0: y = √5, gradient −2/√5 (M1)', '(c) Normal gradient √5/2 (M1)', '(c) y = (√5/2)x + √5 (A1)'],
        undefined,
        ['Chain rule: outside ½( )^(−1/2), inside derivative 2x − 4', '½ × (2x − 4) = x − 2', 'Stationary: x − 2 = 0, y = √(4 − 8 + 5) = 1', 'At x = 0: y = √5, dy/dx = −2/√5; normal gradient = √5/2', 'y − √5 = (√5/2)x']),
      exercise('Mixed exercise · whole topic', [
        q('Differentiate e^(sin x).', 'cos x e^(sin x)'),
        q('Differentiate ln(√(2x + 1)).', '½ ln(2x + 1) → 1/(2x + 1)'),
        q('Find the x-coordinate of the stationary point of y = 4^x − 8x, to 3 s.f.', '4^x ln 4 = 8: x = ln(8/ln 4)/ln 4 = 1.26'),
        q('A curve has equation x = 4 sin 2y. Find dy/dx at the point (2√3, π/6).', 'dx/dy = 8 cos 2y = 4 at y = π/6: dy/dx = 1/4', undefined, 'P'),
        q('Show that d/dx [ln(sec x)] = tan x.', 'sec x tan x / sec x = tan x', undefined, 'E')
      ]),
      stretch('Stretch: why d/dx(aˣ) = aˣ ln a', [
        p('Any aˣ can be written as e^(x ln a), because e^(ln a) = a. By the chain rule its derivative is ln a × e^(x ln a) = aˣ ln a. For a = 2, ln 2 ≈ 0.693, so 2ˣ grows at 69% of its height; for a = 3, ln 3 ≈ 1.099. The base e (ln e = 1) is exactly the one in between where the rate equals the height.')
      ]),
      link('PMT\'s Pure Year 2 chapter 9 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['eᵏˣ → keᵏˣ; ln x → 1/x; aˣ → aˣ ln a; sin kx → k cos kx; cos kx → −k sin kx; tan kx → k sec² kx', 'sin x from first principles uses (sin h)/h → 1 and (cos h − 1)/h → 0 as h → 0', 'Chain rule: differentiate the outside, multiply by the derivative of the inside', 'd/dx ln f(x) = f′(x)/f(x)', 'dy/dx = 1/(dx/dy)'],
    checks: [mcq('lc-mdc-1', T, 2, 'd/dx (2x + 1)⁴ = ?', ['8(2x + 1)³', '4(2x + 1)³', '8x(2x + 1)³', '(2x + 1)³'], '4( )³ × 2.')],
    quiz: [
      mcq('lq-mdc-1', T, 1, 'd/dx e^(3x) = ?', ['3e^(3x)', 'e^(3x)', '3xe^(3x−1)', 'e^(3x)/3'], 'Multiply by the derivative of 3x.'),
      mcq('lq-mdc-2', T, 2, 'd/dx sin²x = ?', ['2 sin x cos x', '2 cos x', 'cos²x', '2 sin x'], '(sin x)² by the chain rule.'),
      num('lq-mdc-3', T, 2, 'Gradient of y = ln(x² + 3) at x = 1?', 0.5, 0.001, '2x/(x² + 3) = 2/4.'),
      num('lq-mdc-4', T, 3, 'x = y³ + y. Find dy/dx when y = 1.', 0.25, 0.001, 'dx/dy = 3y² + 1 = 4, so dy/dx = 1/4.'),
      short('lq-mdc-5', T, 3, 'Find the exact x-coordinate of the stationary point of y = e^(3x) − 12x.', ['dy/dx = 3e^(3x) − 12', 'e^(3x) = 4', 'x = (1/3) ln 4'], 'Set to zero and take ln.', 3)
    ]
  },

  {
    id: 'l-mdiff-product', topicId: T, subject: 'maths', title: 'Deep dive: the product and quotient rules (and sec, cosec, cot)', minutes: 80, mode: 'revise',
    intro: 'Why the product rule has two terms (with a picture), how to use it and the quotient rule cleanly, deriving the derivatives of tan, sec, cosec and cot, and using all of them for stationary points and tangents. Includes when to choose the product rule instead of the quotient rule.',
    blocks: [
      spec(
        'Differentiate using the product rule, the quotient rule and the chain rule (Pure 7.4)',
        'Differentiate tan kx, sec x, cosec x and cot x (Pure 7.2, 7.4)'
      ),
      keyterms([
        ['Product rule', 'd/dx(uv) = u dv/dx + v du/dx.'],
        ['Quotient rule', 'd/dx(u/v) = (v du/dx − u dv/dx)/v².'],
        ['sec x', '1/cos x; cosec x = 1/sin x; cot x = 1/tan x = cos x/sin x.']
      ]),
      prior(['d/dx e^(3x)', '3e^(3x)'], ['d/dx (x² + 1)³', '6x(x² + 1)²'], ['What is 1 + tan²x?', 'sec²x']),

      h('Skill 1: the product rule, and why it has two terms'),
      diagram(productArea, 'Why the product rule has two terms: when both u and v change, the area uv grows along both edges.'),
      f('y = uv  ⟹  dy/dx = u (dv/dx) + v (du/dx)', 'Product rule'),
      mistake('d/dx(uv) is NOT (du/dx)(dv/dx). For y = x × x = x², that would give 1 × 1 = 1 instead of 2x. The picture shows why: both edges grow.'),
      ex('Example 1.1', 'Differentiate y = x²e^(3x) and find the stationary points.',
        ['u = x², du/dx = 2x; v = e^(3x), dv/dx = 3e^(3x)', 'dy/dx = x² × 3e^(3x) + e^(3x) × 2x', 'Factorise (always do this before solving): xe^(3x)(3x + 2)', 'e^(3x) > 0 always, so dy/dx = 0 when x = 0 or x = −2/3', 'Why factorise: the common factor e^(3x) can never be 0, so it drops out of the equation'],
        'Stationary points at x = 0 (y = 0) and x = −2/3 (y = (4/9)e⁻²)'),
      ex('Example 1.2', 'Differentiate y = x³ ln x.',
        ['u = x³, u′ = 3x²; v = ln x, v′ = 1/x', 'dy/dx = x³ × 1/x + ln x × 3x² = x² + 3x² ln x', 'Factorise: x²(1 + 3 ln x)'],
        'x²(1 + 3 ln x)'),
      tip('Lay it out every time: write u, u′, v, v′ in a little 2 × 2 block, then assemble. It stops sign and factor slips.'),

      h('Skill 2: the quotient rule'),
      f('y = u/v  ⟹  dy/dx = (v du/dx − u dv/dx) / v²', 'Quotient rule (in the formula booklet)'),
      p('**Where it comes from:** write u/v as u × v⁻¹ and use the product rule and chain rule: u × (−v⁻²v′) + v⁻¹u′ = (vu′ − uv′)/v². The order matters because of the minus sign: "v du minus u dv".'),
      ex('Example 2.1', 'Differentiate y = (x² + 1)/(2x − 1).',
        ['u = x² + 1, u′ = 2x; v = 2x − 1, v′ = 2', 'dy/dx = [(2x − 1)(2x) − (x² + 1)(2)]/(2x − 1)²', 'Top: 4x² − 2x − 2x² − 2 = 2x² − 2x − 2', 'Leave the bottom as (2x − 1)²: expanding it only makes the answer harder to use'],
        '2(x² − x − 1)/(2x − 1)²'),
      ex('Example 2.2: stationary points', 'Find the stationary points of f(x) = x/(x² + 4).',
        ['u = x, u′ = 1; v = x² + 4, v′ = 2x', 'f′(x) = [(x² + 4) − 2x²]/(x² + 4)² = (4 − x²)/(x² + 4)²', 'A fraction is 0 only when its top is 0: 4 − x² = 0, x = ±2', 'f(2) = 1/4, f(−2) = −1/4', 'Nature: for x slightly less than 2, f′ > 0; slightly more, f′ < 0, so (2, ¼) is a maximum; by symmetry (−2, −¼) is a minimum'],
        'Maximum (2, ¼), minimum (−2, −¼)'),
      watch('Product or quotient? For x²/e^x you can use the quotient rule, or write it as x²e^(−x) and use the product rule, which usually gives a tidier answer. Both are fine.'),

      h('Skill 3: tan, sec, cosec and cot'),
      table(['y', 'dy/dx', 'How'], [
        ['tan x', 'sec²x', '(sin x/cos x): [cos x cos x − sin x(−sin x)]/cos²x = 1/cos²x'],
        ['sec x', 'sec x tan x', '(cos x)⁻¹ by the chain rule: −(cos x)⁻²(−sin x) = sin x/cos²x'],
        ['cosec x', '−cosec x cot x', '(sin x)⁻¹: −(sin x)⁻² cos x'],
        ['cot x', '−cosec²x', '(cos x/sin x) by the quotient rule']
      ]),
      tip('Pattern: the "co" functions (cosec, cot, cos) all have a minus sign in their derivatives.'),
      ex('Example 3.1', 'Find the stationary points of y = eˣ sin x for 0 ≤ x ≤ 2π.',
        ['dy/dx = eˣ sin x + eˣ cos x = eˣ(sin x + cos x)', 'eˣ ≠ 0, so sin x + cos x = 0', 'Divide by cos x: tan x = −1', 'x = 3π/4 or 7π/4', 'Why dividing by cos x is safe: if cos x = 0 then sin x = ±1 and sin x + cos x ≠ 0, so no solutions are lost'],
        'x = 3π/4 and x = 7π/4'),
      exercise('Exercise A · Product and quotient rules', [
        q('Differentiate (a) x e^(2x) (b) x² sin x (c) (x + 1)³ ln x.', ['e^(2x)(1 + 2x)', '2x sin x + x² cos x', '3(x + 1)² ln x + (x + 1)³/x']),
        q('Differentiate (a) (3x − 2)/(x + 4) (b) sin x/x (c) e^x/(x² + 1).', ['14/(x + 4)²', '(x cos x − sin x)/x²', 'e^x(x − 1)²/(x² + 1)²']),
        q('Differentiate (a) sec 3x (b) x cot x (c) cosec²x.', ['3 sec 3x tan 3x', 'cot x − x cosec²x', '−2cosec²x cot x']),
        q('Find the stationary point of y = x e^(−x) and determine its nature.', 'y′ = e^(−x)(1 − x): x = 1, y = 1/e; y″ = (x − 2)e^(−x) < 0 at 1: maximum'),
        q('Show that d/dx [ln x / x] = (1 − ln x)/x² and find the maximum value of ln x / x.', 'Quotient rule; max at x = e, value 1/e', undefined, 'P'),
        q('Find the equation of the tangent to y = x² ln x at x = e.', 'y = e², y′ = 2x ln x + x = 3e: y = 3ex − 2e²', undefined, 'P'),
        q('Given y = (2x − 1)²/(x + 1), show that dy/dx = (2x − 1)(2x + 5)/(x + 1)².', 'Quotient rule: [(x + 1)·4(2x − 1) − (2x − 1)²]/(x + 1)² = (2x − 1)(4x + 4 − 2x + 1)/(x + 1)²', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('f(x) = x²/eˣ, x ∈ ℝ.\n(a) Show that f′(x) = x(2 − x)e^(−x). [3]\n(b) Find the exact coordinates of the stationary points of y = f(x). [3]', 6,
        ['(a) Writes x²e^(−x) or uses quotient rule (M1)', '(a) 2xe^(−x) − x²e^(−x) (A1)', '(a) x(2 − x)e^(−x) (A1*)', '(b) x = 0 or 2 (M1)', '(b) (0, 0) (A1)', '(b) (2, 4e⁻²) (A1)'],
        'Show every line in a "show that": write the unfactorised derivative before factorising.',
        ['f(x) = x²e^(−x)', 'Product rule: u = x², u′ = 2x; v = e^(−x), v′ = −e^(−x)', 'f′ = 2xe^(−x) − x²e^(−x) = x(2 − x)e^(−x)', 'e^(−x) > 0, so x = 0 or 2', 'f(0) = 0, f(2) = 4e⁻²']),
      exercise('Mixed exercise · whole topic', [
        q('Differentiate x tan x.', 'tan x + x sec²x'),
        q('Differentiate (x² − 1)/(x² + 1) and simplify.', '4x/(x² + 1)²'),
        q('Find the gradient of y = e^(2x) cos x at x = 0.', 'e^(2x)(2cos x − sin x) = 2'),
        q('Show that y = sec x has a minimum at x = 0 for −π/2 < x < π/2.', 'y′ = sec x tan x = 0 at 0; y″ = sec x tan²x + sec³x = 1 > 0 at 0', undefined, 'P'),
        q('Find the x-coordinates of the stationary points of y = (x − 1)²e^x.', 'y′ = e^x(x − 1)(x + 1): x = ±1', undefined, 'E')
      ]),
      stretch('Stretch: three-factor products', [
        p('For y = uvw, apply the product rule twice: y′ = u′vw + uv′w + uvw′. Each term differentiates one factor and leaves the others alone. For y = x eˣ sin x: y′ = eˣ sin x + x eˣ sin x + x eˣ cos x.')
      ]),
      link('PMT\'s Pure Year 2 chapter 9 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['(uv)′ = uv′ + vu′ (two edges of a growing rectangle)', '(u/v)′ = (vu′ − uv′)/v²: v first because of the minus', 'Factorise derivatives before solving; eˣ is never 0', 'tan → sec², sec → sec tan, cosec → −cosec cot, cot → −cosec²', 'x²/eˣ: rewrite as x²e^(−x) and use the product rule'],
    checks: [mcq('lc-mdp-1', T, 2, 'd/dx (x sin x) = ?', ['sin x + x cos x', 'cos x', 'x cos x', 'sin x − x cos x'], 'Product rule.')],
    quiz: [
      mcq('lq-mdp-1', T, 2, 'd/dx sec x = ?', ['sec x tan x', 'sec²x', '−sec x tan x', 'cosec x cot x'], 'Chain rule on (cos x)⁻¹.'),
      mcq('lq-mdp-2', T, 2, 'The numerator of d/dx [x/(x + 1)] is…', ['1', 'x', '2x + 1', '−1'], '(x + 1) − x = 1.'),
      num('lq-mdp-3', T, 2, 'Gradient of y = x e^x at x = 0?', 1, 0, 'e^x(1 + x) = 1.'),
      num('lq-mdp-4', T, 3, 'Maximum value of ln x / x (to 3 s.f.)?', 0.368, 0.001, 'At x = e, value 1/e.'),
      short('lq-mdp-5', T, 3, 'Find the x-coordinates of the stationary points of y = x²e^(3x).', ['dy/dx = 2xe^(3x) + 3x²e^(3x)', '= xe^(3x)(2 + 3x)', 'x = 0 or x = −2/3'], 'Product rule, factorise.', 3)
    ]
  },

  {
    id: 'l-mdiff-implicit', topicId: T, subject: 'maths', title: 'Deep dive: implicit differentiation, connected rates of change and second derivatives', minutes: 90, mode: 'revise',
    intro: 'Differentiating equations you cannot rearrange for y, finding tangents and stationary points on implicit curves, connected rates of change (spheres, cones, ripples) set up step by step, and second derivatives: the nature of stationary points, concave and convex curves, and points of inflection.',
    blocks: [
      spec(
        'Differentiate simple functions and relations defined implicitly, for first derivative only (Pure 7.5)',
        'Construct simple differential equations and use connected rates of change (Pure 7.4, 7.6)',
        'Understand and use the second derivative as the rate of change of gradient; connection to convex and concave sections of curves and points of inflection (Pure 7.1, 7.3)'
      ),
      keyterms([
        ['Implicit equation', 'An equation linking x and y that is not written as y = f(x), e.g. x² + xy + y² = 12.'],
        ['Connected rates of change', 'Linking several rates (like dV/dt and dr/dt) with the chain rule.'],
        ['Concave', 'f″(x) < 0: the gradient is decreasing; the curve bends like ∩.'],
        ['Convex', 'f″(x) > 0: the gradient is increasing; the curve bends like ∪.'],
        ['Point of inflection', 'Where the curve changes between concave and convex: f″ changes sign.']
      ]),
      prior(['d/dx (y³) if y is a function of x?', '3y² dy/dx (chain rule)'], ['Product rule for d/dx(xy)?', 'x dy/dx + y'], ['Volume of a sphere?', '(4/3)πr³']),

      h('Skill 1: implicit differentiation'),
      p('Differentiate every term with respect to x. Terms in x differentiate as normal. For a term in y, think of y as an unknown function of x and use the **chain rule**: d/dx(yⁿ) = nyⁿ⁻¹ × dy/dx. For products like xy, use the **product rule**.'),
      table(['Term', 'd/dx', 'Why'], [
        ['y²', '2y dy/dx', 'Chain rule: outside ( )², inside y'],
        ['xy', 'x dy/dx + y', 'Product rule with u = x, v = y'],
        ['eʸ', 'eʸ dy/dx', 'Chain rule'],
        ['sin y', 'cos y dy/dx', 'Chain rule'],
        ['constant', '0', 'Constants do not change']
      ]),
      ex('Example 1.1', 'Find dy/dx for x² + y² − 4x + 6y = 12 and the gradient at (5, 1).',
        ['Differentiate term by term: 2x + 2y dy/dx − 4 + 6 dy/dx = 0', 'Collect the dy/dx terms: dy/dx (2y + 6) = 4 − 2x', 'dy/dx = (4 − 2x)/(2y + 6) = (2 − x)/(y + 3)', 'At (5, 1): (2 − 5)/(1 + 3) = −3/4', 'Check: this is a circle with centre (2, −3), and the radius to (5, 1) has gradient 4/3, perpendicular to −3/4 ✓'],
        'dy/dx = (2 − x)/(y + 3); −3/4 at (5, 1)'),
      diagram(implicitCircle, 'Implicit differentiation gives the gradient at any point on the curve without solving for y.'),
      ex('Example 1.2', 'The curve x³ + xy + y² = 7 passes through (1, 2). Find the equation of the tangent there.',
        ['3x² + (x dy/dx + y) + 2y dy/dx = 0', 'dy/dx (x + 2y) = −(3x² + y)', 'At (1, 2): dy/dx (1 + 4) = −(3 + 2), so dy/dx = −1', 'y − 2 = −(x − 1)'],
        'y = 3 − x'),
      ex('Example 1.3: stationary points on an implicit curve', 'Find the points on x² + xy + y² = 12 where dy/dx = 0.',
        ['2x + x dy/dx + y + 2y dy/dx = 0, so dy/dx = −(2x + y)/(x + 2y)', 'dy/dx = 0 when the top is 0: y = −2x', 'Substitute back into the curve: x² − 2x² + 4x² = 12, so 3x² = 12, x = ±2', 'x = 2, y = −4; x = −2, y = 4', 'Why substitute back: y = −2x is a line; the stationary points are where it meets the curve'],
        '(2, −4) and (−2, 4)'),
      mistake('Forgetting the dy/dx on y terms (writing d/dx(y²) = 2y) or forgetting the product rule on xy (writing d/dx(xy) = dy/dx). These are the two marks examiners look for first.'),
      exercise('Exercise A · Implicit differentiation', [
        q('Find dy/dx for (a) x² + 3y² = 21 (b) y³ − 2xy = 5 (c) e^y = x² + y.', ['−x/(3y)', '2y/(3y² − 2x)', '2x/(e^y − 1)']),
        q('Find the gradient of x² − 3xy + y² + 1 = 0 at (1, 1).', '2x − 3y − 3x y′ + 2y y′ = 0: (2 − 3) + y′(−3 + 2) = 0, y′ = −1'),
        q('Find the equation of the normal to x²y + y³ = 10 at (3, 1).', '2xy + x²y′ + 3y²y′ = 0: 6 + 12y′ = 0, y′ = −½; normal gradient 2: y = 2x − 5', undefined, 'P'),
        q('Find the coordinates of the points on x² − xy + y² = 3 where the tangent is horizontal.', 'y′ = (y − 2x)/(2y − x) = 0: y = 2x; 3x² = 3: (1, 2), (−1, −2)', undefined, 'E')
      ]),

      h('Skill 2: connected rates of change'),
      p('A rate of change with respect to time is d(something)/dt. When two quantities are linked (like volume and radius), their rates are linked by the **chain rule**: dV/dt = (dV/dr) × (dr/dt). **Method:** (1) write down the rate you know and the rate you want; (2) find a formula linking the two quantities; (3) differentiate it; (4) chain the rates so the unwanted d-terms cancel like fractions.'),
      ex('Example 2.1: a sphere', 'A spherical balloon is inflated at 10 cm³ s⁻¹. Find the rate at which the radius is increasing when r = 5 cm, and the rate of increase of surface area then.',
        ['Know: dV/dt = 10. Want: dr/dt', 'Link: V = (4/3)πr³, so dV/dr = 4πr² = 100π at r = 5', 'Chain: dr/dt = (dr/dV)(dV/dt) = (1/100π) × 10 = 1/(10π)', 'Surface area A = 4πr², dA/dr = 8πr = 40π', 'dA/dt = (dA/dr)(dr/dt) = 40π × 1/(10π) = 4', 'Why the radius grows more slowly as the balloon gets bigger: the same 10 cm³ is spread over a larger surface'],
        'dr/dt = 1/(10π) ≈ 0.0318 cm s⁻¹; dA/dt = 4 cm² s⁻¹'),
      ex('Example 2.2: a cone filling with water', 'Water is poured into an inverted cone (vertex down) at 5 cm³ s⁻¹. The radius of the water surface is always half the depth h. Find the rate the depth rises when h = 4 cm.',
        ['Express V in one variable: r = h/2, so V = (1/3)π(h/2)²h = πh³/12', 'dV/dh = πh²/4 = 4π at h = 4', 'dh/dt = (dh/dV)(dV/dt) = 5/(4π)', 'Why eliminate r first: the chain rule needs V as a function of h alone'],
        'dh/dt = 5/(4π) ≈ 0.398 cm s⁻¹'),
      tip('Check units: dh/dt should be cm s⁻¹. If you end up with cm² or cm³ in a rate of length, the chain is upside down.'),

      h('Skill 3: second derivatives, concavity and inflection'),
      p('f″(x) is the rate of change of the gradient. If f″ < 0 the gradient is decreasing (the curve bends like ∩: **concave**). If f″ > 0 the gradient is increasing (∪: **convex**). At a stationary point, f″ < 0 means a maximum and f″ > 0 a minimum. A **point of inflection** is where f″ changes sign.'),
      diagram(concavity, 'Concave on the left, convex on the right, with the point of inflection where f″ changes sign.'),
      ex('Example 3.1', 'For y = x³ − 6x² + 9x + 1, find and classify the stationary points and find the point of inflection.',
        ['y′ = 3x² − 12x + 9 = 3(x − 1)(x − 3): stationary at x = 1 and x = 3', 'y″ = 6x − 12', 'x = 1: y″ = −6 < 0, maximum (1, 5); x = 3: y″ = 6 > 0, minimum (3, 1)', 'y″ = 0 at x = 2, and y″ changes from − to + there: inflection at (2, 3)', 'Concave for x < 2, convex for x > 2'],
        'Max (1, 5), min (3, 1), inflection (2, 3)'),
      watch('f″(x) = 0 does not on its own prove an inflection. For y = x⁴, f″(0) = 0 but f″ ≥ 0 on both sides, so it is a minimum, not an inflection. You must show f″ changes sign.'),
      ex('Example 3.2: stationary and non-stationary inflections', 'Find the points of inflection of y = x⁴ − 4x³.',
        ['y′ = 4x³ − 12x² = 4x²(x − 3); y″ = 12x² − 24x = 12x(x − 2)', 'y″ = 0 at x = 0 and x = 2, and changes sign at both', 'At x = 0, y′ = 0 too: a stationary point of inflection at (0, 0)', 'At x = 2, y′ = −16 ≠ 0: a non-stationary point of inflection at (2, −16)'],
        'Stationary inflection (0, 0); non-stationary inflection (2, −16)'),
      exercise('Exercise B · Rates of change and second derivatives', [
        q('The radius of a circular ripple grows at 3 cm s⁻¹. Find the rate of increase of area when r = 10 cm.', 'dA/dt = 2πr × 3 = 60π cm² s⁻¹'),
        q('A cube\'s volume increases at 12 cm³ s⁻¹. Find the rate of increase of its side when the side is 2 cm.', 'dV/dx = 3x² = 12, dx/dt = 1 cm s⁻¹'),
        q('Show that y = x e^(−x) is concave for x < 2.', 'y″ = (x − 2)e^(−x) < 0 for x < 2'),
        q('Find the point of inflection of y = x³ + 3x² − 9x and state whether it is stationary.', 'y″ = 6x + 6 = 0 at x = −1, y = 11; y′(−1) = −12 ≠ 0: non-stationary'),
        q('A container\'s volume when the depth is h cm is V = 3h² + 2h. Water flows in at 20 cm³ s⁻¹. Find dh/dt when h = 3.', 'dV/dh = 6h + 2 = 20: dh/dt = 1 cm s⁻¹', undefined, 'P'),
        q('Find the range of x for which f(x) = x³ − 3x² + 2 is convex.', 'f″ = 6x − 6 > 0: x > 1', undefined, 'P'),
        q('Oil spreads in a circle; its area increases at 4 m² s⁻¹. Find the rate of increase of the circumference when the radius is 2 m.', 'dA/dr = 2πr = 4π, dr/dt = 1/π; dC/dt = 2π × 1/π = 2 m s⁻¹', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('A curve C has equation 2x² + 2xy + y² = 10.\n(a) Show that dy/dx = −(2x + y)/(x + y). [4]\n(b) Find the coordinates of the points on C where dy/dx = 0. [4]', 8,
        ['(a) d/dx(2xy) = 2x dy/dx + 2y (M1 B1)', '(a) 4x + 2x dy/dx + 2y + 2y dy/dx = 0 (A1)', '(a) Rearranges to −(2x + y)/(x + y) (A1*)', '(b) y = −2x (M1)', '(b) 2x² − 4x² + 4x² = 10 → x² = 5 (M1 A1)', '(b) (√5, −2√5) and (−√5, 2√5) (A1)'],
        undefined,
        ['Differentiate: 4x + (2x y′ + 2y) + 2y y′ = 0', 'y′(2x + 2y) = −(4x + 2y) → y′ = −(2x + y)/(x + y)', 'Zero when 2x + y = 0', 'Substitute y = −2x: 2x² − 4x² + 4x² = 2x² = 10', 'x = ±√5, y = ∓2√5']),
      exam('A metal cube is heated so its volume increases at 0.6 cm³ s⁻¹. Find the rate at which its surface area is increasing when the side length is 5 cm. [5]', 5,
        ['V = x³, dV/dx = 3x² = 75 (B1)', 'dx/dt = 0.6/75 = 0.008 (M1 A1)', 'A = 6x², dA/dx = 12x = 60 (B1)', 'dA/dt = 60 × 0.008 = 0.48 cm² s⁻¹ (A1)'],
        undefined,
        ['dx/dt = (dV/dt)/(dV/dx) = 0.6/75', 'dA/dt = (dA/dx)(dx/dt) = 60 × 0.008']),
      exercise('Mixed exercise · whole topic', [
        q('Find dy/dx for sin x + cos y = 1.', 'cos x − sin y y′ = 0: y′ = cos x/sin y'),
        q('Find the nature of the stationary point of y = x ln x.', 'y′ = ln x + 1 = 0: x = 1/e; y″ = 1/x > 0: minimum'),
        q('Show that the curve y = x³ − 3x has an inflection at the origin.', 'y″ = 6x changes sign at 0', undefined, 'P'),
        q('A spherical snowball melts so its volume decreases at a rate proportional to its surface area. Show that its radius decreases at a constant rate.', 'dV/dt = −k × 4πr²; dV/dt = 4πr² dr/dt, so dr/dt = −k', undefined, 'E')
      ]),
      stretch('Stretch: second derivative of an implicit curve', [
        p('You can differentiate dy/dx again implicitly. For x² + y² = 25: y′ = −x/y. Then y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(x² + y²)/y³ = −25/y³. So the top half (y > 0) is concave and the bottom half convex, as you would expect for a circle.')
      ]),
      link('PMT\'s Pure Year 2 chapter 9 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Implicit: d/dx(yⁿ) = nyⁿ⁻¹ y′; d/dx(xy) = xy′ + y; collect y′ terms and factorise', 'Stationary points on implicit curves: set the top of y′ to 0, substitute back', 'Connected rates: chain the known rate with a derivative from a linking formula; eliminate extra variables first', 'f″ < 0 concave / maximum; f″ > 0 convex / minimum', 'Inflection: f″ changes sign (f″ = 0 alone is not enough); stationary if f′ = 0 too'],
    checks: [mcq('lc-mdi-1', T, 2, 'd/dx (xy) = ?', ['x dy/dx + y', 'dy/dx', 'x + dy/dx', 'xy dy/dx'], 'Product rule.')],
    quiz: [
      mcq('lq-mdi-1', T, 2, 'd/dx (y³) = ?', ['3y² dy/dx', '3y²', 'y³ dy/dx', '3x²'], 'Chain rule.'),
      num('lq-mdi-2', T, 2, 'Gradient of x² + y² = 25 at (3, 4)?', -0.75, 0.001, 'y′ = −x/y = −3/4.'),
      num('lq-mdi-3', T, 3, 'dV/dt = 10 for a sphere. dr/dt when r = 5 (3 s.f.)?', 0.0318, 0.0005, '10/(4π × 25).'),
      mcq('lq-mdi-4', T, 2, 'If f″(x) > 0 on an interval, f is…', ['convex there', 'concave there', 'decreasing there', 'at an inflection'], 'Gradient increasing.'),
      short('lq-mdi-5', T, 3, 'Find the point of inflection of y = x³ − 6x² + 4.', ['y″ = 6x − 12', 'x = 2, y = −12', 'y″ changes sign at x = 2'], 'Show the sign change.', 3)
    ]
  }
]
