import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { axes, circle, col, line, path, plot, svg, text } from './svg'

// Year 2 integration (Edexcel 9MA0 Pure 8.1–8.9) at full depth, in the l-mrev-parametric format.
// Every answer checked numerically in Python (Simpson's rule).

const T = 'maths-pure2-11'

// Area between y = 4x − x² and y = x.
const ax = (x: number) => 70 + 100 * x, ay = (y: number) => 220 - 40 * y
const areaBetween = svg(560, 250, [
  (() => { let d = `M${ax(0)} ${ay(0)}`; for (let i = 0; i <= 60; i++) { const x = 3 * i / 60; d += ` L${ax(x).toFixed(1)} ${ay(4 * x - x * x).toFixed(1)}` } return path(d + ` L${ax(0)} ${ay(0)} Z`, { fill: col.gold, opacity: 0.25, color: 'none' }) })(),
  axes(70, 220, 450, 205, 'x', 'y', 10),
  plot(70, 220, 420, 200, x => 4 * x - x * x, 0, 4.2, 0, 5, { color: col.blue }),
  plot(70, 220, 420, 200, x => x, 0, 4.2, 0, 5, { color: col.purple }),
  circle(ax(3), ay(3), 4, { fill: col.gold, color: col.gold }), text(ax(3) + 10, ay(3) + 18, '(3, 3)', { size: 11, anchor: 'start', weight: 700 }),
  line(ax(3), ay(3), ax(3), 220, { dash: '3 3', opacity: 0.5 }), text(ax(3), 236, '3', { size: 11 }),
  text(ax(1.9), ay(2.85), 'area = ∫₀³ (top − bottom) dx', { size: 11, weight: 700, color: col.gold }),
  text(ax(2.2), ay(4.4), 'y = 4x − x²', { size: 11, weight: 700, color: col.blue, anchor: 'start' }),
  text(ax(4.05), ay(4.25), 'y = x', { size: 11, weight: 700, color: col.purple, anchor: 'start' }),
  text(ax(1.5), ay(0.6), '= ∫₀³ (3x − x²) dx = 4.5', { size: 11, weight: 700 })
].join(''))

// Signed areas for y = x(x − 2)(x + 1).
const sx = (x: number) => 200 + 110 * x, sy = (y: number) => 125 - 30 * y
const fx = (x: number) => x * (x - 2) * (x + 1)
const shade = (a: number, b: number, c: string) => { let d = `M${sx(a)} ${sy(0)}`; for (let i = 0; i <= 40; i++) { const x = a + (b - a) * i / 40; d += ` L${sx(x).toFixed(1)} ${sy(fx(x)).toFixed(1)}` } return path(d + ` L${sx(b)} ${sy(0)} Z`, { fill: c, opacity: 0.25, color: 'none' }) }
const signedArea = svg(560, 240, [
  shade(-1, 0, col.green), shade(0, 2, col.rose),
  axes(40, 125, 490, 110, 'x', 'y', 105),
  plot(sx(-1.25), sy(-4), 110 * 3.65, 30 * 7, fx, -1.25, 2.4, -4, 3, { color: col.blue }),
  text(sx(-1), 141, '−1', { size: 11 }), text(sx(2), 117, '2', { size: 11 }), text(sx(0) + 8, 141, 'O', { size: 11, anchor: 'start' }),
  text(sx(-0.5), sy(0.95), '+5/12', { size: 11, weight: 700, color: col.green }),
  text(sx(1.05), sy(-0.9), '∫₀² = −8/3', { size: 11, weight: 700, color: col.rose }),
  text(64, 22, 'Integrate each part separately.', { size: 11, anchor: 'start' }),
  text(64, 40, 'Area = 5/12 + 8/3 = 37/12', { size: 11, anchor: 'start', weight: 700, color: col.gold }),
  text(64, 58, '(one integral from −1 to 2 gives −9/4: wrong)', { size: 10.5, anchor: 'start', opacity: 0.8 })
].join(''))

// Trapezium rule for e^(x²) on [0, 1] with 4 strips.
const tx = (x: number) => 70 + 400 * x, ty = (y: number) => 215 - 70 * y
const trap = svg(560, 250, [
  ...[0, 1, 2, 3].map(i => { const a = i / 4, b = (i + 1) / 4; return path(`M${tx(a)} ${ty(0)} L${tx(a)} ${ty(Math.exp(a * a))} L${tx(b)} ${ty(Math.exp(b * b))} L${tx(b)} ${ty(0)} Z`, { fill: col.purple, opacity: 0.18, color: col.purple }) }),
  axes(70, 215, 460, 205, 'x', 'y'),
  plot(70, 215, 400, 70 * 2.8, x => Math.exp(x * x), 0, 1, 0, 2.8, { color: col.blue }),
  ...[0, 0.25, 0.5, 0.75, 1].map(x => text(tx(x), 231, String(x), { size: 10.5 })),
  text(tx(0.42), ty(2.3), 'y = e^(x²) is convex (curves upwards)', { size: 11, weight: 700, color: col.blue }),
  text(tx(0.42), ty(2.05), 'so each trapezium sits slightly above the curve:', { size: 10.5 }),
  text(tx(0.42), ty(1.85), 'the rule overestimates', { size: 10.5, weight: 700, color: col.gold })
].join(''))

export const mathsIntY2Lessons: Lesson[] = [
  {
    id: 'l-mrev-integration', topicId: T, subject: 'maths', title: 'Integration (Year 2): every skill, exam standard', minutes: 180, mode: 'revise',
    intro: 'Everything Edexcel can ask about Year 2 integration, one skill at a time: standard integrals and f(ax + b), using trig identities, reverse chain rule, substitution, integration by parts, partial fractions, areas (including between curves and below the axis), the trapezium rule, integration as the limit of a sum, and differential equations. Each skill explains how to recognise when to use it, then builds from basic examples to exam level.',
    blocks: [
      spec(
        'Integrate xⁿ (including n = −1), eˣ, sin x, cos x, and related sums, differences and constant multiples; integrate using f(ax + b) (Pure 8.1–8.2)',
        'Evaluate definite integrals; use a definite integral to find the area under a curve and the area between two curves (Pure 8.3)',
        'Understand and use integration as the limit of a sum (Pure 8.4)',
        'Carry out simple cases of integration by substitution and integration by parts; understand these methods as the inverse processes of the chain and product rules respectively (Pure 8.5)',
        'Integrate using partial fractions that are linear in the denominator (Pure 8.6)',
        'Evaluate the analytical solution of simple first order differential equations with separable variables, including finding particular solutions (Pure 8.7)',
        'Interpret the solution of a differential equation in the context of solving a problem, including identifying limitations of the solution (Pure 8.8)',
        'Use numerical methods to approximate integrals: the trapezium rule (Pure 9.3)'
      ),
      keyterms([
        ['Indefinite integral', 'The family of antiderivatives, written with + c.'],
        ['Definite integral', 'A number: F(b) − F(a). It gives the signed area between the curve and the x-axis.'],
        ['Reverse chain rule', 'Recognising an integrand as the result of the chain rule, e.g. f\'(x)/f(x) → ln|f(x)|.'],
        ['Substitution', 'Changing the variable (u = g(x)) to turn the integral into a standard one; dx is replaced using du/dx.'],
        ['Integration by parts', '∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx: the product rule in reverse.'],
        ['Separable differential equation', 'dy/dx = f(x)g(y): can be rearranged to ∫ 1/g(y) dy = ∫ f(x) dx.'],
        ['General / particular solution', 'With + c / with c found from a given condition.'],
        ['Trapezium rule', 'An estimate of ∫ y dx using n strips of width h: ½h[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)].']
      ]),
      prior(
        ['Integrate 6x² − 4x + 3 with respect to x.', '2x³ − 2x² + 3x + c'],
        ['Differentiate ln(x² + 1) and e^(sin x).', '2x/(x² + 1); cos x e^(sin x)'],
        ['Write cos 2x in terms of sin² x.', '1 − 2 sin² x'],
        ['Express 5/((x − 1)(x + 4)) in partial fractions.', '1/(x − 1) − 1/(x + 4)'],
        ['Evaluate ∫₁² 3x² dx.', '[x³]₁² = 7']
      ),

      h('Skill 1: standard integrals and f(ax + b)'),
      p('Integration reverses differentiation, so every derivative you know gives an integral. When the variable appears as a linear expression ax + b, integrate as if it were x, then **divide by a**. Why? Differentiating the answer brings out a factor of a (chain rule), so dividing by a cancels it.'),
      table(['f(x)', '∫ f(x) dx', '∫ f(ax + b) dx'], [
        ['xⁿ (n ≠ −1)', 'xⁿ⁺¹/(n + 1)', '(ax + b)ⁿ⁺¹/(a(n + 1))'],
        ['1/x', 'ln|x|', '(1/a) ln|ax + b|'],
        ['eˣ', 'eˣ', '(1/a) e^(ax + b)'],
        ['sin x', '−cos x', '−(1/a) cos(ax + b)'],
        ['cos x', 'sin x', '(1/a) sin(ax + b)'],
        ['sec² x', 'tan x', '(1/a) tan(ax + b)'],
        ['cosec x cot x', '−cosec x', 'formula booklet'],
        ['cosec² x', '−cot x', 'formula booklet'],
        ['sec x tan x', 'sec x', 'formula booklet']
      ]),
      ex('Example 1.1', 'Find (a) ∫ (2x + 1)⁵ dx (b) ∫ e^(3x − 1) dx (c) ∫ 1/(2x − 1) dx (d) ∫ cos 4x dx.',
        ['(a) (2x + 1)⁶/6, then ÷ 2: (2x + 1)⁶/12 + c', '(b) (1/3)e^(3x − 1) + c', '(c) ½ ln|2x − 1| + c', '(d) ¼ sin 4x + c'],
        '(2x + 1)⁶/12; ⅓e^(3x − 1); ½ ln|2x − 1|; ¼ sin 4x (each + c)'),
      ex('Example 1.2: definite integrals', 'Find the exact values of (a) ∫₀^(π/6) sec² 2x dx (b) ∫₀¹ 1/(2x + 1) dx.',
        ['(a) [½ tan 2x]₀^(π/6) = ½ tan(π/3) − 0 = √3/2', '(b) [½ ln(2x + 1)]₀¹ = ½ ln 3 − ½ ln 1 = ½ ln 3'],
        '√3/2; ½ ln 3'),
      mistake('∫ 1/(2x − 1) dx is **½** ln|2x − 1|, not ln|2x − 1|. Check any integral by differentiating your answer.'),
      notation('The modulus in ln|x| matters when x can be negative: ∫₋₃⁻¹ 1/x dx = [ln|x|]₋₃⁻¹ = ln 1 − ln 3 = −ln 3. Without the modulus you would be taking ln of a negative number.'),

      h('Skill 2: using trigonometric identities first'),
      p('sin² x, cos² x, tan² x and sin x cos x have no direct integral in the table. Use an identity to turn them into something that does.'),
      table(['Integrand', 'Rewrite using', 'Then integrate'], [
        ['sin² x', 'sin² x = ½(1 − cos 2x)', 'x/2 − (sin 2x)/4 + c'],
        ['cos² x', 'cos² x = ½(1 + cos 2x)', 'x/2 + (sin 2x)/4 + c'],
        ['tan² x', 'tan² x = sec² x − 1', 'tan x − x + c'],
        ['sin x cos x', 'sin x cos x = ½ sin 2x', '−¼ cos 2x + c'],
        ['cot² x', 'cot² x = cosec² x − 1', '−cot x − x + c']
      ]),
      ex('Example 2.1', 'Find the exact value of ∫₀^(π/2) cos² x dx.',
        ['cos² x = ½(1 + cos 2x)', '∫ = [x/2 + (sin 2x)/4]₀^(π/2) = (π/4 + 0) − 0'],
        'π/4'),
      ex('Example 2.2', 'Find ∫ (sin x + cos x)² dx.',
        ['Expand: sin² x + 2 sin x cos x + cos² x = 1 + sin 2x', '∫ 1 + sin 2x dx = x − ½ cos 2x + c'],
        'x − ½ cos 2x + c'),
      tip('Different methods can give answers that look different: ∫ sin x cos x dx is ½ sin² x + c by reverse chain and −¼ cos 2x + c by the identity. Both are right: they differ by a constant (½ sin² x = ¼ − ¼ cos 2x).'),
      tryIt(mcq('lc-mi-2', T, 2, '∫ cos² x dx = ?', ['x/2 + (sin 2x)/4 + c', 'x/2 − (sin 2x)/4 + c', '(cos³ x)/3 + c', 'sin² x + c'], 'cos² x = ½(1 + cos 2x).')),
      exercise('Exercise A · Skills 1 and 2', [
        q('Find: (a) ∫ (3x − 2)⁴ dx (b) ∫ 4e^(−2x) dx (c) ∫ 6/(3x + 1) dx (d) ∫ sin(2x + π/3) dx', ['(a) (3x − 2)⁵/15 + c', '(b) −2e^(−2x) + c', '(c) 2 ln|3x + 1| + c', '(d) −½ cos(2x + π/3) + c']),
        q('Find the exact value of ∫₁⁴ 1/√x dx and of ∫₀^(ln 2) e^(2x) dx.', ['2', '3/2']),
        q('Find ∫ sin² 3x dx and ∫ tan² x dx.', ['x/2 − (sin 6x)/12 + c', 'tan x − x + c']),
        q('Find the exact value of ∫₀^(π/4) sin x cos x dx.', '¼'),
        q('Show that ∫₀^(π/3) (1 + tan² x) dx = √3.', '1 + tan² x = sec² x; [tan x]₀^(π/3) = √3', undefined, 'P'),
        q('Find ∫ cos⁴ x dx by writing cos⁴ x = (cos² x)² and using the identity twice.', '3x/8 + (sin 2x)/4 + (sin 4x)/32 + c', undefined, 'E')
      ]),

      h('Skill 3: the reverse chain rule'),
      p('If the integrand is (a multiple of) the result of the chain rule, you can write the answer down. Look for a function and its derivative appearing together.'),
      table(['Pattern', 'Integral', 'Why'], [
        ["f'(x)/f(x)", 'ln|f(x)| + c', 'd/dx ln f(x) = f\'(x)/f(x)'],
        ["f'(x)[f(x)]ⁿ", '[f(x)]ⁿ⁺¹/(n + 1) + c', 'd/dx [f(x)]ⁿ⁺¹ = (n + 1) f\'(x)[f(x)]ⁿ'],
        ["f'(x) e^(f(x))", 'e^(f(x)) + c', 'd/dx e^(f(x)) = f\'(x) e^(f(x))']
      ]),
      p('If the derivative is only there up to a constant factor, adjust: write in the constant you need and divide it out.'),
      ex('Example 3.1', 'Find ∫ 6x/(x² + 1) dx.',
        ['The derivative of x² + 1 is 2x, and 6x = 3 × 2x.', 'So the integrand is 3 × f\'(x)/f(x).', '∫ = 3 ln(x² + 1) + c (no modulus needed, as x² + 1 > 0)'],
        '3 ln(x² + 1) + c'),
      ex('Example 3.2', 'Find (a) ∫ tan x dx (b) ∫ x(x² + 4)³ dx (c) ∫ sin x cos⁴ x dx (d) ∫ cos x e^(sin x) dx.',
        ['(a) tan x = sin x/cos x = −(−sin x)/cos x: −ln|cos x| + c = ln|sec x| + c',
          '(b) x = ½ × 2x: ½ × (x² + 4)⁴/4 = (x² + 4)⁴/8 + c',
          '(c) sin x = −(derivative of cos x): −cos⁵ x/5 + c',
          '(d) e^(sin x) + c'],
        'ln|sec x|; (x² + 4)⁴/8; −cos⁵ x/5; e^(sin x) (each + c)'),
      tryIt(mcq('lc-mi-1', T, 1, '∫ eˣ/(eˣ + 1) dx = ?', ['ln(eˣ + 1) + c', 'eˣ ln(eˣ + 1) + c', '1/(eˣ + 1) + c', 'x + c'], 'Numerator is the derivative of the denominator.')),
      watch('Always check by differentiating your answer: it takes ten seconds and catches wrong constants, which are the most common error here.'),

      h('Skill 4: integration by substitution'),
      p('Substitution is the chain rule in reverse, for integrands too complicated to spot. Choose u (Edexcel usually gives it), then:'),
      table(['Step', 'What to do'], [
        ['1', 'Write u = g(x), find du/dx, and rearrange to replace dx (dx = du ÷ du/dx)'],
        ['2', 'Rewrite every x in terms of u (you may need x in terms of u)'],
        ['3', 'For a definite integral, change the limits to u-values straight away'],
        ['4', 'Integrate in u'],
        ['5', 'Indefinite: substitute back to x. Definite: use the u-limits, no need to go back']
      ]),
      ex('Example 4.1: with limits', 'Use the substitution u = 2x + 1 to find the exact value of ∫₀⁴ x√(2x + 1) dx.',
        ['x = (u − 1)/2 and du/dx = 2, so dx = du/2.', 'Limits: x = 0 → u = 1; x = 4 → u = 9.', 'Integral = ∫₁⁹ ((u − 1)/2) u^½ (1/2) du = ¼ ∫₁⁹ (u^(3/2) − u^(1/2)) du',
          '= ¼ [ (2/5)u^(5/2) − (2/3)u^(3/2) ]₁⁹', 'At 9: (2/5)(243) − (2/3)(27) = 97.2 − 18 = 79.2. At 1: 2/5 − 2/3 = −4/15.', '¼ (79.2 + 4/15) = ¼ × 1192/15 = 298/15'],
        '298/15'),
      ex('Example 4.2: indefinite', 'Use the substitution u = x + 1 to find ∫ x/√(x + 1) dx.',
        ['x = u − 1, dx = du', '∫ (u − 1)u^(−½) du = ∫ u^½ − u^(−½) du = (2/3)u^(3/2) − 2u^½ + c', 'Back to x: (2/3)(x + 1)^(3/2) − 2(x + 1)^½ + c'],
        '(2/3)(x + 1)^(3/2) − 2√(x + 1) + c'),
      ex('Example 4.3: an exponential substitution', 'Use u = 1 + eˣ to find the exact value of ∫₀¹ eˣ/(1 + eˣ)² dx.',
        ['du/dx = eˣ, so eˣ dx = du', 'Limits: x = 0 → u = 2; x = 1 → u = 1 + e', '∫₂^(1+e) u^(−2) du = [−1/u]₂^(1+e) = −1/(1 + e) + ½'],
        '½ − 1/(1 + e) ≈ 0.231'),
      ex('Example 4.4: a trig substitution', 'Use u = cos x to find ∫ sin³ x dx.',
        ['sin³ x = sin x(1 − cos² x)', 'du/dx = −sin x, so sin x dx = −du', '∫ −(1 − u²) du = −u + u³/3 + c'],
        '−cos x + (cos³ x)/3 + c'),
      tip('Change the limits as soon as you substitute, and you never need to go back to x. Examiners award a mark specifically for the new limits.'),
      exercise('Exercise B · Skills 3 and 4', [
        q('Find: (a) ∫ 3x²/(x³ − 5) dx (b) ∫ cot x dx (c) ∫ x e^(x²) dx (d) ∫ cos x sin⁵ x dx', ['(a) ln|x³ − 5| + c', '(b) ln|sin x| + c', '(c) ½e^(x²) + c', '(d) (sin⁶ x)/6 + c']),
        q('Find the exact value of ∫₀^(π/2) cos x/(1 + sin x) dx.', 'ln 2'),
        q('Use u = x − 2 to find ∫ x(x − 2)⁵ dx.', '(x − 2)⁷/7 + (x − 2)⁶/3 + c'),
        q('Use u² = x + 3 (u > 0) to find the exact value of ∫₁⁶ x/√(x + 3) dx.', 'dx = 2u du; ∫₂³ 2(u² − 3) du = [2u³/3 − 6u]₂³ = 0 − (16/3 − 12) = 20/3', undefined, 'P'),
        q('Use u = sin x to find ∫₀^(π/2) sin² x cos³ x dx.', '∫₀¹ u²(1 − u²) du = 1/3 − 1/5 = 2/15', undefined, 'P'),
        q('Explain why ∫ x/(x² + 1) dx can be done by inspection but ∫ 1/(x² + 1) dx cannot be done with any method in the A level course.', 'The first is ½ f\'/f; the second has no f\' on top (its integral is arctan x, which needs a trig substitution beyond the spec)', undefined, 'E')
      ]),

      h('Skill 5: integration by parts'),
      p('For a product of two different types of function (x eˣ, x sin x, x² ln x), reverse the product rule:'),
      f('∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx', 'Integration by parts (in the formula booklet)'),
      p('**Choosing u:** pick the function that gets simpler when differentiated, so the new integral is easier than the original. A good order is L-A-T-E: Logs, then Algebra (powers of x), then Trig, then Exponentials. ln x is always u, because you cannot integrate it directly.'),
      ex('Example 5.1: ln x on its own', 'Evaluate ∫₁ᵉ ln x dx.',
        ['Write ln x = ln x × 1: u = ln x, dv/dx = 1, so du/dx = 1/x, v = x', '= [x ln x]₁ᵉ − ∫₁ᵉ x × (1/x) dx = [x ln x − x]₁ᵉ', '= (e − e) − (0 − 1) = 1'],
        '1'),
      tryIt(num('lmi-1', T, 2, 'Evaluate ∫₁ᵉ ln x dx.', 1, 0.001, 'Parts with u = ln x, dv/dx = 1: [x ln x − x]₁ᵉ = (e − e) − (0 − 1) = 1.')),
      ex('Example 5.2: parts twice', 'Find ∫ x² eˣ dx.',
        ['u = x², dv/dx = eˣ → du/dx = 2x, v = eˣ', '= x²eˣ − ∫ 2x eˣ dx', 'Parts again on ∫ 2x eˣ dx: u = 2x, v = eˣ → 2x eˣ − ∫ 2eˣ dx = 2x eˣ − 2eˣ', 'Total: x²eˣ − 2x eˣ + 2eˣ + c'],
        'eˣ(x² − 2x + 2) + c'),
      ex('Example 5.3: logs with a power', 'Find the exact value of ∫₁ᵉ x ln x dx.',
        ['u = ln x, dv/dx = x → du/dx = 1/x, v = x²/2', '= [½x² ln x]₁ᵉ − ∫₁ᵉ ½x dx = [½x² ln x − ¼x²]₁ᵉ', '= (½e² − ¼e²) − (0 − ¼) = ¼e² + ¼'],
        '(e² + 1)/4'),
      tryIt(num('lmi-2', T, 2, 'Evaluate ∫₀^(π/2) x cos x dx to 4 decimal places.', 0.5708, 0.0005, '[x sin x + cos x]₀^(π/2) = (π/2 + 0) − (0 + 1) = π/2 − 1 ≈ 0.5708.')),
      tryIt(mcq('lmi-3', T, 2, 'Which method is best for ∫ x sin 3x dx?', ['Integration by parts with u = x', 'Partial fractions', 'Reverse chain rule', 'Parts with u = sin 3x'], 'A product of a polynomial and a trig function: parts, with u = x because it differentiates to a constant.')),
      link('Integration by parts has its own full lesson with more examples, including the "loop" integrals like ∫ eˣ sin x dx.'),

      h('Skill 6: partial fractions'),
      p('A rational function with a factorisable denominator becomes a sum of simple fractions, each of which integrates to a log (or a power, for repeated factors).'),
      table(['Denominator', 'Split into', 'Integrates to'], [
        ['(x − a)(x − b)', 'A/(x − a) + B/(x − b)', 'A ln|x − a| + B ln|x − b|'],
        ['(x − a)(x − b)²', 'A/(x − a) + B/(x − b) + C/(x − b)²', '… + C × (−1/(x − b))'],
        ['Improper (top degree ≥ bottom degree)', 'Divide first: quotient + proper fraction', 'Polynomial part + logs']
      ]),
      ex('Example 6.1', 'Find ∫ (5x + 1)/((x − 1)(x + 2)) dx.',
        ['5x + 1 ≡ A(x + 2) + B(x − 1)', 'x = 1: 6 = 3A, A = 2. x = −2: −9 = −3B, B = 3.', '∫ 2/(x − 1) + 3/(x + 2) dx'],
        '2 ln|x − 1| + 3 ln|x + 2| + c'),
      ex('Example 6.2: a repeated factor', 'Find the exact value of ∫₁² 1/(x(x + 1)²) dx.',
        ['1 ≡ A(x + 1)² + Bx(x + 1) + Cx', 'x = 0: A = 1. x = −1: C = −1. Compare x² terms: 0 = A + B, B = −1.', '∫ 1/x − 1/(x + 1) − 1/(x + 1)² dx = ln x − ln(x + 1) + 1/(x + 1)',
          '[ ]₁² = (ln 2 − ln 3 + ⅓) − (0 − ln 2 + ½) = 2 ln 2 − ln 3 − 1/6'],
        'ln(4/3) − 1/6 ≈ 0.121'),
      ex('Example 6.3: improper first', 'Find ∫ (x² + 1)/(x² − 1) dx.',
        ['Top and bottom have the same degree: (x² + 1)/(x² − 1) = 1 + 2/(x² − 1)', '2/((x − 1)(x + 1)) = 1/(x − 1) − 1/(x + 1)', '∫ 1 + 1/(x − 1) − 1/(x + 1) dx'],
        'x + ln|x − 1| − ln|x + 1| + c'),
      watch('In "hence" questions you must use the partial fractions you found. Show the substituted limits in full, then combine logs with the log laws to reach the required form, e.g. ln(4/3).'),
      exercise('Exercise C · Parts and partial fractions', [
        q('Find: (a) ∫ x e^(2x) dx (b) ∫ x sin x dx (c) ∫ x² ln x dx', ['(a) ½x e^(2x) − ¼e^(2x) + c', '(b) sin x − x cos x + c', '(c) (x³/3) ln x − x³/9 + c']),
        q('Find the exact value of ∫₀¹ x eˣ dx.', '1'),
        q('Find ∫ (x + 7)/((x + 1)(x − 2)) dx.', '3 ln|x − 2| − 2 ln|x + 1| + c'),
        q('Show that ∫₂³ 2/(x² − 1) dx = ln(3/2).', '[ln|x − 1| − ln|x + 1|]₂³ = (ln 2 − ln 4) − (0 − ln 3) = ln(3/2)', undefined, 'P'),
        q('Find ∫ x² cos x dx.', 'x² sin x + 2x cos x − 2 sin x + c', undefined, 'P'),
        q('Find the exact value of ∫₁² (x² + 2)/(x(x + 1)) dx.', '(x² + 2)/(x(x + 1)) = 1 + 2/x − 3/(x + 1); [x + 2 ln x − 3 ln(x + 1)]₁² = 1 + 5 ln 2 − 3 ln 3 ≈ 1.17', undefined, 'E')
      ]),

      h('Skill 7: areas'),
      p('The definite integral gives the **signed** area between the curve and the x-axis: regions above the axis count positive and regions below count negative. So for a total area, find where the curve crosses the axis and integrate each part separately.'),
      diagram(signedArea, 'y = x(x − 2)(x + 1) is above the axis for −1 < x < 0 and below for 0 < x < 2. Adding the two signed integrals would give the wrong total.'),
      ex('Example 7.1: above and below', 'Find the total area enclosed between y = x(x − 2)(x + 1) and the x-axis.',
        ['y = x³ − x² − 2x; roots −1, 0, 2. F(x) = x⁴/4 − x³/3 − x²', '∫₋₁⁰ y dx = F(0) − F(−1) = 0 − (¼ + ⅓ − 1) = 5/12', '∫₀² y dx = F(2) − F(0) = 4 − 8/3 − 4 = −8/3 (below the axis)', 'Total area = 5/12 + 8/3 = 37/12'],
        '37/12 ≈ 3.08'),
      p('**Between two curves:** area = ∫ (top − bottom) dx between the x-coordinates of the intersections. This works even if part of the region is below the x-axis, because subtracting the bottom curve takes care of the signs.'),
      diagram(areaBetween, 'The region between y = 4x − x² (top) and y = x (bottom), from x = 0 to x = 3.'),
      ex('Example 7.2: between a curve and a line', 'Find the area enclosed between y = 4x − x² and y = x.',
        ['Intersections: 4x − x² = x → x(3 − x) = 0 → x = 0, 3', 'Top − bottom = (4x − x²) − x = 3x − x²', '∫₀³ (3x − x²) dx = [3x²/2 − x³/3]₀³ = 27/2 − 9'],
        '9/2'),
      ex('Example 7.3: with an exponential', 'The curve y = xe^(−x) and the line y = x/e meet at the origin and at x = 1. Find the area between them for 0 ≤ x ≤ 1.',
        ['Which is on top? At x = 0.5: 0.5e^(−0.5) = 0.303, 0.5/e = 0.184. So the curve is on top.', '∫₀¹ xe^(−x) dx by parts = [−xe^(−x) − e^(−x)]₀¹ = (−2/e) − (−1) = 1 − 2/e', '∫₀¹ x/e dx = 1/(2e)', 'Area = 1 − 2/e − 1/(2e) = 1 − 5/(2e)'],
        '1 − 5/(2e) ≈ 0.0803'),
      tryIt(num('lmi-4', T, 2, 'Find the area enclosed between y = 4x − x² and y = x.', 4.5, 0.001, 'Intersections x = 0, 3; ∫₀³ (3x − x²) dx = 4.5.')),

      h('Skill 8: the trapezium rule, and integration as the limit of a sum'),
      p('When an integral cannot be done exactly (e.g. ∫ e^(x²) dx), estimate it. Split the interval into n strips of equal width h = (b − a)/n, join the points on the curve with straight lines, and add the areas of the trapezia:'),
      f('∫ₐᵇ y dx ≈ ½h [y₀ + yₙ + 2(y₁ + y₂ + … + yₙ₋₁)]', 'Trapezium rule (in the formula booklet)'),
      diagram(trap, 'Four trapezia under y = e^(x²) from 0 to 1. Because the curve is convex, the straight tops lie above it.'),
      ex('Example 8.1', 'Use the trapezium rule with 4 strips to estimate ∫₀¹ e^(x²) dx, and say whether it is an overestimate or underestimate.',
        ['h = 0.25. y-values at x = 0, 0.25, 0.5, 0.75, 1: 1, 1.06449, 1.28403, 1.75505, 2.71828', '≈ ½ × 0.25 × [1 + 2.71828 + 2(1.06449 + 1.28403 + 1.75505)]', '= 0.125 × [3.71828 + 8.20714] = 1.4907 (4 d.p.)',
          'y = e^(x²) is convex on [0, 1] (y″ = (2 + 4x²)e^(x²) > 0), so the trapezia lie above the curve: an overestimate. (The true value is 1.4627.)'],
        '1.4907, an overestimate'),
      table(['Curve on the interval', 'Trapezium rule gives'], [['Convex (f″ > 0, curves upwards)', 'An overestimate'], ['Concave (f″ < 0, curves downwards)', 'An underestimate'], ['More strips', 'A better estimate']]),
      p('**Integration as the limit of a sum.** Split the area under y = f(x) into thin rectangles of width δx. Their total area is Σ f(x) δx. As δx → 0 the error vanishes and the sum becomes the integral:'),
      f('∫ₐᵇ f(x) dx = lim (δx → 0) Σ f(x) δx', 'Limit of a sum'),
      watch('Edexcel asks you to recognise this notation. For example, lim (δx → 0) Σ from x = 1 to 3 of 2x δx is ∫₁³ 2x dx = 8.'),

      h('Skill 9: differential equations'),
      p('A differential equation links a function with its derivatives. If dy/dx can be written as (a function of x) × (a function of y), **separate the variables**: get all the y terms (with dy) on one side and all the x terms (with dx) on the other, then integrate both sides. Only one + c is needed.'),
      f('dy/dx = f(x) g(y)  ⟹  ∫ 1/g(y) dy = ∫ f(x) dx', 'Separating the variables'),
      ex('Example 9.1', 'Solve dy/dx = xy given y = 2 when x = 0.',
        ['∫ (1/y) dy = ∫ x dx', 'ln y = x²/2 + c', 'x = 0, y = 2: c = ln 2', 'y = e^(x²/2 + ln 2) = e^(ln 2) e^(x²/2) = 2e^(x²/2)'],
        'y = 2e^(x²/2)'),
      ex('Example 9.2: a general solution', 'Find the general solution of dy/dx = y/x, x > 0, y > 0.',
        ['∫ (1/y) dy = ∫ (1/x) dx', 'ln y = ln x + c. Write c = ln A: ln y = ln x + ln A = ln(Ax)', 'y = Ax'],
        'y = Ax'),
      tip('Writing the constant as ln A (instead of c) makes it easy to combine the logs and remove them.'),
      ex('Example 9.3: Newton\'s law of cooling', 'A cup of tea at 90 °C cools in a room at 20 °C according to dθ/dt = −k(θ − 20). After 10 minutes it is at 60 °C. Find how long it takes to cool to 30 °C.',
        ['∫ 1/(θ − 20) dθ = ∫ −k dt → ln(θ − 20) = −kt + c', 't = 0, θ = 90: c = ln 70, so θ − 20 = 70e^(−kt)', 't = 10, θ = 60: 40 = 70e^(−10k) → k = (1/10) ln(7/4) = 0.0560', 'θ = 30: 10 = 70e^(−kt) → t = ln 7/k = 34.8 minutes'],
        '34.8 minutes'),
      problem('Limitations questions: the model assumes the room temperature stays constant; it predicts the tea never quite reaches 20 °C (θ → 20 as t → ∞), which is fine as a model but means "when does it reach 20 °C?" has no answer.'),
      link('Forming differential equations from words ("the rate of change is proportional to…") is in the differentiation lesson, Skill 8.'),
      exercise('Exercise D · Areas, trapezium rule and differential equations', [
        q('Find the area enclosed between y = x² and y = 2x.', '4/3'),
        q('Find the total area between y = sin x and the x-axis for 0 ≤ x ≤ 2π.', '4 (the signed integral is 0)'),
        q('Use the trapezium rule with 4 strips to estimate ∫₁³ ln x dx, and explain whether it is an over- or underestimate.', ['h = 0.5: ≈ 1.2821', 'Underestimate: ln x is concave (true value 3 ln 3 − 2 = 1.2958)']),
        q('Solve dy/dx = 3x²y, given y = 5 when x = 0.', 'y = 5e^(x³)'),
        q('Solve dy/dx = (1 + y)/x, x > 0, given y = 1 when x = 2.', 'ln(1 + y) = ln x + c; 1 + y = x, so y = x − 1', undefined, 'P'),
        q('A population P is modelled by dP/dt = 0.04P, with P = 5000 when t = 0. Find P when t = 10, and the time for the population to double.', ['P = 5000e^(0.04t): P(10) = 7459', 'doubling time ln 2/0.04 = 17.3'], undefined, 'P'),
        q('Solve dy/dx = y² sin x given y = 1 when x = 0, and state the values of x near 0 for which the solution is valid.', '−1/y = −cos x + c, c = 0: y = 1/cos x = sec x, valid for −π/2 < x < π/2', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('(a) Express 3/((2x − 1)(x + 1)) in partial fractions. [3]\n(b) Hence show that ∫₁² 3/((2x − 1)(x + 1)) dx = ln k, stating the value of k. [4]', 7, [
        '(a) 3 ≡ A(x + 1) + B(2x − 1)',
        '(a) A = 2',
        '(a) B = −1',
        '(b) ∫ 2/(2x − 1) − 1/(x + 1) dx = ln|2x − 1| − ln|x + 1|',
        '(b) Correct substitution of limits: (ln 3 − ln 3) − (ln 1 − ln 2)',
        '(b) Uses log laws correctly',
        '(b) k = 2'
      ], 'In "hence" parts you must use part (a). Show the substituted limits in full before simplifying.'),
      exam('(a) Use the substitution u = 1 + sin x to show that ∫₀^(π/2) (sin 2x)/(1 + sin x) dx = ∫₁² (2(u − 1))/u du. [4]\n(b) Hence find the exact value of the integral. [3]', 7,
        ['(a) sin 2x = 2 sin x cos x (B1)', '(a) du = cos x dx (M1)', '(a) sin x = u − 1, giving 2(u − 1)/u (A1)', '(a) Limits 1 and 2 (B1)', '(b) ∫ 2 − 2/u du = 2u − 2 ln u (M1 A1)', '(b) (4 − 2 ln 2) − 2 = 2 − 2 ln 2 (A1)'],
        'Show the new limits explicitly: x = 0 → u = 1, x = π/2 → u = 2.'),
      exam('The rate at which a chemical decays is proportional to the mass m grams present, so dm/dt = −km. Initially m = 50; after 4 hours m = 40.\n(a) Show that m = 50e^(−kt). [4]\n(b) Find k to 3 s.f. [2]\n(c) Find the time taken for the mass to fall to 10 grams. [2]\n(d) Give one limitation of the model. [1]', 9,
        ['(a) Separates: ∫ (1/m) dm = ∫ −k dt (M1)', '(a) ln m = −kt + c (A1)', '(a) Uses m = 50 at t = 0 (M1)', '(a) m = 50e^(−kt) (A1*)', '(b) 40 = 50e^(−4k) (M1)', '(b) k = ¼ ln(5/4) = 0.0558 (A1)', '(c) 10 = 50e^(−kt) → t = ln 5/k (M1)', '(c) 28.8 hours (A1)', '(d) e.g. m never reaches 0 in the model; k may not stay constant (B1)'],
        'In (c), use the exact k = ¼ ln(5/4) to avoid rounding errors.',
        ['(b) k = ln(1.25)/4 = 0.05579', '(c) t = 4 ln 5/ln 1.25 = 28.85 hours']),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('Find ∫ (2x + 3)/(x² + 3x − 4) dx.', 'ln|x² + 3x − 4| + c (reverse chain)'),
        q('Find the exact value of ∫₀^(π/4) tan² x dx.', '1 − π/4'),
        q('Use u = eˣ − 1 to find ∫ e^(2x)/(eˣ − 1) dx.', 'eˣ = u + 1, eˣ dx = du: ∫ (u + 1)/u du = u + ln|u|; eˣ − 1 + ln|eˣ − 1| + c'),
        q('Find the area enclosed by y = 6 − x − x² and the x-axis.', 'roots −3 and 2: 125/6'),
        q('Show that ∫₀^π x sin x dx = π, and explain why the answer is positive.', '[sin x − x cos x]₀^π = π; x sin x ≥ 0 on [0, π], so the region is above the axis', undefined, 'P'),
        q('Solve dy/dx = e^(x − y), given y = 0 when x = 0, writing y in terms of x.', 'eʸ dy = eˣ dx → eʸ = eˣ + c, c = 0 → y = x', undefined, 'P'),
        q('Find the exact value of ∫₁ᵉ (ln x)² dx.', 'Parts with u = (ln x)²: [x(ln x)² − 2x ln x + 2x]₁ᵉ = e − 2', undefined, 'E')
      ]),
      stretch('Integrals that loop, and logistic growth', [
        ex('Stretch example 1', 'Find ∫ eˣ sin x dx.',
          ['Parts (u = sin x): I = eˣ sin x − ∫ eˣ cos x dx', 'Parts again (u = cos x): ∫ eˣ cos x dx = eˣ cos x + ∫ eˣ sin x dx = eˣ cos x + I', 'So I = eˣ sin x − eˣ cos x − I, giving 2I = eˣ(sin x − cos x)'],
          '½eˣ(sin x − cos x) + c'),
        ex('Stretch example 2', 'Solve dP/dt = P(1 − P), with P = ½ when t = 0.',
          ['∫ 1/(P(1 − P)) dP = ∫ 1/P + 1/(1 − P) dP = ln P − ln(1 − P)', 'ln(P/(1 − P)) = t + c; c = 0 from P = ½', 'P/(1 − P) = eᵗ → P = eᵗ/(1 + eᵗ) = 1/(1 + e^(−t))'],
          'P = 1/(1 + e^(−t)): grows towards 1, the carrying capacity')
      ])
    ],
    summary: [
      'f(ax + b): integrate as usual, then divide by a. Check by differentiating',
      'sin², cos², tan², sin cos: use an identity first',
      "Reverse chain: f'/f → ln|f|; f'fⁿ → fⁿ⁺¹/(n + 1); f'e^f → e^f",
      'Substitution: replace dx using du/dx, change the limits, never go back for a definite integral',
      'Parts: ∫ u v\' = uv − ∫ v u\'; u is the one that simplifies (ln x always u)',
      'Partial fractions → logs; divide first if improper',
      'Areas: split at the roots; between curves ∫ (top − bottom)',
      'Trapezium rule: ½h[ends + 2 × middles]; convex → over, concave → under',
      'Separate variables, one + c, use ln A to tidy, then apply the condition'
    ],
    checks: [
      mcq('lc-mi-3', T, 2, 'Which needs a trig identity before integrating?', ['sin² x', 'sin 2x', 'sec² x', 'cos x e^(sin x)'], 'sin² x = ½(1 − cos 2x); the others are standard or reverse chain.')
    ],
    quiz: [
      mcq('lq-mi-1', T, 1, '∫ 1/(3x + 2) dx = ?', ['⅓ ln|3x + 2| + c', 'ln|3x + 2| + c', '3 ln|3x + 2| + c', '−1/(3x + 2)² + c'], 'Divide by the coefficient of x.'),
      num('lq-mi-2', T, 2, 'Find ∫₀^(π/2) cos² x dx (3 s.f.).', 0.785, 0.001, 'π/4.'),
      mcq('lq-mi-3', T, 2, '∫ tan x dx = ?', ['ln|sec x| + c', 'sec² x + c', 'ln|sin x| + c', '−ln|sec x| + c'], '−ln|cos x| = ln|sec x|.'),
      num('lq-mi-4', T, 3, 'Exact value of ∫₀⁴ x√(2x + 1) dx as a decimal (2 d.p.)?', 19.87, 0.01, '298/15 = 19.87.'),
      num('lq-mi-5', T, 2, 'Total area between y = x(x − 2)(x + 1) and the x-axis (3 s.f.)?', 3.08, 0.01, '5/12 + 8/3 = 37/12.'),
      mcq('lq-mi-6', T, 2, 'The trapezium rule on a convex curve gives…', ['an overestimate', 'an underestimate', 'the exact value', 'it depends on the number of strips'], 'The straight tops lie above a curve that bends upwards.'),
      num('lq-mi-7', T, 3, 'Tea at 90 °C, room 20 °C, 60 °C after 10 min (Newton\'s cooling). Minutes to reach 30 °C (1 d.p.)?', 34.8, 0.1, 't = 10 ln 7/ln(7/4) = 34.8.', 'min'),
      short('lq-mi-8', T, 2, 'Explain why ∫₀^(2π) sin x dx = 0 even though the curve encloses area with the axis.', ['Area below the axis counts as negative', 'The positive area (0 to π) and negative area (π to 2π) are equal and cancel'], 'Split at the root to get the total area 4.', 2)
    ]
  }
]
