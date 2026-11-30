import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 1, chapters 1–3 (algebraic expressions, quadratics, equations and inequalities),
// revision style in the l-mrev-parametric format: one section per skill, worked examples with the reason for each step,
// an exercise per group of skills, exam questions with full solutions, mixed exercise, stretch and quiz.

const T1 = 'maths-pure1-1', T2 = 'maths-pure1-2', T3 = 'maths-pure1-3'

// A coordinate frame for graph diagrams. Maps maths coordinates to SVG pixels and draws both axes.
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(0), Y(ymin), X(0), Y(ymax) - 8, { width: 1.2, opacity: 0.6 }) +
    text(X(xmax) + 6, Y(0) + 16, 'x', { size: 11 }) + text(X(0) + 10, Y(ymax) - 2, 'y', { size: 11 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  return { X, Y, axes, curve }
}
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start') => text(x, y, s, { size: 10.5, color: c, anchor })

const quadFeatures = (() => {
  const F = frame(40, 20, 300, 230, -1, 7, -12, 9)
  const fn = (x: number) => 2 * x * x - 12 * x + 7
  return svg(560, 270, [
    F.axes, F.curve(fn, -0.25, 6.25),
    dot(F.X(3), F.Y(-11)), lbl(F.X(3) + 8, F.Y(-11) + 4, 'vertex (3, −11)', col.gold),
    dot(F.X(0), F.Y(7)), lbl(F.X(0) + 8, F.Y(7) + 4, '(0, 7)', col.gold),
    dot(F.X(0.655), F.Y(0), col.green), dot(F.X(5.345), F.Y(0), col.green), lbl(F.X(0.655) + 4, F.Y(0) + 16, '0.655', col.green), lbl(F.X(5.345) + 4, F.Y(0) - 8, '5.345', col.green),
    line(F.X(3), F.Y(8.5), F.X(3), F.Y(-11), { dash: '4 3', opacity: 0.6 }), lbl(F.X(3) + 6, F.Y(8), 'line of symmetry x = 3'),
    lbl(370, 50, 'y = 2x² − 12x + 7', col.blue), lbl(370, 70, '= 2(x − 3)² − 11'),
    lbl(370, 104, 'a = 2 > 0: ∪-shaped'), lbl(370, 124, 'y-intercept: the constant, 7'), lbl(370, 144, 'vertex from completed square'), lbl(370, 164, 'roots: x = 3 ± √(11/2)'), lbl(370, 184, 'b² − 4ac = 144 − 56 = 88 > 0', col.green), lbl(370, 202, 'so two distinct roots', col.green)
  ].join(''))
})()

const discriminantCases = (() => {
  const panel = (ox: number, title: string, sub: string, fn: (x: number) => number, roots: number[], c: string) => {
    const F = frame(ox, 30, 150, 130, -3, 3, -2, 5)
    return F.axes + F.curve(fn, -2.6, 2.6, c) + roots.map(r => dot(F.X(r), F.Y(0), col.gold)).join('') +
      text(ox + 75, 200, title, { size: 11, weight: 700, color: c }) + text(ox + 75, 216, sub, { size: 10.5 })
  }
  return svg(600, 230, [
    panel(15, 'b² − 4ac > 0', 'two distinct real roots', x => x * x - 1.5, [-1.2247, 1.2247], col.green),
    panel(220, 'b² − 4ac = 0', 'one repeated root', x => x * x, [0], col.gold),
    panel(425, 'b² − 4ac < 0', 'no real roots', x => x * x + 1, [], col.rose)
  ].join(''))
})()

const lineCircle = (() => {
  const F = frame(30, 15, 230, 230, -6, 8, -6, 8)
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) { const a = (2 * Math.PI * i) / 80; pts.push(`${F.X(5 * Math.cos(a)).toFixed(1)},${F.Y(5 * Math.sin(a)).toFixed(1)}`) }
  return svg(520, 260, [
    F.axes, `<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2.2"/>`,
    line(F.X(-1), F.Y(8), F.X(8), F.Y(-1), { color: col.purple, width: 2 }),
    dot(F.X(3), F.Y(4)), dot(F.X(4), F.Y(3)), lbl(F.X(3) - 10, F.Y(4) + 2, '(3, 4)', col.gold, 'end'), lbl(F.X(4) + 8, F.Y(3) + 4, '(4, 3)', col.gold),
    lbl(290, 60, 'x² + y² = 25', col.blue), lbl(290, 80, 'x + y = 7', col.purple),
    lbl(290, 116, 'Each solution of the pair of equations'), lbl(290, 132, 'is a point on BOTH graphs: an'), lbl(290, 148, 'intersection. Two solutions → the'), lbl(290, 164, 'line cuts the circle twice.'),
    lbl(290, 196, 'One repeated solution → tangent.', col.gold), lbl(290, 212, 'No real solutions → line misses.', col.rose)
  ].join(''))
})()

const regionSvg = (() => {
  const F = frame(30, 15, 260, 240, -4.5, 4, -5, 7)
  const top = (x: number) => 2 - x, bot = (x: number) => x * x - 4
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) { const x = -3 + (5 * i) / 50; pts.push(`${F.X(x).toFixed(1)},${F.Y(bot(x)).toFixed(1)}`) }
  for (let i = 50; i >= 0; i--) { const x = -3 + (5 * i) / 50; pts.push(`${F.X(x).toFixed(1)},${F.Y(top(x)).toFixed(1)}`) }
  return svg(540, 270, [
    `<polygon points="${pts.join(' ')}" fill="${col.green}" fill-opacity=".2"/>`,
    F.axes, F.curve(bot, -3.3, 3.3, col.blue, '6 4'), F.curve(top, -4.5, 4, col.purple, '6 4'),
    dot(F.X(-3), F.Y(5)), dot(F.X(2), F.Y(0)), lbl(F.X(-3) + 6, F.Y(5) - 6, '(−3, 5)', col.gold), lbl(F.X(2) + 8, F.Y(0) - 8, '(2, 0)', col.gold),
    lbl(320, 50, 'y > x² − 4  (above the curve)', col.blue), lbl(320, 70, 'y < 2 − x  (below the line)', col.purple),
    lbl(320, 104, 'Shaded: both are true.', col.green), lbl(320, 132, 'Dashed lines: strict inequalities (<, >),'), lbl(320, 148, 'so points ON the boundary are not'), lbl(320, 164, 'included. Use solid lines for ≤ and ≥.')
  ].join(''))
})()

export const mathsPure1aLessons: Lesson[] = [
  {
    id: 'l-mrev-algebra', topicId: T1, subject: 'maths', title: 'Algebraic expressions, indices and surds: every skill, exam standard', minutes: 90, mode: 'revise',
    intro: 'The algebra every other topic depends on: index laws (including negative and fractional powers), expanding and factorising (including cubics and the difference of two squares), surds and rationalising denominators. Each skill explains why the rule works, so you can rebuild it under pressure instead of half-remembering it.',
    blocks: [
      spec(
        'Understand and use the laws of indices for all rational exponents (Pure 2.1)',
        'Use and manipulate surds, including rationalising the denominator (Pure 2.2)',
        'Manipulate polynomials algebraically, including expanding brackets and collecting like terms, factorisation (Pure 2.6)'
      ),
      keyterms([
        ['Index (power)', 'In aⁿ, n is the index and a the base.'],
        ['Surd', 'An irrational root such as √2 or ∛5, left in exact form.'],
        ['Rationalise the denominator', 'Rewrite a fraction so the denominator contains no surds.'],
        ['Difference of two squares', 'a² − b² = (a + b)(a − b).'],
        ['Conjugate', 'For a + √b, the conjugate is a − √b; their product (a² − b) has no surd.']
      ]),
      prior(['Simplify x³ × x⁴', 'x⁷'], ['Expand (x + 3)(x − 5)', 'x² − 2x − 15'], ['Write 50 as a product of a square number and another number', '25 × 2']),

      h('Skill 1: the index laws, and why they are true'),
      table(['Law', 'Example', 'Why'], [
        ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'x³ × x⁴ = x⁷', '(x·x·x)(x·x·x·x) is 7 xs multiplied'],
        ['aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'x⁷ ÷ x³ = x⁴', 'Three xs cancel from top and bottom'],
        ['(aᵐ)ⁿ = aᵐⁿ', '(x²)³ = x⁶', 'x²·x²·x² = x⁶'],
        ['(ab)ⁿ = aⁿbⁿ', '(2x)³ = 8x³', 'Every factor inside is cubed, including the number'],
        ['a⁰ = 1', '5⁰ = 1', 'xⁿ ÷ xⁿ = xⁿ⁻ⁿ = x⁰, but anything ÷ itself is 1'],
        ['a⁻ⁿ = 1/aⁿ', '2⁻³ = 1/8', 'x⁰ ÷ xⁿ = x⁻ⁿ, and that is 1 ÷ xⁿ'],
        ['a^(1/n) = ⁿ√a', '8^(1/3) = 2', '(a^(1/n))ⁿ = a¹ = a, so a^(1/n) is the number whose nth power is a'],
        ['a^(m/n) = (ⁿ√a)ᵐ', '27^(2/3) = 3² = 9', 'Combine the root law and the power law']
      ]),
      ex('Example 1.1', 'Simplify (2x³y²)³ ÷ 4x²y.',
        ['Cube every factor in the bracket: 2³ = 8, (x³)³ = x⁹, (y²)³ = y⁶', 'So the top is 8x⁹y⁶', 'Divide numbers, then subtract powers of each letter: 8 ÷ 4 = 2, x⁹⁻² = x⁷, y⁶⁻¹ = y⁵', 'Why the 2 becomes 8: the power applies to the number too, the most common slip in this topic'],
        '2x⁷y⁵'),
      ex('Example 1.2: fractional and negative indices', 'Evaluate 27^(−2/3) and (16/81)^(3/4) without a calculator.',
        ['Negative power means reciprocal: 27^(−2/3) = 1 / 27^(2/3)', 'Take the root first (smaller numbers): ∛27 = 3, then square: 3² = 9', 'So 27^(−2/3) = 1/9', 'For (16/81)^(3/4): fourth root of each part: ⁴√16 = 2, ⁴√81 = 3, giving 2/3', 'Cube: (2/3)³ = 8/27'],
        '1/9 and 8/27'),
      ex('Example 1.3: writing in the form axⁿ (needed for calculus)', 'Write (x² − 3)/√x as a sum of powers of x.',
        ['√x = x^(1/2), and dividing by it subtracts ½ from each power', 'x² ÷ x^(1/2) = x^(3/2)', '3 ÷ x^(1/2) = 3x^(−1/2)', 'Why split the fraction: each term on top is divided by the bottom separately, so (A − B)/C = A/C − B/C. You cannot do this the other way up'],
        'x^(3/2) − 3x^(−1/2)'),
      mistake('√(x² + 9) is **not** x + 3. Roots (and powers) do not split over addition: (a + b)² = a² + 2ab + b², not a² + b².'),

      h('Skill 2: expanding brackets'),
      p('Every term in one bracket multiplies every term in the other. With three brackets, expand two first, then multiply the result by the third.'),
      ex('Example 2.1', 'Expand and simplify (x + 2)(x − 3)(2x + 1).',
        ['First two brackets: x² − 3x + 2x − 6 = x² − x − 6', 'Multiply each term by (2x + 1): x²(2x + 1) = 2x³ + x²', '−x(2x + 1) = −2x² − x', '−6(2x + 1) = −12x − 6', 'Collect like terms: 2x³ + (1 − 2)x² + (−1 − 12)x − 6', 'Check: put x = 1 in both forms: (3)(−2)(3) = −18 and 2 − 1 − 13 − 6 = −18 ✓'],
        '2x³ − x² − 13x − 6'),
      tip('Check any expansion by substituting a simple number such as x = 1 into the original and the answer. If they differ, there is a mistake.'),

      h('Skill 3: factorising'),
      table(['Type', 'Method', 'Example'], [
        ['Common factor', 'Take out the highest common factor of every term', '6x³ − 9x² = 3x²(2x − 3)'],
        ['x² + bx + c', 'Find two numbers that multiply to c and add to b', 'x² + x − 12 = (x + 4)(x − 3)'],
        ['ax² + bx + c', 'Find two numbers that multiply to ac and add to b; split the middle term; factorise in pairs', 'See Example 3.1'],
        ['Difference of two squares', 'a² − b² = (a + b)(a − b)', '9x² − 25 = (3x + 5)(3x − 5)'],
        ['Cubic with no constant', 'Take out x, then factorise the quadratic', 'x³ − 9x = x(x² − 9) = x(x + 3)(x − 3)']
      ]),
      ex('Example 3.1', 'Factorise 6x² − 7x − 3.',
        ['ac = 6 × (−3) = −18. Two numbers multiplying to −18 and adding to −7: −9 and 2', 'Split the middle term: 6x² − 9x + 2x − 3', 'Factorise in pairs: 3x(2x − 3) + 1(2x − 3)', 'The common bracket comes out: (2x − 3)(3x + 1)', 'Why splitting works: it creates two pairs that share a bracket, which is just the expansion run backwards'],
        '(2x − 3)(3x + 1)'),
      watch('Always look for a common factor first, and always check whether a bracket can be factorised further. x³ − 9x factorised as x(x² − 9) is incomplete: x² − 9 is a difference of two squares.'),
      exercise('Exercise A · Indices, expanding and factorising', [
        q('Simplify (3a²b)² × 2ab³.', '18a⁵b⁵'),
        q('Evaluate (a) 32^(3/5) (b) (8/125)^(−2/3).', ['8', '25/4']),
        q('Write 4/x³ − 5√x as a sum of powers of x.', '4x⁻³ − 5x^(1/2)'),
        q('Expand (2x − 1)³.', '8x³ − 12x² + 6x − 1'),
        q('Factorise fully (a) x³ − 2x² − 8x (b) 18x² − 50.', ['x(x − 4)(x + 2)', '2(3x + 5)(3x − 5)']),
        q('Solve 2^(x+1) = 32^(x−1) by writing both sides as powers of 2.', '2^(x+1) = 2^(5x−5), so x + 1 = 5x − 5, x = 3/2', undefined, 'P'),
        q('Given that y = 2^x, write 4^x − 2^(x+3) in terms of y.', '4^x = (2²)^x = (2^x)² = y²; 2^(x+3) = 8 × 2^x = 8y; answer y² − 8y', undefined, 'E')
      ]),

      h('Skill 4: simplifying surds'),
      p('The key fact is √(ab) = √a × √b (and √(a/b) = √a/√b). To simplify √n, find the **largest square factor** of n.'),
      ex('Example 4.1', 'Simplify √75 − √12, and √48 + √27.',
        ['√75 = √(25 × 3) = 5√3', '√12 = √(4 × 3) = 2√3', 'So √75 − √12 = 3√3 (like terms, the same as 5a − 2a)', '√48 = √(16 × 3) = 4√3 and √27 = √(9 × 3) = 3√3', 'Sum: 7√3', 'Why you cannot add √2 and √3: they are different "units", like 2a + 3b'],
        '3√3 and 7√3'),
      mistake('√a + √b ≠ √(a + b). For example √9 + √16 = 3 + 4 = 7, but √25 = 5.'),

      h('Skill 5: rationalising the denominator'),
      p('For a single surd on the bottom, multiply top and bottom by that surd: 1/√a = √a/a. For a + √b on the bottom, multiply top and bottom by the **conjugate** a − √b. **Why it works:** (a + √b)(a − √b) = a² − b, a difference of two squares, so the surd terms cancel.'),
      ex('Example 5.1', 'Rationalise 6/(2 − √3).',
        ['Multiply top and bottom by the conjugate 2 + √3', 'Bottom: (2 − √3)(2 + √3) = 4 − 3 = 1', 'Top: 6(2 + √3) = 12 + 6√3'],
        '12 + 6√3'),
      ex('Example 5.2', 'Write (√5 + 1)/(√5 − 1) in the form a + b√5.',
        ['Multiply top and bottom by √5 + 1', 'Bottom: 5 − 1 = 4', 'Top: (√5 + 1)² = 5 + 2√5 + 1 = 6 + 2√5', 'Divide: (6 + 2√5)/4 = 3/2 + ½√5'],
        '3/2 + (1/2)√5'),
      exercise('Exercise B · Surds', [
        q('Simplify √200 + √18 − √50.', '10√2 + 3√2 − 5√2 = 8√2'),
        q('Expand and simplify (3 + √2)(3 − √2) and (2 + √3)².', ['7', '7 + 4√3']),
        q('Rationalise 4/(√7 − √3).', '√7 + √3'),
        q('Write 10/√5 in the form k√5.', '2√5'),
        q('A rectangle has sides (3 + √5) cm and (3 − √5) cm. Find its area and the exact length of its diagonal.', ['Area = 9 − 5 = 4 cm²', 'Diagonal² = (14 + 6√5) + (14 − 6√5) = 28, so diagonal = 2√7 cm'], undefined, 'P'),
        q('Solve x√3 + 2 = x√2 + 5, giving x in the form a√3 + b√2.', 'x(√3 − √2) = 3, x = 3/(√3 − √2) = 3(√3 + √2) = 3√3 + 3√2', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('(a) Write √80 in the form k√5. [1]\n(b) Hence, or otherwise, simplify (√80 + 30)/(2 + √5), giving your answer in the form a + b√5 where a and b are integers. [4]', 5,
        ['(a) 4√5 (B1)', '(b) Multiplies top and bottom by 2 − √5 (M1)', '(b) Denominator 4 − 5 = −1 (B1)', '(b) Numerator (4√5 + 30)(2 − √5) = 8√5 − 20 + 60 − 30√5 = 40 − 22√5 (M1)', '(b) −40 + 22√5 (A1)'],
        'A negative denominator is fine: divide every term by −1 at the end.',
        ['√80 = √(16 × 5) = 4√5', 'Multiply by the conjugate (2 − √5)/(2 − √5)', 'Bottom: 2² − (√5)² = −1', 'Top: 4√5 × 2 = 8√5; 4√5 × (−√5) = −20; 30 × 2 = 60; 30 × (−√5) = −30√5; total 40 − 22√5', 'Divide by −1: −40 + 22√5']),
      exam('Given that y = 2^x,\n(a) express 4^x in terms of y. [1]\n(b) Hence solve 8(4^x) − 9(2^x) + 1 = 0. [4]', 5,
        ['(a) 4^x = y² (B1)', '(b) 8y² − 9y + 1 = 0 (M1)', '(b) (8y − 1)(y − 1) = 0, y = 1/8 or 1 (A1)', '(b) 2^x = 1/8 gives x = −3 (A1)', '(b) 2^x = 1 gives x = 0 (A1)'],
        undefined,
        ['4^x = (2²)^x = 2^(2x) = (2^x)² = y²', 'Substitute: 8y² − 9y + 1 = 0, a quadratic in y', 'Factorise: (8y − 1)(y − 1) = 0', '2^x = 1/8 = 2⁻³ so x = −3; 2^x = 1 = 2⁰ so x = 0']),
      exercise('Mixed exercise · whole topic', [
        q('Simplify (x^(1/2) × x^(3/2))/x⁻¹.', 'x³'),
        q('Factorise 2x³ + 5x² − 3x.', 'x(2x − 1)(x + 3)'),
        q('Given that (2 + √3)/(√3 − 1) = a + b√3, find a and b.', '(2 + √3)(√3 + 1)/2 = (5 + 3√3)/2, so a = 5/2, b = 3/2'),
        q('Show that (√12 + √27)² is an integer.', '(2√3 + 3√3)² = (5√3)² = 75', undefined, 'P'),
        q('Solve 3^(2x) = 9^(x−1) × 27, or show there is no solution.', '3^(2x) = 3^(2x−2) × 3³ = 3^(2x+1): 2x = 2x + 1 is impossible, so no solution', undefined, 'E')
      ]),
      stretch('Stretch: nested surds', [
        p('Can √(7 + 4√3) be simplified? Try (a + b√3)² = a² + 3b² + 2ab√3. Matching: a² + 3b² = 7 and 2ab = 4. a = 2, b = 1 works, so √(7 + 4√3) = 2 + √3. Not every nested surd simplifies; this method tells you when one does.')
      ]),
      link('The Pure Year 1 chapters 1 and 2 cheat sheet from PMT is on the Notes tab for this topic.')
    ],
    summary: ['Index laws: add powers when multiplying, subtract when dividing, multiply for a power of a power', 'a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(m/n) = (ⁿ√a)ᵐ: take the root first', 'Write expressions as sums of axⁿ before calculus', 'Factorise: common factor first, then quadratic or difference of two squares', '√(ab) = √a√b; simplify using the largest square factor', 'Rationalise using the conjugate: (a + √b)(a − √b) = a² − b'],
    checks: [mcq('lc-mal-1', T1, 1, 'What is 16^(−3/4)?', ['1/8', '−8', '1/12', '8'], '⁴√16 = 2, 2³ = 8, reciprocal 1/8.')],
    quiz: [
      mcq('lq-mal-1', T1, 1, 'Simplify (2x²)³.', ['8x⁶', '2x⁶', '6x⁵', '8x⁵'], 'Cube the 2 as well.'),
      mcq('lq-mal-2', T1, 2, 'Which is a full factorisation of 4x³ − 36x?', ['4x(x + 3)(x − 3)', '4x(x² − 9)', 'x(4x² − 36)', '4(x³ − 9x)'], 'Factorise the difference of two squares too.'),
      mcq('lq-mal-3', T1, 2, 'Rationalise 1/(3 + √2).', ['(3 − √2)/7', '(3 − √2)/11', '(3 + √2)/7', '3 − √2'], '9 − 2 = 7 on the bottom.'),
      num('lq-mal-4', T1, 2, 'Evaluate 125^(2/3).', 25, 0, '∛125 = 5, 5² = 25.'),
      short('lq-mal-5', T1, 3, 'Solve 4^(x) = 8^(x−1).', ['Write as powers of 2: 2^(2x) = 2^(3x−3)', 'Equate powers: 2x = 3x − 3', 'x = 3'], 'Same base, equate the powers.', 3)
    ]
  },

  {
    id: 'l-mrev-quadratics', topicId: T2, subject: 'maths', title: 'Quadratics: solving, completing the square, the discriminant and graphs', minutes: 100, mode: 'revise',
    intro: 'Every way to solve a quadratic and when to use each, completing the square and what it tells you about the graph, the discriminant (and the k questions built on it), sketching, hidden quadratics and modelling. These skills reappear in almost every Pure paper.',
    blocks: [
      spec(
        'Work with quadratic functions and their graphs (Pure 2.3)',
        'The discriminant of a quadratic function, including the conditions for real and repeated roots (Pure 2.3)',
        'Completing the square (Pure 2.3)',
        'Solution of quadratic equations including solving quadratic equations in a function of the unknown (Pure 2.3)'
      ),
      keyterms([
        ['Root', 'A solution of f(x) = 0; where the graph crosses the x-axis.'],
        ['Vertex (turning point)', 'The minimum or maximum point of the parabola.'],
        ['Completed square form', 'a(x + p)² + q, which shows the vertex (−p, q).'],
        ['Discriminant', 'b² − 4ac for ax² + bx + c; its sign tells you how many real roots there are.'],
        ['Hidden quadratic', 'An equation that becomes a quadratic after a substitution, e.g. x⁴ − 5x² + 4 = 0 with u = x².']
      ]),
      prior(['Factorise x² − 7x + 12', '(x − 3)(x − 4)'], ['Expand (x − 3)²', 'x² − 6x + 9'], ['Simplify √40', '2√10']),

      h('Skill 1: solving by factorising'),
      p('If a product is zero, one of the factors must be zero. That is the whole reason factorising solves equations: (2x + 1)(x − 3) = 0 means 2x + 1 = 0 or x − 3 = 0.'),
      ex('Example 1.1', 'Solve 2x² − 5x − 3 = 0.',
        ['ac = −6; numbers multiplying to −6 and adding to −5: −6 and 1', '2x² − 6x + x − 3 = 2x(x − 3) + 1(x − 3) = (2x + 1)(x − 3)', 'Set each factor to zero'],
        'x = −½ or x = 3'),
      mistake('Dividing both sides by x in x² = 5x loses the solution x = 0. Rearrange to x² − 5x = 0 and factorise: x(x − 5) = 0, so x = 0 or 5.'),

      h('Skill 2: the quadratic formula'),
      f('x = (−b ± √(b² − 4ac)) / 2a', 'For ax² + bx + c = 0'),
      ex('Example 2.1', 'Solve 3x² − 4x − 2 = 0, giving exact answers and answers to 3 s.f.',
        ['a = 3, b = −4, c = −2. Careful with the signs: −b = 4', 'b² − 4ac = 16 − 4(3)(−2) = 16 + 24 = 40', 'x = (4 ± √40)/6 = (4 ± 2√10)/6', 'Divide every term by 2: (2 ± √10)/3'],
        'x = (2 ± √10)/3, so x = 1.72 or x = −0.387'),
      tip('If an answer is wanted to a number of decimal places, the quadratic usually does not factorise: go straight to the formula.'),

      h('Skill 3: completing the square'),
      p('**Idea:** (x + p)² = x² + 2px + p². So x² + bx is the start of (x + b/2)², missing (b/2)². Add it and take it away: x² + bx = (x + b/2)² − (b/2)².'),
      ex('Example 3.1', 'Write 2x² − 12x + 7 in the form a(x + p)² + q. Hence state the minimum point and solve 2x² − 12x + 7 = 0 exactly.',
        ['Take out the coefficient of x² from the x terms only: 2(x² − 6x) + 7', 'Half of −6 is −3: x² − 6x = (x − 3)² − 9', 'So 2[(x − 3)² − 9] + 7 = 2(x − 3)² − 18 + 7', '= 2(x − 3)² − 11', 'Why this gives the minimum: (x − 3)² ≥ 0, so the smallest value is when x = 3, giving −11', 'Solve: 2(x − 3)² = 11, (x − 3)² = 11/2, x = 3 ± √(11/2)'],
        '2(x − 3)² − 11; minimum (3, −11); x = 3 ± √(11/2) = 3 ± (√22)/2'),
      diagram(quadFeatures, 'Everything about y = 2x² − 12x + 7 read from its forms: the y-intercept from the constant, the vertex and line of symmetry from the completed square, and the roots from solving.'),
      watch('When the coefficient of x² is not 1, factor it out of the x² and x terms only, then multiply the −9 (or whatever) back by it. Forgetting to multiply it back is the classic error: 2(x − 3)² − 9 + 7 is wrong.'),
      exercise('Exercise A · Solving and completing the square', [
        q('Solve 6x² + x − 2 = 0 by factorising.', '(3x + 2)(2x − 1) = 0, x = −2/3 or ½'),
        q('Solve x² − 6x + 2 = 0 by completing the square, giving exact answers.', '(x − 3)² = 7, x = 3 ± √7'),
        q('Solve 5x² + 3x − 1 = 0, giving answers to 3 s.f.', 'x = (−3 ± √29)/10 = 0.239 or −0.839'),
        q('Write 3x² + 12x + 7 in the form a(x + b)² + c and state the turning point.', '3(x + 2)² − 5; minimum (−2, −5)'),
        q('Write 5 + 4x − x² in the form p − (x − q)² and state the maximum value.', '9 − (x − 2)²; maximum 9 at x = 2', undefined, 'P'),
        q('Explain why x² + 6x + 11 > 0 for all real x.', '(x + 3)² + 2: a square is ≥ 0, so the expression is ≥ 2 > 0', undefined, 'P')
      ]),

      h('Skill 4: the discriminant'),
      p('The formula contains √(b² − 4ac). You can only take the square root of a non-negative number, so the **discriminant** b² − 4ac decides how many real roots there are:'),
      diagram(discriminantCases, 'The sign of b² − 4ac tells you whether the parabola crosses, touches or misses the x-axis.'),
      ex('Example 4.1: "find k" questions', 'kx² + 4x + (k − 3) = 0 has equal roots. Find the possible values of k.',
        ['Equal (repeated) roots means b² − 4ac = 0', 'a = k, b = 4, c = k − 3', '16 − 4k(k − 3) = 0', '16 − 4k² + 12k = 0, divide by −4: k² − 3k − 4 = 0', '(k − 4)(k + 1) = 0', 'Why we also need k ≠ 0: if k = 0 the equation is not a quadratic at all (here neither root is 0, so both are fine)'],
        'k = 4 or k = −1'),
      ex('Example 4.2: an inequality for k', 'x² + (k − 3)x + k = 0 has no real roots. Find the range of k.',
        ['No real roots: b² − 4ac < 0', '(k − 3)² − 4k < 0, so k² − 10k + 9 < 0', '(k − 1)(k − 9) < 0', 'A ∪-shaped quadratic in k is negative between its roots (see the inequalities lesson)'],
        '1 < k < 9'),
      table(['Wording in the question', 'Condition'], [
        ['two distinct real roots', 'b² − 4ac > 0'],
        ['equal / repeated roots; the line is a tangent', 'b² − 4ac = 0'],
        ['real roots (at least one)', 'b² − 4ac ≥ 0'],
        ['no real roots; the graphs do not meet', 'b² − 4ac < 0']
      ]),

      h('Skill 5: hidden quadratics'),
      ex('Example 5.1', 'Solve (a) x⁴ − 5x² + 4 = 0 (b) 2^(2x) − 6(2^x) + 8 = 0 (c) x − 5√x + 6 = 0.',
        ['(a) Let u = x²: u² − 5u + 4 = 0, (u − 1)(u − 4) = 0, u = 1 or 4. So x² = 1 or 4: x = ±1, ±2', '(b) Let u = 2^x (so 2^(2x) = u²): u² − 6u + 8 = 0, u = 2 or 4. 2^x = 2 gives x = 1; 2^x = 4 gives x = 2', '(c) Let u = √x (so x = u²): u² − 5u + 6 = 0, u = 2 or 3. x = 4 or 9', 'Why check at the end: u = √x must be ≥ 0, and 2^x must be > 0, so reject any negative u'],
        '(a) ±1, ±2 (b) 1, 2 (c) 4, 9'),

      h('Skill 6: sketching and modelling'),
      p('To sketch y = ax² + bx + c: the shape (∪ if a > 0, ∩ if a < 0), the y-intercept (0, c), the roots (if any), and the vertex (from the completed square or halfway between the roots).'),
      ex('Example 6.1: modelling', 'A ball is thrown so its height is h = 1.5 + 12t − 4.9t² metres after t seconds. Find the maximum height and when the ball hits the ground.',
        ['Maximum when the vertex occurs: t = −b/2a = 12/9.8 = 1.22 s (halfway between the roots)', 'h = 1.5 + 12(1.2245) − 4.9(1.2245)² = 8.85 m', 'Ground: h = 0, so 4.9t² − 12t − 1.5 = 0', 't = (12 + √(144 + 29.4))/9.8 = 2.57 s (reject the negative root: time before the throw)', 'Why reject: the model only applies for t ≥ 0'],
        'Maximum 8.85 m; lands after 2.57 s'),
      exercise('Exercise B · Discriminant, hidden quadratics and modelling', [
        q('Find k if x² + kx + 9 = 0 has a repeated root.', 'k² − 36 = 0, k = ±6'),
        q('Find the range of p for which 2x² + 4x + p = 0 has two distinct real roots.', '16 − 8p > 0, p < 2'),
        q('Solve x^(2/3) − 3x^(1/3) − 4 = 0.', 'u = x^(1/3): (u − 4)(u + 1) = 0; x = 64 or −1'),
        q('Show that x² − 2kx + k² + 1 = 0 has no real roots for any k.', 'Discriminant 4k² − 4(k² + 1) = −4 < 0'),
        q('f(x) = x² + (k + 3)x + 4k has equal roots. Find k.', '(k + 3)² − 16k = 0, k² − 10k + 9 = 0, k = 1 or 9', undefined, 'P'),
        q('The profit P (£) from selling a cake at £x is P = −20x² + 200x − 300. Find the price that maximises profit and the maximum profit.', '−20(x − 5)² + 200: £5, £200', undefined, 'P'),
        q('Solve 3^(2x+1) − 28(3^x) + 9 = 0.', '3u² − 28u + 9 = 0 with u = 3^x: u = 9 or 1/3, x = 2 or −1', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('f(x) = x² − 8x + 19.\n(a) Express f(x) in the form (x + a)² + b. [2]\n(b) Sketch y = f(x), showing the coordinates of the turning point and the y-intercept. [3]\n(c) Find the range of values of k for which f(x) = k has two distinct real solutions. [2]', 7,
        ['(a) (x − 4)² + 3 (B1 B1)', '(b) ∪ shape (B1)', '(b) Minimum at (4, 3) (B1)', '(b) y-intercept (0, 19) (B1)', '(c) k > 3 (M1 A1)'],
        'For (c) think about the graph: a horizontal line y = k crosses the parabola twice only above the minimum.',
        ['Half of −8 is −4: (x − 4)² − 16 + 19 = (x − 4)² + 3', 'Minimum at (4, 3) as (x − 4)² ≥ 0; f(0) = 19', 'y = k meets the curve twice when the line is above the vertex: k > 3']),
      exam('The equation (k + 3)x² + 6x + k = 5 has two distinct real solutions.\n(a) Show that k² − 2k − 24 < 0. [3]\n(b) Hence find the set of possible values of k. [3]', 6,
        ['(a) Rearranges to (k + 3)x² + 6x + (k − 5) = 0 (M1)', '(a) Uses b² − 4ac > 0: 36 − 4(k + 3)(k − 5) > 0 (M1)', '(a) 36 − 4(k² − 2k − 15) > 0 → k² − 2k − 24 < 0 (A1*)', '(b) Critical values k = 6, k = −4 (M1 A1)', '(b) −4 < k < 6, k ≠ −3 (A1)'],
        'k = −3 makes the x² term vanish, so the equation is no longer quadratic: exclude it.',
        ['Rearrange so one side is 0: c = k − 5', 'b² − 4ac = 36 − 4(k + 3)(k − 5) = 36 − 4(k² − 2k − 15) = 96 + 8k − 4k²', '> 0, divide by −4 (reverse the sign): k² − 2k − 24 < 0', '(k − 6)(k + 4) < 0 gives −4 < k < 6', 'Exclude k = −3 (not a quadratic then, only one solution)']),
      exercise('Mixed exercise · whole topic', [
        q('Solve 2x² = 7x.', 'x(2x − 7) = 0, x = 0 or 7/2'),
        q('Solve x² − 4√3x + 9 = 0.', 'x = (4√3 ± √(48 − 36))/2 = 2√3 ± √3: x = 3√3 or √3'),
        q('The curve y = x² + px + q has its vertex at (3, −2). Find p and q.', '(x − 3)² − 2 = x² − 6x + 7: p = −6, q = 7'),
        q('Show that the roots of x² + 2kx + k − 1 = 0 are real for all k.', 'Disc = 4k² − 4k + 4 = 4[(k − ½)² + ¾] > 0', undefined, 'P'),
        q('Solve 6/x² − 1/x − 1 = 0.', 'u = 1/x: 6u² − u − 1 = 0, u = ½ or −1/3, x = 2 or −3', undefined, 'E')
      ]),
      stretch('Stretch: sum and product of roots', [
        p('If ax² + bx + c = 0 has roots α and β, then a(x − α)(x − β) = ax² − a(α + β)x + aαβ. Comparing coefficients: α + β = −b/a and αβ = c/a. For 2x² − 5x − 3 = 0, the roots −½ and 3 sum to 5/2 and multiply to −3/2. This lets you find, say, α² + β² = (α + β)² − 2αβ without solving.')
      ]),
      link('The PMT Pure Year 1 chapter 2 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Factorise when possible: product = 0 means a factor = 0', 'Formula x = (−b ± √(b² − 4ac))/2a, especially for decimal answers', 'Completed square a(x + p)² + q: vertex (−p, q), line of symmetry x = −p', 'Discriminant > 0 two roots, = 0 repeated (tangent), < 0 none', 'Hidden quadratics: substitute u = x², 2^x, √x, 1/x; reject impossible u', 'Models: vertex gives max/min, reject roots outside the model'],
    checks: [mcq('lc-mqu-1', T2, 2, 'For which value of k does x² + 6x + k = 0 have a repeated root?', ['9', '36', '3', '−9'], '36 − 4k = 0, k = 9.')],
    quiz: [
      mcq('lq-mqu-1', T2, 1, 'The vertex of y = (x + 2)² − 5 is…', ['(−2, −5)', '(2, −5)', '(−2, 5)', '(2, 5)'], '(x + 2) is zero at x = −2.'),
      mcq('lq-mqu-2', T2, 2, 'x² + 4x + 7 = 0 has…', ['no real roots', 'two distinct real roots', 'a repeated root', 'exactly one positive root'], '16 − 28 < 0.'),
      num('lq-mqu-3', T2, 2, 'Find the positive root of x² − 2x − 4 = 0 to 3 s.f.', 3.24, 0.005, 'x = 1 + √5 = 3.236.'),
      num('lq-mqu-4', T2, 3, 'Solve 2^(2x) − 10(2^x) + 16 = 0. Give the larger value of x.', 3, 0, 'u = 2^x: (u − 2)(u − 8) = 0; 2^x = 8 gives x = 3.'),
      short('lq-mqu-5', T2, 3, 'Write 2x² + 8x + 3 in the form a(x + b)² + c.', ['2(x² + 4x) + 3', '2[(x + 2)² − 4] + 3', '2(x + 2)² − 5'], 'Factor 2 from the x terms.', 3)
    ]
  },

  {
    id: 'l-mrev-inequalities', topicId: T3, subject: 'maths', title: 'Equations and inequalities: simultaneous equations, quadratic inequalities and regions', minutes: 90, mode: 'revise',
    intro: 'Solving pairs of equations (linear and quadratic) and what the solutions mean on a graph, linear and quadratic inequalities, inequalities with x in the denominator, and shading regions with the right kind of boundary. Includes set notation, which Edexcel expects in answers.',
    blocks: [
      spec(
        'Solve simultaneous equations in two variables by elimination and by substitution, including one linear and one quadratic equation (Pure 2.4)',
        'Solve linear and quadratic inequalities in a single variable and interpret such inequalities graphically, including inequalities with brackets and fractions (Pure 2.5)',
        'Express solutions through correct use of "and" and "or", or through set notation (Pure 2.5)',
        'Represent linear and quadratic inequalities such as y > x + 1 and y > ax² + bx + c graphically (Pure 2.5)'
      ),
      keyterms([
        ['Simultaneous equations', 'Two equations that must both be true at once; solutions are intersection points of their graphs.'],
        ['Critical values', 'The values where an inequality becomes an equation; they split the number line into regions to test.'],
        ['Set notation', '{x : x < −3} ∪ {x : x > ½}. ∪ means "or" (union), ∩ means "and" (intersection).'],
        ['Strict inequality', '< or >: the boundary is not included (dashed line, open circle).']
      ]),
      prior(['Solve 2x + 3 = 11', 'x = 4'], ['Solve x² − x − 12 = 0', 'x = 4 or x = −3'], ['What happens to an inequality when you multiply both sides by −2?', 'The sign reverses']),

      h('Skill 1: linear simultaneous equations'),
      p('**Elimination:** scale the equations so one variable has the same coefficient, then add or subtract. **Substitution:** rearrange one equation for a variable and substitute into the other. Both work because any solution must satisfy both equations at once.'),
      ex('Example 1.1', 'Solve 3x + 2y = 8 and 5x − 3y = 7.',
        ['Make the y coefficients match: ×3 the first: 9x + 6y = 24; ×2 the second: 10x − 6y = 14', 'Add (the 6y and −6y cancel): 19x = 38, x = 2', 'Substitute: 6 + 2y = 8, y = 1', 'Check in the second: 10 − 3 = 7 ✓'],
        'x = 2, y = 1'),

      h('Skill 2: one linear and one quadratic'),
      p('Always use **substitution**: rearrange the linear equation and substitute into the quadratic. This gives a quadratic in one variable, which may have 2, 1 or 0 solutions, matching 2, 1 or 0 intersection points.'),
      ex('Example 2.1', 'Solve x + y = 7 and x² + y² = 25.',
        ['From the linear: y = 7 − x', 'Substitute: x² + (7 − x)² = 25', 'x² + 49 − 14x + x² = 25, so 2x² − 14x + 24 = 0', 'Divide by 2: x² − 7x + 12 = 0, (x − 3)(x − 4) = 0', 'x = 3 gives y = 4; x = 4 gives y = 3', 'Why pair them: each x has its own y from the linear equation. Writing x = 3, 4 and y = 4, 3 without pairing loses marks'],
        '(3, 4) and (4, 3)'),
      diagram(lineCircle, 'The two solutions are the two points where the line meets the circle.'),
      ex('Example 2.2', 'Solve x − y = 1 and x² + xy = 6.',
        ['y = x − 1', 'x² + x(x − 1) = 6, so 2x² − x − 6 = 0', '(2x + 3)(x − 2) = 0, x = 2 or −3/2', 'y = 1 or −5/2'],
        'x = 2, y = 1 or x = −3/2, y = −5/2'),
      ex('Example 2.3: tangents', 'Find the values of m for which the line y = mx + 2 is a tangent to y = x² + 3.',
        ['Substitute: x² + 3 = mx + 2, so x² − mx + 1 = 0', 'Tangent means the line touches once: one repeated root, so b² − 4ac = 0', 'm² − 4 = 0', 'Why the discriminant: the number of solutions of the combined equation equals the number of intersection points'],
        'm = 2 or m = −2'),
      exercise('Exercise A · Simultaneous equations', [
        q('Solve 2x − 5y = 1 and 3x + 2y = 11.', 'x = 3, y = 1'),
        q('Solve y = 2x − 1 and y = x² − 2x + 3, and interpret the result.', 'x² − 4x + 4 = 0, x = 2 (repeated), y = 3: the line is a tangent at (2, 3)'),
        q('Solve x + 2y = 3 and x² + 4y² = 5.', 'x = 3 − 2y: 8y² − 12y + 4 = 0, y = 1 or ½: (1, 1) and (2, ½)'),
        q('Show that the line y = x − 5 does not meet the curve y = x² − 3x.', 'x² − 4x + 5 = 0 has discriminant 16 − 20 < 0', undefined, 'P'),
        q('The line y = kx − 4 meets y = x² at two distinct points. Find the range of k.', 'x² − kx + 4 = 0: k² − 16 > 0, k < −4 or k > 4', undefined, 'E')
      ]),

      h('Skill 3: linear inequalities'),
      p('Solve like an equation, with one extra rule: **multiplying or dividing by a negative number reverses the inequality**. Why: −2 < 3, but multiplying by −1 gives 2 and −3, and 2 > −3.'),
      ex('Example 3.1', 'Find the set of values of x for which 3(x − 2) > 5x + 4 and 2x + 1 > −15.',
        ['First: 3x − 6 > 5x + 4, so −2x > 10', 'Divide by −2 and reverse: x < −5', 'Second: 2x > −16, x > −8', 'Both must hold ("and"): draw both on a number line; the overlap is −8 < x < −5'],
        '−8 < x < −5, or {x : x > −8} ∩ {x : x < −5}'),

      h('Skill 4: quadratic inequalities'),
      p('**Method:** (1) rearrange so one side is 0; (2) find the critical values by solving the equation; (3) sketch the parabola; (4) read off where the graph is above (> 0) or below (< 0) the x-axis.'),
      ex('Example 4.1', 'Solve x² − x − 12 ≤ 0 and 2x² + 5x − 3 > 0.',
        ['x² − x − 12 = (x − 4)(x + 3): critical values −3, 4', 'The ∪ curve is below (or on) the axis between the roots: −3 ≤ x ≤ 4', '2x² + 5x − 3 = (2x − 1)(x + 3): critical values −3, ½', 'Above the axis outside the roots: x < −3 or x > ½', 'Why a sketch beats guessing: a ∪ parabola is negative only between its roots, always'],
        '−3 ≤ x ≤ 4; x < −3 or x > ½, i.e. {x : x < −3} ∪ {x : x > ½}'),
      mistake('Writing "x < −3 and x > ½" for the second answer. No number is both less than −3 and greater than ½. Two separate regions are joined by **or** (∪).'),
      ex('Example 4.2: x in the denominator', 'Solve 6/x < 2, x ≠ 0.',
        ['You cannot multiply by x: you do not know if it is positive or negative, so you would not know whether to reverse the sign', 'Multiply both sides by x², which is always positive: 6x < 2x²', '2x² − 6x > 0, 2x(x − 3) > 0', 'Critical values 0 and 3; ∪ shape positive outside them'],
        'x < 0 or x > 3'),

      h('Skill 5: regions on graphs'),
      p('y > f(x) is the region **above** the curve y = f(x); y < f(x) is **below**. Use a **dashed** boundary for < or > (not included) and a **solid** one for ≤ or ≥. Test a point (often the origin) if unsure.'),
      ex('Example 5.1', 'Shade the region satisfying y > x² − 4 and y < 2 − x, and find where the boundaries meet.',
        ['Intersections: x² − 4 = 2 − x, so x² + x − 6 = 0, (x + 3)(x − 2) = 0', 'x = −3, y = 5; x = 2, y = 0', 'Above the parabola and below the line: the area enclosed between them', 'Both inequalities are strict, so both boundaries are dashed', 'Check with (0, 0): 0 > −4 ✓ and 0 < 2 ✓, so the origin is in the region'],
        'The region between the curves for −3 < x < 2'),
      diagram(regionSvg, 'The region satisfying both inequalities, with dashed boundaries because they are strict.'),
      exercise('Exercise B · Inequalities and regions', [
        q('Solve 4 − 3x ≤ 2x + 19.', 'x ≥ −3'),
        q('Solve x² − 5x − 14 > 0, giving your answer in set notation.', '{x : x < −2} ∪ {x : x > 7}'),
        q('Solve 3 − 2x − x² ≥ 0.', '−(x + 3)(x − 1) ≥ 0, so −3 ≤ x ≤ 1'),
        q('Find the set of values satisfying both x² − 7x + 10 < 0 and 3x + 5 < 17.', '2 < x < 5 and x < 4: 2 < x < 4'),
        q('Solve 5/x > 1.', 'x² > 0: 5x > x², x(x − 5) < 0, 0 < x < 5', undefined, 'P'),
        q('Describe, using inequalities, the region enclosed by y = x² − 2x and y = 2x (excluding boundaries).', 'y > x² − 2x and y < 2x (meeting at x = 0 and x = 4)', undefined, 'P'),
        q('Find the set of values of k for which x² + kx + 4 = 0 has real roots.', 'k² − 16 ≥ 0, k ≤ −4 or k ≥ 4', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('Solve the simultaneous equations\ny − 2x − 4 = 0\n4x² + y² + 20x = 0 [7]', 7,
        ['Substitutes y = 2x + 4 (M1)', '4x² + (2x + 4)² + 20x = 0 (M1)', '8x² + 36x + 16 = 0 → 2x² + 9x + 4 = 0 (A1)', '(2x + 1)(x + 4) = 0 (M1)', 'x = −½, x = −4 (A1)', 'y = 3, y = −4 (M1 A1)'],
        'Divide the quadratic by any common factor before factorising: it makes the numbers far easier.',
        ['y = 2x + 4', '(2x + 4)² = 4x² + 16x + 16', '4x² + 4x² + 16x + 16 + 20x = 0 → 8x² + 36x + 16 = 0', '÷4: 2x² + 9x + 4 = 0 → (2x + 1)(x + 4) = 0', 'x = −½: y = 3. x = −4: y = −4']),
      exam('Find the set of values of x for which\n(a) 2(3x − 1) < 4 − 3x [2]\n(b) 2x² − 5x − 3 < 0 [4]\n(c) both (a) and (b) are true. [1]', 7,
        ['(a) 9x < 6, x < 2/3 (M1 A1)', '(b) (2x + 1)(x − 3) critical values −½, 3 (M1 A1)', '(b) −½ < x < 3 (M1 A1)', '(c) −½ < x < 2/3 (B1)'],
        undefined,
        ['6x − 2 < 4 − 3x → 9x < 6 → x < 2/3', '(2x + 1)(x − 3) < 0: between the roots, −½ < x < 3', 'Overlap on a number line: −½ < x < 2/3']),
      exercise('Mixed exercise · whole topic', [
        q('Solve 2x + y = 5 and x² − y² = 3.', 'y = 5 − 2x: 3x² − 20x + 28 = 0, x = 2 or 14/3: (2, 1), (14/3, −13/3)'),
        q('Solve x(x − 3) ≥ 10.', 'x² − 3x − 10 ≥ 0: x ≤ −2 or x ≥ 5'),
        q('For which k does y = 2x + k meet y = x² + 1 at exactly one point?', 'x² − 2x + 1 − k = 0: 4 − 4(1 − k) = 0, k = 0'),
        q('Solve (x − 1)/(x + 2) > 0.', 'Multiply by (x + 2)²: (x − 1)(x + 2) > 0, x < −2 or x > 1', undefined, 'P'),
        q('A rectangular pen has perimeter 40 m and area at least 96 m². Find the possible lengths.', 'x(20 − x) ≥ 96: x² − 20x + 96 ≤ 0, 8 ≤ x ≤ 12', undefined, 'E')
      ]),
      stretch('Stretch: three unknowns', [
        p('Three linear equations in x, y and z can be solved by eliminating the same variable twice to get two equations in two unknowns. Geometrically each equation is a plane in 3D, and the solution is where all three planes meet: a point, a line, or nowhere. This links to the 3D vectors topic.')
      ]),
      link('The PMT Pure Year 1 chapter 3 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Linear pair: elimination or substitution', 'Linear + quadratic: substitute the linear into the quadratic; pair each x with its y', 'Solutions = intersection points; discriminant gives the number (tangent when = 0)', 'Dividing or multiplying by a negative reverses the inequality', 'Quadratic inequality: critical values + sketch; > 0 outside roots, < 0 between (for a > 0)', 'x in denominator: multiply by x²', 'Regions: above/below, dashed for strict, solid for ≤ ≥; use set notation ∪ and ∩'],
    checks: [mcq('lc-min-1', T3, 2, 'The solution of x² − 9 > 0 is…', ['x < −3 or x > 3', '−3 < x < 3', 'x > 3', 'x > ±3'], 'The ∪ curve is positive outside the roots.')],
    quiz: [
      mcq('lq-min-1', T3, 1, 'Solve −2x > 8.', ['x < −4', 'x > −4', 'x < 4', 'x > 4'], 'Divide by −2 and reverse.'),
      mcq('lq-min-2', T3, 2, 'For a strict inequality y < 3x + 1 the boundary line is drawn…', ['dashed', 'solid', 'dotted only above', 'not at all'], 'Points on the line are not included.'),
      num('lq-min-3', T3, 2, 'The line y = x + c is a tangent to y = x² + 3x. Find c.', -1, 0, 'x² + 2x − c = 0: 4 + 4c = 0, c = −1.'),
      mcq('lq-min-4', T3, 2, 'Which is the solution of (x − 2)(x + 5) ≤ 0?', ['−5 ≤ x ≤ 2', 'x ≤ −5 or x ≥ 2', '−2 ≤ x ≤ 5', 'x ≤ 2'], 'Between the roots.'),
      short('lq-min-5', T3, 3, 'Solve y = x + 1 and x² + y² = 13.', ['x² + (x + 1)² = 13 → 2x² + 2x − 12 = 0', 'x² + x − 6 = 0: x = 2 or −3', '(2, 3) and (−3, −2)'], 'Substitute and pair the values.', 3)
    ]
  }
]
