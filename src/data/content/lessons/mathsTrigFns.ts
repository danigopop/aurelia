import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, col, line, path, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 2 chapter 6 (trigonometric functions): sec, cosec, cot, their graphs, the identities
// 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ, and inverse trig functions. Revision style in the l-mrev-parametric format.
// Every answer checked numerically in Python.

const T = 'maths-pure2-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

// draws fn on [a, b], breaking the path wherever it leaves [lo, hi] (asymptotes)
function graph(left: number, top: number, w: number, hgt: number, a: number, b: number, lo: number, hi: number) {
  const X = (x: number) => left + (w * (x - a)) / (b - a), Y = (y: number) => top + (hgt * (hi - y)) / (hi - lo)
  const axes = arrow(left, Y(0), left + w + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(Math.max(a, 0)), top + hgt, X(Math.max(a, 0)), top - 6, { width: 1.2, opacity: 0.6 })
  const curve = (fn: (x: number) => number, c: string, dash?: string, from = a, to = b) => {
    let d = '', pen = false
    for (let i = 0; i <= 600; i++) {
      const x = from + ((to - from) * i) / 600, y = fn(x)
      if (!isFinite(y) || y > hi || y < lo) { pen = false; continue }
      d += `${pen ? ' L' : ' M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; pen = true
    }
    return path(d.trim(), { color: c, dash, width: 2 })
  }
  const vline = (x: number) => line(X(x), top, X(x), top + hgt, { dash: '3 4', opacity: 0.45 })
  return { X, Y, axes, curve, vline }
}

const reciprocalGraphs = (() => {
  const P = Math.PI, out: string[] = []
  const mk = (ox: number, title: string, fn: (x: number) => number, base: (x: number) => number, asym: number[], c: string, baseName: string) => {
    const G = graph(ox, 34, 190, 150, -0.2, 2 * P + 0.2, -3.2, 3.2)
    out.push(G.axes, G.curve(base, col.faint, '3 3'), ...asym.map(G.vline), G.curve(fn, c))
    out.push(lbl(ox + 95, 22, title, c, 'middle', 11.5), lbl(ox + 190, 196, baseName, undefined, 'end', 9.5))
    out.push(lbl(G.X(P), G.Y(0) + 13, 'π', undefined, 'middle', 9), lbl(G.X(2 * P), G.Y(0) + 13, '2π', undefined, 'middle', 9))
  }
  mk(20, 'y = sec x', x => 1 / Math.cos(x), Math.cos, [P / 2, 3 * P / 2], col.blue, 'dashed: y = cos x')
  mk(235, 'y = cosec x', x => 1 / Math.sin(x), Math.sin, [0, P, 2 * P], col.purple, 'dashed: y = sin x')
  mk(450, 'y = cot x', x => Math.cos(x) / Math.sin(x), Math.tan, [0, P, 2 * P], col.gold, 'dashed: y = tan x')
  out.push(lbl(330, 214, 'sec and cosec never take values between −1 and 1; asymptotes sit where cos x or sin x = 0', undefined, 'middle', 10))
  return svg(660, 224, out.join(''))
})()

const triangle = svg(640, 190, [
  path('M 60 160 L 260 160 L 260 40 Z', { color: col.blue, fill: col.blue, opacity: 0.1 }),
  line(250, 160, 250, 150, { opacity: 0.6 }), line(250, 150, 260, 150, { opacity: 0.6 }),
  lbl(160, 178, '1', undefined, 'middle', 12), lbl(270, 104, 'tan θ', col.gold, 'start', 12), lbl(150, 92, 'sec θ', col.blue, 'end', 12),
  path('M 100 160 A 40 40 0 0 0 96 142', { color: col.rose }), lbl(106, 152, 'θ', col.rose, 'start', 12),
  lbl(330, 50, 'Divide sin²θ + cos²θ = 1 by cos²θ:', undefined, 'start', 11),
  lbl(350, 74, 'tan²θ + 1 = sec²θ', col.blue, 'start', 12.5),
  lbl(330, 108, 'Divide sin²θ + cos²θ = 1 by sin²θ:', undefined, 'start', 11),
  lbl(350, 132, '1 + cot²θ = cosec²θ', col.purple, 'start', 12.5),
  lbl(330, 166, 'The triangle shows the first: Pythagoras on sides 1, tan θ, sec θ.', undefined, 'start', 10)
].join(''))

const inverseGraphs = (() => {
  const out: string[] = []
  const P = Math.PI
  const G1 = graph(30, 30, 170, 150, -1.3, 1.3, -1.9, 1.9)
  out.push(G1.axes, G1.curve(x => x, col.faint, '3 3'), G1.curve(Math.sin, col.faint, '2 3', -1.3, 1.3), G1.curve(Math.asin, col.blue, undefined, -1, 1))
  out.push(lbl(115, 20, 'y = arcsin x', col.blue, 'middle', 11.5), lbl(G1.X(1) + 4, G1.Y(P / 2) + 4, 'π/2', undefined, 'start', 9.5), lbl(G1.X(-1) - 4, G1.Y(-P / 2) + 4, '−π/2', undefined, 'end', 9.5))
  out.push(lbl(115, 200, 'x ∈ [−1, 1],  y ∈ [−π/2, π/2]', undefined, 'middle', 9.5))
  const G2 = graph(250, 30, 170, 150, -1.4, 1.6, -0.4, 3.4)
  out.push(G2.axes, G2.curve(Math.acos, col.purple, undefined, -1, 1))
  out.push(lbl(335, 20, 'y = arccos x', col.purple, 'middle', 11.5), lbl(G2.X(-1) - 4, G2.Y(P) + 4, '(−1, π)', undefined, 'end', 9.5), lbl(G2.X(0) + 6, G2.Y(P / 2) - 2, 'π/2', undefined, 'start', 9.5))
  out.push(lbl(335, 200, 'x ∈ [−1, 1],  y ∈ [0, π]', undefined, 'middle', 9.5))
  const G3 = graph(470, 30, 170, 150, -5, 5, -2, 2)
  out.push(G3.axes, line(G3.X(-5), G3.Y(P / 2), G3.X(5), G3.Y(P / 2), { dash: '3 4', opacity: 0.45 }), line(G3.X(-5), G3.Y(-P / 2), G3.X(5), G3.Y(-P / 2), { dash: '3 4', opacity: 0.45 }), G3.curve(Math.atan, col.gold))
  out.push(lbl(555, 20, 'y = arctan x', col.gold, 'middle', 11.5), lbl(G3.X(5), G3.Y(P / 2) - 4, 'π/2', undefined, 'end', 9.5), lbl(G3.X(-5), G3.Y(-P / 2) + 12, '−π/2', undefined, 'start', 9.5))
  out.push(lbl(555, 200, 'x ∈ ℝ,  y ∈ (−π/2, π/2)', undefined, 'middle', 9.5))
  return svg(660, 210, out.join(''))
})()

export const mathsTrigFnsLessons: Lesson[] = [
  {
    id: 'l-mrev-trigfns', topicId: T, subject: 'maths', title: 'Trigonometric functions: sec, cosec, cot, identities and inverse functions', minutes: 80, mode: 'revise',
    intro: 'Pure Year 2 chapter 6. The reciprocal functions sec, cosec and cot, with exact values and graphs; solving equations involving them; the identities 1 + tan²θ ≡ sec²θ and 1 + cot²θ ≡ cosec²θ for proofs and quadratic equations; and the inverse functions arcsin, arccos and arctan with their restricted domains.',
    blocks: [
      spec(
        'Understand and use the definitions of secant, cosecant and cotangent and of arcsin, arccos and arctan; their relationships to sine, cosine and tangent; understanding of their graphs; their ranges and domains (Pure 5.4)',
        'Understand and use sec²θ = 1 + tan²θ and cosec²θ = 1 + cot²θ (Pure 5.6)',
        'Solve simple trigonometric equations in a given interval, including quadratic equations in sin, cos and tan and equations involving multiples of the unknown angle (Pure 5.7)',
        'Construct proofs involving sin, cos, tan or sec, cosec, cot (Pure 5.9)'
      ),
      keyterms([['sec θ', '1 / cos θ'], ['cosec θ', '1 / sin θ'], ['cot θ', '1 / tan θ = cos θ / sin θ'], ['arcsin x', 'The angle in [−π/2, π/2] whose sine is x.'], ['Principal value', 'The single output an inverse trig function gives, from its restricted range.']]),
      prior(['Exact value of cos 60°', '½'], ['Solve cos x = −½ for 0° ≤ x ≤ 360°', '120°, 240°'], ['sin²θ + cos²θ = ?', '1']),
      h('Skill 1: definitions and exact values'),
      f('sec θ = 1/cos θ      cosec θ = 1/sin θ      cot θ = 1/tan θ = cos θ/sin θ'),
      tip('Memory trick: the third letter tells you which function it flips. seC = 1/cos, coSec = 1/sin, coT = 1/tan.'),
      ex('Example 1.1', 'Find the exact values of (a) sec 60° (b) cosec(5π/6) (c) cot(3π/4) (d) sec 225°.',
        ['(a) cos 60° = ½, so sec 60° = 2', '(b) sin(5π/6) = ½, so cosec(5π/6) = 2', '(c) tan(3π/4) = −1, so cot(3π/4) = −1', '(d) cos 225° = −√2/2, so sec 225° = −2/√2 = −√2'],
        '2, 2, −1, −√2'),
      ex('Example 1.2: from one ratio to the others', 'Given tan θ = −¾ and θ is obtuse, find sec θ and cosec θ.',
        ['Right-angled triangle with opposite 3, adjacent 4: hypotenuse 5', 'θ obtuse (second quadrant): sin positive, cos negative', 'cos θ = −⅘, sin θ = ⅗'],
        'sec θ = −5/4, cosec θ = 5/3'),
      mistake('sec θ is not cos⁻¹θ. The notation cos⁻¹ means the inverse function arccos, not the reciprocal. Write sec θ or (cos θ)⁻¹ for the reciprocal.'),
      h('Skill 2: graphs'),
      diagram(reciprocalGraphs, 'Each reciprocal graph against the original (dashed). Asymptotes are where the original is zero.'),
      table(['Function', 'Domain', 'Range', 'Period', 'Asymptotes', 'Symmetry'], [
        ['sec x', 'x ≠ 90°, 270°, …', 'y ≤ −1 or y ≥ 1', '360° (2π)', 'x = 90° + 180°n', 'Even: symmetric in y-axis'],
        ['cosec x', 'x ≠ 0°, 180°, …', 'y ≤ −1 or y ≥ 1', '360° (2π)', 'x = 180°n', 'Odd'],
        ['cot x', 'x ≠ 0°, 180°, …', 'all real y', '180° (π)', 'x = 180°n', 'Odd']
      ]),
      p('**Why the graphs look like this:** where cos x = 1, sec x = 1 too; as cos x falls towards 0, its reciprocal grows without limit, giving an asymptote. Where cos x is between −1 and 1, 1/cos x is outside that range, so sec x never takes values in (−1, 1). Turning points of sec x line up with those of cos x: a maximum of cos becomes a minimum of sec.'),
      tryIt(mcq('lptf-1', T, 1, 'The range of y = cosec x is…', ['y ≤ −1 or y ≥ 1', '−1 ≤ y ≤ 1', 'all real numbers', 'y > 0'], 'The reciprocal of a value in [−1, 1].')),
      h('Skill 3: solving equations'),
      p('Turn each reciprocal function into sin, cos or tan, solve as usual, then check every solution is in the interval. If the equation gives sec θ = ½ or cosec θ = 0.3, there are no solutions, because their size can never be below 1.'),
      ex('Example 3.1', 'Solve sec θ = −2 for 0° ≤ θ ≤ 360°.',
        ['cos θ = −½', 'Principal value 120°; cos is also negative in the third quadrant: 360° − 120° = 240°'],
        'θ = 120°, 240°'),
      ex('Example 3.2: multiple angle', 'Solve cosec 2x = 2 for 0° ≤ x ≤ 360°.',
        ['sin 2x = ½, and 2x runs from 0° to 720°', '2x = 30°, 150°, 390°, 510°', 'Halve'],
        'x = 15°, 75°, 195°, 255°'),
      ex('Example 3.3', 'Solve cot θ = 2 for 180° ≤ θ ≤ 360°.',
        ['tan θ = ½, principal value 26.6°', 'tan repeats every 180°: 26.6° + 180° = 206.6°', '386.6° is outside the interval'],
        'θ = 206.6°'),
      h('Skill 4: the Pythagorean identities'),
      diagram(triangle, 'Two new identities from sin²θ + cos²θ = 1.'),
      f('1 + tan²θ ≡ sec²θ        1 + cot²θ ≡ cosec²θ'),
      p('**Why they are useful:** an equation with both tan²θ and sec θ (or cot²θ and cosec θ) has two different functions. Replacing tan²θ with sec²θ − 1 turns it into a quadratic in a single function, which you can factorise.'),
      ex('Example 4.1', 'Solve 2tan²θ + sec θ = 1 for 0° ≤ θ ≤ 360°.',
        ['Replace tan²θ: 2(sec²θ − 1) + sec θ = 1', '2sec²θ + sec θ − 3 = 0', '(2sec θ + 3)(sec θ − 1) = 0', 'sec θ = 1: cos θ = 1, θ = 0°, 360°', 'sec θ = −3/2: cos θ = −⅔, θ = 131.8°, 228.2°'],
        'θ = 0°, 131.8°, 228.2°, 360°'),
      ex('Example 4.2: proof', 'Prove that sec⁴θ − tan⁴θ ≡ sec²θ + tan²θ.',
        ['LHS is a difference of two squares: (sec²θ − tan²θ)(sec²θ + tan²θ)', 'sec²θ − tan²θ = 1 (from 1 + tan²θ ≡ sec²θ)', 'So LHS = 1 × (sec²θ + tan²θ) = RHS'],
        'Proof complete'),
      ex('Example 4.3: proof', 'Prove that cosec x − sin x ≡ cos x cot x.',
        ['LHS = 1/sin x − sin x = (1 − sin²x)/sin x', '= cos²x/sin x', '= cos x × (cos x/sin x) = cos x cot x = RHS'],
        'Proof complete'),
      tip('Proof strategy: start from the more complicated side; convert everything to sin and cos if stuck; look for 1 − sin²x, 1 + tan²x and differences of squares. Never move terms across the ≡ as if solving an equation.'),
      tryIt(num('lptf-2', T, 2, 'If tan θ = 3, what is sec²θ?', 10, 0, '1 + 9.')),
      h('Skill 5: inverse trig functions'),
      diagram(inverseGraphs, 'The inverse functions, each with its restricted range.'),
      p('**Why the domains of sin, cos and tan must be restricted:** a function needs to be one-to-one to have an inverse, and sin x takes each value infinitely often. So we keep just one piece: sin on [−π/2, π/2], cos on [0, π], tan on (−π/2, π/2). Each piece takes every possible value exactly once. The inverse graph is the reflection of that piece in y = x.'),
      table(['Function', 'Domain', 'Range'], [['arcsin x', '−1 ≤ x ≤ 1', '−π/2 ≤ y ≤ π/2'], ['arccos x', '−1 ≤ x ≤ 1', '0 ≤ y ≤ π'], ['arctan x', 'all real x', '−π/2 < y < π/2']]),
      ex('Example 5.1', 'Find the exact values of (a) arcsin(−√3/2) (b) arccos(−½) (c) arctan(1).',
        ['(a) sin(π/3) = √3/2 and arcsin gives a value in [−π/2, π/2], so −π/3', '(b) Must be in [0, π]: cos(2π/3) = −½', '(c) π/4'],
        '−π/3, 2π/3, π/4'),
      ex('Example 5.2', 'Show that sin(arccos x) = √(1 − x²) for −1 ≤ x ≤ 1.',
        ['Let θ = arccos x, so cos θ = x and 0 ≤ θ ≤ π', 'sin²θ = 1 − cos²θ = 1 − x²', 'In [0, π], sin θ ≥ 0, so take the positive root'],
        'sin(arccos x) = √(1 − x²)'),
      mistake('arccos(−½) is 2π/3, not −π/3. The range of arccos is [0, π], so negative inputs give obtuse angles, never negative ones.'),
      watch('Search "sec cosec cot graphs Edexcel year 2" and "arcsin arccos arctan domain range" for worked videos.'),
      exercise('Exercise · Trigonometric functions', [
        q('Find the exact value of cosec 300°.', '−2/√3 = −2√3/3'),
        q('Solve 3 sec²x = 4 for 0 ≤ x ≤ 2π.', 'cos x = ±√3/2: x = π/6, 5π/6, 7π/6, 11π/6'),
        q('Solve 2cot²x = 5 cosec x + 1 for 0° ≤ x ≤ 360°.', '2cosec²x − 5cosec x − 3 = 0 ⇒ cosec x = 3 (cosec x = −½ impossible) ⇒ x = 19.5°, 160.5°', undefined, 'P'),
        q('Prove that (1 − cos²x)(1 + cot²x) ≡ 1.', 'sin²x × cosec²x = 1', undefined, 'P'),
        q('Find tan(arcsin x) in terms of x, stating any restriction.', 'x / √(1 − x²), for −1 < x < 1', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('(a) Prove that 1 + cot²θ ≡ cosec²θ. [2]\n(b) Hence solve, for 0° ≤ θ < 360°, 2cot²θ = 5cosec θ + 1, giving answers to 1 d.p. [5]', 7,
        ['(a) Divide sin²θ + cos²θ ≡ 1 by sin²θ (M1)', '(a) 1 + cot²θ ≡ cosec²θ (A1)', '(b) 2(cosec²θ − 1) = 5cosec θ + 1 (M1)', '(b) 2cosec²θ − 5cosec θ − 3 = 0, so (2cosec θ + 1)(cosec θ − 3) = 0 (M1 A1)', '(b) cosec θ = −½ rejected since |cosec θ| ≥ 1; sin θ = ⅓ (M1)', '(b) θ = 19.5°, 160.5° (A1)'],
        'The rejection needs a reason: "cosec θ cannot lie between −1 and 1" earns the mark; just crossing it out does not.'),
      exam('(a) Sketch y = arccos x, stating the coordinates of the end points. [2]\n(b) Find the exact value of x for which arccos x = 2π/3. [1]\n(c) Solve arccos(2x − 1) = π/3. [2]', 5,
        ['(a) Decreasing curve from (−1, π) to (1, 0) (B1), through (0, π/2) (B1)', '(b) x = cos(2π/3) = −½ (B1)', '(c) 2x − 1 = cos(π/3) = ½ (M1)', '(c) x = ¾ (A1)']),
      stretch('arcsin x + arccos x = π/2', [p('Let θ = arcsin x, so sin θ = x. Then cos(π/2 − θ) = sin θ = x, and π/2 − θ lies in [0, π] because θ lies in [−π/2, π/2]. So arccos x = π/2 − θ, giving arcsin x + arccos x = π/2 for every x in [−1, 1]. Check with x = ½: π/6 + π/3 = π/2. What is the matching result for arctan x + arctan(1/x) when x > 0?')]),
      link('PMT\'s Edexcel Pure Year 2 chapter 6 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['sec = 1/cos, cosec = 1/sin, cot = 1/tan', 'sec and cosec: |y| ≥ 1; asymptotes where cos or sin = 0', '1 + tan²θ ≡ sec²θ; 1 + cot²θ ≡ cosec²θ: turn mixed equations into quadratics', 'Reject sec or cosec values between −1 and 1, with a reason', 'arcsin: [−π/2, π/2]; arccos: [0, π]; arctan: (−π/2, π/2)'],
    checks: [mcq('lc-ptf-1', T, 2, 'arccos(−½) =', ['2π/3', '−π/3', '4π/3', 'π/3'], 'Range [0, π].')],
    quiz: [
      mcq('lq-ptf-1', T, 1, 'sec 60° =', ['2', '½', '√3', '2/√3'], '1/cos 60°.'),
      mcq('lq-ptf-2', T, 2, '2tan²θ + sec θ = 1 becomes…', ['2sec²θ + sec θ − 3 = 0', '2sec²θ + sec θ − 1 = 0', '2sec²θ − sec θ + 1 = 0', 'tan θ = ½'], 'Replace tan²θ by sec²θ − 1.'),
      num('lq-ptf-3', T, 2, 'Smallest positive solution (degrees, 1 d.p.) of sec θ = −1.5?', 131.8, 0.1, 'cos θ = −⅔.'),
      mcq('lq-ptf-4', T, 2, 'The range of arctan x is…', ['−π/2 < y < π/2', '0 ≤ y ≤ π', '−1 ≤ y ≤ 1', 'all real y'], 'Asymptotes at ±π/2.'),
      short('lq-ptf-5', T, 3, 'Explain why sin x must have its domain restricted before it has an inverse.', ['sin x is many-to-one (each value taken infinitely often)', 'Restricting to [−π/2, π/2] makes it one-to-one, so an inverse function exists'], 'Two points.', 2)
    ]
  }
]
