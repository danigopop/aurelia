import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 1, chapters 11, 13 and 14 (vectors, integration, exponentials and logarithms),
// revision style in the l-mrev-parametric format. All values checked with Python/sympy.

const T11 = 'maths-pure1-11', T13 = 'maths-pure1-13', T14 = 'maths-pure1-14'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(Math.max(0, xmin)), Y(ymin), X(Math.max(0, xmin)), Y(ymax) - 8, { width: 1.2, opacity: 0.6 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  const region = (top: (x: number) => number, bottom: (x: number) => number, a: number, b: number, c: string, op = 0.22) => {
    let d = ''
    for (let i = 0; i <= 60; i++) { const xx = a + ((b - a) * i) / 60; d += `${i ? ' L' : 'M'}${X(xx).toFixed(1)} ${Y(top(xx)).toFixed(1)}` }
    for (let i = 60; i >= 0; i--) { const xx = a + ((b - a) * i) / 60; d += ` L${X(xx).toFixed(1)} ${Y(bottom(xx)).toFixed(1)}` }
    return path(d + ' Z', { fill: c, opacity: op, color: 'none' })
  }
  return { X, Y, axes, curve, region }
}

const vecPic = (() => {
  const F = frame(40, 20, 260, 220, -1, 5, -5, 1)
  return svg(620, 260, [
    ...[0, 1, 2, 3, 4].map(i => line(F.X(i), F.Y(1), F.X(i), F.Y(-5), { opacity: 0.08 })), ...[-5, -4, -3, -2, -1, 0].map(j => line(F.X(-1), F.Y(j), F.X(5), F.Y(j), { opacity: 0.08 })),
    F.axes,
    arrow(F.X(0), F.Y(0), F.X(3), F.Y(-4), { color: col.gold, width: 2.2 }),
    line(F.X(0), F.Y(0), F.X(3), F.Y(0), { color: col.blue, dash: '5 4' }), line(F.X(3), F.Y(0), F.X(3), F.Y(-4), { color: col.purple, dash: '5 4' }),
    lbl(F.X(1.5), F.Y(0) - 8, '3i', col.blue, 'middle', 11), lbl(F.X(3) + 8, F.Y(-2), '−4j', col.purple, 'start', 11),
    lbl(F.X(1.2), F.Y(-2.4), 'a', col.gold, 'end', 13), lbl(F.X(0.75), F.Y(-0.45), 'θ', undefined, 'start', 11),
    lbl(340, 50, 'a = 3i − 4j  =  (3, −4) as a column', col.gold, 'start', 11.5),
    lbl(340, 80, '|a| = √(3² + (−4)²) = 5', undefined, 'start', 11),
    lbl(340, 104, 'Angle with i: tan⁻¹(4/3) = 53.1° below', undefined, 'start', 11),
    lbl(340, 128, 'Unit vector: â = a/|a| = ⅗i − ⅘j', undefined, 'start', 11),
    lbl(340, 166, 'AB = b − a (go back to O, then out to B)', col.blue, 'start', 11),
    lbl(340, 190, 'Parallel: one is a multiple of the other', undefined, 'start', 11),
    lbl(340, 214, 'Collinear: AB parallel to BC and B shared', undefined, 'start', 11)
  ].join(''))
})()

const intersectPic = (() => {
  const O = [60, 210], A = [300, 210], B = [200, 40]
  const P = [A[0] + (2 / 3) * (B[0] - A[0]), A[1] + (2 / 3) * (B[1] - A[1])], Q = [(O[0] + B[0]) / 2, (O[1] + B[1]) / 2]
  const R = [O[0] + 0.6 * (P[0] - O[0]), O[1] + 0.6 * (P[1] - O[1])]
  const seg = (a: number[], b: number[], c: string, d?: string) => line(a[0], a[1], b[0], b[1], { color: c, dash: d })
  return svg(620, 240, [
    seg(O, A, col.faint), seg(A, B, col.faint), seg(O, B, col.faint), seg(O, P, col.blue), seg(A, Q, col.purple),
    dot(O[0], O[1]), dot(A[0], A[1]), dot(B[0], B[1]), dot(P[0], P[1], col.blue), dot(Q[0], Q[1], col.purple), dot(R[0], R[1], col.rose),
    lbl(O[0] - 8, O[1] + 14, 'O', undefined, 'end', 12), lbl(A[0] + 6, A[1] + 14, 'A', undefined, 'start', 12), lbl(B[0], B[1] - 10, 'B', undefined, 'middle', 12),
    lbl(P[0] + 8, P[1], 'P', col.blue, 'start', 12), lbl(Q[0] - 8, Q[1], 'Q', col.purple, 'end', 12), lbl(R[0] + 4, R[1] - 10, 'R', col.rose, 'start', 12),
    lbl(180, 230, 'a', undefined, 'middle', 11), lbl(98, 162, 'b', undefined, 'end', 11),
    lbl(360, 50, 'OA = a, OB = b', undefined, 'start', 11), lbl(360, 70, 'AP : PB = 2 : 1, Q is the midpoint of OB', undefined, 'start', 11),
    lbl(360, 100, 'OR = λ OP  and  OR = OA + μ AQ', col.gold, 'start', 11),
    lbl(360, 124, 'Compare coefficients of a and b:', undefined, 'start', 11),
    lbl(360, 146, 'λ = 3/5,  μ = 4/5', col.rose, 'start', 11.5),
    lbl(360, 176, 'Why comparing works: a and b are', undefined, 'start', 10.5), lbl(360, 192, 'not parallel, so each vector has', undefined, 'start', 10.5), lbl(360, 208, 'only one way to be written as pa + qb.', undefined, 'start', 10.5)
  ].join(''))
})()

const areaPic = (() => {
  const F = frame(50, 20, 300, 200, -0.3, 4.6, -3.5, 4.5)
  const g = (x: number) => x ** 3 - 6 * x ** 2 + 8 * x
  return svg(620, 250, [
    F.region(x => g(x), () => 0, 0, 2, col.green), F.region(() => 0, x => g(x), 2, 4, col.rose),
    F.axes, F.curve(g, -0.25, 4.35),
    lbl(F.X(1), F.Y(1.2), '+4', col.green, 'middle', 12), lbl(F.X(3), F.Y(-1.2), '−4', col.rose, 'middle', 12),
    lbl(F.X(2), F.Y(0) + 16, '2', undefined, 'middle', 10), lbl(F.X(4), F.Y(0) + 16, '4', undefined, 'middle', 10), lbl(F.X(0) - 6, F.Y(0) + 16, 'O', undefined, 'end', 10),
    lbl(380, 50, 'y = x(x − 2)(x − 4)', col.blue, 'start', 11.5),
    lbl(380, 80, '∫₀² y dx = 4 (above the axis)', col.green, 'start', 11), lbl(380, 102, '∫₂⁴ y dx = −4 (below the axis)', col.rose, 'start', 11),
    lbl(380, 132, 'Total area = 4 + 4 = 8', col.gold, 'start', 11.5),
    lbl(380, 162, 'One integral from 0 to 4 gives 0:', undefined, 'start', 10.5), lbl(380, 178, 'the two parts cancel.', undefined, 'start', 10.5)
  ].join(''))
})()

const expGraphs = (() => {
  const F = frame(50, 20, 280, 220, -3, 3, -3, 6)
  return svg(620, 260, [
    F.axes, line(F.X(-3), F.Y(-3), F.X(3), F.Y(3), { dash: '4 4', opacity: 0.4 }),
    F.curve(x => Math.exp(x), -3, 1.79, col.gold), F.curve(x => Math.log(x), 0.05, 3, col.purple), F.curve(x => 2 ** x, -3, 2.58, col.blue), F.curve(x => 0.5 ** x, -2.58, 3, col.green),
    dot(F.X(0), F.Y(1)), dot(F.X(1), F.Y(0), col.purple),
    lbl(F.X(1.6), F.Y(5.6), 'y = eˣ', col.gold, 'end', 10.5), lbl(F.X(2.55), F.Y(5.6), 'y = 2ˣ', col.blue, 'start', 10.5), lbl(F.X(-2.4), F.Y(5.6), 'y = (½)ˣ', col.green, 'start', 10.5),
    lbl(F.X(2.9), F.Y(1.5), 'y = ln x', col.purple, 'end', 10.5), lbl(F.X(-1.9), F.Y(-2.5), 'y = x', undefined, 'start', 9.5),
    lbl(360, 50, 'All y = aˣ pass through (0, 1)', undefined, 'start', 11), lbl(360, 70, 'and never touch the x-axis (asymptote y = 0).', undefined, 'start', 10.5),
    lbl(360, 100, 'a > 1: growth; 0 < a < 1: decay', undefined, 'start', 11),
    lbl(360, 130, 'eˣ is special: its gradient equals', col.gold, 'start', 11), lbl(360, 148, 'its value everywhere.', col.gold, 'start', 11),
    lbl(360, 180, 'ln x is the inverse of eˣ: reflect', col.purple, 'start', 11), lbl(360, 198, 'in y = x; through (1, 0); x > 0 only.', col.purple, 'start', 11)
  ].join(''))
})()

const logLinear = (() => {
  const F = frame(60, 20, 260, 190, 0, 2.2, 0, 3.8)
  return svg(620, 250, [
    F.axes, line(F.X(0), F.Y(0.3), F.X(2.2), F.Y(0.3 + 1.5 * 2.2), { color: col.gold, width: 2 }),
    ...[0.4, 0.8, 1.2, 1.6, 2.0].map(t => dot(F.X(t), F.Y(0.3 + 1.5 * t + (t === 1.2 ? 0.05 : t === 0.8 ? -0.04 : 0)), col.blue)),
    dot(F.X(0), F.Y(0.3), col.rose), lbl(F.X(0.3), F.Y(0.25), 'intercept 0.3 = log a', col.rose, 'start', 10),
    line(F.X(1), F.Y(1.8), F.X(2), F.Y(1.8), { dash: '3 3', opacity: 0.6 }), line(F.X(2), F.Y(1.8), F.X(2), F.Y(3.3), { dash: '3 3', opacity: 0.6 }),
    lbl(F.X(2) + 6, F.Y(2.55), 'gradient 1.5 = n', col.gold, 'start', 10),
    lbl(F.X(2.2) + 4, F.Y(0) + 16, 'log x', undefined, 'end', 10), lbl(F.X(0) + 8, F.Y(3.8) + 4, 'log y', undefined, 'start', 10),
    lbl(370, 50, 'y = axⁿ', col.gold, 'start', 12), lbl(370, 72, 'log y = n log x + log a', undefined, 'start', 11), lbl(370, 92, '(Y = mX + c with X = log x)', undefined, 'start', 10),
    lbl(370, 124, 'Here a = 10^0.3 ≈ 2, n = 1.5', col.rose, 'start', 11),
    lbl(370, 160, 'y = abˣ', col.gold, 'start', 12), lbl(370, 182, 'log y = x log b + log a', undefined, 'start', 11), lbl(370, 202, '(plot log y against x itself)', undefined, 'start', 10)
  ].join(''))
})()

export const mathsPure1eLessons: Lesson[] = [
  {
    id: 'l-mrev-vectors', topicId: T11, subject: 'maths', title: 'Vectors in 2D: magnitude, direction, geometry and modelling', minutes: 75, mode: 'revise',
    intro: 'Vector notation, magnitude and direction, unit vectors, position vectors and AB = b − a, parallel and collinear points, dividing a line in a ratio, geometric proofs by comparing coefficients, and vectors in mechanics (velocity and forces).',
    blocks: [
      spec(
        'Use vectors in two dimensions; calculate the magnitude and direction of a vector and convert between component form and magnitude/direction form (Pure 10.1, 10.2)',
        'Add vectors diagrammatically and perform the algebraic operations of vector addition and multiplication by scalars, and understand their geometrical interpretations (Pure 10.3)',
        'Understand and use position vectors; calculate the distance between two points represented by position vectors; use vectors to solve problems in pure mathematics and in context, including forces (Pure 10.4, 10.5)'
      ),
      keyterms([['Vector', 'A quantity with magnitude and direction, e.g. 3i − 4j.'], ['Magnitude |a|', 'The length of the vector.'], ['Unit vector', 'A vector of magnitude 1: â = a/|a|.'], ['Position vector', 'The vector from the origin O to a point.'], ['Collinear', 'Lying on the same straight line.']]),
      prior(['Pythagoras for sides 3 and 4', '5'], ['tan⁻¹(4/3)', '53.1°'], ['Midpoint of (2, 5) and (8, −3)', '(5, 1)']),
      h('Skill 1: magnitude, direction and unit vectors'),
      diagram(vecPic, 'A vector split into i and j components. Its length comes from Pythagoras.'),
      f('|xi + yj| = √(x² + y²)        â = a / |a|'),
      ex('Example 1.1', 'For a = 3i − 4j, find |a|, the angle a makes with the positive x-axis, and the unit vector in the direction of a.',
        ['|a| = √(9 + 16) = 5', 'tan θ = 4/3, θ = 53.1°; the vector points right and down, so it is 53.1° below the x-axis', 'â = (3i − 4j)/5 = 0.6i − 0.8j', 'Check: |â| = √(0.36 + 0.64) = 1 ✓'],
        '5; 53.1° below the positive x-axis; 0.6i − 0.8j'),
      tip('Sketch the vector to get the angle right. tan⁻¹ only gives the reference angle; the sketch shows which quadrant it lies in.'),
      h('Skill 2: position vectors, parallel and collinear'),
      p('**Why AB = b − a:** to go from A to B you can go A → O (that is −a) then O → B (that is b). So AB = −a + b = b − a.'),
      ex('Example 2.1', 'A(2, 5) and B(8, −3). Find (a) AB (b) |AB| (c) the position vector of P, which divides AB in the ratio 1 : 3.',
        ['(a) AB = b − a = (8 − 2)i + (−3 − 5)j = 6i − 8j', '(b) |AB| = √(36 + 64) = 10', '(c) P is ¼ of the way from A: OP = a + ¼AB = (2i + 5j) + (1.5i − 2j)', 'Why ¼: a ratio 1 : 3 splits AB into 4 equal parts, and P is 1 part from A'],
        '6i − 8j; 10; 3.5i + 3j'),
      ex('Example 2.2', '(a) Find k so that 4i + kj is parallel to 6i − 9j. (b) Show that A(1, 2), B(4, 8) and C(6, 12) are collinear.',
        ['(a) Parallel means one is a scalar multiple: 4i + kj = λ(6i − 9j); λ = ⅔, so k = −6', '(b) AB = 3i + 6j, BC = 2i + 4j = ⅔(3i + 6j)', 'So AB and BC are parallel, and they share the point B, so A, B, C lie on one line'],
        'k = −6; collinear'),
      mistake('Parallel alone does not prove collinear: two parallel vectors could be on separate parallel lines. You must also say they share a common point.'),
      h('Skill 3: geometric problems'),
      diagram(intersectPic, 'Write OR in two ways and compare coefficients.'),
      ex('Example 3.1', 'In the diagram, OA = a and OB = b. P lies on AB with AP : PB = 2 : 1, and Q is the midpoint of OB. OP and AQ meet at R. Find OR in terms of a and b.',
        ['OP = a + ⅔(b − a) = ⅓a + ⅔b, so OR = λOP = (λ/3)a + (2λ/3)b', 'AQ = ½b − a, so OR = a + μ(½b − a) = (1 − μ)a + (μ/2)b', 'Compare a: λ/3 = 1 − μ; compare b: 2λ/3 = μ/2', 'From the second, μ = 4λ/3; substitute: λ/3 = 1 − 4λ/3, so λ = 3/5 and μ = 4/5', 'OR = ⅕a + ⅖b, and OR : RP = 3 : 2'],
        'OR = ⅕a + ⅖b'),
      watch('You may only compare coefficients when a and b are non-parallel (and non-zero). State it: "since a and b are not parallel".'),
      h('Skill 4: vectors in context'),
      ex('Example 4.1: forces', 'Forces F₁ = (2i + 3j) N and F₂ = (−5i + j) N act on a particle of mass 2 kg. (a) Find the resultant. (b) Find the magnitude of the acceleration. (c) Find the force F₃ that would keep the particle in equilibrium.',
        ['(a) R = F₁ + F₂ = −3i + 4j N', '(b) |R| = 5 N; a = F/m = 5/2', '(c) Equilibrium needs R + F₃ = 0, so F₃ = 3i − 4j N'],
        '−3i + 4j N; 2.5 m s⁻²; 3i − 4j N'),
      ex('Example 4.2: velocity', 'A boat starts at (2i − j) m and moves with constant velocity (3i + 4j) m s⁻¹. Find its position vector after t seconds, its speed, and when it is due east of the origin.',
        ['r = (2i − j) + t(3i + 4j) = (2 + 3t)i + (−1 + 4t)j', 'Speed = |3i + 4j| = 5 m s⁻¹', 'Due east of O means the j-component is 0: −1 + 4t = 0, t = 0.25 s', 'Then r = 2.75i'],
        'r = (2 + 3t)i + (4t − 1)j; 5 m s⁻¹; t = 0.25 s at (2.75, 0)'),
      tryIt(mcq('lmvc-1', T11, 2, '|5i − 12j| = ?', ['13', '17', '7', '√119'], '√(25 + 144).')),
      exercise('Exercise A · Vectors', [
        q('Find the magnitude and direction (from the positive x-axis) of −2i + 2j.', '2√2; 135°'),
        q('A(−1, 4), B(5, 1). Find AB and |AB|.', '6i − 3j; √45 = 3√5'),
        q('Find the unit vector in the direction of 7i + 24j.', '(7i + 24j)/25'),
        q('Show that the quadrilateral with vertices (0, 0), (3, 1), (5, 5), (2, 4) is a parallelogram.', 'Sides 3i + j and 2i + 4j, and opposite sides equal and parallel', undefined, 'P'),
        q('In triangle OAB, M and N are the midpoints of OA and OB. Prove MN is parallel to AB and half its length.', 'MN = ½b − ½a = ½(b − a) = ½AB', undefined, 'P'),
        q('A particle moves with velocity (4i − 3j) m s⁻¹ from (1, 2). Find the distance from the origin after 2 s.', 'r = 9i − 4j: √97 ≈ 9.85 m', undefined, 'P'),
        q('p = 2i + kj and q = 6i − 4j. Find k if (a) |p| = |q| (b) p is parallel to q.', ['|p| = |q|: 4 + k² = 52, k = ±4√3', 'Parallel: k = −4/3'], undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Relative to a fixed origin O, A has position vector 2i + 5j and B has position vector 8i − 3j.\n(a) Find |AB|. [2]\n(b) Find the position vector of the point P on AB with AP : PB = 1 : 3. [2]\n(c) Find the angle AB makes with the unit vector i. [2]', 6,
        ['(a) AB = 6i − 8j (M1)', '(a) |AB| = 10 (A1)', '(b) OP = a + ¼AB (M1)', '(b) = 3.5i + 3j (A1)', '(c) tan θ = 8/6 (M1)', '(c) 53.1° below i (or 306.9° anticlockwise) (A1)']),
      exam('OAB is a triangle with OA = a and OB = b. P is on AB with AP : PB = 2 : 1 and Q is the midpoint of OB. The lines OP and AQ meet at R.\n(a) Find OP in terms of a and b. [2]\n(b) Given OR = λOP and AR = μAQ, find λ and μ. [5]\n(c) Find the ratio OR : RP. [1]', 8,
        ['(a) OP = a + ⅔(b − a) = ⅓a + ⅔b (M1 A1)', '(b) OR = (λ/3)a + (2λ/3)b (B1)', '(b) OR = (1 − μ)a + (μ/2)b (M1 A1)', '(b) Compare coefficients (a, b non-parallel) (M1)', '(b) λ = 3/5, μ = 4/5 (A1)', '(c) 3 : 2 (B1)']),
      link('PMT\'s Pure Year 1 chapter 11 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['|xi + yj| = √(x² + y²); unit vector â = a/|a|; sketch to get the angle', 'AB = b − a; dividing in ratio m : n: OP = a + m/(m + n) AB', 'Parallel: scalar multiple; collinear: parallel and a shared point', 'Geometry: write one vector two ways and compare coefficients of non-parallel a and b', 'Forces: resultant = sum; equilibrium means total = 0; speed = |velocity|'],
    checks: [mcq('lc-mvc-1', T11, 1, 'If OA = a and OB = b, then AB = ?', ['b − a', 'a − b', 'a + b', '½(a + b)'], 'Back to O, then out to B.')],
    quiz: [
      mcq('lq-mvc-1', T11, 1, 'The unit vector in the direction of 3i − 4j is…', ['0.6i − 0.8j', '3i − 4j', '0.75i − j', '−0.6i + 0.8j'], 'Divide by 5.'),
      num('lq-mvc-2', T11, 2, 'Find k so that 4i + kj is parallel to 6i − 9j.', -6, 0, 'λ = 2/3.'),
      num('lq-mvc-3', T11, 2, 'Magnitude of the resultant of (2i + 3j) and (−5i + j)?', 5, 0, '−3i + 4j.'),
      mcq('lq-mvc-4', T11, 2, 'AB = 3i + 6j and BC = 2i + 4j. A, B, C are…', ['collinear', 'perpendicular', 'a right-angled triangle', 'not related'], 'Parallel with a shared point B.'),
      short('lq-mvc-5', T11, 3, 'M, N are midpoints of OA, OB. Show MN is parallel to AB.', ['OM = ½a, ON = ½b', 'MN = ½b − ½a = ½(b − a)', '= ½AB, so parallel (and half the length)'], 'Use AB = b − a.', 3)
    ]
  },

  {
    id: 'l-mrev-integration1', topicId: T13, subject: 'maths', title: 'Integration (Year 1): reverse differentiation, definite integrals and areas', minutes: 70, mode: 'revise',
    intro: 'Integration as the reverse of differentiation, integrating xⁿ (including roots and negative powers), finding a curve from its gradient function and a point, definite integrals, and areas under curves, below the axis, and between a curve and a line.',
    blocks: [
      spec(
        'Know and use the Fundamental Theorem of Calculus; integrate xⁿ (excluding n = −1) and related sums, differences and constant multiples (Pure 8.1, 8.2)',
        'Evaluate definite integrals; use a definite integral to find the area under a curve (Pure 8.3, 8.4)'
      ),
      keyterms([['Indefinite integral', '∫ f(x) dx = F(x) + c, where F′(x) = f(x).'], ['Constant of integration', 'c: needed because any constant differentiates to 0.'], ['Definite integral', '∫ₐᵇ f(x) dx = F(b) − F(a).'], ['Area', 'Definite integrals give signed area: regions below the x-axis come out negative.']]),
      prior(['d/dx (2x³)', '6x²'], ['Write 3/x² as a power', '3x⁻²'], ['Write √x as a power', 'x^(1/2)']),
      h('Skill 1: integrating powers'),
      f('∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c,   n ≠ −1', 'Raise the power by 1, divide by the new power'),
      p('**Why:** differentiating xⁿ⁺¹/(n + 1) gives (n + 1)xⁿ/(n + 1) = xⁿ, so it undoes differentiation. **Why + c:** y = x² + 5 and y = x² − 3 both have gradient 2x, so knowing the gradient only fixes the curve up to a vertical shift.'),
      ex('Example 1.1', 'Find (a) ∫ (6x² − 4x + 3) dx (b) ∫ (2√x + 3/x²) dx (c) ∫ (x + 2)²/√x dx.',
        ['(a) 2x³ − 2x² + 3x + c', '(b) Write as 2x^(1/2) + 3x⁻²: 2x^(3/2)/(3/2) + 3x⁻¹/(−1) = (4/3)x^(3/2) − 3/x + c', '(c) You cannot integrate a quotient directly: expand and divide first', '(x² + 4x + 4)x^(−1/2) = x^(3/2) + 4x^(1/2) + 4x^(−1/2)', '= (2/5)x^(5/2) + (8/3)x^(3/2) + 8x^(1/2) + c'],
        '2x³ − 2x² + 3x + c; (4/3)x^(3/2) − 3x⁻¹ + c; (2/5)x^(5/2) + (8/3)x^(3/2) + 8√x + c'),
      mistake('∫ (f × g) dx is not (∫ f)(∫ g), and ∫ (f/g) dx is not ∫ f / ∫ g. Multiply out or split into separate powers first.'),
      ex('Example 1.2: finding the curve', 'A curve has gradient f′(x) = 3x² − 6x and passes through (2, 1). Find f(x).',
        ['f(x) = x³ − 3x² + c', 'Use the point: 8 − 12 + c = 1', 'c = 5'],
        'f(x) = x³ − 3x² + 5'),
      h('Skill 2: definite integrals and area'),
      p('**Why the integral gives area:** the area A(x) under a curve from a fixed start to x grows at rate y (adding a thin strip y × δx). So dA/dx = y, which makes A an integral of y. This is the Fundamental Theorem of Calculus, and it is why ∫ₐᵇ y dx = F(b) − F(a) is the area.'),
      ex('Example 2.1', 'Evaluate ∫₁⁴ (3√x − 1) dx.',
        ['∫ = [2x^(3/2) − x]₁⁴', '= (2 × 8 − 4) − (2 − 1)', '= 12 − 1'],
        '11'),
      ex('Example 2.2: finding a limit', 'Given ∫₁ᵏ (2x − 1) dx = 12 with k > 1, find k.',
        ['[x² − x]₁ᵏ = (k² − k) − 0 = 12', 'k² − k − 12 = 0, (k − 4)(k + 3) = 0', 'k > 1 so k = 4'],
        'k = 4'),
      diagram(areaPic, 'Integrals of regions below the axis are negative. Split at the roots for the total area.'),
      ex('Example 2.3', 'Find the total area enclosed between y = x³ − 6x² + 8x and the x-axis.',
        ['Roots: x(x − 2)(x − 4) = 0, so 0, 2, 4', '∫₀² (x³ − 6x² + 8x) dx = [x⁴/4 − 2x³ + 4x²]₀² = 4 − 16 + 16 = 4', '∫₂⁴ = (64 − 128 + 64) − 4 = −4', 'Total area = 4 + |−4|'],
        '8'),
      ex('Example 2.4: between a curve and a line', 'Find the area enclosed by y = x² + 1 and y = 2x + 4.',
        ['Intersections: x² + 1 = 2x + 4, x² − 2x − 3 = 0, x = −1 or 3', 'The line is on top (check x = 0: 4 > 1)', '∫₋₁³ [(2x + 4) − (x² + 1)] dx = ∫₋₁³ (−x² + 2x + 3) dx', '= [−x³/3 + x² + 3x]₋₁³ = 9 − (−5/3)'],
        '32/3'),
      tryIt(mcq('lmi1-1', T13, 2, '∫ 4x³ dx = ?', ['x⁴ + c', '12x² + c', '4x⁴ + c', 'x⁴'], '4x⁴/4, plus c.')),
      exercise('Exercise A · Integration', [
        q('Find ∫ (5x⁴ − 2/x³ + 1) dx.', 'x⁵ + x⁻² + x + c'),
        q('Find ∫ (3x − 1)(x + 2) dx.', 'Expand: 3x² + 5x − 2 → x³ + (5/2)x² − 2x + c'),
        q('dy/dx = 4x − 3/√x and the curve passes through (1, 5). Find y.', 'y = 2x² − 6√x + 9'),
        q('Find the area under y = 4x − x² between x = 0 and x = 4.', '32/3', undefined, 'P'),
        q('Find the area enclosed by y = x(x − 3) and the x-axis.', '|∫₀³ (x² − 3x) dx| = 4.5', undefined, 'P'),
        q('Find the exact value of ∫₁⁹ (x − 1)/√x dx.', '[(2/3)x^(3/2) − 2√x]₁⁹ = (18 − 6) − (2/3 − 2) = 40/3', undefined, 'P'),
        q('Find the area of the region enclosed by y = 6 − x² and the line y = 2.', '6 − x² = 2 at x = ±2: ∫₋₂² (4 − x²) dx = 32/3', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The curve C has equation y = x³ − 6x² + 8x.\n(a) Show that C crosses the x-axis at x = 0, 2 and 4. [2]\n(b) Find the total area of the regions enclosed by C and the x-axis. [5]', 7,
        ['(a) x(x² − 6x + 8) = x(x − 2)(x − 4) (M1 A1)', '(b) ∫ = x⁴/4 − 2x³ + 4x² (M1 A1)', '(b) ∫₀² = 4 (A1)', '(b) ∫₂⁴ = −4 (M1 for separate integrals)', '(b) Total 8 (A1)'],
        'Integrating from 0 to 4 in one go gives 0, which cannot be an area. Always split at the roots.'),
      exam('f′(x) = (2x² − 3)/√x, x > 0, and f(1) = 2.\n(a) Find f(x). [5]\n(b) Find the gradient of y = f(x) at x = 4. [1]', 6,
        ['(a) f′(x) = 2x^(3/2) − 3x^(−1/2) (M1)', '(a) f(x) = (4/5)x^(5/2) − 6x^(1/2) + c (M1 A1 A1)', '(a) f(1) = 2: 4/5 − 6 + c = 2, c = 36/5 (A1)', '(b) f′(4) = (32 − 3)/2 = 29/2 (B1)'],
        undefined,
        ['Split: 2x²/√x = 2x^(3/2); 3/√x = 3x^(−1/2)', '∫ 2x^(3/2) = (4/5)x^(5/2); ∫ 3x^(−1/2) = 6x^(1/2)', 'c = 2 − 4/5 + 6 = 36/5', 'f′(4) = (2 × 16 − 3)/2 = 14.5']),
      link('PMT\'s Pure Year 1 chapter 13 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c (n ≠ −1); rewrite roots and fractions as powers first', 'Use a point on the curve to find c', '∫ₐᵇ f(x) dx = F(b) − F(a): signed area', 'Below the x-axis integrals are negative: split at the roots for total area', 'Between curves: ∫ (top − bottom) dx between the intersections'],
    checks: [mcq('lc-mi1-1', T13, 1, '∫ 6x dx = ?', ['3x² + c', '6 + c', '6x² + c', '3x²'], 'Raise the power, divide, add c.')],
    quiz: [
      mcq('lq-mi1-1', T13, 1, '∫ x^(−2) dx = ?', ['−x⁻¹ + c', 'x⁻¹ + c', '−2x⁻³ + c', 'ln x + c'], 'Power −1 divided by −1.'),
      num('lq-mi1-2', T13, 2, '∫₁⁴ (3√x − 1) dx = ?', 11, 0, '[2x^(3/2) − x]₁⁴.'),
      num('lq-mi1-3', T13, 2, 'Total area between y = x³ − 6x² + 8x and the x-axis?', 8, 0, '4 + 4.'),
      num('lq-mi1-4', T13, 2, '∫₁ᵏ (2x − 1) dx = 12, k > 1. k = ?', 4, 0, 'k² − k = 12.'),
      short('lq-mi1-5', T13, 3, 'f′(x) = 3x² − 6x and f(2) = 1. Find f(x).', ['f(x) = x³ − 3x² + c', '8 − 12 + c = 1', 'c = 5'], 'Use the point.', 3)
    ]
  },

  {
    id: 'l-mrev-explogs', topicId: T14, subject: 'maths', title: 'Exponentials and logarithms: eˣ, ln, laws of logs and modelling', minutes: 85, mode: 'revise',
    intro: 'Exponential graphs and why eˣ is special, ln as its inverse, the laws of logarithms, solving exponential and log equations (including hidden quadratics), straight-line graphs from y = axⁿ and y = abˣ, and exponential models with their limitations.',
    blocks: [
      spec(
        'Know and use the function aˣ and its graph; know that the gradient of eᵏˣ is keᵏˣ and hence understand why the exponential model is suitable in many applications (Pure 6.1, 6.2)',
        'Know and use the definition of logₐx as the inverse of aˣ; ln x and its graph as the inverse of eˣ; the laws of logarithms; solve equations of the form aˣ = b (Pure 6.3, 6.4, 6.5)',
        'Use logarithmic graphs to estimate parameters in relationships of the form y = axⁿ and y = kbˣ; understand and use exponential growth and decay, and their limitations (Pure 6.6, 6.7)'
      ),
      keyterms([['Exponential function', 'y = aˣ, a > 0: the variable is in the power.'], ['e', '≈ 2.718; the base for which the gradient of eˣ equals eˣ.'], ['Logarithm', 'logₐ b is the power you raise a to, to get b: logₐ b = c ⟺ aᶜ = b.'], ['ln x', 'logₑ x, the inverse of eˣ.']]),
      prior(['2⁵ = ?', '32'], ['log₁₀ 1000 = ?', '3'], ['Solve y² − 5y + 6 = 0', 'y = 2, 3']),
      h('Skill 1: exponential graphs, e and ln'),
      diagram(expGraphs, 'Exponential curves all pass through (0, 1); ln x is the reflection of eˣ in y = x.'),
      f('d/dx (eᵏˣ) = keᵏˣ        e^(ln x) = x,  ln(eˣ) = x'),
      p('**Why exponential models fit so many situations:** whenever a quantity changes at a rate proportional to its size (population, money with interest, radioactive nuclei), dy/dt = ky, and y = Aeᵏᵗ is exactly the function with that property.'),
      h('Skill 2: the laws of logarithms'),
      table(['Law', 'Because'], [
        ['logₐ x + logₐ y = logₐ(xy)', 'aᵖ × aᵠ = aᵖ⁺ᵠ: multiplying adds powers'],
        ['logₐ x − logₐ y = logₐ(x/y)', 'Dividing subtracts powers'],
        ['logₐ(xᵏ) = k logₐ x', '(aᵖ)ᵏ = aᵏᵖ'],
        ['logₐ a = 1,  logₐ 1 = 0', 'a¹ = a, a⁰ = 1'],
        ['logₐ(1/x) = −logₐ x', 'Special case of the power law with k = −1']
      ]),
      mistake('log(x + y) is NOT log x + log y, and (log x)/(log y) is NOT log(x/y). The laws only work for products, quotients and powers inside one log.'),
      h('Skill 3: solving equations'),
      ex('Example 3.1', 'Solve (a) 3ˣ = 20 (b) e^(2x − 1) = 7 (c) log₂(x + 1) − log₂ x = 3.',
        ['(a) Take logs: x ln 3 = ln 20, x = ln 20/ln 3 = 2.73', '(b) Take ln: 2x − 1 = ln 7, x = (1 + ln 7)/2 = 1.47', '(c) Combine: log₂((x + 1)/x) = 3, so (x + 1)/x = 2³ = 8', 'x + 1 = 8x, x = 1/7'],
        '2.73; 1.47; 1/7'),
      ex('Example 3.2: hidden quadratics', 'Solve (a) 5^(2x) − 6(5ˣ) + 5 = 0 (b) e^(2x) − 5eˣ + 6 = 0.',
        ['(a) 5^(2x) = (5ˣ)², so let y = 5ˣ: y² − 6y + 5 = 0, y = 1 or 5', '5ˣ = 1 gives x = 0; 5ˣ = 5 gives x = 1', '(b) Let y = eˣ: y² − 5y + 6 = 0, y = 2 or 3', 'x = ln 2 or ln 3'],
        'x = 0, 1; x = ln 2, ln 3'),
      ex('Example 3.3: checking validity', 'Solve 2 ln x − ln(x + 2) = 0.',
        ['ln(x²/(x + 2)) = 0, so x²/(x + 2) = 1', 'x² − x − 2 = 0, x = 2 or x = −1', 'ln(−1) is undefined, so reject x = −1'],
        'x = 2'),
      watch('Always check that solutions keep every log argument positive, and that aˣ = negative number has no solution. Examiners give the final mark for rejecting invalid answers with a reason.'),
      tryIt(mcq('lmel-1', T14, 2, 'log 8 + log 5 − log 4 = ?', ['log 10', 'log 9', 'log 160', 'log 1'], '8 × 5 / 4 = 10.')),
      h('Skill 4: log graphs and modelling'),
      diagram(logLinear, 'Taking logs turns a power law or an exponential into a straight line.'),
      ex('Example 4.1', 'A graph of log y against log x is a straight line with gradient 1.5 and intercept 0.3. Find the relationship between y and x.',
        ['y = axⁿ gives log y = n log x + log a', 'n = gradient = 1.5', 'log a = 0.3, so a = 10^0.3 = 2.00'],
        'y = 2x^1.5'),
      ex('Example 4.2: modelling', 'A car\'s value is V = 15 000e^(−0.2t) pounds after t years. (a) Find its value after 3 years. (b) When does it first fall below £5000? (c) Give one limitation of the model.',
        ['(a) 15 000e^(−0.6) = £8232', '(b) 15 000e^(−0.2t) < 5000 ⇒ e^(−0.2t) < ⅓ ⇒ −0.2t < ln ⅓ ⇒ t > 5 ln 3 = 5.49 years', 'Dividing by −0.2 flips the inequality', '(c) It never reaches 0 (a car is eventually scrapped), or it ignores condition and mileage'],
        '£8232; after 5.49 years; e.g. predicts the value never reaches £0'),
      exercise('Exercise A · Exponentials and logs', [
        q('Write as a single log: 2 log 3 + log 4 − log 6.', 'log(9 × 4/6) = log 6'),
        q('Solve 4^(x+1) = 30.', 'x = ln 30/ln 4 − 1 = 1.45'),
        q('Solve ln(3x − 2) = 2.', 'x = (e² + 2)/3 = 3.13'),
        q('Solve 2^(2x) − 9(2ˣ) + 8 = 0.', '2ˣ = 1 or 8: x = 0, 3', undefined, 'P'),
        q('Find the gradient of y = 4e^(3x) at x = 0.', '12', undefined, 'P'),
        q('log y against x is a line with gradient 0.18 and intercept 0.48. Write y = abˣ.', 'a = 10^0.48 = 3.02, b = 10^0.18 = 1.51', undefined, 'P'),
        q('Solve log₃ x + log₃(x − 8) = 2.', 'x(x − 8) = 9: x = 9 (x = −1 rejected)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A population P is modelled by P = Ae^(kt), where t is time in years. Initially P = 500, and after 4 years P = 800.\n(a) Find A and show that k = ¼ ln 1.6. [3]\n(b) Find the population after 10 years. [2]\n(c) Find the rate of increase of the population at t = 10. [2]\n(d) Give a reason why the model may not be valid for large t. [1]', 8,
        ['(a) A = 500 (B1)', '(a) 800 = 500e^(4k), e^(4k) = 1.6 (M1)', '(a) 4k = ln 1.6, k = ¼ ln 1.6 (A1*)', '(b) P = 500e^(10k) = 500 × 1.6^2.5 (M1)', '(b) ≈ 1619 (A1)', '(c) dP/dt = kP (M1)', '(c) ≈ 190 per year (A1)', '(d) Unlimited growth is impossible: food, space or disease limit it (B1)'],
        'In (c), use dP/dt = kAe^(kt) = kP: you do not need to differentiate again from scratch.',
        ['A = 500', 'k = 0.1175', 'P(10) = 500 × 1.6^(10/4) = 1619', 'dP/dt = 0.1175 × 1619 = 190']),
      exam('(a) Given 2 log₂(x + 3) − log₂ x = 4, show that x² − 10x + 9 = 0. [3]\n(b) Hence solve the equation. [2]', 5,
        ['(a) log₂((x + 3)²/x) = 4 (M1)', '(a) (x + 3)² = 16x (M1)', '(a) x² + 6x + 9 = 16x ⇒ x² − 10x + 9 = 0 (A1*)', '(b) (x − 1)(x − 9) = 0 (M1)', '(b) x = 1 or 9 (both valid as x > 0) (A1)']),
      link('PMT\'s Pure Year 1 chapter 14 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['aˣ passes through (0, 1); eˣ has gradient eˣ, so d/dx eᵏˣ = keᵏˣ', 'ln is the inverse of e: e^(ln x) = x, ln(eˣ) = x, x > 0 only', 'Log laws: add ↔ multiply, subtract ↔ divide, power ↔ multiply by k', 'Solve aˣ = b by taking logs; spot hidden quadratics in aˣ; reject invalid roots', 'y = axⁿ: log y vs log x is linear; y = abˣ: log y vs x is linear'],
    checks: [mcq('lc-mel-1', T14, 1, 'ln(e⁵) = ?', ['5', 'e⁵', '1', '0'], 'ln and e are inverses.')],
    quiz: [
      mcq('lq-mel-1', T14, 1, 'log₂ 32 = ?', ['5', '16', '6', '2.5'], '2⁵ = 32.'),
      num('lq-mel-2', T14, 2, 'Solve 3ˣ = 20 (2 d.p.).', 2.73, 0.01, 'ln 20/ln 3.'),
      num('lq-mel-3', T14, 2, 'Gradient of e^(3x) at x = 0?', 3, 0, '3e⁰.'),
      mcq('lq-mel-4', T14, 2, 'Solutions of e^(2x) − 5eˣ + 6 = 0?', ['ln 2, ln 3', '2, 3', 'e², e³', 'ln 5, ln 6'], 'Quadratic in eˣ.'),
      short('lq-mel-5', T14, 3, 'Solve log₂(x + 1) − log₂ x = 3.', ['log₂((x + 1)/x) = 3', '(x + 1)/x = 8', 'x = 1/7'], 'Combine, then undo the log.', 3)
    ]
  }
]
