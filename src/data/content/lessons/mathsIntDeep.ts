import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, plot, svg, text } from './svg'

// Deep-dive integration lessons (Edexcel 9MA0 Pure Year 2 chapter 11), one method per lesson, in the
// l-mrev-parametric format. The overview lesson is l-mrev-integration (mathsIntY2.ts); by parts is l-maths-ibp.

const T = 'maths-pure2-11'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(Math.max(xmin, 0)), Y(ymin), X(Math.max(xmin, 0)), Y(ymax) - 8, { width: 1.2, opacity: 0.6 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  const region = (top: (x: number) => number, bottom: (x: number) => number, a: number, b: number, c: string, op = 0.22) => {
    let d = ''
    for (let i = 0; i <= 60; i++) { const xx = a + ((b - a) * i) / 60; d += `${i ? ' L' : 'M'}${X(xx).toFixed(1)} ${Y(top(xx)).toFixed(1)}` }
    for (let i = 60; i >= 0; i--) { const xx = a + ((b - a) * i) / 60; d += ` L${X(xx).toFixed(1)} ${Y(bottom(xx)).toFixed(1)}` }
    return path(d + ' Z', { fill: c, opacity: op, color: 'none' })
  }
  return { X, Y, axes, curve, region }
}
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })

// --- diagrams ---------------------------------------------------------------------------------

const subLimits = (() => {
  const xs = (v: number) => 90 + (v - 1) * 60 // x from 1 to 5
  const us = (v: number) => 90 + (v - 1) * 30 // u from 1 to 9
  return svg(600, 200, [
    line(xs(1), 50, xs(5), 50, { width: 2, color: col.blue }), lbl(60, 54, 'x', col.blue, 'end', 12),
    ...[1, 2, 3, 4, 5].map(v => line(xs(v), 45, xs(v), 55, { color: col.blue }) + lbl(xs(v), 40, String(v), undefined, 'middle')),
    line(us(1), 140, us(9), 140, { width: 2, color: col.purple }), lbl(60, 144, 'u', col.purple, 'end', 12),
    ...[1, 3, 5, 7, 9].map(v => line(us(v), 135, us(v), 145, { color: col.purple }) + lbl(us(v), 162, String(v), undefined, 'middle')),
    ...[1, 2, 3, 4, 5].map(v => arrow(xs(v), 58, us(2 * v - 1), 130, { opacity: 0.45, dash: '3 3' })),
    lbl(420, 70, 'u = 2x − 1', col.gold, 'start', 12), lbl(420, 90, 'du/dx = 2, so dx = ½ du', undefined, 'start', 11),
    lbl(420, 116, 'x = 1  →  u = 1', undefined, 'start', 11), lbl(420, 134, 'x = 5  →  u = 9', undefined, 'start', 11),
    lbl(300, 190, 'Every x-value has its own u-value, so the limits must be changed too (or substitute back at the end).', undefined, 'middle', 10.5)
  ].join(''))
})()

const methodChooser = svg(640, 330, [
  box(220, 10, 200, 40, 'Integrate f(x)', { color: col.gold }),
  arrow(320, 50, 320, 66),
  box(180, 68, 280, 36, 'Standard result or f′(x)/f(x)?', { color: col.faint }),
  arrow(460, 86, 500, 86), box(502, 68, 130, 36, 'ln|f(x)| or table', { color: col.green }),
  arrow(320, 104, 320, 120), lbl(328, 116, 'no', undefined, 'start', 9.5), lbl(470, 80, 'yes', undefined, 'start', 9.5),
  box(180, 122, 280, 36, 'Algebraic fraction?', { color: col.faint }),
  arrow(180, 140, 140, 140), lbl(170, 134, 'yes', undefined, 'end', 9.5),
  box(8, 122, 130, 36, 'Improper?', { color: col.blue }),
  arrow(73, 158, 73, 176), box(8, 178, 130, 44, '', { color: col.blue }), lbl(73, 196, 'Yes: divide first,', undefined, 'middle', 10), lbl(73, 212, 'then split', undefined, 'middle', 10),
  arrow(73, 222, 73, 240), box(8, 242, 130, 44, '', { color: col.blue }), lbl(73, 260, 'Partial fractions,', undefined, 'middle', 10), lbl(73, 276, 'each gives ln', undefined, 'middle', 10),
  arrow(320, 158, 320, 174), lbl(328, 170, 'no', undefined, 'start', 9.5),
  box(180, 176, 280, 36, 'sin², cos², tan² or sin x cos x?', { color: col.faint }),
  arrow(460, 194, 500, 194), box(502, 176, 130, 36, 'Use an identity', { color: col.purple }), lbl(470, 188, 'yes', undefined, 'start', 9.5),
  arrow(320, 212, 320, 228), lbl(328, 224, 'no', undefined, 'start', 9.5),
  box(180, 230, 280, 36, 'Function × its inner derivative?', { color: col.faint }),
  arrow(460, 248, 500, 248), box(502, 230, 130, 36, 'Reverse chain / sub', { color: col.rose }), lbl(470, 242, 'yes', undefined, 'start', 9.5),
  arrow(320, 266, 320, 282), lbl(328, 278, 'no', undefined, 'start', 9.5),
  box(180, 284, 280, 36, 'Product of two types: by parts', { color: col.gold })
].join(''))

const trapPic = (() => {
  const F = frame(60, 20, 340, 200, 0, 2.2, 0, 3.3)
  const g = (x: number) => Math.sqrt(1 + x ** 3)
  const strips = [0, 0.5, 1, 1.5].map(a => {
    const b = a + 0.5
    return path(`M${F.X(a)} ${F.Y(0)} L${F.X(a)} ${F.Y(g(a))} L${F.X(b)} ${F.Y(g(b))} L${F.X(b)} ${F.Y(0)} Z`, { fill: col.gold, opacity: 0.22, color: col.gold })
  }).join('')
  return svg(620, 250, [
    strips, F.axes, F.curve(g, 0, 2.15),
    ...[0, 0.5, 1, 1.5, 2].map(v => lbl(F.X(v), F.Y(0) + 16, String(v), undefined, 'middle', 10)),
    ...[0, 1, 2, 3, 4].map(i => lbl(F.X(i * 0.5), F.Y(g(i * 0.5)) - 8, `y${'₀₁₂₃₄'[i]}`, col.gold, 'middle', 10)),
    lbl(F.X(1.1), F.Y(3.1), 'y = √(1 + x³)', col.blue, 'end', 11),
    lbl(420, 50, 'h = (2 − 0)/4 = 0.5', undefined, 'start', 11),
    lbl(420, 72, 'Area ≈ ½h[y₀ + 2(y₁ + y₂ + y₃) + y₄]', col.gold, 'start', 11),
    lbl(420, 98, 'The curve bends upwards (convex),', undefined, 'start', 10.5),
    lbl(420, 114, 'so each straight top sits above it:', undefined, 'start', 10.5),
    lbl(420, 130, 'the rule overestimates.', col.gold, 'start', 10.5),
    lbl(420, 156, 'Concave curve: underestimate.', undefined, 'start', 10.5),
    lbl(420, 172, 'More strips: smaller error.', undefined, 'start', 10.5)
  ].join(''))
})()

const betweenCurves = (() => {
  const F = frame(60, 20, 320, 220, -2, 4, -1, 10)
  return svg(620, 270, [
    F.region(x => 2 * x + 3, x => x * x, -1, 3, col.gold),
    F.axes, F.curve(x => x * x, -1.9, 3.2), F.curve(x => 2 * x + 3, -2, 3.5, col.purple),
    dot(F.X(-1), F.Y(1)), dot(F.X(3), F.Y(9)),
    lbl(F.X(-1) + 4, F.Y(1) + 34, '(−1, 1)', undefined, 'start', 10.5), lbl(F.X(3) - 10, F.Y(9) + 4, '(3, 9)', undefined, 'end', 10.5),
    lbl(F.X(0.3), F.Y(7.8), 'y = 2x + 3', col.purple, 'start', 11), lbl(F.X(3.25) + 4, F.Y(7.6), 'y = x²', col.blue, 'start', 11),
    lbl(410, 60, 'Area = ∫ (top − bottom) dx', col.gold, 'start', 11.5),
    lbl(410, 84, '= ∫₋₁³ (2x + 3 − x²) dx', undefined, 'start', 11),
    lbl(410, 106, '= [x² + 3x − x³/3]₋₁³', undefined, 'start', 11),
    lbl(410, 128, '= 9 − (−5/3) = 32/3', undefined, 'start', 11),
    lbl(410, 160, 'Top − bottom works even', undefined, 'start', 10.5), lbl(410, 176, 'where the region dips below', undefined, 'start', 10.5), lbl(410, 192, 'the x-axis: no splitting needed.', undefined, 'start', 10.5)
  ].join(''))
})()

const coolingCurve = (() => {
  const k = Math.log(7 / 4) / 5
  const F = frame(60, 20, 340, 200, 0, 35, 0, 100)
  const th = (t: number) => 20 + 70 * Math.exp(-k * t)
  return svg(620, 260, [
    F.axes, line(F.X(0), F.Y(20), F.X(35), F.Y(20), { dash: '5 4', opacity: 0.6, color: col.rose }),
    F.curve(th, 0, 35),
    dot(F.X(0), F.Y(90)), dot(F.X(5), F.Y(60)), dot(F.X(17.39), F.Y(30)),
    lbl(F.X(0) + 8, F.Y(90) - 4, '(0, 90)', undefined, 'start', 10.5), lbl(F.X(5) + 8, F.Y(60) - 6, '(5, 60)', undefined, 'start', 10.5), lbl(F.X(17.39) + 6, F.Y(30) - 8, '(17.4, 30)', undefined, 'start', 10.5),
    lbl(F.X(34), F.Y(20) + 16, 'room temperature 20 °C', col.rose, 'end', 10),
    lbl(F.X(35) + 4, F.Y(0) + 16, 't (min)', undefined, 'end', 10), lbl(F.X(0) + 8, F.Y(100) + 4, 'θ (°C)', undefined, 'start', 10),
    lbl(420, 50, 'dθ/dt = −k(θ − 20)', col.gold, 'start', 11.5),
    lbl(420, 74, 'θ = 20 + 70e^(−kt)', undefined, 'start', 11), lbl(420, 94, 'k = (1/5) ln(7/4) ≈ 0.112', undefined, 'start', 11),
    lbl(420, 124, 'Steep at first (big gap to the', undefined, 'start', 10.5), lbl(420, 140, 'room), then slower: the rate', undefined, 'start', 10.5), lbl(420, 156, 'is proportional to the gap.', undefined, 'start', 10.5),
    lbl(420, 182, 'θ → 20 as t → ∞ but never', undefined, 'start', 10.5), lbl(420, 198, 'reaches it.', undefined, 'start', 10.5)
  ].join(''))
})()

const logisticCurve = (() => {
  const F = frame(60, 20, 340, 190, 0, 14, 0, 11)
  const P = (t: number) => 10 / (1 + 4 * Math.exp(-t / 2))
  return svg(620, 250, [
    F.axes, line(F.X(0), F.Y(10), F.X(14), F.Y(10), { dash: '5 4', opacity: 0.6, color: col.rose }),
    F.curve(P, 0, 14),
    dot(F.X(0), F.Y(2)), dot(F.X(8 * Math.log(2)), F.Y(8)), dot(F.X(2 * Math.log(4)), F.Y(5), col.purple),
    lbl(F.X(0) + 8, F.Y(2) + 4, '(0, 2)', undefined, 'start', 10.5), lbl(F.X(5.55) + 8, F.Y(8) + 14, '(5.55, 8)', undefined, 'start', 10.5),
    lbl(F.X(2.77) + 10, F.Y(5) + 16, 'steepest at P = 5', col.purple, 'start', 10),
    lbl(F.X(13.5), F.Y(10) - 6, 'limit P = 10', col.rose, 'end', 10),
    lbl(F.X(14) + 4, F.Y(0) + 16, 't', undefined, 'end', 10), lbl(F.X(0) + 8, F.Y(11) + 4, 'P', undefined, 'start', 10),
    lbl(420, 50, 'dP/dt = (1/20) P(10 − P)', col.gold, 'start', 11.5),
    lbl(420, 74, 'P = 10/(1 + 4e^(−t/2))', undefined, 'start', 11),
    lbl(420, 104, 'Small P: growth ≈ proportional', undefined, 'start', 10.5), lbl(420, 120, 'to P (exponential start).', undefined, 'start', 10.5),
    lbl(420, 146, 'P near 10: the factor (10 − P)', undefined, 'start', 10.5), lbl(420, 162, 'shrinks, so growth stalls.', undefined, 'start', 10.5)
  ].join(''))
})()

export const mathsIntDeepLessons: Lesson[] = [
  {
    id: 'l-mint-sub', topicId: T, subject: 'maths', title: 'Deep dive: standard integrals, reverse chain rule and substitution', minutes: 85, mode: 'revise',
    intro: 'Every standard integral Edexcel expects (with the derivative each one undoes), integrating "by inspection" with the reverse chain rule and f′(x)/f(x), then integration by substitution: choosing u, replacing dx, changing the limits, and the given-substitution exam question. Every step says why it is allowed.',
    blocks: [
      spec(
        'Integrate xⁿ, eˣ, 1/x, sin x and cos x, and related sums, differences and constant multiples (Pure 8.2, 8.3)',
        'Integrate using the reverse of differentiation, including f′(x)/f(x) and functions of the form f′(x)[f(x)]ⁿ (Pure 8.5)',
        'Carry out simple cases of integration by substitution (Pure 8.5)'
      ),
      keyterms([
        ['Integration by inspection', 'Spotting the answer as the derivative of something, guessing it, differentiating to check, and adjusting the constant.'],
        ['Reverse chain rule', 'If you can see a function and the derivative of its inside, the integral is the outer function "undone".'],
        ['Substitution', 'Replacing x by a new variable u so the integral becomes one you can do; dx must be replaced too.'],
        ['Constant of integration', '+ c on every indefinite integral, because constants differentiate to zero.']
      ]),
      prior(['d/dx (x² + 3)⁵', '10x(x² + 3)⁴'], ['d/dx ln(cos x)', '−tan x'], ['∫ x³ dx', 'x⁴/4 + c']),

      h('Skill 1: the standard integrals and where they come from'),
      p('Integration is differentiation backwards, so every standard integral is a derivative read from right to left. If you know the derivatives from the differentiation deep dives, you already know these. The ones marked "formula book" are given to you in the exam; the others you must remember.'),
      table(['∫ … dx', 'Result (+ c)', 'Because d/dx of the result is…'], [
        ['xⁿ (n ≠ −1)', 'xⁿ⁺¹/(n + 1)', '(n + 1)xⁿ/(n + 1) = xⁿ'],
        ['1/x', 'ln|x|', '1/x (the modulus lets x be negative: d/dx ln(−x) = 1/x too)'],
        ['eᵏˣ', '(1/k)eᵏˣ', 'k × (1/k)eᵏˣ'],
        ['sin kx', '−(1/k) cos kx', '−(1/k)(−k sin kx)'],
        ['cos kx', '(1/k) sin kx', 'cos kx'],
        ['sec² kx', '(1/k) tan kx', 'sec² kx'],
        ['cosec kx cot kx', '−(1/k) cosec kx', 'formula book'],
        ['cosec² kx', '−(1/k) cot kx', 'formula book'],
        ['sec kx tan kx', '(1/k) sec kx', 'formula book'],
        ['tan x', 'ln|sec x|', 'formula book; proved below with f′/f']
      ]),
      watch('Why the 1/k: differentiating cos 3x gives a factor of 3 from the chain rule, so to undo it you divide by 3. Integrating eᵏˣ, sin kx, cos kx and (ax + b)ⁿ always divides by the coefficient of x. This only works when the inside is linear (ax + b).'),
      ex('Example 1.1: linear insides', 'Find (a) ∫ (3x − 2)⁵ dx (b) ∫ e^(4 − 2x) dx (c) ∫ 6/(2x + 1) dx (d) ∫ cos(3x + π/6) dx.',
        ['(a) Raise the power and divide by the new power AND by 3: (3x − 2)⁶/18 + c', '(b) Divide by −2: −½e^(4 − 2x) + c', '(c) 6 × ½ ln|2x + 1| = 3 ln|2x + 1| + c', '(d) ⅓ sin(3x + π/6) + c', 'Check one: d/dx (3x − 2)⁶/18 = 6(3x − 2)⁵ × 3/18 = (3x − 2)⁵ ✓'],
        '(3x − 2)⁶/18; −½e^(4−2x); 3 ln|2x + 1|; ⅓ sin(3x + π/6)'),
      mistake('∫ 1/(x² + 1) dx is NOT ln(x² + 1). The ln rule needs the top to be the derivative of the bottom (2x here). With a plain 1 on top, ln is wrong; it is not in the A level course at all (it gives arctan x).'),

      h('Skill 2: the reverse chain rule (integration by inspection)'),
      p('When the integrand is "a function of something, times the derivative of that something", the chain rule has been used, so you can undo it. Two patterns cover almost every question:'),
      f('∫ f′(x)/f(x) dx = ln|f(x)| + c        ∫ f′(x)[f(x)]ⁿ dx = [f(x)]ⁿ⁺¹/(n + 1) + c', 'The two inspection patterns'),
      p('**The method:** guess the answer from the outer function, differentiate your guess, compare with the integrand, then fix the constant. The fixing only works for a constant factor: if your guess is out by a factor of x, the method has failed and you need substitution.'),
      ex('Example 2.1', 'Find ∫ x(x² + 3)⁴ dx.',
        ['The bracket\'s derivative is 2x, and there is an x outside: this is the pattern', 'Guess (x² + 3)⁵ (raise the power)', 'Differentiate the guess: 5(x² + 3)⁴ × 2x = 10x(x² + 3)⁴', 'That is 10 times too big, so divide by 10'],
        '(x² + 3)⁵/10 + c'),
      ex('Example 2.2: f′/f', 'Find (a) ∫ 2x/(x² + 1) dx (b) ∫ (3x²)/(x³ − 5) dx (c) ∫ tan x dx (d) ∫ eˣ/(eˣ + 4) dx.',
        ['(a) The top is exactly the derivative of the bottom: ln(x² + 1) + c (no modulus needed, x² + 1 > 0)', '(b) Same: ln|x³ − 5| + c', '(c) tan x = sin x/cos x. The derivative of cos x is −sin x, so tan x = −(−sin x)/cos x', 'So ∫ tan x dx = −ln|cos x| + c = ln|(cos x)⁻¹| + c = ln|sec x| + c', '(d) ln(eˣ + 4) + c'],
        'ln(x² + 1); ln|x³ − 5|; ln|sec x|; ln(eˣ + 4)'),
      ex('Example 2.3: trig powers', 'Find (a) ∫ sin x cos⁴x dx (b) ∫ sec²x tan³x dx.',
        ['(a) cos⁴x = (cos x)⁴ and the derivative of cos x is −sin x: the pattern with a minus', 'Guess cos⁵x; it differentiates to 5cos⁴x(−sin x) = −5 sin x cos⁴x', 'So divide by −5: −⅕cos⁵x + c', '(b) d/dx tan x = sec²x, so guess tan⁴x: derivative 4tan³x sec²x', 'Divide by 4: ¼tan⁴x + c'],
        '−⅕cos⁵x + c; ¼tan⁴x + c'),
      tryIt(mcq('lmis-1', T, 2, '∫ x e^(x²) dx = ?', ['½e^(x²) + c', 'e^(x²) + c', '2x e^(x²) + c', 'x² e^(x²)/2 + c'], 'Guess e^(x²): it differentiates to 2x e^(x²), so halve it.')),

      h('Skill 3: integration by substitution'),
      p('Substitution is the general version of the reverse chain rule. It works when inspection does not, for example ∫ x√(2x − 1) dx, where the x outside is not the derivative of 2x − 1.'),
      p('**The four steps:** (1) choose u (usually the awkward inside, or the one the question gives); (2) find du/dx and rearrange to replace dx; (3) write everything, including any leftover x, in terms of u; (4) integrate, then substitute back (indefinite) or use new limits (definite).'),
      p('**Why dx can be "replaced" like a fraction:** if F(u) is an integral of g(u), the chain rule says d/dx F(u) = g(u) du/dx. So ∫ g(u)(du/dx) dx = F(u) + c = ∫ g(u) du. Treating du/dx as a fraction is a shorthand for this chain rule fact.'),
      ex('Example 3.1', 'Use the substitution u = 2x − 1 to find ∫ x√(2x − 1) dx.',
        ['du/dx = 2, so dx = ½ du', 'Leftover x: from u = 2x − 1, x = (u + 1)/2', '∫ [(u + 1)/2] √u × ½ du = ¼ ∫ (u^(3/2) + u^(1/2)) du', '= ¼[(2/5)u^(5/2) + (2/3)u^(3/2)] + c', '= (1/10)u^(5/2) + (1/6)u^(3/2) + c', 'Substitute back: the answer must be in x'],
        '(1/10)(2x − 1)^(5/2) + (1/6)(2x − 1)^(3/2) + c'),
      diagram(subLimits, 'For a definite integral, each x-limit maps to its own u-limit. Once in u, stay in u.'),
      ex('Example 3.2: changing the limits', 'Use the substitution u = 2x − 1 to find the exact value of ∫₁⁵ x/√(2x − 1) dx.',
        ['dx = ½ du, x = (u + 1)/2', 'Limits: x = 1 → u = 1; x = 5 → u = 9', '∫₁⁹ [(u + 1)/2] × u^(−1/2) × ½ du = ¼ ∫₁⁹ (u^(1/2) + u^(−1/2)) du', '= ¼[(2/3)u^(3/2) + 2u^(1/2)]₁⁹', '= ¼[(18 + 6) − (2/3 + 2)] = ¼ × 64/3', 'Why no substituting back: the new limits are u-values, so the answer is already a number'],
        '16/3'),
      ex('Example 3.3: a trig substitution', 'Use u = 1 + 3cos x to find ∫₀^(π/2) sin x √(1 + 3cos x) dx.',
        ['du/dx = −3 sin x, so sin x dx = −⅓ du (the sin x in the integrand is absorbed, which is why this u was chosen)', 'Limits: x = 0 → u = 4; x = π/2 → u = 1', '∫₄¹ √u (−⅓) du = ⅓ ∫₁⁴ u^(1/2) du (swapping the limits removes the minus)', '= ⅓ × (2/3)[u^(3/2)]₁⁴ = (2/9)(8 − 1)'],
        '14/9'),
      ex('Example 3.4: exponential substitution', 'Use u = eˣ + 1 to find ∫ e^(2x)/(eˣ + 1) dx.',
        ['du/dx = eˣ, so dx = du/eˣ', 'e^(2x) = eˣ × eˣ, so the integrand × dx = eˣ/(eˣ + 1) du', 'Write the remaining eˣ in terms of u: eˣ = u − 1', '∫ (u − 1)/u du = ∫ (1 − 1/u) du = u − ln u + c', 'Back to x: eˣ + 1 − ln(eˣ + 1) + c (the +1 can be absorbed into c)'],
        'eˣ − ln(eˣ + 1) + c'),
      mistake('Forgetting to replace dx. ∫ x√(2x − 1) dx is not ∫ x√u du. The ½ from dx = ½ du is the mark most often lost.'),
      tip('Which u? Try the expression under a root, inside a bracket raised to a power, or in a denominator. If the question says "use the substitution…", it is always the intended route.'),
      exercise('Exercise A · Standard integrals, inspection and substitution', [
        q('Find (a) ∫ (5 − 2x)⁴ dx (b) ∫ 4e^(3x) dx (c) ∫ sin 4x dx (d) ∫ 3/(4x − 1) dx.', ['−(5 − 2x)⁵/10 + c', '(4/3)e^(3x) + c', '−¼cos 4x + c', '¾ ln|4x − 1| + c']),
        q('Find (a) ∫ x²(x³ + 1)⁵ dx (b) ∫ (2x + 3)/(x² + 3x) dx (c) ∫ cot x dx.', ['(x³ + 1)⁶/18 + c', 'ln|x² + 3x| + c', 'ln|sin x| + c']),
        q('Find ∫ cos x e^(sin x) dx.', 'e^(sin x) + c'),
        q('Use u = x + 1 to find ∫₀³ x√(x + 1) dx.', '∫₁⁴ (u − 1)u^(1/2) du = [(2/5)u^(5/2) − (2/3)u^(3/2)]₁⁴ = 116/15', undefined, 'P'),
        q('Use u = cos x to find ∫ sin³x dx. (Hint: sin³x = sin x(1 − cos²x).)', '−cos x + ⅓cos³x + c', undefined, 'P'),
        q('Use u = ln x to find ∫₁^e (ln x)²/x dx.', 'du = dx/x; ∫₀¹ u² du = ⅓', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('Use the substitution u = 2 + √(2x + 1) to show that\n∫₀⁴ 1/(2 + √(2x + 1)) dx = 2 + 2 ln(3/5).', 6,
        ['Rearrange: √(2x + 1) = u − 2, so 2x + 1 = (u − 2)² (M1)', 'Differentiate: 2 dx = 2(u − 2) du, dx = (u − 2) du (M1 A1)', 'Limits: x = 0 → u = 3; x = 4 → u = 5 (B1)', '∫₃⁵ (u − 2)/u du = ∫₃⁵ (1 − 2/u) du = [u − 2 ln u]₃⁵ (M1)', '= (5 − 2 ln 5) − (3 − 2 ln 3) = 2 + 2 ln(3/5) (A1*)'],
        'Differentiating implicitly (2 dx = 2(u − 2) du) is quicker than making x the subject first. Splitting (u − 2)/u into 1 − 2/u is the step most people miss.',
        ['√(2x + 1) = u − 2', '2x + 1 = (u − 2)²', 'dx = (u − 2) du', 'Limits 3 and 5', '(u − 2)/u = 1 − 2/u', '[u − 2 ln u]₃⁵ = 2 − 2 ln 5 + 2 ln 3 = 2 + 2 ln(3/5)']),
      exam('(a) Find ∫ (x + 1)/(x² + 2x + 5)⁴ dx. [3]\n(b) Hence find the exact value of ∫₀¹ (x + 1)/(x² + 2x + 5)⁴ dx. [2]', 5,
        ['(a) Recognise d/dx(x² + 2x + 5) = 2(x + 1) (M1)', '(a) Guess (x² + 2x + 5)⁻³ and adjust: −(1/6)(x² + 2x + 5)⁻³ (M1 A1)', '(b) −(1/6)[8⁻³ − 5⁻³] (M1)', '(b) = (1/6)(1/125 − 1/512) = 387/384000 = 129/128000 (A1)'],
        undefined,
        ['Guess (x² + 2x + 5)⁻³: derivative −3(…)⁻⁴ × 2(x + 1) = −6(x + 1)(…)⁻⁴', 'So the integral is −(1/6)(x² + 2x + 5)⁻³ + c', 'At 1: 8; at 0: 5', '(1/6)(1/125 − 1/512) = 129/128000']),
      exercise('Mixed exercise · whole topic', [
        q('Find ∫ 1/(x ln x) dx.', 'ln|ln x| + c (f′/f with f = ln x)'),
        q('Find ∫ sec²(3x) dx.', '⅓ tan 3x + c'),
        q('Use u = 1 + eˣ to find the exact value of ∫₀^(ln 3) eˣ/(1 + eˣ)² dx.', '∫₂⁴ u⁻² du = ½ − ¼ = ¼', undefined, 'P'),
        q('Show that ∫ tan x dx = ln|sec x| + c.', 'tan x = −(−sin x)/cos x = −f′/f with f = cos x', undefined, 'P'),
        q('Use u = √x to find ∫ 1/(√x(1 + √x)) dx.', 'dx = 2u du; ∫ 2/(1 + u) du = 2 ln(1 + √x) + c', undefined, 'E')
      ]),
      stretch('Why ∫ 1/x dx needs the modulus', [
        p('For x > 0, d/dx ln x = 1/x. For x < 0, ln x does not exist, but ln(−x) does, and by the chain rule d/dx ln(−x) = (−1)/(−x) = 1/x. So ln|x| covers both. This matters for definite integrals on negative intervals: ∫₋₃⁻¹ 1/x dx = [ln|x|]₋₃⁻¹ = ln 1 − ln 3 = −ln 3, which is negative, as it should be for a curve below the axis.')
      ]),
      link('PMT\'s Pure Year 2 chapter 11 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Standard integrals are derivatives read backwards; linear insides (ax + b) mean divide by a', '∫ f′/f = ln|f| + c; ∫ f′fⁿ = fⁿ⁺¹/(n + 1) + c: guess, differentiate, adjust the constant', 'Substitution: choose u, replace dx using du/dx, write everything in u, integrate', 'Definite: change the limits to u-values and never substitute back', 'tan x → ln|sec x|; the modulus in ln|x| makes it valid for negative x'],
    checks: [mcq('lc-mis-1', T, 2, '∫ 3x²/(x³ + 1) dx = ?', ['ln|x³ + 1| + c', '3 ln|x³ + 1| + c', '1/(x³ + 1) + c', 'x³ ln|x³ + 1| + c'], 'The top is the derivative of the bottom.')],
    quiz: [
      mcq('lq-mis-1', T, 1, '∫ e^(5x) dx = ?', ['⅕e^(5x) + c', '5e^(5x) + c', 'e^(5x) + c', 'e^(6x)/6 + c'], 'Divide by the coefficient of x.'),
      mcq('lq-mis-2', T, 2, '∫ cos x sin²x dx = ?', ['⅓sin³x + c', '−⅓sin³x + c', 'sin³x + c', '⅓cos³x + c'], 'd/dx sin x = cos x, so guess sin³x and divide by 3.'),
      num('lq-mis-3', T, 2, 'Find ∫₀¹ 2x/(x² + 1) dx to 3 d.p.', 0.693, 0.001, '[ln(x² + 1)]₀¹ = ln 2.'),
      num('lq-mis-4', T, 3, 'Using u = 2x − 1, ∫₁⁵ x/√(2x − 1) dx = ? (to 3 d.p.)', 5.333, 0.002, 'New limits 1 to 9; answer 16/3.'),
      short('lq-mis-5', T, 3, 'Use u = 1 + 3cos x to find ∫₀^(π/2) sin x √(1 + 3cos x) dx.', ['sin x dx = −⅓ du', 'Limits 4 and 1', '⅓ × (2/3)(8 − 1) = 14/9'], 'Swap the limits to remove the minus.', 3)
    ]
  },

  {
    id: 'l-mint-pf', topicId: T, subject: 'maths', title: 'Deep dive: integrating with partial fractions and trig identities', minutes: 80, mode: 'revise',
    intro: 'Choosing a method from what the integrand looks like, then the two families where you have to rewrite the integrand before you can integrate it: algebraic fractions (partial fractions, including repeated factors and improper fractions) and trig powers (double angle formulae and Pythagorean identities). Every rewrite says why it is needed.',
    blocks: [
      spec(
        'Integrate using partial fractions that are linear in the denominator (Pure 8.6)',
        'Use trigonometric identities in integration, e.g. sin²x, cos²x, tan²x (Pure 8.5, 5.5)'
      ),
      keyterms([
        ['Partial fractions', 'Writing one fraction as a sum of simpler ones, e.g. (5x + 1)/((x − 1)(x + 2)) = 2/(x − 1) + 3/(x + 2).'],
        ['Improper fraction', 'Degree of the top ≥ degree of the bottom; divide first.'],
        ['Repeated factor', '(x − a)² in the denominator needs both A/(x − a) and B/(x − a)².'],
        ['Double angle', 'cos 2x = 2cos²x − 1 = 1 − 2sin²x; sin 2x = 2 sin x cos x.']
      ]),
      prior(['Split 1/((x)(x + 1)) into partial fractions', '1/x − 1/(x + 1)'], ['∫ 1/(2x + 3) dx', '½ ln|2x + 3| + c'], ['Write cos 2x in terms of sin²x', '1 − 2sin²x']),

      h('Skill 0: choosing a method'),
      diagram(methodChooser, 'Ask the questions in order: most integrals at A level fall into one of these boxes.'),

      h('Skill 1: partial fractions with distinct linear factors'),
      p('**Why we split:** there is no rule for ∫ (5x + 1)/((x − 1)(x + 2)) dx as it stands. But each simple fraction A/(ax + b) integrates to (A/a) ln|ax + b|, so splitting turns one impossible integral into two easy ones.'),
      ex('Example 1.1', 'Find ∫ (5x + 1)/((x − 1)(x + 2)) dx.',
        ['Write (5x + 1)/((x − 1)(x + 2)) ≡ A/(x − 1) + B/(x + 2)', 'Multiply through: 5x + 1 ≡ A(x + 2) + B(x − 1)', 'x = 1: 6 = 3A, so A = 2. x = −2: −9 = −3B, so B = 3', 'Why these x-values: each one makes a bracket zero and removes an unknown. The identity (≡) holds for all x, so any x is allowed', '∫ [2/(x − 1) + 3/(x + 2)] dx'],
        '2 ln|x − 1| + 3 ln|x + 2| + c'),
      ex('Example 1.2: definite, exact answer', 'Show that ∫₂³ (5x + 1)/((x − 1)(x + 2)) dx = ln(125/16).',
        ['[2 ln|x − 1| + 3 ln|x + 2|]₂³', '= (2 ln 2 + 3 ln 5) − (2 ln 1 + 3 ln 4)', '= 2 ln 2 + 3 ln 5 − 3 ln 4 (ln 1 = 0)', 'Combine with log laws: ln 4 + ln 125 − ln 64 = ln(4 × 125/64)', '= ln(500/64) = ln(125/16)'],
        'ln(125/16) ≈ 2.056'),
      watch('"Exact" or "in the form ln k" means combine the logs. Use k ln a = ln aᵏ first, then ln a + ln b = ln ab and ln a − ln b = ln(a/b).'),

      h('Skill 2: repeated factors and improper fractions'),
      ex('Example 2.1: a repeated factor', 'Find ∫ (x + 5)/((x + 1)(x − 1)²) dx.',
        ['Form: A/(x + 1) + B/(x − 1) + C/(x − 1)²', 'Why three terms: the squared factor could have come from adding a fraction over (x − 1) and one over (x − 1)²', 'x + 5 ≡ A(x − 1)² + B(x + 1)(x − 1) + C(x + 1)', 'x = 1: 6 = 2C, C = 3. x = −1: 4 = 4A, A = 1', 'Compare x² coefficients: 0 = A + B, so B = −1', '∫ [1/(x + 1) − 1/(x − 1) + 3(x − 1)⁻²] dx', 'The last term is a power, not a ln: 3(x − 1)⁻¹/(−1) = −3/(x − 1)'],
        'ln|x + 1| − ln|x − 1| − 3/(x − 1) + c'),
      mistake('∫ 3/(x − 1)² dx is not 3 ln|x − 1|². Only a power of 1 in the denominator gives ln. A squared bracket is (x − 1)⁻², which uses the power rule.'),
      ex('Example 2.2: an improper fraction', 'Find ∫ x²/(x² − 1) dx.',
        ['Top and bottom are both degree 2, so divide first: x²/(x² − 1) = 1 + 1/(x² − 1)', 'Quick way to see it: x² = (x² − 1) + 1', 'Split 1/((x − 1)(x + 1)) = ½/(x − 1) − ½/(x + 1)', '∫ [1 + ½/(x − 1) − ½/(x + 1)] dx'],
        'x + ½ ln|(x − 1)/(x + 1)| + c'),
      tryIt(mcq('lmip-1', T, 2, 'What is the first step for ∫ (x³ + 1)/(x² − 4) dx?', ['Divide, because the fraction is improper', 'Split into A/(x − 2) + B/(x + 2)', 'Substitute u = x² − 4', 'Use ln|x² − 4|'], 'Top degree 3 ≥ bottom degree 2: divide first.')),

      h('Skill 3: trig identities'),
      p('**Why identities are needed:** there is no direct rule for ∫ sin²x dx. sin²x is not the derivative of anything simple, and the reverse chain rule fails because there is no cos x factor. The double angle formula turns the square into a linear function of cos 2x, which we can integrate.'),
      table(['Integrand', 'Rewrite using', 'Becomes'], [
        ['sin²x', 'cos 2x = 1 − 2sin²x', '½ − ½cos 2x'],
        ['cos²x', 'cos 2x = 2cos²x − 1', '½ + ½cos 2x'],
        ['sin x cos x', 'sin 2x = 2 sin x cos x', '½ sin 2x'],
        ['tan²x', '1 + tan²x = sec²x', 'sec²x − 1'],
        ['cot²x', '1 + cot²x = cosec²x', 'cosec²x − 1']
      ]),
      ex('Example 3.1', 'Find (a) ∫ sin²x dx (b) ∫ tan²x dx (c) ∫ cot²x dx.',
        ['(a) ∫ (½ − ½cos 2x) dx = ½x − ¼ sin 2x + c', '(b) ∫ (sec²x − 1) dx = tan x − x + c', '(c) ∫ (cosec²x − 1) dx = −cot x − x + c'],
        '½x − ¼sin 2x; tan x − x; −cot x − x'),
      ex('Example 3.2: exact values', 'Find the exact values of (a) ∫₀^(π/4) cos²x dx (b) ∫₀^(π/3) tan²x dx.',
        ['(a) ∫ (½ + ½cos 2x) dx = [½x + ¼ sin 2x]₀^(π/4)', '= π/8 + ¼ sin(π/2) − 0 = π/8 + ¼', '(b) [tan x − x]₀^(π/3) = √3 − π/3'],
        'π/8 + ¼; √3 − π/3'),
      tip('Radians always. Calculus with trig only works in radians (the derivative of sin x is cos x only in radians), so limits like π/4 must stay as radians.'),
      exercise('Exercise A · Partial fractions and trig identities', [
        q('Find ∫ (x + 7)/((x + 1)(x − 2)) dx.', '−2 ln|x + 1| + 3 ln|x − 2| + c'),
        q('Find ∫ 4/(x² − 4) dx.', 'ln|x − 2| − ln|x + 2| + c'),
        q('Find ∫ (x² + 1)/(x² − 1) dx.', 'Divide: 1 + 2/(x² − 1) = 1 + 1/(x − 1) − 1/(x + 1); x + ln|x − 1| − ln|x + 1| + c', undefined, 'P'),
        q('Show that ∫₂³ (x + 5)/((x + 1)(x − 1)²) dx = 3/2 + ln(2/3).', 'Using Example 2.1: [ln|x + 1| − ln|x − 1| − 3/(x − 1)]₂³', undefined, 'P'),
        q('Find the exact value of ∫₀^π sin²x dx.', 'π/2'),
        q('Find ∫ (sin x + cos x)² dx.', '1 + sin 2x → x − ½cos 2x + c', undefined, 'P'),
        q('Find ∫ cos⁴x dx. (Use cos²x = ½(1 + cos 2x) twice.)', '3x/8 + ¼ sin 2x + (1/32) sin 4x + c', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('f(x) = (5x² − 10x − 4)/((2x + 1)(x − 1)²)\n(a) Express f(x) in the form A/(2x + 1) + B/(x − 1) + C/(x − 1)². [4]\n(b) Hence show that ∫₂³ f(x) dx = 2 ln 2 + ½ ln(7/5) − 3/2. [5]', 9,
        ['(a) 5x² − 10x − 4 ≡ A(x − 1)² + B(2x + 1)(x − 1) + C(2x + 1) (M1)', '(a) x = 1: −9 = 3C, C = −3 (A1)', '(a) x = −½: 5/4 + 5 − 4 = (9/4)A, A = 1 (A1)', '(a) x² terms: 5 = A + 2B, B = 2 (A1)', '(b) ½ ln|2x + 1| + 2 ln|x − 1| + 3/(x − 1) (M1 A1 A1)', '(b) Limits: (½ ln 7 + 2 ln 2 + 3/2) − (½ ln 5 + 0 + 3) (M1)', '(b) = 2 ln 2 + ½ ln(7/5) − 3/2 (A1*)'],
        'For (b), the −3/(x − 1)² term integrates to +3/(x − 1): two minus signs (one from the coefficient, one from the power rule) make a plus.',
        ['A = 1, B = 2, C = −3', '∫ 1/(2x + 1) = ½ ln|2x + 1|', '∫ 2/(x − 1) = 2 ln|x − 1|', '∫ −3(x − 1)⁻² = 3(x − 1)⁻¹', 'At 3: ½ ln 7 + 2 ln 2 + 3/2; at 2: ½ ln 5 + 3', 'Difference: 2 ln 2 + ½ ln(7/5) − 3/2 ≈ 0.0545']),
      exam('(a) Show that cos²x ≡ ½(1 + cos 2x). [2]\n(b) Hence find the exact value of ∫₀^(π/4) (2cos²x + tan²x) dx. [4]', 6,
        ['(a) cos 2x = 2cos²x − 1 rearranged (M1 A1)', '(b) 2cos²x = 1 + cos 2x; tan²x = sec²x − 1 (M1)', '(b) Integrand = cos 2x + sec²x, since the 1 and −1 cancel (A1)', '(b) [½ sin 2x + tan x]₀^(π/4) (M1)', '(b) = ½ + 1 = 3/2 (A1)'],
        undefined,
        ['2cos²x + tan²x = 1 + cos 2x + sec²x − 1 = cos 2x + sec²x', '[½ sin 2x + tan x]₀^(π/4) = ½ + 1 = 3/2']),
      stretch('Why the constants come out right in partial fractions', [
        p('When we write (5x + 1)/((x − 1)(x + 2)) ≡ A/(x − 1) + B/(x + 2), the "cover-up" trick finds A by covering (x − 1) and substituting x = 1 into what is left: (5 + 1)/(1 + 2) = 2. It works because near x = 1, the fraction behaves like A/(x − 1) and everything else is small by comparison. So A is the "strength" of the blow-up at x = 1. This is also why a repeated factor needs its own term: near x = 1, 1/(x − 1)² blows up faster than any multiple of 1/(x − 1) can.')
      ]),
      link('PMT\'s Pure Year 2 chapter 11 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Choose the method from the shape: standard / f′/f → fraction → trig power → reverse chain → parts', 'Distinct linear factors: A/(x − a) terms, each integrating to ln', 'Repeated factor (x − a)²: include B/(x − a)², which integrates by the power rule, not ln', 'Improper fractions: divide first', 'sin²x, cos²x via cos 2x; tan²x = sec²x − 1; cot²x = cosec²x − 1; always radians', 'Exact answers: combine logs with the log laws'],
    checks: [mcq('lc-mip-1', T, 2, '∫ cos²x dx = ?', ['½x + ¼ sin 2x + c', '⅓cos³x + c', '½x − ¼ sin 2x + c', 'sin²x + c'], 'cos²x = ½ + ½cos 2x.')],
    quiz: [
      mcq('lq-mip-1', T, 1, '∫ 3/(x + 2) dx = ?', ['3 ln|x + 2| + c', 'ln|3x + 6| + c', '3/(x + 2)² + c', '−3/(x + 2)² + c'], 'Constant times ln.'),
      mcq('lq-mip-2', T, 2, '∫ 2/(x − 3)² dx = ?', ['−2/(x − 3) + c', '2 ln|x − 3|² + c', '2 ln|x − 3| + c', '2/(x − 3) + c'], 'Power rule on (x − 3)⁻².'),
      mcq('lq-mip-3', T, 2, '∫ tan²x dx = ?', ['tan x − x + c', '⅓tan³x + c', 'sec²x + c', 'ln|sec x| + c'], 'tan²x = sec²x − 1.'),
      num('lq-mip-4', T, 3, 'Find ∫₂³ (5x + 1)/((x − 1)(x + 2)) dx to 3 d.p.', 2.056, 0.002, '2 ln 2 + 3 ln(5/4) = ln(125/16).'),
      short('lq-mip-5', T, 3, 'Find the exact value of ∫₀^(π/3) tan²x dx.', ['tan²x = sec²x − 1', '[tan x − x]₀^(π/3)', '√3 − π/3'], 'Use the Pythagorean identity.', 3)
    ]
  },

  {
    id: 'l-mint-trap', topicId: T, subject: 'maths', title: 'Deep dive: areas between curves and the trapezium rule', minutes: 70, mode: 'revise',
    intro: 'Exact areas: under curves, regions that cross the x-axis, and between two curves, plus using the trapezium rule when an integral cannot be done exactly. Covers why the rule over- or underestimates, how to improve it, and the standard exam pattern: table, estimate, exact value, percentage error.',
    blocks: [
      spec(
        'Evaluate definite integrals; use a definite integral to find the area under a curve and the area between two curves (Pure 8.3, 8.4)',
        'Use the trapezium rule and understand how it relates to the area under a curve; know when it gives an over- or underestimate (Pure 8.8)'
      ),
      keyterms([
        ['Definite integral', '∫ₐᵇ f(x) dx: the signed area between the curve and the x-axis from a to b.'],
        ['Signed area', 'Area above the x-axis counts as positive, below as negative.'],
        ['Trapezium rule', '∫ₐᵇ y dx ≈ ½h[y₀ + 2(y₁ + … + yₙ₋₁) + yₙ], with h = (b − a)/n.'],
        ['Convex / concave', 'Convex: f″ > 0, curves upwards; concave: f″ < 0.']
      ]),
      prior(['∫₀² (3x² + 1) dx', '10'], ['Area of a trapezium with parallel sides a, b and width h', '½h(a + b)'], ['Where do y = x² and y = 2x + 3 meet?', 'x = −1 and x = 3']),

      h('Skill 1: areas, and regions below the axis'),
      p('**Why the integral gives area:** split the region into thin strips of width δx. Each strip has area ≈ y δx, and the total is Σ y δx. As δx → 0, this sum becomes ∫ y dx exactly. Strips below the axis have y < 0, so they contribute negative area.'),
      ex('Example 1.1', 'Find the area of the region bounded by y = ln x, the x-axis and the line x = e.',
        ['ln x crosses the axis at x = 1, so the region runs from 1 to e', '∫₁^e ln x dx needs integration by parts: [x ln x − x]₁^e', '= (e − e) − (0 − 1)'],
        '1'),
      ex('Example 1.2: a region that crosses the axis', 'Find the total area between y = x³ − x and the x-axis for −1 ≤ x ≤ 1.',
        ['Roots: x(x − 1)(x + 1) = 0, so −1, 0 and 1', 'From −1 to 0 the curve is above the axis: ∫₋₁⁰ (x³ − x) dx = [x⁴/4 − x²/2]₋₁⁰ = 0 − (¼ − ½) = ¼', 'From 0 to 1 it is below: ∫₀¹ = (¼ − ½) − 0 = −¼', 'Total area = ¼ + ¼', 'Why not one integral: ∫₋₁¹ = 0 because the two parts cancel'],
        '½'),
      watch('Always sketch first and find where the curve crosses the axis. If the question asks for area, integrate each piece separately and add the sizes.'),

      h('Skill 2: area between two curves'),
      diagram(betweenCurves, 'Subtract the lower curve from the upper one and integrate between the intersections.'),
      p('**Why top − bottom always works:** at each x, the strip height is y_top − y_bottom, whatever side of the axis the strip is on. So unlike Skill 1 you never have to split at the x-axis, only at points where the curves swap over.'),
      ex('Example 2.1', 'Find the area enclosed by y = x² and y = 2x + 3.',
        ['Intersections: x² = 2x + 3, x² − 2x − 3 = 0, (x − 3)(x + 1) = 0, so x = −1, 3', 'Which is on top? Test x = 0: line gives 3, curve gives 0, so the line', '∫₋₁³ (2x + 3 − x²) dx = [x² + 3x − x³/3]₋₁³', '= (9 + 9 − 9) − (1 − 3 + ⅓) = 9 + 5/3'],
        '32/3'),
      ex('Example 2.2: trig curves', 'Find the area enclosed between y = sin x and y = cos x from x = π/4 to x = 5π/4.',
        ['They meet where tan x = 1: x = π/4 and 5π/4', 'Test x = π/2: sin = 1, cos = 0, so sin is on top', '∫ (sin x − cos x) dx = [−cos x − sin x]', 'At 5π/4: −(−√2/2) − (−√2/2) = √2. At π/4: −√2/2 − √2/2 = −√2', '√2 − (−√2)'],
        '2√2'),
      tip('For a region bounded by a curve and a straight line, it is often quicker to find the area under the curve and add or subtract a triangle or trapezium than to integrate the line.'),
      tryIt(mcq('lmit-1', T, 2, 'y = 4x − x² and y = x meet at x = 0 and 3. The enclosed area is…', ['∫₀³ (3x − x²) dx = 4.5', '∫₀³ (x² − 3x) dx = −4.5', '∫₀³ (4x − x²) dx = 9', '∫₀⁴ (4x − x²) dx'], 'Top minus bottom: (4x − x²) − x.')),

      h('Skill 3: the trapezium rule'),
      diagram(trapPic, 'Four strips of width 0.5 under y = √(1 + x³). The straight tops sit just above a convex curve.'),
      f('∫ₐᵇ y dx ≈ ½h[y₀ + 2(y₁ + y₂ + … + yₙ₋₁) + yₙ],   h = (b − a)/n', 'Trapezium rule (in the formula book)'),
      p('**Why the formula looks like that:** each strip is a trapezium with area ½h(yᵢ + yᵢ₊₁). Adding them up, the two end ordinates appear once each, and every middle one appears twice (it is the right side of one strip and the left side of the next).'),
      ex('Example 3.1', 'Use the trapezium rule with 4 strips to estimate ∫₀² √(1 + x³) dx.',
        ['h = (2 − 0)/4 = 0.5, so x = 0, 0.5, 1, 1.5, 2', 'y = 1, 1.0607, 1.4142, 2.0917, 3 (4 d.p.)', 'Estimate = ½ × 0.5 × [1 + 3 + 2(1.0607 + 1.4142 + 2.0917)]', '= 0.25 × [4 + 9.1332] = 0.25 × 13.1332', 'The true value is 3.2413 (by calculator). The estimate is too big because the curve is convex'],
        '≈ 3.283'),
      ex('Example 3.2: percentage error', 'Use 4 strips to estimate ∫₁³ ln x dx, and find the percentage error given the exact value is 3 ln 3 − 2.',
        ['h = 0.5; y = 0, 0.4055, 0.6931, 0.9163, 1.0986', '½ × 0.5 × [0 + 1.0986 + 2(2.0149)] = 0.25 × 5.1284 = 1.2821', 'Exact: 3 ln 3 − 2 = 1.2958', 'Percentage error = |1.2958 − 1.2821|/1.2958 × 100'],
        '1.2821; error ≈ 1.06% (an underestimate, because ln x is concave)'),
      table(['To improve the estimate', 'Why'], [
        ['Use more strips (smaller h)', 'Each straight top hugs the curve more closely'],
        ['Not: more decimal places', 'Rounding is not the main error; the shape of the strips is']
      ]),
      mistake('n is the number of strips, not ordinates. 4 strips need 5 y-values. Writing h = (b − a)/5 with 5 ordinates is the most common error.'),
      exercise('Exercise A · Areas and the trapezium rule', [
        q('Find the area enclosed by y = x² − 4x and the x-axis.', '|∫₀⁴ (x² − 4x) dx| = 32/3'),
        q('Find the area enclosed by y = x² and y = x + 2.', '∫₋₁² (x + 2 − x²) dx = 9/2'),
        q('Find the area between y = eˣ, the axes and x = ln 4.', '[eˣ]₀^(ln 4) = 3'),
        q('Use the trapezium rule with 6 strips to estimate ∫₀³ x/√(x + 1) dx.', 'y = 0, 0.4082, 0.7071, 0.9487, 1.1547, 1.3363, 1.5; estimate = 0.25 × 10.6101 ≈ 2.6525', undefined, 'P'),
        q('Is your answer to Q4 an overestimate or underestimate? Explain.', 'Underestimate: the curve is concave, so chords lie below it (exact 8/3)', undefined, 'P'),
        q('Find the area enclosed between y = sin x and y = sin 2x for 0 ≤ x ≤ π/3.', '∫₀^(π/3) (sin 2x − sin x) dx = [−½cos 2x + cos x]₀^(π/3) = (¼ + ½) − (−½ + 1) = ¼', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('The table shows values of y = x/√(x + 1) for 0 ≤ x ≤ 3.\nx: 0, 0.5, 1, 1.5, 2, 2.5, 3\ny: 0, 0.4082, 0.7071, 0.9487, ___, 1.3363, 1.5\n(a) Complete the table, giving the value to 4 d.p. [1]\n(b) Use the trapezium rule with all the values to estimate ∫₀³ x/√(x + 1) dx. [3]\n(c) Use the substitution u = x + 1 to find the exact value of the integral. [4]\n(d) Find the percentage error in (b). [2]', 10,
        ['(a) 1.1547 (B1)', '(b) h = 0.5 (B1)', '(b) ½ × 0.5 × [0 + 1.5 + 2(0.4082 + 0.7071 + 0.9487 + 1.1547 + 1.3363)] (M1)', '(b) ≈ 2.6525 (A1)', '(c) dx = du, x = u − 1, limits 1 to 4 (M1)', '(c) ∫₁⁴ (u^(1/2) − u^(−1/2)) du (M1)', '(c) [(2/3)u^(3/2) − 2u^(1/2)]₁⁴ (A1)', '(c) = 8/3 (A1)', '(d) |8/3 − 2.6525|/(8/3) × 100 (M1)', '(d) ≈ 0.53% (A1)'],
        'In (b), check your bracket: the middle five ordinates add to 4.5550, times 2 is 9.1100, plus the ends gives 10.6100 (or 10.6101 with unrounded y-values).',
        ['y(2) = 2/√3 = 1.1547', 'Sum = 1.5 + 2 × 4.555 = 10.610; × 0.25 = 2.6525', 'u = x + 1: ∫₁⁴ (u − 1)/√u du = [(2/3)u^(3/2) − 2√u]₁⁴ = (16/3 − 4) − (2/3 − 2) = 8/3', 'Error = 0.0141/2.6667 = 0.53%']),
      exam('The curve y = x² − 2x + 3 and the line y = x + 3 meet at A and B.\n(a) Find the coordinates of A and B. [2]\n(b) Find the area of the region enclosed by the curve and the line. [4]', 6,
        ['(a) x² − 3x = 0, x = 0 or 3 (M1)', '(a) A(0, 3), B(3, 6) (A1)', '(b) ∫₀³ [(x + 3) − (x² − 2x + 3)] dx = ∫₀³ (3x − x²) dx (M1 A1)', '(b) [3x²/2 − x³/3]₀³ (M1)', '(b) = 27/2 − 9 = 9/2 (A1)'],
        undefined,
        ['x² − 2x + 3 = x + 3 ⇒ x(x − 3) = 0', 'Line − curve = 3x − x²', '[3x²/2 − x³/3]₀³ = 13.5 − 9 = 4.5']),
      stretch('How fast does the trapezium error shrink?', [
        p('Halving h roughly quarters the error: the error is proportional to h² (for a smooth curve). For ∫₁³ ln x dx, 4 strips gave an error of 0.0137; with 8 strips it is about 0.0035. This is why doubling the number of strips is such an effective improvement, and why Simpson\'s rule (beyond A level), which fits parabolas instead of straight lines, does even better.')
      ]),
      link('PMT\'s Pure Year 2 chapter 11 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['∫ₐᵇ y dx is signed area: below the axis counts negative, so split at the roots for total area', 'Between curves: ∫ (top − bottom) dx between the intersections; no splitting at the x-axis', 'Trapezium rule: ½h[ends + 2 × middles], h = (b − a)/n, n strips need n + 1 ordinates', 'Convex curve: overestimate; concave: underestimate; more strips improves it', 'Percentage error = |exact − estimate|/exact × 100'],
    checks: [mcq('lc-mit-1', T, 2, 'For 5 strips from x = 0 to x = 2, h = ?', ['0.4', '0.5', '0.333', '2.5'], 'h = (2 − 0)/5.')],
    quiz: [
      mcq('lq-mit-1', T, 1, 'How many ordinates (y-values) do 6 strips need?', ['7', '6', '5', '12'], 'One more than the strips.'),
      mcq('lq-mit-2', T, 2, 'The trapezium rule is used on a curve with f″(x) > 0. The estimate is…', ['an overestimate', 'an underestimate', 'exact', 'impossible to say'], 'Convex: chords lie above the curve.'),
      num('lq-mit-3', T, 2, 'Area enclosed by y = x² and y = 2x + 3?', 10.667, 0.002, '∫₋₁³ (2x + 3 − x²) dx = 32/3.'),
      num('lq-mit-4', T, 3, 'Total area between y = x³ − x and the x-axis from −1 to 1?', 0.5, 0.001, '¼ + ¼; one integral would give 0.'),
      short('lq-mit-5', T, 3, 'Use the trapezium rule with 2 strips to estimate ∫₀² x² dx and say if it is an over- or underestimate.', ['h = 1, y = 0, 1, 4', '½ × 1 × [0 + 4 + 2] = 3', 'Overestimate (exact 8/3): y = x² is convex'], 'Show h and the bracket.', 3)
    ]
  },

  {
    id: 'l-mint-de', topicId: T, subject: 'maths', title: 'Deep dive: differential equations and modelling', minutes: 85, mode: 'revise',
    intro: 'Solving first order differential equations by separating the variables, finding general and particular solutions, and building and interpreting models from words: growth and decay, Newton\'s law of cooling, a leaking tank and limited (logistic) growth. Every step says why it is allowed and every model is checked against what it predicts.',
    blocks: [
      spec(
        'Solve simple first order differential equations with separable variables; find particular solutions (Pure 8.9)',
        'Interpret the solution of a differential equation in the context of a problem, including identifying limitations of the solution (Pure 8.10)',
        'Construct simple differential equations in pure mathematics and in context (Pure 7.6)'
      ),
      keyterms([
        ['Differential equation', 'An equation involving a derivative, e.g. dy/dx = 2xy.'],
        ['Separable', 'Can be written as dy/dx = f(x)g(y), so all the y\'s go on one side and all the x\'s on the other.'],
        ['General solution', 'Contains an arbitrary constant: a family of curves.'],
        ['Particular solution', 'The one curve that passes through a given point (the initial condition).']
      ]),
      prior(['∫ 1/y dy', 'ln|y| + c'], ['Make y the subject: ln y = 2x + c', 'y = Ae^(2x), with A = e^c'], ['Split 1/(P(10 − P))', '(1/10)(1/P + 1/(10 − P))']),

      h('Skill 1: separating the variables'),
      f('dy/dx = f(x)g(y)  ⟹  ∫ 1/g(y) dy = ∫ f(x) dx', 'Separation of variables'),
      p('**Why this is allowed:** dividing by g(y) gives (1/g(y)) dy/dx = f(x). Integrate both sides with respect to x. By the chain rule (the same fact behind substitution), ∫ (1/g(y))(dy/dx) dx = ∫ 1/g(y) dy. So the "move dy and dx around" shorthand is a chain rule step, not algebra on fractions.'),
      p('**Only one constant:** each side would get its own constant, but c₁ − c₂ is just another constant, so write + c on one side only (the x side, by convention).'),
      ex('Example 1.1', 'Find the particular solution of dy/dx = 2xy, given y = 3 when x = 0.',
        ['Separate: ∫ (1/y) dy = ∫ 2x dx', 'ln|y| = x² + c', 'Make y the subject: y = e^(x² + c) = e^c × e^(x²) = Ae^(x²), where A = e^c', 'Why A: e^c is just a positive constant; writing A keeps it tidy', 'x = 0, y = 3: 3 = A'],
        'y = 3e^(x²)'),
      ex('Example 1.2: with partial fractions', 'Solve dy/dx = y/(x(x + 1)), x > 0, given y = 2 when x = 1. Give y in terms of x.',
        ['Separate: ∫ (1/y) dy = ∫ 1/(x(x + 1)) dx', 'Partial fractions: 1/(x(x + 1)) = 1/x − 1/(x + 1)', 'ln y = ln x − ln(x + 1) + c', 'Write c as ln A: ln y = ln(Ax/(x + 1))', 'Why ln A: it lets you combine all the logs into one and then drop the ln', 'y = Ax/(x + 1); x = 1, y = 2: 2 = A/2, A = 4'],
        'y = 4x/(x + 1)'),
      ex('Example 1.3: an implicit answer', 'Find the general solution of dy/dx = cos x / y.',
        ['∫ y dy = ∫ cos x dx', '½y² = sin x + c', 'Multiply by 2 and rename 2c as C: y² = 2 sin x + C', 'Unless asked, leave it as y² = …; taking the root needs ±'],
        'y² = 2 sin x + C'),
      mistake('ln y = x² + c does NOT give y = e^(x²) + c. The constant is inside the exponent: y = e^(x² + c) = Ae^(x²). Adding c after exponentiating is the most common lost mark.'),
      tryIt(mcq('lmid-1', T, 2, 'The general solution of dy/dx = 3y is…', ['y = Ae^(3x)', 'y = e^(3x) + c', 'y = 3e^x + c', 'y = Ae^(x/3)'], 'ln y = 3x + c, so y = e^c e^(3x).')),

      h('Skill 2: forming differential equations from words'),
      table(['Words', 'Translation'], [
        ['"the rate of change of N"', 'dN/dt'],
        ['"is proportional to N"', '= kN (k > 0 for growth)'],
        ['"decreases at a rate proportional to…"', '= −k × … (k > 0, minus sign for decreasing)'],
        ['"proportional to the square root of h"', 'k√h'],
        ['"inversely proportional to V"', 'k/V'],
        ['"the difference between θ and 20"', '(θ − 20)']
      ]),
      watch('Always state that k is a positive constant. If the quantity decreases, put the minus sign in the equation explicitly and keep k positive.'),
      diagram(coolingCurve, 'Newton\'s law of cooling: the temperature approaches room temperature, falling fastest at the start.'),
      ex('Example 2.1: Newton\'s law of cooling', 'A cup of tea at 90 °C cools in a room at 20 °C. The rate of cooling is proportional to the difference between its temperature θ and 20. After 5 minutes it is 60 °C. (a) Form and solve the differential equation. (b) Find how long it takes to reach 30 °C.',
        ['(a) dθ/dt = −k(θ − 20), k > 0', '∫ 1/(θ − 20) dθ = ∫ −k dt ⇒ ln(θ − 20) = −kt + c (θ > 20, so no modulus needed)', 'θ − 20 = Ae^(−kt); t = 0, θ = 90: A = 70', 't = 5, θ = 60: 40 = 70e^(−5k), e^(−5k) = 4/7, k = (1/5) ln(7/4) ≈ 0.1119', '(b) 10 = 70e^(−kt) ⇒ e^(−kt) = 1/7 ⇒ t = ln 7/k', 't = 5 ln 7/ln(7/4) ≈ 17.4 minutes'],
        'θ = 20 + 70e^(−0.112t); about 17.4 minutes'),
      ex('Example 2.2: a leaking tank', 'Water leaks from a tank so that the depth h m satisfies dh/dt = −k√h. Initially h = 16, and after 10 hours h = 9. Find when the tank is empty.',
        ['∫ h^(−1/2) dh = ∫ −k dt ⇒ 2√h = −kt + c', 't = 0, h = 16: 8 = c', 't = 10, h = 9: 6 = −10k + 8, k = 0.2', 'Empty when h = 0: 0 = −0.2t + 8'],
        't = 40 hours'),
      p('**Model check:** after 40 hours the equation gives 2√h < 0, which is impossible, so the model only applies for 0 ≤ t ≤ 40. Questions often ask for exactly this kind of limitation.'),

      h('Skill 3: limited growth (logistic model)'),
      diagram(logisticCurve, 'Logistic growth: almost exponential while P is small, levelling off at the limit.'),
      ex('Example 3.1', 'A population P (thousands) satisfies dP/dt = (1/20)P(10 − P), with P = 2 when t = 0. (a) Show that P = 10/(1 + 4e^(−t/2)). (b) Find the time when P = 8. (c) State the long-term population.',
        ['(a) ∫ 1/(P(10 − P)) dP = ∫ (1/20) dt', 'Partial fractions: 1/(P(10 − P)) = (1/10)[1/P + 1/(10 − P)]', '(1/10)[ln P − ln(10 − P)] = t/20 + c', 'Multiply by 10: ln(P/(10 − P)) = t/2 + C', 'P/(10 − P) = Ae^(t/2); t = 0: 2/8 = A = ¼', 'P = ¼e^(t/2)(10 − P) ⇒ P(1 + ¼e^(t/2)) = (10/4)e^(t/2) ⇒ P = 10e^(t/2)/(4 + e^(t/2))', 'Divide top and bottom by e^(t/2): P = 10/(1 + 4e^(−t/2)) ✓', '(b) 8 = 10/(1 + 4e^(−t/2)) ⇒ 1 + 4e^(−t/2) = 1.25 ⇒ e^(−t/2) = 1/16', 't = 2 ln 16 = 8 ln 2 ≈ 5.55', '(c) As t → ∞, e^(−t/2) → 0, so P → 10'],
        't = 8 ln 2 ≈ 5.55; long-term 10 thousand'),
      mistake('∫ 1/(10 − P) dP = −ln|10 − P|, not +ln. The derivative of the inside (10 − P) is −1. This sign slip makes the final answer impossible to rearrange.'),
      exercise('Exercise A · Differential equations', [
        q('Find the general solution of dy/dx = x²y.', 'y = Ae^(x³/3)'),
        q('Solve dy/dx = e^(x − y), given y = 0 when x = 0.', 'eʸ = eˣ + c, c = 0, so y = x'),
        q('Solve dy/dx = 2y/x, x > 0, given y = 3 when x = 1.', 'ln y = 2 ln x + c ⇒ y = Ax², A = 3: y = 3x²', undefined, 'P'),
        q('A quantity N decays at a rate proportional to N. It halves every 6 hours. Find k and the time to fall to 10% of its original value.', 'k = ln 2/6 ≈ 0.1155; t = ln 10/k ≈ 19.9 hours', undefined, 'P'),
        q('Solve dy/dx = y tan x, given y = 2 when x = 0.', 'ln y = ln|sec x| + c ⇒ y = 2 sec x', undefined, 'P'),
        q('Solve dx/dt = x(4 − x)/8 with x = 1 at t = 0, giving x in terms of t.', 'ln(x/(4 − x)) = t/2 + ln(1/3) ⇒ x = 4/(1 + 3e^(−t/2))', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('Water flows into a tank at a constant rate and leaks out at a rate proportional to the depth. The depth h m after t minutes satisfies\ndh/dt = 0.2 − 0.04h, with h = 0 when t = 0.\n(a) Show that h = 5(1 − e^(−0.04t)). [5]\n(b) Find the time taken for the depth to reach 4 m. [2]\n(c) State the depth that the water approaches in the long term. [1]', 8,
        ['(a) Separate: ∫ 1/(0.2 − 0.04h) dh = ∫ dt (M1)', '(a) −25 ln|0.2 − 0.04h| = t + c (M1 A1)', '(a) t = 0, h = 0: c = −25 ln 0.2 (M1)', '(a) Rearrange: 0.2 − 0.04h = 0.2e^(−0.04t) ⇒ h = 5(1 − e^(−0.04t)) (A1*)', '(b) 4 = 5(1 − e^(−0.04t)) ⇒ e^(−0.04t) = 0.2 (M1)', '(b) t = 25 ln 5 ≈ 40.2 minutes (A1)', '(c) 5 m (B1)'],
        'The −25 comes from ∫ 1/(0.2 − 0.04h) dh = (1/−0.04) ln|0.2 − 0.04h|: the inside has derivative −0.04, so divide by it.',
        ['∫ dh/(0.2 − 0.04h) = −25 ln|0.2 − 0.04h|', 'So −25 ln(0.2 − 0.04h) = t − 25 ln 0.2', 'ln[(0.2 − 0.04h)/0.2] = −0.04t ⇒ 1 − 0.2h = e^(−0.04t)', 'h = 5(1 − e^(−0.04t))', 'h = 4: e^(−0.04t) = 0.2, t = 25 ln 5 ≈ 40.2', 'As t → ∞, h → 5']),
      exam('(a) Find the general solution of dy/dx = (y + 1)/(x(x + 2)), x > 0. [5]\n(b) Find the particular solution with y = 1 when x = 2, giving y in terms of x. [2]', 7,
        ['(a) ∫ 1/(y + 1) dy = ∫ 1/(x(x + 2)) dx (M1)', '(a) 1/(x(x + 2)) = ½/x − ½/(x + 2) (M1 A1)', '(a) ln|y + 1| = ½ ln x − ½ ln(x + 2) + c (A1)', '(a) y + 1 = A√(x/(x + 2)) (A1)', '(b) x = 2, y = 1: 2 = A√(½), A = 2√2 (M1)', '(b) y = 2√2 √(x/(x + 2)) − 1 = √(8x/(x + 2)) − 1 (A1)'],
        undefined,
        ['Partial fractions: ½(1/x − 1/(x + 2))', 'ln(y + 1) = ½ ln(x/(x + 2)) + ln A', 'y + 1 = A(x/(x + 2))^(1/2)', 'At (2, 1): 2 = A/√2, A = 2√2', 'y = √(8x/(x + 2)) − 1']),
      stretch('Why the logistic curve is steepest at half the limit', [
        p('The growth rate is dP/dt = (1/20)P(10 − P), a quadratic in P with roots 0 and 10. It is largest halfway between them, at P = 5. So the population grows fastest when it is at half its limit, which happens at t = 2 ln 4 ≈ 2.77 here. Models like this are used for the spread of a rumour or an infection, where the rate depends on both the number who have it and the number who do not.')
      ]),
      link('PMT\'s Pure Year 2 chapter 11 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Separable: ∫ 1/g(y) dy = ∫ f(x) dx, with one constant on the x side', 'Write c as ln A when the other terms are logs; ln y = f(x) + c gives y = Ae^(f(x))', 'Use the initial condition to find the particular solution', 'Words to equations: "proportional to" means × k; decreasing means a minus sign; state k > 0', 'Interpret: limits as t → ∞, when the model breaks down, and whether the answer makes sense'],
    checks: [mcq('lc-mid-1', T, 2, 'Separate the variables in dy/dx = xy².', ['∫ y⁻² dy = ∫ x dx', '∫ y² dy = ∫ x dx', '∫ dy = ∫ xy² dx', '∫ x dy = ∫ y² dx'], 'Divide by y² to get the y\'s on the left.')],
    quiz: [
      mcq('lq-mid-1', T, 1, 'The solution of dy/dx = y with y = 5 at x = 0 is…', ['y = 5eˣ', 'y = eˣ + 5', 'y = e^(5x)', 'y = 5x'], 'y = Aeˣ, A = 5.'),
      mcq('lq-mid-2', T, 2, '"The rate at which V decreases is proportional to √V" means…', ['dV/dt = −k√V', 'dV/dt = k√V', 'dV/dt = −kV²', 'V = −k√t'], 'Decreasing: minus sign with k > 0.'),
      num('lq-mid-3', T, 2, 'A tank\'s depth satisfies 2√h = 8 − 0.2t (t in hours). When is it empty?', 40, 0.01, '0 = 8 − 0.2t.'),
      num('lq-mid-4', T, 3, 'P = 10/(1 + 4e^(−t/2)). Find t when P = 8, to 2 d.p.', 5.55, 0.01, 'e^(−t/2) = 1/16, t = 8 ln 2.'),
      short('lq-mid-5', T, 3, 'Solve dy/dx = 2xy given y = 3 when x = 0.', ['∫ (1/y) dy = ∫ 2x dx', 'ln y = x² + c', 'y = 3e^(x²)'], 'Keep the constant inside the exponent.', 3)
    ]
  }
]
