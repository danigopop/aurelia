import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 1, chapters 7–8 (algebraic methods and proof, the binomial expansion), revision style
// in the l-mrev-parametric format.

const T7 = 'maths-pure1-7', T8 = 'maths-pure1-8'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(0), Y(ymin), X(0), Y(ymax) - 8, { width: 1.2, opacity: 0.6 }) +
    text(X(xmax) + 6, Y(0) + 16, 'x', { size: 11 }) + text(X(0) + 10, Y(ymax) - 2, 'y', { size: 11 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c })
  return { X, Y, axes, curve }
}
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
const mono = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'end') => `<text x="${x}" y="${y}" font-family="ui-monospace, Menlo, monospace" font-size="13" text-anchor="${anchor}" style="fill:${c ?? 'currentColor'}">${s}</text>`

const longDivision = svg(600, 230, [
  mono(330, 30, '2x²  + 5x  −  3', col.gold),
  line(150, 38, 340, 38, { width: 1.4 }), line(150, 38, 145, 52, { width: 1.4 }),
  mono(140, 54, 'x − 1'), mono(330, 54, '2x³ + 3x² − 8x + 3'),
  mono(260, 76, '2x³ − 2x²', col.blue), line(185, 82, 265, 82, { opacity: 0.5 }),
  mono(300, 100, '5x² − 8x'), mono(300, 122, '5x² − 5x', col.blue), line(232, 128, 305, 128, { opacity: 0.5 }),
  mono(330, 146, '−3x + 3'), mono(330, 168, '−3x + 3', col.blue), line(262, 174, 336, 174, { opacity: 0.5 }),
  mono(330, 192, '0', col.green),
  lbl(370, 54, '1. 2x³ divided by x is 2x²', undefined, 'start', 11),
  lbl(370, 76, '2. 2x²(x − 1), subtract', col.blue, 'start', 11),
  lbl(370, 100, '3. bring down −8x, repeat', undefined, 'start', 11),
  lbl(370, 146, '4. bring down +3, repeat', undefined, 'start', 11),
  lbl(370, 192, 'remainder 0: (x − 1) is a factor', col.green, 'start', 11),
  lbl(300, 222, '2x³ + 3x² − 8x + 3 = (x − 1)(2x² + 5x − 3) = (x − 1)(2x − 1)(x + 3)', col.gold, 'middle', 11.5)
].join(''))

const factorGraph = (() => {
  const F = frame(50, 20, 330, 210, -1.8, 3.6, -10, 6)
  const fn = (x: number) => 2 * x ** 3 - 5 * x ** 2 - 4 * x + 3
  return svg(620, 260, [
    F.axes, F.curve(fn, -1.45, 3.45),
    dot(F.X(-1), F.Y(0)), dot(F.X(0.5), F.Y(0)), dot(F.X(3), F.Y(0)), dot(F.X(0), F.Y(3), col.purple),
    lbl(F.X(-1) - 4, F.Y(0) + 18, '−1', undefined, 'end'), lbl(F.X(0.5) + 4, F.Y(0) - 8, '½', undefined, 'start'), lbl(F.X(3) + 6, F.Y(0) + 18, '3', undefined, 'start'),
    lbl(F.X(0) + 8, F.Y(3) - 4, '(0, 3)', col.purple, 'start', 10),
    lbl(410, 50, 'f(x) = 2x³ − 5x² − 4x + 3', col.blue, 'start', 11.5),
    lbl(410, 76, 'f(3) = 54 − 45 − 12 + 3 = 0', undefined, 'start', 11),
    lbl(410, 96, 'so (x − 3) is a factor', undefined, 'start', 11),
    lbl(410, 124, 'f(x) = (x − 3)(2x − 1)(x + 1)', col.gold, 'start', 11.5),
    lbl(410, 154, 'Each root a on the graph', undefined, 'start', 10.5), lbl(410, 170, 'gives a factor (x − a).', undefined, 'start', 10.5),
    lbl(410, 196, 'Root ½ gives (2x − 1).', undefined, 'start', 10.5)
  ].join(''))
})()

const proofMethods = svg(640, 170, [
  box(10, 20, 200, 130, '', { color: col.blue }), lbl(110, 44, 'Deduction', col.blue, 'middle', 13),
  lbl(110, 70, 'Start from known facts,', undefined, 'middle', 10.5), lbl(110, 86, 'use algebra to reach', undefined, 'middle', 10.5), lbl(110, 102, 'the statement for ALL n.', undefined, 'middle', 10.5), lbl(110, 128, 'e.g. even = 2n, odd = 2n + 1', col.blue, 'middle', 10),
  box(220, 20, 200, 130, '', { color: col.purple }), lbl(320, 44, 'Exhaustion', col.purple, 'middle', 13),
  lbl(320, 70, 'Split into a finite set', undefined, 'middle', 10.5), lbl(320, 86, 'of cases that cover', undefined, 'middle', 10.5), lbl(320, 102, 'everything; prove each.', undefined, 'middle', 10.5), lbl(320, 128, 'e.g. n = 3k, 3k + 1, 3k + 2', col.purple, 'middle', 10),
  box(430, 20, 200, 130, '', { color: col.rose }), lbl(530, 44, 'Counter-example', col.rose, 'middle', 13),
  lbl(530, 70, 'ONE case where the', undefined, 'middle', 10.5), lbl(530, 86, 'statement fails disproves', undefined, 'middle', 10.5), lbl(530, 102, 'it. Examples never prove.', undefined, 'middle', 10.5), lbl(530, 128, 'e.g. n = 40 in n² + n + 41', col.rose, 'middle', 10)
].join(''))

const pascal = (() => {
  const rows: number[][] = [[1]]
  for (let i = 1; i <= 6; i++) { const r = [1]; for (let j = 1; j < i; j++) r.push(rows[i - 1][j - 1] + rows[i - 1][j]); r.push(1); rows.push(r) }
  const out: string[] = []
  rows.forEach((r, i) => {
    out.push(lbl(40, 34 + i * 30, `n = ${i}`, undefined, 'start', 10))
    r.forEach((v, j) => {
      const cx = 260 + (j - i / 2) * 50, cy = 30 + i * 30
      const hl = i === 5
      out.push(text(cx, cy + 4, String(v), { size: 12.5, weight: hl ? 700 : 500, color: hl ? col.gold : undefined }))
    })
  })
  out.push(line(214, 158, 230, 170, { color: col.blue, opacity: 0.8 }), line(256, 158, 240, 170, { color: col.blue, opacity: 0.8 }))
  out.push(lbl(470, 60, 'Each entry is the sum of', undefined, 'start', 11), lbl(470, 76, 'the two above it (4 + 6 = 10).', col.blue, 'start', 11))
  out.push(lbl(470, 110, 'Row n gives the coefficients', undefined, 'start', 11), lbl(470, 126, 'of (a + b)ⁿ.', undefined, 'start', 11))
  out.push(lbl(470, 160, '(a + b)⁵ = a⁵ + 5a⁴b + 10a³b²', col.gold, 'start', 11), lbl(470, 176, '+ 10a²b³ + 5ab⁴ + b⁵', col.gold, 'start', 11))
  out.push(lbl(470, 210, 'Entry r in row n = ⁿCᵣ', undefined, 'start', 11), lbl(470, 226, '(counting from r = 0)', undefined, 'start', 10))
  return svg(680, 250, out.join(''))
})()

const termAnatomy = svg(620, 150, [
  text(310, 60, 'ⁿCᵣ  ×  aⁿ⁻ʳ  ×  bʳ', { size: 22, weight: 700 }),
  arrow(225, 72, 150, 108, { color: col.gold }), lbl(150, 124, 'how many ways to choose', col.gold, 'middle'), lbl(150, 138, 'r of the n brackets to give b', col.gold, 'middle'),
  arrow(310, 72, 310, 108, { color: col.blue }), lbl(310, 124, 'the other n − r brackets', col.blue, 'middle'), lbl(310, 138, 'each give a', col.blue, 'middle'),
  arrow(392, 72, 470, 108, { color: col.purple }), lbl(470, 124, 'r brackets give b', col.purple, 'middle'), lbl(470, 138, '(powers add to n)', col.purple, 'middle'),
  lbl(310, 22, 'The general term of (a + b)ⁿ: the term in bʳ', undefined, 'middle', 11)
].join(''))

export const mathsPure1cLessons: Lesson[] = [
  {
    id: 'l-mrev-algproof', topicId: T7, subject: 'maths', title: 'Algebraic methods: fractions, division, the factor theorem and proof', minutes: 90, mode: 'revise',
    intro: 'Simplifying algebraic fractions, dividing polynomials, the factor theorem (with the reason it works), fully factorising cubics, and the three proof methods in Year 1: deduction, exhaustion and disproof by counter-example. Every step says why it is allowed.',
    blocks: [
      spec(
        'Simplify rational expressions, including by factorising and cancelling, and algebraic division by linear expressions only (Pure 2.6)',
        'Manipulate polynomials algebraically, including expanding brackets, collecting like terms, factorisation and simple algebraic division; use of the factor theorem (Pure 2.6)',
        'Understand and use the structure of mathematical proof: proof by deduction, proof by exhaustion, disproof by counter-example (Pure 1.1)'
      ),
      keyterms([
        ['Polynomial', 'A sum of terms axⁿ with whole-number powers, e.g. 2x³ + 3x² − 8x + 3.'],
        ['Factor theorem', 'For a polynomial f: f(a) = 0 exactly when (x − a) is a factor; f(b/a) = 0 exactly when (ax − b) is a factor.'],
        ['Proof', 'A logical argument that a statement is true in every case it covers.'],
        ['Counter-example', 'A single case for which a statement is false.']
      ]),
      prior(['Factorise x² + x − 6', '(x + 3)(x − 2)'], ['Expand (x − 1)(2x² + 5x − 3)', '2x³ + 3x² − 8x + 3'], ['Write a general even number and a general odd number', '2n and 2n + 1']),

      h('Skill 1: simplifying algebraic fractions'),
      p('**The rule:** you can only cancel a factor that multiplies the whole of the top and the whole of the bottom. So factorise both first. **Why:** a fraction ab/ac = (b/c) × (a/a), and a/a = 1. There is no such rule for a + b over a + c.'),
      ex('Example 1.1', 'Simplify (a) (x² − 9)/(x² + x − 6) (b) (2x² + 7x + 3)/(x² − 9).',
        ['(a) Factorise: (x + 3)(x − 3)/[(x + 3)(x − 2)]', 'Cancel the common factor (x + 3)', '(b) (x + 3)(2x + 1)/[(x + 3)(x − 3)] = (2x + 1)/(x − 3)', 'Why the domain matters: the original is undefined at x = −3 even though the simplified one is not, so strictly x ≠ −3'],
        '(x − 3)/(x − 2); (2x + 1)/(x − 3)'),
      mistake('(x + 3)/(x + 5) does not simplify to 3/5. The x is added, not multiplied, so it is not a common factor. Test it: x = 1 gives 4/6 = ⅔, not 3/5.'),

      h('Skill 2: dividing polynomials'),
      diagram(longDivision, 'Polynomial long division works exactly like number long division: divide the leading terms, multiply back, subtract, bring down.'),
      p('**Why it works:** each step removes the highest power. After subtracting 2x²(x − 1), no x³ term is left; after 5x(x − 1), no x² is left, and so on. When the remainder is 0, the divisor fits exactly: it is a factor.'),
      tip('Include zero terms for missing powers. To divide x³ − 7x − 6, write it as x³ + 0x² − 7x − 6 so the columns line up.'),
      ex('Example 2.1', 'Divide x³ − 7x − 6 by (x + 1) and hence factorise it fully.',
        ['x³ ÷ x = x²; x²(x + 1) = x³ + x²; subtract: −x² − 7x', '−x² ÷ x = −x; −x(x + 1) = −x² − x; subtract: −6x − 6', '−6x ÷ x = −6; −6(x + 1) = −6x − 6; remainder 0', 'Quotient x² − x − 6 = (x − 3)(x + 2)'],
        '(x + 1)(x − 3)(x + 2)'),

      h('Skill 3: the factor theorem'),
      f('f(a) = 0  ⟺  (x − a) is a factor of f(x)', 'Factor theorem'),
      p('**Why it is true:** dividing f(x) by (x − a) gives f(x) = (x − a)Q(x) + R, where R is a number (the remainder has a lower degree than x − a, which is degree 1). Put x = a: f(a) = 0 × Q(a) + R = R. So f(a) = 0 exactly when the remainder is 0, which means (x − a) divides exactly.'),
      diagram(factorGraph, 'Every root a of the cubic gives a factor (x − a). The root ½ gives (2x − 1).'),
      ex('Example 3.1', 'Show that (x + 2) is a factor of x³ + x² − 4x − 4, and factorise fully.',
        ['(x + 2) = (x − (−2)), so test f(−2)', 'f(−2) = −8 + 4 + 8 − 4 = 0, so (x + 2) is a factor', 'Divide (or compare coefficients): x³ + x² − 4x − 4 = (x + 2)(x² − x − 2)', 'x² − x − 2 = (x − 2)(x + 1)'],
        '(x + 2)(x − 2)(x + 1)'),
      ex('Example 3.2: finding an unknown', 'f(x) = 2x³ + kx² − 5x + 6 has (x − 2) as a factor. Find k and factorise f(x) fully.',
        ['f(2) = 0: 16 + 4k − 10 + 6 = 0', '12 + 4k = 0, so k = −3', 'f(x) = 2x³ − 3x² − 5x + 6 = (x − 2)(2x² + x − 3)', '2x² + x − 3 = (2x + 3)(x − 1)'],
        'k = −3; (x − 2)(2x + 3)(x − 1)'),
      tip('Comparing coefficients is quicker than long division: write (x − 2)(ax² + bx + c), then a is the x³ coefficient divided by 1 (2), c is the constant divided by −2 (−3), and the x² term finds b.'),
      tryIt(mcq('lmap-1', T7, 2, 'Which is a factor of x³ − 2x² − 5x + 6?', ['(x − 1)', '(x + 1)', '(x − 2)', '(x + 3)'], 'f(1) = 1 − 2 − 5 + 6 = 0.')),

      h('Skill 4: proof'),
      diagram(proofMethods, 'The three Year 1 proof methods. A proof must work for every case; a single failure disproves.'),
      ex('Example 4.1: deduction', 'Prove that (n + 1)² − (n − 1)² is a multiple of 4 for all integers n.',
        ['Expand: (n² + 2n + 1) − (n² − 2n + 1)', '= 4n', 'n is an integer, so 4n is a multiple of 4', 'Write a conclusion: "so (n + 1)² − (n − 1)² is a multiple of 4 for all integers n"'],
        '= 4n, a multiple of 4'),
      ex('Example 4.2: completing the square', 'Prove that x² − 6x + 10 > 0 for all real x.',
        ['Complete the square: x² − 6x + 10 = (x − 3)² + 1', '(x − 3)² ≥ 0 for all real x (a square is never negative)', 'So (x − 3)² + 1 ≥ 1 > 0'],
        'Always positive (minimum value 1)'),
      ex('Example 4.3: exhaustion', 'Prove that every square number is either a multiple of 3 or one more than a multiple of 3.',
        ['Every integer is 3k, 3k + 1 or 3k + 2 for some integer k (these cases cover everything)', '(3k)² = 9k² = 3(3k²): a multiple of 3', '(3k + 1)² = 9k² + 6k + 1 = 3(3k² + 2k) + 1', '(3k + 2)² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1', 'Every case is a multiple of 3 or one more than a multiple of 3'],
        'Proved in all three cases'),
      ex('Example 4.4: counter-example', 'Disprove: "n² + n + 41 is prime for every positive integer n".',
        ['It is prime for n = 1 to 39, so testing small values would mislead you', 'n = 40: 1600 + 40 + 41 = 1681 = 41²', '1681 is not prime'],
        'n = 40 gives 41², so the statement is false'),
      watch('A proof needs a conclusion sentence that repeats the statement. Showing a few numerical examples is never a proof. To disprove, state the counter-example AND show it fails.'),
      exercise('Exercise A · Fractions, division, factor theorem and proof', [
        q('Simplify (x² − 4x)/(x² − 16).', 'x/(x + 4)'),
        q('Divide 3x³ − 2x² + 5 by (x − 2) and state the remainder.', 'Quotient 3x² + 4x + 8, remainder 21 (check: f(2) = 24 − 8 + 5 = 21)'),
        q('Show that (2x − 1) is a factor of 2x³ − 5x² − 4x + 3 and factorise fully.', 'f(½) = ¼ − 5/4 − 2 + 3 = 0; (2x − 1)(x − 3)(x + 1)'),
        q('Prove that the sum of any three consecutive integers is a multiple of 3.', 'n + (n + 1) + (n + 2) = 3(n + 1)', undefined, 'P'),
        q('Prove that the product of two odd numbers is odd.', '(2m + 1)(2n + 1) = 2(2mn + m + n) + 1', undefined, 'P'),
        q('Disprove: "2ⁿ + 1 is prime for all positive integers n".', 'n = 3: 9 = 3 × 3', undefined, 'P'),
        q('Prove by exhaustion that n² + 2 is not divisible by 4 for any integer n.', 'n even: 4k² + 2 leaves remainder 2; n odd: 4k² + 4k + 3 leaves remainder 3', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('f(x) = 2x³ − 5x² − 4x + 3\n(a) Use the factor theorem to show that (x − 3) is a factor of f(x). [2]\n(b) Hence factorise f(x) completely. [3]\n(c) Hence solve 2(8ʸ) − 5(4ʸ) − 4(2ʸ) + 3 = 0, giving answers to 3 s.f. where appropriate. [3]', 8,
        ['(a) f(3) = 54 − 45 − 12 + 3 (M1)', '(a) = 0, so (x − 3) is a factor (A1)', '(b) f(x) = (x − 3)(2x² + x − 1) (M1 A1)', '(b) = (x − 3)(2x − 1)(x + 1) (A1)', '(c) Let x = 2ʸ: 8ʸ = x³, 4ʸ = x² (M1)', '(c) 2ʸ = 3 or ½ (2ʸ = −1 has no solution) (A1)', '(c) y = log₂3 = 1.58, y = −1 (A1)'],
        'In (c), say why 2ʸ = −1 is rejected: 2ʸ > 0 for all y. "Hence" means use (b).',
        ['f(3) = 0', '(x − 3)(2x² + x − 1) = (x − 3)(2x − 1)(x + 1)', '8ʸ = (2ʸ)³, 4ʸ = (2ʸ)²', '2ʸ = 3 ⇒ y = ln 3/ln 2 = 1.58; 2ʸ = ½ ⇒ y = −1']),
      exam('Prove that n³ − n is a multiple of 6 for all integers n. [4]', 4,
        ['Factorise: n(n² − 1) = (n − 1)n(n + 1) (M1)', 'Three consecutive integers (A1)', 'At least one is even and exactly one is a multiple of 3 (M1)', 'So the product is divisible by 2 × 3 = 6 (A1)'],
        'The argument about 2 and 3 must be stated; "it works for n = 1, 2, 3" scores nothing.',
        ['n³ − n = (n − 1)n(n + 1)', 'Among three consecutive integers one is a multiple of 3 and at least one is even', '2 and 3 share no factors, so 6 divides the product']),
      stretch('The remainder theorem', [
        p('The proof of the factor theorem gives more: the remainder when f(x) is divided by (x − a) is f(a). So the remainder when 3x³ − 2x² + 5 is divided by (x − 2) is f(2) = 21 without any division. Edexcel A level only requires the factor theorem, but the remainder theorem is a quick check on any long division.')
      ]),
      link('PMT\'s Pure Year 1 chapter 7 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Factorise top and bottom, then cancel common factors only', 'Long division: divide leading terms, multiply back, subtract, bring down; include 0x terms', 'f(a) = 0 ⟺ (x − a) is a factor, because f(a) is the remainder', 'Proof by deduction (general n), exhaustion (all cases) or counter-example (one failure)', 'End every proof with a conclusion that restates the claim'],
    checks: [mcq('lc-map-1', T7, 2, 'f(x) = x³ − 4x² + x + 6. f(2) = 0. So…', ['(x − 2) is a factor', '(x + 2) is a factor', '2 is the remainder', 'x = −2 is a root'], 'f(a) = 0 ⟹ (x − a) is a factor.')],
    quiz: [
      mcq('lq-map-1', T7, 1, 'Simplify (x² − 1)/(x + 1).', ['x − 1', 'x', 'x + 1', '−1'], '(x + 1)(x − 1)/(x + 1).'),
      mcq('lq-map-2', T7, 2, 'Which method proves "every square is 0 or 1 more than a multiple of 4"?', ['Exhaustion (n even, n odd)', 'Counter-example', 'Testing n = 1 to 10', 'Factor theorem'], 'Split into the cases that cover all integers.'),
      num('lq-map-3', T7, 2, '(x − 2) is a factor of 2x³ + kx² − 5x + 6. Find k.', -3, 0, '16 + 4k − 10 + 6 = 0.'),
      num('lq-map-4', T7, 3, 'Find the remainder when 3x³ − 2x² + 5 is divided by (x − 2).', 21, 0, 'f(2) = 24 − 8 + 5.'),
      short('lq-map-5', T7, 3, 'Prove that (n + 1)² − (n − 1)² is a multiple of 4 for all integers n.', ['Expand both squares', '= 4n', 'n is an integer so 4n is a multiple of 4 (conclusion)'], 'Deduction with a conclusion sentence.', 3)
    ]
  },

  {
    id: 'l-mrev-binomial', topicId: T8, subject: 'maths', title: 'The binomial expansion: Pascal, ⁿCᵣ, coefficients and approximations', minutes: 80, mode: 'revise',
    intro: 'Expanding (a + bx)ⁿ for positive whole n using Pascal\'s triangle and ⁿCᵣ (and why ⁿCᵣ counts the terms), finding a single coefficient, unknown constants, products of brackets, terms independent of x, and using an expansion to estimate a power. Every step says why it works.',
    blocks: [
      spec(
        'Understand and use the binomial expansion of (a + bx)ⁿ for positive integer n; the notations n! and ⁿCᵣ; link to binomial probabilities (Pure 4.1)'
      ),
      keyterms([
        ['Binomial', 'An expression with two terms, e.g. (2 + x).'],
        ['n! (n factorial)', 'n × (n − 1) × … × 2 × 1; 0! = 1.'],
        ['ⁿCᵣ', 'n!/(r!(n − r)!): the number of ways to choose r items from n. Also written (n r) in a column.'],
        ['Ascending powers of x', 'Constant first, then x, x², … .']
      ]),
      prior(['Expand (1 + x)²', '1 + 2x + x²'], ['(−2)³ = ?', '−8'], ['(3x)² = ?', '9x² (square the 3 as well)']),

      h('Skill 1: Pascal\'s triangle and ⁿCᵣ'),
      diagram(pascal, 'Pascal\'s triangle. Row 5 (gold) gives the coefficients of (a + b)⁵.'),
      p('**Why the triangle works:** (a + b)⁵ = (a + b)(a + b)⁴. Each term of (a + b)⁵ comes either from a × (a term of the 4th power) or from b × (a term of the 4th power). So each coefficient is the sum of the two above it.'),
      f('ⁿCᵣ = n!/(r!(n − r)!)', 'Number of ways to choose r from n (calculator: nCr button)'),
      diagram(termAnatomy, 'Why ⁿCᵣ appears: expanding n brackets, the term with bʳ comes from choosing b from exactly r of them.'),
      f('(a + b)ⁿ = aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCᵣaⁿ⁻ʳbʳ + … + bⁿ', 'Binomial expansion (formula book), n a positive integer'),
      ex('Example 1.1', 'Expand (2 + x)⁵ fully.',
        ['Coefficients from row 5: 1, 5, 10, 10, 5, 1', 'Powers of 2 go down from 5, powers of x go up from 0: they always add to 5', '1(2⁵) + 5(2⁴)x + 10(2³)x² + 10(2²)x³ + 5(2)x⁴ + x⁵', '= 32 + 80x + 80x² + 40x³ + 10x⁴ + x⁵'],
        '32 + 80x + 80x² + 40x³ + 10x⁴ + x⁵'),
      ex('Example 1.2: negative terms and coefficients of x', 'Find the first four terms, in ascending powers of x, of (1 − x/2)¹⁰.',
        ['a = 1, b = −x/2. Put brackets round b, because the sign and the ½ are both raised to the power', '1 + ¹⁰C₁(−x/2) + ¹⁰C₂(−x/2)² + ¹⁰C₃(−x/2)³', '= 1 + 10(−x/2) + 45(x²/4) + 120(−x³/8)', '= 1 − 5x + (45/4)x² − 15x³'],
        '1 − 5x + 45x²/4 − 15x³'),
      mistake('(3x)² is 9x², not 3x². Always bracket the whole of b, e.g. (−2x)³ = −8x³. Forgetting the bracket is the most common lost mark in this topic.'),
      tryIt(mcq('lmbn-1', T8, 2, 'The coefficient of x² in (1 + 3x)⁸ is…', ['252', '28', '84', '756'], '⁸C₂ × 3² = 28 × 9.')),

      h('Skill 2: finding one coefficient'),
      p('Use the general term ⁿCᵣ aⁿ⁻ʳ bʳ: decide which r gives the power you want, then work out just that term.'),
      ex('Example 2.1', 'Find the coefficient of x³ in the expansion of (3 − 2x)⁷.',
        ['b = −2x, so x³ comes from r = 3', 'Term = ⁷C₃ × 3⁴ × (−2x)³', '= 35 × 81 × (−8x³)', 'Check the sign: odd power of a negative is negative'],
        '−22 680'),
      ex('Example 2.2: an unknown constant', 'The coefficient of x² in (1 + kx)⁸ is 63. Find the possible values of k.',
        ['x² term: ⁸C₂(kx)² = 28k²x²', '28k² = 63, k² = 9/4', 'Both signs give the same k²'],
        'k = ±3/2'),
      ex('Example 2.3: a product of brackets', 'Find the coefficient of x² in (1 + 2x)(1 − x)⁶.',
        ['(1 − x)⁶ = 1 − 6x + 15x² − … (only need up to x²)', 'x² terms come from 1 × 15x² and 2x × (−6x)', '15 − 12'],
        '3'),
      ex('Example 2.4: the term independent of x', 'Find the term independent of x in (x + 2/x)⁶.',
        ['General term: ⁶Cᵣ x⁶⁻ʳ(2/x)ʳ = ⁶Cᵣ 2ʳ x⁶⁻²ʳ', 'Independent of x means power 0: 6 − 2r = 0, r = 3', '⁶C₃ × 2³ = 20 × 8'],
        '160'),
      tip('"Independent of x" means the constant term. Find the power of x in the general term as a function of r and set it to 0.'),

      h('Skill 3: approximations'),
      p('**Why it works:** if x is small, x², x³, … are much smaller (0.01² = 0.0001). So the first few terms give a very good estimate, and later terms barely change it.'),
      ex('Example 3.1', 'Use the first four terms of (1 − x/2)¹⁰ to estimate 0.995¹⁰.',
        ['Choose x: 1 − x/2 = 0.995 gives x = 0.01', '1 − 5(0.01) + (45/4)(0.0001) − 15(0.000001)', '= 1 − 0.05 + 0.001125 − 0.000015', 'Calculator: 0.995¹⁰ = 0.951110…, so the estimate is correct to 5 d.p.'],
        '≈ 0.95111'),
      watch('Show how you chose x. Writing "x = 0.01" and substituting it into your expansion is what earns the marks; a calculator answer alone scores nothing.'),
      exercise('Exercise A · Binomial expansion', [
        q('Expand (3 + x)⁴.', '81 + 108x + 54x² + 12x³ + x⁴'),
        q('Find the first three terms of (1 + 3x)⁸ in ascending powers of x.', '1 + 24x + 252x²'),
        q('Find ¹⁰C₄.', '210'),
        q('Show that there is no x² term in (1 + x)⁵(1 − 2x).', '(1 + 5x + 10x² …)(1 − 2x): x² coefficient 10 − 10 = 0', undefined, 'P'),
        q('Find the term independent of x in (2x − 1/x)⁸.', 'r = 4: ⁸C₄ 2⁴ (−1)⁴ = 70 × 16 = 1120', undefined, 'P'),
        q('The coefficient of x in (2 + ax)⁶ is 576. Find a.', '⁶C₁ 2⁵ a = 192a = 576, a = 3', undefined, 'P'),
        q('In (1 + px)ⁿ the coefficient of x is 12 and of x² is 60. Find n and p.', 'np = 12, n(n − 1)p²/2 = 60 ⇒ (n − 1)p = 10 ⇒ p = 2, n = 6', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('(a) Find the first four terms, in ascending powers of x, of (2 − 3x)⁶, simplifying each term. [4]\n(b) Use your expansion with a suitable value of x to estimate 1.97⁶, giving your answer to 4 d.p. [2]', 6,
        ['(a) 2⁶ = 64 (B1)', '(a) ⁶C₁2⁵(−3x) = −576x (M1)', '(a) ⁶C₂2⁴(−3x)² = 2160x² (A1)', '(a) ⁶C₃2³(−3x)³ = −4320x³ (A1)', '(b) 2 − 3x = 1.97 ⇒ x = 0.01 (M1)', '(b) 64 − 5.76 + 0.216 − 0.00432 = 58.4517 (A1)'],
        'Brackets: (−3x)² = 9x², (−3x)³ = −27x³. The calculator value is 58.45173…, which is a good check.',
        ['64', '6 × 32 × (−3x) = −576x', '15 × 16 × 9x² = 2160x²', '20 × 8 × (−27x³) = −4320x³', 'x = 0.01: 58.45168 ≈ 58.4517']),
      exam('(a) Find the first 3 terms, in ascending powers of x, of (1 + kx)⁸, where k is a constant. [2]\n(b) Given that the coefficient of x² in (2 − x)(1 + kx)⁸ is 208, find the possible values of k. [4]', 6,
        ['(a) 1 + 8kx + 28k²x² (M1 A1)', '(b) x² terms: 2 × 28k² and −x × 8kx (M1)', '(b) 56k² − 8k = 208 (A1)', '(b) 7k² − k − 26 = 0 ⇒ (k − 2)(7k + 13) = 0 (M1)', '(b) k = 2 or k = −13/7 (A1)'],
        undefined,
        ['(1 + kx)⁸ = 1 + 8kx + 28k²x² + …', 'x² coefficient: 2(28k²) − 8k = 56k² − 8k', '56k² − 8k − 208 = 0 ⇒ 7k² − k − 26 = 0', '(k − 2)(7k + 13) = 0', 'k = 2 or k = −13/7']),
      stretch('From Pascal to probability', [
        p('ⁿCᵣ is also the number of ways of getting exactly r successes in n trials, which is why it appears in the binomial distribution: P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ. In fact, the probabilities are just the terms of the expansion of (q + p)ⁿ with q = 1 − p, which is why they add up to (q + p)ⁿ = 1ⁿ = 1.')
      ]),
      link('PMT\'s Pure Year 1 chapter 8 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Pascal\'s row n gives the coefficients of (a + b)ⁿ; each entry is the sum of the two above', 'ⁿCᵣ = n!/(r!(n − r)!) counts the ways b can be chosen from r of the n brackets', 'General term ⁿCᵣ aⁿ⁻ʳ bʳ; powers of a and b add to n', 'Always bracket b: (−2x)³ = −8x³', 'Small x: the first few terms give a good approximation; state the value of x used'],
    checks: [mcq('lc-mbn-1', T8, 2, '⁵C₂ = ?', ['10', '20', '5', '60'], '5!/(2! 3!) = 120/12.')],
    quiz: [
      mcq('lq-mbn-1', T8, 1, 'How many terms are in the expansion of (a + b)⁷?', ['8', '7', '6', '14'], 'r runs from 0 to 7.'),
      mcq('lq-mbn-2', T8, 2, 'The x³ term of (1 − 2x)⁵ is…', ['−80x³', '80x³', '−10x³', '−40x³'], '10 × (−2x)³ = 10 × (−8x³).'),
      num('lq-mbn-3', T8, 2, 'Coefficient of x² in (2 + x)⁵?', 80, 0, '⁵C₂ × 2³ = 10 × 8.'),
      num('lq-mbn-4', T8, 3, 'Term independent of x in (x + 2/x)⁶?', 160, 0, 'r = 3: 20 × 8.'),
      short('lq-mbn-5', T8, 3, 'The coefficient of x² in (1 + kx)⁸ is 63. Find k.', ['⁸C₂ k² = 28k²', '28k² = 63', 'k = ±3/2'], 'Both signs.', 3)
    ]
  }
]
