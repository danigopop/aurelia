import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'

// Pilot of the full-depth lesson format: every sub-skill gets its own section, explanation and worked examples,
// then exam questions with full worked solutions. Pearson Edexcel 9MA0 Pure 3.3 (parametric equations),
// 7.5 (parametric differentiation) and 8.x (area under a parametric curve).

const T = 'maths-pure2-8'

const parabolaSvg = `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif" font-size="10" fill="currentColor">
<line x1="40" y1="110" x2="300" y2="110" stroke="currentColor" stroke-opacity=".5"/><line x1="60" y1="10" x2="60" y2="210" stroke="currentColor" stroke-opacity=".5"/>
<text x="296" y="124">x</text><text x="66" y="18">y</text>
<path d="M60 110 Q 120 20 290 25" fill="none" stroke="#8fb3ff" stroke-width="2.5"/>
<path d="M60 110 Q 120 200 290 195" fill="none" stroke="#8fb3ff" stroke-width="2.5" stroke-dasharray="5 4" stroke-opacity=".6"/>
<path d="M150 47 l10 -4 l-4 9" fill="none" stroke="#ffd166" stroke-width="2"/>
<text x="170" y="40">t &gt; 0 (solid)</text><text x="170" y="185">t &lt; 0 (dashed)</text>
<circle cx="60" cy="110" r="3" fill="#ffd166"/><text x="66" y="104">t = 0</text>
</svg>`


const circleSvg = `<svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif" font-size="11" fill="currentColor">
<line x1="20" y1="115" x2="280" y2="115" stroke="currentColor" stroke-opacity=".45"/><line x1="150" y1="10" x2="150" y2="220" stroke="currentColor" stroke-opacity=".45"/>
<circle cx="150" cy="115" r="85" fill="none" stroke="#8fb3ff" stroke-width="2.5"/>
<line x1="150" y1="115" x2="210" y2="55" stroke="#ffd166" stroke-width="2"/>
<line x1="210" y1="55" x2="210" y2="115" stroke="#c4a0ff" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="210" cy="55" r="4" fill="#ffd166"/>
<path d="M175 115 A25 25 0 0 0 168 97" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="178" y="108">t</text>
<text x="214" y="48">(r cos t, r sin t)</text><text x="168" y="80" fill="#ffd166">r</text>
<text x="175" y="130" fill="#8fb3ff">x = r cos t</text><text x="216" y="92" fill="#c4a0ff">y = r sin t</text>
<text x="246" y="128">r</text><text x="154" y="26">r</text>
</svg>`

const areaSvg = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif" font-size="11" fill="currentColor">
<line x1="30" y1="180" x2="305" y2="180" stroke="currentColor" stroke-opacity=".45"/><line x1="40" y1="15" x2="40" y2="195" stroke="currentColor" stroke-opacity=".45"/>
<path d="M95 180 L95 115 C 140 85, 200 72, 260 64 L260 180 Z" fill="#8fb3ff" fill-opacity=".18"/>
<path d="M40 180 C 55 140, 75 125, 95 115 C 140 85, 200 72, 290 60" fill="none" stroke="#8fb3ff" stroke-width="2.5"/>
<line x1="95" y1="115" x2="95" y2="186" stroke="#ffd166" stroke-dasharray="4 3"/><line x1="260" y1="64" x2="260" y2="186" stroke="#ffd166" stroke-dasharray="4 3"/>
<text x="84" y="200">x = 1</text><text x="249" y="200">x = 4</text>
<text x="104" y="30" fill="#ffd166">x = 1 ↔ t = 1</text><text x="200" y="30" fill="#ffd166">x = 4 ↔ t = 2</text>
<text x="140" y="150">Area = ∫ y (dx/dt) dt</text><text x="298" y="193">x</text><text x="46" y="22">y</text>
</svg>`

export const mathsParametricLessons: Lesson[] = [
  {
    id: 'l-mrev-parametric', topicId: T, subject: 'maths', title: 'Parametric equations: every skill, exam standard', minutes: 120, mode: 'revise',
    intro: 'Everything Edexcel can ask about parametric curves, one skill at a time: plotting, converting to Cartesian form (including with trig identities), domain and range, sketching, intersections, differentiation, area and modelling. Each skill has worked examples from basic to exam level, and the lesson ends with full exam questions.',
    blocks: [
      spec(
        'Understand and use the parametric equations of curves, and convert between Cartesian and parametric forms (Pure 3.3)',
        'Use parametric equations in modelling in a variety of contexts (Pure 3.4)',
        'Find the domain and range of the Cartesian form from the parameter\'s domain',
        'Differentiate simple functions defined parametrically, including tangents and normals (Pure 7.5)',
        'Find the area under a curve given parametrically (Pure 8.x)'
      ),
      keyterms([
        ['Parameter', 'The third variable (usually t or θ) that both x and y are written in terms of.'],
        ['Parametric equations', 'A pair x = p(t), y = q(t) that together define a curve.'],
        ['Cartesian equation', 'An equation linking x and y directly, with no parameter.'],
        ['Domain of the curve', 'The set of possible x-values, which comes from the allowed values of t.'],
        ['Range of the curve', 'The set of possible y-values.']
      ]),

      prior(
        ['Make t the subject of x = 3t − 5.', 't = (x + 5)/3'],
        ['Solve t² − 5t + 6 = 0.', 't = 2 or t = 3'],
        ['Write cos 2θ in terms of sin θ only.', 'cos 2θ = 1 − 2 sin² θ'],
        ['Differentiate 4t³ − 2/t with respect to t.', '12t² + 2/t²'],
        ['Find the equation of the line through (2, −1) with gradient 3.', 'y = 3x − 7']
      ),
      p('If any of these felt shaky, revisit rearranging (Pure 2), trig identities (Pure 5.5) or differentiation (Pure 7) first. Everything below builds on them.'),

      h('Skill 1: what parametric equations are, and plotting them'),
      p('Instead of writing y directly in terms of x, we write **both** in terms of a third variable, the parameter t. Each value of t gives one point (x, y). As t changes, the point traces out the curve.\nParametric form is useful when a curve would be awkward in Cartesian form (circles, ellipses, loops), and in modelling, where t is often time: x and y give horizontal and vertical position at time t.'),
      ex('Example 1.1: plotting from a table', 'Sketch the curve x = t − 1, y = t² for −3 ≤ t ≤ 3.',
        ['Make a table of t, then calculate x and y for each.', 't = −3, −2, −1, 0, 1, 2, 3 gives x = −4, −3, −2, −1, 0, 1, 2 and y = 9, 4, 1, 0, 1, 4, 9.', 'Plot the points (−4, 9), (−3, 4), (−2, 1), (−1, 0), (0, 1), (1, 4), (2, 9) and join them smoothly.', 'The shape is a ∪-shaped parabola with its vertex at (−1, 0). It stops at the ends, because t is restricted.'],
        'A parabola from (−4, 9) to (2, 9) with vertex (−1, 0)'),
      ex('Example 1.2: does a point lie on the curve?', 'A curve has x = 2t + 1, y = t² − 3. Determine whether (5, 1) and (7, 5) lie on the curve.',
        ['Use the simpler equation to find t, then check it in the other.', '(5, 1): 2t + 1 = 5 gives t = 2. Then y = 4 − 3 = 1 ✓, so (5, 1) is on the curve.', '(7, 5): 2t + 1 = 7 gives t = 3. Then y = 9 − 3 = 6 ≠ 5, so (7, 5) is **not** on the curve.'],
        '(5, 1) lies on the curve; (7, 5) does not'),
      notation('The parameter is usually t, or θ when the equations involve trig. The allowed values are written after the equations, e.g. x = t − 1, y = t², −3 ≤ t ≤ 3. If no restriction is given, assume t can be any real number.'),
      tryIt(num('lpar-1', T, 1, 'A curve has x = 3t − 2, y = t³. Find the y-coordinate of the point where x = 4.', 8, 0.001, '3t − 2 = 4 gives t = 2, so y = 8.')),

      h('Skill 2: converting to Cartesian form by rearranging'),
      p('To eliminate t: **make t the subject of one equation** (usually the simpler one) and substitute into the other. Then simplify.'),
      ex('Example 2.1: linear in t', 'Find the Cartesian equation of x = 2t + 1, y = t² − 3.',
        ['From x: t = (x − 1)/2', 'Substitute: y = ((x − 1)/2)² − 3', 'Simplify: y = (x − 1)²/4 − 3'],
        'y = ¼(x − 1)² − 3'),
      ex('Example 2.2: rational parametric equations', 'Find the Cartesian equation of x = 1/(t + 2), y = t/(t + 2), t ≠ −2, in the form y = f(x).',
        ['From x: t + 2 = 1/x, so t = 1/x − 2', 'Notice y = t × 1/(t + 2) = t × x', 'y = (1/x − 2) × x = 1 − 2x'],
        'y = 1 − 2x (a straight line, with the point x = 0 missing)'),
      tip('Look for a shortcut before rearranging blindly. In Example 2.2, spotting that y = t × x made it a one-line job.'),
      tryIt(mcq('lpar-2', T, 2, 'Which is the Cartesian equation of x = t², y = 2t?', ['y² = 4x', 'y = 2x²', 'y = 4x', 'x² = 4y'], 't = y/2, so x = y²/4, giving y² = 4x.')),

      h('Skill 3: domain and range'),
      p('The parameter\'s restrictions decide which part of the Cartesian curve you actually get. Work out the possible x-values (the **domain** of f) and y-values (the **range**) **from the parametric equations**, not from the Cartesian form, which may hide restrictions.'),
      ex('Example 3.1: exponentials and logs', 'A curve has x = ln(t + 3), y = 1/(t + 5), t > −3. Find its Cartesian equation y = f(x), and state the domain and range of f.',
        ['From x: t + 3 = eˣ, so t = eˣ − 3', 'y = 1/(eˣ − 3 + 5) = 1/(eˣ + 2)', 'Domain: t > −3 means t + 3 takes every positive value, so x = ln(t + 3) takes every real value: x ∈ ℝ.', 'Range: t > −3 means t + 5 > 2, so 0 < 1/(t + 5) < ½.'],
        'f(x) = 1/(eˣ + 2), x ∈ ℝ, with range 0 < f(x) < ½'),
      mistake('Reading the domain off the Cartesian equation. y = 1 − 2x looks defined everywhere, but in Example 2.2, x = 1/(t + 2) can never be 0, so x ≠ 0.'),
      tryIt(short('lpar-3', T, 2, 'x = t² + 1, y = 3 − t for t ≥ 0. State the domain and range of the curve.', ['Domain: x ≥ 1 (since t² ≥ 0)', 'Range: y ≤ 3 (since −t ≤ 0)'], 'x = t² + 1 ≥ 1; y = 3 − t ≤ 3 when t ≥ 0.')),

      watch('When a question asks for the domain and range of the curve or of f, give them in terms of x and y (e.g. x > 0, 0 < y < ½), not in terms of t.'),
      exercise('Exercise A · Skills 1 to 3', [
        q('A curve has x = 2t, y = t² − 1. Find the point with', ['(−4, 3)', '(0, −1)', '(6, 8)'], ['t = −2', 't = 0', 't = 3']),
        q('Find a Cartesian equation for each curve.', ['y = (x − 3)²', 'y = 32/x', 'y = 3x² + 1, x ≥ 0', 'y = x² − 1, x > 0', 'y = e³ˣ'],
          ['x = t + 3, y = t²', 'x = 4t, y = 8/t, t ≠ 0', 'x = √t, y = 3t + 1, t ≥ 0', 'x = eᵗ, y = e²ᵗ − 1', 'x = ln t, y = t³, t > 0']),
        q('Does the point (3, 2) lie on the curve x = t² − 1, y = t + 1? Give a reason.', 'No. x = 3 needs t = ±2, which gives y = 3 or y = −1, never 2.'),
        q('The point (a, 4) lies on the curve x = t² − 3, y = 2t. Find a.', '2t = 4 gives t = 2, so a = 4 − 3 = 1.', undefined, 'P'),
        q('A curve has x = 2t − 1, y = 3/(t + 1), t > −1.', ['y = 6/(x + 3)', 'Domain x > −3; range y > 0'], ['Find a Cartesian equation in the form y = f(x).', 'State the domain and range of f.']),
        q('A curve has x = t² + 2t, y = t − 1, t ∈ ℝ.', ['x = y² + 4y + 3', 'x = (t + 1)² − 1 ≥ −1, so the least x is −1 (at t = −1, the point (−1, −2))'], ['Find a Cartesian equation in the form x = g(y).', 'Find the smallest value x can take.'], 'P'),
        q('The curve C has parametric equations x = 1/(t − 2), y = 3t/(t − 2), t > 2.', ['t = 2 + 1/x, so y = 3t × x = 3x(2 + 1/x) = 6x + 3', 'Domain x > 0; range y > 3'], ['Show that a Cartesian equation of C is y = 6x + 3.', 'State the domain and range of this equation for C.'], 'E')
      ]),

      h('Skill 4: converting with trigonometric identities'),
      p('When x and y involve sin, cos, sec or tan, you usually can\'t make t the subject neatly. Instead, **rearrange each equation into a trig function on its own, then use an identity** to link them.'),
      table(['If you have…', 'Use…'], [
        ['sin t and cos t', 'sin² t + cos² t = 1'],
        ['sin t and cos 2t (or cos t and cos 2t)', 'cos 2t = 1 − 2 sin² t (or 2 cos² t − 1)'],
        ['sin 2t with sin t and cos t', 'sin 2t = 2 sin t cos t'],
        ['sec t and tan t', '1 + tan² t = sec² t'],
        ['cosec t and cot t', '1 + cot² t = cosec² t']
      ]),
      ex('Example 4.1: circles', 'Find the Cartesian equation of x = 3 + 5 cos t, y = −2 + 5 sin t, and describe the curve.',
        ['cos t = (x − 3)/5 and sin t = (y + 2)/5', 'cos² t + sin² t = 1 gives ((x − 3)/5)² + ((y + 2)/5)² = 1', 'Multiply by 25: (x − 3)² + (y + 2)² = 25'],
        'A circle, centre (3, −2), radius 5'),
      diagram(circleSvg, 'Why a circle: the point at angle t on a circle of radius r is (r cos t, r sin t). As t goes from 0 to 2π the point goes once round anticlockwise. Shifting the centre to (a, b) adds a to x and b to y.'),
      f('x = a + r cos t,  y = b + r sin t  ⟺  (x − a)² + (y − b)² = r²', 'Circle, centre (a, b), radius r'),
      p('If the coefficients of cos t and sin t are different, you get an **ellipse**: x = 4 cos t, y = 2 sin t gives x²/16 + y²/4 = 1.'),
      ex('Example 4.2: double angle', 'A curve has x = sin t, y = cos 2t, −π/2 ≤ t ≤ π/2. Find a Cartesian equation and state its domain and range.',
        ['cos 2t = 1 − 2 sin² t, and sin t = x', 'y = 1 − 2x²', 'Domain: sin t on [−π/2, π/2] takes every value from −1 to 1, so −1 ≤ x ≤ 1', 'Range: at x = 0, y = 1 (max); at x = ±1, y = −1. So −1 ≤ y ≤ 1'],
        'y = 1 − 2x², −1 ≤ x ≤ 1, −1 ≤ y ≤ 1 (an arch of a parabola)'),
      ex('Example 4.3: sec and tan', 'Find a Cartesian equation for x = 2 sec t, y = 3 tan t.',
        ['sec t = x/2 and tan t = y/3', '1 + tan² t = sec² t gives 1 + y²/9 = x²/4'],
        'x²/4 − y²/9 = 1 (a hyperbola)'),
      tryIt(mcq('lpar-4', T, 2, 'x = cos t, y = sin 2t. Which identity gets you to a Cartesian equation most directly?', ['sin 2t = 2 sin t cos t, then sin t = √(1 − cos² t)', 'cos 2t = 1 − 2 sin² t', '1 + tan² t = sec² t', 'tan t = sin t / cos t'], 'y = 2 sin t cos t = 2x√(1 − x²) (for sin t ≥ 0), so y² = 4x²(1 − x²).')),

      h('Skill 5: sketching parametric curves'),
      p('To sketch: (1) find the Cartesian equation if you can, so you know the shape; (2) use the domain and range to decide **which part** of that shape appears; (3) find where it meets the axes; (4) if asked, show the **direction of increasing t** with an arrow.'),
      diagram(parabolaSvg, 'x = t², y = 2t. All of t gives the whole parabola y² = 4x. Restricting to t ≥ 0 gives only the solid upper half; the arrow shows increasing t.'),
      ex('Example 5.1: a restricted curve', 'Sketch x = t², y = 2t for t ≥ 0.',
        ['Cartesian: y² = 4x (from Skill 2), a sideways parabola.', 't ≥ 0 means y = 2t ≥ 0, so only the **upper half** is drawn.', 'Starts at the origin (t = 0) and moves up and right as t increases.'],
        'The upper half of the parabola y² = 4x, starting at the origin'),

      exercise('Exercise B · Trig identities and sketching', [
        q('Find a Cartesian equation for each curve.', ['x² + y² = 4', '(x − 1)² + (y − 4)² = 9', 'x²/25 + y²/9 = 1', 'y² = 1 + x²', 'y = 2x² − 1', 'y²/4 = 1 + x²/9'],
          ['x = 2 cos t, y = 2 sin t', 'x = 1 + 3 cos t, y = 4 + 3 sin t', 'x = 5 cos t, y = 3 sin t', 'x = tan t, y = sec t', 'x = cos t, y = cos 2t', 'x = 3 cot t, y = 2 cosec t']),
        q('A curve has x = 2 + cos t, y = sin t − 1, 0 ≤ t ≤ π.', ['(x − 2)² + (y + 1)² = 1', 'sin t ≥ 0 on [0, π], so y ≥ −1: the upper half of the circle, centre (2, −1), radius 1, drawn anticlockwise from (3, −1) to (1, −1)', '1 ≤ x ≤ 3, −1 ≤ y ≤ 0'],
          ['Find a Cartesian equation.', 'Sketch the curve, showing the direction of increasing t.', 'State the domain and range.']),
        q('A curve has x = sin t, y = sin 2t, 0 ≤ t ≤ π/2.', ['y = 2 sin t cos t and cos t = √(1 − x²) (cos t ≥ 0 here), so y² = 4x²(1 − x²)', '0 ≤ x ≤ 1, 0 ≤ y ≤ 1 (maximum 1 when t = π/4)'], ['Show that y² = 4x²(1 − x²).', 'State the domain and range.'], 'P'),
        q('A curve has x = 3 cos t, y = 2 − cos 2t. Find a Cartesian equation in the form y = f(x).', 'cos 2t = 2cos² t − 1 = 2x²/9 − 1, so y = 3 − 2x²/9'),
        q('The curve C has parametric equations x = 4 sin t, y = cos 2t, −π/2 ≤ t ≤ π/2.', ['cos 2t = 1 − 2 sin² t = 1 − 2(x/4)², so y = 1 − x²/8', '−4 ≤ x ≤ 4', '−1 ≤ y ≤ 1'], ['Show that y = 1 − x²/8.', 'State the domain of this curve.', 'State the range of this curve.'], 'E')
      ]),

      h('Skill 6: intersections with the axes and with lines'),
      p('• **Axes**: set x = 0 (y-axis) or y = 0 (x-axis), solve for t, then find the other coordinate.\n• **A line or curve** given in Cartesian form: substitute the parametric x and y into its equation, solve for t, then find the points.'),
      ex('Example 6.1: axes', 'Find where x = t² − 4, y = t³ − t meets the coordinate axes.',
        ['y-axis: t² − 4 = 0, t = ±2. t = 2: y = 6; t = −2: y = −6. Points (0, 6) and (0, −6).', 'x-axis: t³ − t = t(t² − 1) = 0, t = 0, ±1. t = 0: x = −4; t = ±1: x = −3 (both give the same point).', 'Points (−4, 0) and (−3, 0). The curve crosses itself at (−3, 0).'],
        '(0, 6), (0, −6), (−4, 0), (−3, 0)'),
      ex('Example 6.2: a line', 'Find the points where x = 2t, y = t² meets the line y = x + 3.',
        ['Substitute: t² = 2t + 3', 't² − 2t − 3 = 0 → (t − 3)(t + 1) = 0 → t = 3 or t = −1', 't = 3: (6, 9). t = −1: (−2, 1)', 'Check in y = x + 3: 6 + 3 = 9 ✓; −2 + 3 = 1 ✓'],
        '(6, 9) and (−2, 1)'),
      problem('Self-intersection points are a favourite: if two different t-values give the same (x, y), the curve crosses itself there. Find them by solving x(t₁) = x(t₂) and y(t₁) = y(t₂) with t₁ ≠ t₂, or by spotting symmetry (t and −t) as in Example 6.1.'),
      tryIt(num('lpar-5', T, 2, 'The curve x = 4 cos t, y = 4 sin t meets the line x = 2 at two points. Find the positive y-coordinate (3 s.f.).', 3.46, 0.01, '4 cos t = 2 so cos t = ½; y = 4 sin t = 4 × √3/2 = 2√3 ≈ 3.46.')),

      exercise('Exercise C · Intersections', [
        q('Find the coordinates of the points where each curve meets the coordinate axes.', ['(0, −5), (1, 0), (−5, 0)', '(0, −1), (0, 3), (−1, 0), (3, 0)'], ['x = t − 2, y = t² − 9', 'x = t² − 1, y = t(t − 2)']),
        q('Find the points where x = t², y = 4t meets the line y = x + 3.', '(1, 4) and (9, 12)'),
        q('Find the exact coordinates of the points where x = 3 cos t, y = 3 sin t meets the line y = x.', '(3√2/2, 3√2/2) and (−3√2/2, −3√2/2)'),
        q('Find the points where the curve x = 2t, y = t² − 4 meets the circle x² + y² = 16.', '4t² + (t² − 4)² = 16 gives t²(t² − 4) = 0, so t = 0, ±2: (0, −4), (4, 0), (−4, 0)', undefined, 'P'),
        q('The curve C has parametric equations x = t² − 2t, y = t + 1. The line l has equation 2y − x = 5. Find the coordinates of the points where l meets C.', 't² − 4t + 3 = 0, so t = 1 or 3: (−1, 2) and (3, 4)', undefined, 'E')
      ]),

      h('Skill 7: differentiating parametric equations'),
      f('dy/dx = (dy/dt) ÷ (dx/dt)', 'Chain rule'),
      p('• **Tangent**: find dy/dx at the given t, find the point, then y − y₁ = m(x − x₁).\n• **Normal**: gradient −1/m.\n• **Stationary points**: dy/dx = 0, so dy/dt = 0 (with dx/dt ≠ 0).\n• **Vertical tangents**: dx/dt = 0 (with dy/dt ≠ 0).'),
      watch('It is (dy/dt) ÷ (dx/dt), y on top. Flipping it gives dx/dy, the reciprocal of the gradient. Simplify dy/dx before substituting t: it makes the tangent arithmetic much easier.'),
      ex('Example 7.1: tangent and normal', 'x = 3t², y = 2t³. Find the equations of the tangent and the normal at t = 1.',
        ['dx/dt = 6t, dy/dt = 6t², so dy/dx = 6t²/6t = t', 'At t = 1: gradient 1; point (3, 2)', 'Tangent: y − 2 = 1(x − 3), so y = x − 1', 'Normal: gradient −1: y − 2 = −(x − 3), so y = −x + 5'],
        'Tangent y = x − 1; normal y = 5 − x'),
      ex('Example 7.2: trig parametric', 'x = 2 cos t, y = 3 sin t. Find the equation of the tangent at t = π/4 in the form y = mx + c.',
        ['dy/dx = 3 cos t / (−2 sin t) = −(3/2) cot t', 'At t = π/4: cot = 1, so m = −3/2', 'Point: (2 × √2/2, 3 × √2/2) = (√2, 3√2/2)', 'y − 3√2/2 = −(3/2)(x − √2) → y = −(3/2)x + 3√2'],
        'y = −(3/2)x + 3√2'),
      tryIt(num('lpar-6', T, 2, 'x = t² + 1, y = t³ − 12t. Find the positive value of t at the stationary point.', 2, 0.001, 'dy/dt = 3t² − 12 = 0 gives t = ±2; positive t = 2.')),

      exercise('Exercise D · Parametric differentiation', [
        q('Find dy/dx in terms of t.', ['3t/2', '(2t − 3)/2', '2eᵗ + e⁻ᵗ', '−(4/3) tan t', '2t²', '−sin t/(2 cos 2t)'],
          ['x = t², y = t³', 'x = 2t + 1, y = t² − 3t', 'x = eᵗ, y = e²ᵗ + t', 'x = 3 sin t, y = 4 cos t', 'x = ln t, y = t²', 'x = sin 2t, y = cos t']),
        q('A curve has x = t², y = 2t. Find the equation of', ['y = x/3 + 3', 'y = −3x + 33'], ['the tangent at t = 3', 'the normal at t = 3']),
        q('Find the coordinates of the stationary points of x = t², y = t³ − 3t.', '(1, −2) at t = 1 and (1, 2) at t = −1'),
        q('Find the point on x = t² − 4t, y = t³ where the tangent is vertical.', 'dx/dt = 2t − 4 = 0 at t = 2 (and dy/dt = 12 ≠ 0): the point (−4, 8)', undefined, 'P'),
        q('Find the equation of the normal to x = 4 cos t, y = 3 sin t at t = π/3, in the form y = mx + c with exact values.', 'Point (2, 3√3/2); tangent gradient −√3/4; normal y = (4√3/3)x − 7√3/6'),
        q('The curve C has parametric equations x = 2t − 1, y = t + 4/t, t > 0.', ['dy/dx = (1 − 4/t²)/2', 'Stationary at t = 2: (3, 4)', 'Point (1, 5), gradient −3/2: 3x + 2y = 13'], ['Find dy/dx in terms of t.', 'Find the coordinates of the stationary point.', 'Find the equation of the tangent at t = 1 in the form ax + by = c.'], 'E')
      ]),

      h('Skill 8: area under a parametric curve'),
      f('Area = ∫ y dx = ∫ y (dx/dt) dt, with limits in t', 'Area by substitution'),
      p('Three steps: (1) write y and dx/dt in terms of t; (2) **change the x-limits into t-limits**; (3) integrate with respect to t. Check the sign: if the t-limits run "backwards", the integral comes out negative.'),
      link('This is integration by substitution (Pure 8.5) with x as a function of t: dx is replaced by (dx/dt) dt. The trig integrals that come up use the double-angle identities from Pure 5.'),
      diagram(areaSvg, 'The shaded region is the same area whichever variable you integrate in. Integrating in t just needs dx replaced by (dx/dt) dt and the x-limits converted to t-limits.'),
      ex('Example 8.1', 'The curve x = t², y = 2t, t > 0. Find the area between the curve, the x-axis and the lines x = 1 and x = 4.',
        ['dx/dt = 2t', 'Limits: x = 1 → t = 1; x = 4 → t = 2 (t > 0)', 'Area = ∫₁² 2t × 2t dt = ∫₁² 4t² dt', '= [4t³/3]₁² = 32/3 − 4/3 = 28/3', 'Check with Cartesian y = 2√x: ∫₁⁴ 2x^½ dx = [4x^(3/2)/3]₁⁴ = 28/3 ✓'],
        '28/3'),
      ex('Example 8.2: area of an ellipse', 'Show that the ellipse x = 4 cos t, y = 2 sin t encloses an area of 8π.',
        ['Find the quarter in the first quadrant: x from 0 to 4 corresponds to t from π/2 to 0.', 'dx/dt = −4 sin t, so area = ∫_{π/2}^{0} 2 sin t (−4 sin t) dt = ∫₀^{π/2} 8 sin² t dt', 'sin² t = ½(1 − cos 2t): 8 × ½ [t − ½ sin 2t]₀^{π/2} = 4 × π/2 = 2π', 'Whole ellipse = 4 × 2π = 8π'],
        '8π (matching the formula πab = π × 4 × 2)'),
      tryIt(num('lpar-7', T, 3, 'x = 2t, y = 4/t, t > 0. Find the area under the curve between x = 2 and x = 8 (3 s.f.).', 11.1, 0.05, 't from 1 to 4; ∫₁⁴ (4/t)(2) dt = 8 ln 4 = 16 ln 2 ≈ 11.1.')),

      exercise('Exercise E · Area', [
        q('x = t², y = 3t, t ≥ 0. Find the area between the curve, the x-axis and the line x = 4.', '∫₀² 3t × 2t dt = [2t³]₀² = 16'),
        q('x = t + 1, y = t² + 2. Find the area under the curve between x = 1 and x = 3.', '∫₀² (t² + 2) dt = 20/3'),
        q('x = eᵗ, y = eᵗ + 1. Find the exact area under the curve between x = 1 and x = e.', '∫₀¹ (eᵗ + 1)eᵗ dt = e²/2 + e − 3/2'),
        q('The curve x = 2t, y = t(4 − t) meets the x-axis at the origin and at A. Find the area of the region enclosed by the curve and the x-axis.', 'A is (8, 0) at t = 4; area = ∫₀⁴ (4t − t²) × 2 dt = 64/3', undefined, 'P'),
        q('The curve C has parametric equations x = 3 sin t, y = 2 cos t, 0 ≤ t ≤ π/2.', ['Area = ∫₀^{π/2} 2 cos t × 3 cos t dt = ∫₀^{π/2} 6 cos² t dt', '6 × ½[t + ½ sin 2t]₀^{π/2} = 3π/2'], ['Show that the area under C is given by ∫₀^{π/2} 6 cos² t dt.', 'Hence find the exact area.'], 'E')
      ]),

      h('Skill 9: modelling with parametric equations'),
      p('In modelling, t is usually **time** and the equations describe horizontal and vertical position. Typical questions: when does it land, how far does it go, what\'s the maximum height, and what are the model\'s **limitations** (air resistance ignored, object treated as a particle, ground assumed flat).'),
      ex('Example 9.1: a ball', 'A ball\'s position is x = 20t, y = 15t − 4.9t² (metres, t seconds, t ≥ 0). Find (a) when it lands, (b) the horizontal distance, (c) the maximum height, (d) a Cartesian equation with its domain.',
        ['(a) y = 0: t(15 − 4.9t) = 0, so t = 15/4.9 = 3.06 s', '(b) x = 20 × 3.06 = 61.2 m', '(c) dy/dt = 15 − 9.8t = 0 at t = 1.53 s; y = 15(1.53) − 4.9(1.53)² = 11.5 m', '(d) t = x/20: y = 0.75x − 0.01225x², 0 ≤ x ≤ 61.2'],
        '3.06 s; 61.2 m; 11.5 m; y = 0.75x − 0.01225x² for 0 ≤ x ≤ 61.2'),
      tryIt(short('lpar-8', T, 1, 'State two limitations of the model in Example 9.1.', ['Air resistance is ignored', 'The ball is modelled as a particle (no size/spin)', 'Ground assumed horizontal / g assumed constant'], 'Any two of these.')),

      exercise('Exercise F · Modelling', [
        q('A stone is thrown from a cliff. Its position is x = 12t, y = 30 + 8t − 4.9t², where y is the height above the sea in metres and t ≥ 0 is the time in seconds.', ['30 m', '4.9t² − 8t − 30 = 0, t = 3.42 s (3 s.f.)', '41.1 m', '33.3 m (at t = 0.816 s)', 'e.g. air resistance ignored; stone modelled as a particle'],
          ['State the height of the cliff.', 'Find the time at which the stone hits the sea.', 'Find the horizontal distance travelled.', 'Find the greatest height of the stone above the sea.', 'State one limitation of the model.']),
        q('A seat on a big wheel has position x = 20 sin(πt/10), y = 22 − 20 cos(πt/10), metres, with t in minutes.', ['x² + (y − 22)² = 400', '42 m', '20 minutes', 'e.g. the wheel turns at constant speed; the seat is treated as a point'],
          ['Find a Cartesian equation for the path.', 'Find the greatest height of the seat.', 'Find the time for one full revolution.', 'State one assumption made in this model.'], 'P')
      ]),

      h('Exam questions'),
      exam('A curve C has parametric equations x = 2 sin t, y = 4 cos 2t, −π/2 ≤ t ≤ π/2.\n(a) Show that a Cartesian equation of C is y = 4 − 2x². [3]\n(b) State the domain and range of this curve. [2]', 5, [
        '(a) Uses cos 2t = 1 − 2 sin² t',
        '(a) Substitutes sin t = x/2: y = 4(1 − 2(x/2)²)',
        '(a) Simplifies to y = 4 − 2x² with no errors',
        '(b) −2 ≤ x ≤ 2',
        '(b) −4 ≤ y ≤ 4'
      ], 'In "show that" questions, write the identity you use before substituting.', [
        'cos 2t = 1 − 2 sin² t', 'sin t = x/2, so sin² t = x²/4', 'y = 4(1 − 2 × x²/4) = 4(1 − x²/2) = 4 − 2x²', 'Domain: 2 sin t on [−π/2, π/2] gives −2 ≤ x ≤ 2', 'Range: maximum 4 at x = 0, minimum 4 − 8 = −4 at x = ±2, so −4 ≤ y ≤ 4'
      ]),
      exam('The curve C has parametric equations x = t² + 2t, y = t³ − 9t.\n(a) Find dy/dx in terms of t. [2]\n(b) Find the equation of the tangent to C at the point where t = 2. [3]\n(c) Find the exact coordinates of the stationary points of C. [4]', 9, [
        '(a) dx/dt = 2t + 2 and dy/dt = 3t² − 9',
        '(a) dy/dx = (3t² − 9)/(2t + 2)',
        '(b) Point (8, −10)',
        '(b) Gradient ½',
        '(b) y = ½x − 14 (or equivalent)',
        '(c) 3t² − 9 = 0',
        '(c) t = ±√3',
        '(c) (3 + 2√3, −6√3)',
        '(c) (3 − 2√3, 6√3)'
      ], undefined, [
        'dx/dt = 2t + 2, dy/dt = 3t² − 9, so dy/dx = (3t² − 9)/(2t + 2)', 't = 2: x = 4 + 4 = 8, y = 8 − 18 = −10; gradient = (12 − 9)/(4 + 2) = ½', 'y + 10 = ½(x − 8), so y = ½x − 14', 'Stationary: 3t² = 9, t = ±√3', 't = √3: x = 3 + 2√3, y = √3(3 − 9) = −6√3', 't = −√3: x = 3 − 2√3, y = 6√3'
      ]),
      exam('The curve C has parametric equations x = 2t, y = 4/t, t > 0. The region R is bounded by C, the x-axis and the lines x = 2 and x = 8.\n(a) Show that the area of R is given by ∫₁⁴ 8/t dt. [3]\n(b) Hence find the exact area of R, giving your answer in the form k ln 2. [2]', 5, [
        '(a) dx/dt = 2',
        '(a) Area = ∫ y (dx/dt) dt = ∫ (4/t)(2) dt',
        '(a) Correct limits t = 1 and t = 4 from x = 2 and x = 8',
        '(b) [8 ln t]₁⁴ = 8 ln 4',
        '(b) = 16 ln 2'
      ], 'Show the change of limits explicitly: it is a mark on its own.', [
        'dx/dt = 2', 'x = 2 → t = 1; x = 8 → t = 4', 'Area = ∫₁⁴ (4/t) × 2 dt = ∫₁⁴ 8/t dt', '= [8 ln t]₁⁴ = 8 ln 4 − 0 = 8 × 2 ln 2 = 16 ln 2'
      ]),
      exercise('Mixed exercise · exam practice for the whole topic', [
        q('A curve has x = 1 + 2t, y = t² − 4.', ['y = ¼(x − 1)² − 4', '(5, 0) and (−3, 0)', 'dy/dx = t; at (5, 0), t = 2, so the gradient is 2', '∫₋₂² (t² − 4) × 2 dt = −64/3, so the area is 64/3'],
          ['Find a Cartesian equation.', 'Find where the curve meets the x-axis.', 'Find the gradient at the point (5, 0).', 'Find the area of the region between the curve and the x-axis.'], 'E'),
        q('A curve has x = 2 cos t, y = sin 2t, 0 ≤ t ≤ π/2.', ['sin t = √(4 − x²)/2 and cos t = x/2, so y = 2 sin t cos t = ½x√(4 − x²)', 'dy/dx = 2 cos 2t / (−2 sin t) = −1 at t = π/6', 'Maximum y = 1, at t = π/4, x = √2'],
          ['Show that y = ½x√(4 − x²).', 'Find the gradient at t = π/6.', 'Find the maximum value of y and the x-value where it occurs.'], 'E'),
        q('The curve x = t², y = t³ − 4t crosses itself.', ['t = 2 and t = −2 both give (4, 0)', 'dy/dx = (3t² − 4)/(2t): 2 at t = 2 and −2 at t = −2'], ['Find the point where it crosses itself.', 'Find the gradients of the two branches at that point.'], 'P')
      ]),
      stretch('Curves that cross themselves, and harder eliminations', [
        p('A curve crosses itself where two **different** values of t give the **same** point. Set x(t₁) = x(t₂) and y(t₁) = y(t₂) with t₁ ≠ t₂. In Example 6.1, t = 1 and t = −1 both give (−3, 0).'),
        ex('Stretch example', 'Find a Cartesian equation for x = (t + 1)/(t − 1), y = 2t/(t − 1), t ≠ 1.', ['Notice y − x = (2t − t − 1)/(t − 1) = (t − 1)/(t − 1) = 1'], 'y = x + 1 (a line, missing the point where t → ∞, i.e. (1, 2))')
      ])
    ],
    summary: [
      'Each t gives one point (x, y); restrictions on t restrict the curve',
      'Eliminate t by rearranging and substituting, or with trig identities',
      'Domain and range come from the parametric equations, not the Cartesian form',
      'Intersections: substitute x(t) and y(t) into the other equation and solve for t',
      'dy/dx = (dy/dt)/(dx/dt); stationary when dy/dt = 0',
      'Area = ∫ y (dx/dt) dt with t-limits',
      'Modelling: t is time; always be ready to give limitations'
    ],
    quiz: [
      num('lq-par-1', T, 1, 'x = 2t − 3, y = t² + 1. Find y when x = 5.', 17, 0.001, '2t − 3 = 5 gives t = 4, so y = 17.'),
      mcq('lq-par-2', T, 2, 'The Cartesian equation of x = 3 sec t, y = 2 tan t is…', ['x²/9 − y²/4 = 1', 'x²/9 + y²/4 = 1', 'y²/4 − x²/9 = 1', 'x² − y² = 5'], 'sec t = x/3, tan t = y/2, and sec² t − tan² t = 1.'),
      mcq('lq-par-3', T, 2, 'x = e^t, y = e^(−t), t ∈ ℝ. What is the domain of the Cartesian curve?', ['x > 0', 'x ∈ ℝ', 'x ≥ 1', 'x ≠ 0'], 'eᵗ takes every positive value and nothing else. (The curve is y = 1/x for x > 0.)'),
      mcq('lq-par-4', T, 2, 'x = 1 + 4 cos t, y = −3 + 4 sin t is a circle with…', ['centre (1, −3), radius 4', 'centre (−1, 3), radius 4', 'centre (1, −3), radius 16', 'centre (4, 4), radius 1'], '(x − 1)² + (y + 3)² = 16.'),
      num('lq-par-5', T, 2, 'The curve x = t + 2, y = t² meets the line y = 4x − 11 at two points. Find the larger value of t.', 3, 0.001, 't² = 4(t + 2) − 11 = 4t − 3, so t² − 4t + 3 = 0, (t − 1)(t − 3) = 0: t = 1 or t = 3.'),
      num('lq-par-6', T, 2, 'x = 2 cos t, y = 5 sin t. Find dy/dx at t = π/4.', -2.5, 0.001, 'dy/dx = 5 cos t / (−2 sin t) = −2.5 cot t = −2.5 at t = π/4.'),
      num('lq-par-7', T, 3, 'x = t², y = 4t, t > 0. Find the area under the curve between x = 1 and x = 9.', 69.33, 0.05, 't from 1 to 3: ∫ 4t × 2t dt = [8t³/3]₁³ = 72 − 8/3 = 208/3 ≈ 69.3.'),
      short('lq-par-8', T, 2, 'A projectile has x = 15t, y = 20t − 4.9t². Explain how to find the horizontal distance it travels before landing, and find it.', ['Set y = 0 and solve: t = 0 or t = 20/4.9 = 4.08 s', 'Substitute into x: 15 × 4.08 = 61.2 m'], 'Landing is when the height y returns to 0 (t ≠ 0).')
    ],
    checks: [
      mcq('lc-par-1', T, 1, 'x = 5 cos t, y = 5 sin t describes…', ['a circle of radius 5 centred at the origin', 'an ellipse with axes 5 and 10', 'a parabola', 'a straight line'], 'x² + y² = 25.'),
      mcq('lc-par-2', T, 2, 'For x = t³, y = t² the gradient at t = 2 is…', ['1/3', '3', '2/3', '12'], 'dy/dx = 2t/3t² = 2/(3t) = 1/3.'),
      num('lc-par-3', T, 2, 'x = t + 1, y = t². Find the area under the curve between x = 1 and x = 4 (t from 0 to 3).', 9, 0.01, '∫₀³ t² × 1 dt = 9.')
    ]
  }
]
