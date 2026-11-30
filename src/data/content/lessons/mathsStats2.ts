import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, box, circle, col, line, svg, text } from './svg'

// Edexcel 9MA0 Statistics: Year 1 chapters 5 (probability) and 6 (statistical distributions, binomial), Year 2
// chapters 1 (regression, correlation and hypothesis testing) and 2 (conditional probability). Revision style in the
// l-mrev-parametric format. Binomial probabilities and PMCC critical values checked with scipy.

const S5 = 'maths-stats-5', S6 = 'maths-stats-6', S8 = 'maths-stats-8', S9 = 'maths-stats-9'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c: string = col.gold, r = 3.5) => circle(x, y, r, { fill: c, color: c })
const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r }

const vennPic = svg(660, 200, [
  box(30, 20, 300, 160, '', { color: col.faint }), lbl(42, 38, 'ξ: 30 students', undefined, 'start', 10.5),
  circle(140, 105, 62, { color: col.blue, width: 2 }), circle(220, 105, 62, { color: col.rose, width: 2 }),
  lbl(90, 60, 'M', col.blue, 'end', 12), lbl(270, 60, 'P', col.rose, 'start', 12), lbl(318, 38, 'M maths, P physics', undefined, 'end', 9.5),
  lbl(112, 110, '10', undefined, 'middle', 14), lbl(180, 110, '8', col.gold, 'middle', 14), lbl(248, 110, '4', undefined, 'middle', 14), lbl(300, 168, '8', undefined, 'middle', 14),
  lbl(370, 40, 'P(M) = 18/30 = 0.6', col.blue, 'start', 10.5), lbl(370, 60, 'P(P) = 12/30 = 0.4', col.rose, 'start', 10.5), lbl(370, 80, 'P(M ∩ P) = 8/30 = 0.267', col.gold, 'start', 10.5),
  lbl(370, 104, 'P(M ∪ P) = 22/30 = 0.733', undefined, 'start', 10.5), lbl(370, 124, 'P(neither) = 8/30', undefined, 'start', 10.5),
  lbl(370, 152, 'Independent? P(M)P(P) = 0.24', undefined, 'start', 10.5), lbl(370, 170, '≠ 0.267, so not independent', col.green, 'start', 10.5)
].join(''))

const treePic = svg(660, 220, [
  dot(40, 110, 'currentColor', 3),
  line(40, 110, 160, 55), line(40, 110, 160, 165), lbl(92, 72, '5/8', col.rose, 'middle', 10.5), lbl(92, 156, '3/8', col.blue, 'middle', 10.5),
  lbl(172, 59, 'R', col.rose, 'start', 12), lbl(172, 169, 'B', col.blue, 'start', 12),
  line(190, 55, 310, 25), line(190, 55, 310, 85), line(190, 165, 310, 135), line(190, 165, 310, 195),
  lbl(242, 30, '4/7', col.rose, 'middle', 10.5), lbl(242, 84, '3/7', col.blue, 'middle', 10.5), lbl(242, 140, '5/7', col.rose, 'middle', 10.5), lbl(242, 194, '2/7', col.blue, 'middle', 10.5),
  lbl(320, 29, 'R', col.rose, 'start', 12), lbl(320, 89, 'B', col.blue, 'start', 12), lbl(320, 139, 'R', col.rose, 'start', 12), lbl(320, 199, 'B', col.blue, 'start', 12),
  lbl(350, 29, 'RR: 5/8 × 4/7 = 20/56', undefined, 'start', 10.5), lbl(350, 89, 'RB: 5/8 × 3/7 = 15/56', undefined, 'start', 10.5), lbl(350, 139, 'BR: 3/8 × 5/7 = 15/56', undefined, 'start', 10.5), lbl(350, 199, 'BB: 3/8 × 2/7 = 6/56', undefined, 'start', 10.5),
  lbl(560, 114, 'Total 56/56 ✓', col.green, 'middle', 10.5)
].join(''))

const binomPic = (() => {
  const out: string[] = [], x0 = 50, y0 = 170, n = 20, pr = 0.3
  out.push(axes(x0, y0, 400, 150, 'x', 'P(X = x)'))
  for (let k = 0; k <= 14; k++) {
    const pk = C(n, k) * pr ** k * (1 - pr) ** (n - k), hgt = pk * 700, x = x0 + 12 + k * 26
    out.push(`<rect x="${x}" y="${(y0 - hgt).toFixed(1)}" width="18" height="${hgt.toFixed(1)}" fill="${k <= 5 ? col.gold : col.blue}" fill-opacity="${k <= 5 ? 0.75 : 0.45}"/>`, lbl(x + 9, y0 + 14, String(k), undefined, 'middle', 9))
  }
  out.push(lbl(480, 50, 'X ~ B(20, 0.3)', col.blue, 'start', 11.5), lbl(480, 76, 'P(X = 5) = 0.1789', undefined, 'start', 10.5), lbl(480, 98, 'P(X ≤ 5) = 0.4164', col.gold, 'start', 10.5), lbl(480, 120, '(gold bars)', col.gold, 'start', 9.5), lbl(480, 148, 'Peak near np = 6', undefined, 'start', 10.5))
  return svg(660, 196, out.join(''))
})()

const pmccPic = (() => {
  const X = (r: number) => 60 + (r + 1) * 270, out: string[] = []
  out.push(line(X(-1), 90, X(1), 90))
  ;[-1, -0.5, 0, 0.5, 1].forEach(r => out.push(line(X(r), 84, X(r), 96), lbl(X(r), 114, String(r), undefined, 'middle', 10)))
  out.push(`<rect x="${X(0.5494)}" y="70" width="${X(1) - X(0.5494)}" height="20" fill="${col.rose}" fill-opacity="0.35"/>`, lbl((X(0.5494) + X(1)) / 2, 62, 'critical region r > 0.5494', col.rose, 'middle', 10.5))
  out.push(dot(X(0.62), 90, col.gold, 6), lbl(X(0.62), 140, 'r = 0.62', col.gold, 'middle', 11))
  out.push(lbl(60, 30, 'H₀: ρ = 0,  H₁: ρ > 0,  n = 10,  5% one-tailed', undefined, 'start', 10.5), lbl(60, 170, '0.62 > 0.5494: in the critical region, reject H₀. Evidence of positive correlation.', col.green, 'start', 10.5))
  return svg(660, 184, out.join(''))
})()

const logPic = (() => {
  const out: string[] = []
  out.push(axes(40, 170, 250, 150, 'x', 'y'))
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) { const x = i / 10, y = 3.162 * 1.585 ** x; pts.push(`${(40 + x * 38).toFixed(1)},${(170 - y * 4.6).toFixed(1)}`) }
  out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2.2"/>`, lbl(165, 190, 'y = ab^x: curved', col.blue, 'middle', 10.5))
  out.push(axes(360, 170, 250, 150, 'x', 'log y'), line(360, 170 - 0.5 * 100, 360 + 6 * 38, 170 - 1.7 * 100, { color: col.gold, width: 2.2 }), lbl(485, 190, 'log y = log a + x log b: straight', col.gold, 'middle', 10.5))
  out.push(lbl(370, 40, 'gradient = log b', col.gold, 'start', 10), lbl(370, 132, 'intercept = log a', col.gold, 'start', 10))
  return svg(660, 200, out.join(''))
})()

const condPic = svg(660, 200, [
  box(30, 20, 300, 160, '', { color: col.faint }),
  `<circle cx="220" cy="105" r="62" fill="${col.rose}" fill-opacity="0.15" stroke="${col.rose}" stroke-width="2"/>`, circle(140, 105, 62, { color: col.blue, width: 2 }),
  lbl(90, 60, 'A', col.blue, 'end', 12), lbl(270, 60, 'B', col.rose, 'start', 12),
  lbl(112, 110, '0.25', undefined, 'middle', 12), lbl(180, 110, '0.15', col.gold, 'middle', 12), lbl(248, 110, '0.35', undefined, 'middle', 12), lbl(300, 168, '0.25', undefined, 'middle', 12),
  lbl(370, 40, 'Given B: B becomes the new "whole"', col.rose, 'start', 10.5),
  lbl(370, 68, 'P(A | B) = P(A ∩ B) / P(B)', undefined, 'start', 11), lbl(370, 88, '= 0.15 / 0.50 = 0.3', col.gold, 'start', 11),
  lbl(370, 120, 'P(B | A) = 0.15 / 0.40 = 0.375', undefined, 'start', 10.5),
  lbl(370, 152, 'P(A) = 0.4 ≠ P(A | B) = 0.3', undefined, 'start', 10.5), lbl(370, 170, 'so A and B are not independent', col.green, 'start', 10.5)
].join(''))

const diseasePic = svg(660, 210, [
  dot(40, 105, 'currentColor', 3),
  line(40, 105, 160, 50), line(40, 105, 160, 160), lbl(92, 66, '0.01', col.rose, 'middle', 10.5), lbl(92, 152, '0.99', col.blue, 'middle', 10.5),
  lbl(170, 54, 'D', col.rose, 'start', 12), lbl(170, 164, 'D′', col.blue, 'start', 12),
  line(190, 50, 300, 22), line(190, 50, 300, 78), line(190, 160, 300, 132), line(190, 160, 300, 188),
  lbl(238, 28, '0.95', undefined, 'middle', 10), lbl(238, 78, '0.05', undefined, 'middle', 10), lbl(238, 136, '0.05', undefined, 'middle', 10), lbl(238, 188, '0.95', undefined, 'middle', 10),
  lbl(310, 26, '+  0.0095', col.gold, 'start', 11), lbl(310, 82, '−  0.0005', undefined, 'start', 11), lbl(310, 136, '+  0.0495', col.gold, 'start', 11), lbl(310, 192, '−  0.9405', undefined, 'start', 11),
  lbl(430, 70, 'P(+) = 0.0095 + 0.0495 = 0.059', col.gold, 'start', 10.5), lbl(430, 100, 'P(D | +) = 0.0095 / 0.059', undefined, 'start', 10.5), lbl(430, 120, '= 0.161', col.rose, 'start', 12), lbl(430, 150, 'Most positives are false', undefined, 'start', 10), lbl(430, 166, 'because the disease is rare', undefined, 'start', 10)
].join(''))

export const mathsStats2Lessons: Lesson[] = [
  {
    id: 'l-mrev-probability', topicId: S5, subject: 'maths', title: 'Probability: Venn diagrams, tree diagrams, mutually exclusive and independent events', minutes: 50, mode: 'revise',
    intro: 'Statistics Year 1 chapter 5. This lesson covers the language of probability, Venn diagrams, mutually exclusive and independent events (and how to test for them), and tree diagrams with and without replacement.',
    blocks: [
      spec('Understand and use mutually exclusive and independent events when calculating probabilities (Stats 3.1)', 'Link to discrete and continuous distributions', 'Use Venn diagrams and tree diagrams to represent and calculate probabilities'),
      keyterms([['Sample space', 'The set of all possible outcomes.'], ['Event', 'A set of outcomes, e.g. "an even number".'], ['Mutually exclusive', 'Cannot happen together: P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B).'], ['Independent', 'One does not affect the other: P(A ∩ B) = P(A) × P(B).'], ['A ∩ B, A ∪ B, A′', 'A and B / A or B (or both) / not A.']]),
      prior(['P(not A) if P(A) = 0.3', '0.7'], ['5/8 × 4/7', '20/56 = 5/14'], ['18/30 as a decimal', '0.6']),
      h('Skill 1: Venn diagrams'),
      diagram(vennPic, 'Fill the intersection first, then the rest of each circle, then the outside.'),
      p('**Method:** start with the overlap (8 study both), then subtract to fill "only" regions (18 − 8 = 10 maths only, 12 − 8 = 4 physics only), then the outside (30 − 22 = 8). Every probability is region count ÷ total. **Why fill the middle first:** the overlap is counted in both circles, so you must know it before you can find the "only" parts without double counting.'),
      f('P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'),
      tryIt(num('lmprob-1', S5, 1, 'P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. Find P(A ∪ B).', 0.7, 0.001, '0.5 + 0.4 − 0.2.')),
      h('Skill 2: mutually exclusive and independent'),
      table(['', 'Mutually exclusive', 'Independent'], [['Meaning', 'Cannot both happen', 'One happening does not change the probability of the other'], ['Test', 'P(A ∩ B) = 0', 'P(A ∩ B) = P(A) × P(B)'], ['Venn diagram', 'Circles do not overlap', 'Overlap = product of the totals'], ['Example', 'Rolling a 2 and rolling a 5 on one die', 'Rolling a 6 and flipping heads']]),
      p('**Why the independence test works:** if A does not affect B, then out of the times A happens, B still happens a proportion P(B) of them, so P(A and B) = P(A) × P(B). If the overlap is bigger or smaller than this product, A must be making B more or less likely. In the Venn diagram above, 0.6 × 0.4 = 0.24 but P(M ∩ P) = 0.267, so studying maths makes physics slightly more likely: not independent.'),
      ex('Example 2.1', 'A and B are independent with P(A) = 0.3 and P(B) = 0.5. Find P(A ∩ B) and P(A ∪ B).', ['Independent: P(A ∩ B) = 0.3 × 0.5 = 0.15', 'P(A ∪ B) = 0.3 + 0.5 − 0.15'], '0.15; 0.65'),
      mistake('Mutually exclusive events are never independent (unless one has probability 0): if A happens, B certainly cannot, which is the strongest possible dependence.'),
      h('Skill 3: tree diagrams'),
      diagram(treePic, 'Two counters drawn without replacement from 5 red and 3 blue.'),
      p('**Rules:** multiply along branches for "and"; add the end results for "or". Branches from any point add to 1. **Without replacement** the second-stage probabilities change, because one item has gone: after a red, 4 red remain out of 7. That dependence is exactly what the tree records.'),
      ex('Example 3.1', 'Two counters are taken without replacement from a bag of 5 red and 3 blue. Find P(both red) and P(one of each colour).', ['P(RR) = 5/8 × 4/7 = 20/56 = 5/14', 'One of each: RB or BR = 15/56 + 15/56 = 30/56', 'Add because the two routes are mutually exclusive'], '5/14; 15/28'),
      exercise('Exercise A · Probability', [
        q('In a class of 30, 18 study maths, 12 physics and 8 both. Find P(exactly one subject).', '14/30 = 7/15'),
        q('P(A) = 0.45, P(B) = 0.3, A and B mutually exclusive. Find P(A ∪ B) and P(A′ ∩ B′).', '0.75; 0.25'),
        q('A fair coin is flipped three times. Find P(at least one head).', '1 − (½)³ = 7/8'),
        q('P(A) = 0.4, P(B) = 0.35, P(A ∪ B) = 0.61. Are A and B independent?', 'P(A ∩ B) = 0.14 = 0.4 × 0.35, so yes', undefined, 'P'),
        q('Explain why "at least one" questions are usually done with 1 − P(none).', 'P(none) is one branch; "at least one" covers many branches, so the complement is far quicker', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The events A and B are such that P(A) = 0.4, P(B) = 0.5 and P(A ∪ B) = 0.7.\n(a) Find P(A ∩ B). [1]\n(b) Determine whether A and B are independent. [2]', 3, ['(a) 0.4 + 0.5 − 0.7 = 0.2 (B1)', '(b) P(A) × P(B) = 0.2 (M1); equal to P(A ∩ B), so independent (A1)']),
      exam('A bag has 5 red and 3 blue counters. Two are taken without replacement. Find the probability that they are different colours. [3]', 3, ['Tree with correct second-stage probabilities (M1)', '5/8 × 3/7 + 3/8 × 5/7 (M1)', '= 15/28 (A1)']),
      stretch('Three-circle Venn diagrams', [p('With three events, fill from the centre outwards: the triple overlap first, then each pairwise overlap minus the centre, then each "only" region. Exam questions often give conditions such as "B and C are independent" to set up an equation for an unknown region; write the condition as P(B ∩ C) = P(B)P(C) in terms of the unknown and solve.')]),
      link('PMT\'s Edexcel Statistics notes on probability are on the Notes tab.')
    ],
    summary: ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Mutually exclusive: P(A ∩ B) = 0', 'Independent: P(A ∩ B) = P(A)P(B)', 'Venn: fill the intersection first', 'Tree: multiply along, add between; without replacement changes the second stage'],
    checks: [mcq('lc-mprob-1', S5, 2, 'If A and B are independent, P(A ∩ B) =', ['P(A) × P(B)', 'P(A) + P(B)', '0', 'P(A) − P(B)'], 'Multiplication rule.')],
    quiz: [
      num('lq-mprob-1', S5, 1, 'P(A ∪ B) with P(A) = 0.3, P(B) = 0.5 independent?', 0.65, 0.001, '0.3 + 0.5 − 0.15.'),
      num('lq-mprob-2', S5, 2, 'P(both red) taking 2 without replacement from 5 red, 3 blue (decimal)?', 0.357, 0.002, '20/56.'),
      mcq('lq-mprob-3', S5, 2, 'Mutually exclusive events…', ['cannot occur together', 'are always independent', 'have probabilities adding to 1', 'must be equally likely'], 'P(A ∩ B) = 0.'),
      num('lq-mprob-4', S5, 2, 'P(at least one head) in 3 fair flips?', 0.875, 0.001, '1 − 1/8.'),
      short('lq-mprob-5', S5, 2, 'P(A) = 0.6, P(B) = 0.4, P(A ∩ B) = 0.267. Show A and B are not independent.', ['P(A) × P(B) = 0.24', 'This is not equal to P(A ∩ B) = 0.267, so not independent'], 'Compare product with intersection.', 2)
    ]
  },

  {
    id: 'l-mrev-binomdist', topicId: S6, subject: 'maths', title: 'Discrete random variables and the binomial distribution', minutes: 55, mode: 'revise',
    intro: 'Statistics Year 1 chapter 6. This lesson covers discrete random variables and their probability distributions, the conditions for a binomial model, the binomial formula, and cumulative probabilities with your calculator, including "at least" and "between" questions.',
    blocks: [
      spec('Understand and use simple, discrete probability distributions (calculation of mean and variance of discrete random variables is excluded), including the binomial distribution, as a model; calculate probabilities using the binomial distribution (Stats 4.1)'),
      keyterms([['Random variable X', 'A quantity whose value depends on chance; discrete if it takes separate values.'], ['Probability distribution', 'All possible values of X with their probabilities, summing to 1.'], ['Binomial distribution B(n, p)', 'The number of successes in n independent trials, each with the same probability p of success.'], ['Cumulative probability', 'P(X ≤ x): the probability of x or fewer successes.']]),
      prior(['ⁿCᵣ: ⁵C₂ = ?', '10'], ['0.3³ × 0.7² = ?', '0.00926'], ['Sum of all probabilities', '1']),
      h('Skill 1: discrete probability distributions'),
      p('A probability distribution lists every value X can take with its probability, often as a table or a function. The probabilities must sum to 1, which is how you find an unknown constant.'),
      ex('Example 1.1', 'P(X = x) = kx for x = 1, 2, 3, 4. Find k and P(X ≥ 3).', ['Sum to 1: k(1 + 2 + 3 + 4) = 10k = 1', 'k = 0.1', 'P(X ≥ 3) = 0.3 + 0.4'], 'k = 0.1; P(X ≥ 3) = 0.7'),
      h('Skill 2: when to use the binomial'),
      p('X ~ B(n, p) models the number of successes when: (1) there is a **fixed number of trials n**; (2) each trial has **two outcomes** (success / failure); (3) the **probability of success p is the same** each time; (4) **trials are independent**. In context questions, state the conditions in context: "each seed germinates independently with the same probability 0.8".'),
      f('P(X = r) = ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ'),
      p('**Why the formula looks like this:** one particular arrangement of r successes and n − r failures (e.g. SSFFF…) has probability pʳ(1 − p)ⁿ⁻ʳ by multiplying independent probabilities. There are ⁿCᵣ different arrangements of where the successes can fall, all mutually exclusive, so we multiply by ⁿCᵣ.'),
      ex('Example 2.1', 'X ~ B(10, 0.25). Find P(X = 3).', ['P(X = 3) = ¹⁰C₃ × 0.25³ × 0.75⁷', '= 120 × 0.015625 × 0.13348'], '0.2503'),
      tryIt(num('lmbin-1', S6, 2, 'X ~ B(10, 0.25). Find P(X = 0) to 4 d.p.', 0.0563, 0.0001, '0.75¹⁰.')),
      h('Skill 3: cumulative probabilities'),
      diagram(binomPic, 'The distribution of B(20, 0.3), with P(X ≤ 5) shaded.'),
      p('Calculators give P(X ≤ x) directly (binomial CD). Convert every other inequality into this form:'),
      table(['You want', 'Rewrite as'], [['P(X < 5)', 'P(X ≤ 4)'], ['P(X ≥ 8)', '1 − P(X ≤ 7)'], ['P(X > 8)', '1 − P(X ≤ 8)'], ['P(7 ≤ X ≤ 10)', 'P(X ≤ 10) − P(X ≤ 6)']]),
      ex('Example 3.1', 'X ~ B(20, 0.3). Find P(X ≤ 5) and P(X ≥ 8).', ['P(X ≤ 5) = 0.4164 (calculator)', 'P(X ≥ 8) = 1 − P(X ≤ 7)', '= 1 − 0.7723'], '0.4164; 0.2277'),
      mistake('For a discrete variable, P(X ≥ 8) is 1 − P(X ≤ 7), not 1 − P(X ≤ 8). Write out the values included: 8, 9, 10, …, so the complement is 0 to 7.'),
      ex('Example 3.2: between', 'X ~ B(15, 0.6). Find P(7 ≤ X ≤ 10).', ['P(X ≤ 10) − P(X ≤ 6)', 'Subtract up to 6 so that 7 is still included'], '0.6877'),
      exercise('Exercise B · Binomial', [
        q('X ~ B(10, 0.25). Find P(X ≤ 2) and P(X > 3).', '0.5256; 0.2241'),
        q('X ~ B(15, 0.6). Find P(X ≥ 12).', '1 − P(X ≤ 11) = 0.0905'),
        q('A multiple choice test has 20 questions with 4 options each. A student guesses every answer. Find the probability of getting at least 8 right.', 'B(20, 0.25): 1 − P(X ≤ 7) = 0.1018', undefined, 'P'),
        q('Give two reasons why B(30, 0.1) may not be a good model for the number of faulty items in a box of 30 from the same batch.', 'Faults may not be independent (same machine fault); probability may not be constant across the batch', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Seeds germinate with probability 0.8, independently. A packet contains 12 seeds.\n(a) Find the probability that exactly 10 germinate. [2]\n(b) Find the probability that fewer than 9 germinate. [2]', 4, ['(a) ¹²C₁₀ × 0.8¹⁰ × 0.2² (M1) = 0.2835 (A1)', '(b) P(X ≤ 8) (M1) = 0.2054 (A1)']),
      exam('State two conditions under which a binomial distribution is a suitable model. [2]', 2, ['Fixed number of independent trials (B1)', 'Constant probability of success / two outcomes per trial (B1)']),
      stretch('Mean and variance', [p('The binomial has mean np and variance np(1 − p), which you will use in Year 2 when approximating the binomial with a normal distribution. For B(20, 0.3), the mean is 6, matching the peak of the bar chart, and the standard deviation is √4.2 ≈ 2.05.')]),
      link('PMT\'s Edexcel Statistics notes on the binomial distribution are on the Notes tab.')
    ],
    summary: ['Probabilities in a distribution sum to 1', 'Binomial: fixed n, two outcomes, constant p, independent trials', 'P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ', 'Use P(X ≤ x) and complements: P(X ≥ a) = 1 − P(X ≤ a − 1)', 'State conditions in context'],
    checks: [mcq('lc-mbin-1', S6, 2, 'For X ~ B(20, 0.3), P(X ≥ 8) equals…', ['1 − P(X ≤ 7)', '1 − P(X ≤ 8)', 'P(X ≤ 8)', '1 − P(X < 7)'], 'Complement of 0–7.')],
    quiz: [
      num('lq-mbin-1', S6, 2, 'X ~ B(20, 0.3). P(X = 5) to 4 d.p.?', 0.1789, 0.0002, '²⁰C₅ 0.3⁵ 0.7¹⁵.'),
      num('lq-mbin-2', S6, 2, 'X ~ B(20, 0.3). P(X ≥ 8) to 4 d.p.?', 0.2277, 0.0002, '1 − 0.7723.'),
      num('lq-mbin-3', S6, 1, 'P(X = x) = kx, x = 1, 2, 3, 4. k?', 0.1, 0.0001, 'Sum = 10k.'),
      mcq('lq-mbin-4', S6, 2, 'Which is NOT a binomial condition?', ['Trials must be dependent', 'Fixed number of trials', 'Constant probability of success', 'Two possible outcomes'], 'Trials must be independent.'),
      num('lq-mbin-5', S6, 3, 'X ~ B(15, 0.6). P(7 ≤ X ≤ 10) to 4 d.p.?', 0.6877, 0.0002, 'P(X ≤ 10) − P(X ≤ 6).')
    ]
  },

  {
    id: 'l-mrev-regression2', topicId: S8, subject: 'maths', title: 'Regression, correlation and hypothesis testing (Year 2)', minutes: 50, mode: 'revise',
    intro: 'Statistics Year 2 chapter 1. This lesson covers exponential and power models made linear with logarithms, the product moment correlation coefficient, and hypothesis tests for zero correlation using critical value tables.',
    blocks: [
      spec('Know and understand the language of correlation and regression; understand exponential models in bivariate data; use a change of variable (Stats 2.2)', 'Calculate and interpret the product moment correlation coefficient using a calculator', 'Conduct a statistical hypothesis test for the population correlation coefficient ρ = 0 using a given p-value or critical value (Stats 5.2)'),
      keyterms([['PMCC r', 'Measures the strength of linear correlation in a sample, −1 ≤ r ≤ 1.'], ['ρ (rho)', 'The population correlation coefficient.'], ['Critical value', 'The boundary of the critical region, read from tables for given n and significance level.'], ['Change of variable', 'Using logs so that y = ab^x or y = axⁿ becomes a straight line.']]),
      prior(['log(ab) = ?', 'log a + log b'], ['log(xⁿ) = ?', 'n log x'], ['10^0.5 = ?', '3.16']),
      h('Skill 1: exponential and power models'),
      diagram(logPic, 'Taking logs turns an exponential curve into a straight line.'),
      table(['Model', 'Take logs', 'Plot', 'Gradient, intercept'], [['y = ab^x', 'log y = log a + x log b', 'log y against x', 'log b, log a'], ['y = axⁿ', 'log y = log a + n log x', 'log y against log x', 'n, log a']]),
      ex('Example 1.1', 'Data fit log y = 0.5 + 0.2x. Express y in the form ab^x.', ['Compare with log y = log a + x log b', 'log a = 0.5 → a = 10^0.5 = 3.16', 'log b = 0.2 → b = 10^0.2 = 1.58'], 'y = 3.16 × 1.58^x'),
      ex('Example 1.2', 'Data fit log y = 1.2 + 0.8 log x. Express y in the form axⁿ.', ['n = 0.8 (gradient)', 'log a = 1.2 → a = 10^1.2 = 15.8'], 'y = 15.8x^0.8'),
      mistake('Check which variable was logged. If the graph is log y against x the model is exponential (ab^x); if it is log y against log x the model is a power law (axⁿ).'),
      h('Skill 2: hypothesis test for correlation'),
      diagram(pmccPic, 'A one-tailed test for positive correlation with n = 10 at the 5% level.'),
      p('**Set-up:** H₀: ρ = 0 (no correlation in the population). H₁: ρ > 0, ρ < 0 (one-tailed) or ρ ≠ 0 (two-tailed). Read the critical value from the table for the sample size n and significance level (halve the level in each tail for two-tailed). If |r| is beyond the critical value (and in the right direction), reject H₀. **Why we need a test:** a sample can show some correlation by chance even when there is none in the population; the critical value is how large r must be before chance becomes an unlikely explanation.'),
      table(['n', '5% one-tail', '2.5% one-tail (5% two-tail)', '1% one-tail'], [['8', '0.6215', '0.7067', '0.7887'], ['10', '0.5494', '0.6319', '0.7155'], ['12', '0.4973', '0.5760', '0.6581'], ['20', '0.3783', '0.4438', '0.5155']]),
      ex('Example 2.1', 'For 10 days, r = 0.62 between temperature and ice-cream sales. Test at the 5% level whether there is positive correlation.', ['H₀: ρ = 0, H₁: ρ > 0', 'Critical value (n = 10, 5% one-tailed) = 0.5494', '0.62 > 0.5494, so r is in the critical region: reject H₀', 'Conclusion in context'], 'There is evidence at the 5% level of positive correlation between temperature and ice-cream sales'),
      tryIt(mcq('lmreg-1', S8, 2, 'n = 10, r = 0.60, two-tailed test at 5%. Critical value 0.6319. Conclusion?', ['Do not reject H₀: insufficient evidence of correlation', 'Reject H₀: evidence of correlation', 'Reject H₀: evidence of positive correlation only', 'The test cannot be done'], '0.60 < 0.6319.')),
      watch('Conclusions must be non-assertive and in context: "there is (in)sufficient evidence to suggest…", never "this proves…".'),
      exercise('Exercise C · Regression and correlation', [
        q('log y = 0.3 + 0.1x. Find a and b in y = ab^x.', 'a = 2.00, b = 1.26'),
        q('log y = 0.7 + 1.5 log x. Find y in terms of x.', 'y = 5.01x^1.5'),
        q('n = 12, r = −0.52. Test at 5% for negative correlation.', 'Critical value −0.4973; −0.52 < −0.4973: reject H₀, evidence of negative correlation', undefined, 'P'),
        q('n = 20, r = 0.42. Carry out a two-tailed test at the 5% level.', '2.5% each tail: critical value 0.4438; 0.42 < 0.4438, do not reject H₀; insufficient evidence of correlation', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A scientist believes there is positive correlation between x and y. For 8 pairs, r = 0.68.\n(a) State suitable hypotheses. [1]\n(b) Using a 5% significance level, test whether there is evidence to support the belief. [3]', 4, ['(a) H₀: ρ = 0, H₁: ρ > 0 (B1)', '(b) Critical value 0.6215 (B1); 0.68 > 0.6215 so reject H₀ (M1); evidence of positive correlation between x and y (A1)']),
      exam('The relationship between t and P is modelled by P = ab^t. A graph of log P against t is a straight line with gradient 0.15 and intercept 2.1. Find a and b. [2]', 2, ['a = 10^2.1 = 126 (B1)', 'b = 10^0.15 = 1.41 (B1)']),
      stretch('Where the critical values come from', [p('If ρ = 0, the statistic t = r√(n − 2)/√(1 − r²) follows a t-distribution with n − 2 degrees of freedom. Rearranging gives the critical r = t/√(t² + n − 2). For n = 10 at 5% one-tailed, t = 1.860, giving r = 0.5494, exactly the table value.')]),
      link('PMT\'s Edexcel Statistics notes on regression and correlation are on the Notes tab.')
    ],
    summary: ['y = ab^x: plot log y against x; gradient log b, intercept log a', 'y = axⁿ: plot log y against log x; gradient n', 'H₀: ρ = 0; H₁: ρ > 0, < 0 or ≠ 0', 'Compare r with critical value for n and level (halve for two-tailed)', 'Conclude in context, non-assertively'],
    checks: [mcq('lc-mreg-1', S8, 2, 'For y = axⁿ, which graph is a straight line?', ['log y against log x', 'log y against x', 'y against log x', 'y against x'], 'log y = log a + n log x.')],
    quiz: [
      num('lq-mreg-1', S8, 2, 'log y = 0.5 + 0.2x. Find a in y = ab^x (3 s.f.).', 3.16, 0.01, '10^0.5.'),
      num('lq-mreg-2', S8, 2, 'log y = 1.2 + 0.8 log x. Find a in y = axⁿ (3 s.f.).', 15.8, 0.1, '10^1.2.'),
      mcq('lq-mreg-3', S8, 2, 'n = 10, r = 0.62, H₁: ρ > 0 at 5% (cv 0.5494). Conclusion?', ['Reject H₀: evidence of positive correlation', 'Do not reject H₀', 'Accept H₁ with certainty', 'Evidence of negative correlation'], '0.62 > 0.5494.'),
      mcq('lq-mreg-4', S8, 1, 'The null hypothesis in a correlation test is…', ['ρ = 0', 'ρ > 0', 'r = 0', 'ρ = 1'], 'No population correlation.'),
      short('lq-mreg-5', S8, 2, 'Explain why a hypothesis test is needed even when a sample has r = 0.4.', ['A sample may show correlation by chance', 'The test decides whether r is large enough to be evidence of correlation in the population'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-condprob', topicId: S9, subject: 'maths', title: 'Conditional probability', minutes: 50, mode: 'revise',
    intro: 'Statistics Year 2 chapter 2. This lesson covers set notation, conditional probability from Venn diagrams, two-way tables and tree diagrams, the formula P(A | B) = P(A ∩ B)/P(B), testing independence, and problems such as false positives in medical tests.',
    blocks: [
      spec('Understand and use the conditional probability formula P(A | B) = P(A ∩ B)/P(B) (Stats 3.2)', 'Understand and use set notation to describe events', 'Calculate conditional probabilities using two-way tables, tree diagrams and Venn diagrams', 'Modelling with probability, including critiquing assumptions made and the likely effect of more realistic assumptions (Stats 3.3)'),
      keyterms([['P(A | B)', 'Probability of A given that B has happened.'], ['Restricted sample space', 'When B is given, only outcomes in B are possible: B becomes the whole.'], ['Independence (conditional form)', 'A and B are independent if P(A | B) = P(A).'], ['Multiplication rule', 'P(A ∩ B) = P(A | B) × P(B).']]),
      prior(['P(A ∩ B) = 0.15, P(B) = 0.5: ratio', '0.3'], ['P(A′) if P(A) = 0.4', '0.6'], ['35/60 as a decimal', '0.583']),
      h('Skill 1: the formula and the Venn diagram'),
      diagram(condPic, 'Given B, only the shaded circle matters; the part of A inside it is A ∩ B.'),
      f('P(A | B) = P(A ∩ B) / P(B)'),
      p('**Why we divide by P(B):** knowing B has happened shrinks the sample space to B. Within that new "whole", the outcomes where A also happens are A ∩ B. So P(A | B) is the fraction of B that is also A. The same logic gives the multiplication rule P(A ∩ B) = P(A | B)P(B), which is exactly what a tree diagram uses on its second branches.'),
      ex('Example 1.1', 'With the Venn diagram values, find P(A | B), P(B | A) and P(A′ | B′).', ['P(A | B) = 0.15 ÷ 0.50 = 0.3', 'P(B | A) = 0.15 ÷ 0.40 = 0.375', 'P(A′ ∩ B′) = 0.25; P(B′) = 0.50; P(A′ | B′) = 0.25 ÷ 0.50 = 0.5'], '0.3; 0.375; 0.5'),
      mistake('P(A | B) and P(B | A) are usually different. Dividing by the wrong total is the most common error; the given event always goes in the denominator.'),
      h('Skill 2: two-way tables'),
      table(['', 'Drives', 'Does not drive', 'Total'], [['Year 12', '15', '45', '60'], ['Year 13', '35', '25', '60'], ['Total', '50', '70', '120']]),
      ex('Example 2.1', 'A student is chosen at random. Find P(drives | Year 13) and P(Year 13 | drives).', ['Given Year 13: restrict to that row, 60 students; 35 drive', 'P(drives | Y13) = 35/60 = 0.583', 'Given drives: restrict to that column, 50 students; 35 in Y13', 'P(Y13 | drives) = 35/50'], '0.583; 0.7'),
      tryIt(num('lmcp-1', S9, 2, 'From the table, P(Year 12 | does not drive)?', 0.643, 0.002, '45/70.')),
      h('Skill 3: trees and "reverse" conditional probability'),
      diagram(diseasePic, 'A test for a rare disease: 1% have it; the test is 95% accurate both ways.'),
      p('Tree diagrams give probabilities in time order: P(+ | D) is on the branch. Questions often ask the reverse, P(D | +). Use the formula: P(D | +) = P(D ∩ +) ÷ P(+), where P(+) adds every branch ending in +. **Why the answer is so low:** with 99% of people healthy, the 5% false positive rate among them (0.0495) dwarfs the true positives (0.0095), so most positive results are false.'),
      ex('Example 3.1', 'Using the tree, find the probability that a person who tests positive has the disease.', ['P(D ∩ +) = 0.01 × 0.95 = 0.0095', 'P(+) = 0.0095 + 0.99 × 0.05 = 0.059', 'P(D | +) = 0.0095 ÷ 0.059'], '0.161'),
      h('Skill 4: independence and the addition rule'),
      p('A and B are independent if P(A | B) = P(A): knowing B does not change the chance of A. This is equivalent to P(A ∩ B) = P(A)P(B). In the Venn diagram, P(A) = 0.4 but P(A | B) = 0.3, so they are not independent. For three or more events, combine the addition rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B) with conditions to set up equations for unknown regions.'),
      watch('Modelling questions may ask you to critique an assumption such as independence (e.g. "the probability that it rains tomorrow is independent of today") and say how a more realistic assumption would change the answer.'),
      exercise('Exercise D · Conditional probability', [
        q('P(A) = 0.6, P(B) = 0.5, P(A ∩ B) = 0.2. Find P(A | B) and P(B | A′).', '0.4; P(B ∩ A′) = 0.3, ÷ 0.4 = 0.75'),
        q('P(A) = 0.3, P(B | A) = 0.6, P(B | A′) = 0.2. Find P(B) and P(A | B).', 'P(B) = 0.18 + 0.14 = 0.32; P(A | B) = 0.18/0.32 = 0.5625'),
        q('Using the drivers table, show that driving and year group are not independent.', 'P(drives) = 50/120 = 0.417 ≠ P(drives | Y13) = 0.583', undefined, 'P'),
        q('If the disease test were applied only to people with symptoms (P(D) = 0.2), find P(D | +) and explain the change.', 'P(+) = 0.19 + 0.04 = 0.23; P(D | +) = 0.826; higher prior probability means true positives dominate', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The events A and B are such that P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.15.\n(a) Find P(A | B). [1]\n(b) Find P(B′ | A). [2]\n(c) State, with a reason, whether A and B are independent. [1]', 4, ['(a) 0.3 (B1)', '(b) P(A ∩ B′) = 0.25 (M1); ÷ 0.4 = 0.625 (A1)', '(c) P(A | B) = 0.3 ≠ P(A) = 0.4 so not independent (B1)']),
      exam('1% of a population has a disease. A test gives a positive result for 95% of people with the disease and 5% of people without it. Find the probability that a person who tests positive has the disease. [4]', 4, ['Tree diagram or equivalent (M1)', 'P(+) = 0.01 × 0.95 + 0.99 × 0.05 = 0.059 (M1 A1)', 'P(D | +) = 0.0095/0.059 = 0.161 (A1)']),
      stretch('Bayes\' theorem', [p('The reverse-conditional calculation is Bayes\' theorem: P(D | +) = P(+ | D)P(D) ÷ P(+). It shows how a prior belief P(D) is updated by evidence to give a posterior P(D | +). Repeating the test on someone who tested positive uses 0.161 as the new prior: a second positive raises the probability to about 0.79.')]),
      link('PMT\'s Edexcel Statistics notes on conditional probability are on the Notes tab.')
    ],
    summary: ['P(A | B) = P(A ∩ B)/P(B): the given event goes in the denominator', 'Two-way tables: restrict to the given row or column', 'Trees: second branches are conditional; reverse with the formula', 'Independent ⇔ P(A | B) = P(A)', 'Rare conditions: false positives can dominate'],
    checks: [mcq('lc-mcp-1', S9, 2, 'P(A ∩ B) = 0.15, P(B) = 0.5, P(A) = 0.4. P(A | B) =', ['0.3', '0.375', '0.15', '0.2'], '0.15/0.5.')],
    quiz: [
      num('lq-mcp-1', S9, 2, 'P(drives | Year 13) from 35 of 60?', 0.583, 0.002, '35/60.'),
      num('lq-mcp-2', S9, 2, 'P(Year 13 | drives) from 35 of 50?', 0.7, 0.001, '35/50.'),
      num('lq-mcp-3', S9, 3, 'P(D | +) with P(D) = 0.01, P(+|D) = 0.95, P(+|D′) = 0.05 (3 d.p.)?', 0.161, 0.002, '0.0095/0.059.'),
      mcq('lq-mcp-4', S9, 2, 'A and B are independent if…', ['P(A | B) = P(A)', 'P(A | B) = P(B)', 'P(A ∩ B) = 0', 'P(A ∪ B) = 1'], 'Knowing B does not change A.'),
      num('lq-mcp-5', S9, 3, 'P(A) = 0.3, P(B | A) = 0.6, P(B | A′) = 0.2. Find P(A | B).', 0.5625, 0.001, '0.18/0.32.')
    ]
  }
]
