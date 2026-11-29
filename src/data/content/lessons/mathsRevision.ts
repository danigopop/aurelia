import type { Lesson } from '../types'
import { ex, exam, f, h, mcq, mistake, num, p, recap, short, stretch, table, tip, tryIt } from './helpers'

// Edexcel 9MA0 exam-revision lessons. Danielle has been taught the whole spec, so these go method-first and exam-style:
// a fast recap, then graded exam questions with full working, then mark-scheme practice.

export const mathsRevisionLessons: Lesson[] = [
  {
    id: 'l-mrev-integration', topicId: 'maths-pure2-11', subject: 'maths', title: 'Integration: choosing the right method', minutes: 45, mode: 'revise',
    intro: 'Most marks lost on integration come from picking the wrong method, not from doing it badly. This lesson trains the choice, then works through the five question types that keep appearing on Papers 1 and 2.',
    blocks: [
      h('The toolkit in one table'),
      table(['Integrand', 'Result'], [
        ['xⁿ (n ≠ −1)', 'xⁿ⁺¹/(n + 1)'],
        ['1/x', 'ln|x|'],
        ['e^(kx)', '(1/k)e^(kx)'],
        ['sin kx', '−(1/k) cos kx'],
        ['cos kx', '(1/k) sin kx'],
        ['sec² kx', '(1/k) tan kx'],
        ["f'(x)/f(x)", 'ln|f(x)|'],
        ["f'(x)[f(x)]ⁿ", '[f(x)]ⁿ⁺¹/(n + 1)']
      ]),
      tip('The formula booklet gives more (sec x tan x, cosec² x, and so on). Know where they are, but recognising the reverse-chain patterns in the last two rows is what saves time.'),
      h('How to choose'),
      table(['If you see…', 'Try…'], [
        ['the derivative of the bottom on top (or a multiple of it)', "ln|f(x)| (reverse chain)"],
        ['a function and its derivative multiplied', 'reverse chain, or substitution'],
        ['a product of unrelated types (x eˣ, x sin x, ln x)', 'integration by parts (u = the one that simplifies when differentiated; ln x is always u)'],
        ['a rational function with a factorisable denominator', 'partial fractions, then ln'],
        ['sin² x, cos² x, sin x cos x', 'double angle identities first'],
        ['a substitution given in the question', 'use it, including changing the limits']
      ]),
      h('Type 1: reverse chain'),
      ex('Exam question', 'Find ∫ 6x/(x² + 1) dx.', ['The derivative of x² + 1 is 2x, and 6x = 3 × 2x.', 'So the integrand is 3 × f\'(x)/f(x).', '∫ = 3 ln(x² + 1) + c (no modulus needed, as x² + 1 > 0)'], '3 ln(x² + 1) + c'),
      h('Type 2: substitution with limits'),
      ex('Exam question', 'Use the substitution u = 2x + 1 to find the exact value of ∫₀⁴ x√(2x + 1) dx.',
        ['x = (u − 1)/2 and du/dx = 2, so dx = du/2.', 'Limits: x = 0 → u = 1; x = 4 → u = 9.', 'Integral = ∫₁⁹ ((u − 1)/2) u^½ (1/2) du = ¼ ∫₁⁹ (u^(3/2) − u^(1/2)) du',
          '= ¼ [ (2/5)u^(5/2) − (2/3)u^(3/2) ]₁⁹', 'At 9: (2/5)(243) − (2/3)(27) = 97.2 − 18 = 79.2. At 1: 0.4 − 0.667 = −0.267.', '¼ (79.2 + 0.267) = 298/15'], '298/15'),
      tip('Change the limits as soon as you substitute, and you never need to go back to x. Examiners award a mark specifically for the new limits.'),
      tryIt(num('lmi-1', 'maths-pure2-11', 2, 'Evaluate ∫₁ᵉ ln x dx.', 1, 0.001, 'Parts with u = ln x, dv/dx = 1: [x ln x − x]₁ᵉ = (e − e) − (0 − 1) = 1.')),
      h('Type 3: by parts (sometimes twice)'),
      ex('Exam question', 'Find ∫ x² eˣ dx.',
        ['u = x², dv/dx = eˣ → du/dx = 2x, v = eˣ', '= x²eˣ − ∫ 2x eˣ dx', 'Parts again on ∫ 2x eˣ dx: u = 2x, v = eˣ → 2x eˣ − ∫ 2eˣ dx = 2x eˣ − 2eˣ', 'Total: x²eˣ − 2x eˣ + 2eˣ + c'], 'eˣ(x² − 2x + 2) + c'),
      tryIt(num('lmi-2', 'maths-pure2-11', 2, 'Evaluate ∫₀^(π/2) x cos x dx to 4 decimal places.', 0.5708, 0.0005, '[x sin x + cos x]₀^(π/2) = (π/2 + 0) − (0 + 1) = π/2 − 1 ≈ 0.5708.')),
      h('Type 4: partial fractions'),
      ex('Exam question', 'Find ∫ (5x + 1)/((x − 1)(x + 2)) dx.',
        ['5x + 1 = A(x + 2) + B(x − 1)', 'x = 1: 6 = 3A, A = 2. x = −2: −9 = −3B, B = 3.', '∫ 2/(x − 1) + 3/(x + 2) dx'], '2 ln|x − 1| + 3 ln|x + 2| + c'),
      mistake('∫ 1/(2x − 1) dx is **½** ln|2x − 1|, not ln|2x − 1|. Divide by the coefficient of x.'),
      h('Type 5: trig identities first'),
      ex('Exam question', 'Find ∫ sin² x dx.', ['cos 2x = 1 − 2 sin² x, so sin² x = ½(1 − cos 2x)', '∫ ½ − ½ cos 2x dx = x/2 − ¼ sin 2x + c'], 'x/2 − (sin 2x)/4 + c'),
      tryIt(mcq('lmi-3', 'maths-pure2-11', 2, 'Which method is best for ∫ x sin 3x dx?', ['Integration by parts with u = x', 'Partial fractions', 'Reverse chain rule', 'Parts with u = sin 3x'], 'A product of a polynomial and a trig function: parts, with u = x because it differentiates to a constant.')),
      stretch('Differential equations by separating variables', [
        p('Paper 2 often finishes with a modelling question that needs separation: get all y on one side with dy, all x on the other with dx, integrate both, then use the initial condition.'),
        ex('Exam question', 'Solve dy/dx = xy given y = 2 when x = 0.', ['∫ (1/y) dy = ∫ x dx', 'ln y = x²/2 + c', 'x = 0, y = 2: c = ln 2', 'y = e^(x²/2 + ln 2) = 2e^(x²/2)'], 'y = 2e^(x²/2)')
      ]),
      exam('(a) Express 3/((2x − 1)(x + 1)) in partial fractions. [3]\n(b) Hence show that ∫₁² 3/((2x − 1)(x + 1)) dx = ln k, stating the value of k. [4]', 7, [
        '(a) 3 ≡ A(x + 1) + B(2x − 1)',
        '(a) A = 2',
        '(a) B = −1',
        '(b) ∫ 2/(2x − 1) − 1/(x + 1) dx = ln|2x − 1| − ln|x + 1|',
        '(b) Correct substitution of limits: (ln 3 − ln 3) − (ln 1 − ln 2)',
        '(b) Uses log laws correctly',
        '(b) k = 2'
      ], 'In "hence" parts you must use part (a). Show the substituted limits in full before simplifying.')
    ],
    summary: ['Match the integrand to a method before you start', 'Reverse chain: f\'/f → ln|f|', 'Parts: u is the one that simplifies; ln x is always u', 'Substitution: change the limits', 'Partial fractions and trig identities turn hard integrals into standard ones'],
    checks: [
      mcq('lc-mi-1', 'maths-pure2-11', 1, '∫ eˣ/(eˣ + 1) dx = ?', ['ln(eˣ + 1) + c', 'eˣ ln(eˣ + 1) + c', '1/(eˣ + 1) + c', 'x + c'], 'Numerator is the derivative of the denominator.'),
      mcq('lc-mi-2', 'maths-pure2-11', 2, '∫ cos² x dx = ?', ['x/2 + (sin 2x)/4 + c', 'x/2 − (sin 2x)/4 + c', '(cos³ x)/3 + c', 'sin² x + c'], 'cos² x = ½(1 + cos 2x).')
    ]
  },

  {
    id: 'l-mrev-differentiation', topicId: 'maths-pure2-9', subject: 'maths', title: 'Differentiation: the Year 2 toolkit, exam style', minutes: 45, mode: 'revise',
    intro: 'Chain, product, quotient, implicit, parametric and connected rates of change. Each gets a fast recap and one exam-standard question with full working.',
    blocks: [
      recap('The rules', [
        f("Chain: dy/dx = dy/du × du/dx\nProduct: d(uv)/dx = u v' + v u'\nQuotient: d(u/v)/dx = (v u' − u v') / v²"),
        table(['f(x)', "f'(x)"], [['e^(kx)', 'k e^(kx)'], ['ln x', '1/x'], ['sin kx', 'k cos kx'], ['cos kx', '−k sin kx'], ['tan kx', 'k sec² kx'], ['aˣ', 'aˣ ln a']])
      ]),
      h('Product rule'),
      ex('Exam question', 'Given y = x³e^(2x), find dy/dx in fully factorised form.', ['u = x³, v = e^(2x); u\' = 3x², v\' = 2e^(2x)', 'dy/dx = 3x²e^(2x) + 2x³e^(2x)'], 'x²e^(2x)(3 + 2x)'),
      h('Quotient rule'),
      ex('Exam question', 'Differentiate y = (2x + 1)/(x² + 3).', ['u = 2x + 1, u\' = 2; v = x² + 3, v\' = 2x', 'dy/dx = [2(x² + 3) − (2x + 1)(2x)] / (x² + 3)²', 'Numerator: 2x² + 6 − 4x² − 2x'], '(6 − 2x − 2x²)/(x² + 3)²'),
      tryIt(num('lmd-1', 'maths-pure2-9', 2, 'Given y = e^(3x) sin x, find dy/dx at x = 0.', 1, 0.001, 'dy/dx = 3e^(3x) sin x + e^(3x) cos x. At x = 0: 0 + 1 = 1.')),
      h('Implicit differentiation'),
      ex('Exam question', 'The curve x² + 3xy + y² = 11 passes through (1, 2). Find the gradient there.',
        ['Differentiate term by term; y-terms get × dy/dx and 3xy needs the product rule.', '2x + 3y + 3x(dy/dx) + 2y(dy/dx) = 0', 'dy/dx = −(2x + 3y)/(3x + 2y)', 'At (1, 2): −(2 + 6)/(3 + 4)'], '−8/7'),
      mistake('Differentiating 3xy as 3 dy/dx or 3y. It is a product: 3y + 3x dy/dx.'),
      h('Parametric differentiation'),
      ex('Exam question', 'A curve has x = t², y = t³ − 3t. (a) Find the stationary points. (b) Find the tangent at t = 2.',
        ['dy/dx = (dy/dt)/(dx/dt) = (3t² − 3)/(2t)', 'Stationary: 3t² − 3 = 0, t = ±1 → (1, −2) and (1, 2)', 't = 2: gradient = 9/4; point (4, 2)', 'y − 2 = (9/4)(x − 4)'], '(1, −2) and (1, 2); tangent 4y = 9x − 28'),
      h('Connected rates of change'),
      ex('Exam question', 'A spherical balloon is inflated at 10 cm³ s⁻¹. Find the rate of increase of its radius when r = 5 cm.',
        ['V = (4/3)πr³, so dV/dr = 4πr² = 100π at r = 5', 'dr/dt = (dV/dt) ÷ (dV/dr) = 10 ÷ 100π'], '1/(10π) ≈ 0.0318 cm s⁻¹'),
      tryIt(mcq('lmd-2', 'maths-pure2-9', 2, 'd/dx [ln(sin x)] = ?', ['cot x', 'tan x', '1/sin x', 'cos x ln x'], 'Chain rule: (1/sin x) × cos x = cot x.')),
      stretch('Concavity and points of inflection', [
        p('A curve is **convex** where f″(x) > 0 and **concave** where f″(x) < 0. A **point of inflection** is where the curve changes concavity: f″(x) = 0 **and** f″ changes sign. f″ = 0 on its own is not enough; check either side.'),
        tryIt(num('lmd-3', 'maths-pure2-9', 3, 'Find the x-coordinate of the point of inflection of y = x³ − 6x² + 4.', 2, 0.001, 'y″ = 6x − 12 = 0 at x = 2, and y″ changes sign there.'))
      ]),
      exam('The curve C has equation y = x² ln x, x > 0.\n(a) Find dy/dx. [2]\n(b) Show that C has a stationary point at x = e^(−½). [2]\n(c) Find the exact y-coordinate of this stationary point. [1]', 5, [
        '(a) Product rule attempted: 2x ln x + x² × (1/x)',
        '(a) dy/dx = 2x ln x + x',
        '(b) Sets x(2 ln x + 1) = 0 and rejects x = 0',
        '(b) ln x = −½ so x = e^(−½)',
        '(c) y = e^(−1) × (−½) = −1/(2e)'
      ], '"Show that" means every step must be visible, including rejecting x = 0.')
    ],
    summary: ['Product: u v\' + v u\'; quotient: (v u\' − u v\')/v²', 'Implicit: y-terms get × dy/dx; xy needs the product rule', 'Parametric: dy/dx = (dy/dt)/(dx/dt)', 'Connected rates: chain the known rates', 'Inflection: f″ = 0 and changes sign'],
    checks: [
      mcq('lc-md2-1', 'maths-pure2-9', 1, 'd/dx (2ˣ) = ?', ['2ˣ ln 2', 'x 2ˣ⁻¹', '2ˣ', '2ˣ/ln 2'], 'd/dx aˣ = aˣ ln a.')
    ]
  },

  {
    id: 'l-mrev-trig', topicId: 'maths-pure2-7', subject: 'maths', title: 'Trigonometry: R-addition, identities and solving', minutes: 40, mode: 'revise',
    intro: 'The harmonic form R cos(θ − α), double angle substitutions and identity proofs appear on almost every Pure paper. This lesson drills the standard structures.',
    blocks: [
      recap('Key identities', [
        f('sin(A ± B) = sin A cos B ± cos A sin B\ncos(A ± B) = cos A cos B ∓ sin A sin B\nsin 2A = 2 sin A cos A\ncos 2A = cos² A − sin² A = 1 − 2 sin² A = 2 cos² A − 1\nsec² θ = 1 + tan² θ;  cosec² θ = 1 + cot² θ')
      ]),
      h('Harmonic form'),
      ex('Exam question', 'Express 3 cos θ + 4 sin θ in the form R cos(θ − α), R > 0, 0 < α < 90°. Hence solve 3 cos θ + 4 sin θ = 2 for 0 ≤ θ < 360°.',
        ['R cos(θ − α) = R cos θ cos α + R sin θ sin α', 'Compare: R cos α = 3, R sin α = 4', 'R = √(9 + 16) = 5; tan α = 4/3, α = 53.13°', '5 cos(θ − 53.13°) = 2 → cos(θ − 53.13°) = 0.4', 'θ − 53.13° = 66.42° or 293.58°', 'θ = 119.55° or 346.71°'], '5 cos(θ − 53.1°); θ = 119.6°, 346.7°'),
      tip('Max of R cos(θ − α) is R (when θ = α); min is −R. Questions like "find the maximum of 1/(10 + 3 cos θ + 4 sin θ)" need the **minimum** of the denominator: 10 − 5.'),
      tryIt(num('lmt-1', 'maths-pure2-7', 2, 'Find the minimum value of 7 + 5 sin θ − 12 cos θ.', -6, 0.001, 'R = √(25 + 144) = 13, so the minimum is 7 − 13 = −6.')),
      h('Solving with double angles'),
      ex('Exam question', 'Solve cos 2x = 3 sin x − 1 for 0 ≤ x < 360°.',
        ['Choose the cos 2x form with only sin: 1 − 2 sin² x', '1 − 2 sin² x = 3 sin x − 1 → 2 sin² x + 3 sin x − 2 = 0', '(2 sin x − 1)(sin x + 2) = 0', 'sin x = −2 has no solutions; sin x = ½'], 'x = 30°, 150°'),
      mistake('Dividing both sides by sin x or cos x to "simplify". You lose the solutions where it equals zero. Factorise instead.'),
      h('Proving identities'),
      ex('Exam question', 'Prove that (1 − cos 2x)/sin 2x ≡ tan x.', ['Start from the more complicated side (LHS).', '1 − cos 2x = 1 − (1 − 2 sin² x) = 2 sin² x', 'sin 2x = 2 sin x cos x', 'LHS = 2 sin² x / (2 sin x cos x) = sin x / cos x = tan x = RHS'], 'Proven'),
      tryIt(mcq('lmt-2', 'maths-pure2-7', 2, 'Which form of cos 2x should you use to solve cos 2x + cos x = 0?', ['2 cos² x − 1', '1 − 2 sin² x', 'cos² x − sin² x', 'None: divide by cos x'], 'Everything in cos x gives a quadratic in cos x.')),
      stretch('Modelling with harmonic form', [
        p('Modelling questions use forms like H = 12 + 5 sin(30t − α)° for tide heights. Read the max (12 + 5) and min (12 − 5) directly, and find the time of the maximum by setting the bracket to 90°. Always comment on a limitation if asked: real tides aren\'t perfectly periodic.')
      ]),
      exam('(a) Express 2 sin θ − 3 cos θ in the form R sin(θ − α), R > 0, 0 < α < π/2. Give α to 3 decimal places. [3]\n(b) Hence find the maximum value of 4/(10 + 2 sin θ − 3 cos θ). [2]', 5, [
        '(a) R cos α = 2 and R sin α = 3',
        '(a) R = √13',
        '(a) α = 0.983',
        '(b) Max when denominator is minimum: 10 − √13',
        '(b) 4/(10 − √13) ≈ 0.626'
      ])
    ],
    summary: ['a cos θ + b sin θ = R cos(θ − α), R = √(a² + b²), tan α = b/a', 'Max R, min −R', 'Pick the cos 2x form that matches the rest of the equation', 'Never divide by a trig function: factorise', 'Prove identities from the more complicated side'],
    checks: [
      mcq('lc-mt-1', 'maths-pure2-7', 1, 'R for 5 sin θ + 12 cos θ is…', ['13', '17', '7', '√17'], '√(25 + 144) = 13.')
    ]
  },

  {
    id: 'l-mrev-hyp', topicId: 'maths-stats-7', subject: 'maths', title: 'Hypothesis testing: binomial, correlation and normal', minutes: 45, mode: 'revise',
    intro: 'All three Edexcel hypothesis tests follow the same five steps. Get the structure right and most of the marks follow. Includes critical regions, actual significance level and the wording examiners want.',
    blocks: [
      h('The five steps (every test)'),
      p('1. **Hypotheses** in terms of the parameter: H₀: p = 0.25, H₁: p > 0.25 (one-tailed) or p ≠ 0.25 (two-tailed).\n2. **Distribution** assuming H₀: X ~ B(n, 0.25).\n3. **Probability** of the observed value or more extreme (p-value), or find the **critical region**.\n4. **Compare** with the significance level (for two-tailed, halve it for each tail).\n5. **Conclude in context**, non-assertively: "There is sufficient evidence to suggest that the new drug is more effective."'),
      h('Binomial: one-tailed test'),
      ex('Exam question', 'An old treatment works for 25% of patients. A new one is tried on 20 patients and works for 9. Test at the 5% level whether the new treatment is more effective.',
        ['H₀: p = 0.25, H₁: p > 0.25', 'X ~ B(20, 0.25)', 'P(X ≥ 9) = 1 − P(X ≤ 8) = 1 − 0.9591 = 0.0409', '0.0409 < 0.05, so reject H₀ (the result is significant)'], 'There is sufficient evidence at the 5% level to suggest the new treatment is more effective.'),
      tryIt(mcq('lmh-1', 'maths-stats-7', 2, 'X ~ B(10, 0.5) under H₀ and H₁: p > 0.5. You observe X = 8; P(X ≥ 8) = 0.0547. At 5%, you should…', ['not reject H₀', 'reject H₀', 'accept H₁', 'change to a two-tailed test'], '0.0547 > 0.05, so insufficient evidence.')),
      h('Binomial: two-tailed critical region'),
      ex('Exam question', 'X ~ B(30, 0.4). Find the critical region for a two-tailed test of H₀: p = 0.4 at the 5% level, and its actual significance level.',
        ['Each tail must have probability ≤ 0.025.', 'Lower: P(X ≤ 6) = 0.0172, P(X ≤ 7) = 0.0435 → lower tail X ≤ 6', 'Upper: P(X ≥ 18) = 0.0212, P(X ≥ 17) = 0.0481 → upper tail X ≥ 18', 'Actual significance level = 0.0172 + 0.0212'], 'X ≤ 6 or X ≥ 18; actual significance level 0.0384 (3.84%)'),
      mistake('Writing "accept H₁" or "this proves". You can only say there is (or is not) sufficient evidence to reject H₀.'),
      h('Correlation (PMCC)'),
      p('H₀: ρ = 0, H₁: ρ > 0 (or < 0, or ≠ 0). Compare the sample r with the **critical value** from the table for n and the significance level. If |r| exceeds it (in the right direction), reject H₀: "sufficient evidence of positive correlation between…"'),
      tryIt(mcq('lmh-2', 'maths-stats-7', 2, 'n = 10, r = 0.62. The 5% one-tailed critical value is 0.5494. Conclusion for H₁: ρ > 0?', ['Reject H₀: evidence of positive correlation', 'Do not reject H₀', 'Reject H₁', 'Cannot tell without the p-value'], '0.62 > 0.5494.')),
      h('Normal: testing a mean'),
      p('If X ~ N(μ, σ²), then the sample mean X̄ ~ N(μ, σ²/n). Standardise: Z = (x̄ − μ)/(σ/√n).'),
      ex('Exam question', 'Bags are filled with mean 50 g, σ = 4 g. A sample of 16 has mean 51.8 g. Test at 5% whether the mean has increased.',
        ['H₀: μ = 50, H₁: μ > 50', 'X̄ ~ N(50, 4²/16) = N(50, 1)', 'z = (51.8 − 50)/1 = 1.8', 'Critical value 1.6449; 1.8 > 1.6449 (or P(X̄ ≥ 51.8) = 0.0359 < 0.05)'], 'Reject H₀: sufficient evidence that the mean mass has increased.'),
      tryIt(num('lmh-3', 'maths-stats-7', 3, 'X ~ N(μ, 9). A sample of 25 has mean 31.2. For H₀: μ = 30, find the test statistic z (2 d.p.).', 2.0, 0.005, 'σ/√n = 3/5 = 0.6; z = 1.2/0.6 = 2.00.')),
      stretch('Errors and the size of a test', [
        p('Edexcel doesn\'t name Type I and II errors, but "actual significance level" is the probability of rejecting H₀ when it is true. For discrete tests it is usually **less** than the nominal level, because you can\'t hit 5% exactly.')
      ]),
      exam('A spinner is thought to land on red with probability 0.4. Mo spins it 30 times to test whether this is true.\n(a) Using a 5% significance level, find the critical region for a two-tailed test. [3]\n(b) State the actual significance level. [1]\n(c) Mo gets 17 reds. Comment on this in context. [1]', 5, [
        '(a) X ~ B(30, 0.4) with H₀: p = 0.4, H₁: p ≠ 0.4',
        '(a) X ≤ 6',
        '(a) X ≥ 18',
        '(b) 0.0384',
        '(c) 17 is not in the critical region: insufficient evidence that the probability of red is not 0.4'
      ], 'State both tails with inequalities, and give probabilities from the calculator to 4 d.p.')
    ],
    summary: ['Hypotheses in terms of the parameter (p, ρ or μ)', 'Two-tailed: halve the level for each tail', 'Actual significance level = total probability in the critical region', 'X̄ ~ N(μ, σ²/n)', 'Conclude in context, non-assertively'],
    checks: [
      mcq('lc-mh-1', 'maths-stats-7', 1, 'Which is a correct H₁ for a test that a coin is biased towards heads?', ['p > 0.5', 'p = 0.5', 'p ≠ 0.5', 'x > 0.5'], 'One-tailed, in terms of the parameter p.')
    ]
  }
]
