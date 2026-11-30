import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// AQA 7517 section 4.5.1 to 4.5.4 (data representation, numbers): number systems, number bases, units of information,
// fixed and floating point (with normalisation, range, precision, underflow and overflow), rounding, absolute and
// relative errors. Two's complement integers are l-cs-twos. Every conversion and error value here was checked in Python.

const D1 = 'cs-datarep-1', D2 = 'cs-datarep-2', D3 = 'cs-datarep-3', D5 = 'cs-datarep-5', D6 = 'cs-datarep-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const bits = (x: number, y: number, s: string, heads: string[] = [], cw = 36, c: string = col.blue) =>
  s.split('').map((b, i) => box(x + i * cw, y, cw, 30, '', { color: c }) + lbl(x + i * cw + cw / 2, y + 20, b, undefined, 'middle', 13) + (heads[i] ? lbl(x + i * cw + cw / 2, y - 8, heads[i], undefined, 'middle', 9.5) : '')).join('')

const setsPic = svg(660, 230, [
  box(20, 20, 620, 195, '', { color: col.purple }), lbl(34, 40, 'ℝ  real numbers', col.purple, 'start', 11.5),
  box(36, 52, 400, 150, '', { color: col.blue }), lbl(50, 72, 'ℚ  rational', col.blue, 'start', 11.5),
  box(52, 84, 260, 106, '', { color: col.green }), lbl(66, 104, 'ℤ  integers', col.green, 'start', 11.5),
  box(68, 114, 124, 66, '', { color: col.gold }), lbl(80, 134, 'ℕ  natural', col.gold, 'start', 11.5), lbl(80, 158, '0, 1, 2, 17', undefined, 'start', 10.5),
  lbl(206, 150, '−3, −1, −250', undefined, 'start', 10.5),
  lbl(326, 132, '½, −0.75', undefined, 'start', 10.5), lbl(326, 150, '0.333… = ⅓', undefined, 'start', 10.5),
  lbl(460, 100, 'Irrational', col.rose, 'start', 11.5), lbl(460, 122, '√2, π, e', undefined, 'start', 10.5), lbl(460, 142, 'cannot be written', undefined, 'start', 10), lbl(460, 158, 'as p/q', undefined, 'start', 10)
].join(''))

const hexPic = svg(660, 170, [
  bits(60, 40, '10110110', ['128', '64', '32', '16', '8', '4', '2', '1'], 40),
  line(62, 82, 218, 82, { color: col.gold }), line(222, 82, 378, 82, { color: col.purple }),
  lbl(140, 102, '1011 = 8+2+1 = 11 = B', col.gold, 'middle', 10.5), lbl(300, 102, '0110 = 4+2 = 6', col.purple, 'middle', 10.5),
  lbl(140, 124, '(16s digit)', undefined, 'middle', 9.5), lbl(300, 124, '(1s digit)', undefined, 'middle', 9.5),
  lbl(420, 48, '10110110₂', col.blue, 'start', 12),
  lbl(420, 72, '= 128 + 32 + 16 + 4 + 2', undefined, 'start', 10.5), lbl(420, 92, '= 182₁₀', undefined, 'start', 10.5),
  lbl(420, 116, '= B6₁₆', col.gold, 'start', 12), lbl(420, 138, 'check: 11 × 16 + 6 = 182', undefined, 'start', 10.5)
].join(''))

const unitsPic = (() => {
  const rows: [string, string, number][] = [['kilo / kibi', '10³ vs 2¹⁰', 1.024], ['mega / mebi', '10⁶ vs 2²⁰', 1.048576], ['giga / gibi', '10⁹ vs 2³⁰', 1.073741824], ['tera / tebi', '10¹² vs 2⁴⁰', 1.099511628]]
  const out: string[] = []
  rows.forEach(([n, pw, r], i) => {
    const y = 34 + i * 42
    out.push(lbl(20, y + 6, n, undefined, 'start', 10.5), lbl(20, y + 20, pw, undefined, 'start', 9.5))
    out.push(`<rect x="140" y="${y - 6}" width="400" height="11" fill="${col.blue}" opacity="0.8"/>`, `<rect x="140" y="${y + 9}" width="${(400 * r).toFixed(1)}" height="11" fill="${col.gold}" opacity="0.8"/>`)
    out.push(lbl(140 + 400 * r + 8, y + 18, `+${((r - 1) * 100).toFixed(1)}%`, col.gold, 'start', 10))
  })
  out.push(`<rect x="140" y="194" width="14" height="9" fill="${col.blue}"/>`, lbl(160, 202, 'decimal prefix (powers of 10)', undefined, 'start', 10),
    `<rect x="360" y="194" width="14" height="9" fill="${col.gold}"/>`, lbl(380, 202, 'binary prefix (powers of 2)', undefined, 'start', 10))
  return svg(660, 214, out.join(''))
})()

const fixedPic = svg(660, 150, [
  bits(150, 40, '01101010', ['8', '4', '2', '1', '½', '¼', '⅛', '1/16'], 44),
  circle(326, 72, 4, { color: col.gold, fill: col.gold }), lbl(326, 92, 'binary point (fixed)', col.gold, 'middle', 10),
  lbl(20, 60, '4 integer bits', undefined, 'start', 10), lbl(20, 76, '4 fractional bits', undefined, 'start', 10),
  lbl(326, 124, '4 + 2 + ½ + ⅛ = 6.625', col.blue, 'middle', 12)
].join(''))

const floatPic = svg(660, 170, [
  bits(40, 40, '01101000', ['−1', '½', '¼', '⅛', '1/16', '1/32', '1/64', '1/128'], 36),
  circle(76, 72, 4, { color: col.gold, fill: col.gold }),
  bits(380, 40, '0011', ['−8', '4', '2', '1'], 36, col.purple),
  lbl(184, 92, 'Mantissa: two\'s complement,', col.blue, 'middle', 10), lbl(184, 106, 'point after the first bit', col.blue, 'middle', 10),
  lbl(452, 92, 'Exponent: two\'s complement', col.purple, 'middle', 10), lbl(452, 106, 'integer = 3', col.purple, 'middle', 10),
  lbl(330, 140, 'Value = 0.1101 × 2³: move the point 3 places right → 110.1₂ = 4 + 2 + ½ = 6.5', undefined, 'middle', 11)
].join(''))

const normPic = svg(660, 180, [
  lbl(20, 22, 'Unnormalised', col.rose, 'start', 11), bits(40, 32, '00011010', [], 34), circle(74, 64, 3.5, { color: col.gold, fill: col.gold }), lbl(330, 52, 'exponent 0101 = 5', col.purple, 'start', 10.5),
  arrow(150, 70, 150, 110, { color: col.gold }), lbl(162, 94, 'shift mantissa left 2, subtract 2 from exponent', col.gold, 'start', 10),
  lbl(20, 122, 'Normalised', col.green, 'start', 11), bits(40, 132, '01101000', [], 34), circle(74, 164, 3.5, { color: col.gold, fill: col.gold }), lbl(330, 152, 'exponent 0011 = 3', col.purple, 'start', 10.5),
  lbl(500, 30, 'Normalised mantissa', undefined, 'start', 10.5), lbl(500, 48, 'positive: starts 0.1', col.green, 'start', 10.5), lbl(500, 66, 'negative: starts 1.0', col.green, 'start', 10.5),
  lbl(500, 140, 'Both = 0.1101 × 2³', undefined, 'start', 10.5), lbl(500, 158, '= 6.5', undefined, 'start', 10.5)
].join(''))

const rangePic = (() => {
  const X = (v: number) => 40 + v * 72.5, out: string[] = []
  out.push(lbl(40, 22, 'Fixed point (1 fractional bit): values evenly spaced', col.blue, 'start', 10.5), line(40, 48, 620, 48))
  for (let v = 0; v <= 7.5; v += 0.5) out.push(line(X(v), 40, X(v), 56, { color: col.blue, width: 1.6 }))
  out.push(lbl(40, 108, 'Floating point (mantissa 0.1xx, small exponent): gaps grow with size', col.gold, 'start', 10.5), line(40, 134, 620, 134))
  const fl: number[] = []
  for (let e = -1; e <= 3; e++) for (const m of [0.5, 0.625, 0.75, 0.875]) fl.push(m * 2 ** e)
  fl.forEach(v => out.push(line(X(v), 126, X(v), 142, { color: col.gold, width: 1.6 })))
  for (let v = 0; v <= 8; v++) out.push(lbl(X(v), 76, String(v), undefined, 'middle', 9.5), lbl(X(v), 162, String(v), undefined, 'middle', 9.5))
  out.push(lbl(620, 186, 'Float: fine precision near 0, coarse for large values, much wider range for the same bits', undefined, 'end', 10))
  return svg(660, 196, out.join(''))
})()

const errorPic = (() => {
  const X = (v: number) => 60 + (v - 6.2) * 3600, out: string[] = []
  out.push(line(40, 70, 620, 70))
  out.push(line(X(6.25), 62, X(6.25), 78, { color: col.blue, width: 2 }), lbl(X(6.25), 92, '6.25', col.blue, 'middle', 10.5), lbl(X(6.25), 106, '0110.0100', undefined, 'middle', 9.5))
  out.push(line(X(6.3125), 62, X(6.3125), 78, { color: col.blue, width: 2 }), lbl(X(6.3125), 92, '6.3125', col.blue, 'middle', 10.5), lbl(X(6.3125), 106, '0110.0101', undefined, 'middle', 9.5))
  out.push(circle(X(6.3), 70, 5, { color: col.gold, fill: col.gold }), lbl(X(6.3), 48, 'actual value 6.3', col.gold, 'middle', 10.5))
  out.push(line(X(6.25), 124, X(6.3), 124, { color: col.rose }), line(X(6.25), 118, X(6.25), 130, { color: col.rose }), line(X(6.3), 118, X(6.3), 130, { color: col.rose }), lbl((X(6.25) + X(6.3)) / 2, 146, 'truncate: error 0.05', col.rose, 'middle', 10))
  out.push(line(X(6.3), 124, X(6.3125), 124, { color: col.green }), line(X(6.3125), 118, X(6.3125), 130, { color: col.green }), lbl(X(6.3125) + 10, 146, 'round: error 0.0125', col.green, 'start', 10))
  out.push(lbl(40, 22, 'Storing 6.3 in 8-bit fixed point with 4 fractional bits (steps of 1/16 = 0.0625)', undefined, 'start', 10.5))
  return svg(660, 160, out.join(''))
})()

export const csDataRep1Lessons: Lesson[] = [
  {
    id: 'l-cs-numsystems', topicId: D1, subject: 'cs', title: 'Number systems: natural, integer, rational, irrational, real and ordinal', minutes: 25, mode: 'revise',
    intro: 'Before looking at how computers store numbers, AQA wants you to know the families numbers fall into and the symbols for them. This lesson covers ℕ, ℤ, ℚ and ℝ, irrational numbers, ordinal numbers, and why we count with natural numbers but measure with real numbers.',
    blocks: [
      spec('Be familiar with the concept of a natural number and the set ℕ of natural numbers (including zero) (4.5.1.1)', 'Be familiar with the concept of an integer and the set ℤ of integers (4.5.1.2)', 'Be familiar with the concept of a rational number and the set ℚ of rational numbers, and that this set includes the integers (4.5.1.3)', 'Be familiar with the concept of an irrational number (4.5.1.4)', 'Be familiar with the concept of a real number and the set ℝ of real numbers, which includes the natural numbers, the rational numbers, and the irrational numbers (4.5.1.5)', 'Be familiar with the concept of ordinal numbers and their use to describe the numerical positions of objects (4.5.1.6)', 'Be familiar with the use of natural numbers for counting and real numbers for measurement (4.5.1.7)'),
      keyterms([['Natural number ℕ', 'The counting numbers including zero: {0, 1, 2, 3, …}.'], ['Integer ℤ', 'Whole numbers, positive, negative or zero: {…, −2, −1, 0, 1, 2, …}.'], ['Rational ℚ', 'Any number that can be written as p/q where p and q are integers and q ≠ 0.'], ['Irrational', 'A real number that cannot be written as a fraction, e.g. √2, π. Its decimal never ends or repeats.'], ['Real ℝ', 'All rational and irrational numbers: every point on the number line, used for measurement.'], ['Ordinal number', 'A number that gives a position in an ordered list: 1st, 2nd, 3rd.']]),
      prior(['Is 0.75 a fraction?', 'Yes: 3/4'], ['Is −4 a whole number?', 'Yes, a negative whole number'], ['Does the decimal for π ever repeat?', 'No']),
      h('Skill 1: the sets and how they nest'),
      diagram(setsPic, 'Each set sits inside the next: every natural number is an integer, every integer is rational, every rational is real.'),
      p('**Why each set is needed:** natural numbers can count, but you cannot subtract 5 from 3 inside them, so we extend to the integers. Integers cannot divide 1 by 3, so we extend to the rationals. Rationals still miss lengths such as the diagonal of a unit square (√2), so we extend to the reals. Each new set fixes an operation the previous one could not do.'),
      table(['Number', 'ℕ', 'ℤ', 'ℚ', 'ℝ'], [['7', '✓', '✓', '✓ (7/1)', '✓'], ['−7', '', '✓', '✓', '✓'], ['0.125', '', '', '✓ (1/8)', '✓'], ['0.3̇ (recurring)', '', '', '✓ (1/3)', '✓'], ['√2', '', '', '', '✓ (irrational)']]),
      watch('AQA includes zero in ℕ. Some maths textbooks do not, but for this exam ℕ = {0, 1, 2, …}.'),
      ex('Example 1.1: classify', 'Give the smallest set from ℕ, ℤ, ℚ, ℝ that contains each of: −12, 2.5, π, 0.', ['−12 is a whole number but negative, so not in ℕ: ℤ', '2.5 = 5/2: ℚ', 'π cannot be written as a fraction: irrational, so only ℝ', '0 is a natural number (AQA includes it): ℕ'], 'ℤ, ℚ, ℝ, ℕ'),
      mistake('A recurring decimal is not irrational. 0.142857142857… repeats, so it is rational (it equals 1/7). Irrational decimals never end and never repeat.'),
      tryIt(mcq('lpns-1', D1, 1, 'Which set is the smallest containing −3?', ['ℤ', 'ℕ', 'ℚ', 'ℝ'], 'A negative whole number is an integer.')),
      h('Skill 2: ordinal numbers, counting and measuring'),
      p('A **cardinal** number says how many (there are 5 items). An **ordinal** number says which position (the 5th item). In computing, ordinals appear every time we index: the third element of a list, the second field of a record. Arrays in most languages start at index 0, so the "1st" element has index 0, a common source of off-by-one errors.'),
      p('**Counting uses natural numbers** because you can only have a whole, non-negative number of things: 3 students, 0 errors. **Measurement uses real numbers** because quantities such as length, time and temperature can take any value in a range, including irrational ones like the circumference of a circle. This is why a program stores a count in an integer type and a measurement in a real (float) type.'),
      tip('If an exam asks why a variable should be an integer rather than a real, say it is used for counting, so it can only take whole values.'),
      exercise('Exercise A · Number systems', [
        q('Give the smallest set containing: 19, −0.4, √9, √5.', 'ℕ, ℚ, ℕ (√9 = 3), ℝ'),
        q('Explain why 0.5̇ is rational.', 'It equals 5/9, a ratio of two integers'),
        q('A program stores the number of goals in a match and a sprinter\'s time. Which set best describes each and why?', 'Goals: ℕ, counting whole non-negative items. Time: ℝ, a measurement that can take any value', undefined, 'P'),
        q('Explain what is meant by an ordinal number, with an example from programming.', 'A number giving position in an ordered sequence; e.g. the 3rd item of an array, index 2 in a zero-based array', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('State the set of numbers that π belongs to and explain why it does not belong to ℚ. [2]', 2, ['ℝ / real numbers (B1)', 'It cannot be expressed as a fraction / ratio of two integers (B1)']),
      exam('Explain the difference between how natural numbers and real numbers are used. [2]', 2, ['Natural numbers are used for counting (B1)', 'Real numbers are used for measurement (B1)']),
      stretch('How computers store these sets', [p('A computer can store natural numbers and integers exactly (up to a limit set by the number of bits), using unsigned binary or two\'s complement. Some rationals, like 0.5 or 0.375, have exact binary forms, but most, like 0.1, recur forever in binary, and no irrational can ever be stored exactly. Real-number types are always approximations; the floating point lesson shows how.')]),
      link('PMT\'s AQA CS 4.5 notes on number systems are on the Notes tab.')
    ],
    summary: ['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; AQA counts 0 as natural', 'Rational: p/q with integers p, q (q ≠ 0); recurring decimals are rational', 'Irrational: real but not a fraction, e.g. √2, π', 'Ordinal numbers give position (1st, 2nd)', 'Count with ℕ, measure with ℝ'],
    checks: [mcq('lc-pns-1', D1, 1, 'Which is irrational?', ['√3', '0.3̇', '−3', '3/7'], '√3 cannot be written as a fraction.')],
    quiz: [
      mcq('lq-pns-1', D1, 1, 'The set ℤ is the set of…', ['integers', 'natural numbers', 'rational numbers', 'real numbers'], 'ℤ = integers.'),
      mcq('lq-pns-2', D1, 1, 'Which number is rational but not an integer?', ['−0.25', '−4', '√2', 'π'], '−0.25 = −1/4.'),
      mcq('lq-pns-3', D1, 2, '0.272727… recurring is…', ['rational', 'irrational', 'an integer', 'natural'], 'It equals 3/11.'),
      mcq('lq-pns-4', D1, 1, '"The 4th car in the queue" uses 4 as…', ['an ordinal number', 'an irrational number', 'a measurement', 'a real number only'], 'Position.'),
      short('lq-pns-5', D1, 2, 'Explain why a distance should be stored as a real number but a number of people as a natural number.', ['Distance is a measurement that can take any (non-whole) value', 'People are counted: only whole, non-negative values'], 'Measure vs count.', 2)
    ]
  },

  {
    id: 'l-cs-bases', topicId: D2, subject: 'cs', title: 'Number bases: binary, denary and hexadecimal', minutes: 40, mode: 'learn',
    intro: 'Computers store everything in binary, but people find long strings of 1s and 0s hard to read, so we often write them in hexadecimal. This lesson covers place value in bases 2, 10 and 16, every conversion between them, and why hexadecimal is used.',
    blocks: [
      spec('Be familiar with the concept of a number base, in particular: decimal (base 10), binary (base 2), hexadecimal (base 16) (4.5.2.1)', 'Convert between decimal, binary and hexadecimal number bases', 'Be familiar with, and able to use, hexadecimal as a shorthand for binary and understand why it is used'),
      keyterms([['Base (radix)', 'The number of different digits a system uses; each place is worth base × the place to its right.'], ['Binary', 'Base 2: digits 0, 1; place values 1, 2, 4, 8, …'], ['Denary / decimal', 'Base 10: digits 0 to 9.'], ['Hexadecimal', 'Base 16: digits 0 to 9 then A=10, B=11, C=12, D=13, E=14, F=15.'], ['Nibble', 'A group of 4 bits; exactly one hex digit.']]),
      prior(['2⁷ = ?', '128'], ['What is 3 × 16 + 7?', '55'], ['How many values can one decimal digit take?', '10 (0 to 9)']),
      h('Skill 1: place value in any base'),
      p('In base b, each place is worth b times the place to its right. In denary the places are 1, 10, 100; in binary 1, 2, 4, 8, 16, 32, 64, 128; in hex 1, 16, 256, 4096. **Why computers use binary:** each bit only needs two distinguishable states (on/off, high/low voltage, magnetised/not), which is cheap and reliable to build. All data and instructions in a computer are stored as binary.'),
      ex('Example 1.1: binary to denary', 'Convert 01001101₂ to denary.', ['Write place values over the bits: 128 64 32 16 8 4 2 1', 'Add the place values where there is a 1: 64 + 8 + 4 + 1', 'Each 1 contributes its place value; each 0 contributes nothing'], '77'),
      ex('Example 1.2: denary to binary', 'Convert 154 to 8-bit binary.', ['Largest place value ≤ 154 is 128: write 1, remainder 26', '64 and 32 are too big: 0, 0', '16 ≤ 26: 1, remainder 10', '8 ≤ 10: 1, remainder 2; 4: 0; 2: 1, remainder 0; 1: 0', 'Check: 128 + 16 + 8 + 2 = 154'], '10011010'),
      tip('Repeated division by 2 also works: divide, record the remainder, repeat, then read the remainders from bottom to top. The subtraction method above is quicker for 8 bits.'),
      tryIt(num('lpnb-1', D2, 1, 'Convert 00110101₂ to denary.', 53, 0, '32 + 16 + 4 + 1.')),
      h('Skill 2: hexadecimal'),
      diagram(hexPic, 'Split the byte into two nibbles; each nibble is one hex digit.'),
      p('**Why one hex digit equals exactly 4 bits:** 16 = 2⁴, so the 16 hex digits match the 16 possible patterns of a nibble one-to-one. That makes conversion between binary and hex a lookup, with no arithmetic on the whole number. It does not work as neatly for denary because 10 is not a power of 2.'),
      table(['Hex', 'Binary', 'Denary', 'Hex', 'Binary', 'Denary'], [['0', '0000', '0', '8', '1000', '8'], ['1', '0001', '1', '9', '1001', '9'], ['2', '0010', '2', 'A', '1010', '10'], ['3', '0011', '3', 'B', '1011', '11'], ['4', '0100', '4', 'C', '1100', '12'], ['5', '0101', '5', 'D', '1101', '13'], ['6', '0110', '6', 'E', '1110', '14'], ['7', '0111', '7', 'F', '1111', '15']]),
      ex('Example 2.1: hex to binary and denary', 'Convert A7₁₆ to binary and to denary.', ['A = 1010, 7 = 0111: write the nibbles side by side', 'Binary: 10100111', 'Denary: A is in the 16s place: 10 × 16 + 7'], '10100111₂ = 167'),
      ex('Example 2.2: denary to hex', 'Convert 250 to hexadecimal.', ['Divide by 16: 250 ÷ 16 = 15 remainder 10', '15 → F (16s digit), 10 → A (1s digit)', 'Check: 15 × 16 + 10 = 250'], 'FA'),
      mistake('Do not convert each denary digit separately. 25 in hex is not 25; it is 19 (1 × 16 + 9). Only binary ↔ hex can be done digit by digit.'),
      h('Skill 3: why hexadecimal is used'),
      p('Hex is a **shorthand for binary**, not a different way of storing data: the computer still holds binary. People use hex because it is shorter (2 characters per byte instead of 8), so it is easier to read, remember and type, and less prone to copying errors, yet it converts to binary far more easily than denary does. You see it in colour codes (#FF8000), MAC addresses, memory addresses and debugging dumps.'),
      exercise('Exercise B · Number bases', [
        q('Convert 11010011₂ to denary and to hex.', '211; D3'),
        q('Convert 201 to binary and hex.', '11001001₂; C9'),
        q('Convert 2C₁₆ to denary.', '2 × 16 + 12 = 44'),
        q('Convert 1F4₁₆ to binary and denary.', '0001 1111 0100 = 111110100₂; 256 + 15 × 16 + 4 = 500', undefined, 'P'),
        q('What is the largest number you can write with 2 hex digits? Give it in denary and binary.', 'FF = 255 = 11111111', undefined, 'P'),
        q('Explain why programmers use hexadecimal rather than binary.', 'Shorter / easier to read and remember / fewer mistakes when copying; converts easily to binary because one hex digit = 4 bits', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Convert the binary number 10011010 into hexadecimal. [1]', 1, ['9A (B1)']),
      exam('Explain why hexadecimal is often used instead of binary. [2]', 2, ['Shorter / more compact so easier for people to read / remember / fewer errors (B1)', 'Easy to convert to and from binary since each hex digit represents 4 bits (B1)']),
      stretch('Other bases', [p('Octal (base 8) groups bits in threes, since 8 = 2³, and is still used for Unix file permissions (chmod 755 means rwx r-x r-x). Base 64 uses 64 characters to encode binary as printable text for email attachments: each character carries 6 bits.')]),
      link('PMT\'s AQA CS 4.5 notes on number bases are on the Notes tab.')
    ],
    summary: ['Place values: binary 1, 2, 4, …; hex 1, 16, 256', 'Computers use binary: two states are easy to build reliably', 'One hex digit = one nibble (4 bits) because 16 = 2⁴', 'Denary → hex: divide by 16; hex → denary: digit × 16 + digit', 'Hex is a human-friendly shorthand for binary'],
    checks: [mcq('lc-pnb-1', D2, 1, 'B6₁₆ in denary is…', ['182', '116', '176', '196'], '11 × 16 + 6.')],
    quiz: [
      num('lq-pnb-1', D2, 1, 'Convert 10110110₂ to denary.', 182, 0, '128 + 32 + 16 + 4 + 2.'),
      mcq('lq-pnb-2', D2, 1, '250 in hexadecimal is…', ['FA', 'AF', 'F0', 'E8'], '15 × 16 + 10.'),
      num('lq-pnb-3', D2, 2, 'Convert A7₁₆ to denary.', 167, 0, '10 × 16 + 7.'),
      mcq('lq-pnb-4', D2, 2, 'Why can binary convert to hex digit by digit?', ['16 is a power of 2, so each hex digit is exactly 4 bits', 'Hex uses letters', 'Both are base 10', 'Hex is stored differently'], '16 = 2⁴.'),
      short('lq-pnb-5', D2, 2, 'Give two reasons hexadecimal is used to represent binary values.', ['Shorter / easier for humans to read and remember / fewer errors', 'Easy to convert to binary (1 hex digit = 4 bits)'], 'Two reasons.', 2)
    ]
  },

  {
    id: 'l-cs-units', topicId: D3, subject: 'cs', title: 'Units of information: bits, bytes and binary prefixes', minutes: 30, mode: 'learn',
    intro: 'How much can n bits represent, and is a kilobyte 1000 bytes or 1024? This lesson covers the bit and byte, the 2ⁿ rule, decimal and binary prefixes, and file size and transfer time calculations.',
    blocks: [
      spec('Know that the bit is the fundamental unit of information; a byte is a group of 8 bits (4.5.3.1)', 'Know that 2ⁿ different values can be represented with n bits', 'Know that quantities of bytes can be described using binary prefixes representing powers of 2 or using decimal prefixes representing powers of 10, e.g. one kibibyte is written as 1KiB = 2¹⁰ B and one kilobyte is written as 1kB = 10³ B (4.5.3.2)', 'Know the names, symbols and corresponding powers of 2 for the binary prefixes: kibi Ki 2¹⁰, mebi Mi 2²⁰, gibi Gi 2³⁰, tebi Ti 2⁴⁰', 'Know the names, symbols and corresponding powers of 10 for the decimal prefixes: kilo k 10³, mega M 10⁶, giga G 10⁹, tera T 10¹²'),
      keyterms([['Bit', 'Binary digit: a single 0 or 1, the smallest unit of information.'], ['Byte', '8 bits.'], ['Binary prefix', 'kibi (2¹⁰), mebi (2²⁰), gibi (2³⁰), tebi (2⁴⁰).'], ['Decimal prefix', 'kilo (10³), mega (10⁶), giga (10⁹), tera (10¹²).']]),
      prior(['2¹⁰ = ?', '1024'], ['How many bits in a byte?', '8'], ['10⁹ ÷ 10⁶ = ?', '1000']),
      h('Skill 1: the 2ⁿ rule'),
      p('Each extra bit doubles the number of patterns, because every existing pattern can now be followed by a 0 or a 1. So n bits give **2ⁿ** different values: 1 bit gives 2, 8 bits give 256, 16 bits give 65 536. Working backwards, to represent k different values you need the smallest n with 2ⁿ ≥ k.'),
      ex('Example 1.1: bits needed', 'A school has 300 students, each given a unique binary ID. What is the minimum number of bits?', ['2⁸ = 256 is less than 300, so 8 bits are not enough', '2⁹ = 512 ≥ 300', 'n must be a whole number, so round up'], '9 bits'),
      tryIt(num('lpunit-1', D3, 1, 'How many different values can 12 bits represent?', 4096, 0, '2¹² = 4096.')),
      h('Skill 2: decimal and binary prefixes'),
      table(['Decimal prefix', 'Symbol', 'Value', 'Binary prefix', 'Symbol', 'Value'], [['kilo', 'k', '10³', 'kibi', 'Ki', '2¹⁰ = 1024'], ['mega', 'M', '10⁶', 'mebi', 'Mi', '2²⁰'], ['giga', 'G', '10⁹', 'gibi', 'Gi', '2³⁰'], ['tera', 'T', '10¹²', 'tebi', 'Ti', '2⁴⁰']]),
      diagram(unitsPic, 'The binary unit is always bigger, and the gap widens with each prefix.'),
      p('**Why two systems exist:** memory is addressed in binary, so sizes naturally come in powers of 2 and 1024 was close enough to 1000 that people called it "kilo". As sizes grew, the gap grew too (10% at tera), so the binary prefixes kibi, mebi, gibi, tebi were introduced to remove the ambiguity. Drive makers quote decimal units, which is why a "2 TB" drive shows as about 1.82 TiB in an operating system that reports in binary units.'),
      ex('Example 2.1: converting', 'A file is 2 GB. How many GiB is that?', ['2 GB = 2 × 10⁹ bytes', '1 GiB = 2³⁰ = 1 073 741 824 bytes', 'Divide: 2 × 10⁹ ÷ 2³⁰'], '≈ 1.86 GiB'),
      mistake('Lower-case b means bits and upper-case B means bytes. 40 Mb/s is 40 megabits per second, which is only 5 megabytes per second.'),
      h('Skill 3: file sizes and transfer times'),
      ex('Example 3.1: image size', 'A 1920 × 1080 image uses 24-bit colour. Find its size in bytes and in MiB.', ['Pixels: 1920 × 1080 = 2 073 600', 'Bits: × 24; bytes: × 3 (24 bits = 3 bytes) = 6 220 800 B', 'MiB: ÷ 2²⁰ = 5.93'], '6 220 800 bytes ≈ 5.93 MiB (6.22 MB)'),
      ex('Example 3.2: download time', 'How long does a 500 MB file take to download at 40 Mbit/s?', ['Convert to bits: 500 MB × 8 = 4000 Mbit', 'Time = size ÷ rate = 4000 ÷ 40', 'Both in mega units, so they cancel'], '100 s'),
      exercise('Exercise C · Units', [
        q('How many bits are needed to give a unique code to each of 1000 products?', '10 (2¹⁰ = 1024)'),
        q('How many bytes is 8 MiB?', '8 × 2²⁰ = 8 388 608'),
        q('A drive is sold as 16 TB. How many TiB is that, to 3 s.f.?', '16 × 10¹² ÷ 2⁴⁰ = 14.6 TiB', undefined, 'P'),
        q('Why does a 1 TB drive appear smaller when plugged into a computer?', 'Manufacturer uses 10¹² bytes; the OS reports in powers of 2 (TiB = 2⁴⁰), which is a bigger unit, so the number is smaller', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the number of bytes in one kibibyte and one kilobyte. [2]', 2, ['Kibibyte = 2¹⁰ = 1024 bytes (B1)', 'Kilobyte = 10³ = 1000 bytes (B1)']),
      exam('A sensor reading can take 600 different values. State the minimum number of bits needed to store a reading. [1]', 1, ['10 (B1); 2⁹ = 512 is too few']),
      stretch('Why 8 bits?', [p('Early machines used bytes of 6, 7 or 9 bits. The 8-bit byte won with IBM\'s System/360 in 1964 because it holds one character (with room for a 256-symbol set), two 4-bit BCD digits, and is a power of 2, which makes addressing tidy.')]),
      link('PMT\'s AQA CS 4.5 notes on units of information are on the Notes tab.')
    ],
    summary: ['Bit = 0 or 1; byte = 8 bits', 'n bits give 2ⁿ values; k values need n with 2ⁿ ≥ k', 'Decimal: k 10³, M 10⁶, G 10⁹, T 10¹²', 'Binary: Ki 2¹⁰, Mi 2²⁰, Gi 2³⁰, Ti 2⁴⁰', 'b = bits, B = bytes; multiply bytes by 8 for bits'],
    checks: [mcq('lc-punit-1', D3, 1, 'One mebibyte is…', ['2²⁰ bytes', '10⁶ bytes', '2¹⁰ bytes', '10⁹ bytes'], 'Mi = 2²⁰.')],
    quiz: [
      num('lq-punit-1', D3, 1, 'Minimum bits to represent 300 different values?', 9, 0, '2⁹ = 512.'),
      mcq('lq-punit-2', D3, 1, 'The symbol for gibibyte is…', ['GiB', 'GB', 'Gb', 'gB'], 'Binary prefix Gi.'),
      mcq('lq-punit-3', D3, 2, 'Which is the largest?', ['1 TiB', '1 TB', '1000 GiB', '1000 GB'], '2⁴⁰ > 10¹².'),
      num('lq-punit-4', D3, 2, 'Download time in seconds for 500 MB at 40 Mbit/s?', 100, 0, '4000 Mbit ÷ 40.'),
      short('lq-punit-5', D3, 2, 'Explain the difference between a kilobyte and a kibibyte.', ['Kilobyte = 1000 / 10³ bytes (decimal prefix)', 'Kibibyte = 1024 / 2¹⁰ bytes (binary prefix)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-floating', topicId: D5, subject: 'cs', title: 'Fixed point and floating point binary', minutes: 60, mode: 'learn',
    intro: 'How does a computer store 6.625 or −0.40625? This lesson covers fixed point binary, floating point with a two\'s complement mantissa and exponent, converting both ways, normalisation, range and precision, and underflow and overflow. It is one of the most calculation-heavy topics on Paper 2.',
    blocks: [
      spec('Know how numbers with a fractional part can be represented in fixed point and floating point form in binary in a given number of bits (4.5.4.4)', 'Be able to convert for each representation from decimal to binary of a given number of bits and vice versa', 'Compare the advantages and disadvantages of fixed point and floating point forms in terms of range, precision and speed of calculation (4.5.4.7)', 'Know why floating point numbers are normalised and be able to normalise un-normalised floating point numbers with positive or negative mantissas (4.5.4.8)', 'Explain underflow and overflow and describe the circumstances in which they occur (4.5.4.9)'),
      keyterms([['Fixed point', 'The binary point is in a set position, so a fixed number of bits is used for the fraction.'], ['Floating point', 'A number stored as mantissa × 2^exponent, so the point "floats" to where it is needed.'], ['Mantissa', 'The significant digits; in AQA questions a two\'s complement fraction with the point after the first bit.'], ['Exponent', 'A two\'s complement integer saying how far to move the binary point.'], ['Normalised', 'Mantissa starts 0.1 (positive) or 1.0 (negative), giving maximum precision and a unique representation.'], ['Overflow / underflow', 'A result too large to store / too close to zero to store.']]),
      prior(['Two\'s complement 1101 = ?', '−8 + 4 + 1 = −3'], ['0.5 + 0.125 = ?', '0.625'], ['Place value to the right of ½ in binary?', '¼']),
      h('Skill 1: fixed point'),
      diagram(fixedPic, 'The point is always between the 4th and 5th bits, so each bit\'s place value is fixed.'),
      p('Place values carry on halving past the binary point: ½, ¼, ⅛, 1/16. With 4 fractional bits the smallest step is 1/16 = 0.0625, so every stored value is a multiple of 0.0625. If the pattern is two\'s complement, the leftmost bit is negative: 1010.1000 = −8 + 2 + ½ = −5.5.'),
      ex('Example 1.1: denary to fixed point', 'Represent 5.75 in unsigned 8-bit fixed point with 4 integer and 4 fractional bits.', ['Integer part: 5 = 0101', 'Fraction: 0.75 = ½ + ¼ → .1100', 'Join with the point in its fixed place'], '0101.1100'),
      tryIt(num('lpflt-1', D5, 1, 'Unsigned fixed point 0110.1010 (4 fractional bits) in denary?', 6.625, 0.0001, '4 + 2 + ½ + ⅛.')),
      h('Skill 2: floating point to denary'),
      diagram(floatPic, 'An 8-bit mantissa and a 4-bit exponent, both two\'s complement.'),
      p('**Method:** (1) work out the exponent as a two\'s complement integer; (2) move the point in the mantissa that many places right (left if negative); (3) read the result as two\'s complement fixed point. Moving the point is the same as multiplying by 2^exponent, which is why it works.'),
      ex('Example 2.1: positive mantissa', 'Mantissa 0.1101000, exponent 0011. Find the denary value.', ['Exponent 0011 = 3', 'Move the point 3 right: 0110.1000', 'Read: 4 + 2 + ½'], '6.5'),
      ex('Example 2.2: negative mantissa', 'Mantissa 1.0110000, exponent 0010. Find the denary value.', ['Exponent = 2', 'Move point 2 right: 101.10000', 'Leftmost bit is now worth −4: −4 + 1 + ½'], '−2.5 (check: mantissa = −1 + ¼ + ⅛ = −0.625, × 2² = −2.5)'),
      ex('Example 2.3: negative exponent', 'Mantissa 0.1011000, exponent 1101. Find the denary value.', ['Exponent 1101 = −8 + 4 + 1 = −3', 'Move the point 3 left, padding with the sign bit (0): 0.0001011', 'Value = 1/16 + 1/64 + 1/128'], '0.0859375'),
      mistake('When the exponent is negative, pad with copies of the sign bit as the point moves left: 0s for a positive mantissa, 1s for a negative one. Padding a negative mantissa with 0s changes its value.'),
      h('Skill 3: denary to floating point'),
      ex('Example 3.1: positive number', 'Represent 13.25 with an 8-bit mantissa and 4-bit exponent, normalised.', ['13.25 in binary: 1101.01', 'Move the point so the number starts 0.1: 0.110101, moved 4 places left so exponent = 4', 'Pad the mantissa to 8 bits: 0.1101010; exponent 4 = 0100'], 'Mantissa 01101010, exponent 0100'),
      ex('Example 3.2: negative number', 'Represent −13.25 in the same format.', ['Start from +13.25: mantissa 0.1101010, exponent 0100', 'Negate the mantissa (two\'s complement: flip bits, add 1 at the last place): 1.0010110', 'The exponent is unchanged; it is already normalised (starts 1.0)', 'Check: (−1 + ⅛ + 1/32 + 1/64) × 2⁴ = −0.828125 × 16'], 'Mantissa 10010110, exponent 0100'),
      tryIt(mcq('lpflt-2', D5, 2, 'Which is the normalised form of 5.75 (8-bit mantissa, 4-bit exponent)?', ['0.1011100 × 2^0011', '0.0101110 × 2^0100', '0.1011100 × 2^0010', '1.0111000 × 2^0011'], '101.11 = 0.10111 × 2³.')),
      h('Skill 4: normalisation'),
      diagram(normPic, 'Shifting removes the wasted leading 0s and adjusts the exponent so the value is unchanged.'),
      p('**Why normalise:** (1) **precision**: leading 0s (or 1s for negatives) after the point carry no information, so they waste mantissa bits; removing them keeps as many significant bits as possible. (2) **uniqueness**: without normalisation the same number has many representations (0.0110 × 2⁴ = 0.1100 × 2³), which complicates comparison. Normalising also makes the most of the exponent range.'),
      p('**How:** shift the mantissa left until the first two bits differ (01 for positive, 10 for negative), and subtract one from the exponent for every place shifted. Example for a negative mantissa: 1.1100100 × 2⁶ shifts left 2 to 1.0010000 × 2⁴; both equal −14.'),
      watch('Check your answer by converting both the original and the normalised version back to denary; they must be equal.'),
      h('Skill 5: range, precision and speed'),
      diagram(rangePic, 'With the same number of bits, floating point trades even spacing for much wider range.'),
      table(['', 'Fixed point', 'Floating point'], [['Range', 'Small for the number of bits', 'Much larger: the exponent scales the value'], ['Precision', 'Same absolute precision everywhere (fixed step)', 'High near zero, lower for large values; set by mantissa bits'], ['Speed', 'Faster: integer-style arithmetic', 'Slower: exponents must be aligned and results normalised'], ['Best for', 'Money, values in a known range', 'Scientific values of very different sizes']]),
      p('Within a floating point format, **more mantissa bits give more precision; more exponent bits give more range.** For a fixed total, increasing one reduces the other. With an 8-bit mantissa and 4-bit exponent, the largest value is 0.1111111 × 2⁷ = 127, the most negative is 1.0000000 × 2⁷ = −128, and the smallest positive normalised value is 0.1000000 × 2⁻⁸ = 0.001953125.'),
      h('Skill 6: overflow and underflow'),
      p('**Overflow** happens when a result is too large in magnitude to be represented: the exponent would need to exceed its maximum (e.g. 100 × 4 with the format above). **Underflow** happens when a result is too close to zero: the exponent would need to be more negative than allowed, so the value is stored as 0 (e.g. dividing a very small number by a large one). Both cause errors that a program may not notice.'),
      exercise('Exercise D · Fixed and floating point', [
        q('Two\'s complement fixed point 1010.1000 (4 fractional bits) in denary?', '−8 + 2 + 0.5 = −5.5'),
        q('Mantissa 0.1011100, exponent 0011: find the denary value.', '0101.1100 = 5.75'),
        q('Mantissa 0.1000000, exponent 1000: find the denary value.', '0.5 × 2⁻⁸ = 0.001953125'),
        q('Represent −0.40625 as a normalised floating point number with an 8-bit mantissa and 4-bit exponent.', '0.40625 = 0.0110100; negate: 1.1001100 (unnormalised); shift left 1: mantissa 1.0011000, exponent 1111 (−1)', undefined, 'P'),
        q('Normalise mantissa 0.0011010, exponent 0101.', 'Shift left 2: 0.1101000, exponent 0011 (both = 6.5)', undefined, 'P'),
        q('A format has a 10-bit mantissa and 6-bit exponent. Explain the effect of changing it to a 12-bit mantissa and 4-bit exponent.', 'More precision (more significant bits) but smaller range (largest exponent falls from 31 to 7)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A floating point number has an 8-bit mantissa and a 4-bit exponent, both in two\'s complement. Calculate the denary value of 1.0110000 0010. Show your working. [2]', 2, ['Exponent = 2 so point moves 2 places right: 101.1 (M1)', '−4 + 1 + 0.5 = −2.5 (A1)']),
      exam('Explain why floating point numbers are normalised. [2]', 2, ['To maximise precision for a given number of bits / no wasted leading bits in the mantissa (B1)', 'So each number has a unique representation (B1)']),
      exam('Compare fixed point and floating point representation. [3]', 3, ['Floating point gives a greater range for the same number of bits (B1)', 'Fixed point has the same precision throughout / floating point precision varies (B1)', 'Fixed point arithmetic is faster / simpler to process (B1)']),
      stretch('IEEE 754', [p('Real computers use IEEE 754, not the AQA exam format. A 32-bit float has a sign bit, an 8-bit biased exponent (stored value minus 127) and a 23-bit fraction with a hidden leading 1, giving about 7 significant denary digits and a range up to about 3.4 × 10³⁸. It also reserves patterns for infinity and NaN (not a number), so 1/0 gives infinity instead of crashing.')]),
      link('PMT\'s AQA CS 4.5 notes on floating point are on the Notes tab.')
    ],
    summary: ['Fixed point: point in a set place; step = 2^−(fractional bits)', 'Floating point: mantissa × 2^exponent, both two\'s complement', 'To decode: find exponent, move the point, read as two\'s complement', 'Normalised: starts 0.1 or 1.0; maximises precision and is unique', 'More mantissa bits → precision; more exponent bits → range', 'Overflow: too large; underflow: too close to zero'],
    checks: [mcq('lc-pflt-1', D5, 2, 'Which mantissa is normalised?', ['1.0110000', '1.1011000', '0.0110000', '0.0011000'], 'Negative normalised mantissas start 1.0.')],
    quiz: [
      num('lq-pflt-1', D5, 2, 'Mantissa 0.1101000, exponent 0011. Denary value?', 6.5, 0.001, '110.1₂.'),
      num('lq-pflt-2', D5, 3, 'Mantissa 1.0110000, exponent 0010. Denary value?', -2.5, 0.001, '−0.625 × 4.'),
      mcq('lq-pflt-3', D5, 2, 'Increasing the number of exponent bits (total fixed) increases…', ['range', 'precision', 'speed', 'the number of mantissa bits'], 'Exponent controls range.'),
      mcq('lq-pflt-4', D5, 2, 'Underflow occurs when…', ['a result is too close to zero to be represented', 'a result is too large', 'a negative mantissa is used', 'a number is normalised'], 'Too small in magnitude.'),
      short('lq-pflt-5', D5, 3, 'Give two advantages of floating point over fixed point.', ['Greater range for the same number of bits', 'Can represent very small and very large values / precision where needed near zero'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-errors', topicId: D6, subject: 'cs', title: 'Rounding errors, absolute and relative errors', minutes: 30, mode: 'learn',
    intro: 'Most decimal fractions cannot be stored exactly in binary, so stored values are often slightly wrong. This lesson covers why fixed and floating point can be inaccurate, rounding versus truncation, and calculating absolute and relative errors.',
    blocks: [
      spec('Know and be able to explain why both fixed point and floating point representation of decimal numbers may be inaccurate (4.5.4.5)', 'Be able to calculate the absolute error of numerical data stored and processed in computer systems (4.5.4.6)', 'Be able to calculate the relative error of numerical data stored and processed in computer systems', 'Compare absolute and relative errors for large and small magnitude numbers, and numbers close to one'),
      keyterms([['Rounding error', 'The difference caused when a value cannot be stored exactly and the nearest representable value is used.'], ['Truncation', 'Cutting off bits that do not fit, always rounding towards zero.'], ['Absolute error', '|actual value − stored value|, in the same units as the value.'], ['Relative error', 'Absolute error ÷ actual value, often given as a percentage.']]),
      prior(['1/16 = ?', '0.0625'], ['Is 1/3 a terminating decimal?', 'No: 0.333…'], ['0.05 ÷ 6.3 as a percentage, roughly?', '≈ 0.8%']),
      h('Skill 1: why values cannot be stored exactly'),
      p('A binary fraction can only be built from halves, quarters, eighths and so on. A value terminates in binary only if its denominator (in lowest terms) is a power of 2. So 0.75 = ½ + ¼ is exact, but 0.1 = 1/10 has a factor of 5 in its denominator and recurs forever in binary: 0.000110011001100… Any finite number of bits must cut it off, which leaves an error. Just as ⅓ cannot be written exactly in denary, ⅒ cannot be written exactly in binary.'),
      p('This is why 0.1 + 0.2 in most languages gives 0.30000000000000004, and why money is usually stored as an integer number of pence rather than as a float of pounds.'),
      h('Skill 2: rounding versus truncation'),
      diagram(errorPic, 'Truncation drops the extra bits; rounding picks the nearest representable value.'),
      ex('Example 2.1: absolute and relative error', 'Store 6.3 in unsigned fixed point with 4 fractional bits. Find the stored value and its absolute and relative errors when truncated and when rounded.', ['6.3 × 16 = 100.8 steps of 1/16', 'Truncate to 100: 100/16 = 6.25; absolute error |6.3 − 6.25| = 0.05; relative 0.05 ÷ 6.3 = 0.79%', 'Round to 101: 101/16 = 6.3125; absolute error 0.0125; relative 0.0125 ÷ 6.3 = 0.20%'], 'Truncated 6.25 (0.05, 0.79%); rounded 6.3125 (0.0125, 0.20%)'),
      p('**Why relative error matters:** an absolute error of 0.05 is tiny for a value of 1000 (0.005%) but huge for 0.1 (50%). Relative error measures the error compared with the size of the value, so it tells you how significant the inaccuracy is. Floating point keeps relative error roughly constant across sizes, while fixed point keeps absolute error constant.'),
      ex('Example 2.2: floating point error', 'Store 7.3 with an 8-bit mantissa and 4-bit exponent (truncating). Find the stored value and the relative error.', ['7.3 = 111.0100110…₂ = 0.1110100110… × 2³', 'Keep 7 bits after the point: 0.1110100, exponent 0011', 'Value: 0.90625 × 8 = 7.25; absolute error 0.05', 'Relative: 0.05 ÷ 7.3'], '7.25; relative error ≈ 0.68%'),
      mistake('Relative error divides by the actual value, not the stored value. Use the exact value the program was meant to store.'),
      tryIt(num('lpflt-err', D6, 2, '0.1 is stored as 0.1015625. Give the relative error as a percentage.', 1.5625, 0.001, '0.0015625 ÷ 0.1 × 100.')),
      h('Skill 3: errors build up'),
      p('Every arithmetic operation on approximate values can add more error. Adding 0.1 to a total ten thousand times gives a noticeably wrong result, and subtracting two nearly equal values can wipe out most of the significant bits. **How to reduce it:** use more bits (double precision), round instead of truncating, store exact quantities as integers (pence, not pounds), and avoid testing floats for exact equality; check whether the difference is smaller than a tolerance instead.'),
      exercise('Exercise E · Errors', [
        q('Explain why 0.75 can be stored exactly in binary but 0.2 cannot.', '0.75 = ½ + ¼ (denominator a power of 2); 0.2 = 1/5 recurs in binary'),
        q('0.1 is stored in 8 fractional bits by truncating. Find the stored value and absolute error.', '25/256 = 0.09765625; error 0.00234375'),
        q('A measurement of 250 m is stored with an absolute error of 0.5 m. Find the relative error.', '0.5 ÷ 250 = 0.2%'),
        q('A value of 0.004 is stored with the same absolute error, 0.5. Comment.', 'Relative error 12 500%: the stored value is meaningless; absolute error alone hides this', undefined, 'P'),
        q('Explain why a program should not test whether two floats are equal using =.', 'Rounding errors mean values that should be equal may differ slightly; compare |a − b| < tolerance', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why a fixed point binary representation of a decimal number may be inaccurate. [2]', 2, ['Some decimal fractions cannot be represented exactly in binary / would need infinitely many bits (B1)', 'Only a fixed number of bits so the value must be rounded / truncated (B1)']),
      exam('The value 6.3 is stored as 6.25. Calculate the absolute and relative errors. [2]', 2, ['Absolute error = 0.05 (B1)', 'Relative error = 0.05 ÷ 6.3 = 0.0079 / 0.79% (B1)']),
      stretch('The Patriot missile failure', [p('In 1991 a Patriot missile battery\'s clock counted tenths of a second in a 24-bit fixed point register. Because 0.1 cannot be stored exactly, each tick lost about 0.000000095 s. After 100 hours of running the error had grown to about 0.34 s, enough for a target moving at 1.7 km/s to be outside the tracking window, and an incoming missile was not intercepted. It is a classic example of a tiny rounding error accumulating.')]),
      link('PMT\'s AQA CS 4.5 notes on errors are on the Notes tab.')
    ],
    summary: ['Fractions only terminate in binary if the denominator is a power of 2', 'Finite bits force rounding or truncation, so stored values may be inaccurate', 'Absolute error = |actual − stored|', 'Relative error = absolute ÷ actual (often as %)', 'Errors accumulate; use more bits, rounding, integers, tolerances'],
    checks: [mcq('lc-perr-1', D6, 1, 'Which value can be stored exactly in binary?', ['0.375', '0.1', '0.2', '0.3'], '3/8 has denominator 2³.')],
    quiz: [
      num('lq-perr-1', D6, 2, '6.3 stored as 6.25. Absolute error?', 0.05, 0.0001, '|6.3 − 6.25|.'),
      num('lq-perr-2', D6, 2, '250 stored with absolute error 0.5. Relative error as a percentage?', 0.2, 0.001, '0.5 ÷ 250 × 100.'),
      mcq('lq-perr-3', D6, 2, 'Why can 0.1 not be stored exactly in binary?', ['It recurs forever in binary', 'It is irrational', 'It is negative', 'It needs a negative exponent'], '1/10 has a factor 5 in its denominator.'),
      mcq('lq-perr-4', D6, 2, 'Rounding rather than truncating usually…', ['reduces the maximum error', 'increases the error', 'removes all error', 'changes the range'], 'Nearest value.'),
      short('lq-perr-5', D6, 2, 'Explain why relative error can be more useful than absolute error.', ['It compares the error with the size of the value', 'Shows how significant the error is, e.g. same absolute error matters more for small values'], 'Two points.', 2)
    ]
  }
]
