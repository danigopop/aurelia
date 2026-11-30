import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7517 section 4.5.5 and 4.5.6 (data representation, part 2): character codes and error checking, analogue and
// digital, bitmap and vector graphics, digital sound and MIDI, compression, encryption. Every calculation, check digit,
// XOR and cipher output here was checked in Python.

const D7 = 'cs-datarep-7', D8 = 'cs-datarep-8', D9 = 'cs-datarep-9', D10 = 'cs-datarep-10', D11 = 'cs-datarep-11'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const cellRow = (x: number, y: number, s: string, cw = 30, colours: (i: number) => string = () => col.blue, hl: number[] = []) =>
  s.split('').map((b, i) => box(x + i * cw, y, cw, 28, '', { color: hl.includes(i) ? col.rose : colours(i) }) + lbl(x + i * cw + cw / 2, y + 19, b, hl.includes(i) ? col.rose : undefined, 'middle', 12.5)).join('')

const parityPic = svg(660, 200, [
  lbl(20, 22, 'Even parity: parity bit makes the total number of 1s even', col.gold, 'start', 10.5),
  cellRow(40, 34, '01011001', 34, i => i === 0 ? col.gold : col.blue), lbl(57, 80, 'parity', col.gold, 'middle', 9.5), lbl(330, 54, 'data 1011001 has four 1s → parity bit 0', undefined, 'start', 10.5),
  lbl(20, 112, 'Received with one bit flipped:', col.rose, 'start', 10.5),
  cellRow(40, 122, '01001001', 34, i => i === 0 ? col.gold : col.blue, [3]), lbl(330, 142, 'three 1s: odd → error detected', col.rose, 'start', 10.5),
  lbl(330, 162, '(but which bit? parity cannot say;', undefined, 'start', 10), lbl(330, 178, 'two flipped bits go undetected)', undefined, 'start', 10)
].join(''))

const votePic = svg(660, 130, [
  lbl(20, 22, 'Majority voting: each bit sent three times', col.gold, 'start', 10.5),
  ...['111', '000', '101', '111'].map((t, i) => cellRow(40 + i * 140, 36, t, 30, () => col.blue, t === '101' ? [1] : []) + lbl(85 + i * 140, 96, '→ ' + (t.split('').filter(c => c === '1').length >= 2 ? '1' : '0'), col.green, 'middle', 12)),
  lbl(330, 120, 'The flipped bit in 101 is outvoted, so the error is corrected (cost: 3× the data)', undefined, 'middle', 10)
].join(''))

const adcPic = (() => {
  const out: string[] = [], X0 = 50, W = 360, Y0 = 170, H = 140
  const fn = (t: number) => 0.5 + 0.38 * Math.sin(2 * Math.PI * t * 1.3) + 0.08 * Math.sin(2 * Math.PI * t * 4.1)
  out.push(line(X0, Y0, X0 + W + 10, Y0), line(X0, Y0, X0, 22))
  for (let k = 0; k <= 7; k++) out.push(line(X0 - 4, Y0 - k * H / 7, X0 + W, Y0 - k * H / 7, { width: 0.6, opacity: 0.25 }), lbl(X0 - 8, Y0 - k * H / 7 + 3, k.toString(2).padStart(3, '0'), undefined, 'end', 8.5))
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) { const t = i / 120; pts.push(`${(X0 + t * W).toFixed(1)},${(Y0 - fn(t) * H).toFixed(1)}`) }
  out.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col.blue}" stroke-width="2"/>`)
  let d = ''
  for (let i = 0; i < 12; i++) {
    const t = i / 12, lev = Math.round(fn(t) * 7), y = Y0 - lev * H / 7, x1 = X0 + t * W, x2 = X0 + (i + 1) / 12 * W
    d += `${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y.toFixed(1)} `
    out.push(circle(x1, Y0 - fn(t) * H, 3, { fill: col.gold, color: col.gold }))
  }
  out.push(path(d, { color: col.rose, width: 1.8 }))
  out.push(lbl(X0 + W, Y0 + 16, 'time', undefined, 'end', 10), lbl(X0 + 6, 18, 'amplitude', undefined, 'start', 10))
  out.push(lbl(440, 50, 'Analogue signal (continuous)', col.blue, 'start', 10.5), lbl(440, 74, 'Samples taken at fixed intervals', col.gold, 'start', 10.5), lbl(440, 98, 'Each rounded to the nearest of', col.rose, 'start', 10.5), lbl(440, 114, '2³ = 8 levels (3-bit resolution)', col.rose, 'start', 10.5), lbl(440, 146, 'More samples per second and', undefined, 'start', 10), lbl(440, 162, 'more bits per sample → closer fit', undefined, 'start', 10))
  return svg(660, 190, out.join(''))
})()

const bitmapPic = (() => {
  const g = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100']
  const out: string[] = []
  g.forEach((row, r) => row.split('').forEach((b, c) => out.push(`<rect x="${30 + c * 18}" y="${30 + r * 18}" width="18" height="18" ${b === '1' ? `fill="${col.gold}"` : 'style="fill:var(--panel)"'} stroke="currentColor" stroke-opacity="0.25"/>`)))
  out.push(lbl(102, 192, 'Bitmap: 8 × 8 pixels, 1-bit colour', col.gold, 'middle', 10.5), lbl(102, 208, '= 64 bits = 8 bytes (plus metadata)', undefined, 'middle', 9.5))
  out.push(circle(300, 102, 70, { color: col.blue, width: 2 }), circle(276, 84, 7, { color: col.blue, width: 2 }), circle(324, 84, 7, { color: col.blue, width: 2 }), path('M 266 124 Q 300 152 334 124', { color: col.blue, width: 2 }))
  out.push(lbl(300, 192, 'Vector: shapes and properties', col.blue, 'middle', 10.5), lbl(300, 208, 'smooth at any size', undefined, 'middle', 9.5))
  out.push(lbl(410, 50, 'circle(cx=300, cy=102, r=70)', undefined, 'start', 10), lbl(410, 70, 'circle(cx=276, cy=84, r=7)', undefined, 'start', 10), lbl(410, 90, 'circle(cx=324, cy=84, r=7)', undefined, 'start', 10), lbl(410, 110, 'curve(266,124 → 334,124)', undefined, 'start', 10), lbl(410, 136, 'each with stroke colour,', col.blue, 'start', 10), lbl(410, 152, 'line width, fill …', col.blue, 'start', 10))
  return svg(660, 218, out.join(''))
})()

const rlePic = svg(660, 150, [
  lbl(20, 22, 'One row of a 1-bit image (0 = white, 1 = black)', undefined, 'start', 10.5),
  ...'0000011100000000'.split('').map((b, i) => `<rect x="${40 + i * 30}" y="34" width="30" height="30" ${b === '1' ? `fill="${col.gold}"` : 'style="fill:var(--panel)"'} stroke="currentColor" stroke-opacity="0.35"/>` + lbl(55 + i * 30, 54, b, b === '1' ? '#222' : undefined, 'middle', 11)),
  line(42, 74, 188, 74, { color: col.blue }), lbl(115, 92, '5 × 0', col.blue, 'middle', 10.5),
  line(192, 74, 278, 74, { color: col.gold }), lbl(235, 92, '3 × 1', col.gold, 'middle', 10.5),
  line(282, 74, 518, 74, { color: col.blue }), lbl(400, 92, '8 × 0', col.blue, 'middle', 10.5),
  lbl(40, 124, 'RLE: (5, 0) (3, 1) (8, 0): three pairs instead of 16 values', col.green, 'start', 11),
  lbl(40, 142, 'Works well with long runs; can make data bigger when values change constantly', undefined, 'start', 10)
].join(''))

const dictPic = svg(660, 170, [
  lbl(20, 22, 'Text: "the cat and the hat and the bat"', undefined, 'start', 11),
  box(40, 38, 200, 116, '', { color: col.purple }), lbl(140, 58, 'Dictionary', col.purple, 'middle', 11),
  ...[['0', 'the'], ['1', 'cat'], ['2', 'and'], ['3', 'hat'], ['4', 'bat']].map(([k, v], i) => lbl(80, 80 + i * 16, k, col.gold, 'middle', 10.5) + lbl(110, 80 + i * 16, v, undefined, 'start', 10.5)),
  arrow(250, 96, 300, 96, { color: col.gold }),
  lbl(316, 80, 'Encoded: 0 1 2 0 3 2 0 4', col.green, 'start', 11.5),
  lbl(316, 104, 'Repeated words stored once;', undefined, 'start', 10.5), lbl(316, 120, 'each occurrence replaced by a short index', undefined, 'start', 10.5),
  lbl(316, 144, 'The dictionary must be sent too', col.rose, 'start', 10.5)
].join(''))

const vernamPic = svg(660, 170, [
  lbl(100, 30, 'Plaintext H', undefined, 'end', 10.5), cellRow(110, 12, '01001000', 30),
  lbl(100, 70, 'Key', col.gold, 'end', 10.5), cellRow(110, 52, '10110010', 30, () => col.gold),
  lbl(100, 110, 'XOR', col.green, 'end', 10.5), cellRow(110, 92, '11111010', 30, () => col.green),
  lbl(372, 30, 'XOR: 1 if the bits differ, 0 if the same', undefined, 'start', 10.5),
  lbl(372, 56, 'Ciphertext = plaintext XOR key', col.green, 'start', 10.5),
  lbl(372, 80, 'Plaintext = ciphertext XOR key', col.blue, 'start', 10.5),
  lbl(372, 104, '(XORing with the same key twice undoes it)', undefined, 'start', 10),
  lbl(110, 148, 'Key: truly random, at least as long as the message, used only once (a one-time pad)', col.gold, 'start', 10.5)
].join(''))

const caesarPic = (() => {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', out: string[] = []
  for (let i = 0; i < 26; i++) {
    const x = 25 + i * 23.5
    out.push(lbl(x, 40, A[i], undefined, 'middle', 11), lbl(x, 92, A[(i + 3) % 26], col.gold, 'middle', 11), line(x, 48, x, 76, { color: col.faint, opacity: 0.3, width: 0.8 }))
  }
  out.push(lbl(20, 18, 'Plain', undefined, 'start', 10), lbl(20, 116, 'Cipher (shift 3)', col.gold, 'start', 10), lbl(330, 140, 'HELLO → KHOOR; only 25 possible keys, so brute force is trivial', undefined, 'middle', 10.5))
  return svg(660, 152, out.join(''))
})()

export const csDataRep2Lessons: Lesson[] = [
  {
    id: 'l-cs-chars', topicId: D7, subject: 'cs', title: 'Character codes, error checking and correction', minutes: 40, mode: 'learn',
    intro: 'Text is stored as numbers, and data can be corrupted on its way across a network. This lesson covers ASCII and Unicode, then the four error-handling methods AQA names: parity bits, majority voting, checksums and check digits.',
    blocks: [
      spec('Describe ASCII and Unicode coding systems for coding character data and explain why Unicode was introduced', 'Understand the difference between the character code representation of a decimal digit and its pure binary representation', 'Describe and explain the use of parity bits, majority voting, checksums and check digits'),
      keyterms([['Character set', 'A list of characters a computer recognises, each with a unique code.'], ['ASCII', '7-bit code: 128 characters (English letters, digits, punctuation, control codes).'], ['Unicode', 'Codes of up to 32 bits (UTF-8, UTF-16, UTF-32) covering every major writing system and emoji.'], ['Parity bit', 'An extra bit that makes the number of 1s even (even parity) or odd (odd parity).'], ['Checksum', 'A value calculated from a block of data and sent with it, recalculated by the receiver.'], ['Check digit', 'An extra digit calculated from the other digits of a code (ISBN, barcode) to catch input errors.']]),
      prior(['65 in binary', '1000001'], ['How many values can 7 bits represent?', '128'], ['Is 4 even or odd?', 'Even']),
      h('Skill 1: ASCII and Unicode'),
      table(['Character', 'Denary code', 'Binary (7-bit)'], [['A', '65', '1000001'], ['D', '68', '1000100'], ['a', '97', '1100001'], ['7', '55', '0110111'], ['space', '32', '0100000']]),
      p('Codes are in order, so \'D\' = \'A\' + 3, and lower case is upper case + 32 (one bit different). **Character code vs pure binary:** the character \'7\' is stored as 55 (0110111), but the integer 7 is stored as 0000111. Adding the characters \'7\' and \'2\' does not give 9; this is why input must be converted from string to integer before arithmetic.'),
      p('**Why Unicode was introduced:** 7-bit ASCII has only 128 codes, enough for English but not for accented letters, Arabic, Chinese (tens of thousands of characters) or emoji. Different countries made incompatible 8-bit extensions, so text was garbled when shared. Unicode gives every character in every major language one unique code, so text is displayed correctly worldwide. Its first 128 codes match ASCII for backward compatibility. The trade-off is that characters may take more bytes.'),
      tryIt(mcq('lpchr-1', D7, 1, 'The character \'a\' has code 97. What is the code for \'e\'?', ['101', '69', '100', '102'], 'a + 4.')),
      h('Skill 2: parity bits'),
      diagram(parityPic, 'Even parity detects a single flipped bit but cannot locate it.'),
      p('**How it works:** the sender sets the parity bit so the total number of 1s is even (even parity) or odd (odd parity), as agreed in advance. The receiver counts the 1s; the wrong count means an error. **Limitations:** it cannot tell which bit is wrong, so data must be resent, and if an even number of bits flip, the count looks correct and the error is missed.'),
      h('Skill 3: majority voting'),
      diagram(votePic, 'Each bit is sent three times and the receiver takes the majority value.'),
      p('Majority voting can **correct** errors, not just detect them, because the receiver can decide which value was meant. The cost is tripling the amount of data sent, and it fails if two of the three copies of the same bit are corrupted. It is used where resending is impossible or slow, such as on spacecraft links.'),
      h('Skill 4: checksums and check digits'),
      p('**Checksum:** the sender applies an algorithm to a block of data (e.g. add all the bytes, keep the remainder mod 256) and sends the result. For bytes 23, 45, 67, 89 the checksum is 224 mod 256 = 224. The receiver recalculates; a mismatch means the block is corrupted and must be resent. A **check digit** does the same for a single code that people type or scan, such as an ISBN or barcode, catching mistyped or swapped digits.'),
      ex('Example 4.1: ISBN-13 check digit', 'Find the check digit for 978-0-306-40615-?', ['Multiply digits alternately by 1 and 3: 9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 0 + 18 + 1 + 15 = 93', 'Find the remainder mod 10: 93 mod 10 = 3', 'Check digit = (10 − 3) mod 10'], '7 (ISBN 978-0-306-40615-7)'),
      mistake('A check digit only checks that a code has been entered correctly. It does not prove the code is valid (e.g. that the book exists) and it does not correct the error.'),
      exercise('Exercise A · Characters and errors', [
        q('Give the 7-bit ASCII code for \'C\' and for \'c\'.', '1000011 (67); 1100011 (99)'),
        q('Add an even parity bit to 1100101.', 'Four 1s → parity 0: 01100101'),
        q('Received with even parity: 11010110. Is there an error?', 'Five 1s → odd → error detected'),
        q('Explain why two errors in the same byte are not detected by a parity check.', 'Two flips keep the count of 1s even/odd unchanged', undefined, 'P'),
        q('Compare majority voting with parity bits.', 'Voting can correct errors but triples the data; parity only detects (single-bit) errors but adds just one bit', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why Unicode was introduced. [2]', 2, ['ASCII has a limited number of characters (128/256) (B1)', 'Unicode can represent characters from all / many languages and symbols (so text can be shared internationally) (B1)']),
      exam('Describe how majority voting can be used to correct errors in transmitted data. [3]', 3, ['Each bit is transmitted (an odd number of times, e.g.) three times (B1)', 'Receiver examines each group of three (B1)', 'Takes the value that appears most often (B1)']),
      stretch('UTF-8', [p('UTF-8 is the most common Unicode encoding on the web. It is variable-length: ASCII characters still take 1 byte, accented Latin letters 2, most Asian characters 3 and emoji 4. The first bits of each byte say how many bytes the character uses, so English text is no bigger than ASCII while every language is supported.')]),
      link('PMT\'s AQA CS 4.5 notes on character codes and error checking are on the Notes tab.')
    ],
    summary: ['ASCII: 7 bits, 128 characters; Unicode: all languages, first 128 = ASCII', 'Character \'7\' (55) ≠ integer 7', 'Parity: detects odd numbers of errors; cannot locate or correct', 'Majority voting: corrects, but triples the data', 'Checksum for blocks; check digit for codes'],
    checks: [mcq('lc-pchr-1', D7, 2, 'Which method can correct an error without retransmission?', ['Majority voting', 'Parity bit', 'Checksum', 'Check digit'], 'Majority value chosen.')],
    quiz: [
      num('lq-pchr-1', D7, 1, 'ASCII code (denary) for \'A\'?', 65, 0, 'A = 65.'),
      mcq('lq-pchr-2', D7, 2, 'Even parity bit for 1011001?', ['0', '1', '2', 'none needed'], 'Four 1s already.'),
      num('lq-pchr-3', D7, 2, 'ISBN-13 check digit for 978030640615?', 7, 0, 'Weighted sum 93.'),
      mcq('lq-pchr-4', D7, 2, 'Why was Unicode introduced?', ['ASCII could not represent most of the world\'s characters', 'ASCII used too many bits', 'To speed up processors', 'To compress text'], 'Limited character set.'),
      short('lq-pchr-5', D7, 2, 'Give one limitation of using a parity bit.', ['Cannot detect an even number of bit errors / cannot identify which bit is wrong'], 'One point.', 1)
    ]
  },

  {
    id: 'l-cs-images', topicId: D8, subject: 'cs', title: 'Analogue and digital, bitmap and vector graphics', minutes: 45, mode: 'learn',
    intro: 'The real world is analogue; computers are digital. This lesson covers converting between them with ADCs and DACs, how bitmap images are stored (resolution, colour depth, file size, metadata), how vector graphics work, and when to use each.',
    blocks: [
      spec('Understand the difference between analogue and digital data and signals; describe the principles of operation of an analogue to digital converter (ADC) and a digital to analogue converter (DAC)', 'Explain how bitmaps are represented; explain: resolution, colour depth, size in pixels; calculate storage requirements for bitmapped images (size = W × H × colour depth); be aware that metadata is also stored', 'Explain how vector graphics represents images using lists of objects; give examples of typical properties of objects', 'Compare the vector graphics approach with the bitmapped graphics approach and understand the advantages and disadvantages of each; be aware of appropriate uses of each approach'),
      keyterms([['Analogue', 'Continuously varying; can take any value.'], ['Digital', 'Discrete values, represented by bits.'], ['ADC / DAC', 'Analogue-to-digital converter (samples and quantises) / digital-to-analogue converter.'], ['Pixel', 'The smallest addressable element of a bitmap image.'], ['Resolution', 'Number of pixels per unit length (dots per inch), or the image size in pixels (W × H).'], ['Colour depth', 'Bits per pixel; n bits give 2ⁿ colours.'], ['Metadata', 'Data about the data: width, height, colour depth, date, camera settings.']]),
      prior(['2⁸ = ?', '256'], ['800 × 600 = ?', '480 000'], ['Bytes in 24 bits', '3']),
      h('Skill 1: analogue and digital'),
      diagram(adcPic, 'An ADC samples the analogue signal and rounds each sample to a binary level.'),
      p('**ADC:** a microphone or sensor produces a continuously varying voltage. The ADC measures it at regular intervals (sampling) and rounds each measurement to the nearest available binary level (quantisation). **DAC:** turns binary values back into a varying voltage, for example to drive a speaker. **Why digital loses information:** between samples nothing is recorded, and each sample is rounded, so the digital version is only an approximation; more samples and more bits per sample make it closer.'),
      h('Skill 2: bitmap images'),
      diagram(bitmapPic, 'A bitmap stores every pixel; a vector stores shapes and their properties.'),
      f('size (bits) = width × height × colour depth        colours = 2^(colour depth)'),
      ex('Example 2.1', 'Find the minimum file size of an 800 × 600 image with 24-bit colour, in bytes and MiB.', ['Pixels: 800 × 600 = 480 000', 'Bits: × 24 = 11 520 000; bytes: ÷ 8 = 1 440 000', 'MiB: ÷ 2²⁰ = 1.37'], '1 440 000 bytes ≈ 1.37 MiB'),
      p('**Why "minimum":** the file also holds metadata (width, height, colour depth, and often camera, date and location) so software can display it, plus any headers. Increasing colour depth or resolution gives better quality but a bigger file: doubling width and height quadruples the size.'),
      tryIt(num('lpimg-1', D8, 2, 'An image uses 256 colours. What is its colour depth in bits?', 8, 0, '2⁸ = 256.')),
      mistake('Doubling the colour depth does not double the number of colours; it squares it. 8 bits give 256 colours, 16 bits give 65 536.'),
      h('Skill 3: vector graphics and comparison'),
      p('A vector image is a list of **objects** (lines, circles, rectangles, curves, text), each with **properties** such as coordinates, radius, stroke colour, line width and fill colour. To display it, the computer draws the shapes from their descriptions, so it can be scaled to any size with no loss of quality.'),
      table(['', 'Bitmap', 'Vector'], [['Scaling', 'Pixelates when enlarged', 'Scales smoothly with no loss'], ['File size', 'Depends on resolution and colour depth; often large', 'Depends on number of objects; usually small for simple images'], ['Best for', 'Photographs and complex, realistic images', 'Logos, diagrams, maps, fonts, CAD'], ['Editing', 'Edit individual pixels', 'Edit objects and their properties']]),
      exercise('Exercise B · Images', [
        q('Find the file size in KiB of a 1024 × 768 image with 8-bit colour.', '786 432 B = 768 KiB'),
        q('How many colours can a 4-bit colour depth represent?', '16'),
        q('An image is 300 × 200 with 16 colours. Find the minimum size in bytes.', '4 bits; 300 × 200 × 4 ÷ 8 = 30 000 B', undefined, 'P'),
        q('Give two properties a vector graphic might store for a rectangle.', 'Top-left coordinates, width, height, line colour, fill colour, line thickness'),
        q('A company logo appears on business cards and billboards. Explain which format should be used.', 'Vector: scales to any size without pixelation and has a small file size', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Calculate the minimum file size of a 1920 × 1080 image with a colour depth of 24 bits. Give your answer in megabytes. [2]', 2, ['1920 × 1080 × 24 ÷ 8 = 6 220 800 bytes (M1)', '6.22 MB (A1)']),
      exam('Explain why a vector graphic is more suitable than a bitmap for a map that users can zoom in on. [2]', 2, ['Vector images can be scaled without loss of quality / no pixelation (B1)', 'Objects redrawn from properties at any zoom level / smaller file (B1)']),
      stretch('Rasterisation', [p('Screens and printers are made of pixels, so a vector image must always be converted to a bitmap (rasterised) before display. The difference is that this happens at the moment of display, at exactly the right resolution. Fonts are stored as vector outlines, which is why text stays crisp at any size.')]),
      link('PMT\'s AQA CS 4.5 notes on images are on the Notes tab.')
    ],
    summary: ['ADC: sample and quantise; DAC: digital → analogue', 'Bitmap size = W × H × colour depth (bits); + metadata', 'n bits per pixel → 2ⁿ colours', 'Vector: list of objects with properties; scales perfectly', 'Bitmap for photos; vector for logos, diagrams, fonts'],
    checks: [mcq('lc-pimg-1', D8, 1, 'Which device converts a microphone signal into binary?', ['ADC', 'DAC', 'CPU', 'Speaker'], 'Analogue to digital.')],
    quiz: [
      num('lq-pimg-1', D8, 2, 'Minimum size (bytes) of an 800 × 600, 24-bit image?', 1440000, 0, '800 × 600 × 3.'),
      mcq('lq-pimg-2', D8, 1, 'Colour depth is…', ['the number of bits per pixel', 'the number of pixels per inch', 'the image width', 'the file size'], 'Bits per pixel.'),
      mcq('lq-pimg-3', D8, 2, 'Which is best stored as a vector?', ['A company logo', 'A holiday photo', 'A scanned painting', 'A webcam frame'], 'Simple shapes, any size.'),
      num('lq-pimg-4', D8, 1, 'How many colours with a 16-bit colour depth?', 65536, 0, '2¹⁶.'),
      short('lq-pimg-5', D8, 2, 'State what metadata is and give an example stored with an image.', ['Data about the data', 'e.g. width / height / colour depth / date / location'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-sound', topicId: D9, subject: 'cs', title: 'Digital sound, Nyquist and MIDI', minutes: 35, mode: 'learn',
    intro: 'Sound is an analogue wave. This lesson covers how it is sampled and stored, sampling rate and resolution, file size calculations, Nyquist\'s theorem, and MIDI as a completely different way of representing music.',
    blocks: [
      spec('Describe the digital representation of sound in terms of: sample resolution, sampling rate and the Nyquist theorem; calculate sound sample sizes in bytes', 'Describe the purpose of MIDI and the use of event messages in MIDI; describe the advantages of using MIDI files for representing music'),
      keyterms([['Sampling rate', 'Number of samples taken per second (Hz).'], ['Sample resolution', 'Number of bits per sample (bit depth).'], ['Nyquist theorem', 'To reproduce a signal you must sample at at least twice its highest frequency.'], ['MIDI', 'Musical Instrument Digital Interface: stores music as event messages, not samples.']]),
      prior(['44 100 × 2 = ?', '88 200'], ['Bits in 2 bytes', '16'], ['3 minutes in seconds', '180']),
      h('Skill 1: sampling rate and resolution'),
      diagram(adcPic, 'Higher sampling rate captures more of the wave; higher resolution rounds each sample less.'),
      p('**Sampling rate** sets how often the amplitude is measured: CD audio uses 44.1 kHz. **Sample resolution** sets how many levels each sample can take: 16 bits gives 65 536 levels. Increasing either gives a more faithful recording (less rounding, more detail between samples), at the cost of a bigger file.'),
      f('size (bits) = sampling rate × resolution × duration (s) × channels'),
      ex('Example 1.1', 'Find the size of a 3-minute stereo recording at 44.1 kHz with 16-bit resolution, in MB.', ['Bits per second per channel: 44 100 × 16 = 705 600', '× 2 channels × 180 s = 254 016 000 bits', '÷ 8 = 31 752 000 bytes'], '≈ 31.8 MB'),
      tryIt(num('lpsnd-1', D9, 2, 'Mono, 8 kHz, 8-bit, 60 s. Size in kB (1 kB = 1000 B)?', 480, 0.5, '8000 × 8 × 60 ÷ 8 ÷ 1000.')),
      h('Skill 2: Nyquist\'s theorem'),
      p('**Nyquist:** sample at least twice the highest frequency in the signal. **Why:** to capture one complete cycle you need at least one sample on its way up and one on its way down; with fewer, a high-frequency wave is mistaken for a lower one (aliasing). Human hearing reaches about 20 kHz, so CDs sample at 44.1 kHz, just over 2 × 20 kHz.'),
      mistake('Nyquist sets the minimum sampling rate, not the ideal one. Sampling faster than twice the highest frequency is allowed and often gives better quality.'),
      h('Skill 3: MIDI'),
      p('MIDI does not record sound at all. It stores **event messages** that tell a synthesiser what to play: note on / note off, which note (pitch), velocity (how hard, so volume), which instrument, and timing. The receiving device generates the sound.'),
      table(['MIDI advantages', 'MIDI disadvantages'], [['Much smaller files than sampled audio', 'Cannot store real sounds such as speech or vocals'], ['Easy to edit: change notes, tempo, key or instrument individually', 'Playback quality depends on the synthesiser used'], ['Can be played on any MIDI instrument; music can be transposed easily', 'Sounds less natural than a real recording']]),
      exercise('Exercise C · Sound', [
        q('Find the size in MiB of 10 s of stereo audio at 48 kHz, 24-bit.', '48 000 × 24 × 10 × 2 ÷ 8 = 2 880 000 B = 2.75 MiB'),
        q('A signal contains frequencies up to 12 kHz. State the minimum sampling rate.', '24 kHz'),
        q('Explain the effect of reducing the sample resolution from 16 bits to 8 bits.', 'Fewer levels (256 vs 65 536) so more rounding / quantisation error; lower quality but half the file size', undefined, 'P'),
        q('A student composes a piece to be played on different keyboards. Explain why MIDI is suitable.', 'Small file; event messages played by any MIDI device; notes and instruments easy to edit', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State Nyquist\'s theorem. [1]', 1, ['The sampling rate must be at least twice the highest frequency in the signal (B1)']),
      exam('Calculate the size, in bytes, of a 30-second mono recording sampled at 22 050 Hz with 16-bit resolution. [2]', 2, ['22 050 × 16 × 30 = 10 584 000 bits (M1)', '1 323 000 bytes (A1)']),
      stretch('Why not just store more?', [p('Studios often record at 96 kHz and 24 bits. Above 44.1 kHz there is little audible gain for listeners, but the extra headroom lets engineers process and mix without rounding errors adding up, a similar idea to using more bits to reduce floating point error. The final release is then down-sampled.')]),
      link('PMT\'s AQA CS 4.5 notes on sound and MIDI are on the Notes tab.')
    ],
    summary: ['Size = rate × resolution × time × channels (bits)', 'Higher rate or resolution → better quality, bigger file', 'Nyquist: sample ≥ 2 × highest frequency', 'MIDI stores event messages (note, velocity, instrument, timing)', 'MIDI: small and editable, but no real recorded sound'],
    checks: [mcq('lc-psnd-1', D9, 2, 'A signal\'s highest frequency is 20 kHz. Minimum sampling rate?', ['40 kHz', '20 kHz', '10 kHz', '44.1 kHz'], 'Twice.')],
    quiz: [
      num('lq-psnd-1', D9, 2, 'Size (MB) of 3 min stereo, 44.1 kHz, 16-bit (1 MB = 10⁶ B)?', 31.752, 0.01, '254 016 000 bits ÷ 8.'),
      mcq('lq-psnd-2', D9, 1, 'Sample resolution is…', ['bits per sample', 'samples per second', 'number of channels', 'duration'], 'Bit depth.'),
      mcq('lq-psnd-3', D9, 2, 'MIDI files store…', ['event messages such as note on/off', 'samples of the waveform', 'compressed MP3 data', 'bitmap images'], 'Instructions, not sound.'),
      num('lq-psnd-4', D9, 2, 'Minimum sampling rate (kHz) for frequencies up to 12 kHz?', 24, 0, 'Nyquist.'),
      short('lq-psnd-5', D9, 2, 'Give two advantages of MIDI over sampled audio.', ['Smaller file size', 'Easy to edit notes / instruments / tempo'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-compression', topicId: D10, subject: 'cs', title: 'Data compression: lossy, lossless, RLE and dictionary', minutes: 35, mode: 'learn',
    intro: 'Smaller files are quicker to send and cheaper to store. This lesson covers why we compress, lossy versus lossless compression, run length encoding and dictionary-based methods.',
    blocks: [
      spec('Explain what is meant by data compression and why it may be necessary', 'Explain the difference between lossy and lossless compression and explain the advantages and disadvantages of each', 'Explain the principles behind the following techniques for lossless compression: run length encoding (RLE) and dictionary-based methods'),
      keyterms([['Compression', 'Reducing the number of bits needed to represent data.'], ['Lossless', 'Original data can be perfectly reconstructed.'], ['Lossy', 'Some data is permanently removed; the original cannot be recovered exactly.'], ['RLE', 'Run length encoding: stores runs of identical values as (count, value).'], ['Dictionary-based', 'Replaces repeated patterns with short references to entries in a dictionary.']]),
      prior(['How many bits for 16 one-bit pixels?', '16'], ['Is a JPEG photo exact?', 'No, it loses detail'], ['What repeats in "aaaaabbb"?', 'Runs of a and b']),
      h('Skill 1: why compress, and lossy vs lossless'),
      p('Compression reduces storage space and transmission time (and bandwidth costs), and lets streaming work over slower connections. **Lossless** methods (ZIP, PNG, FLAC) are essential for text, program code and data, where one changed bit could break the meaning. **Lossy** methods (JPEG, MP3, most video) remove detail that people are unlikely to notice, such as subtle colour changes or sounds masked by louder ones, giving much smaller files at the cost of some quality.'),
      table(['', 'Lossless', 'Lossy'], [['Original recoverable?', 'Yes, exactly', 'No'], ['File size reduction', 'Smaller', 'Much larger'], ['Use for', 'Text, code, spreadsheets, medical images', 'Photos, music, video streaming'], ['Disadvantage', 'Less reduction', 'Quality lost; repeated saves degrade further']]),
      tryIt(mcq('lpcmp-1', D10, 1, 'Which file must be compressed losslessly?', ['A program\'s source code', 'A holiday photo', 'A song for streaming', 'A video clip'], 'Every character matters.')),
      h('Skill 2: run length encoding'),
      diagram(rlePic, 'RLE replaces each run with a count and a value.'),
      ex('Example 2.1', 'Compress AAAAABBBCCCCCCCCD with RLE.', ['Count each run: 5 A, 3 B, 8 C, 1 D', 'Write as count–value pairs'], '5A3B8C1D (8 characters instead of 17)'),
      mistake('RLE can make data larger. ABCDEF becomes 1A1B1C1D1E1F, twice the length, because there are no runs. It suits images with large areas of one colour, not photographs or text.'),
      h('Skill 3: dictionary-based compression'),
      diagram(dictPic, 'Each repeated word is stored once and replaced by its index.'),
      p('**How it works:** build a dictionary of repeated patterns (words or byte sequences) and replace each occurrence with its short index. The dictionary is sent with the data so the receiver can rebuild the original exactly, which is why this is lossless. The more repetition, the bigger the saving. Real methods (LZW, used in GIF and ZIP) build the dictionary as they go, so it does not need to be sent separately.'),
      exercise('Exercise D · Compression', [
        q('Compress WWWWWWBBBWWWW with RLE.', '6W3B4W'),
        q('Decompress 3X2Y4Z.', 'XXXYYZZZZ'),
        q('Explain why RLE is poor for photographs.', 'Neighbouring pixels rarely have identical values, so few long runs; the encoding may be larger', undefined, 'P'),
        q('Explain why lossy compression is acceptable for streamed music but not for a bank statement.', 'Small losses in sound are hardly noticed and reduce bandwidth; every digit of a statement must be exact', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain the difference between lossy and lossless compression. [2]', 2, ['Lossless: no data lost, original can be reconstructed exactly (B1)', 'Lossy: some data permanently removed, original cannot be restored exactly (B1)']),
      exam('Explain how dictionary-based compression reduces the size of a file. [3]', 3, ['Repeated patterns / words are identified and stored once in a dictionary (B1)', 'Each occurrence is replaced by a (shorter) reference / index (B1)', 'Dictionary stored/sent with the data so the original can be rebuilt (B1)']),
      stretch('Entropy', [p('There is a limit to lossless compression. Random data has no patterns, so it cannot be compressed at all; zipping a ZIP file barely shrinks it. Claude Shannon showed that the minimum average number of bits per symbol is the entropy of the source: the more predictable the data, the lower the entropy and the more it can be compressed.')]),
      link('PMT\'s AQA CS 4.5 notes on compression are on the Notes tab.')
    ],
    summary: ['Compression saves storage and transmission time', 'Lossless: exact reconstruction (text, code); lossy: smaller, some quality lost (media)', 'RLE: (count, value) for runs; can enlarge data with no runs', 'Dictionary: repeated patterns replaced by indexes; dictionary sent too'],
    checks: [mcq('lc-pcmp-1', D10, 1, 'RLE of AAAABB is…', ['4A2B', 'A4B2', 'AB42', '6AB'], 'Count then value.')],
    quiz: [
      mcq('lq-pcmp-1', D10, 1, 'Lossy compression…', ['permanently removes some data', 'always recovers the original', 'only works on text', 'increases file size'], 'Data lost.'),
      mcq('lq-pcmp-2', D10, 2, 'RLE is most effective on…', ['images with large areas of one colour', 'photographs', 'random data', 'encrypted data'], 'Long runs.'),
      num('lq-pcmp-3', D10, 1, 'How many characters is the RLE of AAAAABBBCCCCCCCCD?', 8, 0, '5A3B8C1D.'),
      mcq('lq-pcmp-4', D10, 2, 'Dictionary-based compression is…', ['lossless', 'lossy', 'only for images', 'a type of encryption'], 'Exact rebuild.'),
      short('lq-pcmp-5', D10, 2, 'Give two reasons for compressing files.', ['Less storage space', 'Faster transmission / less bandwidth'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-encryption', topicId: D11, subject: 'cs', title: 'Encryption: Caesar cipher, Vernam cipher and computational security', minutes: 35, mode: 'learn',
    intro: 'Encryption makes data unreadable to anyone without the key. This lesson covers the vocabulary, the Caesar cipher and how easily it is broken, the Vernam cipher (one-time pad) with XOR, and why the Vernam cipher has perfect security while other ciphers are only computationally secure.',
    blocks: [
      spec('Understand what is meant by encryption and be able to define it; be familiar with the terms cipher, plaintext and ciphertext', 'Caesar and Vernam ciphers are at opposite extremes: one offers perfect security, the other doesn\'t; be able to use a Caesar cipher and explain how it can be cracked easily', 'Be able to explain why the Vernam cipher is considered as a cypher with perfect security; compare Vernam cipher with ciphers that depend on computational security'),
      keyterms([['Encryption', 'Transforming plaintext into ciphertext so it cannot be understood without the key.'], ['Plaintext / ciphertext', 'The original readable message / the encrypted message.'], ['Cipher', 'The algorithm used to encrypt and decrypt.'], ['Key', 'The secret value the cipher uses.'], ['Perfect security', 'The ciphertext gives no information about the plaintext, whatever computing power is available.'], ['Computational security', 'Breaking the cipher is possible in principle but would take an impractical amount of time.']]),
      prior(['1 XOR 1 = ?', '0'], ['Letter 3 after H', 'K'], ['How many letters in the alphabet?', '26']),
      h('Skill 1: the Caesar cipher'),
      diagram(caesarPic, 'Each letter is shifted a fixed number of places along the alphabet.'),
      p('A Caesar cipher replaces each letter with the one k places later, wrapping round from Z to A. HELLO with k = 3 becomes KHOOR. **Why it is easily cracked:** (1) **brute force**: there are only 25 useful keys, so try them all; (2) **frequency analysis**: each plaintext letter always becomes the same ciphertext letter, so the most common ciphertext letter probably represents E, revealing the shift.'),
      ex('Example 1.1', 'Encrypt ATTACK with a shift of 5, then explain how an attacker could find the key without trying all 25.', ['Shift each letter 5 places: A → F, T → Y, C → H, K → P', 'Ciphertext: FYYFHP', 'Frequency analysis: the repeated Y (twice) and F (twice) mirror repeated letters in the plaintext; in a longer text, the most common letter maps to E'], 'FYYFHP'),
      tryIt(mcq('lpenc-1', D11, 1, 'Decrypt KHOOR with a Caesar shift of 3.', ['HELLO', 'NKRRU', 'HOLLE', 'KELLO'], 'Shift back 3.')),
      h('Skill 2: the Vernam cipher'),
      diagram(vernamPic, 'Each bit of the plaintext is XORed with the matching bit of the key.'),
      code(`H         01001000      I         01001001
key       10110010      key       01101100
cipher    11111010      cipher    00100101`, 'Encrypting HI with a two-byte key; XOR the ciphertext with the same key to decrypt.'),
      p('**Conditions for perfect security:** the key must be (1) truly random, (2) at least as long as the message, (3) used only once, and (4) kept secret and shared securely. **Why this makes it unbreakable:** because every key is equally likely, any ciphertext could decrypt to any plaintext of the same length. An attacker trying all keys would find every possible message, with no way to tell which is right, so no amount of computing power helps.'),
      watch('Reusing a Vernam key destroys its security: XORing two ciphertexts made with the same key cancels the key out, leaving plaintext XOR plaintext, which can be attacked by frequency methods.'),
      h('Skill 3: perfect versus computational security'),
      table(['', 'Vernam (one-time pad)', 'Computationally secure ciphers (e.g. AES, RSA)'], [['Security', 'Perfect: cannot be broken even in theory', 'Could be broken by brute force, but would take impractically long'], ['Key', 'As long as the message; used once', 'Short fixed-length key, reused'], ['Practicality', 'Key distribution is very hard', 'Practical for everyday use'], ['Risk over time', 'None', 'Faster computers (or new algorithms) may break it in future']]),
      mistake('Computational security does not mean "cannot be broken". It means breaking it takes so long (e.g. billions of years with current computers) that the data would no longer be valuable.'),
      exercise('Exercise E · Encryption', [
        q('Encrypt CODE with a Caesar shift of 4.', 'GSHI'),
        q('XOR 10110011 with key 01101010.', '11011001'),
        q('Explain how frequency analysis breaks a Caesar cipher.', 'Each letter always maps to the same letter; the most frequent ciphertext letter likely represents E (the most common English letter), giving the shift', undefined, 'P'),
        q('Explain why the Vernam cipher has perfect security but is rarely used.', 'Random one-time key as long as the message means all plaintexts equally likely; but generating, sharing and storing such keys securely is impractical', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why the Vernam cipher is said to offer perfect security. [3]', 3, ['Key is truly random and at least as long as the plaintext (B1)', 'Key is used only once (B1)', 'So ciphertext gives no information / every plaintext of that length is equally likely; cannot be cracked by any amount of computing (B1)']),
      exam('Explain how a Caesar cipher can be cracked. [2]', 2, ['Brute force: only 25 possible keys / shifts to try (B1)', 'Frequency analysis: most common letters in ciphertext correspond to common letters (e.g. E) (B1)']),
      stretch('Quantum key distribution', [p('The weak point of the one-time pad is getting the key to the other person safely. Quantum key distribution sends key bits encoded in the polarisation of single photons; any eavesdropper measuring them disturbs their state and is detected. It has been demonstrated over fibre and satellite links, and could make perfectly secure communication practical.')]),
      link('PMT\'s AQA CS 4.5 notes on encryption are on the Notes tab.')
    ],
    summary: ['Encryption: plaintext → ciphertext using a cipher and key', 'Caesar: shift letters; broken by brute force (25 keys) or frequency analysis', 'Vernam: XOR with a random key ≥ message length, used once', 'Vernam has perfect security: all plaintexts equally likely', 'Other ciphers are computationally secure: breakable in theory, impractical in time'],
    checks: [mcq('lc-penc-1', D11, 2, 'Which condition is NOT required for Vernam perfect security?', ['The key must be reused for efficiency', 'The key must be truly random', 'The key must be at least as long as the message', 'The key must be kept secret'], 'Never reuse.')],
    quiz: [
      mcq('lq-penc-1', D11, 1, 'ATTACK with Caesar shift 5 is…', ['FYYFHP', 'EXXEGO', 'FZZFHQ', 'BUUBDL'], 'Shift each letter 5.'),
      mcq('lq-penc-2', D11, 2, '01001000 XOR 10110010 = ?', ['11111010', '00000010', '11111111', '01001000'], 'Bits differ → 1.'),
      mcq('lq-penc-3', D11, 2, 'A computationally secure cipher…', ['could be broken but would take an impractical time', 'can never be broken', 'uses a one-time pad', 'has no key'], 'Time-based security.'),
      num('lq-penc-4', D11, 1, 'How many useful keys does a Caesar cipher have?', 25, 0, 'Shifts 1–25.'),
      short('lq-penc-5', D11, 2, 'Define plaintext and ciphertext.', ['Plaintext: the original readable message', 'Ciphertext: the encrypted / unreadable message'], 'Two definitions.', 2)
    ]
  }
]
