import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Upgraded Maths lessons (v0.5 format, revision style: Dani has been taught the whole 9MA0 spec).
// Every answer checked numerically in Python (derivatives, integrals by Simpson's rule, normal probabilities via erf).

const cubic = svg(560, 240, [
  axes(60, 200, 470, 185, 'x', 'y', 20),
  plot(60, 200, 440, 170, x => x ** 3 - 6 * x ** 2 + 9 * x + 2, -0.3, 4.3, -5, 8, { color: col.blue }),
  circle(60 + 440 * 1.3 / 4.6, 200 - 170 * 11 / 13, 4, { fill: col.gold, color: col.gold }), text(60 + 440 * 1.3 / 4.6, 200 - 170 * 11 / 13 - 12, 'max (1, 6)', { size: 11, weight: 700 }),
  circle(60 + 440 * 3.3 / 4.6, 200 - 170 * 7 / 13, 4, { fill: col.gold, color: col.gold }), text(60 + 440 * 3.3 / 4.6 + 14, 200 - 170 * 7 / 13 + 24, 'min (3, 2)', { size: 11, weight: 700 }),
  line(60 + 440 * 2.3 / 4.6 - 70, 200 - 170 * 9 / 13 - 90 * 0.41, 60 + 440 * 2.3 / 4.6 + 90, 200 - 170 * 9 / 13 + 90 * 0.41, { color: col.purple, dash: '5 4' }),
  text(250, 182, 'dashed: tangent at x = 2, gradient −3', { size: 10.5, color: col.purple, anchor: 'start' }),
  text(420, 40, 'y = x³ − 6x² + 9x + 2', { size: 11, color: col.blue, weight: 700 })
].join(''))

const ibpArea = svg(560, 220, [
  axes(50, 190, 480, 170, 'x', 'y'),
  path(`M50 190 ${Array.from({ length: 41 }, (_, i) => { const x = i * 2 / 40; return `L${(50 + 400 * x / 4).toFixed(1)} ${(190 - 160 * x * Math.exp(-x) / 0.4).toFixed(1)}` }).join(' ')} L250 190 Z`, { fill: col.blue, opacity: 0.2, color: 'none' }),
  plot(50, 190, 400, 160, x => x * Math.exp(-x), 0, 4, 0, 0.4, { color: col.blue }),
  line(250, 190, 250, 190 - 160 * 2 * Math.exp(-2) / 0.4, { dash: '4 3', color: col.gold }), text(250, 206, 'x = 2', { size: 11 }),
  text(140, 160, 'area = 1 − 3e⁻² ≈ 0.594', { size: 11, weight: 700 }), text(330, 60, 'y = xe⁻ˣ', { size: 11, color: col.blue, weight: 700 })
].join(''))

const bell = (() => {
  const x0 = 40, y0 = 190, w = 520, hgt = 160, pdf = (z: number) => Math.exp(-z * z / 2)
  const X = (z: number) => x0 + w * (z + 3.5) / 7
  let s = line(x0, y0, x0 + w, y0, { width: 1.3 })
  s += path(`M${X(-1)} ${y0} ${Array.from({ length: 41 }, (_, i) => { const z = -1 + i / 20; return `L${X(z).toFixed(1)} ${(y0 - hgt * pdf(z)).toFixed(1)}` }).join(' ')} L${X(1)} ${y0} Z`, { fill: col.blue, opacity: 0.22, color: 'none' })
  s += plot(x0, y0, w, hgt, pdf, -3.5, 3.5, 0, 1, { color: col.blue })
  ;[-3, -2, -1, 0, 1, 2, 3].forEach(z => { s += line(X(z), y0, X(z), y0 + 5) + text(X(z), y0 + 18, z === 0 ? 'μ' : `μ${z > 0 ? '+' : '−'}${Math.abs(z) === 1 ? '' : Math.abs(z)}σ`, { size: 10.5 }) })
  s += text(X(0), y0 - 60, '68%', { size: 12, weight: 700 }) + text(X(0), y0 - 44, 'within 1σ', { size: 10 })
  s += text(X(-2.6), 80, '95% within 2σ', { size: 10.5, anchor: 'start' }) + text(X(-2.6), 96, '99.7% within 3σ', { size: 10.5, anchor: 'start' })
  s += text(X(1.6), 80, 'points of inflection', { size: 10.5, anchor: 'start', color: col.gold }) + text(X(1.6), 96, 'at μ ± σ', { size: 10.5, anchor: 'start', color: col.gold })
  s += circle(X(1), y0 - hgt * pdf(1), 3.5, { fill: col.gold, color: col.gold }) + circle(X(-1), y0 - hgt * pdf(1), 3.5, { fill: col.gold, color: col.gold })
  return svg(600, 220, s)
})()

const sector = (() => {
  const cx = 170, cy = 180, r = 140, t = 1.0
  const ax = cx + r, ay = cy, bx = cx + r * Math.cos(t), by = cy - r * Math.sin(t)
  let s = path(`M${cx} ${cy} L${ax} ${ay} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)} Z`, { fill: col.blue, opacity: 0.15, color: col.blue })
  s += path(`M${ax} ${ay} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)} Z`, { fill: col.gold, opacity: 0.25, color: col.gold })
  s += path(`M${cx + 34} ${cy} A34 34 0 0 0 ${(cx + 34 * Math.cos(t)).toFixed(1)} ${(cy - 34 * Math.sin(t)).toFixed(1)}`, { width: 1.3 }) + text(cx + 44, cy - 14, 'θ', { size: 12, weight: 700 })
  s += text(cx + r / 2, cy + 16, 'r', { size: 12 }) + text(cx + r * 0.42 * Math.cos(t) - 12, cy - r * 0.42 * Math.sin(t), 'r', { size: 12 })
  s += text(cx + r * Math.cos(t / 2) + 26, cy - r * Math.sin(t / 2) - 30, 'arc s = rθ', { size: 11, anchor: 'start', color: col.blue, weight: 700 })
  s += text(cx + r * 0.83 * Math.cos(t / 2), cy - r * 0.83 * Math.sin(t / 2) + 4, 'segment', { size: 9.5, color: col.gold })
  s += text(390, 70, 'Sector area = ½r²θ', { size: 11, anchor: 'start', color: col.blue }) + text(390, 92, 'Triangle area = ½r² sin θ', { size: 11, anchor: 'start' }) + text(390, 114, 'Segment = ½r²(θ − sin θ)', { size: 11, anchor: 'start', color: col.gold, weight: 700 })
  s += text(390, 150, 'θ must be in radians.', { size: 10.5, anchor: 'start', opacity: 0.8 })
  return svg(600, 200, s)
})()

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

export const mathsCoreLessons: Lesson[] = [
  {
    id: 'l-maths-diff', topicId: 'maths-pure1-12', subject: 'maths', title: 'Differentiation: Year 1, every skill', minutes: 75, mode: 'revise',
    intro: 'The whole Year 1 differentiation toolkit at exam standard: first principles, the power rule, tangents and normals, increasing and decreasing functions, second derivatives, stationary points, gradient-function sketches and optimisation.',
    blocks: [
      spec('Understand and use the derivative of f(x) as the gradient of the tangent; differentiation from first principles for small positive integer powers of x (Pure 7.1)', 'Understand and use the second derivative as the rate of change of gradient (Pure 7.1)', 'Differentiate xⁿ for rational n, and related constant multiples, sums and differences (Pure 7.2)', 'Apply differentiation to find gradients, tangents and normals, maxima and minima and stationary points; identify where functions are increasing or decreasing (Pure 7.3)', 'Use differentiation in modelling: optimisation problems'),
      prior(['Write 3/√x as a power of x.', '3x^(−½)'], ['Find the equation of the line through (2, −1) with gradient 3.', 'y = 3x − 7'], ['Expand (x + h)³.', 'x³ + 3x²h + 3xh² + h³']),
      h('Skill 1: first principles'),
      p('The gradient of a curve at a point is the gradient of its tangent. Take a nearby point at x + h: the chord gradient is [f(x + h) − f(x)]/h. As h → 0 the chord becomes the tangent:'),
      f("f′(x) = lim_{h→0} [f(x + h) − f(x)] / h", 'Differentiation from first principles'),
      ex('Example 1.1', 'Prove from first principles that the derivative of x³ is 3x².', ['f(x + h) − f(x) = (x³ + 3x²h + 3xh² + h³) − x³ = 3x²h + 3xh² + h³', 'Divide by h: 3x² + 3xh + h²', 'As h → 0, 3xh + h² → 0, so f′(x) = 3x²'], 'f′(x) = 3x²'),
      notation('Edexcel expects the words "as h → 0" (or the lim notation) and a clear conclusion. Missing the limit statement loses the final mark.'),
      h('Skill 2: the power rule'),
      p('If y = axⁿ then dy/dx = naxⁿ⁻¹, for any rational n. Rewrite roots and fractions as powers first, and split fractions over a single term.'),
      ex('Example 2.1', 'Differentiate y = 4√x + 8/x and find the gradient at x = 4.', ['y = 4x^½ + 8x⁻¹', 'dy/dx = 2x^(−½) − 8x⁻² = 2/√x − 8/x²', 'At x = 4: 2/2 − 8/16 = 1 − 0.5 = 0.5'], '0.5'),
      mistake('Differentiating a product or quotient term by term. (x² + 3)/x must be split into x + 3x⁻¹ before using the power rule.'),
      h('Skill 3: tangents and normals'),
      p('At x = a, the tangent has gradient m = f′(a) and the normal (perpendicular) has gradient −1/m. Use y − y₁ = m(x − x₁).'),
      ex('Example 3.1', 'Find the equations of the tangent and normal to y = 2x² − 5x + 1 at x = 2.', ['y(2) = 8 − 10 + 1 = −1', 'dy/dx = 4x − 5 = 3 at x = 2', 'Tangent: y + 1 = 3(x − 2), y = 3x − 7', 'Normal gradient −1/3: y + 1 = −⅓(x − 2), i.e. x + 3y + 1 = 0'], 'y = 3x − 7; x + 3y + 1 = 0'),
      h('Skill 4: increasing and decreasing'),
      p('f is **increasing** where f′(x) > 0 and **decreasing** where f′(x) < 0. Edexcel often asks you to "show that f is increasing for all x": show f′(x) is always positive, usually by completing the square.'),
      ex('Example 4.1', 'Find the set of values of x for which f(x) = x³ − 3x² − 9x + 5 is decreasing.', ['f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1)', 'f′(x) < 0 between the roots', '−1 < x < 3'], '{x : −1 < x < 3}'),
      h('Skill 5: stationary points and the second derivative'),
      p('At a **stationary point** f′(x) = 0. The second derivative f″(x) tells you the type: f″ < 0 maximum, f″ > 0 minimum, f″ = 0 inconclusive (check the gradient either side).'),
      diagram(cubic, 'y = x³ − 6x² + 9x + 2 has a maximum at (1, 6) and a minimum at (3, 2). The tangent at x = 2 has gradient −3.'),
      ex('Example 5.1', 'Find and classify the stationary points of y = x³ − 6x² + 9x + 2.', ['dy/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0, so x = 1 or 3', 'y(1) = 6, y(3) = 2', 'd²y/dx² = 6x − 12: at x = 1 it is −6 < 0 (max); at x = 3 it is 6 > 0 (min)'], 'Max (1, 6); min (3, 2)'),
      h('Skill 6: sketching the gradient function'),
      p('Stationary points of f become **x-intercepts** of f′. Where f is increasing, f′ is above the axis; where decreasing, below. A point of inflection on f is a turning point on f′.'),
      h('Skill 7: optimisation'),
      p('Write the quantity to maximise or minimise in terms of **one** variable (use the constraint to eliminate the other), differentiate, set to zero, and justify max/min with the second derivative.'),
      ex('Example 7.1', 'Squares of side x cm are cut from the corners of a 12 cm × 12 cm sheet, which is folded into an open box. Find the maximum volume.', ['V = x(12 − 2x)² = 144x − 48x² + 4x³', 'dV/dx = 144 − 96x + 12x² = 12(x − 2)(x − 6) = 0', 'x = 6 gives zero volume, so x = 2', 'd²V/dx² = −96 + 24x = −48 < 0 at x = 2, so a maximum', 'V = 2 × 8² = 128 cm³'], '128 cm³'),
      problem('A closed cylindrical can holds 500 cm³. Show that its surface area is A = 2πr² + 1000/r and find the radius that minimises A. (Answer: r = ∛(250/π) ≈ 4.30 cm, A ≈ 349 cm².)'),
      exercise('Exercise A · First principles and the power rule', [
        q('Prove from first principles that the derivative of 5x² is 10x.', '[5(x + h)² − 5x²]/h = 10x + 5h → 10x as h → 0'),
        q('Differentiate.', ['20x³ − 3', '−6x⁻³ + ½x^(−½)', '1 + 3x⁻²'], ['5x⁴ − 3x', '3/x² + √x', '(x² − 3)/x']),
        q('Find the gradient of y = 4√x at x = 9.', '2/3')
      ]),
      exercise('Exercise B · Tangents, normals, increasing and stationary points', [
        q('Find the equation of the normal to y = x² − 4x at x = 3, in the form ax + by + c = 0.', 'x + 2y + 3 = 0'),
        q('Show that f(x) = x³ + 3x² + 6x is increasing for all x.', 'f′(x) = 3x² + 6x + 6 = 3(x + 1)² + 3 > 0'),
        q('Find and classify the stationary points of y = 2x³ − 3x² − 12x + 4.', 'Max (−1, 11); min (2, −16)'),
        q('A curve has f′(x) = (x − 2)²(x + 1). Find the x-coordinates of the stationary points and describe each.', 'x = −1 is a minimum (f′ changes − to +); x = 2 is a stationary point of inflection (f′ positive both sides)', undefined, 'P')
      ]),
      exercise('Exercise C · Optimisation', [
        q('A rectangle has perimeter 40 cm. Find the maximum possible area.', '100 cm² (a 10 cm square)'),
        q('Find the minimum surface area of a closed cylinder of volume 500 cm³.', '349 cm² (r = 4.30 cm)', undefined, 'P'),
        q('An open box with a square base has volume 32 m³. Find the dimensions that minimise the surface area.', 'Base 4 m × 4 m, height 2 m (area 48 m²)', undefined, 'E')
      ]),
      exam('The curve C has equation y = x³ − 6x² + 9x + 2.\n(a) Find dy/dx.\n(b) Find the coordinates of the stationary points of C and determine their nature.\n(c) State the set of values of x for which y is decreasing.', 7, ['(a) dy/dx = 3x² − 12x + 9 (B1)', '(b) 3x² − 12x + 9 = 0 → x = 1, x = 3 (M1 A1)', '(b) (1, 6) and (3, 2) (A1)', '(b) d²y/dx² = 6x − 12; −6 < 0 so max at (1, 6), 6 > 0 so min at (3, 2) (M1 A1)', '(c) 1 < x < 3 (B1)'], 'Always state the conclusion: "so (1, 6) is a maximum". The A mark is for the statement, not just the sign.'),
      keyterms([['Derivative', 'The gradient function f′(x); the gradient of the tangent at each point.'], ['Stationary point', 'A point where f′(x) = 0.'], ['Second derivative', 'f″(x), the rate of change of the gradient.']]),
      link('Year 2 differentiation (chain, product, quotient rules, trig, exponentials, implicit and parametric) builds on these skills.')
    ],
    summary: ['First principles: lim (f(x + h) − f(x))/h as h → 0', 'axⁿ → naxⁿ⁻¹ (rewrite roots and fractions first)', 'Tangent gradient f′(a); normal −1/f′(a)', 'Stationary: f′ = 0; f″ < 0 max, f″ > 0 min', 'Optimise: one variable, differentiate, = 0, justify'],
    checks: [
      mcq('lc-md-1', 'maths-pure1-12', 1, 'Differentiate y = 5x⁴ − 3x.', ['20x³ − 3', '5x³ − 3', '20x³', '20x⁵ − 3x'], 'Power rule on each term: 5·4x³ = 20x³ and the derivative of −3x is −3.'),
      num('lc-md-2', 'maths-pure1-12', 2, 'Find the gradient of y = 4√x at x = 9.', 0.6667, 0.005, 'y = 4x^½ so dy/dx = 2x^−½ = 2/√x. At x = 9: 2/3 ≈ 0.667.'),
      mcq('lc-md-3', 'maths-pure1-12', 2, 'At a stationary point d²y/dx² = −6. What type of point is it?', ['Local maximum', 'Local minimum', 'Point of inflection', 'Cannot tell'], 'A negative second derivative means the gradient is decreasing through zero: a maximum.')
    ],
    quiz: [
      num('lq-md-1', 'maths-pure1-12', 2, 'Find the gradient of y = 4√x + 8/x at x = 4.', 0.5, 0.001, '2/√x − 8/x² = 1 − 0.5.'),
      mcq('lq-md-2', 'maths-pure1-12', 2, 'The normal to y = 2x² − 5x + 1 at x = 2 has gradient…', ['−1/3', '3', '−3', '1/3'], 'Tangent gradient 3, so normal −1/3.'),
      num('lq-md-3', 'maths-pure1-12', 2, 'Maximum volume (cm³) of the open box made from a 12 cm square sheet?', 128, 0.5, 'x = 2: 2 × 8² = 128.', 'cm³'),
      mcq('lq-md-4', 'maths-pure1-12', 2, 'f(x) = x³ − 3x² − 9x + 5 is decreasing for…', ['−1 < x < 3', 'x < −1 or x > 3', 'x > 3', '−3 < x < 1'], 'f′ = 3(x − 3)(x + 1) < 0 between the roots.')
    ]
  },
  {
    id: 'l-maths-ibp', topicId: 'maths-pure2-11', subject: 'maths', title: 'Integration by parts', minutes: 60, mode: 'revise',
    intro: 'Integration by parts reverses the product rule. This lesson covers choosing u, the ln x trick, using it twice, the "loop" integrals with eˣ and trig, definite integrals and areas, all at exam standard.',
    blocks: [
      spec('Integrate using integration by parts (Pure 8.6)', 'Evaluate definite integrals; use a definite integral to find the area under a curve (Pure 8.3–8.4)', 'Integration by parts includes more than one application of the method, but excludes reduction formulae'),
      prior(['Differentiate x² eˣ.', '2x eˣ + x² eˣ (product rule)'], ['∫ cos 2x dx = ?', '½ sin 2x + c'], ['∫ e^(−x) dx = ?', '−e^(−x) + c']),
      h('The formula'),
      p('Integrating the product rule d(uv)/dx = u dv/dx + v du/dx and rearranging gives:'),
      f('∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx', 'Integration by parts (in the formula booklet)'),
      p('The aim is that ∫ v (du/dx) dx is **easier** than the original. So choose **u** to be the part that gets simpler when differentiated, and dv/dx to be something you can integrate. A useful order for u: **L**ogs, **A**lgebraic (powers of x), **T**rig, **E**xponentials ("LATE").'),
      ex('Example 1', 'Find ∫ x cos x dx.', ['u = x, dv/dx = cos x → du/dx = 1, v = sin x', '= x sin x − ∫ sin x dx', '= x sin x + cos x + c'], 'x sin x + cos x + c'),
      h('The ln x trick'),
      p('ln x has no simple integral to use as v, so ln x is always u, even on its own: write ∫ ln x dx = ∫ 1 × ln x dx with dv/dx = 1.'),
      ex('Example 2', 'Find ∫ x² ln x dx and hence evaluate ∫₁² x² ln x dx.', ['u = ln x, dv/dx = x² → du/dx = 1/x, v = x³/3', '= (x³/3) ln x − ∫ (x³/3)(1/x) dx = (x³/3) ln x − x³/9 + c', 'Limits: [(8/3) ln 2 − 8/9] − [0 − 1/9] = (8/3) ln 2 − 7/9'], '(8/3) ln 2 − 7/9 ≈ 1.071'),
      h('Using it twice'),
      p('With x² (or x³) times eˣ or a trig function, each application lowers the power by one, so apply parts repeatedly.'),
      ex('Example 3', 'Evaluate ∫₀¹ x² eˣ dx.', ['u = x², v = eˣ: x² eˣ − ∫ 2x eˣ dx', 'Again, u = 2x, v = eˣ: ∫ 2x eˣ dx = 2x eˣ − 2eˣ', 'So ∫ x² eˣ dx = eˣ(x² − 2x + 2) + c', '[eˣ(x² − 2x + 2)]₀¹ = e(1) − 1(2) = e − 2'], 'e − 2 ≈ 0.718'),
      h('Loop integrals'),
      p('For eˣ sin x or eˣ cos x, applying parts twice brings back the original integral. Call it I and solve for I.'),
      ex('Example 4', 'Show that ∫₀^π eˣ sin x dx = ½(e^π + 1).', ['I = ∫ eˣ sin x dx. u = sin x, v = eˣ: I = eˣ sin x − ∫ eˣ cos x dx', 'Again with u = cos x: ∫ eˣ cos x dx = eˣ cos x + ∫ eˣ sin x dx = eˣ cos x + I', 'So I = eˣ sin x − eˣ cos x − I, giving I = ½eˣ(sin x − cos x) + c', '[½eˣ(sin x − cos x)]₀^π = ½e^π(0 + 1) − ½(0 − 1) = ½(e^π + 1)'], '½(e^π + 1) ≈ 12.07'),
      watch('Keep the same choice (exponential as v) on both applications of a loop integral, or you will undo your first step.'),
      h('Areas'),
      diagram(ibpArea, 'The area under y = xe⁻ˣ from 0 to 2 needs integration by parts.'),
      ex('Example 5', 'Find the area between y = xe⁻ˣ, the x-axis and x = 2.', ['u = x, v = −e⁻ˣ: ∫ xe⁻ˣ dx = −xe⁻ˣ + ∫ e⁻ˣ dx = −xe⁻ˣ − e⁻ˣ', '[−e⁻ˣ(x + 1)]₀² = −3e⁻² + 1'], '1 − 3e⁻² ≈ 0.594'),
      mistake('Sign errors when v is negative (e.g. v = −cos x or −e⁻ˣ). Put brackets round v every time you substitute it.'),
      exercise('Exercise A · Single application', [
        q('Find each integral.', ['−x cos x + sin x + c', 'xeˣ − eˣ + c', '½x sin 2x + ¼cos 2x + c', 'x ln x − x + c'], ['∫ x sin x dx', '∫ x eˣ dx', '∫ x cos 2x dx', '∫ ln x dx']),
        q('Evaluate exactly.', ['1', '1', 'π/8 − ¼', '(e² + 1)/4'], ['∫₀¹ x eˣ dx', '∫₀^(π/2) x sin x dx', '∫₀^(π/4) x cos 2x dx', '∫₁^e x ln x dx']),
        q('Evaluate ∫₀¹ (2x + 1)eˣ dx exactly.', 'e + 1')
      ]),
      exercise('Exercise B · Twice, loops and areas', [
        q('Find ∫ x² eˣ dx.', 'eˣ(x² − 2x + 2) + c'),
        q('Find ∫ eˣ cos x dx.', '½eˣ(sin x + cos x) + c', undefined, 'P'),
        q('Find the exact area under y = x²ln x between x = 1 and x = 2.', '(8/3) ln 2 − 7/9'),
        q('Use integration by parts to find ∫ x(x + 3)⁵ dx, then check by substituting u = x + 3.', 'x(x + 3)⁶/6 − (x + 3)⁷/42 + c', undefined, 'E')
      ]),
      exam('(a) Find ∫ x e^(2x) dx.\n(b) Hence find the exact value of ∫₀¹ x e^(2x) dx.', 5, ['(a) u = x, v = ½e^(2x) (M1)', '(a) ½x e^(2x) − ∫ ½e^(2x) dx (A1)', '(a) ½x e^(2x) − ¼e^(2x) + c (A1)', '(b) [½x e^(2x) − ¼e^(2x)]₀¹ = (½e² − ¼e²) − (0 − ¼) (M1)', '(b) = ¼e² + ¼ (A1)'], '"Exact" means leave e in the answer: ¼(e² + 1).'),
      keyterms([['Integration by parts', '∫ u v′ dx = uv − ∫ v u′ dx, the reverse of the product rule.'], ['LATE', 'A guide to choosing u: logs, algebraic, trig, exponential.']])
    ],
    summary: ['∫ u v′ dx = uv − ∫ v u′ dx', 'u = the part that simplifies (logs first, then powers of x)', 'ln x: use dv/dx = 1', 'Apply twice for x² × eˣ or trig', 'eˣ × trig: loop back and solve for I'],
    checks: [
      mcq('lc-ibp-1', 'maths-pure2-11', 1, 'For ∫ x cos x dx, which is the best choice of u?', ['u = x', 'u = cos x', 'u = x cos x', 'u = sin x'], 'x differentiates to 1, which makes the second integral simple.'),
      mcq('lc-ibp-2', 'maths-pure2-11', 2, '∫ x cos x dx = ?', ['x sin x + cos x + c', 'x sin x − cos x + c', '−x sin x + cos x + c', 'x² sin x / 2 + c'], 'u = x, v = sin x: x sin x − ∫ sin x dx = x sin x + cos x + c.'),
      num('lc-ibp-3', 'maths-pure2-11', 3, 'Evaluate ∫₀¹ x eˣ dx exactly (give a decimal).', 1, 0.001, '[eˣ(x − 1)]₀¹ = e⁰·0 − e⁰(−1) = 0 − (−1) = 1.')
    ],
    quiz: [
      num('lq-ibp-1', 'maths-pure2-11', 2, 'Evaluate ∫₀¹ x² eˣ dx (3 d.p.).', 0.718, 0.001, 'e − 2.'),
      mcq('lq-ibp-2', 'maths-pure2-11', 1, 'For ∫ x³ ln x dx, choose…', ['u = ln x', 'u = x³', 'u = x³ ln x', 'u = 1'], 'Logs always go as u.'),
      num('lq-ibp-3', 'maths-pure2-11', 2, 'Area under y = xe⁻ˣ from 0 to 2 (3 d.p.).', 0.594, 0.001, '1 − 3e⁻².'),
      mcq('lq-ibp-4', 'maths-pure2-11', 3, '∫ eˣ sin x dx = ?', ['½eˣ(sin x − cos x) + c', '½eˣ(sin x + cos x) + c', 'eˣ cos x + c', '−eˣ cos x + c'], 'Loop integral: 2I = eˣ sin x − eˣ cos x.')
    ]
  },
  {
    id: 'l-maths-normal', topicId: 'maths-stats-10', subject: 'maths', title: 'The normal distribution', minutes: 70, mode: 'revise',
    intro: 'Everything Edexcel asks about the normal distribution: its shape and properties, probabilities with a calculator, the inverse normal, finding an unknown μ or σ, choosing the model, and approximating a binomial.',
    blocks: [
      spec('Understand and use the normal distribution as a model; find probabilities using the normal distribution (Stats 4.2)', 'Link to histograms, mean, standard deviation, points of inflection and the binomial distribution', 'Use the standard normal Z ~ N(0, 1) to find unknown μ and/or σ', 'Select an appropriate probability distribution for a context, with reasons; use the normal as an approximation to the binomial with a continuity correction (Stats 4.3)'),
      prior(['What is the variance of X if X ~ N(30, 25)?', '25; the standard deviation is 5.'], ['For X ~ B(n, p), what are the mean and variance?', 'np and np(1 − p).'], ['Solve μ − 0.6745σ = 20 and μ + 1.2816σ = 32.', 'σ = 6.13, μ = 24.1']),
      h('Shape and properties'),
      p('X ~ N(μ, σ²) is a continuous, **symmetric bell-shaped** distribution with mean = median = mode = μ. It has **points of inflection at μ ± σ**. About **68%** of values lie within 1σ of the mean, **95%** within 2σ and **99.7%** within 3σ. The total area is 1, and P(X = a) = 0 for any single value.'),
      diagram(bell, 'The normal curve. The shaded area within one standard deviation of the mean is about 68%.'),
      notation('N(μ, σ²) gives the **variance**. N(50, 16) means σ = 4, not 16. Calculators ask for σ.'),
      h('Finding probabilities'),
      p('Use your calculator\'s normal cumulative distribution (Normal CD) with lower, upper, σ, μ. For "less than a" use a very negative lower bound (e.g. −9999).'),
      ex('Example 1', 'X ~ N(50, 4²). Find P(X < 56), P(45 < X < 58) and P(X > 47).', ['P(X < 56) = 0.9332', 'P(45 < X < 58) = 0.8716', 'P(X > 47) = 0.7734'], '0.9332, 0.8716, 0.7734'),
      h('Standardising and the inverse normal'),
      p('Z = (X − μ)/σ turns any normal into the standard normal Z ~ N(0, 1). The inverse normal gives the value with a given area to its **left**. You need Z whenever μ or σ is unknown.'),
      table(['p', '0.80', '0.90', '0.95', '0.975'], [['z with P(Z < z) = p', '0.8416', '1.2816', '1.6449', '1.9600']]),
      ex('Example 2', 'X ~ N(50, 4²). Find a such that P(X < a) = 0.9.', ['Inverse normal with area 0.9: a = 50 + 1.2816 × 4'], 'a = 55.1'),
      ex('Example 3 (unknown σ)', 'X ~ N(30, σ²) and P(X > 36) = 0.1. Find σ.', ['P(X < 36) = 0.9, so (36 − 30)/σ = 1.2816', 'σ = 6/1.2816'], 'σ = 4.68'),
      ex('Example 4 (unknown μ and σ)', 'X ~ N(μ, σ²), P(X < 20) = 0.25 and P(X > 32) = 0.1. Find μ and σ.', ['(20 − μ)/σ = −0.6745 and (32 − μ)/σ = 1.2816', 'μ − 0.6745σ = 20 and μ + 1.2816σ = 32', 'Subtract: 1.9561σ = 12, σ = 6.13; μ = 20 + 0.6745 × 6.13'], 'μ = 24.1, σ = 6.13'),
      watch('Draw a sketch every time: it tells you whether z should be positive or negative and catches "greater than" vs "less than" slips.'),
      h('Choosing the model'),
      p('A normal model suits continuous data that is roughly symmetric with most values near the mean (heights, masses, measurement errors). A **binomial** suits a fixed number of independent trials with constant probability of success, counting successes. Check a normal model against data: about 68% within 1σ, symmetry, mean ≈ median.'),
      h('Normal approximation to the binomial'),
      p('If X ~ B(n, p) with **n large** and **p close to 0.5**, X ≈ Y ~ N(np, np(1 − p)). Because X is discrete and Y is continuous, apply a **continuity correction**: each integer k covers k − 0.5 to k + 0.5.'),
      table(['Binomial', 'Normal with correction'], [['P(X ≤ 35)', 'P(Y < 35.5)'], ['P(X < 35)', 'P(Y < 34.5)'], ['P(X ≥ 55)', 'P(Y > 54.5)'], ['P(X = 40)', 'P(39.5 < Y < 40.5)']]),
      ex('Example 5', 'X ~ B(100, 0.4). Use a normal approximation to estimate P(X ≤ 35).', ['np = 40, np(1 − p) = 24, so Y ~ N(40, 24)', 'P(X ≤ 35) ≈ P(Y < 35.5) = 0.1792', '(The exact binomial value is 0.1795, so the approximation is good.)'], '0.179'),
      mistake('Using σ = 24 instead of √24 in the calculator for N(40, 24).'),
      exercise('Exercise A · Probabilities and inverse normal', [
        q('X ~ N(20, 9). Find P(X < 23).', '0.8413'),
        q('Heights H ~ N(165, 6.5²) cm. Find P(160 < H < 175).', '0.717'),
        q('X ~ N(50, 16). Find the upper quartile.', '52.7'),
        q('X ~ N(30, σ²) and P(X > 36) = 0.1. Find σ.', '4.68')
      ]),
      exercise('Exercise B · Unknown parameters, modelling and approximation', [
        q('X ~ N(μ, σ²) with P(X < 20) = 0.25 and P(X > 32) = 0.1. Find μ and σ.', ['μ = 24.1', 'σ = 6.13']),
        q('X ~ B(100, 0.4). Estimate P(X ≤ 35) with a normal approximation.', '0.179'),
        q('X ~ B(100, 0.5). Write P(X ≥ 55) and P(45 < X ≤ 52) as normal probabilities with continuity corrections.', ['P(Y > 54.5)', 'P(45.5 < Y < 52.5)']),
        q('Give two reasons why a normal distribution may not be a good model for the number of goals scored in a football match.', 'The data is discrete; it is positively skewed / cannot be negative and the mean is small.', undefined, 'P')
      ]),
      exam('The masses of apples are normally distributed with mean 150 g and standard deviation σ g. 10% of apples weigh more than 170 g.\n(a) Find σ.\n(b) Find the proportion of apples weighing less than 140 g.', 5, ['(a) (170 − 150)/σ = 1.2816 (M1 B1 for 1.2816)', '(a) σ = 15.6 (A1)', '(b) P(M < 140) with σ = 15.6 (M1)', '(b) = 0.261 (A1)'], 'Write the z-value to 4 d.p. from your calculator: the B mark is for 1.2816 (or better).'),
      keyterms([['Normal distribution', 'Continuous symmetric bell-shaped distribution N(μ, σ²).'], ['Standard normal', 'Z ~ N(0, 1); Z = (X − μ)/σ.'], ['Continuity correction', 'Adjusting by 0.5 when approximating a discrete distribution by a continuous one.']]),
      link('Hypothesis testing for the mean of a normal distribution uses X̄ ~ N(μ, σ²/n).')
    ],
    summary: ['N(μ, σ²): σ² is the variance', 'Symmetric; inflection at μ ± σ; 68/95/99.7', 'Z = (X − μ)/σ for unknown μ or σ', 'B(n, p) ≈ N(np, np(1 − p)) for large n, p near 0.5', 'Continuity correction ±0.5'],
    checks: [
      num('lc-nd-1', 'maths-stats-10', 1, 'X ~ N(20, 9). Find P(X < 23) to 4 d.p.', 0.8413, 0.0005, 'σ = 3, so z = (23 − 20)/3 = 1. P(Z < 1) = 0.8413.'),
      mcq('lc-nd-2', 'maths-stats-10', 2, 'X ~ B(100, 0.5) is approximated by Y ~ N(50, 25). Which is the correct continuity correction for P(X ≥ 55)?', ['P(Y > 54.5)', 'P(Y > 55.5)', 'P(Y > 55)', 'P(Y < 54.5)'], 'X ≥ 55 includes 55, so start from 54.5.'),
      mcq('lc-nd-3', 'maths-stats-10', 2, 'X ~ N(μ, 4²) and a sample of 16 is taken. What is the distribution of X̄?', ['N(μ, 1)', 'N(μ, 4)', 'N(μ, 0.25)', 'N(μ, 16)'], 'Var(X̄) = σ²/n = 16/16 = 1.')
    ],
    quiz: [
      num('lq-nd-1', 'maths-stats-10', 2, 'X ~ N(50, 4²). P(45 < X < 58) to 4 d.p.?', 0.8716, 0.0005, 'Normal CD from 45 to 58.'),
      num('lq-nd-2', 'maths-stats-10', 2, 'X ~ N(30, σ²), P(X > 36) = 0.1. Find σ (2 d.p.).', 4.68, 0.01, '6/1.2816.'),
      mcq('lq-nd-3', 'maths-stats-10', 1, 'The points of inflection of a normal curve are at…', ['μ ± σ', 'μ ± 2σ', 'μ', 'μ ± σ²'], 'A standard property worth a mark.'),
      mcq('lq-nd-4', 'maths-stats-10', 2, 'For X ~ B(100, 0.4) approximated by Y, P(X < 35) becomes…', ['P(Y < 34.5)', 'P(Y < 35.5)', 'P(Y < 35)', 'P(Y > 34.5)'], 'X < 35 means X ≤ 34, so up to 34.5.')
    ]
  },
  {
    id: 'l-maths-radians', topicId: 'maths-pure2-5', subject: 'maths', title: 'Radians, arcs, sectors and small angles', minutes: 55, mode: 'revise',
    intro: 'Radians make circle formulae simple and are required for all calculus with trig. This lesson covers converting, exact values, arc length, sector and segment area, and small-angle approximations.',
    blocks: [
      spec('Work with radian measure, including use for arc length and area of sector (Pure 5.2)', 'Understand and use the standard small angle approximations of sine, cosine and tangent: sin θ ≈ θ, cos θ ≈ 1 − θ²/2, tan θ ≈ θ, where θ is in radians (Pure 5.4)', 'Know and use exact values of sin, cos and tan for 0, π/6, π/4, π/3, π/2, π and multiples (Pure 5.1)'),
      prior(['What is the circumference of a circle of radius r?', '2πr'], ['Exact value of sin 60°?', '√3/2'], ['Area of a triangle with sides a, b and included angle C?', '½ab sin C']),
      h('What a radian is'),
      p('One **radian** is the angle at the centre of a circle subtended by an arc equal in length to the radius. A full turn is 2π radians, so **π rad = 180°**. To convert degrees to radians multiply by π/180; radians to degrees multiply by 180/π.'),
      table(['Degrees', '30°', '45°', '60°', '90°', '120°', '135°', '150°', '180°', '270°', '360°'], [['Radians', 'π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', 'π', '3π/2', '2π']]),
      notation('Answers to "find θ" questions in a radians context should be in radians, usually as a multiple of π or to 3 s.f. Check your calculator mode before every trig calculation.'),
      h('Arcs, sectors and segments'),
      diagram(sector, 'A sector of angle θ. The segment is the sector minus the triangle.'),
      f('s = rθ     A = ½r²θ     Segment = ½r²(θ − sin θ)', 'θ in radians'),
      ex('Example 1', 'A sector has radius 8 cm and angle 1.2 rad. Find its arc length, perimeter and area.', ['s = 8 × 1.2 = 9.6 cm', 'Perimeter = 8 + 8 + 9.6 = 25.6 cm', 'Area = ½ × 64 × 1.2 = 38.4 cm²'], '9.6 cm, 25.6 cm, 38.4 cm²'),
      ex('Example 2', 'Find the area of the segment cut off by a chord subtending π/3 at the centre of a circle of radius 6 cm.', ['Segment = ½ × 36 × (π/3 − sin(π/3))', '= 18 × (1.0472 − 0.8660)'], '3.26 cm²'),
      ex('Example 3', 'A sector of radius 5 cm has area 20 cm². Find the angle and the arc length.', ['20 = ½ × 25 × θ, so θ = 1.6 rad', 's = 5 × 1.6 = 8 cm'], '1.6 rad; 8 cm'),
      mistake('Using degrees in s = rθ or ½r²θ. These formulae only work in radians.'),
      h('Small-angle approximations'),
      p('For small θ **in radians**: sin θ ≈ θ, tan θ ≈ θ and cos θ ≈ 1 − θ²/2. They come from the shapes of the graphs near 0 (and from the Maclaurin series, beyond A level). Use them to simplify expressions as θ → 0.'),
      ex('Example 4', 'Show that, for small x, (1 − cos 2x)/(x tan x) ≈ 2.', ['cos 2x ≈ 1 − (2x)²/2 = 1 − 2x²', 'So 1 − cos 2x ≈ 2x²', 'x tan x ≈ x × x = x²', 'Ratio ≈ 2x²/x² = 2'], '≈ 2'),
      watch('In cos 2x, replace θ by 2x inside the approximation: 1 − (2x)²/2, not 1 − 2x²/2.'),
      exercise('Exercise A · Converting and sectors', [
        q('Convert to radians (exact).', ['3π/4', '5π/6', '7π/4'], ['135°', '150°', '315°']),
        q('A sector has radius 5 cm and angle 0.8 rad. Find its perimeter.', '14 cm'),
        q('Find the area of a segment of a circle of radius 10 cut off by an angle of 1 rad.', '7.93'),
        q('A sector has angle 1.5 rad and its perimeter (in cm) equals its area (in cm²). Find the radius.', '14/3 cm', undefined, 'P')
      ]),
      exercise('Exercise B · Small angles and exact values', [
        q('Use small-angle approximations to estimate cos 0.1 and compare with your calculator.', '0.995 (calculator 0.99500)'),
        q('Find the approximate value of (1 − cos θ)/θ² for small θ.', '½'),
        q('Show that for small θ, (sin 3θ + tan θ)/θ ≈ 4.', '(3θ + θ)/θ = 4'),
        q('Solve 2 sin θ = √3 for 0 ≤ θ ≤ 2π.', 'θ = π/3, 2π/3'),
        q('Explain why the small-angle approximations would give wrong answers if θ were in degrees.', 'They depend on sin θ/θ → 1, which is only true in radians (the gradient of sin at 0 is 1 only in radians).', undefined, 'E')
      ]),
      exam('The diagram shows a sector OAB of a circle with centre O and radius 6 cm. Angle AOB = 0.9 rad.\n(a) Find the length of the arc AB.\n(b) Find the area of the segment between the arc AB and the chord AB.', 5, ['(a) s = 6 × 0.9 = 5.4 cm (M1 A1)', '(b) Sector = ½ × 36 × 0.9 = 16.2 (M1)', '(b) Triangle = ½ × 36 × sin 0.9 = 14.1 (M1)', '(b) Segment = 16.2 − 14.1 = 2.1 cm² (A1)'], 'Keep full calculator values until the last line: rounding the triangle to 14 gives 2.2 and loses the A mark.', ['Arc = 5.4 cm', 'Sector 16.2; triangle 18 sin 0.9 = 14.10', 'Segment = 2.10 cm²']),
      keyterms([['Radian', 'The angle subtended by an arc equal in length to the radius.'], ['Sector', 'Region bounded by two radii and an arc.'], ['Segment', 'Region bounded by a chord and an arc.']])
    ],
    summary: ['π rad = 180°', 's = rθ, A = ½r²θ (radians only)', 'Segment = ½r²(θ − sin θ)', 'Small θ: sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2', 'Exact values at π/6, π/4, π/3'],
    checks: [
      mcq('lc-rad-1', 'maths-pure2-5', 1, 'Convert 135° to radians.', ['3π/4', '2π/3', '5π/6', '3π/2'], '135 × π/180 = 3π/4.'),
      num('lc-rad-2', 'maths-pure2-5', 2, 'Find the area of a segment of a circle of radius 10 cut off by an angle of 1 rad (2 d.p.).', 7.93, 0.01, '½ × 100 × (1 − sin 1) = 50 × 0.15853 = 7.93.'),
      mcq('lc-rad-3', 'maths-pure2-5', 2, 'For small θ, (1 − cos θ)/θ² ≈ ?', ['1/2', '1', '0', '2'], '1 − cos θ ≈ θ²/2, so the ratio ≈ 1/2.')
    ],
    quiz: [
      num('lq-rad-1', 'maths-pure2-5', 1, 'Arc length (cm) for r = 8 cm, θ = 1.2 rad?', 9.6, 0.01, 's = rθ.', 'cm'),
      num('lq-rad-2', 'maths-pure2-5', 2, 'Segment area (cm², 2 d.p.) for r = 6, θ = π/3.', 3.26, 0.01, '18(π/3 − √3/2).', 'cm²'),
      mcq('lq-rad-3', 'maths-pure2-5', 2, 'For small x, (1 − cos 2x)/(x tan x) ≈', ['2', '1', '4', '½'], '2x²/x².'),
      num('lq-rad-4', 'maths-pure2-5', 2, 'A sector of radius 5 cm has area 20 cm². Find θ (rad).', 1.6, 0.001, '20 = ½ × 25 × θ.', 'rad')
    ]
  },
  {
    id: 'l-maths-suvat', topicId: 'maths-mech-2', subject: 'maths', title: 'Constant acceleration (suvat)', minutes: 60, mode: 'revise',
    intro: 'The suvat equations model motion in a straight line with constant acceleration. This lesson derives them from a velocity–time graph and works through vertical motion, multi-stage journeys and two objects meeting.',
    blocks: [
      spec('Understand, use and derive the formulae for constant acceleration for motion in a straight line (Mechanics 7.3)', 'Use the velocity–time graph: gradient is acceleration, area is displacement (Mechanics 7.2)', 'Model motion under gravity in a vertical plane using g = 9.8 m s⁻² (Mechanics 7.3)'),
      prior(['Area of a trapezium with parallel sides a, b and height h?', '½(a + b)h'], ['What is the gradient of a velocity–time graph?', 'The acceleration.'], ['Solve 4.9t² − 8t − 20 = 0.', 't = 3.00 or t = −1.36']),
      h('Deriving the equations'),
      diagram(vtGraph, 'Velocity–time graph for constant acceleration from u to v in time t.'),
      p('Gradient = a gives **v = u + at**. Area (a trapezium) gives **s = ½(u + v)t**. Substituting one into the other eliminates v or u or t, giving the rest:'),
      f('v = u + at     s = ½(u + v)t     s = ut + ½at²     s = vt − ½at²     v² = u² + 2as', 'The suvat equations'),
      p('Each equation leaves out one of s, u, v, a, t. List the three you know and the one you want, then pick the equation that leaves out the fifth.'),
      notation('Choose a positive direction and stick to it. For vertical motion with up positive, a = −9.8 m s⁻². Displacement s is measured from the start, so landing below the start gives a negative s.'),
      ex('Example 1', 'A car moving at 4 m s⁻¹ accelerates at 2.5 m s⁻² for 6 s. Find its final speed and the distance travelled.', ['v = 4 + 2.5 × 6 = 19 m s⁻¹', 's = 4 × 6 + ½ × 2.5 × 36 = 24 + 45 = 69 m'], '19 m s⁻¹; 69 m'),
      ex('Example 2', 'A car travelling at 30 m s⁻¹ brakes uniformly and stops in 75 m. Find the deceleration.', ['u = 30, v = 0, s = 75; use v² = u² + 2as', '0 = 900 + 150a, a = −6'], '6 m s⁻²'),
      h('Reading the question: values it gives you without numbers'),
      p('Most suvat questions hide one or two of the five values in words. Before choosing an equation, read the question for these phrases and write the value down next to s, u, v, a and t.'),
      table(['The question says…', 'So you write…', 'Why'], [
        ['"starts from rest", "released from rest", "dropped"', 'u = 0', 'Not moving at the start, so the initial velocity is zero.'],
        ['"comes to rest", "stops", "brought to rest"', 'v = 0', 'Not moving at the end of that stage.'],
        ['"greatest height", "highest point", "at the top"', 'v = 0', 'See the explanation below: velocity changes from up to down, so it passes through zero.'],
        ['"returns to the point of projection", "back to where it started"', 's = 0', 'Displacement is measured from the start, so being back there means zero displacement, even though it has travelled a distance.'],
        ['"hits the ground" from h metres above it (up positive)', 's = −h', 'The ground is below the start.'],
        ['"constant speed", "steady velocity"', 'a = 0', 'Velocity is not changing.'],
        ['"moves freely under gravity", "projected vertically"', 'a = −9.8 (up positive)', 'The only force is weight; air resistance is ignored.'],
        ['"decelerates at 3 m s⁻²", "retardation 3 m s⁻²"', 'a = −3', 'Acceleration against the direction of motion.'],
        ['"released from a balloon rising at 4 m s⁻¹"', 'u = +4, not 0', 'The object shares the velocity of whatever was carrying it.']
      ]),
      h('Why v = 0 at the top'),
      diagram(upDown, 'A ball thrown up at 14.7 m s⁻¹. Velocity falls by 9.8 m s⁻¹ every second: positive on the way up, zero at the top, then negative on the way down.'),
      p('Take up as positive. On the way up the ball is moving upwards, so **v > 0**. On the way down it is moving downwards, so **v < 0**. Gravity changes the velocity smoothly by −9.8 m s⁻¹ every second, with no jumps. A quantity that goes smoothly from positive to negative has to pass through **zero**, and the instant it does is the instant the ball stops going up and starts coming down: the highest point.'),
      p('Another way to see it: if v were still positive, the ball would still be rising, so it would not yet be at the top. If v were negative, it would already be falling, so it has passed the top. The only possibility at the top itself is v = 0.'),
      mistake('**v = 0 does not mean a = 0.** At the top the ball is stationary for an instant, but gravity is still acting, so a = −9.8 m s⁻². If a were 0 there, the velocity would stay at 0 and the ball would hover forever. On the v–t graph, v = 0 is where the line crosses the t-axis; the gradient (a) is still −9.8.'),
      p('Two more facts follow from the graph being a straight line through zero:'),
      table(['Fact', 'Example (u = 14.7 m s⁻¹)'], [
        ['Time up = time down (back to the start)', '1.5 s up, 1.5 s down: back after 3.0 s, from s = 0 → 0 = 14.7t − 4.9t²'],
        ['Passes any height with the same speed going up and coming down', 'Returns to the start at 14.7 m s⁻¹ downwards (v = −14.7)'],
        ['Two values of t for the same s (a quadratic)', 's = 9.8 at t = 1.0 (going up) and t = 2.0 (coming down)']
      ]),
      tip('Use these as checks, not as shortcuts you have to justify. If you are asked for the time to return, still write 0 = ut + ½at² and solve; it takes one line.'),
      ex('Example 3a: spotting the hidden values', 'A ball is thrown vertically upwards from ground level and returns to the ground 4 s later. Find the speed of projection and the greatest height.',
        ['"Returns to the ground" (its starting level): s = 0, t = 4, a = −9.8. Want u.', 's = ut + ½at²: 0 = 4u − 4.9 × 16, so u = 19.6 m s⁻¹', 'Greatest height: v = 0 at the top. v² = u² + 2as: 0 = 19.6² − 19.6s, s = 19.6 m', 'Check: time to top = 19.6/9.8 = 2 s, which is half of 4 s, as it should be.'],
        '19.6 m s⁻¹; 19.6 m'),
      h('Vertical motion under gravity'),
      ex('Example 3', 'A ball is thrown vertically upwards at 14.7 m s⁻¹. Find the time to the top and the greatest height.', ['Up positive: u = 14.7, a = −9.8. "Greatest height" means v = 0 (it has stopped rising).', 'v = u + at: 0 = 14.7 − 9.8t, t = 1.5 s', 'v² = u² + 2as: 0 = 14.7² − 19.6s, s = 11.0 m'], '1.5 s; 11.0 m'),
      ex('Example 4', 'A stone is thrown upwards at 8 m s⁻¹ from the top of a 20 m cliff. Find when it hits the sea and its speed then.', ['Up positive: s = −20, u = 8, a = −9.8', '−20 = 8t − 4.9t², so 4.9t² − 8t − 20 = 0', 't = 3.00 s (reject the negative root)', 'v = 8 − 9.8 × 3.00 = −21.4, so speed 21.4 m s⁻¹'], '3.00 s; 21.4 m s⁻¹'),
      watch('"Assume the stone is a particle" and "ignore air resistance" are the modelling assumptions. Edexcel often asks for one, or how a refinement would change the answer.'),
      h('Multi-stage journeys and meetings'),
      p('Split a journey into stages with different accelerations. The final velocity of one stage is the initial velocity of the next. A velocity–time sketch makes these questions much easier: total distance is total area.'),
      ex('Example 5', 'A train accelerates from rest to 20 m s⁻¹ in 8 s, travels at 20 m s⁻¹ for 20 s, then decelerates uniformly to rest in 5 s. Find the total distance.', ['Area = ½ × 8 × 20 + 20 × 20 + ½ × 5 × 20', '= 80 + 400 + 50'], '530 m'),
      ex('Example 6', 'Car A starts from rest at a junction with acceleration 2 m s⁻² just as car B passes it at a constant 12 m s⁻¹. When and where does A catch B?', ['A: s = t². B: s = 12t', 't² = 12t, so t = 12 s (t = 0 is the start)', 's = 144 m; A is then moving at 24 m s⁻¹'], 't = 12 s, 144 m'),
      mistake('Using suvat when the acceleration is not constant (e.g. a = 3t). That needs calculus (variable acceleration).'),
      exercise('Exercise A · Choosing the equation', [
        q('A car accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 s. Find the distance travelled.', '45 m'),
        q('A particle moves 15 m while its speed increases from 2 m s⁻¹ to 8 m s⁻¹. Find a and t.', ['a = 2 m s⁻²', 't = 3 s']),
        q('A stone is dropped from rest from a 45 m tower. Find the time to reach the ground and its speed on impact.', ['3.03 s', '29.7 m s⁻¹'])
      ]),
      exercise('Exercise A2 · Hidden values', [
        q('For each, write down the value given in words: (a) a lift starts from rest; (b) a stone reaches its highest point; (c) a ball thrown up is caught at the height it was thrown from; (d) a train travels at a steady 25 m s⁻¹.', ['(a) u = 0', '(b) v = 0', '(c) s = 0', '(d) a = 0']),
        q('A ball thrown vertically upwards reaches a greatest height of 10 m above the point of projection. Find its speed of projection.', '14 m s⁻¹ (0 = u² − 19.6 × 10)'),
        q('A sandbag is released from a balloon rising at 4 m s⁻¹, 30 m above the ground. Find the time for it to reach the ground.', '2.92 s (u = +4, s = −30: 4.9t² − 4t − 30 = 0)', undefined, 'P'),
        q('Explain why a particle thrown vertically upwards has zero velocity but non-zero acceleration at its highest point.', 'Velocity changes from positive (up) to negative (down), so it passes through zero at the top; gravity still acts there, so a = −9.8 m s⁻² (otherwise it would stay at rest).', undefined, 'E')
      ]),
      exercise('Exercise B · Gravity, stages and meetings', [
        q('A stone is thrown upwards at 8 m s⁻¹ from a 20 m cliff. Find the time to reach the sea.', '3.00 s'),
        q('Find the total distance for the train in Example 5 if the constant-speed stage lasts 30 s instead.', '730 m'),
        q('In Example 6, find the greatest distance between the cars before A catches B.', '36 m (at t = 6 s, when their speeds are equal)', undefined, 'P'),
        q('A ball is thrown up at 14.7 m s⁻¹. For how long is it at least 9.8 m above the point of projection?', '1.0 s (from t = 1.0 to t = 2.0)', undefined, 'E')
      ]),
      exam('A particle P is projected vertically upwards with speed 21 m s⁻¹ from a point A, 2.8 m above the ground. P moves freely under gravity until it hits the ground.\n(a) Find the greatest height of P above the ground.\n(b) Find the time from projection to hitting the ground.', 6, ['(a) 0 = 21² − 2 × 9.8 × s (M1)', '(a) s = 22.5, so height above ground 25.3 m (A1 A1)', '(b) −2.8 = 21t − 4.9t² (M1)', '(b) 4.9t² − 21t − 2.8 = 0 → t = 4.42 s (M1 A1)'], 'Give answers to 2 or 3 s.f. when g = 9.8 is used: Edexcel penalises over-precise answers.', ['(a) s = 441/19.6 = 22.5 m; 22.5 + 2.8 = 25.3 m', '(b) t = [21 + √(441 + 54.88)]/9.8 = (21 + 22.27)/9.8 = 4.42 s']),
      keyterms([['Particle', 'Model in which an object\'s size is ignored, so it moves as a point.'], ['Displacement', 'Distance in a given direction from a fixed point.'], ['Deceleration', 'Negative acceleration (slowing down).']])
    ],
    summary: ['v = u + at; s = ½(u + v)t; s = ut + ½at²; s = vt − ½at²; v² = u² + 2as', 'Pick the equation missing the unknown you do not need', 'Read for hidden values: from rest u = 0; stops or top v = 0; back to start s = 0; steady speed a = 0', 'At the top v = 0 but a = −9.8 still', 'Fix a positive direction; g = −9.8 when up is positive', 'v–t graph: gradient a, area s', 'Constant acceleration only'],
    checks: [
      num('lc-suvat-1', 'maths-mech-2', 1, 'A car accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 s. Find the distance travelled (m).', 45, 0.01, 's = ut + ½at² = 20 + 25 = 45 m.'),
      num('lc-suvat-2', 'maths-mech-2', 2, 'A stone is dropped from rest from a 20 m cliff. How long does it take to hit the sea? (g = 9.8, 2 d.p.)', 2.02, 0.01, '20 = ½ × 9.8 × t², t² = 4.082, t = 2.02 s.', 's'),
      mcq('lc-suvat-3', 'maths-mech-2', 1, 'Which equation does not involve t?', ['v² = u² + 2as', 'v = u + at', 's = ut + ½at²', 's = ½(u + v)t'], 'v² = u² + 2as is the only one without time.')
    ],
    quiz: [
      num('lq-suvat-1', 'maths-mech-2', 2, 'A car at 30 m s⁻¹ stops in 75 m. Deceleration (m s⁻²)?', 6, 0.01, '0 = 900 + 150a.', 'm s⁻²'),
      num('lq-suvat-2', 'maths-mech-2', 2, 'Greatest height (m, 1 d.p.) of a ball thrown up at 14.7 m s⁻¹.', 11.0, 0.05, '14.7²/19.6 = 11.0.', 'm'),
      num('lq-suvat-3', 'maths-mech-2', 2, 'Total distance (m) for: 0 → 20 m s⁻¹ in 8 s, 20 s at 20 m s⁻¹, then to rest in 5 s.', 530, 0.5, '80 + 400 + 50.', 'm'),
      mcq('lq-suvat-5', 'maths-mech-2', 1, 'Why is v = 0 at the greatest height of a ball thrown straight up?', ['Velocity changes from upwards to downwards, so it passes through zero at the top', 'Gravity stops acting at the top', 'The acceleration is zero there', 'Because s is greatest, v must be greatest'], 'v goes from positive to negative smoothly, so it is zero at the turning point. Gravity (a = −9.8) still acts.'),
      num('lq-suvat-6', 'maths-mech-2', 2, 'A ball thrown up from ground level lands 4 s later. Speed of projection (m s⁻¹)?', 19.6, 0.05, 's = 0, t = 4: 0 = 4u − 4.9 × 16, u = 19.6.', 'm s⁻¹'),
      mcq('lq-suvat-4', 'maths-mech-2', 1, 'With upwards positive, a particle thrown up has acceleration…', ['−9.8 m s⁻² throughout', '+9.8 m s⁻² on the way up', '0 at the top', '−9.8 only on the way down'], 'Gravity acts throughout, including at the top.')
    ]
  }
]
