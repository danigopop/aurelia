import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 2, chapters 1 to 4 (algebraic methods, functions and graphs, sequences and series,
// binomial expansion for rational n), revision style in the l-mrev-parametric format. All values checked with Python/sympy.

const T1 = 'maths-pure2-1', T2 = 'maths-pure2-2', T3 = 'maths-pure2-3', T4 = 'maths-pure2-4'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const ax = xmin <= 0 && xmax >= 0 ? 0 : xmin
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(ax), Y(ymin), X(ax), Y(ymax) - 8, { width: 1.2, opacity: 0.6 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  return { X, Y, axes, curve }
}

const contradictionFlow = svg(660, 120, [
  box(10, 35, 140, 50, '', { color: col.blue }), lbl(80, 56, 'Assume the', undefined, 'middle', 10.5), lbl(80, 72, 'opposite is true', undefined, 'middle', 10.5),
  arrow(152, 60, 182, 60),
  box(184, 35, 140, 50, '', { color: col.purple }), lbl(254, 56, 'Reason logically', undefined, 'middle', 10.5), lbl(254, 72, 'from it', undefined, 'middle', 10.5),
  arrow(326, 60, 356, 60),
  box(358, 35, 140, 50, '', { color: col.rose }), lbl(428, 56, 'Reach something', undefined, 'middle', 10.5), lbl(428, 72, 'impossible', undefined, 'middle', 10.5),
  arrow(500, 60, 530, 60),
  box(532, 35, 120, 50, '', { color: col.green }), lbl(592, 56, 'So the original', undefined, 'middle', 10.5), lbl(592, 72, 'statement is true', undefined, 'middle', 10.5),
  lbl(330, 18, 'Proof by contradiction', col.gold, 'middle', 11.5),
  lbl(330, 108, 'The contradiction must clash with the assumption or with a known fact (e.g. "a/b in lowest terms").', undefined, 'middle', 10)
].join(''))

const modPic = (() => {
  const F = frame(40, 20, 320, 210, -3.5, 6, -1.5, 9)
  return svg(640, 250, [
    F.axes,
    F.curve(x => Math.abs(2 * x - 3), -3, 6, col.blue), F.curve(x => 5 - x, -3.5, 6, col.rose),
    line(F.X(1.5), F.Y(0), F.X(1.5), F.Y(0) + 0.1),
    dot(F.X(-2), F.Y(7)), dot(F.X(8 / 3), F.Y(7 / 3)), dot(F.X(1.5), F.Y(0), col.blue),
    lbl(F.X(-2) + 8, F.Y(7) - 6, '(−2, 7)', col.gold, 'start', 10.5), lbl(F.X(3.4), F.Y(2.9), '(8/3, 7/3)', col.gold, 'start', 10.5),
    lbl(F.X(1.5), F.Y(0) + 16, '1.5', col.blue, 'middle', 10),
    lbl(F.X(5.2), F.Y(8.2), 'y = |2x − 3|', col.blue, 'end', 11), lbl(F.X(4.2), F.Y(1.6), 'y = 5 − x', col.rose, 'start', 11),
    lbl(390, 50, 'The V reflects the part of y = 2x − 3', undefined, 'start', 10.5), lbl(390, 66, 'that was below the x-axis.', undefined, 'start', 10.5),
    lbl(390, 100, 'Right branch: 2x − 3 = 5 − x → x = 8/3', col.blue, 'start', 10.5),
    lbl(390, 122, 'Left branch: −(2x − 3) = 5 − x → x = −2', col.blue, 'start', 10.5),
    lbl(390, 156, 'Sketch first: it shows how many', col.gold, 'start', 10.5), lbl(390, 172, 'solutions there are and which', col.gold, 'start', 10.5), lbl(390, 188, 'branch each one is on.', col.gold, 'start', 10.5)
  ].join(''))
})()

const transPic = (() => {
  const g = (x: number) => (x + 1) * (x - 1) * (x - 2.5) / 2
  const mk = (ox: number, title: string, fn: (x: number) => number, c: string) => {
    const F = frame(ox, 34, 180, 150, -3.3, 3.4, -2.6, 3)
    return F.axes + F.curve(g, -1.5, 3.1, col.blue, '3 3') + F.curve(fn, fn === g ? -1.5 : title.includes('|x|') ? -3.1 : -1.5, 3.1, c) + lbl(ox + 90, 22, title, c, 'middle', 11.5)
  }
  return svg(660, 244, [
    mk(15, 'y = f(x)', g, col.blue),
    mk(235, 'y = |f(x)|', x => Math.abs(g(x)), col.gold),
    mk(455, 'y = f(|x|)', x => g(Math.abs(x)), col.purple),
    lbl(105, 234, 'cubic with roots −1, 1, 2.5', undefined, 'middle', 10),
    lbl(325, 234, 'below-axis parts reflected up', undefined, 'middle', 10),
    lbl(545, 234, 'right half reflected in the y-axis', undefined, 'middle', 10)
  ].join(''))
})()

const inversePic = (() => {
  const F = frame(50, 15, 220, 220, -0.5, 10, -0.5, 10)
  return svg(640, 250, [
    F.axes, F.curve(x => x, -0.5, 9.8, 'currentColor', '4 4'),
    F.curve(x => (x - 2) ** 2 + 3, 2, 4.6, col.blue), F.curve(x => 2 + Math.sqrt(Math.max(0, x - 3)), 3, 9.8, col.purple),
    dot(F.X(2), F.Y(3), col.blue), dot(F.X(3), F.Y(2), col.purple),
    lbl(F.X(2) - 4, F.Y(3) - 6, '(2, 3)', col.blue, 'end', 10), lbl(F.X(3) + 4, F.Y(2) + 16, '(3, 2)', col.purple, 'start', 10),
    lbl(F.X(4.6) + 4, F.Y(9.5), 'y = f(x)', col.blue, 'start', 11), lbl(F.X(9.6), F.Y(4.3) - 10, 'y = f⁻¹(x)', col.purple, 'end', 11),
    lbl(F.X(8.2), F.Y(7.3), 'y = x', undefined, 'start', 10),
    lbl(320, 50, 'f(x) = (x − 2)² + 3,  x ≥ 2', col.blue, 'start', 11.5),
    lbl(320, 72, 'f⁻¹(x) = 2 + √(x − 3),  x ≥ 3', col.purple, 'start', 11.5),
    lbl(320, 106, 'Restricting to x ≥ 2 makes f one-to-one,', undefined, 'start', 10.5), lbl(320, 122, 'so an inverse exists.', undefined, 'start', 10.5),
    lbl(320, 152, 'Domain of f⁻¹ = range of f (≥ 3)', col.gold, 'start', 10.5), lbl(320, 170, 'Range of f⁻¹ = domain of f (≥ 2)', col.gold, 'start', 10.5),
    lbl(320, 204, 'The graphs are reflections in y = x.', undefined, 'start', 10.5)
  ].join(''))
})()

const sumPic = (() => {
  const S = [24, 12, 18, 15, 16.5, 15.75, 16.125, 15.9375]
  const X = (i: number) => 70 + i * 50, Y = (v: number) => 220 - v * 8
  const out: string[] = [arrow(50, 220, 480, 220, { width: 1.2, opacity: 0.6 }), arrow(50, 220, 50, 10, { width: 1.2, opacity: 0.6 })]
  out.push(line(50, Y(16), 470, Y(16), { color: col.gold, dash: '5 4' }), lbl(476, Y(16) + 4, 'S∞ = 16', col.gold, 'start', 11))
  S.forEach((v, i) => {
    out.push(`<rect x="${X(i) - 14}" y="${Y(v)}" width="28" height="${220 - Y(v)}" fill="${i % 2 ? col.purple : col.blue}" fill-opacity=".35" stroke="${i % 2 ? col.purple : col.blue}"/>`)
    out.push(lbl(X(i), 236, `S${'₁₂₃₄₅₆₇₈'[i]}`, undefined, 'middle', 10))
    if (i < 5) out.push(lbl(X(i), v > 16 ? Y(v) - 6 : Y(v) + 16, String(v), undefined, 'middle', 9.5))
  })
  out.push(lbl(270, 14, '24 − 12 + 6 − 3 + …  (a = 24, r = −½)', col.gold, 'middle', 11))
  out.push(lbl(500, 120, 'Partial sums jump', undefined, 'start', 10), lbl(500, 134, 'above and below 16,', undefined, 'start', 10), lbl(500, 148, 'getting closer each time', undefined, 'start', 10))
  return svg(640, 250, out.join(''))
})()

const binPic = (() => {
  const F = frame(50, 20, 300, 200, -0.5, 0.5, -0.5, 2.5)
  return svg(640, 250, [
    `<rect x="${F.X(-0.25)}" y="20" width="${F.X(0.25) - F.X(-0.25)}" height="200" fill="${col.green}" fill-opacity=".08"/>`,
    F.axes,
    F.curve(x => Math.sqrt(1 + 4 * x), -0.25, 0.5, col.blue),
    F.curve(x => 1 + 2 * x - 2 * x * x + 4 * x ** 3, -0.5, 0.5, col.rose, '5 4'),
    line(F.X(-0.25), 20, F.X(-0.25), 220, { color: col.green, dash: '3 3' }), line(F.X(0.25), 20, F.X(0.25), 220, { color: col.green, dash: '3 3' }),
    lbl(F.X(-0.25), 236, '−¼', col.green, 'middle', 10), lbl(F.X(0.25), 236, '¼', col.green, 'middle', 10),
    lbl(F.X(-0.13), 34, 'valid', col.green, 'middle', 10.5),
    lbl(380, 50, 'y = √(1 + 4x)', col.blue, 'start', 11.5), lbl(380, 72, 'y = 1 + 2x − 2x² + 4x³', col.rose, 'start', 11.5),
    lbl(380, 106, 'Inside |x| < ¼ the curves agree closely,', undefined, 'start', 10.5), lbl(380, 122, 'and adding terms makes it better.', undefined, 'start', 10.5),
    lbl(380, 152, 'Outside, the infinite series diverges:', undefined, 'start', 10.5), lbl(380, 168, 'more terms make it worse, not better.', undefined, 'start', 10.5),
    lbl(380, 202, 'Validity: |4x| < 1, so |x| < ¼', col.gold, 'start', 11)
  ].join(''))
})()

export const mathsPure2aLessons: Lesson[] = [
  {
    id: 'l-mrev-algmethods', topicId: T1, subject: 'maths', title: 'Algebraic methods: proof by contradiction, algebraic fractions and partial fractions', minutes: 70, mode: 'revise',
    intro: 'Pure Year 2 chapter 1. Proof by contradiction (√2 irrational, infinitely many primes), simplifying and dividing algebraic fractions, partial fractions with distinct and repeated linear factors, and improper fractions by algebraic division. Partial fractions are the engine behind binomial expansion and integration later in the course.',
    blocks: [
      spec(
        'Understand and use the structure of mathematical proof, including proof by contradiction (Pure 1.1)',
        'Simplify rational expressions, including by factorising and cancelling, and algebraic division by linear expressions only (Pure 2.6)',
        'Decompose rational functions into partial fractions (denominators not more complicated than squared linear terms and with no more than 3 terms, numerators constant or linear) (Pure 2.10)'
      ),
      keyterms([['Proof by contradiction', 'Assume the statement is false, then show this leads to something impossible.'], ['Rational number', 'Can be written as a/b with a, b integers, b ≠ 0, and (we may assume) no common factor.'], ['Partial fractions', 'Splitting one fraction into a sum of simpler fractions with linear denominators.'], ['Improper fraction', 'Degree of numerator ≥ degree of denominator; divide first.'], ['Identity ≡', 'True for every value of x, so you may substitute any x or compare coefficients.']]),
      prior(['Factorise x² + x − 6', '(x + 3)(x − 2)'], ['If n² is even, what is n?', 'Even'], ['Divide x³ + 2x² − x − 2 by (x + 1)', 'x² + x − 2']),
      h('Skill 1: proof by contradiction'),
      diagram(contradictionFlow, 'The four steps of every proof by contradiction.'),
      p('**Why it works:** a statement is either true or false. If assuming "false" forces something impossible, "false" cannot be right, so the statement is true. The skill is choosing an assumption that gives you something concrete to work with, like a fraction in lowest terms or a finite list.'),
      ex('Example 1.1: √2 is irrational', 'Prove by contradiction that √2 is irrational.',
        ['Assume √2 is rational: √2 = a/b where a, b are integers with no common factors (lowest terms)', 'Square: 2 = a²/b², so a² = 2b². Hence a² is even, so a is even. Write a = 2k', 'Then 4k² = 2b², so b² = 2k². Hence b² is even, so b is even', 'a and b are both even, so they share a factor 2. This contradicts "no common factors"', 'So the assumption is false and √2 is irrational'],
        'Proof complete'),
      p('**Why "a² even ⇒ a even" is allowed:** if a were odd, a = 2m + 1, then a² = 4m² + 4m + 1 is odd. So an even square must come from an even number. In a full proof you may be asked to justify this too.'),
      ex('Example 1.2: infinitely many primes', 'Prove that there are infinitely many prime numbers.',
        ['Assume there are finitely many primes: p₁, p₂, …, pₙ', 'Let N = p₁p₂…pₙ + 1', 'Dividing N by any pᵢ leaves remainder 1, so no prime on the list divides N', 'So either N is prime or it has a prime factor not on the list. Either way there is a prime not on the list', 'This contradicts the list containing every prime, so there are infinitely many'],
        'Proof complete'),
      mistake('N itself does not have to be prime (2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031 = 59 × 509). The argument only needs a prime missing from the list.'),
      ex('Example 1.3: no integer solutions', 'Prove there are no integers a and b with 21a + 14b = 1.',
        ['Assume integers a, b exist with 21a + 14b = 1', '21a + 14b = 7(3a + 2b), and 3a + 2b is an integer', 'So 1 = 7 × integer, meaning 1/7 is an integer: impossible', 'So no such integers exist'],
        'Proof complete'),
      tryIt(mcq('lpam-1', T1, 1, 'To prove "there is no largest even number" by contradiction, you first assume…', ['there is a largest even number', 'every number is even', 'there is no largest even number', 'zero is even'], 'Assume the opposite of what you want to prove.')),
      h('Skill 2: algebraic fractions'),
      p('Treat algebraic fractions exactly like number fractions. Factorise everything first, because you can only cancel whole factors, never individual terms.'),
      ex('Example 2.1', 'Simplify (x² − 9)/(x² + x − 6).',
        ['Factorise: (x − 3)(x + 3) / ((x + 3)(x − 2))', 'Cancel the common factor (x + 3)'],
        '(x − 3)/(x − 2)'),
      ex('Example 2.2: dividing', 'Simplify (x + 1)/(x² − 4) ÷ (2x + 2)/(x − 2).',
        ['Flip the second fraction and multiply: (x + 1)/((x − 2)(x + 2)) × (x − 2)/(2(x + 1))', 'Cancel (x + 1) and (x − 2)'],
        '1/(2(x + 2))'),
      mistake('(x + 3)/(x + 5) does not simplify to 3/5. The x is part of a sum, not a factor.'),
      h('Skill 3: partial fractions, distinct linear factors'),
      f('(px + q)/((x − a)(x − b)) ≡ A/(x − a) + B/(x − b)'),
      ex('Example 3.1', 'Express (6x − 2)/((x − 3)(x + 1)) in partial fractions.',
        ['Write (6x − 2)/((x − 3)(x + 1)) ≡ A/(x − 3) + B/(x + 1)', 'Multiply through by (x − 3)(x + 1): 6x − 2 ≡ A(x + 1) + B(x − 3)', 'x = 3: 16 = 4A, so A = 4 (this kills the B term)', 'x = −1: −8 = −4B, so B = 2 (this kills the A term)'],
        '4/(x − 3) + 2/(x + 1)'),
      p('**Why substituting x = 3 is allowed:** after multiplying out, the line is an identity (≡), true for every x, including values that made the original denominator zero. Choosing the roots makes one bracket zero so each constant drops out on its own.'),
      tip('Check by recombining at one value. At x = 0: LHS = −2/(−3) = 2/3. RHS = 4/(−3) + 2/1 = 2/3 ✓.'),
      h('Skill 4: repeated linear factors'),
      f('(…)/((x − a)²(x − b)) ≡ A/(x − a) + B/(x − a)² + C/(x − b)'),
      p('**Why a repeated factor needs two fractions:** adding A/(x − a) + B/(x − a)² gives a common denominator (x − a)², which is what the original has. With only B/(x − a)² you could not make every possible numerator.'),
      ex('Example 4.1', 'Express (11x² + 14x + 5)/((x + 1)²(2x + 1)) in partial fractions.',
        ['≡ A/(x + 1) + B/(x + 1)² + C/(2x + 1)', '11x² + 14x + 5 ≡ A(x + 1)(2x + 1) + B(2x + 1) + C(x + 1)²', 'x = −1: 11 − 14 + 5 = 2 = B(−1), so B = −2', 'x = −½: 11/4 − 7 + 5 = 3/4 = C(¼), so C = 3', 'Compare x² coefficients: 11 = 2A + C, so A = 4'],
        '4/(x + 1) − 2/(x + 1)² + 3/(2x + 1)'),
      tip('When substitution runs out (two values cannot find three constants), compare the x² coefficients or the constants. Comparing coefficients is valid because both sides are the same polynomial.'),
      h('Skill 5: improper fractions'),
      p('If the numerator\'s degree is at least the denominator\'s, divide first. The quotient is the polynomial part; the remainder over the denominator is then split into partial fractions as usual.'),
      ex('Example 5.1', 'Express (3x² − 3x − 2)/((x − 1)(x − 2)) in the form A + B/(x − 1) + C/(x − 2).',
        ['Both are degree 2, so A = 3 (ratio of leading coefficients; (x − 1)(x − 2) = x² − 3x + 2)', '3x² − 3x − 2 ≡ 3(x − 1)(x − 2) + B(x − 2) + C(x − 1)', 'x = 1: −2 = −B, so B = 2', 'x = 2: 4 = C, so C = 4'],
        '3 + 2/(x − 1) + 4/(x − 2)'),
      watch('Search "partial fractions repeated factor Edexcel A level" for worked videos; the Videos tab lists the ones mapped to this topic.'),
      exercise('Exercise A · Algebraic methods', [
        q('Prove by contradiction that if n² is odd then n is odd.', 'Assume n is even, n = 2k; then n² = 4k² = 2(2k²) is even, contradicting n² odd'),
        q('Simplify (2x² + 5x − 3)/(x² − 9).', '(2x − 1)/(x − 3)'),
        q('Express (5x + 1)/((x + 1)(x − 1)) in partial fractions.', '2/(x + 1) + 3/(x − 1)', undefined, 'P'),
        q('Express (x² + 1)/(x(x − 1)²) in partial fractions.', 'A/x + B/(x − 1) + C/(x − 1)²: A = 1, B = 0, C = 2, so 1/x + 2/(x − 1)²', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Prove by contradiction that there is no greatest odd integer. [3]', 3,
        ['Assume there is a greatest odd integer n (M1)', 'n + 2 is also odd and n + 2 > n (M1)', 'Contradiction, so there is no greatest odd integer (A1)']),
      exam('f(x) = (4x² + x + 3)/((x + 1)(2x − 1)) can be written as A + B/(x + 1) + C/(2x − 1). Find A, B and C. [4]', 4,
        ['A = 2 (B1)', '4x² + x + 3 ≡ 2(x + 1)(2x − 1) + B(2x − 1) + C(x + 1) (M1)', 'x = −1: 6 = −3B, B = −2 (A1)', 'x = ½: 4.5 = 1.5C, C = 3 (A1)'],
        'Check by recombining at x = 0: LHS = 3/(−1) = −3; RHS = 2 − 2 − 3 = −3 ✓.'),
      stretch('Proving irrationality of √3', [p('The same method works for √3, but you need "3 divides a² ⇒ 3 divides a". Prove that first: if a is not a multiple of 3, a = 3m ± 1, and a² = 9m² ± 6m + 1 leaves remainder 1 on division by 3. Then follow Example 1.1 with 3 instead of 2. Try √4 and see exactly where the argument fails, and why it should.')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 1 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Contradiction: assume the opposite, reach the impossible, conclude', 'Factorise fully before cancelling; divide by flipping and multiplying', 'Distinct factors: A/(x − a) + B/(x − b); substitute the roots', 'Repeated: A/(x − a) + B/(x − a)² + C/(x − b); compare coefficients for the last constant', 'Improper: divide first, then split the remainder'],
    checks: [mcq('lc-pam-1', T1, 2, 'Partial fractions for 1/((x − 2)²(x + 3)) need…', ['three fractions', 'two fractions', 'one fraction', 'four fractions'], 'A/(x − 2) + B/(x − 2)² + C/(x + 3).')],
    quiz: [
      mcq('lq-pam-1', T1, 1, 'The first line of a proof that √2 is irrational is…', ['assume √2 = a/b in lowest terms', 'assume √2 is irrational', 'let √2 = 1.414', 'square both sides'], 'Assume the opposite.'),
      num('lq-pam-2', T1, 2, '(6x − 2)/((x − 3)(x + 1)) ≡ A/(x − 3) + B/(x + 1). Find A.', 4, 0, 'Substitute x = 3.'),
      num('lq-pam-3', T1, 2, '(11x² + 14x + 5)/((x + 1)²(2x + 1)): find the coefficient B of 1/(x + 1)².', -2, 0, 'Substitute x = −1.'),
      mcq('lq-pam-4', T1, 2, '(x² − 9)/(x² + x − 6) simplifies to…', ['(x − 3)/(x − 2)', '(x + 3)/(x − 2)', '−9/(x − 6)', '3/2'], 'Cancel (x + 3).'),
      short('lq-pam-5', T1, 3, 'Explain why you must divide before finding partial fractions of (x² + 1)/((x − 1)(x + 2)).', ['It is improper: numerator degree equals denominator degree', 'Partial fractions with constant numerators only work for proper fractions, so a polynomial part must be taken out'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-functions', topicId: T2, subject: 'maths', title: 'Functions and graphs: modulus, composite and inverse functions, transformations', minutes: 75, mode: 'revise',
    intro: 'Pure Year 2 chapter 2. The modulus function and solving modulus equations and inequalities, mappings and functions with domain and range, composite functions, inverse functions, y = |f(x)| and y = f(|x|), combined transformations, and modelling with modulus graphs.',
    blocks: [
      spec(
        'Understand and use the modulus function, including the notation |x|, and use relations such as |a| = |b| ⇔ a² = b² and |x − a| < b ⇔ a − b < x < a + b (Pure 2.2 context); sketch y = |ax + b| and use it to solve equations and inequalities (Pure 2.8)',
        'Understand and use composite functions; inverse functions and their graphs (Pure 2.9)',
        'Understand the effect of simple transformations on the graph of y = f(x), including sketching associated graphs: y = af(x), y = f(x) + a, y = f(x + a), y = f(ax), and combinations of these transformations (Pure 2.9)',
        'Understand and use the definition of a function; domain and range of functions (Pure 2.7)'
      ),
      keyterms([['|x|', 'The modulus (absolute value): the non-negative size of x.'], ['Function', 'A mapping where each input gives exactly one output.'], ['Domain', 'The set of allowed inputs.'], ['Range', 'The set of outputs the function actually produces.'], ['fg(x)', 'Apply g first, then f.'], ['f⁻¹', 'The inverse: undoes f. Exists only if f is one-to-one.']]),
      prior(['|−4| = ?', '4'], ['Complete the square: x² − 4x + 7', '(x − 2)² + 3'], ['Graph of y = f(x + 2) compared with y = f(x)?', 'Translation 2 to the left']),
      h('Skill 1: the modulus function'),
      diagram(modPic, 'Solving |2x − 3| = 5 − x by sketching both graphs.'),
      p('|f(x)| is f(x) when f(x) ≥ 0 and −f(x) when f(x) < 0. That is why y = |2x − 3| is a V: the part below the axis is reflected up. When solving, each branch gives its own linear equation. Always check answers against the sketch: a solution from the wrong branch has to be rejected.'),
      ex('Example 1.1', 'Solve |2x − 3| = 5 − x.',
        ['Sketch both graphs: they cross twice', 'Right branch (x ≥ 1.5): 2x − 3 = 5 − x, so x = 8/3', 'Left branch (x < 1.5): −(2x − 3) = 5 − x, so −2x + 3 = 5 − x, x = −2', 'Check: |2(8/3) − 3| = 7/3 = 5 − 8/3 ✓; |−7| = 7 = 5 + 2 ✓'],
        'x = 8/3 or x = −2'),
      ex('Example 1.2: inequalities', 'Solve (a) |x − 2| < 3 (b) |2x + 1| > 3.',
        ['(a) The distance from x to 2 is less than 3: −3 < x − 2 < 3', '(a) So −1 < x < 5', '(b) Either 2x + 1 > 3 or 2x + 1 < −3', '(b) x > 1 or x < −2'],
        '(a) −1 < x < 5 (b) x < −2 or x > 1'),
      mistake('"Less than" gives one interval between two values; "greater than" gives two separate regions. Writing −2 > x > 1 for (b) is meaningless, because no number is both.'),
      tryIt(mcq('lpfg-1', T2, 1, '|x + 1| ≤ 4 is equivalent to…', ['−5 ≤ x ≤ 3', '−3 ≤ x ≤ 5', 'x ≤ 3', 'x ≥ −5'], '−4 ≤ x + 1 ≤ 4.')),
      h('Skill 2: functions, domain and range'),
      p('A mapping is a function if every input gives exactly one output. One-to-one functions give a different output for each input; many-to-one functions (like x²) send different inputs to the same output. A vertical line meets the graph of a function at most once.'),
      ex('Example 2.1', 'f(x) = x² − 4x + 7, x ∈ ℝ. Find the range of f.',
        ['Complete the square: f(x) = (x − 2)² + 3', '(x − 2)² ≥ 0, so f(x) ≥ 3, with minimum at x = 2'],
        'f(x) ≥ 3'),
      p('**Why completing the square gives the range:** a square is never negative, so the smallest value is when the bracket is zero. For a range question on any quadratic, find the vertex.'),
      h('Skill 3: composite functions'),
      f('fg(x) = f(g(x))   apply g first, then f'),
      ex('Example 3.1', 'f(x) = x² + 3 and g(x) = 2x − 1. Find fg(x), gf(x) and fg(2).',
        ['fg(x) = f(2x − 1) = (2x − 1)² + 3 = 4x² − 4x + 4', 'gf(x) = g(x² + 3) = 2(x² + 3) − 1 = 2x² + 5', 'fg(2): g(2) = 3, then f(3) = 12'],
        'fg(x) = 4x² − 4x + 4; gf(x) = 2x² + 5; fg(2) = 12'),
      mistake('fg(x) is not f(x) × g(x), and in general fg ≠ gf. Read it right to left: the function nearest the x acts first.'),
      h('Skill 4: inverse functions'),
      diagram(inversePic, 'A function and its inverse reflect in y = x.'),
      p('To find f⁻¹: write y = f(x), rearrange to make x the subject, then swap x and y. The domain of f⁻¹ is the range of f, and vice versa, because the inverse swaps inputs and outputs.'),
      ex('Example 4.1', 'f(x) = (3x + 1)/(x − 2), x ≠ 2. Find f⁻¹(x).',
        ['y = (3x + 1)/(x − 2), so y(x − 2) = 3x + 1', 'xy − 2y = 3x + 1, so xy − 3x = 2y + 1', 'x(y − 3) = 2y + 1, so x = (2y + 1)/(y − 3)', 'Swap: f⁻¹(x) = (2x + 1)/(x − 3), x ≠ 3'],
        'f⁻¹(x) = (2x + 1)/(x − 3), x ≠ 3'),
      ex('Example 4.2: restricting the domain', 'f(x) = (x − 2)² + 3, x ≥ 2. Find f⁻¹(x) and state its domain.',
        ['y = (x − 2)² + 3, so x − 2 = ±√(y − 3)', 'x ≥ 2, so take the positive root: x = 2 + √(y − 3)', 'f⁻¹(x) = 2 + √(x − 3)', 'Domain of f⁻¹ = range of f: x ≥ 3'],
        'f⁻¹(x) = 2 + √(x − 3), x ≥ 3'),
      p('**Why the restriction is needed:** on all of ℝ, f(1) = f(3) = 4, so f⁻¹(4) would have two answers and would not be a function. Restricting to x ≥ 2 keeps only the right half of the parabola, which is one-to-one.'),
      tip('Quick check: ff⁻¹(x) should simplify to x. Here f(2 + √(x − 3)) = (√(x − 3))² + 3 = x ✓.'),
      h('Skill 5: y = |f(x)| and y = f(|x|)'),
      diagram(transPic, 'The same cubic under the two modulus transformations.'),
      table(['Graph', 'How to sketch it', 'Why'], [
        ['y = |f(x)|', 'Reflect any part below the x-axis up into the upper half', 'Outputs are made non-negative; inputs untouched'],
        ['y = f(|x|)', 'Delete the left half, reflect the right half in the y-axis', 'Inputs x and −x give the same value, so the graph is symmetric about the y-axis'],
        ['y = af(x)', 'Vertical stretch, scale factor a', 'Every output multiplied by a'],
        ['y = f(ax)', 'Horizontal stretch, scale factor 1/a', 'x reaches each value a times sooner'],
        ['y = f(x + a)', 'Translate by −a horizontally', 'f gets its old input when x is a smaller'],
        ['y = f(x) + a', 'Translate by +a vertically', 'Every output raised by a']
      ]),
      ex('Example 5.1: combined transformations', 'The point (3, 4) lies on y = f(x). Find its image on y = 2f(x + 1) − 3.',
        ['Inside the bracket first (horizontal): x + 1 means translate 1 left, so x = 3 → 2', 'Outside (vertical): multiply by 2, then subtract 3: y = 4 → 8 → 5'],
        '(2, 5)'),
      tip('Order rule: inside changes act on x in the "opposite" way and should be done first; outside changes act on y in the order you would do arithmetic (multiply before adding).'),
      h('Skill 6: modelling with modulus graphs'),
      p('y = a|x − b| + c is a V with vertex (b, c). Distance problems are natural: the distance of a lift from floor 3 is |x − 3|. When a question asks for a value of k so that |f(x)| = k has a given number of solutions, sketch y = |f(x)| and slide a horizontal line y = k up and down.'),
      ex('Example 6.1', 'f(x) = 2|x + 1| − 4. Find the vertex and the x-intercepts, and the values of k for which f(x) = k has exactly two solutions.',
        ['Vertex where x + 1 = 0: (−1, −4)', 'x-intercepts: |x + 1| = 2, so x = 1 or x = −3', 'A horizontal line meets the V twice whenever it is above the vertex: k > −4'],
        'Vertex (−1, −4); x = −3, 1; k > −4'),
      watch('Search "composite and inverse functions Edexcel year 2" and "modulus graphs transformations" for worked examples.'),
      exercise('Exercise B · Functions', [
        q('Solve |3x − 1| = x + 3.', 'x = 2 or x = −½'),
        q('g(x) = 1/(x + 2), x > −2. Find g⁻¹(x) and state its domain.', 'g⁻¹(x) = 1/x − 2, x > 0'),
        q('f(x) = eˣ, g(x) = ln(2x). Find fg(x) and gf(x), simplified.', 'fg(x) = 2x; gf(x) = ln 2 + x', undefined, 'P'),
        q('Sketch y = |x² − 4| and find the values of k for which |x² − 4| = k has exactly 4 solutions.', 'W shape with a peak of 4 at x = 0; 0 < k < 4', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('f(x) = 2x² − 8x + 5, x ≥ 2.\n(a) Find the range of f. [2]\n(b) Find f⁻¹(x), stating its domain. [3]', 5,
        ['(a) 2(x − 2)² − 3 (M1)', '(a) f(x) ≥ −3 (A1)', '(b) y = 2(x − 2)² − 3 ⇒ x = 2 + √((y + 3)/2) (M1 A1)', '(b) f⁻¹(x) = 2 + √((x + 3)/2), x ≥ −3 (A1)'],
        'Take the + root because the domain of f is x ≥ 2. Examiners penalise ± here.'),
      exam('Solve the inequality |x − 4| > 2x + 1. [4]', 4,
        ['Case x ≥ 4: x − 4 > 2x + 1 gives x < −5, inconsistent, so no solutions here (M1 A1)', 'Case x < 4: −(x − 4) > 2x + 1, 3 > 3x, x < 1 (M1)', 'Answer: x < 1 (A1)'],
        'The first case assumes x ≥ 4 but gives x < −5, so it has no solutions; only the second case counts. A sketch of the V and the line shows this straight away.'),
      stretch('Self-inverse functions', [p('A function is self-inverse if f⁻¹ = f, which means its graph is symmetric about y = x. Show that f(x) = (3x + 1)/(x − 3), x ≠ 3, is self-inverse by finding f⁻¹. Then explain why ff(x) = x for any self-inverse function.')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 2 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['|f(x)|: two branches, f(x) and −f(x); always sketch and check', '|x − a| < b ⇔ a − b < x < a + b; "> " gives two regions', 'fg(x) = f(g(x)), right to left', 'f⁻¹: swap x and y; domain of f⁻¹ = range of f; needs one-to-one', '|f(x)| reflects negative outputs; f(|x|) reflects the right half'],
    checks: [mcq('lc-pfg-1', T2, 2, 'If f(x) = x² + 3 and g(x) = 2x − 1, then fg(2) =', ['12', '13', '7', '9'], 'g(2) = 3, f(3) = 12.')],
    quiz: [
      mcq('lq-pfg-1', T2, 1, 'The domain of f⁻¹ is…', ['the range of f', 'the domain of f', 'all real numbers', 'x > 0'], 'Inputs and outputs swap.'),
      num('lq-pfg-2', T2, 2, 'The positive solution of |2x − 3| = 5 − x, as a decimal to 2 d.p.?', 2.67, 0.01, '2x − 3 = 5 − x gives 8/3.'),
      mcq('lq-pfg-3', T2, 2, 'The graph of y = f(|x|) is always…', ['symmetric about the y-axis', 'above the x-axis', 'symmetric about y = x', 'a V shape'], 'f(|−x|) = f(|x|).'),
      mcq('lq-pfg-4', T2, 2, 'The image of (3, 4) on y = 2f(x + 1) − 3 is…', ['(2, 5)', '(4, 5)', '(2, 11)', '(4, 8)'], 'x − 1, then 2y − 3.'),
      short('lq-pfg-5', T2, 3, 'Explain why f(x) = x², x ∈ ℝ has no inverse, and how to fix this.', ['It is many-to-one: e.g. f(2) = f(−2) = 4', 'Restrict the domain, e.g. x ≥ 0, so it is one-to-one'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-sequences', topicId: T3, subject: 'maths', title: 'Sequences and series: arithmetic, geometric, sigma notation and recurrence', minutes: 80, mode: 'revise',
    intro: 'Pure Year 2 chapter 3. Arithmetic and geometric sequences and series with proofs of the sum formulae, sum to infinity and convergence, sigma notation, recurrence relations (increasing, decreasing and periodic sequences), and modelling with series.',
    blocks: [
      spec(
        'Work with sequences including those given by a formula for the nth term and those generated by a simple relation of the form xₙ₊₁ = f(xₙ); increasing sequences; decreasing sequences; periodic sequences (Pure 4.2)',
        'Understand and use sigma notation for sums of series (Pure 4.3)',
        'Understand and work with arithmetic sequences and series, including the formulae for nth term and the sum to n terms (Pure 4.4)',
        'Understand and work with geometric sequences and series, including the formulae for the nth term and the sum of a finite geometric series; the sum to infinity of a convergent geometric series, including the use of |r| < 1; modulus notation (Pure 4.5)',
        'Use sequences and series in modelling (Pure 4.6)'
      ),
      keyterms([['Arithmetic sequence', 'Each term is the previous plus a common difference d.'], ['Geometric sequence', 'Each term is the previous times a common ratio r.'], ['Series', 'The sum of the terms of a sequence.'], ['Convergent', 'The sum to infinity exists: Sₙ approaches a finite limit.'], ['Periodic', 'The terms repeat in a cycle; the order is the cycle length.']]),
      prior(['Next term: 2, 6, 18, …', '54'], ['Solve 3ⁿ > 1001 using logs', 'n > 6.29'], ['Σ from r = 1 to 4 of r²', '30']),
      h('Skill 1: arithmetic sequences and series'),
      f('uₙ = a + (n − 1)d        Sₙ = ½n(2a + (n − 1)d) = ½n(a + l)'),
      p('**Why the sum formula works (the proof you may be asked for):** write Sₙ = a + (a + d) + … + l, and again backwards, Sₙ = l + (l − d) + … + a. Add the two lines: each pair sums to a + l, and there are n pairs. So 2Sₙ = n(a + l) and Sₙ = ½n(a + l). Substituting l = a + (n − 1)d gives the other form.'),
      ex('Example 1.1', 'The 5th term of an arithmetic sequence is 14 and the 12th term is 35. Find the first term, the common difference and the sum of the first 20 terms.',
        ['a + 4d = 14 and a + 11d = 35', 'Subtract: 7d = 21, so d = 3 and a = 2', 'S₂₀ = ½ × 20 × (2 × 2 + 19 × 3) = 10 × 61'],
        'a = 2, d = 3, S₂₀ = 610'),
      ex('Example 1.2: how many terms?', 'Find the least number of terms of 3 + 7 + 11 + … for the sum to exceed 500.',
        ['a = 3, d = 4: Sₙ = ½n(6 + 4(n − 1)) = n(2n + 1)', 'Solve 2n² + n > 500: the positive root of 2n² + n − 500 = 0 is n = 15.56', 'n must be a whole number, so check: S₁₅ = 465, S₁₆ = 528'],
        '16 terms'),
      mistake('Do not round 15.56 to the nearest integer. The question asks when the sum first exceeds 500, so round up and check the two values either side.'),
      h('Skill 2: geometric sequences and series'),
      f('uₙ = arⁿ⁻¹        Sₙ = a(1 − rⁿ)/(1 − r)        S∞ = a/(1 − r), |r| < 1'),
      p('**Proof of Sₙ:** Sₙ = a + ar + … + arⁿ⁻¹. Multiply by r: rSₙ = ar + ar² + … + arⁿ. Subtract: Sₙ − rSₙ = a − arⁿ, because every middle term cancels. So Sₙ(1 − r) = a(1 − rⁿ).'),
      ex('Example 2.1', 'The 3rd term of a geometric sequence is 18 and the 6th term is 486. Find a, r and S₈.',
        ['ar² = 18 and ar⁵ = 486', 'Divide: r³ = 27, so r = 3 and a = 2', 'S₈ = 2(3⁸ − 1)/(3 − 1) = 3⁸ − 1'],
        'a = 2, r = 3, S₈ = 6560'),
      ex('Example 2.2: logs for n', 'For the same sequence, find the least n with Sₙ > 1000.',
        ['Sₙ = 3ⁿ − 1 > 1000, so 3ⁿ > 1001', 'n log 3 > log 1001, n > 6.29', 'Check: S₆ = 728, S₇ = 2186'],
        'n = 7'),
      tip('If r < 1 the inequality sign flips when you divide by log r, because log r is negative. This is a classic lost mark.'),
      h('Skill 3: sum to infinity'),
      diagram(sumPic, 'With r = −½, the partial sums oscillate and close in on 16.'),
      p('**Why |r| < 1 is needed:** in Sₙ = a(1 − rⁿ)/(1 − r), if |r| < 1 then rⁿ → 0 as n grows, leaving a/(1 − r). If |r| ≥ 1, rⁿ does not shrink and the sum never settles. Always state the condition when asked when a series converges.'),
      ex('Example 3.1', 'Find the sum to infinity of 24 − 12 + 6 − 3 + …',
        ['a = 24, r = −12/24 = −½; |r| < 1 so it converges', 'S∞ = 24/(1 − (−½)) = 24/1.5'],
        '16'),
      ex('Example 3.2: unknown ratio', 'A geometric series has first term 5 and sum to infinity 20. Find r.',
        ['20 = 5/(1 − r), so 1 − r = ¼', 'r = ¾ (and |r| < 1 ✓)'],
        'r = ¾'),
      tryIt(num('lpss-1', T3, 2, 'Sum to infinity of 18 + 6 + 2 + …?', 27, 0, 'a = 18, r = ⅓: 18/(⅔).')),
      h('Skill 4: sigma notation'),
      p('Σ from r = 1 to n of f(r) means "substitute r = 1, 2, …, n and add". Identify whether the terms form an arithmetic or geometric series, then use the matching formula. Count the terms carefully: from r = 5 to r = 15 is 11 terms, not 10.'),
      ex('Example 4.1', 'Evaluate (a) Σ from r = 1 to 20 of (3r + 2) (b) Σ from r = 5 to 15 of 2ʳ.',
        ['(a) Terms 5, 8, 11, …, 62: arithmetic, 20 terms', '(a) S = ½ × 20 × (5 + 62) = 670', '(b) Terms 2⁵, 2⁶, …, 2¹⁵: geometric, a = 32, r = 2, 11 terms', '(b) S = 32(2¹¹ − 1)/(2 − 1) = 32 × 2047 = 65504'],
        '(a) 670 (b) 65504'),
      tip('Alternative for (b): Σ from 5 to 15 = Σ from 1 to 15 − Σ from 1 to 4. Useful when the start index is awkward.'),
      h('Skill 5: recurrence relations'),
      table(['Type', 'Meaning', 'Example'], [
        ['Increasing', 'uₙ₊₁ > uₙ for all n', 'uₙ = 2n + 1'],
        ['Decreasing', 'uₙ₊₁ < uₙ for all n', 'uₙ = 1/n'],
        ['Periodic, order k', 'uₙ₊ₖ = uₙ for all n', 'uₙ₊₁ = 1/(1 − uₙ), u₁ = 2: 2, −1, ½, 2, … (order 3)']
      ]),
      ex('Example 5.1', 'A sequence has uₙ₊₁ = kuₙ − 4 and u₁ = 3. Given u₃ = 16, find the possible values of k.',
        ['u₂ = 3k − 4', 'u₃ = k(3k − 4) − 4 = 3k² − 4k − 4', 'Set equal to 16: 3k² − 4k − 20 = 0, so (3k − 10)(k + 2) = 0'],
        'k = 10/3 or k = −2'),
      ex('Example 5.2: periodic', 'uₙ₊₁ = 1/(1 − uₙ), u₁ = 2. Find Σ from r = 1 to 30 of uᵣ.',
        ['u₂ = 1/(1 − 2) = −1; u₃ = 1/(1 + 1) = ½; u₄ = 1/(1 − ½) = 2', 'Period 3, cycle sum 2 − 1 + ½ = 1.5', '30 terms = 10 full cycles'],
        '15'),
      h('Skill 6: modelling'),
      ex('Example 6.1', 'A starting salary is £20 000 and rises by 3% each year. Find the salary in year 10 and the total earned over 10 years.',
        ['Geometric: a = 20 000, r = 1.03', 'Year 10: 20 000 × 1.03⁹ = £26 095 (to the nearest £)', 'Total: 20 000(1.03¹⁰ − 1)/0.03 = £229 278'],
        '£26 095; £229 278'),
      mistake('The salary in year n is arⁿ⁻¹, so year 10 uses 1.03⁹. Using 1.03¹⁰ gives the year 11 salary.'),
      p('**Why models break down:** a 3% rise forever predicts unlimited salary; a falling sequence of payments could predict fractions of a penny. In context questions, comment on whether the model stays sensible for large n.'),
      watch('Search "geometric series sum to infinity Edexcel" and "recurrence relations periodic sequences" for examples.'),
      exercise('Exercise C · Sequences and series', [
        q('Find the sum of all the odd numbers from 1 to 99.', '2500 (50 terms, ½ × 50 × 100)'),
        q('A geometric series has a = 8 and S∞ = 12. Find r and the 4th term.', 'r = ⅓, u₄ = 8/27'),
        q('Prove that the sum of the first n odd numbers is n².', 'a = 1, d = 2: Sₙ = ½n(2 + 2(n − 1)) = n²', undefined, 'P'),
        q('A ball is dropped from 10 m and each bounce reaches 60% of the previous height. Find the total distance travelled before it comes to rest.', '10 + 2 × (6/(1 − 0.6)) = 10 + 30 = 40 m', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The second and fourth terms of a geometric series are 12 and 3 respectively. Given all terms are positive:\n(a) find the common ratio and first term [3]\n(b) find the sum to infinity [2]\n(c) find the smallest n for which S∞ − Sₙ < 0.001. [4]', 9,
        ['(a) ar = 12, ar³ = 3, r² = ¼ (M1)', '(a) r = ½ (positive terms) (A1), a = 24 (A1)', '(b) 24/(1 − ½) (M1) = 48 (A1)', '(c) S∞ − Sₙ = 48(½)ⁿ (M1)', '(c) 48(½)ⁿ < 0.001 ⇒ n log ½ < log(0.001/48) (M1)', '(c) n > 15.55 (A1)', '(c) n = 16 (A1)'],
        'S∞ − Sₙ = arⁿ/(1 − r) is the tail of the series. Dividing by log ½ (negative) flips the inequality.'),
      exam('Show that Σ from r = 1 to n of (4r − 1) = n(2n + 1). [3]', 3,
        ['Arithmetic with a = 3, d = 4 (B1)', 'Sₙ = ½n(6 + 4(n − 1)) (M1)', '= ½n(4n + 2) = n(2n + 1) (A1)']),
      stretch('Geometric series and recurring decimals', [p('0.272727… = 0.27 + 0.0027 + 0.000027 + …, a geometric series with a = 0.27 and r = 0.01. S∞ = 0.27/0.99 = 3/11. Use the same idea to show 0.999… = 1 exactly, and explain why that is not a rounding error.')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 3 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Arithmetic: uₙ = a + (n − 1)d, Sₙ = ½n(2a + (n − 1)d)', 'Geometric: uₙ = arⁿ⁻¹, Sₙ = a(1 − rⁿ)/(1 − r)', 'S∞ = a/(1 − r) only if |r| < 1', 'Least n: solve with logs, round up, check both sides; flip the sign if dividing by log r < 0', 'Recurrence: increasing, decreasing, periodic (order = cycle length)'],
    checks: [mcq('lc-pss-1', T3, 2, 'A geometric series converges when…', ['|r| < 1', 'r > 1', 'r < 0', 'a < 1'], 'Then rⁿ → 0.')],
    quiz: [
      num('lq-pss-1', T3, 2, 'Sum of the first 20 terms when a = 2 and d = 3?', 610, 0, '10 × (4 + 57).'),
      num('lq-pss-2', T3, 2, 'Sum to infinity of 24 − 12 + 6 − …?', 16, 0, '24/(1.5).'),
      num('lq-pss-3', T3, 2, 'Σ from r = 1 to 20 of (3r + 2)?', 670, 0, '½ × 20 × (5 + 62).'),
      mcq('lq-pss-4', T3, 2, 'uₙ₊₁ = 1/(1 − uₙ), u₁ = 2 is periodic with order…', ['3', '2', '4', '1'], '2, −1, ½, 2.'),
      short('lq-pss-5', T3, 3, 'Prove that the sum of a finite geometric series is a(1 − rⁿ)/(1 − r).', ['Write Sₙ and rSₙ', 'Subtract: Sₙ − rSₙ = a − arⁿ', 'Factorise and divide by (1 − r)'], 'Three steps.', 3)
    ]
  },

  {
    id: 'l-mrev-binomial2', topicId: T4, subject: 'maths', title: 'Binomial expansion for any rational n: validity, approximations and partial fractions', minutes: 65, mode: 'revise',
    intro: 'Pure Year 2 chapter 4. Expanding (1 + x)ⁿ when n is negative or a fraction, the range of x for which the infinite expansion is valid, expanding (a + bx)ⁿ by taking out a factor, using expansions for approximations, and combining with partial fractions.',
    blocks: [
      spec(
        'Understand and use the binomial expansion of (a + bx)ⁿ for rational n, including its use for approximation; be aware that the expansion is valid for |bx/a| < 1 (proof not required) (Pure 4.1)',
        'Use partial fractions to expand rational functions (Pure 2.10, 4.1)'
      ),
      keyterms([['Rational n', 'n is a fraction or negative integer; the expansion never stops.'], ['Validity', 'The range of x for which the infinite series converges to the function.'], ['Approximation', 'Using the first few terms when x is small.']]),
      prior(['Expand (1 + x)³', '1 + 3x + 3x² + x³'], ['(4 − x)^(−½) = 4^(−½)(1 − x/4)^(−½). What is 4^(−½)?', '½'], ['Partial fractions of 1/((1 + x)(1 − x))', '½/(1 + x) + ½/(1 − x)']),
      h('Skill 1: the general expansion'),
      f('(1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + …,   |x| < 1'),
      p('**Why it never stops for rational n:** for a positive integer n, the factor (n − n) eventually appears and every later coefficient is zero. For a fraction or negative n, no factor is ever zero, so the series is infinite. That is why validity matters: an infinite sum only equals the function where it converges.'),
      ex('Example 1.1', 'Expand (1 + x)⁻¹ up to x³.',
        ['n = −1: 1 + (−1)x + (−1)(−2)x²/2 + (−1)(−2)(−3)x³/6', '= 1 − x + x² − x³'],
        '1 − x + x² − x³, valid |x| < 1'),
      p('This is the geometric series with first term 1 and ratio −x, which converges exactly when |x| < 1. Seeing the link explains where the validity condition comes from.'),
      h('Skill 2: (1 + bx)ⁿ and validity'),
      diagram(binPic, 'Inside the valid range the cubic approximation hugs the curve; outside it does not.'),
      ex('Example 2.1', 'Expand √(1 + 4x) up to x³ and state the range of validity.',
        ['n = ½, replace x by 4x', '1 + ½(4x) + (½)(−½)(4x)²/2 + (½)(−½)(−3/2)(4x)³/6', '= 1 + 2x − ⅛ × 16x² + (1/16) × 64x³', '= 1 + 2x − 2x² + 4x³', 'Valid for |4x| < 1'],
        '1 + 2x − 2x² + 4x³, |x| < ¼'),
      mistake('Put brackets round (4x) before squaring: (4x)² = 16x², not 4x². This is the commonest error in the topic.'),
      ex('Example 2.2', 'Expand (1 − 3x)^(1/3) up to x³.',
        ['n = ⅓, replace x by −3x', '1 + ⅓(−3x) + (⅓)(−⅔)(9x²)/2 + (⅓)(−⅔)(−5/3)(−27x³)/6', '= 1 − x − x² − (5/3)x³'],
        '1 − x − x² − (5/3)x³, |x| < ⅓'),
      tryIt(num('lpbr-1', T4, 2, 'Coefficient of x² in (1 + 2x)⁻²?', 12, 0, '(−2)(−3)/2 × 4.')),
      h('Skill 3: (a + bx)ⁿ: take out a factor'),
      f('(a + bx)ⁿ = aⁿ(1 + bx/a)ⁿ,   valid for |bx/a| < 1, i.e. |x| < |a/b|'),
      p('**Why you must take out aⁿ:** the formula needs a 1 at the front. Factoring out a from the bracket gives a inside, and raising to the power n turns it into aⁿ outside.'),
      ex('Example 3.1', 'Expand (4 − x)^(−½) up to x² and state the validity.',
        ['(4 − x)^(−½) = 4^(−½)(1 − x/4)^(−½) = ½(1 − x/4)^(−½)', '(1 − x/4)^(−½) = 1 + (−½)(−x/4) + (−½)(−3/2)(x²/16)/2 = 1 + x/8 + 3x²/128', 'Multiply by ½'],
        '½ + x/16 + 3x²/256, valid |x| < 4'),
      ex('Example 3.2: approximation', 'Use the expansion of (8 + x)^(1/3) to estimate ∛8.08.',
        ['(8 + x)^(1/3) = 2(1 + x/8)^(1/3) = 2 + x/12 − x²/288 + …', 'x = 0.08 is well inside |x| < 8', '2 + 0.08/12 − 0.0064/288 = 2 + 0.0066667 − 0.0000222'],
        '2.0066444 (calculator: 2.0066446)'),
      tip('Choose x so it is small. The smaller x is, the faster the neglected terms shrink and the better the approximation. In exam questions, say why your x is valid.'),
      h('Skill 4: with partial fractions'),
      ex('Example 4.1', 'Express (4 − 5x)/((1 + x)(2 − x)) in partial fractions, then expand up to x² and state the validity.',
        ['(4 − 5x) ≡ A(2 − x) + B(1 + x). x = −1: 9 = 3A, A = 3. x = 2: −6 = 3B, B = −2', 'So 3/(1 + x) − 2/(2 − x)', '3(1 + x)⁻¹ = 3 − 3x + 3x²', '2(2 − x)⁻¹ = 2 × ½(1 − x/2)⁻¹ = 1 + x/2 + x²/4', 'Subtract: 3 − 3x + 3x² − 1 − x/2 − x²/4'],
        '2 − (7/2)x + (11/4)x², valid |x| < 1'),
      p('**Why the validity is |x| < 1, not |x| < 2:** the first part is valid for |x| < 1, the second for |x| < 2. The sum is valid only where both are, which is the narrower range.'),
      ex('Example 4.2: product of expansions', 'Expand (1 + x)/(1 − 2x) up to x³.',
        ['(1 − 2x)⁻¹ = 1 + 2x + 4x² + 8x³ + …', 'Multiply by (1 + x): 1 + 2x + 4x² + 8x³ + x + 2x² + 4x³', 'Collect'],
        '1 + 3x + 6x² + 12x³, valid |x| < ½'),
      watch('Search "binomial expansion negative fractional powers Edexcel" for worked videos.'),
      exercise('Exercise D · Binomial expansion', [
        q('Expand 1/(2 + x)² up to x² and state its validity.', '¼ − x/4 + 3x²/16, |x| < 2'),
        q('Expand √((1 + x)/(1 − x)) up to x².', '1 + x + x²/2, |x| < 1'),
        q('Use the expansion of √(1 + 4x) with x = 0.01 to estimate √1.04. Compare with your calculator.', '1.019804 (calculator 1.0198039)', undefined, 'P'),
        q('The coefficient of x² in (1 + kx)^(−3) is 54. Find the possible values of k.', '6k² = 54, k = ±3', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('f(x) = 1/√(9 − 4x).\n(a) Find the binomial expansion of f(x) up to x², with simplified coefficients. [4]\n(b) State the range of x for which it is valid. [1]', 5,
        ['(a) 9^(−½)(1 − 4x/9)^(−½) = ⅓(…) (M1 B1)', '(a) (1 − 4x/9)^(−½) = 1 + (2/9)x + (2/27)x² … (M1)', '(a) ⅓ + (2/27)x + (2/81)x² (A1)', '(b) |x| < 9/4 (B1)'],
        'Second term: (−½)(−4x/9) = 2x/9. Third: (−½)(−3/2)/2 × (16x²/81) = (3/8)(16/81)x² = 2x²/27. Then multiply by ⅓.'),
      exam('Given that (1 + ax)ⁿ = 1 − 6x + 27x² + …, where n is a negative integer, find a and n. [5]', 5,
        ['na = −6 (B1)', 'n(n − 1)a²/2 = 27 (B1)', 'Substitute a = −6/n: n(n − 1)(36/n²)/2 = 27 ⇒ 18(n − 1)/n = 27 (M1)', '18n − 18 = 27n ⇒ n = −2 (A1)', 'a = 3 (A1)']),
      stretch('Why validity is |bx/a| < 1', [p('For (1 − x)⁻¹ = 1 + x + x² + …, try x = 2: the left side is −1, the right side is 1 + 2 + 4 + 8 + …, which grows without limit. The series is a geometric series with ratio x, so it only converges for |x| < 1. Every binomial series with rational n behaves like this: the ratio of successive terms tends to bx/a, so the series converges exactly when that ratio is less than 1 in size.')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 4 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['(1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + …; infinite for rational n', 'Bracket the whole term: (4x)² = 16x²', '(a + bx)ⁿ = aⁿ(1 + bx/a)ⁿ, valid |x| < |a/b|', 'Combined expansions are valid on the narrower range', 'Approximate with small x inside the valid range'],
    checks: [mcq('lc-pbr-1', T4, 2, 'The expansion of (2 + 3x)^(−1) is valid for…', ['|x| < ⅔', '|x| < 3/2', '|x| < 1', '|x| < 2'], '|3x/2| < 1.')],
    quiz: [
      mcq('lq-pbr-1', T4, 1, 'The expansion of √(1 + 4x) is valid for…', ['|x| < ¼', '|x| < 4', '|x| < 1', 'all x'], '|4x| < 1.'),
      num('lq-pbr-2', T4, 2, 'Coefficient of x² in √(1 + 4x)?', -2, 0, '(½)(−½)/2 × 16.'),
      num('lq-pbr-3', T4, 2, 'Constant term in the expansion of (4 − x)^(−½)?', 0.5, 0, '4^(−½).'),
      num('lq-pbr-4', T4, 3, 'Coefficient of x³ in (1 + x)/(1 − 2x)?', 12, 0, '8 + 4.'),
      short('lq-pbr-5', T4, 3, 'Explain why the expansion of 3/(1 + x) − 2/(2 − x) is valid only for |x| < 1.', ['3/(1 + x) needs |x| < 1; 2/(2 − x) needs |x| < 2', 'Both must hold, so take the narrower range |x| < 1'], 'Two points.', 2)
    ]
  }
]
