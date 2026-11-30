import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, table, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// AQA 7408 Appendix: mathematical requirements (MS 0 to MS 4). Arithmetic and numerical computation, handling data,
// algebra, graphs, geometry and trigonometry, each taught through physics examples. Every number checked in Python.

const K1 = 'physics-maths-skills-1', K2 = 'physics-maths-skills-2', K3 = 'physics-maths-skills-3', K4 = 'physics-maths-skills-4', K5 = 'physics-maths-skills-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c: string = col.gold) => circle(x, y, 3.2, { fill: c, color: c })

const errorBarPic = svg(660, 220, [
  axes(50, 190, 280, 170, 'x', 'y'),
  ...[[1, 30], [2, 58], [3, 88], [4, 112], [5, 142]].map(([i, yv]) => {
    const x = 50 + i * 50, y = 190 - yv
    return line(x, y - 10, x, y + 10, { color: col.faint }) + line(x - 4, y - 10, x + 4, y - 10, { color: col.faint }) + line(x - 4, y + 10, x + 4, y + 10, { color: col.faint }) + dot(x, y)
  }),
  line(50, 189, 310, 40, { color: col.blue }), line(50, 199, 310, 30, { color: col.rose, dash: '5 4' }), line(50, 177, 310, 52, { color: col.green, dash: '5 4' }),
  lbl(370, 50, 'Best-fit line (blue)', col.blue, 'start', 10.5), lbl(370, 74, 'Steepest line through all bars (rose)', col.rose, 'start', 10.5), lbl(370, 98, 'Shallowest line through all bars (green)', col.green, 'start', 10.5),
  lbl(370, 134, 'uncertainty in gradient =', undefined, 'start', 10.5), lbl(370, 152, '|best − worst| gradient', undefined, 'start', 10.5), lbl(370, 176, '% = uncertainty ÷ best × 100', col.gold, 'start', 10.5)
].join(''))

const tangentPic = svg(660, 220, [
  axes(50, 190, 270, 170, 't / s', 's / m'), plot(50, 190, 250, 160, t => t * t, 0, 5, 0, 25, { color: col.blue }),
  dot(150, 164.4), line(90, 195.1, 240, 118.3, { color: col.gold }),
  lbl(60, 90, 'tangent at t = 2:', col.gold, 'start', 10), lbl(60, 104, 'gradient = velocity', col.gold, 'start', 10),
  axes(380, 190, 250, 170, 't / s', 'v / m s⁻¹'), path('M 380 190 L 380 120 L 600 60 L 600 190 z', { color: col.green, fill: col.green, opacity: 0.25 }),
  `<path d="M 380 120 L 600 60" stroke="${col.green}" stroke-width="2.2"/>`, lbl(470, 150, 'area = displacement', 'currentColor', 'middle', 11)
].join(''))

const linearisePic = svg(660, 200, [
  axes(50, 170, 250, 150, 'x', 'y'), plot(50, 170, 230, 140, x => x * x, 0, 5, 0, 25, { color: col.rose }), lbl(120, 50, 'y = kxⁿ: a curve', col.rose, 'start', 10.5),
  arrow(310, 100, 360, 100, { color: col.faint }), lbl(335, 92, 'take logs', undefined, 'middle', 10),
  axes(380, 170, 250, 150, 'log x', 'log y'), line(380, 150, 610, 40, { color: col.blue }), lbl(470, 120, 'gradient = n', col.blue, 'start', 11), lbl(470, 138, 'intercept = log k', col.blue, 'start', 10.5)
].join(''))

const radPic = svg(660, 200, [
  circle(120, 120, 70, { opacity: 0.5 }), line(120, 120, 190, 120, { color: col.blue }), line(120, 120, 120 + 70 * Math.cos(-0.9), 120 + 70 * Math.sin(-0.9), { color: col.blue }),
  path(`M 190 120 A 70 70 0 0 0 ${120 + 70 * Math.cos(-0.9)} ${120 + 70 * Math.sin(-0.9)}`, { color: col.gold, width: 3 }),
  lbl(150, 135, 'r', col.blue, 'middle', 11), lbl(200, 76, 's = rθ', col.gold, 'start', 11), lbl(140, 112, 'θ', col.green, 'start', 11),
  lbl(280, 50, 'θ (radians) = arc length ÷ radius', undefined, 'start', 10.5), lbl(280, 74, '2π rad = 360°, so 1 rad ≈ 57.3°', undefined, 'start', 10.5),
  lbl(280, 108, 'Small angles (θ in radians):', col.gold, 'start', 10.5), lbl(280, 128, 'sin θ ≈ tan θ ≈ θ,   cos θ ≈ 1 − θ²/2', undefined, 'start', 10.5),
  lbl(280, 160, 'Used in: pendulum SHM, diffraction angles,', undefined, 'start', 10.5), lbl(280, 178, 'angular speed ω = θ/t', undefined, 'start', 10.5)
].join(''))

export const physicsMathsSkillsLessons: Lesson[] = [
  {
    id: 'l-phys-ms-arith', topicId: K1, subject: 'physics', title: 'Maths skills: standard form, prefixes, significant figures and estimation', minutes: 30, mode: 'learn',
    intro: 'At least 40% of A-level Physics marks need maths. This lesson covers the arithmetic skills (MS 0): units and prefixes, standard form, significant figures, and order-of-magnitude estimates, which are needed in almost every calculation.',
    blocks: [
      spec('Recognise and make use of appropriate units in calculations (MS 0.1)', 'Recognise and use expressions in decimal and standard form; use ratios, fractions and percentages; estimate results; use calculators to find and use power, exponential and logarithmic functions (MS 0.2–0.5)', 'Use an appropriate number of significant figures (MS 1.1)', 'Make order of magnitude calculations (MS 0.4)'),
      keyterms([['Standard form', 'A × 10ⁿ with 1 ≤ A < 10.'], ['Prefix', 'A multiplier on a unit, e.g. µ = 10⁻⁶.'], ['Significant figures', 'Digits that carry meaning, starting from the first non-zero digit.'], ['Order of magnitude', 'The power of ten nearest to a value.']]),
      prior(['10³ × 10⁻⁵', '10⁻²'], ['How many m in 1 km?', '10³']),
      h('Prefixes'),
      table(['Prefix', 'Symbol', 'Factor'], [['tera', 'T', '10¹²'], ['giga', 'G', '10⁹'], ['mega', 'M', '10⁶'], ['kilo', 'k', '10³'], ['centi', 'c', '10⁻²'], ['milli', 'm', '10⁻³'], ['micro', 'µ', '10⁻⁶'], ['nano', 'n', '10⁻⁹'], ['pico', 'p', '10⁻¹²'], ['femto', 'f', '10⁻¹⁵']]),
      p('**Method:** replace the prefix with its power of ten before substituting into any equation. 4.7 µF = 4.7 × 10⁻⁶ F; 25 nm = 2.5 × 10⁻⁸ m; 3.0 GHz = 3.0 × 10⁹ Hz.'),
      mistake('Squared and cubed units: 1 cm² = (10⁻² m)² = 10⁻⁴ m², not 10⁻² m². 1 mm³ = 10⁻⁹ m³. Square or cube the prefix too.'),
      tryIt(num('lpms1-1', K1, 1, 'Write 0.5 mm² in m² (as a number, e.g. 5e-7).', 5e-7, 1e-9, '0.5 × (10⁻³)² = 5 × 10⁻⁷ m².', 'm²')),
      h('Significant figures'),
      p('Give answers to the same number of significant figures as the **least precise** data used (or one more). Zeros at the start do not count (0.00407 has 3 s.f.); zeros after the decimal point at the end do (0.004070 has 4 s.f.). **Why:** an answer cannot be more precise than the measurements it came from. Keep full precision in your calculator during working and round only at the end.'),
      h('Estimation and orders of magnitude'),
      ex('Example 1', 'Estimate the gravitational potential energy gained by a person climbing a flight of stairs.', ['Assume mass ≈ 70 kg, height ≈ 3 m', 'ΔE = mgh = 70 × 9.81 × 3 ≈ 2060 J'], 'About 2 × 10³ J (order of magnitude 10³ J)'),
      p('**Why examiners ask for estimates:** they test whether you can choose sensible values and spot nonsense answers. State every assumed value. If an estimate for a person\'s kinetic energy comes out at 10⁸ J, something has gone wrong.'),
      watch('Always write the unit with the final answer. A missing or wrong unit can lose the final mark even if the number is right.'),
      exercise('Exercise · Arithmetic', [
        q('Convert 350 nm to m in standard form.', '3.5 × 10⁻⁷ m'),
        q('Give 0.0060480 to 3 significant figures.', '0.00605'),
        q('Convert 2.5 cm³ to m³.', '2.5 × 10⁻⁶ m³'),
        q('Estimate the number of atoms in 1 kg of iron (molar mass 56 g mol⁻¹).', '1000/56 × 6.0 × 10²³ ≈ 1 × 10²⁵', undefined, 'P'),
        q('Estimate the power output of a person running up stairs.', 'e.g. 70 kg × 9.81 × 3 m in 3 s ≈ 700 W (order 10² to 10³ W)', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Estimate the kinetic energy of a car travelling on a motorway. State the values you use. [2]', 2, ['Sensible values, e.g. m ≈ 1000–1500 kg, v ≈ 30 m s⁻¹ (B1)', '½mv² ≈ 5 × 10⁵ J (accept 10⁵–10⁶ J) (B1)']),
      link('PMT\'s AQA Physics maths skills notes are on the Notes tab.')
    ],
    summary: ['Replace prefixes with powers of ten first', 'Square/cube the prefix for area/volume units', 'Answer to the s.f. of the least precise data', 'Estimates: state assumptions; order of magnitude', 'Always give units'],
    checks: [mcq('lc-pms1-1', K1, 1, '1 cm² = …', ['10⁻⁴ m²', '10⁻² m²', '10² m²', '10⁻⁶ m²'], 'Square the prefix.')],
    quiz: [
      mcq('lq-pms1-1', K1, 1, 'The prefix µ means…', ['10⁻⁶', '10⁻³', '10⁻⁹', '10⁶'], 'micro.'),
      mcq('lq-pms1-2', K1, 2, 'How many significant figures in 0.004070?', ['4', '3', '6', '7'], 'Leading zeros do not count.'),
      num('lq-pms1-3', K1, 2, 'Energy (J) to raise 70 kg through 3.0 m (g = 9.81)?', 2060, 5, 'mgh.', 'J'),
      short('lq-pms1-4', K1, 2, 'Explain why a final answer should not be given to more significant figures than the data.', ['The data limit the precision (B1)', 'Extra figures imply precision that does not exist (B1)'], 'Precision.', 2)
    ]
  },
  {
    id: 'l-phys-ms-data', topicId: K2, subject: 'physics', title: 'Maths skills: uncertainties and handling data', minutes: 40, mode: 'learn',
    intro: 'Uncertainty questions appear in every paper. This lesson covers absolute, fractional and percentage uncertainty, how uncertainties combine, uncertainty from repeated readings, and finding the uncertainty in a gradient with error bars.',
    blocks: [
      spec('Use an appropriate number of significant figures; find arithmetic means; understand simple probability; identify uncertainties in measurements and use simple techniques to determine uncertainty when data are combined by addition, subtraction, multiplication, division and raising to powers (MS 1.1–1.5)', 'Determine the uncertainty in the gradient and intercept of a graph using error bars'),
      keyterms([['Absolute uncertainty', 'The ± amount, in the same unit as the measurement.'], ['Percentage uncertainty', '(absolute ÷ value) × 100%.'], ['Resolution', 'Smallest change an instrument can show.'], ['Precision', 'How close repeated readings are to each other.'], ['Accuracy', 'How close a measurement is to the true value.']]),
      prior(['10% of 25', '2.5'], ['Mean of 4, 5, 6', '5']),
      h('Where uncertainties come from'),
      p('**Single reading:** usually ± the resolution (a ruler marked in mm gives ±1 mm when both ends are read, often quoted as ±0.5 mm per end). **Repeated readings:** uncertainty = half the range. For readings 2.31, 2.35, 2.28, 2.36 s, the mean is 2.325 ≈ 2.33 s and the uncertainty is (2.36 − 2.28)/2 = ±0.04 s.'),
      h('Combining uncertainties'),
      table(['Operation', 'Rule', 'Example'], [['Add or subtract', 'Add the absolute uncertainties', '(5.0 ± 0.1) − (2.0 ± 0.1) = 3.0 ± 0.2'], ['Multiply or divide', 'Add the percentage uncertainties', 'R = V/I: 2% + 4% = 6%'], ['Raise to a power n', 'Multiply the % uncertainty by n', 'A = πd²/4: 2% in d → 4% in A'], ['Multiply by a constant', 'Percentage unchanged', 'π, 2, ½ have no uncertainty']]),
      ex('Example 1', 'V = 5.0 ± 0.1 V and I = 0.25 ± 0.01 A. Find R with its absolute uncertainty.', ['R = 5.0 / 0.25 = 20 Ω', '%V = 0.1/5.0 = 2%; %I = 0.01/0.25 = 4%', '%R = 2 + 4 = 6%', 'Absolute = 6% of 20 = 1.2 Ω'], 'R = 20 ± 1 Ω'),
      p('**Why percentages add for products:** a quantity that is 2% too big multiplied by one 4% too big is about 6% too big (1.02 × 1.04 ≈ 1.06). For a sum, an error of 0.1 in each part adds as 0.2 regardless of size, so absolute uncertainties add.'),
      tryIt(num('lpms2-1', K2, 2, 'd = 0.50 ± 0.01 mm. Percentage uncertainty in the cross-sectional area?', 4, 0.01, '2% × 2.', '%')),
      h('Uncertainty in a gradient'),
      diagram(errorBarPic, 'Draw error bars, a best-fit line and a worst acceptable line.'),
      p('Plot error bars on each point. Draw the line of best fit, then the steepest (or shallowest) straight line that still passes through all the error bars. The uncertainty in the gradient is the difference between the best and worst gradients; similarly for the intercept.'),
      mistake('Precision is not accuracy. Readings 9.11, 9.12, 9.11 m s⁻² for g are precise but inaccurate: a systematic error is present. Repeating does not remove systematic error.'),
      watch('Uncertainties are usually given to 1 significant figure, and the value rounded to the same decimal place: 20 ± 1 Ω, not 20.0 ± 1.2 Ω.'),
      exercise('Exercise · Uncertainties', [
        q('Readings: 4.2, 4.6, 4.4, 4.5 cm. Give mean ± uncertainty.', '4.4 ± 0.2 cm'),
        q('A length is 1.25 ± 0.05 m. Percentage uncertainty?', '4%'),
        q('E = ½mv²: m ± 1%, v ± 3%. % uncertainty in E?', '1 + 2 × 3 = 7%'),
        q('Two lengths 12.4 ± 0.1 cm and 8.2 ± 0.1 cm are subtracted. Give the result.', '4.2 ± 0.2 cm', undefined, 'P'),
        q('Explain the difference between random and systematic errors, with an example of each.', 'Random: unpredictable scatter (reaction time), reduced by repeats. Systematic: same shift each time (zero error), not reduced by repeats', undefined, 'E')
      ]),
      h('Exam question'),
      exam('The diameter of a wire is 0.36 ± 0.01 mm and its length is 1.200 ± 0.002 m. Calculate the percentage uncertainty in the volume of the wire. [3]', 3, ['%d = 2.8% (B1)', '%L = 0.17% (B1)', '%V = 2 × 2.8 + 0.17 = 5.7% (A1)']),
      link('PMT\'s AQA Physics maths skills notes are on the Notes tab.')
    ],
    summary: ['Repeats: uncertainty = half range', '+ and −: add absolute uncertainties', '× and ÷: add percentage uncertainties', 'Powers: multiply % by the power', 'Gradient uncertainty from best and worst lines'],
    checks: [mcq('lc-pms2-1', K2, 2, 'When two quantities are divided, their uncertainties combine by…', ['adding percentage uncertainties', 'adding absolute uncertainties', 'multiplying them', 'taking the larger one'], 'Products/quotients.')],
    quiz: [
      num('lq-pms2-1', K2, 2, 'V = 5.0 ± 0.1 V, I = 0.25 ± 0.01 A. Absolute uncertainty in R (Ω)?', 1.2, 0.01, '6% of 20.', 'Ω'),
      num('lq-pms2-2', K2, 2, 'A wire has d = 0.36 ± 0.01 mm and L = 1.200 ± 0.002 m. Percentage uncertainty in its volume (1 d.p.)?', 5.7, 0.1, '2 × 2.78 + 0.17.', '%'),
      mcq('lq-pms2-3', K2, 2, 'Repeating readings and averaging reduces…', ['random error', 'systematic error', 'zero error', 'resolution'], 'Random.'),
      short('lq-pms2-4', K2, 2, 'Describe how to find the uncertainty in a gradient.', ['Draw error bars and a line of best fit (B1)', 'Draw the steepest/shallowest line through all error bars; uncertainty = difference in gradients (B1)'], 'Worst line.', 2)
    ]
  },
  {
    id: 'l-phys-ms-algebra', topicId: K3, subject: 'physics', title: 'Maths skills: algebra, rearranging and proportionality', minutes: 30, mode: 'learn',
    intro: 'Rearranging equations correctly and reasoning with proportionality saves time and marks. This lesson covers the algebra symbols, changing the subject, and "what happens if" proportionality questions.',
    blocks: [
      spec('Understand and use the symbols =, <, <<, >>, >, ∝, ≈, Δ (MS 2.1)', 'Change the subject of an equation, including non-linear equations (MS 2.2)', 'Substitute numerical values into algebraic equations using appropriate units (MS 2.3)', 'Solve algebraic equations, including quadratic equations (MS 2.4)', 'Use logarithms in relation to quantities that range over several orders of magnitude (MS 2.5)'),
      keyterms([['∝', 'Directly proportional to.'], ['≈', 'Approximately equal to.'], ['Δ', 'Change in (final − initial).'], ['<<', 'Much less than: one quantity is negligible compared with the other.']]),
      prior(['Make a the subject of v = u + at', 'a = (v − u)/t'], ['If y ∝ x², what happens to y when x triples?', '× 9']),
      h('Changing the subject'),
      ex('Example 1', 'Rearrange E = ½mv² for v and find v when E = 1.2 kJ and m = 0.80 kg.', ['Multiply by 2: 2E = mv²', 'Divide by m: v² = 2E/m', 'Square root: v = √(2E/m)', 'v = √(2 × 1200 / 0.80)'], 'v = 54.8 m s⁻¹'),
      p('**Method:** undo operations in reverse order, doing the same to both sides. With exponentials, take ln: from N = N₀e^(−λt), ln(N/N₀) = −λt, so t = ln(N₀/N)/λ.'),
      tryIt(mcq('lpms3-1', K3, 2, 'Rearranging T = 2π√(l/g) for g gives…', ['g = 4π²l/T²', 'g = 2πl/T', 'g = T²/(4π²l)', 'g = 4π²T²/l'], 'Square both sides first.')),
      h('Proportionality reasoning'),
      table(['Relationship', 'If x doubles, y…', 'Physics example'], [['y ∝ x', '× 2', 'F = kx'], ['y ∝ x²', '× 4', 'Eₖ ∝ v²'], ['y ∝ 1/x', '÷ 2', 'R ∝ 1/A'], ['y ∝ 1/x²', '÷ 4', 'Gravitational force ∝ 1/r²'], ['y ∝ √x', '× √2 ≈ 1.41', 'T ∝ √l']]),
      ex('Example 2', 'The radius of a wire is halved (same length and material). What happens to its resistance?', ['R = ρL/A and A = πr²', 'Halving r makes A a quarter', 'R ∝ 1/A'], 'R becomes 4 times larger'),
      mistake('Substituting before rearranging leads to arithmetic slips with messy numbers. Rearrange symbolically first, then substitute once.'),
      watch('Use "much less than" (<<) to justify an approximation, e.g. "r << R so the internal resistance can be ignored".'),
      exercise('Exercise · Algebra', [
        q('Make s the subject of v² = u² + 2as.', 's = (v² − u²)/(2a)'),
        q('The speed of a car doubles. By what factor does its kinetic energy increase?', '4'),
        q('Rearrange N = N₀e^(−λt) to make t the subject.', 't = (1/λ) ln(N₀/N)'),
        q('Distance from a point source triples. What fraction of intensity remains?', '1/9', undefined, 'P'),
        q('Solve 4.9t² − 10t − 2 = 0 for the positive root.', 't = 2.22', undefined, 'E')
      ]),
      h('Exam question'),
      exam('The period of a pendulum is T = 2π√(l/g). The length is increased by a factor of 4. State and explain the effect on T. [2]', 2, ['T ∝ √l (B1)', 'T doubles (B1)']),
      link('PMT\'s AQA Physics maths skills notes are on the Notes tab.')
    ],
    summary: ['Rearrange symbolically before substituting', 'Undo operations in reverse; ln to undo e', 'y ∝ xⁿ: x × k gives y × kⁿ', 'Δ = change; << justifies approximations', 'Check answers for sense and units'],
    checks: [mcq('lc-pms3-1', K3, 2, 'If F ∝ 1/r² and r doubles, F…', ['quarters', 'halves', 'doubles', 'quadruples'], '1/2².')],
    quiz: [
      num('lq-pms3-1', K3, 2, 'E = 1.2 kJ, m = 0.80 kg. v from E = ½mv² (m s⁻¹)?', 54.8, 0.1, '√(2E/m).', 'm s⁻¹'),
      mcq('lq-pms3-2', K3, 2, 'A wire\'s radius is halved. Its resistance…', ['quadruples', 'doubles', 'halves', 'is unchanged'], 'A ∝ r².'),
      mcq('lq-pms3-3', K3, 1, 'The symbol Δ means…', ['change in', 'approximately', 'proportional to', 'much less than'], 'Delta.'),
      short('lq-pms3-4', K3, 2, 'Make t the subject of s = ut + ½at² when u = 0.', ['t² = 2s/a (M1)', 't = √(2s/a) (A1)'], 'Rearrange.', 2)
    ]
  },
  {
    id: 'l-phys-ms-graphs', topicId: K4, subject: 'physics', title: 'Maths skills: graphs, gradients, areas and logarithmic plots', minutes: 40, mode: 'learn',
    intro: 'Graphs are how physicists test relationships. This lesson covers comparing equations with y = mx + c, linearising with logs, gradients of tangents for rates of change, areas under graphs, and plotting good graphs.',
    blocks: [
      spec('Translate information between graphical, numerical and algebraic forms (MS 3.1)', 'Plot two variables from experimental or other data; understand that y = mx + c represents a linear relationship (MS 3.2–3.3)', 'Determine the slope and intercept of a linear graph; calculate rate of change from a graph showing a linear relationship; draw and use the slope of a tangent to a curve as a measure of rate of change (MS 3.4–3.6)', 'Distinguish between instantaneous rate of change and average rate of change; understand the possible physical significance of the area between a curve and the x-axis and be able to calculate it or estimate it by graphical methods (MS 3.7–3.8)', 'Use logarithmic plots to test exponential and power law variations; sketch relationships which are modelled by y = k/x, y = kx², y = kx, y = sin x, y = cos x, y = e^(±x) (MS 3.9–3.12)'),
      keyterms([['Gradient', 'Δy/Δx: rate of change of y with x.'], ['Tangent', 'A straight line touching a curve at one point; its gradient is the instantaneous rate of change.'], ['Linearising', 'Rearranging an equation so a plot gives a straight line.'], ['Log-log plot', 'log y against log x; tests y = kxⁿ.']]),
      prior(['Gradient of a line through (0, 2) and (4, 10)', '2'], ['log(ab)', 'log a + log b']),
      h('Skill 1: y = mx + c'),
      p('To test a relationship, rearrange it into y = mx + c and match the terms. For V = ε − Ir: y = V, x = I, gradient = −r, intercept = ε. For T² = (4π²/g)l: y = T², x = l, gradient = 4π²/g, intercept 0. **Why:** a straight line is easy to judge by eye and its gradient uses all the data.'),
      h('Skill 2: gradients and areas'),
      diagram(tangentPic, 'Left: the gradient of a tangent gives the instantaneous rate. Right: the area under a v–t graph gives displacement.'),
      table(['Graph', 'Gradient', 'Area under'], [['s–t', 'velocity', '—'], ['v–t', 'acceleration', 'displacement'], ['F–x', 'spring constant k', 'work done / energy stored'], ['I–t', '—', 'charge'], ['Q–V (capacitor)', 'capacitance', 'energy stored'], ['F–t', '—', 'impulse (change in momentum)']]),
      p('**Gradient of a curve:** draw a tangent at the point, make the triangle as large as possible (at least half the grid), and read Δy/Δx from it. **Area under a curve:** count squares (including more than half squares) and multiply by the value of one square, or split into trapezia.'),
      tryIt(mcq('lpms4-1', K4, 1, 'The area under a force–extension graph gives…', ['work done (energy stored)', 'the spring constant', 'acceleration', 'power'], 'F × x.')),
      h('Skill 3: logarithmic plots'),
      diagram(linearisePic, 'Taking logs turns a power law into a straight line.'),
      p('**Power law y = kxⁿ:** log y = n log x + log k, so log y against log x is a straight line of gradient n. **Exponential y = Ae^(−bx):** ln y = −bx + ln A, so ln y against x is a straight line of gradient −b. Use the log plot that gives a straight line to decide which model fits.'),
      ex('Example 1', 'For y = 5x², find the gradient of log y against log x between x = 1 and x = 3.', ['log y = log 5 + 2 log x', 'Δ(log y) = log 45 − log 5 = 0.954; Δ(log x) = log 3 = 0.477'], 'Gradient = 2 = n'),
      mistake('Plotting a graph with points crowded into a corner. Choose scales so the data fill at least half of the grid in both directions, and label axes with quantity / unit, e.g. "t / s".'),
      watch('When reading a gradient, show the triangle on the graph and the values you read. Examiners check the triangle is large.'),
      exercise('Exercise · Graphs', [
        q('What does the gradient of a v–t graph represent?', 'Acceleration'),
        q('What quantity should be plotted to get a straight line from E = ½kx²?', 'E against x² (gradient k/2)'),
        q('A plot of ln A against t has gradient −0.0231 s⁻¹. Find the half-life.', 'λ = 0.0231; t½ = ln 2/λ = 30.0 s'),
        q('Explain why a tangent is needed to find the instantaneous velocity from a curved s–t graph.', 'Velocity changes; the gradient at a point is the gradient of the tangent there', undefined, 'P'),
        q('Describe how to test whether y = kxⁿ and find n.', 'Plot log y against log x; straight line confirms; gradient = n', undefined, 'E')
      ]),
      h('Exam question'),
      exam('The intensity I of radiation is thought to vary as I = k/dⁿ. Explain how a graph could be used to find n. [3]', 3, ['log I = log k − n log d (B1)', 'Plot log I against log d (B1)', 'Gradient = −n (B1)']),
      link('PMT\'s AQA Physics maths skills notes are on the Notes tab.')
    ],
    summary: ['Match to y = mx + c to linearise', 'Tangent gradient = instantaneous rate', 'Area under: v–t displacement, F–x work, I–t charge', 'y = kxⁿ: log–log gradient n', 'y = Ae^(−bx): ln y against x gradient −b'],
    checks: [mcq('lc-pms4-1', K4, 2, 'To test y = Ae^(−bx), plot…', ['ln y against x', 'log y against log x', 'y against x²', 'y against 1/x'], 'Exponential.')],
    quiz: [
      mcq('lq-pms4-1', K4, 1, 'The area under a current–time graph gives…', ['charge', 'voltage', 'power', 'resistance'], 'Q = It.'),
      num('lq-pms4-2', K4, 2, 'log y against log x has gradient for y = 5x³?', 3, 0, 'n = 3.'),
      num('lq-pms4-3', K4, 2, 'ln A against t has gradient −0.0231 s⁻¹. Half-life (s)?', 30.0, 0.1, 'ln 2 / 0.0231.', 's'),
      short('lq-pms4-4', K4, 2, 'State how to find the instantaneous rate of change from a curved graph.', ['Draw a tangent at the point (B1)', 'Gradient of the tangent = Δy/Δx using a large triangle (B1)'], 'Tangent.', 2)
    ]
  },
  {
    id: 'l-phys-ms-geometry', topicId: K5, subject: 'physics', title: 'Maths skills: geometry, trigonometry and radians', minutes: 30, mode: 'learn',
    intro: 'Physics uses trigonometry for resolving vectors, radians for circular motion and oscillations, and areas and volumes everywhere. This lesson collects those skills (MS 4), including the small-angle approximations.',
    blocks: [
      spec('Use angles in regular 2D and 3D structures (MS 4.1)', 'Visualise and represent 2D and 3D forms including 2D representations of 3D objects (MS 4.2)', 'Calculate areas of triangles, circumferences and areas of circles, surface areas and volumes of rectangular blocks, cylinders and spheres (MS 4.3)', 'Use Pythagoras\' theorem, and the angle sum of a triangle; use sin, cos and tan in physical problems; use of small-angle approximations including sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 for small θ where appropriate; understand the relationship between degrees and radians and translate from one to the other (MS 4.4–4.7)'),
      keyterms([['Radian', 'The angle where the arc length equals the radius; 2π rad = 360°.'], ['Resolving', 'Splitting a vector into perpendicular components F cos θ and F sin θ.'], ['Small-angle approximation', 'For small θ in radians, sin θ ≈ tan θ ≈ θ and cos θ ≈ 1.']]),
      prior(['sin 30°', '0.5'], ['Area of a circle radius r', 'πr²']),
      h('Resolving and Pythagoras'),
      p('A vector F at angle θ to the horizontal has components F cos θ (horizontal, adjacent) and F sin θ (vertical, opposite). Two perpendicular components combine with Pythagoras: magnitude √(x² + y²), direction tan⁻¹(y/x). **Why cos for adjacent:** cos θ = adjacent/hypotenuse, and F is the hypotenuse.'),
      ex('Example 1', 'A 20 N force acts at 35° above the horizontal. Find its components.', ['Horizontal: 20 cos 35° = 16.4 N', 'Vertical: 20 sin 35° = 11.5 N'], '16.4 N and 11.5 N'),
      h('Radians and small angles'),
      diagram(radPic, 'A radian is defined by arc length = radius.'),
      p('To convert, multiply degrees by π/180: 30° = 0.524 rad. Radians are needed in ω = θ/t, s = rθ, and the SHM equations. **Small angles:** for θ = 0.1 rad, sin θ = 0.0998, an error of only 0.17%. This is why pendulums obey SHM only for small swings, and why fringe-spacing formulae use sin θ ≈ tan θ.'),
      tryIt(num('lpms5-1', K5, 1, 'Convert 30° to radians (3 d.p.).', 0.524, 0.001, '30 × π/180.', 'rad')),
      mistake('Using a calculator in degree mode when the formula needs radians (e.g. x = A cos ωt). Check the mode before every SHM or circular-motion calculation.'),
      h('Areas and volumes'),
      table(['Shape', 'Formula'], [['Circle', 'C = 2πr, A = πr²'], ['Sphere', 'A = 4πr², V = (4/3)πr³'], ['Cylinder', 'V = πr²h, curved area 2πrh'], ['Triangle', 'A = ½ × base × height']]),
      ex('Example 2', 'Find the volume of a sphere of radius 5.0 cm in m³.', ['r = 0.050 m', 'V = (4/3)π(0.050)³'], '5.24 × 10⁻⁴ m³'),
      watch('Diameter or radius? Micrometers measure diameter; the formula needs radius, or use A = πd²/4 directly.'),
      exercise('Exercise · Geometry and trigonometry', [
        q('Find the resultant of perpendicular forces 6 N and 8 N.', '10 N at 53° to the 6 N force'),
        q('Convert 2.0 rad to degrees.', '115°'),
        q('Find the surface area of a sphere of radius 0.20 m.', '0.503 m²'),
        q('For θ = 10°, compare sin θ with θ in radians.', 'θ = 0.1745 rad, sin θ = 0.1736: 0.5% difference', undefined, 'P'),
        q('Explain why the small-angle approximation fails for large angles.', 'sin θ curves away from θ as θ grows; difference becomes significant (at 30° the error is about 5%)', undefined, 'E')
      ]),
      h('Exam question'),
      exam('A child pulls a sledge with a force of 50 N at 30° above the horizontal. Calculate the horizontal component of the force. [1]', 1, ['50 cos 30° = 43 N (B1)']),
      link('PMT\'s AQA Physics maths skills notes are on the Notes tab.')
    ],
    summary: ['Components F cos θ and F sin θ; Pythagoras to recombine', '2π rad = 360°; degrees × π/180', 'Small θ (rad): sin θ ≈ tan θ ≈ θ, cos θ ≈ 1', 'Sphere V = 4πr³/3, A = 4πr²', 'Check calculator mode'],
    checks: [mcq('lc-pms5-1', K5, 1, 'The horizontal component of a force F at θ above the horizontal is…', ['F cos θ', 'F sin θ', 'F tan θ', 'F/cos θ'], 'Adjacent.')],
    quiz: [
      num('lq-pms5-1', K5, 1, '20 N at 35°: horizontal component (N)?', 16.4, 0.1, '20 cos 35°.', 'N'),
      num('lq-pms5-2', K5, 2, 'Volume of a sphere of radius 5.0 cm, in units of 10⁻⁴ m³?', 5.24, 0.01, '(4/3)π(0.05)³.'),
      mcq('lq-pms5-3', K5, 2, 'The small-angle approximation sin θ ≈ θ requires θ in…', ['radians', 'degrees', 'gradians', 'any unit'], 'Radians.'),
      short('lq-pms5-4', K5, 2, 'Convert 45° to radians, giving an exact answer and a decimal.', ['π/4 (B1)', '0.785 rad (B1)'], 'Conversion.', 2)
    ]
  }
]
