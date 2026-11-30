import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { axes, col, line, path, plot, svg, text } from './svg'

// Hypothesis testing (Edexcel 9MA0 Statistics 5.1–5.3): binomial, correlation and normal mean tests, at full depth.
// Every probability computed exactly in Python (binomial sums, erf for the normal).

const T = 'maths-stats-7'

const comb = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r }
const pmf = (n: number, pr: number, k: number) => comb(n, k) * pr ** k * (1 - pr) ** (n - k)

// B(20, 0.3) with the upper 5% critical region X ≥ 10 shaded.
const bx = (k: number) => 60 + 22 * k, by = (v: number) => 200 - 800 * v
const binomBars = svg(560, 250, [
  axes(50, 200, 490, 185, 'x', 'P(X = x)'),
  ...Array.from({ length: 21 }, (_, k) => {
    const v = pmf(20, 0.3, k), inCR = k >= 10
    return `<rect x="${bx(k) - 8}" y="${by(v)}" width="16" height="${200 - by(v)}" fill="${inCR ? col.rose : col.blue}" fill-opacity="${inCR ? 0.75 : 0.45}"/>` + (k % 2 === 0 ? text(bx(k), 216, String(k), { size: 10 }) : '')
  }),
  line(bx(9.5), 30, bx(9.5), 205, { color: col.gold, dash: '5 4' }),
  text(bx(9.5) + 8, 40, 'critical value 10', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(bx(14), 120, 'critical region X ≥ 10', { size: 11, weight: 700, color: col.rose }),
  text(bx(14), 138, 'P(X ≥ 10) = 0.0480 ≤ 0.05', { size: 10.5, color: col.rose }),
  text(bx(14), 156, '(P(X ≥ 9) = 0.1133 is too big)', { size: 10.5, opacity: 0.8 }),
  text(bx(4.5), 30, 'X ~ B(20, 0.3) if H₀ is true', { size: 11, weight: 700 })
].join(''))

// Standard normal with the upper 5% tail and z = 2.00 marked.
const nx = (z: number) => 280 + 70 * z, ny = (v: number) => 200 - 420 * v
const phi = (z: number) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI)
const normalTail = svg(560, 240, [
  (() => { let d = `M${nx(1.645)} 200`; for (let i = 0; i <= 40; i++) { const z = 1.645 + (3.6 - 1.645) * i / 40; d += ` L${nx(z).toFixed(1)} ${ny(phi(z)).toFixed(1)}` } return path(d + ` L${nx(3.6)} 200 Z`, { fill: col.rose, opacity: 0.4, color: 'none' }) })(),
  line(20, 200, 540, 200, { opacity: 0.6 }),
  plot(nx(-3.6), 200, 70 * 7.2, 420, phi, -3.6, 3.6, 0, 1, { color: col.blue }),
  line(nx(1.645), 200, nx(1.645), ny(phi(1.645)) - 30, { color: col.gold, dash: '4 3' }), text(nx(1.645), ny(phi(1.645)) - 36, 'z = 1.6449', { size: 11, weight: 700, color: col.gold }),
  line(nx(2), 200, nx(2), 60, { color: col.purple, width: 2 }), text(nx(2) + 6, 56, 'test statistic z = 2.00', { size: 11, anchor: 'start', weight: 700, color: col.purple }),
  text(nx(2.5), 190, '5%', { size: 11, weight: 700, color: col.rose }),
  text(nx(0), 216, '0', { size: 10.5 }), text(nx(-2), 216, '−2', { size: 10.5 }), text(nx(2), 216, '2', { size: 10.5 }),
  text(nx(-1.9), 70, 'Z ~ N(0, 1) if H₀ is true', { size: 11, weight: 700 }),
  text(nx(-1.9), 88, 'z = 2.00 lies in the critical region:', { size: 10.5 }),
  text(nx(-1.9), 104, 'reject H₀', { size: 10.5, weight: 700, color: col.rose })
].join(''))

export const mathsHypY2Lessons: Lesson[] = [
  {
    id: 'l-mrev-hyp', topicId: T, subject: 'maths', title: 'Hypothesis testing: every test, exam standard', minutes: 150, mode: 'revise',
    intro: 'Everything Edexcel can ask about hypothesis testing, one skill at a time: the language (hypotheses, significance level, critical region, p-value), binomial tests using probabilities, critical regions and actual significance levels, two-tailed tests, testing for correlation with the PMCC, and testing a normal mean. Each skill explains what the test is really asking, then builds to full exam questions with conclusions in context.',
    blocks: [
      spec(
        'Understand and apply the language of statistical hypothesis testing: null hypothesis, alternative hypothesis, significance level, test statistic, 1-tail test, 2-tail test, critical value, critical region, acceptance region, p-value (Statistics 5.1)',
        'Conduct a statistical hypothesis test for the proportion in the binomial distribution and interpret the results in context (Statistics 5.2)',
        'Understand that a sample is being used to make an inference about the population, and appreciate that the significance level is the probability of incorrectly rejecting the null hypothesis (Statistics 5.2)',
        'Conduct a statistical hypothesis test for the mean of a normal distribution with known, given or assumed variance and interpret the results in context (Statistics 5.3)',
        'Use a statistical hypothesis test for correlation: the product moment correlation coefficient, H₀: ρ = 0 (Statistics 5.3)'
      ),
      keyterms([
        ['Null hypothesis H₀', 'The claim assumed true unless there is evidence against it. Always "parameter = value", e.g. p = 0.3.'],
        ['Alternative hypothesis H₁', 'What you suspect instead: p > 0.3, p < 0.3 (one-tailed) or p ≠ 0.3 (two-tailed).'],
        ['Test statistic', 'The value calculated from the sample, e.g. the number of successes X.'],
        ['Significance level α', 'How unlikely a result must be (assuming H₀) before you reject H₀, e.g. 5%. It is the probability of wrongly rejecting a true H₀.'],
        ['p-value', 'The probability, assuming H₀, of a result at least as extreme as the one observed.'],
        ['Critical region', 'The set of test statistic values that would lead you to reject H₀.'],
        ['Critical value', 'The first value inside the critical region.'],
        ['Actual significance level', 'The true probability of landing in the critical region if H₀ is true. For discrete tests it is usually below α.']
      ]),
      prior(
        ['X ~ B(10, 0.5). Find P(X = 8).', '45/1024 ≈ 0.0439'],
        ['Write P(X ≥ 8) in terms of P(X ≤ …).', '1 − P(X ≤ 7)'],
        ['If X ~ N(30, 9), what is the distribution of the mean of a random sample of 25?', 'X̄ ~ N(30, 9/25), standard deviation 0.6'],
        ['What does a PMCC of r = −0.9 tell you?', 'Strong negative linear correlation'],
        ['State the conditions for a binomial model.', 'Fixed number of trials, two outcomes, constant probability, independent trials']
      ),

      h('Skill 1: the logic and language of a hypothesis test'),
      p('A hypothesis test is an argument by contradiction with probability. You **assume** the claim H₀ is true, then ask: how likely is a result as extreme as the one I actually got? If it is very unlikely (less than the significance level), that is evidence against H₀, so you reject it. If it is not unlikely, you have no evidence against H₀, so you do not reject it.'),
      table(['Step', 'What to write'], [
        ['1. Define the parameter', '"Let p be the probability that a seed germinates."'],
        ['2. Hypotheses', 'H₀: p = 0.3, H₁: p > 0.3 (in terms of the parameter, never X or a sample value)'],
        ['3. Model under H₀', 'X ~ B(20, 0.3), where X is the number of seeds that germinate'],
        ['4. Probability or critical region', 'P(X ≥ observed) and compare with α, or find the critical region'],
        ['5. Decision', '"Reject H₀" or "Do not reject H₀" (never "accept H₀")'],
        ['6. Conclusion in context', '"There is sufficient evidence at the 5% level that the germination rate has increased."']
      ]),
      watch('Two marks are commonly lost: hypotheses written in terms of X instead of p, and a conclusion with no context. Always finish with a sentence about the real situation, using non-assertive language ("there is evidence that…", not "this proves…").'),
      p('**One-tailed or two-tailed?** Read the question for a direction. "Increased", "more than", "biased towards heads" give H₁: p > …; "decreased", "less effective" give H₁: p < …; "changed", "different", "biased" (no direction) give H₁: p ≠ … (two-tailed).'),
      notation('Why "do not reject" and not "accept"? Not finding evidence against a claim does not prove it. A small sample might just be too small to detect a real change.'),

      h('Skill 2: binomial tests with a probability (p-value)'),
      p('Find the probability of the observed value **or anything more extreme in the direction of H₁**. For H₁: p > p₀ that is P(X ≥ x); for H₁: p < p₀ it is P(X ≤ x). Use the cumulative function on your calculator, remembering P(X ≥ x) = 1 − P(X ≤ x − 1).'),
      ex('Example 2.1: upper tail', 'A coin is thought to be biased towards heads. It is tossed 20 times and lands heads 15 times. Test at the 5% level.',
        ['p = P(heads). H₀: p = 0.5, H₁: p > 0.5', 'Under H₀, X ~ B(20, 0.5)', 'P(X ≥ 15) = 1 − P(X ≤ 14) = 0.0207', '0.0207 < 0.05, so reject H₀', 'There is sufficient evidence at the 5% level that the coin is biased towards heads.'],
        'Reject H₀: evidence of bias towards heads'),
      ex('Example 2.2: lower tail', 'A drug is claimed to cure 70% of patients. A doctor suspects it is less effective. Of 20 patients treated, 10 are cured. Test at the 5% level.',
        ['p = P(cured). H₀: p = 0.7, H₁: p < 0.7', 'Under H₀, X ~ B(20, 0.7)', 'P(X ≤ 10) = 0.0480', '0.0480 < 0.05: reject H₀', 'There is evidence at the 5% level that the drug cures fewer than 70% of patients.'],
        'Reject H₀'),
      mistake('Using P(X = 15) instead of P(X ≥ 15). The test asks about results at least as extreme as the one seen, so you need the whole tail.'),
      tryIt(mcq('lmh-1', T, 2, 'X ~ B(10, 0.5) under H₀ and H₁: p > 0.5. You observe X = 8; P(X ≥ 8) = 0.0547. At 5%, you should…', ['not reject H₀', 'reject H₀', 'accept H₁', 'change to a two-tailed test'], '0.0547 > 0.05, so insufficient evidence.')),
      tryIt(mcq('lc-mh-1', T, 1, 'Which is a correct H₁ for a test that a coin is biased towards heads?', ['p > 0.5', 'p = 0.5', 'p ≠ 0.5', 'x > 0.5'], 'One-tailed, in terms of the parameter p.')),

      h('Skill 3: critical regions and the actual significance level'),
      p('Instead of testing one result, you can find in advance every result that would lead to rejecting H₀. For an upper-tail test at α = 5%, find the smallest c with P(X ≥ c) ≤ 0.05. Because the binomial is discrete, you usually cannot hit exactly 5%, so you also state the **actual significance level**: the probability of landing in the critical region when H₀ is true.'),
      diagram(binomBars, 'B(20, 0.3). The red bars (10 and above) together have probability 0.0480, the largest tail not exceeding 5%. Including 9 would push it to 0.113.'),
      ex('Example 3.1: upper tail', 'X ~ B(20, 0.3). Find the critical region for a test of H₀: p = 0.3 against H₁: p > 0.3 at the 5% level, and the actual significance level.',
        ['Try values: P(X ≥ 9) = 1 − P(X ≤ 8) = 0.1133 (> 0.05)', 'P(X ≥ 10) = 1 − P(X ≤ 9) = 0.0480 (≤ 0.05)', 'So the critical region is X ≥ 10, critical value 10', 'Actual significance level = P(X ≥ 10) = 0.0480 = 4.80%'],
        'X ≥ 10; 4.80%'),
      ex('Example 3.2: lower tail', 'X ~ B(30, 0.4). Find the critical region for H₁: p < 0.4 at the 5% level.',
        ['P(X ≤ 7) = 0.0435 (≤ 0.05), P(X ≤ 8) = 0.0940 (> 0.05)', 'Critical region X ≤ 7; actual significance level 4.35%'],
        'X ≤ 7; 4.35%'),
      tip('Show the two probabilities either side of the boundary (one just under α, the next just over). This is what earns the method mark, and it proves you have found the edge of the region.'),
      problem('The actual significance level is the probability of rejecting H₀ when it is actually true. So it measures how often the test "cries wolf". Edexcel asks for it as "the probability of incorrectly rejecting H₀".'),
      exercise('Exercise A · Skills 1 to 3', [
        q('Write suitable hypotheses: (a) a company claims 15% of its bulbs fail early, and a customer thinks the rate is higher; (b) a die is suspected of being biased (no direction).', ['(a) H₀: p = 0.15, H₁: p > 0.15', '(b) H₀: p = 1/6, H₁: p ≠ 1/6 (p = P(a given score), e.g. a six)']),
        q('X ~ B(15, 0.2) under H₀. Test H₀: p = 0.2 against H₁: p > 0.2 at 5% when x = 6.', 'P(X ≥ 6) = 0.0611 > 0.05: do not reject H₀; insufficient evidence that p > 0.2'),
        q('In a test of H₀: p = 0.6 against H₁: p < 0.6 with 25 trials, 10 successes occur. Test at the 5% level.', 'P(X ≤ 10) = 0.0344 < 0.05: reject H₀'),
        q('Find the critical region and the actual significance level for H₀: p = 0.3, H₁: p < 0.3, n = 50, at 5%.', ['X ≤ 9 (P(X ≤ 9) = 0.0402, P(X ≤ 10) = 0.0789)', 'actual 4.02%'], undefined, 'P'),
        q('A die is rolled 12 times and gives 5 sixes. Test at the 5% level whether it is biased towards six.', 'H₁: p > 1/6; P(X ≥ 5) = 0.0364 < 0.05: reject H₀, evidence of bias towards six', undefined, 'P'),
        q('Explain why the actual significance level of a binomial test is usually less than the stated significance level.', 'X is discrete, so the tail probabilities jump in steps; the largest tail not exceeding α is usually strictly below α', undefined, 'E')
      ]),

      h('Skill 4: two-tailed tests'),
      p('When H₁ is p ≠ p₀, a result that is extreme in **either** direction counts as evidence. So split the significance level equally: for a 10% two-tailed test, put 5% in each tail. Find a lower critical region and an upper one.'),
      ex('Example 4.1', 'X ~ B(20, 0.25). Find the critical region for a two-tailed test of H₀: p = 0.25 at the 10% level, and the actual significance level.',
        ['5% in each tail.', 'Lower: P(X ≤ 1) = 0.0243 ≤ 0.05; P(X ≤ 2) = 0.0913 > 0.05. So X ≤ 1', 'Upper: P(X ≥ 9) = 0.0409 ≤ 0.05; P(X ≥ 8) = 0.1018 > 0.05. So X ≥ 9', 'Actual significance level = 0.0243 + 0.0409 = 0.0652 = 6.52%'],
        'X ≤ 1 or X ≥ 9; 6.52%'),
      ex('Example 4.2: testing one value two-tailed', 'A spinner should land on red with probability 0.25. It is spun 20 times and lands on red 9 times. Test at the 10% level whether the probability has changed.',
        ['H₀: p = 0.25, H₁: p ≠ 0.25; X ~ B(20, 0.25)', '9 is above the expected 5, so look at the upper tail: P(X ≥ 9) = 0.0409', 'Compare with half the significance level: 0.0409 < 0.05', 'Reject H₀: there is evidence at the 10% level that the probability of red has changed.'],
        'Reject H₀'),
      watch('In a two-tailed test, compare the one-tail probability with α/2, not α. Which tail? Compare the observed value with the expected value np under H₀.'),
      exercise('Exercise B · Two-tailed tests', [
        q('X ~ B(40, 0.1). Find the critical region for a two-tailed test at the 5% level and its actual significance level.', ['X = 0 (P = 0.0148) or X ≥ 9 (P = 0.0155)', 'actual 3.03%']),
        q('A coin is tossed 10 times and gives 9 heads. Test at the 5% level whether it is biased.', 'Two-tailed: P(X ≥ 9) = 0.0107 < 0.025, reject H₀: evidence it is biased'),
        q('For H₀: p = 0.25 with n = 20, a two-tailed test at 10% gives 8 successes. Explain why H₀ is not rejected, though 8 is well above the expected 5.', 'P(X ≥ 8) = 0.1018 > 0.05: not unusual enough; 8 is outside the critical region X ≥ 9', undefined, 'P')
      ]),

      h('Skill 5: testing for correlation (PMCC)'),
      p('The PMCC r measures linear correlation in a **sample**. The population correlation coefficient is ρ (rho). To test whether there is correlation in the population, the null hypothesis is always ρ = 0 (no correlation), and you compare r with a **critical value** from the table, which depends on the sample size n and the significance level.'),
      table(['Claim', 'Hypotheses', 'Reject H₀ if'], [
        ['Positive correlation', 'H₀: ρ = 0, H₁: ρ > 0', 'r > critical value'],
        ['Negative correlation', 'H₀: ρ = 0, H₁: ρ < 0', 'r < −(critical value)'],
        ['Some correlation', 'H₀: ρ = 0, H₁: ρ ≠ 0', '|r| > critical value at α/2 in the table']
      ]),
      table(['n', '5% one-tail (or 10% two-tail)', '2.5% one-tail (or 5% two-tail)'], [['10', '0.5494', '0.6319'], ['12', '0.4973', '0.5760'], ['15', '0.4409', '0.5140'], ['20', '0.3783', '0.4438']]),
      ex('Example 5.1', 'For 12 students, the PMCC between hours revised and test score is 0.65. Test at the 5% level whether there is positive correlation.',
        ['H₀: ρ = 0, H₁: ρ > 0', 'Critical value (n = 12, 5% one-tail) = 0.4973', '0.65 > 0.4973: reject H₀', 'There is evidence at the 5% level of positive correlation between hours revised and test score.'],
        'Reject H₀'),
      ex('Example 5.2: two-tailed', 'For 15 days, the PMCC between rainfall and ice-cream sales is −0.47. Test at the 5% level whether there is any correlation.',
        ['H₀: ρ = 0, H₁: ρ ≠ 0', 'Two-tailed 5%: use the 2.5% column, n = 15: 0.5140', '|−0.47| = 0.47 < 0.5140: do not reject H₀', 'Insufficient evidence at the 5% level of correlation between rainfall and sales.'],
        'Do not reject H₀'),
      tryIt(mcq('lmh-2', T, 2, 'n = 10, r = 0.62. The 5% one-tailed critical value is 0.5494. Conclusion for H₁: ρ > 0?', ['Reject H₀: evidence of positive correlation', 'Do not reject H₀', 'Reject H₁', 'Cannot tell without the p-value'], '0.62 > 0.5494.')),
      mistake('Correlation does not mean causation. A significant test shows the variables are linearly associated, not that one causes the other. Do not write "revision causes higher scores".'),

      h('Skill 6: testing the mean of a normal distribution'),
      p('If X ~ N(μ, σ²) with σ known, the mean of a random sample of size n has distribution **X̄ ~ N(μ, σ²/n)**: the same centre, but less spread (σ/√n), because averaging cancels out some of the variation. Under H₀: μ = μ₀, standardise the observed sample mean:'),
      f('z = (x̄ − μ₀) / (σ/√n)', 'Test statistic'),
      p('Compare z with the critical value from the normal table (1.6449 for 5% one-tailed, 1.96 for 5% two-tailed, 2.3263 for 1% one-tailed), or find the p-value P(X̄ ≥ x̄) directly on your calculator.'),
      diagram(normalTail, 'Under H₀ the standardised mean follows N(0, 1). The upper 5% tail beyond 1.6449 is the critical region; z = 2.00 falls inside it.'),
      ex('Example 6.1', 'A quantity X is distributed N(μ, 9). A random sample of 25 observations has mean 31.2. Test at the 5% level whether the mean is greater than 30, and find the critical region for x̄.',
        ['H₀: μ = 30, H₁: μ > 30. Under H₀, X̄ ~ N(30, 9/25), so σ/√n = 0.6', 'z = (31.2 − 30)/0.6 = 2.00', 'Critical value 1.6449; 2.00 > 1.6449, so reject H₀ (or p-value P(Z ≥ 2) = 0.0228 < 0.05)', 'Critical region for x̄: x̄ > 30 + 1.6449 × 0.6 = 30.99', 'There is evidence at the 5% level that the mean mass is greater than 30.'],
        'Reject H₀; critical region x̄ > 30.99'),
      tryIt(num('lmh-3', T, 3, 'X ~ N(μ, 9). A sample of 25 has mean 31.2. For H₀: μ = 30, find the test statistic z (2 d.p.).', 2.0, 0.005, 'σ/√n = 3/5 = 0.6; z = 1.2/0.6 = 2.00.')),
      ex('Example 6.2: two-tailed', 'A machine fills bottles with volume N(500, 4²) ml. After a service, a sample of 16 bottles has mean 497.8 ml. Test at the 5% level whether the mean has changed, assuming σ is unchanged.',
        ['H₀: μ = 500, H₁: μ ≠ 500. X̄ ~ N(500, 1)', 'z = (497.8 − 500)/1 = −2.2', 'Two-tailed 5%: critical values ±1.96. −2.2 < −1.96: reject H₀', 'There is evidence at the 5% level that the mean volume has changed.'],
        'Reject H₀'),
      watch('State the assumption: the standard deviation is unchanged (σ known), and the sample is random. If σ is given "from previous records", say you are assuming it still applies.'),
      exercise('Exercise C · Correlation and normal mean tests', [
        q('For 20 cars, the PMCC between age and value is −0.41. Test at the 5% level for negative correlation.', '−0.41 < −0.3783: reject H₀, evidence of negative correlation'),
        q('For 10 pairs, r = 0.6. Test at the 5% level whether there is any correlation (two-tailed).', '0.6 < 0.6319: do not reject H₀'),
        q('X ~ N(μ, 16). A sample of 64 has mean 51.1. Test H₀: μ = 50 against H₁: μ > 50 at 1%.', 'z = 1.1/0.5 = 2.2 < 2.3263: do not reject H₀'),
        q('X ~ N(μ, 2.5²). Find the critical region for x̄ for a test of H₀: μ = 20 against H₁: μ < 20 at 5%, using a sample of 30.', 'x̄ < 20 − 1.6449 × 2.5/√30 = 19.25', undefined, 'P'),
        q('A sample of 36 has mean 102.5 from N(μ, 8²). Find the p-value for H₁: μ ≠ 100 and state the conclusion at 5%.', 'z = 2.5/(8/6) = 1.875; p = 2 × 0.0304 = 0.0608 > 0.05: do not reject H₀', undefined, 'P'),
        q('Explain why larger samples make it easier to detect a small change in the mean.', 'σ/√n gets smaller as n grows, so the same difference x̄ − μ₀ gives a larger z', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('A manufacturer claims that 20% of its seeds fail to germinate. A gardener believes the true proportion is lower. She plants 40 seeds and records the number X that fail to germinate.\n(a) Write down suitable hypotheses. [1]\n(b) Find the critical region for a test at the 5% level. [3]\n(c) State the actual significance level. [1]\n(d) 3 seeds fail to germinate. Comment on the manufacturer\'s claim. [2]', 7,
        ['(a) H₀: p = 0.2, H₁: p < 0.2 (B1)', '(b) X ~ B(40, 0.2) (M1)', '(b) P(X ≤ 3) = 0.0285, P(X ≤ 4) = 0.0759 (A1)', '(b) Critical region X ≤ 3 (A1)', '(c) 0.0285 (B1)', '(d) 3 is in the critical region, so reject H₀ (M1)', '(d) Evidence that fewer than 20% of seeds fail to germinate (A1)'],
        'Write both boundary probabilities in (b). In (d), give the conclusion in context.'),
      exam('A scientist records the temperature and the number of insects caught on 12 evenings. The product moment correlation coefficient is r = −0.53.\n(a) Test, at the 5% level, whether there is evidence of negative correlation. State your hypotheses clearly. [3]\n(b) The scientist says "a higher temperature causes fewer insects to be caught". Comment. [1]', 4,
        ['(a) H₀: ρ = 0, H₁: ρ < 0 (B1)', '(a) Critical value −0.4973 (M1)', '(a) −0.53 < −0.4973: reject H₀; evidence of negative correlation between temperature and insects caught (A1)', '(b) Correlation does not imply causation (B1)'],
        'Hypotheses must use ρ, not r.'),
      exam('The time taken to complete a puzzle is normally distributed with mean 18 minutes and standard deviation 4 minutes. After practice, a random sample of 20 people has mean time 16.4 minutes.\n(a) Test, at the 5% level, whether practice reduces the mean time. [5]\n(b) Find the largest sample mean that would lead to rejecting H₀. [2]', 7,
        ['(a) H₀: μ = 18, H₁: μ < 18 (B1)', '(a) X̄ ~ N(18, 16/20) (M1)', '(a) z = (16.4 − 18)/(4/√20) = −1.79 (A1)', '(a) −1.79 < −1.6449, or P(X̄ ≤ 16.4) = 0.0368 < 0.05: reject H₀ (M1)', '(a) Evidence that practice reduces the mean time (A1)', '(b) 18 − 1.6449 × 4/√20 (M1)', '(b) 16.53 minutes (A1)'],
        'Use σ/√n, not σ, in the standardisation.'),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('In a binomial test the critical region is X ≥ 10 with actual significance level 4.80%. What is the probability of incorrectly rejecting H₀?', '0.0480'),
        q('Explain the difference between the significance level and the p-value.', 'α is fixed before the test (the threshold); the p-value is calculated from the data (how extreme the result is under H₀)'),
        q('A sample gives a p-value of 0.031. State the conclusion at 5% and at 1%.', ['Reject H₀ at 5%', 'Do not reject at 1%']),
        q('Before a test, explain why the hypotheses must be set before the data are collected.', 'Otherwise the choice of tail or claim could be biased by the result seen', undefined, 'P'),
        q('X ~ B(25, p). For H₀: p = 0.6, H₁: p < 0.6 at 5%, find the critical region, and the probability that a test with true p = 0.6 gives a result in it.', ['X ≤ 10', '0.0344'], undefined, 'E')
      ]),
      stretch('Power: what if H₀ is false?', [
        p('The actual significance level is P(reject H₀ | H₀ true). The flip side is the **power**: P(reject H₀ | H₀ false). For the critical region X ≥ 10 with n = 20, if the true p is 0.5, the power is P(X ≥ 10) under B(20, 0.5) = 0.588. A test with low power often fails to spot a real change.'),
        link('Power and Type I/II errors are Further Maths Statistics topics, but they explain why bigger samples make better tests.')
      ])
    ],
    summary: [
      'Define the parameter; hypotheses in terms of p, ρ or μ; H₀ always "= value"',
      'Direction words decide one- or two-tailed; two-tailed splits α between the tails',
      'p-value: P(observed or more extreme | H₀); reject if ≤ α (or α/2 for two-tailed)',
      'Critical region: show the boundary probabilities either side; state the actual significance level',
      'PMCC test: H₀: ρ = 0; compare r with the table value for n and α',
      'Normal mean: X̄ ~ N(μ, σ²/n); z = (x̄ − μ₀)/(σ/√n)',
      'Conclude in context, non-assertively: "there is evidence that…"'
    ],
    checks: [
      mcq('lc-mh-2', T, 2, 'For a binomial test with H₁: p > 0.3 and observed x = 9, which probability do you compare with α?', ['P(X ≥ 9)', 'P(X = 9)', 'P(X ≤ 9)', 'P(X > 9)'], 'The observed value or anything more extreme in the direction of H₁.')
    ],
    quiz: [
      mcq('lq-mh-1', T, 1, 'A test of whether a die is biased (no direction) needs…', ['a two-tailed test', 'a one-tailed test, upper', 'a one-tailed test, lower', 'no test'], '"Biased" with no direction means p ≠ 1/6.'),
      num('lq-mh-2', T, 2, 'X ~ B(20, 0.5). Find P(X ≥ 15) to 4 d.p.', 0.0207, 0.00005, '1 − P(X ≤ 14).'),
      num('lq-mh-3', T, 2, 'Critical value for H₁: p > 0.3 with X ~ B(20, 0.3) at 5%?', 10, 0.001, 'P(X ≥ 10) = 0.0480 ≤ 0.05; P(X ≥ 9) = 0.1133.'),
      num('lq-mh-4', T, 3, 'Actual significance level of the two-tailed 10% test for B(20, 0.25) (4 d.p.)?', 0.0652, 0.00005, '0.0243 + 0.0409.'),
      mcq('lq-mh-5', T, 2, 'n = 15, r = −0.47, two-tailed 5% critical value 0.5140. Conclusion?', ['Do not reject H₀', 'Reject H₀: negative correlation', 'Reject H₀: positive correlation', 'Accept H₁'], '|r| < 0.5140.'),
      num('lq-mh-6', T, 2, 'X ~ N(μ, 16), n = 64, x̄ = 51.1, H₀: μ = 50. Test statistic z?', 2.2, 0.005, 'σ/√n = 0.5; z = 1.1/0.5.'),
      mcq('lq-mh-7', T, 1, 'Which conclusion is correctly worded?', ['There is evidence that the mean has increased', 'This proves the mean has increased', 'H₀ is true', 'We accept H₀ so nothing changed'], 'Non-assertive, in context.'),
      short('lq-mh-8', T, 2, 'Explain why the sample mean has a smaller standard deviation than a single observation.', ['Averaging cancels out some of the random variation', 'Its standard deviation is σ/√n, which decreases as n increases'], 'X̄ ~ N(μ, σ²/n).', 2)
    ]
  }
]
