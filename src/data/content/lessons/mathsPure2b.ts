import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, circle, col, line, path, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 2 chapters 10 (numerical methods) and 12 (vectors in 3D), revision style in the
// l-mrev-parametric format. Every iteration and value checked in Python.

const T10 = 'maths-pure2-10', T12 = 'maths-pure2-12'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })

function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const ax = xmin <= 0 && xmax >= 0 ? 0 : xmin, ay = ymin <= 0 && ymax >= 0 ? 0 : ymin
  const axes = arrow(X(xmin), Y(ay), X(xmax) + 8, Y(ay), { width: 1.2, opacity: 0.6 }) + arrow(X(ax), Y(ymin), X(ax), Y(ymax) - 8, { width: 1.2, opacity: 0.6 })
  const curve = (fn: (x: number) => number, a: number, b: number, c: string = col.blue, dash?: string) => {
    let d = '', pen = false
    for (let i = 0; i <= 300; i++) {
      const x = a + ((b - a) * i) / 300, y = fn(x)
      if (!isFinite(y) || y > ymax || y < ymin) { pen = false; continue }
      d += `${pen ? ' L' : ' M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; pen = true
    }
    return path(d.trim(), { color: c, dash, width: 2 })
  }
  return { X, Y, axes, curve }
}

const fx = (x: number) => x ** 3 - 3 * x - 5

const signPic = (() => {
  const F = frame(40, 20, 260, 190, -2.2, 3.2, -10, 15)
  const G = frame(360, 20, 260, 190, 0, 4, -6, 6)
  return svg(660, 236, [
    F.axes, F.curve(fx, -2.2, 3.2),
    dot(F.X(2), F.Y(-3), col.rose), dot(F.X(3), F.Y(13), col.green), dot(F.X(2.279), F.Y(0)),
    lbl(F.X(2) - 6, F.Y(-3) + 4, 'f(2) = −3', col.rose, 'end', 10), lbl(F.X(3) - 6, F.Y(13) + 4, 'f(3) = 13', col.green, 'end', 10),
    lbl(F.X(2.279) + 6, F.Y(0) + 16, 'α ≈ 2.279', col.gold, 'start', 10),
    lbl(170, 230, 'Sign change and f continuous: a root lies between 2 and 3', undefined, 'middle', 10),
    G.axes, G.curve(x => 1 / (x - 2), 0, 4, col.purple),
    line(G.X(2), 20, G.X(2), 210, { dash: '3 4', opacity: 0.5 }),
    dot(G.X(1), G.Y(-1), col.rose), dot(G.X(3), G.Y(1), col.green),
    lbl(G.X(3) + 6, G.Y(1) - 6, 'y = 1/(x − 2)', col.purple, 'start', 10),
    lbl(490, 230, 'Sign change but no root: asymptote at x = 2', undefined, 'middle', 10)
  ].join(''))
})()

const cobwebPic = (() => {
  const F = frame(50, 15, 300, 210, 1.9, 2.4, 1.9, 2.4)
  const g = (x: number) => Math.cbrt(3 * x + 5)
  const xs = [2]
  for (let i = 0; i < 5; i++) xs.push(g(xs[xs.length - 1]))
  let d = `M ${F.X(2)} ${F.Y(1.9)}`
  for (let i = 0; i < 5; i++) d += ` L ${F.X(xs[i])} ${F.Y(xs[i + 1])} L ${F.X(xs[i + 1])} ${F.Y(xs[i + 1])}`
  return svg(660, 240, [
    F.curve(x => x, 1.9, 2.4, 'currentColor', '4 4'), F.curve(g, 1.9, 2.4, col.blue),
    line(F.X(1.9), F.Y(1.9), F.X(2.4), F.Y(1.9), { opacity: 0.5 }), line(F.X(1.9), F.Y(1.9), F.X(1.9), F.Y(2.4), { opacity: 0.5 }),
    path(d, { color: col.gold }),
    dot(F.X(2.279), F.Y(2.279)),
    lbl(F.X(2.0), F.Y(1.9) + 14, 'x₀ = 2', col.gold, 'middle', 10),
    lbl(F.X(2.38), F.Y(2.38) - 8, 'y = x', undefined, 'end', 10), lbl(F.X(1.97), F.Y(g(1.97)) - 10, 'y = ∛(3x + 5)', col.blue, 'start', 10),
    lbl(390, 50, 'Staircase diagram', col.gold, 'start', 11.5),
    lbl(390, 76, 'Up to the curve (apply g),', undefined, 'start', 10.5), lbl(390, 92, 'across to y = x (new x),', undefined, 'start', 10.5), lbl(390, 108, 'repeat.', undefined, 'start', 10.5),
    lbl(390, 140, 'Converges because the curve is', undefined, 'start', 10.5), lbl(390, 156, 'flatter than y = x near the root:', undefined, 'start', 10.5), lbl(390, 172, '|g\'(α)| = 0.19 < 1', col.green, 'start', 10.5),
    lbl(390, 204, 'Cobweb (spiral) if g\'(α) < 0;', undefined, 'start', 10), lbl(390, 218, 'staircase if g\'(α) > 0.', undefined, 'start', 10)
  ].join(''))
})()

const newtonPic = (() => {
  const F = frame(50, 15, 320, 210, 1.8, 3.1, -4, 14)
  const t = (x: number) => fx(2.3333) + (3 * 2.3333 ** 2 - 3) * (x - 2.3333)
  return svg(660, 240, [
    F.axes, F.curve(fx, 1.8, 3.1),
    F.curve(x => -3 + 9 * (x - 2), 1.8, 2.6, col.rose, '5 4'), F.curve(t, 2.0, 2.7, col.purple, '5 4'),
    dot(F.X(2), F.Y(-3), col.rose), dot(F.X(2.3333), F.Y(0), col.purple), dot(F.X(2.3333), F.Y(fx(2.3333)), col.purple),
    line(F.X(2.3333), F.Y(0), F.X(2.3333), F.Y(fx(2.3333)), { dash: '2 3', opacity: 0.6 }),
    dot(F.X(2.2806), F.Y(0), col.green),
    lbl(F.X(2) - 4, F.Y(-3) + 16, 'x₀ = 2', col.rose, 'end', 10), lbl(F.X(2.3333) + 6, F.Y(0) + 16, 'x₁ = 2.333', col.purple, 'start', 10),
    lbl(F.X(2.2806) - 6, F.Y(0) + 16, 'x₂', col.green, 'end', 10),
    lbl(400, 50, 'Newton–Raphson', col.gold, 'start', 11.5),
    lbl(400, 76, 'Follow the tangent at xₙ', undefined, 'start', 10.5), lbl(400, 92, 'down to the x-axis: that', undefined, 'start', 10.5), lbl(400, 108, 'crossing is xₙ₊₁.', undefined, 'start', 10.5),
    lbl(400, 140, 'xₙ₊₁ = xₙ − f(xₙ) / f\'(xₙ)', col.gold, 'start', 11.5),
    lbl(400, 172, 'Fails if f\'(xₙ) = 0 (flat', undefined, 'start', 10), lbl(400, 186, 'tangent never meets the axis)', undefined, 'start', 10), lbl(400, 200, 'or if x₀ is near a turning point.', undefined, 'start', 10)
  ].join(''))
})()

const axes3d = (() => {
  const O = [180, 150], P = (x: number, y: number, z: number) => [O[0] + x * 28 - y * 16, O[1] + y * 10 - z * 22]
  const pt = (a: number[]) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`
  const A = P(1, 2, 3), B = P(4, -2, 5)
  const out: string[] = []
  out.push(arrow(O[0], O[1], P(6, 0, 0)[0], P(6, 0, 0)[1], { width: 1.2, opacity: 0.6 }), lbl(P(6, 0, 0)[0] + 6, P(6, 0, 0)[1] + 4, 'x', undefined, 'start', 11))
  out.push(arrow(O[0], O[1], P(0, 5, 0)[0], P(0, 5, 0)[1], { width: 1.2, opacity: 0.6 }), lbl(P(0, 5, 0)[0] - 6, P(0, 5, 0)[1] + 4, 'y', undefined, 'end', 11))
  out.push(arrow(O[0], O[1], P(0, 0, 6)[0], P(0, 0, 6)[1], { width: 1.2, opacity: 0.6 }), lbl(P(0, 0, 6)[0], P(0, 0, 6)[1] - 6, 'z', undefined, 'middle', 11))
  const foot = P(1, 2, 0)
  out.push(path(`M ${pt(O)} L ${pt(P(1, 0, 0))} L ${pt(foot)} L ${pt(P(0, 2, 0))} Z`, { color: col.faint, dash: '2 3' }))
  out.push(line(foot[0], foot[1], A[0], A[1], { dash: '3 3', opacity: 0.6 }))
  out.push(arrow(O[0], O[1], A[0], A[1], { color: col.blue }), dot(A[0], A[1], col.blue), lbl(A[0] - 8, A[1] - 4, 'A(1, 2, 3)', col.blue, 'end', 10.5))
  out.push(arrow(A[0], A[1], B[0], B[1], { color: col.gold, width: 2 }), dot(B[0], B[1], col.purple), lbl(B[0] + 6, B[1] - 4, 'B(4, −2, 5)', col.purple, 'start', 10.5))
  out.push(lbl(400, 40, 'a = i + 2j + 3k', col.blue, 'start', 11), lbl(400, 62, 'AB = b − a = 3i − 4j + 2k', col.gold, 'start', 11))
  out.push(lbl(400, 92, '|AB| = √(3² + 4² + 2²) = √29', undefined, 'start', 10.5))
  out.push(lbl(400, 122, 'Angle with the x-axis:', undefined, 'start', 10.5), lbl(400, 140, 'cos θₓ = 3/√29, θₓ = 56.1°', undefined, 'start', 10.5))
  out.push(lbl(400, 176, 'i, j, k: unit vectors along', undefined, 'start', 10), lbl(400, 190, 'the x, y and z axes', undefined, 'start', 10))
  return svg(660, 220, out.join(''))
})()

export const mathsPure2bLessons: Lesson[] = [
  {
    id: 'l-mrev-numerical', topicId: T10, subject: 'maths', title: 'Numerical methods: sign change, iteration and Newton–Raphson', minutes: 75, mode: 'revise',
    intro: 'Pure Year 2 chapter 10. Many equations cannot be solved exactly, so we find roots numerically. This lesson covers locating roots by a change of sign (and when it fails), fixed-point iteration xₙ₊₁ = g(xₙ) with staircase and cobweb diagrams, the Newton–Raphson method, and using numerical methods in context. The trapezium rule is in the integration lessons.',
    blocks: [
      spec(
        'Locate roots of f(x) = 0 by considering changes of sign of f(x) in an interval of x on which f(x) is sufficiently well-behaved; understand how change of sign methods can fail (Pure 9.1)',
        'Solve equations approximately using simple iterative methods; be able to draw associated cobweb and staircase diagrams (Pure 9.2)',
        'Solve equations using the Newton–Raphson method and other recurrence relations of the form xₙ₊₁ = g(xₙ); understand how such methods can fail (Pure 9.2)',
        'Use numerical methods to solve problems in context (Pure 9.4)'
      ),
      keyterms([['Root', 'A value α with f(α) = 0; where y = f(x) crosses (or touches) the x-axis.'], ['Continuous', 'No breaks or jumps in the graph over the interval.'], ['Iteration', 'Repeatedly applying a formula xₙ₊₁ = g(xₙ) to get closer to a root.'], ['Converge', 'The values xₙ approach a single limit.'], ['Newton–Raphson', 'xₙ₊₁ = xₙ − f(xₙ)/f\'(xₙ), using tangents to approach a root.']]),
      prior(['f(x) = x³ − 3x − 5: find f(2)', '−3'], ['Differentiate x³ − 3x − 5', '3x² − 3'], ['Rearrange x³ = 3x + 5 to x = …', 'x = ∛(3x + 5)']),
      h('Skill 1: locating roots by sign change'),
      diagram(signPic, 'A sign change locates a root (left), but only if the function is continuous (right).'),
      p('**Why a sign change works:** if f is continuous on [a, b] and f(a) and f(b) have opposite signs, the graph must cross the x-axis somewhere between them, because it cannot jump from below to above without passing through zero.'),
      ex('Example 1.1', 'Show that f(x) = x³ − 3x − 5 has a root α in [2, 3], and show that α = 2.279 to 3 d.p.',
        ['f(2) = −3 < 0 and f(3) = 13 > 0; f is a polynomial, so continuous; sign change ⇒ root in [2, 3]', 'To show α = 2.279 (3 d.p.), test the bounds 2.2785 and 2.2795', 'f(2.2785) = −0.0065 < 0, f(2.2795) = 0.0061 > 0', 'Sign change, so 2.2785 < α < 2.2795, so α = 2.279 to 3 d.p.'],
        'Root in [2, 3]; α = 2.279 (3 d.p.)'),
      mistake('To show a root is 2.279 to 3 d.p., test 2.2785 and 2.2795 (the rounding bounds), not 2.278 and 2.280. And always finish with a conclusion sentence: "sign change, f continuous, so root lies in…".'),
      table(['How sign change fails', 'Why', 'Example'], [
        ['Repeated root (graph touches the axis)', 'No sign change even though a root exists', 'f(x) = (x − 1)² on [0, 2]'],
        ['Several roots close together', 'An even number of roots in the interval cancel out the sign change', 'Two roots in [a, b] give f(a), f(b) the same sign'],
        ['Asymptote / discontinuity', 'A sign change without any root', 'f(x) = 1/(x − 2) on [1, 3]']
      ]),
      tryIt(mcq('lpnum-1', T10, 2, 'f(x) = 1/(x − 2) changes sign on [1, 3]. This shows…', ['nothing, because f is not continuous on [1, 3]', 'a root at x = 2', 'two roots', 'a repeated root'], 'There is an asymptote at x = 2.')),
      h('Skill 2: fixed-point iteration'),
      p('Rearrange f(x) = 0 into the form x = g(x). Then the iteration xₙ₊₁ = g(xₙ) may converge to the root α, where α = g(α). Different rearrangements of the same equation can behave very differently.'),
      ex('Example 2.1', 'Use xₙ₊₁ = ∛(3xₙ + 5) with x₀ = 2 to find x₁, x₂, x₃ to 4 d.p.',
        ['x₁ = ∛(11) = 2.2240', 'x₂ = ∛(3 × 2.2240 + 5) = 2.2684', 'x₃ = 2.2770', '(Further: 2.2786, 2.2789, 2.2790: converging to 2.279)'],
        'x₁ = 2.2240, x₂ = 2.2684, x₃ = 2.2770'),
      diagram(cobwebPic, 'The staircase diagram for xₙ₊₁ = ∛(3xₙ + 5).'),
      p('**Why some iterations converge and others diverge:** near the root, the error is multiplied by roughly g\'(α) at each step. If |g\'(α)| < 1, errors shrink and the iteration converges; if |g\'(α)| > 1, they grow. Here g(x) = (3x + 5)^(1/3) and g\'(2.279) ≈ 0.19, so it converges quickly.'),
      ex('Example 2.2: a rearrangement that fails', 'The same equation rearranged as x = (x³ − 5)/3. Try x₀ = 2.',
        ['x₁ = (8 − 5)/3 = 1.0', 'x₂ = (1 − 5)/3 = −1.3333', 'x₃ = −2.4568, moving away from 2.279', 'g\'(x) = x², and g\'(2.279) ≈ 5.2 > 1'],
        'Diverges'),
      tip('In the exam, iterations are always done on a calculator using ANS: type 2, press =, then type the formula with ANS in place of x and press = repeatedly. Write down each value to the accuracy asked.'),
      h('Skill 3: Newton–Raphson'),
      f('xₙ₊₁ = xₙ − f(xₙ) / f\'(xₙ)'),
      diagram(newtonPic, 'Each tangent meets the x-axis closer to the root.'),
      p('**Where the formula comes from:** the tangent at (xₙ, f(xₙ)) has gradient f\'(xₙ). It crosses the x-axis after a horizontal distance of f(xₙ)/f\'(xₙ) (rise over gradient). Subtracting this from xₙ gives the next estimate. Near a simple root it converges very fast: the number of correct decimal places roughly doubles each step.'),
      ex('Example 3.1', 'Use Newton–Raphson with x₀ = 2 to find the root of x³ − 3x − 5 = 0 to 5 d.p.',
        ['f\'(x) = 3x² − 3', 'x₁ = 2 − (−3)/9 = 2.33333', 'x₂ = 2.33333 − f(2.33333)/f\'(2.33333) = 2.28056', 'x₃ = 2.27902, x₄ = 2.27902'],
        'α = 2.27902'),
      ex('Example 3.2', 'Find the root of eˣ + x − 3 = 0 near x = 0.8 to 3 d.p., and verify it.',
        ['f\'(x) = eˣ + 1', 'x₁ = 0.8 − 0.02554/3.2255 = 0.79208', 'x₂ = 0.79206', 'Check: f(0.7915) = −0.0018 < 0, f(0.7925) = 0.0014 > 0, sign change'],
        'x = 0.792 (3 d.p.)'),
      mistake('Newton–Raphson fails if f\'(x₀) = 0: the tangent is horizontal and never meets the x-axis (division by zero). Starting near a turning point gives a huge, unreliable jump.'),
      tryIt(num('lpnum-2', T10, 2, 'Newton–Raphson on x² − 5 = 0 with x₀ = 2: find x₁.', 2.25, 0, 'x₁ = 2 − (4 − 5)/4.')),
      h('Skill 4: in context'),
      p('Modelling questions often give an equation such as the time when two quantities are equal, or when a population reaches a level. Typical steps: show a root lies in an interval by sign change, use the given iteration or Newton–Raphson, then interpret the answer in the context (units, sensible range) and comment on limitations of the model.'),
      watch('Search "Newton-Raphson Edexcel A level" and "cobweb staircase diagram iteration" for worked videos.'),
      exercise('Exercise · Numerical methods', [
        q('Show that x³ + x − 1 = 0 has a root between 0.6 and 0.7.', 'f(0.6) = −0.184, f(0.7) = 0.043; sign change and continuous'),
        q('Use xₙ₊₁ = 1/(xₙ² + 1) with x₀ = 0.7 to find x₁ and x₂ to 4 d.p.', 'x₁ = 0.6711, x₂ = 0.6895'),
        q('Apply Newton–Raphson once to x³ + x − 1 = 0 with x₀ = 0.7.', 'x₁ = 0.7 − 0.043/2.47 = 0.6826', undefined, 'P'),
        q('Explain why Newton–Raphson with x₀ = 1 fails for f(x) = x² − 2x − 3.', 'f\'(1) = 0, so the tangent is horizontal and the formula divides by zero', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('f(x) = x³ − 3x − 5.\n(a) Show that f(x) = 0 has a root α in the interval [2, 3]. [2]\n(b) Using x₀ = 2, apply the Newton–Raphson procedure twice to find an approximation to α, giving your answer to 3 d.p. [4]', 6,
        ['(a) f(2) = −3, f(3) = 13 (M1)', '(a) Sign change and f continuous, so a root in [2, 3] (A1)', '(b) f\'(x) = 3x² − 3 (B1)', '(b) x₁ = 2 − (−3)/9 = 2.333 (M1 A1)', '(b) x₂ = 2.281 (A1)']),
      exam('The equation x³ − 3x − 5 = 0 is rearranged to x = (x³ − 5)/3. Explain, with reference to a diagram, why the iteration xₙ₊₁ = (xₙ³ − 5)/3 does not converge to the root near 2.3. [2]', 2,
        ['The curve y = (x³ − 5)/3 is steeper than y = x near the root / gradient greater than 1 (B1)', 'So the staircase moves away from the root / diverges (B1)']),
      stretch('Order of convergence', [p('Fixed-point iteration is linear: the error shrinks by a constant factor (about 0.19 above) each step. Newton–Raphson is quadratic: the new error is roughly proportional to the square of the old one. Compare the errors in Examples 2.1 and 3.1: Newton reaches 5 d.p. in 3 steps; the iteration takes about 8. At a repeated root, Newton slows to linear convergence. Why?')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 10 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Sign change + continuous ⇒ root; test rounding bounds for accuracy', 'Fails for repeated roots, close roots, asymptotes', 'xₙ₊₁ = g(xₙ) converges if |g\'(α)| < 1; staircase or cobweb', 'Newton–Raphson: xₙ₊₁ = xₙ − f(xₙ)/f\'(xₙ); fails if f\'(xₙ) = 0', 'Always write a conclusion and interpret in context'],
    checks: [mcq('lc-pnum-1', T10, 2, 'To show α = 2.279 to 3 d.p., you evaluate f at…', ['2.2785 and 2.2795', '2.278 and 2.280', '2.27 and 2.28', '2.279 only'], 'The rounding bounds.')],
    quiz: [
      num('lq-pnum-1', T10, 2, 'x₁ from xₙ₊₁ = ∛(3xₙ + 5), x₀ = 2 (4 d.p.)?', 2.224, 0.0005, '∛11.'),
      num('lq-pnum-2', T10, 2, 'Newton–Raphson x₁ for x³ − 3x − 5 from x₀ = 2 (3 d.p.)?', 2.333, 0.0005, '2 + 3/9.'),
      mcq('lq-pnum-3', T10, 2, 'An iteration xₙ₊₁ = g(xₙ) converges near α when…', ['|g\'(α)| < 1', 'g\'(α) > 1', 'g(α) = 0', 'g is a polynomial'], 'Errors shrink.'),
      mcq('lq-pnum-4', T10, 2, 'A sign change method misses the root of (x − 1)² = 0 because…', ['the graph touches but does not cross the axis', 'there is an asymptote', 'the function is not continuous', 'the root is negative'], 'Repeated root.'),
      short('lq-pnum-5', T10, 3, 'Explain how the Newton–Raphson formula is derived from a tangent.', ['The tangent at xₙ has gradient f\'(xₙ)', 'It meets the x-axis a horizontal distance f(xₙ)/f\'(xₙ) from xₙ, giving xₙ₊₁ = xₙ − f(xₙ)/f\'(xₙ)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-vectors3d', topicId: T12, subject: 'maths', title: 'Vectors in 3D: magnitude, angles with axes, geometry and forces', minutes: 60, mode: 'revise',
    intro: 'Pure Year 2 chapter 12. Extending vectors to three dimensions with i, j and k: distance between points, magnitude and unit vectors, angles a vector makes with the axes, position vectors and geometric problems (parallel, collinear, finding unknowns, parallelograms and triangles), and vectors in mechanics. The scalar (dot) product is not on the A-level Pure spec.',
    blocks: [
      spec(
        'Use vectors in two dimensions and in three dimensions (Pure 10.1)',
        'Calculate the magnitude and direction of a vector and convert between component form and magnitude/direction form (Pure 10.2)',
        'Add vectors diagrammatically and perform the algebraic operations of vector addition and multiplication by scalars, and understand their geometrical interpretations (Pure 10.3)',
        'Understand and use position vectors; calculate the distance between two points represented by position vectors (Pure 10.4)',
        'Use vectors to solve problems in pure mathematics and in context, including forces (Pure 10.5)'
      ),
      keyterms([['i, j, k', 'Unit vectors in the x, y and z directions.'], ['Position vector', 'The vector from the origin to a point: A(1, 2, 3) has a = i + 2j + 3k.'], ['Magnitude', '|xi + yj + zk| = √(x² + y² + z²).'], ['Direction angles', 'The angles θₓ, θ_y, θ_z a vector makes with the positive x, y and z axes.'], ['Parallel vectors', 'One is a scalar multiple of the other.']]),
      prior(['|3i − 4j|', '5'], ['AB in terms of a and b', 'b − a'], ['Pythagoras in a cuboid 3 × 4 × 12', 'Diagonal 13']),
      h('Skill 1: magnitude and distance'),
      diagram(axes3d, 'A point in 3D and the vector between two points.'),
      f('|xi + yj + zk| = √(x² + y² + z²)        distance AB = |b − a|'),
      p('**Why there are three squares:** Pythagoras on the base gives the horizontal diagonal √(x² + y²). That diagonal and the height z form another right angle, so the full length is √(x² + y² + z²).'),
      ex('Example 1.1', 'A(1, 2, 3) and B(4, −2, 15). Find AB and the distance AB.',
        ['AB = b − a = 3i − 4j + 12k', '|AB| = √(9 + 16 + 144) = √169'],
        'AB = 3i − 4j + 12k; distance 13'),
      ex('Example 1.2: unit vector', 'Find the unit vector in the direction of 2i − j + 2k.',
        ['Magnitude: √(4 + 1 + 4) = 3', 'Divide by it'],
        '⅓(2i − j + 2k)'),
      tryIt(num('lpv3-1', T12, 1, '|2i + 3j − 6k| = ?', 7, 0, '√(4 + 9 + 36).')),
      h('Skill 2: angles with the axes'),
      f('cos θₓ = x / |a|      cos θ_y = y / |a|      cos θ_z = z / |a|'),
      p('**Why:** the vector, the x-axis and the perpendicular dropped from the tip to the x-axis form a right-angled triangle with hypotenuse |a| and adjacent side x. So cos θₓ = x/|a|, and a negative component gives an obtuse angle.'),
      ex('Example 2.1', 'Find the angles that 3i − 4j + 12k makes with each axis.',
        ['|a| = 13', 'θₓ = cos⁻¹(3/13) = 76.7°', 'θ_y = cos⁻¹(−4/13) = 107.9°', 'θ_z = cos⁻¹(12/13) = 22.6°'],
        '76.7°, 107.9°, 22.6°'),
      mistake('Do not use tan for angles with axes in 3D: the angle with the x-axis uses the whole magnitude in cos θₓ = x/|a|, because the other two components together form the opposite side.'),
      h('Skill 3: geometric problems'),
      table(['To show…', 'Show that…'], [
        ['AB is parallel to CD', 'AB = λCD for some scalar λ'],
        ['A, B, C are collinear', 'AB = λBC (parallel and sharing point B)'],
        ['ABCD is a parallelogram', 'AB = DC (and AD = BC)'],
        ['A triangle is isosceles / right-angled', 'Compare the three side lengths; use Pythagoras or the cosine rule']
      ]),
      ex('Example 3.1: parallelogram', 'A(1, 2, 3), B(4, −2, 15), C(5, 6, 7). Find D so that ABCD is a parallelogram.',
        ['In ABCD, AB = DC, so d = c − AB', 'd = (5, 6, 7) − (3, −4, 12)'],
        'D(2, 10, −5)'),
      ex('Example 3.2: angle in a triangle', 'For the same A, B, C, find angle BAC.',
        ['AB = 13, AC = |(4, 4, 4)| = √48 = 6.93, BC = |(1, 8, −8)| = √129 = 11.36', 'Cosine rule: cos A = (AB² + AC² − BC²)/(2 × AB × AC) = (169 + 48 − 129)/(2 × 13 × 6.93)'],
        '60.8°'),
      ex('Example 3.3: unknowns', 'a = 2i + pj − k and b = qi − 6j + 2k are parallel. Find p and q.',
        ['b = λa: compare k: 2 = −λ, so λ = −2', 'i: q = −2 × 2 = −4', 'j: −6 = −2p, p = 3'],
        'p = 3, q = −4'),
      tip('Equating coefficients works because i, j and k are independent: no combination of two of them can make the third. So if two vectors are equal, their i, j and k parts must each be equal.'),
      h('Skill 4: forces and mechanics'),
      ex('Example 4.1', 'Forces F₁ = (2i − j + 3k) N and F₂ = (i + 4j − k) N act on a 2 kg particle. Find the resultant force, its magnitude, and the acceleration.',
        ['R = F₁ + F₂ = 3i + 3j + 2k N', '|R| = √(9 + 9 + 4) = √22 = 4.69 N', 'a = R/m = 1.5i + 1.5j + k m s⁻², magnitude 2.35 m s⁻²'],
        'R = 3i + 3j + 2k, |R| = 4.69 N, |a| = 2.35 m s⁻²'),
      ex('Example 4.2: equilibrium', 'A particle is in equilibrium under F₁ = (3i − 2j + k), F₂ = (−i + 5j + ak) and F₃ = (bi − 3j − 4k). Find a and b.',
        ['Sum = 0', 'i: 3 − 1 + b = 0, b = −2', 'k: 1 + a − 4 = 0, a = 3', '(j check: −2 + 5 − 3 = 0 ✓)'],
        'a = 3, b = −2'),
      watch('Search "3D vectors Edexcel year 2 chapter 12" for worked examples.'),
      exercise('Exercise · Vectors in 3D', [
        q('Find the distance between P(2, −1, 4) and Q(5, 3, 4).', '5'),
        q('Find the angle 2i − j + 2k makes with the z-axis.', 'cos θ = 2/3, θ = 48.2°'),
        q('Show that A(1, 0, 2), B(3, 1, 5) and C(7, 3, 11) are collinear.', 'AB = (2, 1, 3), BC = (4, 2, 6) = 2AB, sharing B', undefined, 'P'),
        q('Points A(2, 1, 0), B(4, 5, 4), C(k, 3, 2). Triangle ABC is isosceles with AC = BC. Find k.', 'AC² = (k − 2)² + 4 + 4, BC² = (k − 4)² + 4 + 4 ⇒ k = 3', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Relative to a fixed origin O, A has position vector 2i + 3j − k and B has position vector 6i − j + k.\n(a) Find AB. [1]\n(b) Find |AB| in simplified surd form. [2]\n(c) Find the angle AB makes with the positive y-axis. [2]', 5,
        ['(a) 4i − 4j + 2k (B1)', '(b) √(16 + 16 + 4) = √36 = 6 (M1 A1)', '(c) cos θ = −4/6 (M1)', '(c) θ = 131.8° (A1)']),
      exam('The point M is the midpoint of AB, where A(1, 4, −2) and B(5, −2, 6). Find the position vector of M and the distance OM. [3]', 3,
        ['m = ½(a + b) = 3i + j + 2k (M1 A1)', 'OM = √(9 + 1 + 4) = √14 (A1)']),
      stretch('Dividing a line in a ratio', [p('P divides AB in the ratio 1 : 2 (so AP is one third of AB). Then p = a + ⅓(b − a) = ⅔a + ⅓b. In general, dividing AB in the ratio m : n gives p = (na + mb)/(m + n). For A(1, 2, 3) and B(4, −2, 15), find the point that divides AB in the ratio 1 : 2 and check its distance from A is 13/3.')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 12 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['|xi + yj + zk| = √(x² + y² + z²); AB = b − a', 'Unit vector = a/|a|', 'Angle with an axis: cos θ = component / magnitude', 'Parallel: scalar multiple; collinear: parallel and a shared point', 'Forces: add components; equilibrium means each component sums to zero'],
    checks: [mcq('lc-pv3-1', T12, 1, 'The magnitude of 3i − 4j + 12k is…', ['13', '11', '√11', '19'], '√169.')],
    quiz: [
      num('lq-pv3-1', T12, 1, 'Distance between A(1, 2, 3) and B(4, −2, 15)?', 13, 0, '|(3, −4, 12)|.'),
      num('lq-pv3-2', T12, 2, 'Angle (degrees, 1 d.p.) between 3i − 4j + 12k and the z-axis?', 22.6, 0.1, 'cos⁻¹(12/13).'),
      mcq('lq-pv3-3', T12, 2, 'ABCD is a parallelogram with A(1,2,3), B(4,−2,15), C(5,6,7). D is…', ['(2, 10, −5)', '(8, 2, 19)', '(0, −6, 11)', '(2, 6, 5)'], 'd = c − AB.'),
      num('lq-pv3-4', T12, 2, 'Magnitude (N, 3 s.f.) of 3i + 3j + 2k N?', 4.69, 0.01, '√22.'),
      short('lq-pv3-5', T12, 2, 'Explain how to show three points A, B, C are collinear using vectors.', ['Show AB is a scalar multiple of BC (parallel)', 'They share point B, so they lie on one line'], 'Two points.', 2)
    ]
  }
]
