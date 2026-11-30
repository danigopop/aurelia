import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, path, plot, svg, text } from './svg'

// Year 2 differentiation (Edexcel 9MA0 Pure 7.1–7.6) at full depth, in the l-mrev-parametric format.
// Every answer checked numerically in Python (finite differences for derivatives).

const T = 'maths-pure2-9'

// sin x with a chord from x to x + h and the tangent at x.
const X0 = 0.7, H = 0.9
const sx = (x: number) => 60 + 440 * x / 3.2, sy = (y: number) => 200 - 160 * y / 1.1
const firstPrinciples = svg(560, 270, [
  axes(60, 200, 470, 185, 'x', 'y'),
  plot(60, 200, 440, 160, Math.sin, 0, 3.2, 0, 1.1, { color: col.blue }),
  line(sx(X0 - 0.5), sy(Math.sin(X0) - 0.5 * Math.cos(X0)), sx(X0 + 1.6), sy(Math.sin(X0) + 1.6 * Math.cos(X0)), { color: col.gold, dash: '5 4' }),
  line(sx(X0 - 0.3), sy(Math.sin(X0) - 0.3 * (Math.sin(X0 + H) - Math.sin(X0)) / H), sx(X0 + H + 0.4), sy(Math.sin(X0 + H) + 0.4 * (Math.sin(X0 + H) - Math.sin(X0)) / H), { color: col.purple }),
  circle(sx(X0), sy(Math.sin(X0)), 4, { fill: col.gold, color: col.gold }), circle(sx(X0 + H), sy(Math.sin(X0 + H)), 4, { fill: col.purple, color: col.purple }),
  line(sx(X0), 200, sx(X0), sy(Math.sin(X0)), { dash: '3 3', opacity: 0.5 }), line(sx(X0 + H), 200, sx(X0 + H), sy(Math.sin(X0 + H)), { dash: '3 3', opacity: 0.5 }),
  text(sx(X0), 216, 'x', { size: 11, weight: 700 }), text(sx(X0 + H), 216, 'x + h', { size: 11, weight: 700 }),
  text(sx(X0 + H) + 16, sy(Math.sin(X0 + H)) + 16, '(x + h, sin(x + h))', { size: 10.5, anchor: 'start', color: col.purple }),
  text(sx(X0) + 8, sy(Math.sin(X0)) + 18, '(x, sin x)', { size: 10.5, anchor: 'start', color: col.gold }),
  text(60, 244, 'chord gradient = [sin(x + h) − sin x] / h', { size: 11, anchor: 'start', color: col.purple, weight: 700 }),
  text(60, 262, 'as h → 0, the point x + h slides towards x and the chord becomes the tangent', { size: 11, anchor: 'start', color: col.gold })
].join(''))

// x³ − 6x² + 4 with concave / convex regions and the inflection at (2, −12).
const cx = (x: number) => 60 + 440 * (x + 1.5) / 7, cy = (y: number) => 210 - 190 * (y + 30) / 38
const inflection = svg(560, 240, [
  `<rect x="${cx(-1.5)}" y="12" width="${cx(2) - cx(-1.5)}" height="200" fill="${col.rose}" fill-opacity=".08"/>`,
  `<rect x="${cx(2)}" y="12" width="${cx(5.5) - cx(2)}" height="200" fill="${col.green}" fill-opacity=".08"/>`,
  line(50, cy(0), 520, cy(0), { opacity: 0.5 }), line(cx(0), 12, cx(0), 222, { opacity: 0.5 }),
  text(515, cy(0) - 6, 'x', { size: 11 }), text(cx(0) + 6, 22, 'y', { size: 11, anchor: 'start' }),
  plot(60, 210, 440, 190, x => x ** 3 - 6 * x ** 2 + 4, -1.5, 5.5, -30, 8, { color: col.blue }),
  circle(cx(2), cy(-12), 5, { fill: col.gold, color: col.gold }), text(cx(2) + 10, cy(-12) + 4, 'point of inflection (2, −12)', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(cx(0.9), 190, "concave: f″(x) < 0", { size: 11, weight: 700, color: col.rose }), text(cx(0.9), 206, 'gradient decreasing', { size: 10.5, color: col.rose }),
  text(cx(4.1), 30, "convex: f″(x) > 0", { size: 11, weight: 700, color: col.green }), text(cx(4.1), 46, 'gradient increasing', { size: 10.5, color: col.green })
].join(''))

// x² + y² = 25 with the tangent at (3, 4).
const ox = 190, oy = 125, k = 18
const implicitCircle = svg(560, 250, [
  line(ox - 120, oy, ox + 130, oy, { opacity: 0.5 }), line(ox, oy - 115, ox, oy + 115, { opacity: 0.5 }),
  circle(ox, oy, 5 * k, { color: col.blue, width: 2.4 }),
  line(ox, oy, ox + 3 * k, oy - 4 * k, { color: col.purple, dash: '4 3' }),
  line(ox + (3 - 4 * 1.6) * k, oy - (4 + 3 * 1.6) * k, ox + (3 + 4 * 1.0) * k, oy - (4 - 3 * 1.0) * k, { color: col.gold, width: 2 }),
  circle(ox + 3 * k, oy - 4 * k, 4, { fill: col.gold, color: col.gold }), text(ox + 3 * k + 10, oy - 4 * k - 6, '(3, 4)', { size: 11, anchor: 'start', weight: 700 }),
  text(ox + 18, oy - 40, 'radius, gradient 4/3', { size: 10.5, anchor: 'end', color: col.purple }),
  text(345, 40, 'x² + y² = 25', { size: 12, anchor: 'start', weight: 700, color: col.blue }),
  text(345, 64, 'Differentiate every term with respect to x:', { size: 11, anchor: 'start' }),
  text(345, 84, '2x + 2y (dy/dx) = 0', { size: 11, anchor: 'start', weight: 700 }),
  text(345, 104, 'dy/dx = −x / y = −3/4 at (3, 4)', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(345, 132, 'Check: the tangent is perpendicular', { size: 10.5, anchor: 'start', opacity: 0.85 }),
  text(345, 148, 'to the radius, and (4/3) × (−3/4) = −1.', { size: 10.5, anchor: 'start', opacity: 0.85 })
].join(''))

// Connected rates of change: chain of rates for a growing sphere.
const ratesChain = svg(600, 150, [
  box(20, 45, 150, 54, 'dr/dt'), text(95, 120, 'given: how fast r grows', { size: 10.5 }),
  box(225, 45, 150, 54, 'dV/dr = 4πr²', { color: col.purple }), text(300, 120, 'from the formula V = ⁴⁄₃πr³', { size: 10.5 }),
  box(430, 45, 150, 54, 'dV/dt', { color: col.gold }), text(505, 120, 'wanted: how fast V grows', { size: 10.5 }),
  arrow(172, 72, 222, 72), arrow(377, 72, 427, 72),
  text(300, 25, 'dV/dt = dV/dr × dr/dt', { size: 13, weight: 700 })
].join(''))

export const mathsDiffY2Lessons: Lesson[] = [
  {
    id: 'l-mrev-differentiation', topicId: T, subject: 'maths', title: 'Differentiation (Year 2): every skill, exam standard', minutes: 150, mode: 'revise',
    intro: 'Everything Edexcel can ask about Year 2 differentiation, one skill at a time: first principles for sin and cos, the standard derivatives, the chain, product and quotient rules, dx/dy, concavity and points of inflection, implicit differentiation, and connected rates of change. Each skill explains why the method works, then builds from basic examples to exam level, with an exercise after each pair of skills and full exam questions at the end.',
    blocks: [
      spec(
        'Differentiate sin x and cos x from first principles, using small-angle approximations (Pure 7.1)',
        'Differentiate e^(kx), a^(kx), sin kx, cos kx, tan kx and related sums, differences and constant multiples; ln x (Pure 7.2)',
        'Understand and use the second derivative to find where a curve is concave or convex, and find points of inflection (Pure 7.3)',
        'Differentiate using the product rule, the quotient rule and the chain rule, including problems with connected rates of change and inverse functions (dx/dy = 1/(dy/dx)) (Pure 7.4)',
        'Differentiate simple functions and relations defined implicitly or parametrically, for first derivatives only (Pure 7.5)',
        'Construct simple differential equations in pure mathematics and in context (Pure 7.6)'
      ),
      keyterms([
        ['First principles', "Finding f'(x) as the limit of the chord gradient [f(x + h) − f(x)]/h as h → 0."],
        ['Chain rule', 'For a function of a function: dy/dx = dy/du × du/dx.'],
        ['Product rule', "For y = uv: dy/dx = u v' + v u'."],
        ['Quotient rule', "For y = u/v: dy/dx = (v u' − u v')/v²."],
        ['Convex', "A curve is convex where f″(x) > 0: the gradient is increasing (shape like a cup)."],
        ['Concave', "A curve is concave where f″(x) < 0: the gradient is decreasing (shape like a cap)."],
        ['Point of inflection', "A point where the curve changes between concave and convex, so f″(x) changes sign."],
        ['Implicit equation', 'An equation linking x and y that is not written as y = f(x), such as x² + y² = 25.'],
        ['Connected rates of change', 'Rates linked through the chain rule, such as dV/dt = dV/dr × dr/dt.']
      ]),
      prior(
        ['Differentiate y = 4x³ − 5x² + 7.', 'dy/dx = 12x² − 10x'],
        ['Expand sin(A + B).', 'sin A cos B + cos A sin B'],
        ['Write ln(5x) as a sum of two logs.', 'ln 5 + ln x'],
        ['What is true about dy/dx at a stationary point, and how do you tell a maximum from a minimum?', "dy/dx = 0. If d²y/dx² < 0 it is a maximum; if d²y/dx² > 0 it is a minimum."],
        ['Find the equation of the line through (2, 5) with gradient −3.', 'y − 5 = −3(x − 2), so y = −3x + 11']
      ),

      h('Skill 1: differentiating sin x and cos x from first principles'),
      p('From Year 1, the derivative is the limit of the gradient of a chord. For any function f, the chord from (x, f(x)) to (x + h, f(x + h)) has gradient [f(x + h) − f(x)]/h, and as h shrinks to 0 the chord turns into the tangent:'),
      f("f'(x) = lim (h → 0)  [f(x + h) − f(x)] / h", 'Differentiation from first principles'),
      diagram(firstPrinciples, 'The chord (purple) from x to x + h on y = sin x. As h → 0 it rotates into the tangent at x (gold dashed), whose gradient is the derivative.'),
      p('For sin x you need two facts about small angles. When h is small and **in radians**, sin h ≈ h and cos h ≈ 1 − h²/2. Dividing by h gives the two limits Edexcel lets you quote:'),
      f('sin h / h → 1     and     (cos h − 1) / h → 0     as h → 0', 'Limits you may use'),
      p('The second one is true because (cos h − 1)/h ≈ (−h²/2)/h = −h/2, which goes to 0 with h.'),
      ex('Example 1.1: the derivative of sin x', 'Prove from first principles that the derivative of sin x is cos x.',
        ['Let f(x) = sin x. Then f(x + h) − f(x) = sin(x + h) − sin x.',
          'Expand using the addition formula: sin(x + h) = sin x cos h + cos x sin h.',
          'So [f(x + h) − f(x)]/h = [sin x cos h + cos x sin h − sin x]/h',
          'Group the sin x terms: = sin x · (cos h − 1)/h + cos x · (sin h)/h',
          'As h → 0, (cos h − 1)/h → 0 and (sin h)/h → 1. The x terms do not depend on h, so they stay put.',
          "Limit: sin x × 0 + cos x × 1 = cos x. Hence f'(x) = cos x."],
        "f'(x) = cos x"),
      ex('Example 1.2: the derivative of cos x', 'Prove from first principles that the derivative of cos x is −sin x.',
        ['cos(x + h) = cos x cos h − sin x sin h',
          '[cos(x + h) − cos x]/h = cos x · (cos h − 1)/h − sin x · (sin h)/h',
          "As h → 0 this tends to cos x × 0 − sin x × 1 = −sin x"],
        "f'(x) = −sin x"),
      watch('In a proof, write "lim h → 0" (or "as h → 0") at each stage, and state clearly which limits you are using. Edexcel gives an accuracy mark for a complete, clearly argued conclusion, not just the right answer.'),
      problem('Why radians? In degrees, sin h° ≈ πh/180, not h. The same proof would then give d/dx(sin x°) = (π/180) cos x°. Every calculus result for trig in this course assumes radians.'),
      tryIt(mcq('lmd2-1', T, 2, 'In the first-principles proof for sin x, which limit makes the sin x term vanish?', ['(cos h − 1)/h → 0', '(sin h)/h → 1', 'sin h → 0', 'cos h → 1 on its own'], 'The sin x term is multiplied by (cos h − 1)/h, which tends to 0.')),

      h('Skill 2: the standard derivatives'),
      p('Year 2 adds exponentials with any base, logs of kx, and the full set of trig functions. Most are in the formula booklet, but you need to recognise them instantly.'),
      table(['f(x)', "f'(x)", 'Why'], [
        ['e^(kx)', 'k e^(kx)', 'e^x is its own derivative; the k comes from the chain rule'],
        ['a^x', 'a^x ln a', 'a^x = e^(x ln a), so the derivative is ln a × e^(x ln a)'],
        ['a^(kx)', 'k ln a · a^(kx)', 'Combine the two rows above'],
        ['ln x', '1/x', 'Year 1 result'],
        ['ln(kx)', '1/x', 'ln(kx) = ln k + ln x, and ln k is a constant'],
        ['sin kx', 'k cos kx', 'Skill 1 + chain rule'],
        ['cos kx', '−k sin kx', 'Skill 1 + chain rule'],
        ['tan kx', 'k sec² kx', 'Quotient rule on sin/cos (Skill 5)'],
        ['sec x', 'sec x tan x', 'Formula booklet; derived in Skill 5'],
        ['cosec x', '−cosec x cot x', 'Formula booklet'],
        ['cot x', '−cosec² x', 'Formula booklet']
      ]),
      ex('Example 2.1: a general base', 'Find dy/dx for y = 3^(2x), and the gradient at x = 1.',
        ['Write 3^(2x) = e^(2x ln 3).', 'dy/dx = 2 ln 3 · e^(2x ln 3) = 2 ln 3 · 3^(2x)', 'At x = 1: 2 ln 3 × 9 = 18 ln 3 ≈ 19.8'],
        'dy/dx = 2 ln 3 · 3^(2x); gradient 18 ln 3 ≈ 19.8'),
      ex('Example 2.2: logs of kx', 'Differentiate (a) y = ln(7x), (b) y = ln(x³), (c) y = 4 sin 3x − 2 cos(x/2).',
        ['(a) ln 7 + ln x, so dy/dx = 1/x', '(b) ln(x³) = 3 ln x, so dy/dx = 3/x', '(c) 4 × 3 cos 3x − 2 × (−½) sin(x/2) = 12 cos 3x + sin(x/2)'],
        '(a) 1/x  (b) 3/x  (c) 12 cos 3x + sin(x/2)'),
      mistake('d/dx(2^x) is **not** x·2^(x−1). The power rule only works when the base is the variable and the power is a constant. Here the power is the variable, so use a^x ln a.'),
      tryIt(mcq('lc-md2-1', T, 1, 'd/dx (2ˣ) = ?', ['2ˣ ln 2', 'x 2ˣ⁻¹', '2ˣ', '2ˣ/ln 2'], 'd/dx aˣ = aˣ ln a.')),
      exercise('Exercise A · Skills 1 and 2', [
        q('Prove from first principles that d/dx(sin 2x) = 2 cos 2x. You may use the small-angle limits.', ['sin(2x + 2h) − sin 2x = sin 2x(cos 2h − 1) + cos 2x sin 2h', 'Divide by h: 2 sin 2x · (cos 2h − 1)/(2h) + 2 cos 2x · (sin 2h)/(2h)', 'As h → 0 this tends to 0 + 2 cos 2x = 2 cos 2x']),
        q('Use small-angle approximations to find the value of (1 − cos 2θ)/(θ sin θ) when θ is small.', '2 (numerator ≈ 1 − (1 − 2θ²) = 2θ²; denominator ≈ θ²)'),
        q('Differentiate: (a) e^(−4x) (b) 5^x (c) ln(3x) (d) 2 tan 5x (e) cos(3x) + sin(x/3)', ['(a) −4e^(−4x)', '(b) 5^x ln 5', '(c) 1/x', '(d) 10 sec² 5x', '(e) −3 sin 3x + (1/3) cos(x/3)']),
        q('Find the gradient of y = 4^x at x = ½. Give your answer to 3 s.f.', '2 ln 4 = 4 ln 2 ≈ 2.77'),
        q('The population of a town is modelled by P = 2000 × 1.03^t, t years after 2020. Find dP/dt when t = 10 and explain what it means.', '2000 × 1.03¹⁰ × ln 1.03 ≈ 79.4: the population is growing by about 79 people per year in 2030', undefined, 'P'),
        q('Show that the gradient of y = a^x at x = 0 equals ln a, and hence explain why e is the base for which the gradient at x = 0 is exactly 1.', 'dy/dx = a^x ln a, so at x = 0 it is ln a. ln a = 1 exactly when a = e.', undefined, 'E')
      ]),

      h('Skill 3: the chain rule, and dx/dy'),
      p('The chain rule differentiates a function of a function. If y depends on u, and u depends on x, a small change in x changes u, which changes y. The rates multiply:'),
      f('dy/dx = dy/du × du/dx', 'Chain rule'),
      p('In practice: differentiate the outside function (leaving the inside alone), then multiply by the derivative of the inside. A useful shortcut: d/dx[f(x)]ⁿ = n[f(x)]ⁿ⁻¹ f\'(x), d/dx e^(f(x)) = f\'(x)e^(f(x)), d/dx ln f(x) = f\'(x)/f(x).'),
      ex('Example 3.1: powers of brackets', 'Differentiate y = (3x² − 1)⁵.',
        ['Let u = 3x² − 1, so y = u⁵.', 'dy/du = 5u⁴ and du/dx = 6x.', 'dy/dx = 5(3x² − 1)⁴ × 6x'],
        'dy/dx = 30x(3x² − 1)⁴'),
      ex('Example 3.2: exponentials, logs and trig', 'Differentiate (a) e^(sin x) (b) ln(cos x) (c) sin³ x (d) √(1 + e^(2x)).',
        ['(a) outside e^u, inside sin x: cos x · e^(sin x)',
          '(b) outside ln u, inside cos x: (1/cos x) × (−sin x) = −tan x',
          '(c) sin³ x means (sin x)³: 3 sin² x × cos x',
          '(d) (1 + e^(2x))^½: ½(1 + e^(2x))^(−½) × 2e^(2x) = e^(2x)/√(1 + e^(2x))'],
        '(a) cos x e^(sin x)  (b) −tan x  (c) 3 sin² x cos x  (d) e^(2x)/√(1 + e^(2x))'),
      notation('sin³ x means (sin x)³, while sin x³ means sin(x³). Their derivatives are 3 sin² x cos x and 3x² cos(x³). Read the question carefully.'),
      tryIt(mcq('lmd-2', T, 2, 'd/dx [ln(sin x)] = ?', ['cot x', 'tan x', '1/sin x', 'cos x ln x'], 'Chain rule: (1/sin x) × cos x = cot x.')),
      p('**Inverse functions: dx/dy.** If x is given in terms of y, differentiate the easy way round and flip it. This works because dy/dx × dx/dy = dy/dy = 1 (chain rule again).'),
      f('dy/dx = 1 / (dx/dy)', 'Reciprocal rule'),
      ex('Example 3.3: x as a function of y', 'A curve has equation x = y² + 2y. Find the gradient of the curve at (8, 2).',
        ['Check (8, 2): 4 + 4 = 8 ✓', 'dx/dy = 2y + 2 = 6 at y = 2', 'dy/dx = 1/6'],
        '1/6'),
      ex('Example 3.4: an inverse trig derivative', 'Given x = sin y, −π/2 < y < π/2, show that dy/dx = 1/√(1 − x²).',
        ['dx/dy = cos y, so dy/dx = 1/cos y.', 'The answer must be in terms of x. Use cos² y = 1 − sin² y = 1 − x².',
          'In −π/2 < y < π/2, cos y > 0, so take the positive root: cos y = √(1 − x²).', 'Hence dy/dx = 1/√(1 − x²).'],
        'dy/dx = 1/√(1 − x²)'),
      watch('"In terms of x" means no y may remain. Use an identity (sin² + cos² = 1, 1 + tan² = sec²) to convert, and explain why you take the positive or negative root from the given range of y.'),

      h('Skill 4: the product rule'),
      p('When two functions of x are multiplied, each one changes. Picture a rectangle with sides u and v: if u grows by δu and v by δv, the area grows by about u δv + v δu (the tiny corner δu δv vanishes in the limit). Dividing by δx gives the rule:'),
      f("y = uv  ⟹  dy/dx = u (dv/dx) + v (du/dx)", 'Product rule'),
      ex('Example 4.1', 'Differentiate y = x² e^(3x), and write your answer in fully factorised form.',
        ['u = x², v = e^(3x); du/dx = 2x, dv/dx = 3e^(3x)', 'dy/dx = x² · 3e^(3x) + e^(3x) · 2x', 'Factorise: common factor x e^(3x)'],
        'dy/dx = x e^(3x)(3x + 2)'),
      ex('Example 4.2', 'Differentiate y = x³ ln x.',
        ['u = x³, v = ln x; du/dx = 3x², dv/dx = 1/x', 'dy/dx = x³ · (1/x) + ln x · 3x² = x² + 3x² ln x'],
        'dy/dx = x²(1 + 3 ln x)'),
      ex('Example 4.3: a stationary point', 'Find the coordinates of the stationary point of y = x e^(−x) and determine its nature.',
        ['dy/dx = x(−e^(−x)) + e^(−x) = e^(−x)(1 − x)', 'e^(−x) > 0 for all x, so dy/dx = 0 only when x = 1. Then y = e^(−1).',
          'Second derivative: d²y/dx² = −e^(−x)(1 − x) + e^(−x)(−1) = e^(−x)(x − 2)', 'At x = 1: e^(−1)(−1) < 0, so a maximum.'],
        'Maximum at (1, 1/e)'),
      tip('Always factorise a product-rule answer. It makes stationary points easy (set each factor to zero) and "show that" answers usually need the factorised form. The exponential factor is never zero, so you can divide by it.'),
      tryIt(num('lmd-1', T, 2, 'Given y = e^(3x) sin x, find dy/dx at x = 0.', 1, 0.001, 'dy/dx = 3e^(3x) sin x + e^(3x) cos x. At x = 0: 0 + 1 = 1.')),

      h('Skill 5: the quotient rule'),
      p('For one function divided by another. It comes from the product rule applied to u × v⁻¹, but it is quicker to learn it directly (it is in the formula booklet). The minus sign means the order matters: v du/dx comes first.'),
      f("y = u/v  ⟹  dy/dx = [v (du/dx) − u (dv/dx)] / v²", 'Quotient rule'),
      ex('Example 5.1', 'Differentiate y = (2x + 1)/(x − 3).',
        ['u = 2x + 1, v = x − 3; du/dx = 2, dv/dx = 1', 'dy/dx = [(x − 3)(2) − (2x + 1)(1)]/(x − 3)²', 'Numerator: 2x − 6 − 2x − 1 = −7'],
        'dy/dx = −7/(x − 3)²'),
      ex('Example 5.2: deriving tan and sec', 'Show that d/dx(tan x) = sec² x and d/dx(sec x) = sec x tan x.',
        ['tan x = sin x / cos x: dy/dx = [cos x · cos x − sin x · (−sin x)]/cos² x = (cos² x + sin² x)/cos² x = 1/cos² x = sec² x',
          'sec x = 1/cos x: u = 1, v = cos x. dy/dx = [cos x · 0 − 1 · (−sin x)]/cos² x = sin x/cos² x',
          'Split: (1/cos x)(sin x/cos x) = sec x tan x'],
        'sec² x and sec x tan x'),
      ex('Example 5.3: exam style', 'Given y = e^(2x)/(x² + 1), show that dy/dx = 2e^(2x)(x² − x + 1)/(x² + 1)², and hence show that y is increasing for all x.',
        ['u = e^(2x), v = x² + 1; du/dx = 2e^(2x), dv/dx = 2x',
          'dy/dx = [(x² + 1)2e^(2x) − e^(2x) · 2x]/(x² + 1)² = 2e^(2x)(x² + 1 − x)/(x² + 1)²',
          'Complete the square: x² − x + 1 = (x − ½)² + ¾ > 0 for all x.',
          'Also e^(2x) > 0 and (x² + 1)² > 0, so dy/dx > 0 for all x: y is increasing.'],
        'Shown'),
      mistake('Writing u v\' − v u\' on top. That gives the negative of the right answer. Remember "v first" (low d-high minus high d-low, over low squared).'),
      exercise('Exercise B · Skills 3 to 5', [
        q('Differentiate: (a) (2x − 5)⁷ (b) e^(x² + 1) (c) ln(3x² + 2) (d) cos⁴ x', ['(a) 14(2x − 5)⁶', '(b) 2x e^(x² + 1)', '(c) 6x/(3x² + 2)', '(d) −4 cos³ x sin x']),
        q('Differentiate: (a) x² sin 2x (b) (x + 1)/(x² + 3) (c) x/ln x', ['(a) 2x sin 2x + 2x² cos 2x', '(b) (3 − 2x − x²)/(x² + 3)²', '(c) (ln x − 1)/(ln x)²']),
        q('Find the stationary points of y = x² e^(−x) and their nature.', ['dy/dx = x e^(−x)(2 − x)', '(0, 0) minimum', '(2, 4e^(−2)) ≈ (2, 0.541) maximum']),
        q('Given x = e^(2y), show that dy/dx = 1/(2x).', 'dx/dy = 2e^(2y) = 2x, so dy/dx = 1/(2x)'),
        q('Given x = tan y, show that dy/dx = 1/(1 + x²).', 'dx/dy = sec² y = 1 + tan² y = 1 + x², so dy/dx = 1/(1 + x²)', undefined, 'P'),
        q('Find the exact coordinates of the maximum point of y = (ln x)/x.', 'dy/dx = (1 − ln x)/x² = 0 at x = e; maximum (e, 1/e)', undefined, 'P'),
        q('f(x) = x/(x² + 4). Find the range of f.', "f'(x) = (4 − x²)/(x² + 4)²: max ¼ at x = 2, min −¼ at x = −2, and f → 0 as x → ±∞, so −¼ ≤ f(x) ≤ ¼", undefined, 'E')
      ]),

      h('Skill 6: concave, convex and points of inflection'),
      p('The second derivative f″(x) tells you how the gradient is changing. If f″(x) > 0 the gradient is increasing, so the curve bends upwards like a cup: it is **convex**. If f″(x) < 0 the gradient is decreasing, so it bends downwards like a cap: it is **concave**.'),
      diagram(inflection, 'y = x³ − 6x² + 4. f″(x) = 6x − 12 is negative for x < 2 (concave) and positive for x > 2 (convex). The curve changes bend at the point of inflection (2, −12).'),
      p('A **point of inflection** is where the curve changes from concave to convex or back. So f″(x) must **change sign** there. Finding f″(x) = 0 only gives candidates: you must then check the sign on each side.'),
      table(['Condition', 'What it tells you'], [
        ["f″(x) > 0 on an interval", 'Convex there (gradient increasing)'],
        ["f″(x) < 0 on an interval", 'Concave there (gradient decreasing)'],
        ["f″(a) = 0 and f″ changes sign at a", 'Point of inflection at x = a'],
        ["f″(a) = 0 but no sign change", 'Not a point of inflection (e.g. y = x⁴ at 0)'],
        ["f'(a) = 0 and f″ changes sign at a", 'Stationary point of inflection (e.g. y = x³ at 0)']
      ]),
      ex('Example 6.1', 'f(x) = x³ − 6x² + 4. Find the interval on which f is convex, and the point of inflection.',
        ["f'(x) = 3x² − 12x, f″(x) = 6x − 12", 'Convex where 6x − 12 > 0, i.e. x > 2. Concave for x < 2.', 'f″(2) = 0 and f″ changes sign there, so (2, f(2)) = (2, 8 − 24 + 4) = (2, −12) is a point of inflection.'],
        'Convex for x > 2; inflection at (2, −12)'),
      tryIt(num('lmd-3', T, 3, 'Find the x-coordinate of the point of inflection of y = x³ − 6x² + 4.', 2, 0.001, 'y″ = 6x − 12 = 0 at x = 2, and y″ changes sign there.')),
      ex('Example 6.2: with an exponential', 'Find the point of inflection of y = x eˣ and state where the curve is convex.',
        ['dy/dx = eˣ + x eˣ = eˣ(1 + x)', 'd²y/dx² = eˣ(1 + x) + eˣ = eˣ(x + 2)', 'eˣ > 0, so the sign of y″ is the sign of x + 2: negative for x < −2, positive for x > −2. It changes sign at x = −2.', 'y = −2e^(−2)'],
        'Inflection at (−2, −2e^(−2)); convex for x > −2'),
      ex('Example 6.3: a false candidate', 'Show that y = x⁴ has no point of inflection, even though d²y/dx² = 0 at x = 0.',
        ['d²y/dx² = 12x²', 'At x = 0 this is 0, but 12x² ≥ 0 on both sides: no change of sign.', 'So the curve is convex on both sides of 0. (0, 0) is a minimum, not an inflection.'],
        'No sign change, so no point of inflection'),
      watch('In "show that P is a point of inflection" questions, find f″ at a value just either side (or argue from the factor that changes sign) and conclude in words: "f″ changes sign, so there is a point of inflection."'),
      exercise('Exercise C · Concavity and inflection', [
        q('Find the set of values of x for which f(x) = x³ + 3x² − 9x + 1 is concave.', 'f″(x) = 6x + 6 < 0, so x < −1'),
        q('Show that the curve y = eˣ − x² has exactly one point of inflection and find its coordinates to 3 s.f.', 'y″ = eˣ − 2 changes sign at x = ln 2; point (0.693, 1.52)'),
        q('f(x) = x⁴ − 4x³. Find the points of inflection and say which is also a stationary point.', ['f″(x) = 12x(x − 2): inflections at (0, 0) and (2, −16)', "f'(0) = 0, so (0, 0) is a stationary point of inflection"]),
        q('For 0 ≤ x ≤ 2π, find the interval on which y = sin x + cos x is convex.', '3π/4 < x < 7π/4 (y″ = −(sin x + cos x) > 0)', undefined, 'P'),
        q('Explain why f″(a) = 0 is not enough to show a point of inflection, giving an example.', 'f″ must change sign. Example: f(x) = x⁴ has f″(0) = 0 but f″ ≥ 0 on both sides (a minimum).', undefined, 'E')
      ]),

      h('Skill 7: implicit differentiation'),
      p('Some curves, such as circles, cannot be written neatly as y = f(x). Instead, differentiate both sides of the equation **with respect to x**, term by term. Terms in x differentiate as usual. Terms in y are functions of x too (y depends on x along the curve), so the chain rule gives an extra dy/dx:'),
      f('d/dx (y²) = 2y (dy/dx)     d/dx (y³) = 3y² (dy/dx)     d/dx (e^y) = e^y (dy/dx)', 'Chain rule on y terms'),
      p('Products of x and y need the product rule: d/dx (xy) = x (dy/dx) + y. Then collect the dy/dx terms on one side and factorise.'),
      diagram(implicitCircle, 'The circle x² + y² = 25. Implicit differentiation gives dy/dx = −x/y, so the tangent at (3, 4) has gradient −3/4, perpendicular to the radius.'),
      ex('Example 7.1: tangent to a circle', 'Find the equation of the tangent to x² + y² = 25 at (3, 4).',
        ['Differentiate: 2x + 2y (dy/dx) = 0', 'dy/dx = −x/y = −3/4 at (3, 4)', 'Tangent: y − 4 = −¾(x − 3), so 4y − 16 = −3x + 9'],
        '3x + 4y = 25'),
      ex('Example 7.2: with a product', 'A curve has equation x³ + xy + y³ = 11. Find the gradient at (1, 2).',
        ['Check (1, 2): 1 + 2 + 8 = 11 ✓', 'Differentiate each term: 3x² + [x (dy/dx) + y] + 3y² (dy/dx) = 0',
          'Substitute (1, 2) straight away (it is allowed and saves algebra): 3 + (dy/dx) + 2 + 12 (dy/dx) = 0', '13 (dy/dx) = −5'],
        'dy/dx = −5/13'),
      ex('Example 7.3: stationary points of an implicit curve', 'Find the coordinates of the points on x² + 4xy + 5y² = 16 where dy/dx = 0.',
        ['2x + 4[x (dy/dx) + y] + 10y (dy/dx) = 0', 'Put dy/dx = 0: 2x + 4y = 0, so x = −2y.',
          'This is a line, not an answer yet. Substitute into the curve: 4y² − 8y² + 5y² = 16, so y² = 16, y = ±4.', 'y = 4 → x = −8; y = −4 → x = 8.'],
        '(−8, 4) and (8, −4)'),
      watch('Setting dy/dx = 0 gives a relationship between x and y. You must substitute it back into the original equation to find the actual points. Forgetting this step is the most common way to lose the last 2 marks.'),
      ex('Example 7.4: proving d/dx (aˣ) by implicit differentiation', 'Use implicit differentiation to show that if y = aˣ then dy/dx = aˣ ln a.',
        ['Take logs: ln y = x ln a', 'Differentiate with respect to x: (1/y)(dy/dx) = ln a', 'dy/dx = y ln a = aˣ ln a'],
        'Shown'),
      tryIt(num('lmd2-2', T, 2, 'Find the gradient of x² + 3y² = 21 at the point (3, 2).', -0.5, 0.001, '2x + 6y (dy/dx) = 0, so dy/dx = −x/(3y) = −3/6 = −½.')),
      link('Parametric differentiation (dy/dx = (dy/dt) ÷ (dx/dt)) is the other Pure 7.5 skill. It has its own full lesson: Parametric equations, Skill 7.'),
      exercise('Exercise D · Implicit differentiation', [
        q('Find the gradient of y³ + 2xy = x² + 11 at (1, 2).', '−1/7'),
        q('Find the equation of the tangent to e^(2y) = x + y at (1, 0).', 'dy/dx = 1, tangent y = x − 1'),
        q('Find the equation of the normal to x² − xy + y² = 7 at (3, 2), in the form ax + by + c = 0.', 'dy/dx = −4 at (3, 2); normal x − 4y + 5 = 0'),
        q('Find the coordinates of the points on x² + xy + y² = 12 where the tangent is horizontal.', '(2, −4) and (−2, 4)', undefined, 'P'),
        q('A curve has equation 2^x + y² = 2xy. Find dy/dx in terms of x and y.', 'dy/dx = (2y − 2^x ln 2)/(2y − 2x)', undefined, 'P'),
        q('Show that the tangent to x² + y² = r² at (a, b) is perpendicular to the radius to (a, b).', 'dy/dx = −a/b; radius gradient b/a; product −1, so perpendicular', undefined, 'E')
      ]),

      h('Skill 8: connected rates of change and forming differential equations'),
      p('A rate of change is a derivative with respect to time: dV/dt is how fast V is changing. When two quantities are linked by a formula, their rates are linked by the chain rule. Write down the rate you know, the rate you want, and the formula that connects the variables; differentiate the formula; then chain them.'),
      diagram(ratesChain, 'For a sphere, the formula gives dV/dr. Multiply by the known rate dr/dt to get dV/dt. To go the other way, divide.'),
      ex('Example 8.1: a growing sphere', 'The radius of a sphere increases at 0.2 cm s⁻¹. Find the rate at which the volume is increasing when r = 5 cm.',
        ['Know dr/dt = 0.2. Want dV/dt. Formula V = (4/3)πr³.', 'dV/dr = 4πr² = 100π when r = 5', 'dV/dt = dV/dr × dr/dt = 100π × 0.2 = 20π'],
        '20π ≈ 62.8 cm³ s⁻¹'),
      ex('Example 8.2: going backwards', 'Air is pumped into a spherical balloon at 10 cm³ s⁻¹. Find the rate at which the radius is increasing when r = 4 cm.',
        ['Know dV/dt = 10. Want dr/dt.', 'dV/dr = 4πr² = 64π', 'dr/dt = dV/dt ÷ dV/dr = 10/(64π)'],
        '5/(32π) ≈ 0.0497 cm s⁻¹'),
      ex('Example 8.3: two rates through a common variable', 'The side x cm of a cube increases at 0.5 cm s⁻¹. Find the rate of increase of the surface area when x = 3.',
        ['A = 6x², dA/dx = 12x = 36', 'dA/dt = 36 × 0.5 = 18'],
        '18 cm² s⁻¹'),
      p('**Forming differential equations.** "The rate of change of P" means dP/dt. "Proportional to" means "equals a constant k times". Decide the sign from the context: if P is decreasing, dP/dt is negative.'),
      table(['In words', 'Differential equation'], [
        ['The population grows at a rate proportional to its size', 'dP/dt = kP, k > 0'],
        ['The mass decreases at a rate proportional to the mass', 'dm/dt = −km, k > 0'],
        ['A drink cools at a rate proportional to the difference between its temperature θ and room temperature 20 °C', 'dθ/dt = −k(θ − 20), k > 0'],
        ['The gradient of the curve at any point is the product of the coordinates', 'dy/dx = xy']
      ]),
      ex('Example 8.4: checking a solution', 'Show that θ = 20 + 70e^(−kt) satisfies dθ/dt = −k(θ − 20), and explain what the 70 means.',
        ['dθ/dt = −70k e^(−kt)', 'θ − 20 = 70e^(−kt), so −k(θ − 20) = −70k e^(−kt) ✓', 'At t = 0, θ = 90: the drink starts at 90 °C, 70 °C above room temperature.'],
        'Shown; initial temperature difference of 70 °C'),
      link('Solving these differential equations by separating the variables is in the integration lesson.'),
      exercise('Exercise E · Connected rates of change', [
        q('The area of a circle increases at 6 cm² s⁻¹. Find the rate of increase of the radius when r = 3 cm.', '1/π ≈ 0.318 cm s⁻¹'),
        q('The volume of a cube increases at 12 cm³ s⁻¹. Find the rate of increase of the side when it is 2 cm.', '1 cm s⁻¹'),
        q('Form a differential equation: the number of bacteria N increases at a rate proportional to N.', 'dN/dt = kN, k > 0'),
        q('Water is poured into an inverted cone with height equal to radius, so V = (1/3)πh³. Water flows in at 5 cm³ s⁻¹. Find dh/dt when h = 2 cm.', '5/(4π) ≈ 0.398 cm s⁻¹', undefined, 'P'),
        q('A spherical balloon loses air at 3 cm³ s⁻¹. Find the rate of change of its surface area when r = 6 cm.', '−1 cm² s⁻¹ (decreasing at 1 cm² s⁻¹)', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('The curve C has equation y = (x − 1)e^(2x).\n(a) Show that dy/dx = e^(2x)(2x − 1). [2]\n(b) Find the exact coordinates of the stationary point of C. [2]\n(c) Find d²y/dx² and use it to determine the nature of the stationary point. [3]\n(d) Find the set of values of x for which C is concave. [2]', 9, [
        '(a) Product rule with u = x − 1, v = e^(2x) (M1)',
        '(a) e^(2x) + 2(x − 1)e^(2x) = e^(2x)(2x − 1) (A1*)',
        '(b) 2x − 1 = 0, since e^(2x) ≠ 0 (M1)',
        '(b) (½, −½e) (A1)',
        '(c) Product rule again: 2e^(2x)(2x − 1) + 2e^(2x) (M1)',
        '(c) = 4x e^(2x) (A1)',
        '(c) At x = ½: 2e > 0, so minimum (A1)',
        '(d) 4x e^(2x) < 0 (M1)',
        '(d) x < 0 (A1)'
      ], 'Part (a) says "show that", so every step must be visible, including the factorising. In (b), say why e^(2x) cannot be zero.',
      ['(a) dy/dx = 1 · e^(2x) + (x − 1) · 2e^(2x) = e^(2x)[1 + 2x − 2] = e^(2x)(2x − 1)', '(b) x = ½, y = (½ − 1)e¹ = −½e', '(c) d²y/dx² = 4x e^(2x); at x = ½ it is 2e > 0: minimum', '(d) e^(2x) > 0, so 4x e^(2x) < 0 exactly when x < 0']),
      exam('The curve C has equation x² + 2xy − 3y² + 16 = 0.\n(a) Find dy/dx in terms of x and y. [4]\n(b) Find the coordinates of the points on C where the tangent is parallel to the x-axis. [4]', 8, [
        '(a) Differentiates 2xy with the product rule: 2x(dy/dx) + 2y (M1)',
        '(a) Differentiates −3y² to −6y(dy/dx) (B1)',
        '(a) 2x + 2x(dy/dx) + 2y − 6y(dy/dx) = 0 (A1)',
        '(a) dy/dx = (x + y)/(3y − x) (A1)',
        '(b) Sets numerator to 0: y = −x (M1)',
        '(b) Substitutes into C: x² − 2x² − 3x² + 16 = 0 (M1)',
        '(b) x = ±2 (A1)',
        '(b) (2, −2) and (−2, 2) (A1)'
      ], 'Check that the denominator is not zero at your points (here 3y − x = ∓8), otherwise the gradient is undefined rather than 0.',
      ['(a) 2x + 2x y′ + 2y − 6y y′ = 0 → y′(2x − 6y) = −2x − 2y → y′ = (x + y)/(3y − x)', '(b) y = −x → −4x² + 16 = 0 → x = ±2: (2, −2), (−2, 2)']),
      exam('Air is pumped into a spherical balloon at a constant rate of 50 cm³ s⁻¹.\n(a) Find the rate at which the radius is increasing at the instant when the radius is 10 cm. [4]\n(b) Find the rate at which the surface area is increasing at that instant. [3]', 7, [
        '(a) dV/dr = 4πr² (B1)',
        '(a) Uses dr/dt = dV/dt ÷ dV/dr (M1)',
        '(a) 50/(400π) (A1)',
        '(a) 1/(8π) ≈ 0.0398 cm s⁻¹ (A1)',
        '(b) dS/dr = 8πr (B1)',
        '(b) dS/dt = 8π(10) × 1/(8π) (M1)',
        '(b) 10 cm² s⁻¹ (A1)'
      ], 'State the chain you are using in symbols (e.g. dS/dt = dS/dr × dr/dt) before substituting: it earns the method mark even if the arithmetic slips.',
      ['(a) dr/dt = 50/(4π × 100) = 1/(8π) ≈ 0.0398 cm s⁻¹', '(b) dS/dt = 80π × 1/(8π) = 10 cm² s⁻¹']),
      exam('Prove, from first principles, that the derivative of cos x is −sin x.\nYou may assume that, as h → 0, (sin h)/h → 1 and (cos h − 1)/h → 0. [5]', 5, [
        'Uses [cos(x + h) − cos x]/h (B1)',
        'Expands cos(x + h) = cos x cos h − sin x sin h (M1)',
        'Rearranges to cos x · (cos h − 1)/h − sin x · (sin h)/h (M1)',
        'Applies both limits as h → 0 (A1)',
        'Concludes the derivative is −sin x, with "as h → 0" or "lim" stated (A1)'
      ], 'Proofs lose the final mark for missing limit notation or a missing conclusion. End with a sentence.'),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('Given y = e^(3x) cos 2x, find dy/dx at x = 0.', '3'),
        q('Differentiate y = sec 2x.', '2 sec 2x tan 2x'),
        q('f(x) = x ln x − x, x > 0. Find f′(x) and f″(x), and show f is convex for all x > 0.', ["f'(x) = ln x", 'f″(x) = 1/x > 0 for x > 0']),
        q('Find the gradient of x³ + y³ = 9xy at (2, 4).', '4/5'),
        q('Show that y = x e^(−x²) has stationary points at x = ±1/√2.', 'dy/dx = e^(−x²)(1 − 2x²) = 0 at x² = ½', undefined, 'P'),
        q('Find the equation of the tangent to y = ln(2x − 1) at x = 1.', 'gradient 2/(2x − 1) = 2; y = 2x − 2', undefined, 'P'),
        q('A cup of tea cools at a rate proportional to the difference between its temperature θ and room temperature 18 °C. Form a differential equation and verify that θ = 18 + 72e^(−kt) satisfies it.', ['dθ/dt = −k(θ − 18)', 'dθ/dt = −72k e^(−kt) = −k(θ − 18) ✓'], undefined, 'E')
      ]),
      stretch('Logarithmic differentiation and harder implicit work', [
        p('When the variable is in both the base and the power, take logs first and differentiate implicitly.'),
        ex('Stretch example 1', 'Differentiate y = x^x, x > 0, and find the x-coordinate of its stationary point.',
          ['ln y = x ln x', '(1/y)(dy/dx) = ln x + 1', 'dy/dx = x^x(ln x + 1)', 'Stationary when ln x = −1, x = 1/e'],
          'dy/dx = x^x(1 + ln x); x = 1/e'),
        ex('Stretch example 2', 'For x² + y² = 25, find d²y/dx² in terms of y.',
          ['dy/dx = −x/y', 'Quotient rule: d²y/dx² = −[y − x(dy/dx)]/y² = −[y + x²/y]/y² = −(y² + x²)/y³', 'Use the curve: x² + y² = 25'],
          'd²y/dx² = −25/y³'),
        tip('Second derivatives of implicit curves are beyond the Edexcel spec ("first derivatives only"), but they appear in STEP and are a good test of understanding.')
      ])
    ],
    summary: [
      'First principles: [f(x + h) − f(x)]/h with sin h/h → 1 and (cos h − 1)/h → 0 (radians only)',
      'a^x → a^x ln a; ln(kx) → 1/x; tan x → sec² x; sec x → sec x tan x',
      'Chain: outside derivative × inside derivative. dy/dx = 1/(dx/dy)',
      "Product: u v' + v u'. Quotient: (v u' − u v')/v². Factorise answers",
      'Convex f″ > 0, concave f″ < 0; inflection needs f″ to change sign',
      'Implicit: every y term gets × dy/dx; substitute dy/dx = 0 relations back into the curve',
      'Connected rates: dV/dt = dV/dr × dr/dt; "proportional to" means = k ×'
    ],
    checks: [
      mcq('lc-md2-2', T, 2, 'd/dx (sin³ x) = ?', ['3 sin² x cos x', '3 cos² x', 'cos³ x', '3 sin² x'], 'Chain rule on (sin x)³: 3 sin² x × cos x.'),
      mcq('lc-md2-3', T, 2, 'For x² + y² = 25, d/dx (y²) = ?', ['2y (dy/dx)', '2y', '2x', '0'], 'y is a function of x, so the chain rule gives an extra dy/dx.')
    ],
    quiz: [
      mcq('lq-md2-1', T, 1, 'd/dx (5ˣ) = ?', ['5ˣ ln 5', 'x 5ˣ⁻¹', '5ˣ', '5ˣ / ln 5'], 'aˣ differentiates to aˣ ln a.'),
      num('lq-md2-2', T, 2, 'y = x² e^(3x). Find dy/dx at x = 1 (2 d.p.).', 100.43, 0.05, 'dy/dx = x e^(3x)(3x + 2) = 5e³ ≈ 100.43.'),
      mcq('lq-md2-3', T, 1, 'd/dx [ln(cos x)] = ?', ['−tan x', 'tan x', '1/cos x', '−sin x / x'], '(1/cos x) × (−sin x) = −tan x.'),
      num('lq-md2-4', T, 2, 'Gradient of x² + y² = 25 at (3, 4)?', -0.75, 0.001, 'dy/dx = −x/y = −3/4.'),
      num('lq-md2-5', T, 3, 'The x-coordinate of the point of inflection of y = x eˣ?', -2, 0.001, 'y″ = eˣ(x + 2) changes sign at x = −2.'),
      mcq('lq-md2-6', T, 2, 'Which is needed for a point of inflection at x = a?', ['f″ changes sign at a', "f'(a) = 0", 'f″(a) = 0 only', 'f(a) = 0'], 'f″(a) = 0 alone is not enough: y = x⁴ is a counterexample.'),
      num('lq-md2-7', T, 2, 'A sphere\'s radius grows at 0.2 cm/s. Rate of volume increase (cm³/s, 1 d.p.) when r = 5?', 62.8, 0.1, 'dV/dt = 4π(25)(0.2) = 20π ≈ 62.8.'),
      short('lq-md2-8', T, 2, 'Explain why the derivative of sin x is cos x only when x is in radians.', ['The proof uses sin h/h → 1, which holds only for h in radians', 'In degrees sin h° ≈ πh/180, giving (π/180) cos x'], 'The small-angle approximation sin h ≈ h is a radian result.', 2)
    ]
  }
]
