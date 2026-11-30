import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { circle, col, line, path, svg, text } from './svg'

// Edexcel 9MA0 Pure Year 2 chapter 5 (radians), rebuilt to the l-mrev-parametric standard after Dani's feedback.
// Keeps the original question ids (lc-rad-1..3, lq-rad-1..4).

const T = 'maths-pure2-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const pt = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy - r * Math.sin(a)] as const

const radianDef = (() => {
  const cx = 150, cy = 130, r = 95
  const [ax, ay] = pt(cx, cy, r, 0), [bx, by] = pt(cx, cy, r, 1)
  return svg(560, 250, [
    circle(cx, cy, r, { color: col.faint, opacity: 0.4 }),
    line(cx, cy, ax, ay, { color: col.blue, width: 2 }), line(cx, cy, bx, by, { color: col.blue, width: 2 }),
    path(`M${ax} ${ay} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)}`, { color: col.gold, width: 3.5 }),
    path(`M${cx + 28} ${cy} A28 28 0 0 0 ${(cx + 28 * Math.cos(1)).toFixed(1)} ${(cy - 28 * Math.sin(1)).toFixed(1)}`, { color: col.purple, width: 1.6 }),
    lbl(cx + 34, cy - 12, '1 rad', col.purple), lbl(cx + 48, cy + 16, 'r', col.blue), lbl(cx + 18, cy - 50, 'r', col.blue), lbl(ax + 6, ay - 50, 'arc = r', col.gold),
    circle(cx, cy, 3, { fill: 'currentColor' }),
    lbl(290, 46, 'One radian is the angle at the centre', undefined, 'start', 11), lbl(290, 62, 'when the arc length equals the radius.', undefined, 'start', 11),
    lbl(290, 96, 'The whole circumference is 2πr,', col.gold), lbl(290, 112, 'so 2π radius-lengths fit round:', col.gold), lbl(290, 128, '360° = 2π rad, 180° = π rad', col.gold),
    lbl(290, 162, '1 rad = 180°/π ≈ 57.3°', col.purple), lbl(290, 190, 'Radians are a ratio (arc ÷ radius),'), lbl(290, 206, 'so they have no real unit. That is'), lbl(290, 222, 'why calculus with trig needs them.')
  ].join(''))
})()

const sectorSvg = (() => {
  const cx = 130, cy = 175, r = 120, t = 1.2
  const [ax, ay] = pt(cx, cy, r, 0.25), [bx, by] = pt(cx, cy, r, 0.25 + t)
  return svg(560, 240, [
    `<path d="M${cx} ${cy} L${ax.toFixed(1)} ${ay.toFixed(1)} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)} Z" fill="${col.blue}" fill-opacity=".14" stroke="none"/>`,
    `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)} Z" fill="${col.green}" fill-opacity=".3" stroke="none"/>`,
    line(cx, cy, ax, ay, { color: col.blue, width: 2 }), line(cx, cy, bx, by, { color: col.blue, width: 2 }), line(ax, ay, bx, by, { color: col.green, width: 1.6, dash: '5 3' }),
    path(`M${ax.toFixed(1)} ${ay.toFixed(1)} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)}`, { color: col.gold, width: 3 }),
    path(`M${(cx + 26 * Math.cos(0.25)).toFixed(1)} ${(cy - 26 * Math.sin(0.25)).toFixed(1)} A26 26 0 0 0 ${(cx + 26 * Math.cos(1.45)).toFixed(1)} ${(cy - 26 * Math.sin(1.45)).toFixed(1)}`, { color: col.purple }),
    lbl(cx + 22, cy - 30, 'θ', col.purple), lbl(cx - 6, cy + 16, 'O', undefined, 'middle'), lbl(cx + 70, cy - 4, 'r', col.blue), lbl(214, 66, 'arc s = rθ', col.gold),
    lbl(cx + 34, cy - 50, 'triangle', col.blue),
    lbl(300, 50, 'Arc length  s = rθ', col.gold, 'start', 11.5), lbl(300, 78, 'Sector area  A = ½r²θ', col.blue, 'start', 11.5), lbl(300, 106, 'Triangle  = ½r² sin θ', undefined, 'start', 11.5), lbl(300, 134, 'Segment  = ½r²(θ − sin θ)', col.green, 'start', 11.5),
    lbl(300, 170, 'θ must be in radians: these come from'), lbl(300, 186, 'taking the fraction θ/2π of the whole'), lbl(300, 202, 'circumference 2πr or area πr².')
  ].join(''))
})()

const smallAngle = (() => {
  const cx = 60, cy = 200, r = 360, t = 0.35
  const [bx, by] = pt(cx, cy, r, t)
  const fx = cx + r * Math.cos(t)
  return svg(600, 240, [
    line(cx, cy, cx + r + 10, cy, { opacity: 0.5 }),
    line(cx, cy, bx, by, { color: col.blue, width: 2 }),
    path(`M${cx + r} ${cy} A${r} ${r} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)}`, { color: col.gold, width: 2.5 }),
    line(fx, cy, bx, by, { color: col.green, width: 2 }), line(cx + r, cy, cx + r, cy - r * Math.tan(t), { color: col.rose, width: 2, dash: '5 3' }), line(bx, by, cx + r, cy - r * Math.tan(t), { opacity: 0.4, dash: '3 3' }),
    lbl(cx + 40, cy - 6, 'θ', col.purple), lbl(cx + 150, cy - 40, 'r', col.blue),
    lbl(fx - 6, cy - 50, 'r sin θ', col.green, 'end'), lbl(cx + r + 6, cy - 60, 'r tan θ', col.rose), lbl(cx + r - 26, cy - 72, 'rθ', col.gold, 'end'),
    lbl(80, 40, 'For a small angle the three lengths are almost equal:', undefined, 'start', 11), lbl(80, 58, 'r sin θ < rθ < r tan θ, and the gap shrinks to nothing as θ → 0.', undefined, 'start', 11),
    lbl(80, 84, 'So sin θ ≈ θ and tan θ ≈ θ (θ in radians).', col.gold, 'start', 11)
  ].join(''))
})()

export const mathsRadiansLessons: Lesson[] = [
  {
    id: 'l-maths-radians', topicId: T, subject: 'maths', title: 'Radians: arcs, sectors, segments, equations and small angles, every skill', minutes: 100, mode: 'revise',
    intro: 'Everything in the Year 2 radians chapter, one skill at a time: what a radian is and why mathematicians use it, converting and exact values, arc length, sector and segment area (and the multi-step shape problems built from them), solving trig equations in radians, and small-angle approximations with where they come from.',
    blocks: [
      spec(
        'Work with radian measure, including use for arc length and area of sector (Pure 5.2)',
        'Understand and use the standard small angle approximations of sine, cosine and tangent: sin θ ≈ θ, cos θ ≈ 1 − θ²/2, tan θ ≈ θ, where θ is in radians (Pure 5.3)',
        'Know and use exact values of sin, cos and tan for 0, π/6, π/4, π/3, π/2, π and multiples thereof (Pure 5.4)',
        'Solve simple trigonometric equations in a given interval, including quadratic equations in sin, cos and tan and equations involving multiples of the unknown angle (Pure 5.9)'
      ),
      keyterms([
        ['Radian', 'The angle subtended at the centre of a circle by an arc equal in length to the radius. 2π rad = 360°.'],
        ['Arc', 'Part of the circumference.'],
        ['Sector', 'The region between two radii and an arc ("pizza slice").'],
        ['Segment', 'The region between a chord and an arc.'],
        ['Small-angle approximation', 'For θ close to 0 (in radians), sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2.']
      ]),
      prior(['Area of a triangle with sides a, b and included angle C?', '½ab sin C'], ['Circumference and area of a circle?', '2πr and πr²'], ['Solve sin x = ½ for 0° ≤ x ≤ 360°', 'x = 30° or 150°']),

      h('Skill 1: what a radian is, and why we use it'),
      diagram(radianDef, 'One radian: wrap the radius round the circle and see what angle it makes. About 6.28 radius-lengths fit round the circumference, so a full turn is 2π radians.'),
      p('Degrees are an arbitrary choice (360 was picked by ancient astronomers). Radians are built from the circle itself: an angle in radians is **arc length ÷ radius**. That makes the circle formulae simpler (no 360s or πs to carry around) and, crucially, it is the only measure in which d/dx(sin x) = cos x. In Year 2 calculus, trig angles **must** be in radians.'),
      f('π rad = 180°     degrees → radians: × π/180     radians → degrees: × 180/π', 'Conversions'),
      table(['Degrees', '30°', '45°', '60°', '90°', '120°', '135°', '150°', '180°', '270°', '360°'], [['Radians', 'π/6', 'π/4', 'π/3', 'π/2', '2π/3', '3π/4', '5π/6', 'π', '3π/2', '2π']]),
      ex('Example 1.1', 'Convert (a) 75° to radians, as a multiple of π (b) 2.5 rad to degrees, to 1 d.p.',
        ['(a) 75 × π/180 = 75π/180; divide top and bottom by 15: 5π/12', '(b) 2.5 × 180/π = 143.2°', 'Sense check: π rad = 180°, so 2.5 rad (a bit less than π ≈ 3.14) should be a bit less than 180° ✓'],
        '5π/12; 143.2°'),
      table(['θ', 'sin θ', 'cos θ', 'tan θ'], [
        ['0', '0', '1', '0'],
        ['π/6', '½', '√3/2', '1/√3 = √3/3'],
        ['π/4', '√2/2', '√2/2', '1'],
        ['π/3', '√3/2', '½', '√3'],
        ['π/2', '1', '0', 'undefined']
      ]),
      tip('You must know these without a calculator. They come from two triangles: half an equilateral triangle of side 2 (angles π/6, π/3, sides 1, √3, 2) and a right-angled isosceles triangle (π/4, sides 1, 1, √2).'),
      watch('Set your calculator to **radians (R)** for this chapter, and back to degrees when a question uses degrees. A sin of 1.2 in degree mode silently gives a wrong answer.'),

      h('Skill 2: arc length and sector area'),
      p('**Why s = rθ:** a full circle has angle 2π and arc length 2πr. An angle θ is the fraction θ/2π of the full turn, so its arc is (θ/2π) × 2πr = rθ. **Why A = ½r²θ:** similarly, (θ/2π) × πr² = ½r²θ.'),
      diagram(sectorSvg, 'A sector of angle θ split into a triangle and a segment. The formulae only work with θ in radians.'),
      ex('Example 2.1', 'A sector has radius 8 cm and angle 1.2 rad. Find its arc length, area and perimeter.',
        ['Arc: s = 8 × 1.2 = 9.6 cm', 'Area: ½ × 64 × 1.2 = 38.4 cm²', 'Perimeter: two radii plus the arc: 8 + 8 + 9.6 = 25.6 cm', 'Why include the radii: the perimeter goes all the way round the shape, not just the curved edge'],
        '9.6 cm, 38.4 cm², 25.6 cm'),
      ex('Example 2.2: working backwards', 'A sector has perimeter 24 cm and area 32 cm². Find the possible values of the radius and the angle.',
        ['Perimeter: 2r + rθ = 24, so rθ = 24 − 2r', 'Area: ½r²θ = ½r(rθ) = ½r(24 − 2r) = 12r − r²', '12r − r² = 32 → r² − 12r + 32 = 0 → (r − 4)(r − 8) = 0', 'r = 4: θ = (24 − 8)/4 = 4 rad. r = 8: θ = (24 − 16)/8 = 1 rad', 'Both are valid because each θ is less than 2π'],
        'r = 4 cm, θ = 4 rad or r = 8 cm, θ = 1 rad'),
      tryIt(num('lq-rad-1', T, 1, 'Arc length (cm) for r = 8 cm, θ = 1.2 rad?', 9.6, 0.01, 's = rθ.', 'cm')),

      h('Skill 3: segments and shaded regions'),
      p('A **segment** is a sector with the triangle removed. The triangle has two sides r and included angle θ, so its area is ½r² sin θ.'),
      f('segment area = ½r²θ − ½r² sin θ = ½r²(θ − sin θ)', 'Segment'),
      ex('Example 3.1', 'Find the area of the segment cut off by an angle of π/3 in a circle of radius 6 cm.',
        ['Sector: ½ × 36 × π/3 = 6π', 'Triangle: ½ × 36 × sin(π/3) = 18 × √3/2 = 9√3', 'Segment: 6π − 9√3', 'Why exact first: the question may ask for an exact answer; round only at the end'],
        '6π − 9√3 = 3.26 cm² (3 s.f.)'),
      ex('Example 3.2: a chord given instead of an angle', 'A chord of length 8 cm is drawn in a circle of radius 5 cm. Find the area of the smaller segment.',
        ['The perpendicular from the centre bisects the chord, giving a right-angled triangle with hypotenuse 5 and opposite side 4', 'Half the angle: sin α = 4/5, α = 0.9273 rad, so θ = 2α = 1.8546 rad', 'Segment = ½ × 25 × (1.8546 − sin 1.8546) = 12.5 × (1.8546 − 0.9600)', 'Why the bisected chord: it gives a right angle to use trigonometry on'],
        '11.2 cm² (3 s.f.)'),
      ex('Example 3.3: perimeter of a segment', 'For a sector of radius 6 cm and angle 0.8 rad, find the perimeter of the segment.',
        ['Arc: 6 × 0.8 = 4.8 cm', 'Chord: by the cosine rule, or 2r sin(θ/2) = 12 sin 0.4 = 4.673 cm', 'Perimeter = 4.8 + 4.673'],
        '9.47 cm (3 s.f.)'),
      mistake('Using ½r² sin θ with θ in degrees in one part and radians in another. Keep θ in radians throughout and make sure the calculator is in radian mode.'),
      exercise('Exercise A · Radians, arcs, sectors and segments', [
        q('Convert to radians in terms of π: (a) 210° (b) 40°. Convert to degrees: (c) 7π/6 (d) 0.6 rad.', ['7π/6', '2π/9', '210°', '34.4°']),
        q('A sector has radius 5 cm and area 20 cm². Find the angle and the arc length.', ['θ = 1.6 rad', 's = 8 cm']),
        q('Find the area of the segment of a circle of radius 10 cm cut off by an angle of 1 rad.', '50(1 − sin 1) = 7.93 cm²'),
        q('A sector has arc length 5 cm and area 15 cm². Find r and θ.', 'Area = ½rs, so 15 = 2.5r: r = 6 cm, θ = 5/6 rad'),
        q('The shaded region is a segment cut off by angle 2π/3 in a circle of radius 10 cm. Find its exact area.', '½ × 100(2π/3 − √3/2) = 100π/3 − 25√3 (≈ 61.4 cm²)', undefined, 'P'),
        q('Two circles of radius 4 cm have centres 4 cm apart. Find the area of the region inside both.', 'Each centre is on the other circle: the common chord subtends 2π/3 at each centre. Area = 2 × ½ × 16(2π/3 − √3/2) = 32π/3 − 8√3 ≈ 19.7 cm²', undefined, 'E')
      ]),

      h('Skill 4: trig equations in radians'),
      p('The method is the same as in degrees, but the interval is in radians (e.g. 0 ≤ x ≤ 2π) and answers are often wanted as exact multiples of π. Use the symmetry of the graphs: if sin x = k has a solution α, the other in [0, 2π] is π − α; for cos, 2π − α; for tan, π + α.'),
      ex('Example 4.1: a multiple angle', 'Solve sin 2x = √3/2 for 0 ≤ x ≤ 2π.',
        ['Let u = 2x. If 0 ≤ x ≤ 2π, then 0 ≤ u ≤ 4π: double the interval', 'Principal value: u = π/3. Second in [0, 2π]: π − π/3 = 2π/3', 'Add 2π to each for the second turn: 7π/3, 8π/3', 'Divide by 2: x = π/6, π/3, 7π/6, 4π/3', 'Why change the interval: with 2x, the graph goes round twice as fast, so there are twice as many solutions'],
        'x = π/6, π/3, 7π/6, 4π/3'),
      ex('Example 4.2: a shifted angle', 'Solve 2cos(x − π/4) = 1 for 0 ≤ x < 2π.',
        ['cos(x − π/4) = ½', 'Let u = x − π/4. Since 0 ≤ x < 2π, the interval for u is −π/4 ≤ u < 7π/4', 'cos u = ½: principal value u = π/3; cos is symmetric about 2π, so the other is 2π − π/3 = 5π/3', 'Check the range: π/3 and 5π/3 are both in [−π/4, 7π/4); −π/3 is not (it is less than −π/4)', 'x = u + π/4: π/3 + π/4 = 7π/12 and 5π/3 + π/4 = 23π/12'],
        'x = 7π/12, 23π/12'),
      tip('Write the transformed interval down before solving. It stops you missing solutions or including ones that are out of range.'),
      exercise('Exercise B · Equations in radians', [
        q('Solve tan x = −1 for 0 ≤ x ≤ 2π.', 'x = 3π/4, 7π/4'),
        q('Solve 2sin²x − sin x − 1 = 0 for 0 ≤ x ≤ 2π.', '(2sin x + 1)(sin x − 1) = 0: x = π/2, 7π/6, 11π/6'),
        q('Solve cos 3x = 0 for 0 ≤ x ≤ π.', '3x = π/2, 3π/2, 5π/2: x = π/6, π/2, 5π/6'),
        q('Solve sin(x + π/6) = 1/√2 for 0 ≤ x ≤ 2π.', 'x + π/6 = π/4, 3π/4: x = π/12, 7π/12', undefined, 'P'),
        q('Solve 3tan²x = 1 for −π ≤ x ≤ π.', 'tan x = ±1/√3: x = ±π/6, ±5π/6', undefined, 'E')
      ]),

      h('Skill 5: small-angle approximations'),
      diagram(smallAngle, 'For a small angle, the vertical side r sin θ, the arc rθ and the tangent length r tan θ are almost the same length.'),
      f('sin θ ≈ θ     tan θ ≈ θ     cos θ ≈ 1 − θ²/2   (θ in radians, θ small)', 'Small-angle approximations (not on the formula booklet: learn them)'),
      p('**Where cos θ ≈ 1 − θ²/2 comes from:** use the identity cos θ = 1 − 2sin²(θ/2). For small θ, sin(θ/2) ≈ θ/2, so cos θ ≈ 1 − 2(θ/2)² = 1 − θ²/2. (The geometric diagram explains sin and tan: the three lengths squeeze together.)'),
      table(['θ (rad)', 'sin θ', 'θ', 'cos θ', '1 − θ²/2', 'tan θ'], [
        ['0.1', '0.09983', '0.1', '0.99500', '0.995', '0.10033'],
        ['0.5', '0.4794', '0.5', '0.8776', '0.875', '0.5463']
      ]),
      p('The approximations are excellent at 0.1 rad (about 6°) and noticeably worse at 0.5 rad. At 10° (0.1745 rad) the error in sin θ ≈ θ is only about 0.5%.'),
      ex('Example 5.1', 'Find an approximation for (cos 4θ − 1)/(θ sin 2θ) when θ is small.',
        ['cos 4θ ≈ 1 − (4θ)²/2 = 1 − 8θ²: replace θ by 4θ everywhere, including inside the square', 'So the top ≈ −8θ²', 'sin 2θ ≈ 2θ, so the bottom ≈ θ × 2θ = 2θ²', 'Divide: −8θ²/2θ²', 'Check with θ = 0.1: (cos 0.4 − 1)/(0.1 sin 0.2) = −3.97 ✓'],
        '≈ −4'),
      ex('Example 5.2', 'Show that, for small θ, 2cos θ + 3sin θ ≈ 2 + 3θ − θ².',
        ['2cos θ ≈ 2(1 − θ²/2) = 2 − θ²', '3sin θ ≈ 3θ', 'Add: 2 + 3θ − θ²'],
        'Shown'),
      mistake('Writing cos 3θ ≈ 1 − 3θ²/2. The whole angle is squared: cos 3θ ≈ 1 − (3θ)²/2 = 1 − 9θ²/2.'),
      exercise('Exercise C · Small angles', [
        q('Find an approximation for (sin 3θ)/(2θ) when θ is small.', '3/2'),
        q('Show that for small θ, (1 − cos 2θ)/(θ tan θ) ≈ 2.', '1 − cos 2θ ≈ 2θ²; θ tan θ ≈ θ²; ratio 2'),
        q('Find a quadratic approximation for 4cos θ − 2 tan θ when θ is small.', '4 − 2θ² − 2θ'),
        q('Use small-angle approximations to estimate the solution of sin θ + cos θ = 1.1 close to 0.', 'θ + 1 − θ²/2 = 1.1 → θ² − 2θ + 0.2 = 0 → θ = 1 − √0.8 = 0.106 rad', undefined, 'P'),
        q('Find the percentage error when sin θ ≈ θ is used for θ = 0.3 rad.', 'sin 0.3 = 0.29552; error (0.3 − 0.29552)/0.29552 = 1.5%', undefined, 'E')
      ]),

      h('Exam questions'),
      exam('The figure shows a sector OAB of a circle with centre O and radius 6 cm. The angle AOB is 0.8 radians.\n(a) Find the area of the sector. [2]\n(b) Find the area of the segment bounded by the chord AB and the arc AB. [3]\n(c) Find the perimeter of the segment. [3]', 8,
        ['(a) ½ × 6² × 0.8 (M1) = 14.4 cm² (A1)', '(b) Triangle ½ × 6² × sin 0.8 = 12.91 (M1 A1)', '(b) Segment = 14.4 − 12.91 = 1.49 cm² (A1)', '(c) Arc = 6 × 0.8 = 4.8 (B1)', '(c) AB² = 6² + 6² − 2(6)(6)cos 0.8 or AB = 12 sin 0.4 = 4.67 (M1)', '(c) Perimeter = 9.47 cm (A1)'],
        'Calculator in radians for sin 0.8 and cos 0.8. In degrees you get 0.0140 and the answers fall apart.',
        ['Sector: ½r²θ = 18 × 0.8 = 14.4', 'Triangle: ½r² sin θ = 18 sin 0.8 = 12.912', 'Segment: 14.4 − 12.912 = 1.488', 'Chord: 12 sin 0.4 = 4.673 (half the chord is r sin(θ/2))', 'Perimeter: 4.8 + 4.673 = 9.473']),
      exam('(a) Show that, when θ is small, sin 4θ + cos 3θ − 1 ≈ 4θ − 9θ²/2. [3]\n(b) Hence find an approximate value of (sin 4θ + cos 3θ − 1)/(2θ) for small θ. [2]', 5,
        ['(a) sin 4θ ≈ 4θ (B1)', '(a) cos 3θ ≈ 1 − (3θ)²/2 (M1)', '(a) 4θ + 1 − 9θ²/2 − 1 = 4θ − 9θ²/2 (A1*)', '(b) (4θ − 9θ²/2)/(2θ) = 2 − 9θ/4 (M1)', '(b) → 2 as θ → 0, so ≈ 2 (A1)'],
        undefined,
        ['sin 4θ ≈ 4θ', 'cos 3θ ≈ 1 − 9θ²/2', 'Sum minus 1: 4θ − 9θ²/2', 'Divide by 2θ: 2 − 9θ/4; for small θ the second term is negligible, giving 2']),
      exercise('Mixed exercise · whole topic', [
        q('Write down the exact value of cos(5π/6) and tan(4π/3).', ['−√3/2', '√3']),
        q('A sector of radius r has angle 0.5 rad and perimeter 25 cm. Find r and the area.', '2.5r = 25: r = 10 cm, area 25 cm²'),
        q('Solve 2cos²x = 1 + sin x for 0 ≤ x ≤ 2π.', '2 − 2sin²x = 1 + sin x → (2sin x − 1)(sin x + 1) = 0: x = π/6, 5π/6, 3π/2', undefined, 'P'),
        q('A pendulum swings through an arc of 12 cm on a string of length 80 cm. Find the angle in radians and degrees, and use a small-angle approximation to estimate how far the bob rises.', 'θ = 12/80 = 0.15 rad = 8.6° in total, so 0.075 rad either side of vertical. Rise = 80(1 − cos 0.075) ≈ 80 × 0.075²/2 = 0.225 cm', undefined, 'E')
      ]),
      stretch('Stretch: why calculus needs radians', [
        p('d/dx(sin x) = cos x relies on the limit sin h/h → 1 as h → 0, which is exactly the small-angle approximation sin h ≈ h. In degrees, sin h° ≈ πh/180, so d/dx(sin x°) = (π/180)cos x°: an ugly constant appears in every derivative and integral. Radians are the unit that makes that constant 1.')
      ]),
      link('PMT\'s Pure Year 2 chapter 5 cheat sheet is on the Notes tab for this topic.')
    ],
    summary: ['1 radian: arc = radius; π rad = 180°', 'Know exact values at 0, π/6, π/4, π/3, π/2', 's = rθ, A = ½r²θ, segment = ½r²(θ − sin θ) (θ in radians)', 'Chord length = 2r sin(θ/2); bisect the chord to get a right angle', 'Equations: transform the interval for 2x or x − a; use graph symmetry', 'Small θ: sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2 (square the whole angle)'],
    checks: [
      mcq('lc-rad-1', T, 1, 'Convert 135° to radians.', ['3π/4', '2π/3', '5π/6', '3π/2'], '135 × π/180 = 3π/4.'),
      num('lc-rad-2', T, 2, 'Find the area of a segment of a circle of radius 10 cut off by an angle of 1 rad (2 d.p.).', 7.93, 0.01, '½ × 100 × (1 − sin 1) = 7.93.'),
      mcq('lc-rad-3', T, 2, 'For small θ, (1 − cos θ)/θ² ≈ ?', ['1/2', '1', '0', '2'], '1 − cos θ ≈ θ²/2, so the ratio ≈ 1/2.')
    ],
    quiz: [
      num('lq-rad-2', T, 2, 'Segment area (cm², 2 d.p.) for r = 6, θ = π/3.', 3.26, 0.01, '18(π/3 − √3/2).', 'cm²'),
      mcq('lq-rad-3', T, 2, 'For small x, (1 − cos 2x)/(x tan x) ≈', ['2', '1', '4', '½'], '2x²/x².'),
      num('lq-rad-4', T, 2, 'A sector of radius 5 cm has area 20 cm². Find θ (rad).', 1.6, 0.001, '20 = ½ × 25 × θ.', 'rad'),
      mcq('lq-rad-5', T, 2, 'How many solutions does sin 2x = 0.4 have for 0 ≤ x ≤ 2π?', ['4', '2', '1', '8'], '2x runs over two full turns, two solutions each.'),
      short('lq-rad-6', T, 3, 'A sector has perimeter 20 cm and radius 6 cm. Find its area.', ['Arc = 20 − 12 = 8 cm', 'θ = 8/6 = 4/3 rad', 'Area = ½ × 36 × 4/3 = 24 cm²'], 'Perimeter includes two radii.', 3)
    ]
  }
]
