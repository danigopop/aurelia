import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, circle, col, line, plot, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 1, chapters 4–6 (graphs and transformations, straight line graphs, circles), revision style
// in the l-mrev-parametric format.

const T4 = 'maths-pure1-4', T5 = 'maths-pure1-5', T6 = 'maths-pure1-6'

function frame(left: number, top: number, w: number, hgt: number, xmin: number, xmax: number, ymin: number, ymax: number) {
  const X = (x: number) => left + (w * (x - xmin)) / (xmax - xmin)
  const Y = (y: number) => top + (hgt * (ymax - y)) / (ymax - ymin)
  const axes = arrow(X(xmin), Y(0), X(xmax) + 8, Y(0), { width: 1.2, opacity: 0.6 }) + arrow(X(0), Y(ymin), X(0), Y(ymax) - 8, { width: 1.2, opacity: 0.6 }) +
    text(X(xmax) + 6, Y(0) + 16, 'x', { size: 11 }) + text(X(0) + 10, Y(ymax) - 2, 'y', { size: 11 })
  const curve = (fn: (x: number) => number, a: number, b: number, c = col.blue, dash?: string) => plot(X(a), Y(ymin), X(b) - X(a), Y(ymin) - Y(ymax), fn, a, b, ymin, ymax, { color: c, dash })
  const circ = (cx: number, cy: number, r: number, c = col.blue) => {
    const pts: string[] = []
    for (let i = 0; i <= 90; i++) { const a = (2 * Math.PI * i) / 90; pts.push(`${X(cx + r * Math.cos(a)).toFixed(1)},${Y(cy + r * Math.sin(a)).toFixed(1)}`) }
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"/>`
  }
  return { X, Y, axes, curve, circ }
}
const dot = (x: number, y: number, c = col.gold) => circle(x, y, 3.5, { fill: c, color: c })
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start') => text(x, y, s, { size: 10.5, color: c, anchor })
const clip = (fn: (x: number) => number, lo: number, hi: number) => (x: number) => Math.max(lo, Math.min(hi, fn(x)))

const cubicPanels = (() => {
  const panel = (ox: number, fn: (x: number) => number, roots: [number, string][], yint: number, title: string, sub: string, c: string) => {
    const F = frame(ox, 25, 160, 150, -3.5, 4, -9, 9)
    let lo = -3.4, hi = 3.95
    while (Math.abs(fn(lo)) > 9) lo += 0.01
    while (Math.abs(fn(hi)) > 9) hi -= 0.01
    return F.axes + F.curve(fn, lo, hi, c) + roots.map(([r, l]) => dot(F.X(r), F.Y(0)) + lbl(F.X(r), F.Y(0) + 15, l, col.gold, 'middle')).join('') +
      dot(F.X(0), F.Y(yint), col.green) + lbl(F.X(0) + 6, F.Y(yint) - 5, String(yint), col.green) +
      text(ox + 80, 205, title, { size: 10.5, weight: 700, color: c }) + text(ox + 80, 220, sub, { size: 10 })
  }
  return svg(600, 230, [
    panel(10, x => (x - 1) * (x + 2) * (x - 3), [[-2, '−2'], [1, '1'], [3, '3']], 6, 'y = (x − 1)(x + 2)(x − 3)', 'three roots, positive x³', col.blue),
    panel(215, x => x * x * (x - 3), [[0, ''], [3, '3']], 0, 'y = x²(x − 3)', 'touches at the repeated root 0', col.purple),
    panel(420, x => (2 - x) * (x + 1) * (x + 1), [[-1, '−1'], [2, '2']], 2, 'y = (2 − x)(x + 1)²', 'negative x³: starts high', col.rose)
  ].join(''))
})()

const transformSvg = (() => {
  const F = frame(30, 15, 280, 240, -3, 6, -6, 7)
  const fn = (x: number) => x * x - 4 * x
  return svg(560, 270, [
    F.axes, F.curve(clip(fn, -6, 7), -1.2, 5.2, col.blue), F.curve(clip(x => fn(x + 2), -6, 7), -3, 3.2, col.purple, '6 4'), F.curve(clip(x => -fn(x), -6, 7), -1.2, 5.2, col.green, '3 3'),
    dot(F.X(2), F.Y(-4)), lbl(F.X(2) + 6, F.Y(-4) + 14, '(2, −4)', col.gold), dot(F.X(0), F.Y(-4), col.purple), lbl(F.X(0) - 6, F.Y(-4) + 14, '(0, −4)', col.purple, 'end'), dot(F.X(2), F.Y(4), col.green), lbl(F.X(2) + 6, F.Y(4) - 6, '(2, 4)', col.green),
    lbl(340, 40, 'y = f(x) = x² − 4x', col.blue), lbl(340, 60, 'y = f(x + 2): 2 left', col.purple), lbl(340, 80, 'y = −f(x): reflect in x-axis', col.green),
    lbl(340, 116, 'Inside the bracket (x): acts on x,'), lbl(340, 132, 'the opposite way to what you expect.'), lbl(340, 152, 'Outside f( ): acts on y,'), lbl(340, 168, 'the way you expect.')
  ].join(''))
})()

const reciprocalSvg = (() => {
  const F = frame(30, 15, 260, 240, -3, 7, -3, 9)
  const fn = (x: number) => 1 / (x - 2) + 3
  return svg(540, 270, [
    F.axes, F.curve(clip(fn, -3, 9), -3, 1.82, col.blue), F.curve(clip(fn, -3, 9), 2.17, 7, col.blue),
    line(F.X(2), F.Y(-3), F.X(2), F.Y(9), { dash: '5 4', color: col.rose }), line(F.X(-3), F.Y(3), F.X(7), F.Y(3), { dash: '5 4', color: col.rose }),
    lbl(F.X(2) + 5, F.Y(8.5), 'x = 2', col.rose), lbl(F.X(6.2), F.Y(3) - 6, 'y = 3', col.rose),
    dot(F.X(0), F.Y(2.5)), lbl(F.X(0) + 6, F.Y(2.5) + 14, '(0, 2.5)', col.gold), dot(F.X(5 / 3), F.Y(0)), lbl(F.X(5 / 3) - 4, F.Y(0) + 16, '(5/3, 0)', col.gold, 'end'),
    lbl(320, 50, 'y = 1/(x − 2) + 3', col.blue), lbl(320, 76, 'y = 1/x moved 2 right and 3 up,'), lbl(320, 92, 'so the asymptotes move too:'), lbl(320, 108, 'x = 0 → x = 2, y = 0 → y = 3', col.rose),
    lbl(320, 140, 'The curve never meets an asymptote:'), lbl(320, 156, '1/(x − 2) can never equal 0, and'), lbl(320, 172, 'x = 2 would mean dividing by 0.')
  ].join(''))
})()

const linesSvg = (() => {
  const F = frame(30, 15, 250, 240, -2, 12, -3, 11)
  return svg(540, 270, [
    F.axes, F.curve(x => 2 * x - 5, 0.5, 7.5, col.blue), F.curve(x => (20 - x) / 2, 1, 12, col.purple),
    dot(F.X(2), F.Y(-1)), dot(F.X(6), F.Y(7)), dot(F.X(4), F.Y(3), col.green),
    lbl(F.X(2) + 6, F.Y(-1) + 4, 'A(2, −1)', col.gold), lbl(F.X(6) + 8, F.Y(7) - 6, 'B(6, 7)', col.gold), lbl(F.X(4) + 7, F.Y(3) + 4, 'M(4, 3)', col.green),
    `<path d="M${F.X(6) - 9} ${F.Y(7) + 4} l5 -10 l9 5" fill="none" stroke="currentColor" stroke-opacity=".7"/>`,
    lbl(320, 50, 'AB: y = 2x − 5 (gradient 2)', col.blue), lbl(320, 70, 'perpendicular at B: gradient −½', col.purple), lbl(320, 86, 'x + 2y − 20 = 0', col.purple),
    lbl(320, 120, 'm₁ × m₂ = 2 × (−½) = −1'), lbl(320, 146, 'AB = √(4² + 8²) = √80 = 4√5'), lbl(320, 166, 'midpoint M = ((2+6)/2, (−1+7)/2)', col.green)
  ].join(''))
})()

const circleSvg = (() => {
  const F = frame(30, 15, 250, 240, -4, 10, -9, 5)
  return svg(560, 270, [
    F.axes, F.circ(3, -2, 5), dot(F.X(3), F.Y(-2), col.purple), lbl(F.X(3) + 6, F.Y(-2) + 14, 'C(3, −2)', col.purple),
    line(F.X(3), F.Y(-2), F.X(6), F.Y(2), { color: col.purple, width: 1.8 }), F.curve(x => (26 - 3 * x) / 4, 2, 10, col.gold),
    dot(F.X(6), F.Y(2)), lbl(F.X(6) + 8, F.Y(2) - 8, 'P(6, 2)', col.gold),
    line(F.X(-1), F.Y(-5), F.X(6), F.Y(2), { color: col.green, width: 1.6, dash: '5 3' }), dot(F.X(-1), F.Y(-5), col.green), lbl(F.X(-1) - 6, F.Y(-5) + 4, '(−1, −5)', col.green, 'end'),
    lbl(310, 40, '(x − 3)² + (y + 2)² = 25', col.blue), lbl(310, 60, 'radius CP: gradient 4/3', col.purple), lbl(310, 80, 'tangent at P: gradient −3/4', col.gold), lbl(310, 96, '3x + 4y − 26 = 0', col.gold),
    lbl(310, 130, 'Tangent ⊥ radius at the point of contact.'), lbl(310, 156, 'Chord from y = x − 4 (green):', col.green), lbl(310, 172, 'its perpendicular bisector passes', col.green), lbl(310, 188, 'through the centre.', col.green)
  ].join(''))
})()

export const mathsPure1bLessons: Lesson[] = [
  {
    id: 'l-mrev-graphs', topicId: T4, subject: 'maths', title: 'Graphs and transformations: cubics, quartics, reciprocals and transforming f(x)', minutes: 90, mode: 'revise',
    intro: 'How to sketch cubic, quartic and reciprocal graphs from their equations, how to use graphs to count solutions, and the six transformations of y = f(x) with exactly what each does to points and asymptotes, and why the ones inside the bracket work "backwards".',
    blocks: [
      spec(
        'Understand and use graphs of functions; sketch curves defined by simple equations including polynomials, y = a/x and y = a/x² (including their vertical and horizontal asymptotes) (Pure 2.7)',
        'Interpret algebraic solution of equations graphically; use intersection points of graphs to solve equations (Pure 2.7)',
        'Understand and use proportional relationships and their graphs (Pure 2.7)',
        'Understand the effect of simple transformations on the graph of y = f(x), including sketching associated graphs: y = af(x), y = f(x) + a, y = f(x + a), y = f(ax) (Pure 2.9)'
      ),
      keyterms([
        ['Root', 'An x-value where the graph meets the x-axis.'],
        ['Repeated root', 'A root from a squared factor: the graph touches the axis there instead of crossing.'],
        ['Asymptote', 'A line the curve approaches but never reaches.'],
        ['Translation', 'A shift with no change of shape, described by a vector (a, b).'],
        ['Stretch', 'Scaling parallel to one axis by a scale factor.']
      ]),
      prior(['Where does y = (x − 2)(x + 5) cross the x-axis?', 'x = 2 and x = −5'], ['What is the y-intercept of y = (x − 1)(x + 2)(x − 3)?', 'Put x = 0: (−1)(2)(−3) = 6'], ['What is 1/x when x is very large?', 'Close to 0']),

      h('Skill 1: sketching cubics and quartics'),
      p('From factorised form you can read everything you need: **roots** (set each factor to zero), the **y-intercept** (put x = 0), and the **shape** from the sign of the highest power. For large positive x, a positive x³ term makes y large and positive, so the graph goes up to the right; a negative x³ term sends it down to the right.'),
      diagram(cubicPanels, 'Three cubics. A single factor gives a crossing point; a squared factor gives a point where the curve touches the axis; a negative leading term flips the end behaviour.'),
      table(['Feature', 'How to find it', 'Why'], [
        ['Roots', 'Set each bracket to 0', 'A product is 0 only if a factor is 0'],
        ['Touch or cross?', 'Squared factor (x − a)²: touch. Single factor: cross', '(x − a)² never changes sign, so y keeps the same sign either side of a'],
        ['y-intercept', 'x = 0', 'Every point on the y-axis has x = 0'],
        ['End behaviour', 'Sign of the term with the highest power', 'For large |x| that term dominates all the others']
      ]),
      ex('Example 1.1', 'Sketch y = (2 − x)(x + 1)², showing where the curve meets the axes.',
        ['Roots: 2 − x = 0 gives x = 2 (crosses); (x + 1)² = 0 gives x = −1 (touches, repeated)', 'y-intercept: (2)(1)² = 2', 'Highest power: (−x)(x²) = −x³, so it comes down from the top left and goes to the bottom right', 'Between −1 and 2 it must rise from the touch point to above the axis (passing through (0, 2)) then come back down to cross at 2'],
        'A negative cubic touching the x-axis at (−1, 0), crossing at (2, 0), y-intercept (0, 2)'),
      p('**Quartics** work the same way: y = x²(x − 2)(x + 3) has a positive x⁴ term, so both ends go up; it touches at 0 and crosses at 2 and −3.'),

      h('Skill 2: reciprocal graphs'),
      p('y = k/x has asymptotes x = 0 and y = 0. If k > 0 it sits in the first and third quadrants; if k < 0, in the second and fourth. y = k/x² has the same asymptotes but is positive on both sides when k > 0 (x² is always positive).'),
      tip('Why x = 0 is an asymptote: you cannot divide by zero, and as x gets close to 0, k/x gets huge. Why y = 0: as x gets large, k/x gets close to 0 but never reaches it.'),

      h('Skill 3: using graphs to count and solve'),
      p('The solutions of f(x) = g(x) are the x-coordinates where y = f(x) and y = g(x) cross. So the **number of intersections = the number of real solutions**. This is often easier than solving.'),
      ex('Example 3.1', 'On the same axes sketch y = x(x − 2) and y = 2/x. Hence state the number of real solutions of x²(x − 2) = 2.',
        ['x(x − 2) = 2/x rearranges (multiply by x) to x²(x − 2) = 2, so the solutions of the cubic are the intersections', 'y = x(x − 2) is a ∪ parabola through 0 and 2', 'y = 2/x is in quadrants 1 and 3', 'In quadrant 1 the parabola (rising after x = 2) crosses the curve once; in quadrant 3 the parabola is positive for x < 0 while 2/x is negative, so no crossing', 'Why multiplying by x is safe here: x = 0 is not a solution of either form'],
        'One real solution'),

      h('Skill 4: the six transformations'),
      table(['Transformation', 'Effect on the graph', 'Point (p, q) becomes'], [
        ['y = f(x) + a', 'Translation by (0, a): up a', '(p, q + a)'],
        ['y = f(x + a)', 'Translation by (−a, 0): LEFT a', '(p − a, q)'],
        ['y = af(x)', 'Stretch parallel to the y-axis, scale factor a', '(p, aq)'],
        ['y = f(ax)', 'Stretch parallel to the x-axis, scale factor 1/a', '(p/a, q)'],
        ['y = −f(x)', 'Reflection in the x-axis', '(p, −q)'],
        ['y = f(−x)', 'Reflection in the y-axis', '(−p, q)']
      ]),
      p('**Why changes inside the bracket go "backwards":** for y = f(x + 2), the graph reaches the value f(2) when x + 2 = 2, i.e. at x = 0, which is 2 to the **left** of where f reached it. Likewise y = f(2x) reaches f(4) at x = 2: everything happens at half the x, a squash by factor ½. Changes outside act on the output y directly, so they do what they say.'),
      diagram(transformSvg, 'f(x) = x² − 4x with minimum (2, −4). f(x + 2) moves it 2 left to (0, −4); −f(x) reflects it to a maximum at (2, 4).'),
      ex('Example 4.1', 'f(x) = x² − 4x has a minimum at (2, −4). Give the turning point of (a) y = f(x) − 1 (b) y = 3f(x) (c) y = f(2x) (d) y = f(−x).',
        ['(a) Down 1: (2, −5)', '(b) y-values ×3: (2, −12)', '(c) x-values ÷2: (1, −4)', '(d) x-values change sign: (−2, −4)', 'Check (c): f(2x) = 4x² − 8x = 4(x − 1)² − 4, minimum (1, −4) ✓'],
        '(2, −5), (2, −12), (1, −4), (−2, −4)'),
      ex('Example 4.2: transforming a reciprocal', 'Sketch y = 1/(x − 2) + 3, giving the asymptotes and the points where it meets the axes.',
        ['This is y = 1/x translated by (2, 3)', 'Asymptotes move with the graph: x = 2 and y = 3', 'y-intercept: x = 0 gives −½ + 3 = 5/2', 'x-intercept: 1/(x − 2) = −3, so x − 2 = −1/3, x = 5/3'],
        'Asymptotes x = 2, y = 3; crosses the axes at (0, 2.5) and (5/3, 0)'),
      diagram(reciprocalSvg, 'y = 1/(x − 2) + 3. The asymptotes are translated along with the curve.'),
      watch('Transforming a graph transforms its asymptotes too. y = f(x) + 3 moves a horizontal asymptote y = 0 up to y = 3, but leaves a vertical asymptote alone. Exam questions almost always ask for the new asymptotes.'),
      exercise('Exercise A · Sketching and transformations', [
        q('Sketch y = x(x + 3)(x − 2), labelling the intercepts.', 'Positive cubic through (−3, 0), (0, 0), (2, 0)'),
        q('Sketch y = (x − 1)²(x + 2).', 'Positive cubic, crosses at (−2, 0), touches at (1, 0), y-intercept (0, 2)'),
        q('Sketch y = −3/x and y = 4/x² on separate axes.', '−3/x in quadrants 2 and 4; 4/x² above the x-axis on both sides; asymptotes x = 0, y = 0 for both'),
        q('The point (4, −2) lies on y = f(x). Find its image on (a) y = f(x − 3) (b) y = 2f(x) (c) y = f(½x) (d) y = −f(x) + 1.', ['(7, −2)', '(4, −4)', '(8, −2)', '(4, 3)']),
        q('Describe the transformation from y = x² to y = (x + 5)² − 2.', 'Translation by the vector (−5, −2)', undefined, 'P'),
        q('State the asymptotes of y = 2/(x + 1) − 4.', 'x = −1 and y = −4', undefined, 'P'),
        q('Sketch y = x² and y = 1/x on the same axes and hence state the number of real solutions of x³ = 1. Explain why.', 'One intersection (at (1, 1)) so one real solution: x² = 1/x ⟺ x³ = 1 (x ≠ 0)', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('f(x) = (x − 2)²(x + 1).\n(a) Sketch y = f(x), showing the coordinates of the points where the curve meets the axes. [3]\n(b) Sketch y = f(x + 2), showing the coordinates of the points where the curve meets the axes. [3]', 6,
        ['(a) Positive cubic shape (B1)', '(a) Touches at (2, 0), crosses at (−1, 0) (B1)', '(a) y-intercept (0, 4) (B1)', '(b) Same shape translated 2 left (B1)', '(b) Touches at (0, 0), crosses at (−3, 0) (B1)', '(b) y-intercept is (0, 0) since f(2) = 0 (B1)'],
        'For a translation left, the new y-intercept is f(2), not "4 moved".',
        ['Roots: 2 (repeated, touch) and −1 (cross); f(0) = (−2)²(1) = 4', 'f(x + 2): all x-coordinates decrease by 2: touches at 0, crosses at −3', 'New y-intercept: f(0 + 2) = 0, so the curve passes through the origin (touching)']),
      exam('The curve C has equation y = 3/x and the line l has equation y = 2x − 5.\n(a) Sketch C and l on the same axes. [3]\n(b) Find the coordinates of the points of intersection of C and l. [4]', 7,
        ['(a) Reciprocal curve in quadrants 1 and 3 (B1)', '(a) Line with positive gradient, y-intercept −5 (B1)', '(a) Two intersections shown (B1)', '(b) 3/x = 2x − 5 → 2x² − 5x − 3 = 0 (M1 A1)', '(b) x = 3, x = −½ (A1)', '(b) (3, 1) and (−½, −6) (A1)'],
        undefined,
        ['Multiply by x: 3 = 2x² − 5x', '2x² − 5x − 3 = 0 → (2x + 1)(x − 3) = 0', 'x = 3: y = 1. x = −½: y = −6']),
      exercise('Mixed exercise · whole topic', [
        q('Sketch y = x²(3 − x).', 'Negative cubic, touches at the origin, crosses at (3, 0)'),
        q('Given y = f(x) has a maximum at (−1, 6), give the maximum of y = ½f(x + 3).', '(−4, 3)'),
        q('Find the equation of the curve after y = x³ − 2x is translated by (0, 4) then reflected in the y-axis.', 'y = −x³ + 2x + 4'),
        q('y = k/x passes through (2, −3). Find k and sketch the curve.', 'k = −6; quadrants 2 and 4', undefined, 'P'),
        q('Find the range of k for which y = x(x − 4) and y = k meet twice.', 'Minimum of x² − 4x is −4, so k > −4', undefined, 'E')
      ]),
      stretch('Stretch: combining transformations in the right order', [
        p('For y = 2f(x − 1) + 3, apply the bracket change first (1 right), then the stretch (×2 in y), then the translation (+3). Order matters for the y-changes: doing +3 before ×2 would give 2(f + 3) = 2f + 6. Read it like BIDMAS from the inside out.')
      ]),
      link('PMT\'s Pure Year 1 chapter 4 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['Roots from factors; squared factor touches, single crosses; y-intercept at x = 0', 'Highest-power sign gives end behaviour', 'k/x and k/x²: asymptotes x = 0, y = 0', 'Number of intersections = number of real solutions', 'f(x) + a up; f(x + a) LEFT; af(x) y × a; f(ax) x ÷ a; −f(x) reflect in x-axis; f(−x) reflect in y-axis', 'Asymptotes move with the graph'],
    checks: [mcq('lc-mgr-1', T4, 2, 'The graph of y = f(x − 3) is the graph of y = f(x)…', ['translated 3 units right', 'translated 3 units left', 'translated 3 units down', 'stretched by factor 3'], 'Inside the bracket acts the opposite way.')],
    quiz: [
      mcq('lq-mgr-1', T4, 1, 'At a repeated root, the graph…', ['touches the x-axis', 'crosses the x-axis', 'has an asymptote', 'meets the y-axis'], 'The squared factor does not change sign.'),
      mcq('lq-mgr-2', T4, 2, 'Point (6, 2) on y = f(x) maps to which point on y = f(3x)?', ['(2, 2)', '(18, 2)', '(6, 6)', '(6, 2/3)'], 'x-values divide by 3.'),
      mcq('lq-mgr-3', T4, 2, 'The asymptotes of y = 1/(x + 4) − 1 are…', ['x = −4, y = −1', 'x = 4, y = −1', 'x = −4, y = 1', 'x = 1, y = −4'], 'Translation by (−4, −1).'),
      num('lq-mgr-4', T4, 2, 'What is the y-intercept of y = (x + 2)(x − 1)(x − 5)?', 10, 0, '(2)(−1)(−5) = 10.'),
      short('lq-mgr-5', T4, 2, 'Describe fully the transformation that maps y = f(x) to y = f(−x) and give the image of (3, −1).', ['Reflection in the y-axis', '(−3, −1)'], 'x changes sign.', 2)
    ]
  },

  {
    id: 'l-mrev-lines', topicId: T5, subject: 'maths', title: 'Straight line graphs: gradients, equations, parallel and perpendicular lines, distance and modelling', minutes: 75, mode: 'revise',
    intro: 'The coordinate geometry of straight lines: gradient, the forms of a line\'s equation and when to use each, parallel and perpendicular lines (and why perpendicular gradients multiply to −1), distance and midpoint, areas of triangles, and linear models.',
    blocks: [
      spec(
        'Understand and use the equation of a straight line, including the forms y − y₁ = m(x − x₁) and ax + by + c = 0 (Pure 3.1)',
        'Gradient conditions for two straight lines to be parallel or perpendicular (Pure 3.1)',
        'Be able to use straight line models in a variety of contexts (Pure 3.1)'
      ),
      keyterms([
        ['Gradient m', 'Change in y ÷ change in x between any two points on the line.'],
        ['Point-gradient form', 'y − y₁ = m(x − x₁): the line through (x₁, y₁) with gradient m.'],
        ['General form', 'ax + by + c = 0, usually with a, b, c integers.'],
        ['Perpendicular', 'At right angles: gradients multiply to −1.'],
        ['Perpendicular bisector', 'The line at right angles to a segment through its midpoint.']
      ]),
      prior(['Gradient of the line through (1, 3) and (4, 9)?', '6/3 = 2'], ['Gradient and y-intercept of 2y = 6x − 4?', 'y = 3x − 2: gradient 3, intercept −2'], ['Pythagoras: hypotenuse with sides 5 and 12?', '13']),

      h('Skill 1: gradient and the equation of a line'),
      f('m = (y₂ − y₁)/(x₂ − x₁)     y − y₁ = m(x − x₁)', 'Gradient and point-gradient form'),
      p('**Why y − y₁ = m(x − x₁) works:** for any point (x, y) on the line, the gradient from (x₁, y₁) to (x, y) is m, so (y − y₁)/(x − x₁) = m. Multiply up. It saves finding c separately.'),
      ex('Example 1.1', 'Find the equation of the line through A(2, −1) and B(6, 7) in the forms y = mx + c and ax + by + c = 0.',
        ['m = (7 − (−1))/(6 − 2) = 8/4 = 2', 'y − (−1) = 2(x − 2), so y + 1 = 2x − 4', 'y = 2x − 5', 'General form (integers, x term usually positive): 2x − y − 5 = 0'],
        'y = 2x − 5; 2x − y − 5 = 0'),
      mistake('Mixing up the order of subtraction: (7 − (−1))/(2 − 6) gives the wrong sign. Subtract both coordinates in the same order.'),

      h('Skill 2: parallel and perpendicular lines'),
      p('Parallel lines have the **same gradient**. Perpendicular lines have gradients with **m₁ × m₂ = −1**, i.e. m₂ = −1/m₁ (negative reciprocal).'),
      p('**Why −1?** Rotate a line of gradient m (going 1 across and m up) through 90°: the step "1 across, m up" becomes "m back, 1 up", i.e. across −m, up 1. Its gradient is 1/(−m) = −1/m.'),
      ex('Example 2.1', 'Find the line perpendicular to AB (from Example 1.1) that passes through B(6, 7).',
        ['Gradient of AB is 2, so the perpendicular gradient is −½', 'y − 7 = −½(x − 6)', 'Multiply by 2: 2y − 14 = −x + 6', 'x + 2y − 20 = 0'],
        'x + 2y − 20 = 0'),
      diagram(linesSvg, 'AB and the perpendicular line through B, with the midpoint and length of AB.'),

      h('Skill 3: distance, midpoint and perpendicular bisectors'),
      f('distance = √((x₂ − x₁)² + (y₂ − y₁)²)     midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)', 'Pythagoras and averages'),
      ex('Example 3.1', 'Find the perpendicular bisector of A(1, 2) and B(5, 8).',
        ['Midpoint: (3, 5)', 'Gradient AB = 6/4 = 3/2, so the perpendicular gradient is −2/3', 'y − 5 = −⅔(x − 3)', '×3: 3y − 15 = −2x + 6, so 2x + 3y − 21 = 0', 'Why it matters: every point on it is equally far from A and B; it is how you find the centre of a circle through two points'],
        '2x + 3y − 21 = 0'),
      ex('Example 3.2: area of a triangle', 'The line 3x + 4y = 24 meets the axes at P and Q. Find the area of triangle OPQ.',
        ['y = 0: x = 8, so P(8, 0)', 'x = 0: y = 6, so Q(0, 6)', 'The triangle is right-angled at O: area = ½ × 8 × 6', 'Also PQ = √(64 + 36) = 10'],
        '24 square units'),
      exercise('Exercise A · Lines', [
        q('Find the equation of the line through (−3, 4) with gradient −⅔, in the form ax + by + c = 0.', '2x + 3y − 6 = 0'),
        q('Are 2x − 3y = 5 and 6x + 4y = 1 perpendicular? Show your reasoning.', 'Gradients 2/3 and −3/2; product −1, so yes'),
        q('Find the distance between (−1, 3) and (5, −5).', '10'),
        q('Find where 2x + 3y − 21 = 0 meets 3x + 4y − 24 = 0.', '(−12, 15)'),
        q('A(0, 4), B(6, 0), C(8, 3). Show that ABC is right-angled and find its area.', 'm_AB = −2/3, m_BC = 3/2, product −1 so right angle at B. AB = √52, BC = √13, area = ½√52√13 = 13', undefined, 'P'),
        q('The line l passes through (2, 5) and is parallel to y = 4x − 1. Find where l meets the x-axis.', 'y = 4x − 3, meets at (¾, 0)', undefined, 'P'),
        q('Find the point on y = 2x + 1 closest to (6, 3).', 'Perpendicular through (6, 3): y = −½x + 6; meet at x = 2, (2, 5)', undefined, 'E')
      ]),

      h('Skill 4: linear models'),
      p('A straight line models a quantity that changes at a **constant rate**. The gradient is the rate (units of y per unit of x); the y-intercept is the starting value. Always interpret both in context, and say when the model breaks down.'),
      ex('Example 4.1', 'A plumber charges £45 for a 1-hour job and £105 for a 3-hour job. Assuming a linear model C = a + bt, find a and b, interpret them, and give one limitation.',
        ['Gradient b = (105 − 45)/(3 − 1) = 30', 'a = 45 − 30 × 1 = 15', 'b: £30 per hour of work; a: a fixed call-out charge of £15', 'Limitation: real charges may be rounded up to the half hour, or include materials, so the line is only an approximation'],
        'C = 15 + 30t'),
      tip('"Interpret the gradient" needs units and context: "the cost increases by £30 for each extra hour", not just "30 is the gradient".'),

      h('Exam questions'),
      exam('The line l₁ passes through A(−2, 5) and B(4, −4).\n(a) Find the equation of l₁ in the form ax + by + c = 0, where a, b and c are integers. [3]\n(b) The line l₂ is perpendicular to l₁ and passes through the origin. Find the coordinates of the point where l₁ and l₂ meet. [4]', 7,
        ['(a) m = −9/6 = −3/2 (M1)', '(a) y − 5 = −3/2(x + 2) (M1)', '(a) 3x + 2y − 4 = 0 (A1)', '(b) l₂: y = ⅔x (M1 A1)', '(b) 3x + 4x/3 − 4 = 0 → x = 12/13 (M1)', '(b) (12/13, 8/13) (A1)'],
        undefined,
        ['m = (−4 − 5)/(4 + 2) = −3/2', 'y − 5 = −3/2(x + 2) → 2y − 10 = −3x − 6 → 3x + 2y − 4 = 0', 'Perpendicular gradient 2/3 through O: y = 2x/3', 'Substitute: 3x + 4x/3 = 4 → 13x/3 = 4 → x = 12/13, y = 8/13']),
      exercise('Mixed exercise · whole topic', [
        q('Find the gradient of the line 5x − 2y + 7 = 0.', '5/2'),
        q('The points (k, 3) and (5, k + 4) lie on a line of gradient 2. Find k.', '(k + 1)/(5 − k) = 2 → k = 3'),
        q('Show that (1, 1), (4, 3) and (10, 7) are collinear.', 'Gradients 2/3 and 4/6 = 2/3 with a common point', undefined, 'P'),
        q('A(1, 3) and C(7, 5) are opposite vertices of a square ABCD. Find B and D.', 'Midpoint (4, 4); half-diagonal (3, 1) rotated 90° gives (−1, 3): B and D are (3, 7) and (5, 1)', undefined, 'E')
      ]),
      stretch('Stretch: distance from a point to a line', [
        p('The shortest distance from (x₀, y₀) to ax + by + c = 0 is |ax₀ + by₀ + c|/√(a² + b²). You can derive it by finding the foot of the perpendicular, as in the last question of Exercise A. It is not on the Edexcel formula sheet, so derive it rather than quote it.')
      ]),
      link('PMT\'s Pure Year 1 chapter 5 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['m = Δy/Δx; y − y₁ = m(x − x₁); ax + by + c = 0 with integers', 'Parallel: equal gradients. Perpendicular: m₁m₂ = −1', 'Distance by Pythagoras; midpoint by averaging', 'Perpendicular bisector: through the midpoint, perpendicular gradient', 'Linear models: gradient = rate (with units), intercept = starting value'],
    checks: [mcq('lc-mli-1', T5, 1, 'A line perpendicular to y = −4x + 1 has gradient…', ['1/4', '−1/4', '4', '−4'], 'Negative reciprocal of −4.')],
    quiz: [
      mcq('lq-mli-1', T5, 1, 'Gradient of the line through (2, 7) and (5, 1)?', ['−2', '2', '−1/2', '6'], '(1 − 7)/(5 − 2) = −2.'),
      num('lq-mli-2', T5, 2, 'Find the distance between (1, −2) and (7, 6).', 10, 0, '√(36 + 64) = 10.'),
      mcq('lq-mli-3', T5, 2, 'Which line is parallel to 3x + 2y = 5?', ['6x + 4y = 1', '2x + 3y = 5', '3x − 2y = 5', '2x − 3y = 1'], 'Same gradient −3/2.'),
      short('lq-mli-4', T5, 3, 'Find the perpendicular bisector of (0, 0) and (4, 6) in the form ax + by + c = 0.', ['Midpoint (2, 3)', 'Gradient of segment 3/2, perpendicular −2/3', '2x + 3y − 13 = 0'], 'Midpoint and negative reciprocal.', 3)
    ]
  },

  {
    id: 'l-mrev-circles', topicId: T6, subject: 'maths', title: 'Circles: equations, tangents, chords and intersections', minutes: 90, mode: 'revise',
    intro: 'The equation of a circle and how to find its centre and radius by completing the square, the three circle theorems Edexcel uses (tangent ⊥ radius, perpendicular from the centre bisects a chord, angle in a semicircle), intersections of lines and circles, tangents, and circles through three points.',
    blocks: [
      spec(
        'Coordinate geometry in the (x, y) plane: understand and use the coordinate geometry of the circle including using the equation of a circle in the form (x − a)² + (y − b)² = r² (Pure 3.2)',
        'Completing the square to find the centre and radius of a circle (Pure 3.2)',
        'Use of the following properties: the angle in a semicircle is a right angle; the perpendicular from the centre to a chord bisects the chord; the radius of a circle at a given point on its circumference is perpendicular to the tangent to the circle at that point (Pure 3.2)'
      ),
      keyterms([
        ['Circle', 'All points a fixed distance r (the radius) from a fixed point (the centre).'],
        ['Chord', 'A line segment joining two points on the circle.'],
        ['Tangent', 'A line that touches the circle at exactly one point.'],
        ['Circumcircle', 'The circle through all three vertices of a triangle.']
      ]),
      prior(['Complete the square: x² − 6x', '(x − 3)² − 9'], ['Distance from (1, 2) to (4, 6)?', '5'], ['Perpendicular gradient to 4/3?', '−3/4']),

      h('Skill 1: the equation of a circle, and why'),
      f('(x − a)² + (y − b)² = r²', 'Centre (a, b), radius r'),
      p('**Why:** a point (x, y) is on the circle exactly when its distance from the centre (a, b) is r. By Pythagoras that distance is √((x − a)² + (y − b)²). Set it equal to r and square.'),
      ex('Example 1.1: finding centre and radius', 'Find the centre and radius of x² + y² − 6x + 4y − 12 = 0.',
        ['Group the x and y terms: (x² − 6x) + (y² + 4y) = 12', 'Complete each square: (x − 3)² − 9 + (y + 2)² − 4 = 12', '(x − 3)² + (y + 2)² = 25', 'Read off: centre (3, −2), radius √25 = 5', 'Why the signs flip: (x − 3) is zero at x = 3, so the centre has x = 3'],
        'Centre (3, −2), radius 5'),
      ex('Example 1.2: when is it a circle?', 'x² + y² − 4x + 6y + k = 0 is a circle. Find the range of k.',
        ['Complete the square: (x − 2)² + (y + 3)² = 13 − k', 'r² must be positive', '13 − k > 0'],
        'k < 13'),

      h('Skill 2: the circle theorems in coordinates'),
      table(['Theorem', 'How it is used'], [
        ['Tangent ⊥ radius at the point of contact', 'Tangent gradient = −1 ÷ (gradient of the radius to that point)'],
        ['The perpendicular from the centre to a chord bisects it', 'The perpendicular bisector of any chord passes through the centre'],
        ['Angle in a semicircle is 90°', 'If angle ABC = 90° with A, B, C on a circle, then AC is a diameter (centre at its midpoint)']
      ]),
      ex('Example 2.1: a tangent', 'Find the tangent to (x − 3)² + (y + 2)² = 25 at P(6, 2).',
        ['Check P is on the circle: 9 + 16 = 25 ✓', 'Radius from C(3, −2) to P(6, 2): gradient (2 + 2)/(6 − 3) = 4/3', 'Tangent is perpendicular: gradient −3/4', 'y − 2 = −¾(x − 6) → 4y − 8 = −3x + 18', '3x + 4y − 26 = 0'],
        '3x + 4y − 26 = 0'),
      diagram(circleSvg, 'The circle (x − 3)² + (y + 2)² = 25 with the tangent at P(6, 2), and the chord cut off by the line y = x − 4.'),

      h('Skill 3: lines meeting circles'),
      p('Substitute the line into the circle to get a quadratic. Its discriminant tells you how the line and circle meet: > 0 two points (a chord), = 0 one point (tangent), < 0 no points.'),
      ex('Example 3.1', 'Find where y = x − 4 meets (x − 3)² + (y + 2)² = 25, and the length of the chord.',
        ['Substitute y + 2 = x − 2: (x − 3)² + (x − 2)² = 25', 'x² − 6x + 9 + x² − 4x + 4 = 25 → 2x² − 10x − 12 = 0', 'x² − 5x − 6 = 0, (x − 6)(x + 1) = 0', 'x = 6, y = 2 and x = −1, y = −5', 'Chord length √(7² + 7²) = 7√2'],
        '(6, 2) and (−1, −5); chord length 7√2'),
      ex('Example 3.2: tangency condition', 'Find k so that y = x + k is a tangent to x² + y² = 8.',
        ['x² + (x + k)² = 8 → 2x² + 2kx + k² − 8 = 0', 'Tangent: discriminant = 0: 4k² − 8(k² − 8) = 0', '−4k² + 64 = 0', 'Check geometrically: the distance from O to the line should equal √8'],
        'k = 4 or k = −4'),

      h('Skill 4: circles through three points'),
      ex('Example 4.1: using the right angle', 'A(2, 0), B(8, 0) and C(2, 8). Show that angle BAC = 90° and find the equation of the circle through A, B and C.',
        ['AB is horizontal and AC is vertical, so angle BAC = 90°', 'Angle in a semicircle: BC must be a diameter', 'Centre = midpoint of BC = (5, 4)', 'Radius = ½BC = ½√(36 + 64) = 5', 'Check A: (2 − 5)² + (0 − 4)² = 9 + 16 = 25 ✓'],
        '(x − 5)² + (y − 4)² = 25'),
      p('**When there is no right angle:** find the perpendicular bisectors of two of the chords (e.g. AB and BC). Both pass through the centre, so the centre is where they meet. The radius is the distance from the centre to any of the points.'),
      exercise('Exercise A · Circles', [
        q('Write down the equation of the circle with centre (−1, 4) and radius 6.', '(x + 1)² + (y − 4)² = 36'),
        q('Find the centre and radius of x² + y² + 8x − 10y + 5 = 0.', '(x + 4)² + (y − 5)² = 36: centre (−4, 5), radius 6'),
        q('Show that (5, 1) lies on (x − 2)² + (y + 3)² = 25, and find the tangent there.', '9 + 16 = 25 ✓; radius gradient 4/3, tangent 3x + 4y − 19 = 0'),
        q('Find where the line y = 2x meets x² + y² − 10x = 0.', '5x² − 10x = 0: (0, 0) and (2, 4)'),
        q('The line y = 3x + c is a tangent to x² + y² = 10. Find c.', '10x² + 6cx + c² − 10 = 0, disc = 0: c = ±10', undefined, 'P'),
        q('Find the circle through (0, 0), (6, 0) and (0, 8).', 'Right angle at O, so (6, 0)–(0, 8) is a diameter: (x − 3)² + (y − 4)² = 25', undefined, 'P'),
        q('Find the length of the tangent from the point (10, 5) to the circle (x − 3)² + (y + 2)² = 25.', 'Distance to centre √(49 + 49) = √98; tangent length √(98 − 25) = √73 (tangent ⊥ radius, Pythagoras)', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('The circle C has equation x² + y² − 10x + 4y + 4 = 0.\n(a) Find the coordinates of the centre of C and the radius of C. [3]\n(b) The point P(9, 1) lies on C. Find an equation of the tangent to C at P, in the form ax + by + c = 0. [4]', 7,
        ['(a) (x − 5)² + (y + 2)² = 25 (M1)', '(a) Centre (5, −2) (A1)', '(a) Radius 5 (A1)', '(b) Gradient of radius = 3/4 (M1)', '(b) Tangent gradient −4/3 (M1)', '(b) y − 1 = −4/3(x − 9) (M1)', '(b) 4x + 3y − 39 = 0 (A1)'],
        undefined,
        ['(x − 5)² − 25 + (y + 2)² − 4 + 4 = 0 → (x − 5)² + (y + 2)² = 25', 'Check P: 16 + 9 = 25 ✓', 'Radius gradient (1 + 2)/(9 − 5) = 3/4; tangent gradient −4/3', '3y − 3 = −4x + 36 → 4x + 3y − 39 = 0']),
      exam('The line y = 2x + k meets the circle x² + y² = 5.\n(a) Show that 5x² + 4kx + k² − 5 = 0. [2]\n(b) Find the values of k for which the line is a tangent to the circle. [3]', 5,
        ['(a) x² + (2x + k)² = 5 (M1)', '(a) Expands to 5x² + 4kx + k² − 5 = 0 (A1*)', '(b) 16k² − 20(k² − 5) = 0 (M1)', '(b) −4k² + 100 = 0 (A1)', '(b) k = ±5 (A1)'],
        undefined,
        ['(2x + k)² = 4x² + 4kx + k²', 'Tangent ⟺ repeated root ⟺ b² − 4ac = 0', '16k² − 20k² + 100 = 0 → k² = 25']),
      exercise('Mixed exercise · whole topic', [
        q('Find the equation of the circle with diameter from (−2, 1) to (4, 9).', 'Centre (1, 5), radius 5: (x − 1)² + (y − 5)² = 25'),
        q('Is the point (7, 3) inside, on or outside (x − 3)² + (y − 1)² = 16?', '16 + 4 = 20 > 16: outside'),
        q('A chord of x² + y² = 25 lies on the line x = 3. Find its length.', 'y² = 16, y = ±4: length 8', undefined, 'P'),
        q('Find the circle through A(1, 1), B(7, 1) and C(5, 5).', 'Perpendicular bisector of AB: x = 4; of BC: midpoint (6, 3), gradient ½: y = ½x; centre (4, 2), r² = 10', undefined, 'E')
      ]),
      stretch('Stretch: two circles', [
        p('Two circles with centres d apart and radii r₁, r₂: if d > r₁ + r₂ they are separate; d = r₁ + r₂ they touch externally; |r₁ − r₂| < d < r₁ + r₂ they cross at two points; d = |r₁ − r₂| they touch internally; d < |r₁ − r₂| one is inside the other. Subtracting the two equations gives the line through their intersection points.')
      ]),
      link('PMT\'s Pure Year 1 chapter 6 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['(x − a)² + (y − b)² = r²: centre (a, b), radius r, from Pythagoras', 'Complete the square in x and y to find centre and radius; need r² > 0', 'Tangent ⊥ radius; perpendicular bisector of a chord passes through the centre; angle in a semicircle = 90°', 'Line meets circle: substitute, discriminant gives 2, 1 (tangent) or 0 points', 'Circle through 3 points: right angle → diameter, else intersect two perpendicular bisectors'],
    checks: [mcq('lc-mci-1', T6, 2, 'The centre and radius of (x + 2)² + (y − 5)² = 49 are…', ['(−2, 5), 7', '(2, −5), 7', '(−2, 5), 49', '(2, 5), 7'], 'Signs flip; r = √49.')],
    quiz: [
      mcq('lq-mci-1', T6, 2, 'The tangent to a circle at P is perpendicular to…', ['the radius to P', 'the x-axis', 'every chord', 'the diameter through the centre and the origin'], 'Tangent ⊥ radius.'),
      num('lq-mci-2', T6, 2, 'Radius of x² + y² − 6x + 8y = 0?', 5, 0, '(x − 3)² + (y + 4)² = 25.'),
      mcq('lq-mci-3', T6, 2, 'If angle ABC = 90° with A, B, C on a circle, then…', ['AC is a diameter', 'AB is a diameter', 'BC is a tangent', 'B is the centre'], 'Angle in a semicircle.'),
      short('lq-mci-4', T6, 3, 'Find the equation of the tangent to x² + y² = 25 at (3, 4).', ['Radius gradient 4/3', 'Tangent gradient −3/4', '3x + 4y = 25'], 'Perpendicular to the radius.', 3)
    ]
  }
]
