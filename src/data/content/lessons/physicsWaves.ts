import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7408 section 3.3 (waves): progressive waves, longitudinal and transverse waves, superposition and stationary
// waves (with RP1), interference (with RP2), diffraction and gratings, refraction, TIR and optical fibres.
// All numbers checked with Python.

const T1 = 'physics-waves-1', T2 = 'physics-waves-2', T3 = 'physics-waves-3', T4 = 'physics-waves-4', T5 = 'physics-waves-5', T6 = 'physics-waves-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const sine = (x0: number, y0: number, w: number, amp: number, cycles: number, phase = 0, c: string = col.blue, dash?: string) => {
  let d = ''
  for (let i = 0; i <= 160; i++) { const t = i / 160; d += `${i ? ' L' : 'M'}${(x0 + t * w).toFixed(1)} ${(y0 - amp * Math.sin(2 * Math.PI * cycles * t + phase)).toFixed(1)}` }
  return path(d, { color: c, dash })
}
const dbl = (x1: number, y1: number, x2: number, y2: number, c?: string) => arrow(x1, y1, x2, y2, { color: c, width: 1.2 }) + arrow(x2, y2, x1, y1, { color: c, width: 1.2 })

const wavePic = svg(660, 220, [
  line(40, 110, 470, 110, { opacity: 0.4 }), sine(40, 110, 420, 60, 2), line(250, 170, 270, 170, { opacity: 0.4 }),
  dbl(92.5, 34, 302.5, 34, col.gold), lbl(197.5, 26, 'wavelength λ', col.gold, 'middle', 11),
  dbl(250, 110, 250, 170, col.purple), lbl(256, 146, 'A', col.purple, 'start', 12),
  circle(92.5, 50, 4, { color: col.rose, fill: col.rose }), lbl(80, 48, 'P', col.rose, 'end', 11),
  circle(145, 110, 4, { color: col.green, fill: col.green }), lbl(152, 128, 'Q', col.green, 'start', 11),
  circle(302.5, 50, 4, { color: col.rose, fill: col.rose }), lbl(316, 48, 'R', col.rose, 'start', 11),
  lbl(40, 200, 'displacement–distance graph at one instant', undefined, 'start', 10),
  lbl(490, 50, 'P and R: λ apart, in phase', col.rose, 'start', 10.5), lbl(490, 66, '(phase difference 360° = 2π)', undefined, 'start', 10),
  lbl(490, 96, 'P and Q: λ/4 apart', col.green, 'start', 10.5), lbl(490, 112, 'phase difference 90° = π/2', undefined, 'start', 10),
  lbl(490, 146, 'v = fλ,   f = 1/T', col.gold, 'start', 12),
  lbl(490, 172, 'Amplitude: maximum', undefined, 'start', 10), lbl(490, 186, 'displacement from equilibrium', undefined, 'start', 10)
].join(''))

const longTrans = (() => {
  const out: string[] = [lbl(20, 22, 'Transverse: oscillation ⟂ to energy transfer', col.blue, 'start', 11)]
  out.push(sine(30, 70, 380, 26, 2), arrow(420, 70, 462, 70, { color: col.gold }), lbl(466, 74, 'energy', col.gold, 'start', 10))
  out.push(dbl(130, 40, 130, 100, col.rose), lbl(138, 104, 'particles move up/down', col.rose, 'start', 10))
  out.push(lbl(20, 132, 'Longitudinal: oscillation ∥ to energy transfer', col.purple, 'start', 11))
  for (let i = 0; i < 60; i++) {
    const x0 = 30 + i * 6.4, x = x0 + 9 * Math.sin(2 * Math.PI * i / 30)
    out.push(line(x, 146, x, 196, { color: col.purple, opacity: 0.8, width: 1.2 }))
  }
  out.push(arrow(420, 171, 462, 171, { color: col.gold }), lbl(466, 175, 'energy', col.gold, 'start', 10))
  out.push(lbl(30 + 15 * 6.4, 214, 'compression', undefined, 'middle', 10), lbl(30 + 30 * 6.4, 214, 'rarefaction', undefined, 'middle', 10), lbl(30 + 45 * 6.4, 214, 'compression', undefined, 'middle', 10))
  out.push(lbl(540, 40, 'e.g. EM waves,', undefined, 'start', 10), lbl(540, 54, 'waves on strings', undefined, 'start', 10))
  out.push(lbl(540, 160, 'e.g. sound,', undefined, 'start', 10), lbl(540, 174, 'P-waves', undefined, 'start', 10))
  return svg(660, 226, out.join(''))
})()

const polarPic = svg(660, 170, [
  ...[0, 45, 90, 135].map(a => { const r = (a * Math.PI) / 180; return dbl(60 - 22 * Math.cos(r), 85 - 22 * Math.sin(r), 60 + 22 * Math.cos(r), 85 + 22 * Math.sin(r), col.blue) }),
  lbl(60, 130, 'unpolarised', undefined, 'middle', 10), lbl(60, 144, '(all planes)', undefined, 'middle', 10),
  arrow(95, 85, 155, 85),
  `<rect x="160" y="40" width="16" height="90" rx="3" fill="${col.gold}" fill-opacity=".15" stroke="${col.gold}"/>`, ...[0, 1, 2, 3, 4].map(i => line(164 + i * 2, 46, 164 + i * 2, 124, { color: col.gold, width: 0.8, opacity: 0.8 })),
  lbl(168, 30, 'polariser', col.gold, 'middle', 10),
  arrow(182, 85, 242, 85), dbl(270, 60, 270, 110, col.blue), lbl(270, 130, 'vertically', undefined, 'middle', 10), lbl(270, 144, 'polarised', undefined, 'middle', 10),
  arrow(300, 85, 360, 85),
  `<rect x="365" y="40" width="16" height="90" rx="3" fill="${col.rose}" fill-opacity=".15" stroke="${col.rose}"/>`, ...[0, 1, 2, 3, 4].map(i => line(367, 50 + i * 16, 379, 50 + i * 16, { color: col.rose, width: 0.8 })),
  lbl(373, 30, 'analyser at 90°', col.rose, 'middle', 10),
  lbl(420, 89, 'no light', undefined, 'start', 11),
  lbl(500, 60, 'Only transverse waves', col.gold, 'start', 10.5), lbl(500, 76, 'can be polarised:', col.gold, 'start', 10.5), lbl(500, 92, 'evidence that light', col.gold, 'start', 10.5), lbl(500, 108, 'is transverse.', col.gold, 'start', 10.5)
].join(''))

const harmonics = (() => {
  const out: string[] = []
  const L = 300, x0 = 60
  ;[1, 2, 3].forEach((n, k) => {
    const y = 40 + k * 62
    let d1 = '', d2 = ''
    for (let i = 0; i <= 120; i++) { const t = i / 120, yy = 18 * Math.sin(Math.PI * n * t); d1 += `${i ? ' L' : 'M'}${(x0 + t * L).toFixed(1)} ${(y - yy).toFixed(1)}`; d2 += `${i ? ' L' : 'M'}${(x0 + t * L).toFixed(1)} ${(y + yy).toFixed(1)}` }
    out.push(path(d1, { color: col.blue }), path(d2, { color: col.blue, dash: '4 3' }))
    for (let j = 0; j <= n; j++) out.push(circle(x0 + (L * j) / n, y, 3.5, { color: col.rose, fill: col.rose }))
    out.push(lbl(x0 + L / (2 * n), y - 24, 'A', col.green, 'middle', 9.5))
    out.push(lbl(x0 - 10, y + 4, ['1st', '2nd', '3rd'][k], undefined, 'end', 10.5))
    out.push(lbl(x0 + L + 16, y + 4, `λ = ${n === 1 ? '2L' : n === 2 ? 'L' : '2L/3'},  f = ${n === 1 ? 'f₁' : n + 'f₁'}`, undefined, 'start', 10.5))
  })
  out.push(lbl(60, 222, 'N = node (zero amplitude), A = antinode (maximum amplitude). Adjacent nodes are λ/2 apart.', undefined, 'start', 10))
  out.push(circle(520, 18, 3.5, { color: col.rose, fill: col.rose }), lbl(528, 22, 'node', col.rose, 'start', 10))
  return svg(660, 232, out.join(''))
})()

const rp1Pic = svg(660, 180, [
  box(20, 70, 60, 40, 'vib. gen.', { color: col.purple, size: 9.5 }), line(80, 90, 470, 90, { width: 2 }),
  sine(80, 90, 390, 16, 1.5, 0, col.blue, '4 3'),
  circle(480, 98, 10, { color: col.faint }), line(490, 98, 490, 140), box(475, 140, 30, 26, 'm', { color: col.gold }),
  lbl(275, 60, 'length L (vibrator to pulley)', undefined, 'middle', 10.5), dbl(80, 66, 470, 66),
  lbl(530, 70, 'Tension T = mg', col.gold, 'start', 10.5), lbl(530, 90, 'Change f with the', undefined, 'start', 10), lbl(530, 104, 'signal generator until', undefined, 'start', 10), lbl(530, 118, 'a clear 1st harmonic', undefined, 'start', 10),
  lbl(275, 130, 'f₁ = (1/2L) √(T/μ)', col.gold, 'middle', 12), lbl(275, 150, 'μ = mass per unit length (kg m⁻¹)', undefined, 'middle', 10)
].join(''))

const youngPic = (() => {
  const out: string[] = []
  out.push(box(15, 85, 50, 30, 'laser', { color: col.rose, size: 10 }), arrow(65, 100, 110, 100, { color: col.rose }))
  out.push(line(120, 40, 120, 88, { width: 3 }), line(120, 94, 120, 106, { width: 3 }), line(120, 112, 120, 160, { width: 3 }))
  out.push(lbl(120, 30, 'double slit', undefined, 'middle', 10), dbl(132, 91, 132, 109, col.gold), lbl(138, 104, 's', col.gold, 'start', 11))
  out.push(line(400, 30, 400, 170, { width: 2 }))
  for (let k = -4; k <= 4; k++) out.push(`<rect x="404" y="${100 + k * 15 - 4}" width="${k % 1 === 0 ? 30 - Math.abs(k) * 4 : 0}" height="8" rx="2" fill="${col.rose}" fill-opacity="${(0.9 - Math.abs(k) * 0.15).toFixed(2)}"/>`)
  out.push(line(120, 91, 400, 130, { color: col.blue, opacity: 0.6 }), line(120, 109, 400, 130, { color: col.blue, opacity: 0.6 }))
  out.push(dbl(130, 178, 400, 178), lbl(265, 192, 'D (slits to screen)', undefined, 'middle', 10.5))
  out.push(dbl(446, 100, 446, 115, col.gold), lbl(452, 112, 'w', col.gold, 'start', 11))
  out.push(lbl(490, 50, 'w = λD / s', col.gold, 'start', 13))
  out.push(lbl(490, 80, 'Bright: path difference nλ', undefined, 'start', 10.5), lbl(490, 98, 'Dark: path difference (n + ½)λ', undefined, 'start', 10.5))
  out.push(lbl(490, 128, 'Slits are coherent: same', undefined, 'start', 10), lbl(490, 142, 'frequency, constant phase', undefined, 'start', 10), lbl(490, 156, 'difference.', undefined, 'start', 10))
  return svg(660, 200, out.join(''))
})()

const singleSlit = (() => {
  const X = (u: number) => 60 + (u + 3) * 70, Y = (v: number) => 170 - v * 130
  let d = ''
  for (let i = 0; i <= 300; i++) { const u = -3 + i * 6 / 300, b = Math.PI * u, I = Math.abs(u) < 1e-6 ? 1 : (Math.sin(b) / b) ** 2; d += `${i ? ' L' : 'M'}${X(u).toFixed(1)} ${Y(I).toFixed(1)}` }
  return svg(660, 200, [
    arrow(50, 170, 500, 170, { width: 1.2, opacity: 0.6 }), path(d, { color: col.gold, width: 2 }),
    dbl(X(-1), 184, X(1), 184, col.rose), lbl(X(0), 198, 'central maximum: twice as wide', col.rose, 'middle', 10),
    lbl(X(0), 30, 'Single slit, monochromatic light', undefined, 'middle', 11),
    lbl(520, 60, 'Narrower slit or longer λ:', col.gold, 'start', 10.5), lbl(520, 76, 'more diffraction,', undefined, 'start', 10), lbl(520, 90, 'wider central maximum', undefined, 'start', 10),
    lbl(520, 120, 'White light: white centre,', col.gold, 'start', 10.5), lbl(520, 136, 'side maxima are spectra', undefined, 'start', 10), lbl(520, 150, '(violet inside, red outside)', undefined, 'start', 10)
  ].join(''))
})()

const gratingPic = (() => {
  const out: string[] = []
  out.push(arrow(20, 110, 120, 110, { color: col.green }), lbl(60, 100, 'monochromatic', col.green, 'middle', 10))
  out.push(line(130, 40, 130, 180, { width: 3 }), lbl(130, 30, 'grating, slit spacing d', undefined, 'middle', 10))
  const ang = [0, 20.7, -20.7, 45, -45]
  ang.forEach((a, i) => { const r = (a * Math.PI) / 180; out.push(line(130, 110, 130 + 260 * Math.cos(r), 110 - 260 * Math.sin(r), { color: col.green, opacity: i === 0 ? 0.9 : 0.6, dash: i ? undefined : undefined })) })
  out.push(lbl(400, 114, 'n = 0', col.green, 'start', 10.5), lbl(378, 18 + 2, 'n = 1', col.green, 'start', 10.5), lbl(378, 206, 'n = −1', col.green, 'start', 10.5), lbl(232, 22, 'n = 2', col.green, 'start', 10.5), lbl(232, 206, 'n = −2', col.green, 'start', 10.5))
  out.push(path(`M 190 110 A 60 60 0 0 0 186 88`, { color: col.gold }), lbl(196, 100, 'θ₁', col.gold, 'start', 10.5))
  out.push(lbl(440, 60, 'd sin θ = nλ', col.gold, 'start', 13))
  out.push(lbl(440, 90, 'd = 1 / (lines per metre)', undefined, 'start', 10.5))
  out.push(lbl(440, 116, 'Highest order: n ≤ d/λ', undefined, 'start', 10.5), lbl(440, 132, '(because sin θ ≤ 1)', undefined, 'start', 10))
  out.push(lbl(440, 160, 'Sharper, brighter maxima', undefined, 'start', 10), lbl(440, 174, 'than a double slit', undefined, 'start', 10))
  return svg(660, 220, out.join(''))
})()

const refractPic = svg(660, 230, [
  `<rect x="20" y="115" width="280" height="100" fill="${col.blue}" fill-opacity=".1"/>`, line(20, 115, 300, 115),
  line(160, 25, 160, 210, { dash: '4 4', opacity: 0.6 }), lbl(166, 34, 'normal', undefined, 'start', 9.5),
  arrow(160 - 90 * Math.sin(40 * Math.PI / 180) * 1.3, 115 - 90 * Math.cos(40 * Math.PI / 180) * 1.3, 158, 113, { color: col.gold }),
  arrow(160, 115, 160 + 100 * Math.sin(25.4 * Math.PI / 180), 115 + 100 * Math.cos(25.4 * Math.PI / 180), { color: col.gold }),
  lbl(140, 70, '40°', col.gold, 'end', 10.5), lbl(202, 160, '25.4°', col.gold, 'start', 10.5),
  lbl(30, 105, 'air, n = 1.00', undefined, 'start', 10), lbl(30, 205, 'glass, n = 1.50', undefined, 'start', 10),
  lbl(160, 228, 'Slower in glass, so bends towards the normal', undefined, 'middle', 10),
  `<rect x="360" y="20" width="280" height="95" fill="${col.blue}" fill-opacity=".1"/>`, line(360, 115, 640, 115),
  line(500, 25, 500, 155, { dash: '4 4', opacity: 0.6 }),
  arrow(500 - 70 * Math.sin(41.8 * Math.PI / 180), 115 - 70 * Math.cos(41.8 * Math.PI / 180), 498, 114, { color: col.purple }),
  arrow(500, 115, 600, 115, { color: col.purple }), lbl(608, 108, '90°', col.purple, 'start', 10),
  arrow(500 - 70 * Math.sin(55 * Math.PI / 180), 115 - 70 * Math.cos(55 * Math.PI / 180), 498, 114, { color: col.rose }),
  arrow(500, 115, 500 + 70 * Math.sin(55 * Math.PI / 180), 115 - 70 * Math.cos(55 * Math.PI / 180), { color: col.rose }),
  lbl(370, 34, 'glass', undefined, 'start', 10), lbl(370, 132, 'air', undefined, 'start', 10),
  lbl(462, 108, 'θc = 41.8°', col.purple, 'end', 10), lbl(580, 52, 'TIR at 55°', col.rose, 'start', 10),
  lbl(500, 170, 'At θc the refracted ray skims the', undefined, 'middle', 10), lbl(500, 184, 'surface. Above θc: total internal', undefined, 'middle', 10), lbl(500, 198, 'reflection, no light escapes.', undefined, 'middle', 10)
].join(''))

const fibrePic = svg(660, 170, [
  `<rect x="30" y="40" width="460" height="90" fill="${col.purple}" fill-opacity=".1" stroke="${col.purple}"/>`,
  `<rect x="30" y="62" width="460" height="46" fill="${col.blue}" fill-opacity=".14" stroke="${col.blue}"/>`,
  path('M 30 85 L 90 62 L 150 108 L 210 62 L 270 108 L 330 62 L 390 108 L 450 62 L 490 79', { color: col.gold }),
  path('M 30 85 L 490 85', { color: col.green, dash: '4 3' }),
  lbl(40, 54, 'cladding (lower n)', col.purple, 'start', 10), lbl(40, 124, 'cladding', col.purple, 'start', 10), lbl(500, 89, 'core (higher n)', col.blue, 'start', 10),
  lbl(260, 152, 'Steep rays travel further than axial rays and arrive later: modal dispersion', col.gold, 'middle', 10.5),
  lbl(260, 20, 'Step-index optical fibre: TIR at the core–cladding boundary', undefined, 'middle', 11)
].join(''))

export const physicsWavesLessons: Lesson[] = [
  {
    id: 'l-phys-progressive', topicId: T1, subject: 'physics', title: 'Progressive waves: amplitude, wavelength, frequency and phase', minutes: 35, mode: 'revise',
    intro: 'A progressive wave transfers energy without transferring matter. This lesson covers amplitude, wavelength, frequency, period, wave speed v = fλ, and phase and phase difference in degrees and radians, from both graphs and timing.',
    blocks: [
      spec('Oscillation of the particles of the medium; amplitude, frequency, wavelength, speed, phase, phase difference; c = fλ, f = 1/T; phase difference may be measured as angles (radians and degrees) or as fractions of a cycle (3.3.1.1)'),
      keyterms([['Progressive wave', 'An oscillation that travels through a medium (or space), transferring energy but not matter.'], ['Amplitude A', 'Maximum displacement from the equilibrium position.'], ['Wavelength λ', 'Distance between two adjacent points in phase, e.g. crest to crest.'], ['Frequency f', 'Number of complete oscillations per second (Hz).'], ['Phase difference', 'How far one point is ahead of another in its cycle, as an angle or a fraction of a cycle.']]),
      prior(['Speed = ?', 'distance ÷ time'], ['360° in radians', '2π'], ['Period of a 50 Hz wave', '0.02 s']),
      h('Skill 1: describing a wave'),
      diagram(wavePic, 'A snapshot of a transverse wave, showing λ, A and phase relationships.'),
      p('**Why v = fλ:** in one period T, the wave moves forward by exactly one wavelength (the crest is replaced by the next crest). So v = λ/T, and since f = 1/T, v = fλ. It applies to every wave.'),
      f('v = fλ        f = 1/T'),
      ex('Example 1.1', 'A radio station broadcasts at 98.5 MHz. Find the wavelength. (c = 3.00 × 10⁸ m s⁻¹)',
        ['λ = c/f = 3.00 × 10⁸ / 98.5 × 10⁶'],
        '3.05 m'),
      ex('Example 1.2', 'A tuning fork of frequency 256 Hz produces sound in air at 340 m s⁻¹. Find the wavelength and period.',
        ['λ = v/f = 340/256 = 1.33 m', 'T = 1/f = 1/256 = 3.91 × 10⁻³ s'],
        '1.33 m; 3.91 ms'),
      mistake('Amplitude is measured from equilibrium to a crest, not crest to trough. A trace that is 6 cm from top to bottom has amplitude 3 cm.'),
      h('Skill 2: phase and phase difference'),
      f('phase difference = (distance apart / λ) × 360° = (distance apart / λ) × 2π rad'),
      p('**Why phase difference depends on separation:** points one whole wavelength apart are doing exactly the same thing at the same time, so they are in phase (360°, same as 0°). Points half a wavelength apart are always doing the opposite: antiphase, 180° or π rad.'),
      ex('Example 2.1', 'Two points on a wave of wavelength 1.2 m are 0.30 m apart. Find the phase difference in degrees and radians.',
        ['Fraction of a wavelength: 0.30/1.2 = ¼', '¼ × 360° = 90°; ¼ × 2π = π/2'],
        '90°, π/2 rad'),
      ex('Example 2.2: from timing', 'Two oscilloscope traces of frequency 100 Hz are offset by 2.5 ms. Find the phase difference.',
        ['T = 1/100 = 10 ms', 'Fraction of a cycle: 2.5/10 = ¼', '¼ × 360°'],
        '90° (π/2 rad)'),
      tip('Exam questions often say "in phase" or "in antiphase". In phase: separation nλ. Antiphase: separation (n + ½)λ.'),
      tryIt(num('lpprg-1', T1, 2, 'Phase difference in degrees between points 0.45 m apart on a wave of wavelength 1.8 m?', 90, 0, '0.45/1.8 = ¼ of a cycle.')),
      h('Skill 3: graphs'),
      table(['Graph', 'x-axis', 'Read off', 'Why it matters'], [
        ['Displacement–distance', 'Distance along the wave', 'λ and A', 'A snapshot of the whole wave at one instant'],
        ['Displacement–time', 'Time', 'T (so f) and A', 'How one point moves as the wave passes']
      ]),
      mistake('A displacement–time graph gives the period, not the wavelength. Check the axis label before reading a "repeat distance".'),
      exercise('Exercise A · Progressive waves', [
        q('A wave has period 0.040 s and wavelength 0.60 m. Find its speed.', '15 m s⁻¹ (f = 25 Hz)'),
        q('Light of wavelength 589 nm travels at 3.00 × 10⁸ m s⁻¹. Find its frequency.', '5.09 × 10¹⁴ Hz'),
        q('Points X and Y are 1.5λ apart. State their phase difference and describe how their motion compares.', '540° = 180° (π rad): antiphase, always moving in opposite directions', undefined, 'P'),
        q('An oscilloscope shows a wave with 4 cycles across 10 divisions at 2 ms/div. Find the frequency.', 'T = 5 ms, f = 200 Hz', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define the wavelength and the amplitude of a progressive wave. [2]', 2,
        ['Wavelength: the minimum distance between two points in phase / adjacent crests (B1)', 'Amplitude: maximum displacement from the equilibrium position (B1)']),
      exam('Two points on a progressive wave of frequency 50 Hz and speed 20 m s⁻¹ are 0.10 m apart. Calculate their phase difference in radians. [3]', 3,
        ['λ = v/f = 0.40 m (C1)', 'Fraction = 0.10/0.40 = 0.25 (C1)', 'φ = π/2 rad (A1)']),
      stretch('The wave equation', [p('A progressive wave can be written y = A sin(2πft − 2πx/λ). At fixed x it is a sine in time (the point oscillates); at fixed t it is a sine in space (the snapshot). The term 2πx/λ is exactly the phase difference formula. Show that a crest (where the bracket equals π/2) moves at speed fλ.')]),
      link('PMT\'s AQA Physics 3.3 notes on progressive waves are on the Notes tab.')
    ],
    summary: ['Progressive waves transfer energy, not matter', 'v = fλ, f = 1/T', 'Phase difference = (x/λ) × 360° = (x/λ) × 2π', 'In phase: nλ apart; antiphase: (n + ½)λ apart', 'Displacement–distance gives λ; displacement–time gives T'],
    checks: [mcq('lc-pprg-1', T1, 1, 'Points half a wavelength apart have phase difference…', ['π rad', '2π rad', 'π/2 rad', '0'], '180°.')],
    quiz: [
      num('lq-pprg-1', T1, 1, 'Wavelength (m, 2 d.p.) of 98.5 MHz radio waves?', 3.05, 0.01, '3e8 / 98.5e6.'),
      num('lq-pprg-2', T1, 2, 'Phase difference in degrees for points 0.30 m apart, λ = 1.2 m?', 90, 0, '¼ cycle.'),
      mcq('lq-pprg-3', T1, 1, 'Frequency is measured in…', ['Hz', 's', 'm', 'm s⁻¹'], 'Oscillations per second.'),
      mcq('lq-pprg-4', T1, 2, 'From a displacement–time graph you can read…', ['the period', 'the wavelength', 'the wave speed directly', 'the phase of other points'], 'Time on the x-axis.'),
      short('lq-pprg-5', T1, 2, 'Explain why v = fλ.', ['In one period T the wave advances one wavelength', 'v = λ/T and f = 1/T, so v = fλ'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-longtrans', topicId: T2, subject: 'physics', title: 'Longitudinal and transverse waves, and polarisation', minutes: 30, mode: 'revise',
    intro: 'In transverse waves the particles oscillate at right angles to the direction of energy transfer; in longitudinal waves they oscillate along it. Polarisation, which only transverse waves show, is the evidence that light is transverse, and it has practical uses from sunglasses to aerials.',
    blocks: [
      spec('Nature of longitudinal and transverse waves; examples to include: sound, electromagnetic waves, and waves on a string; students will be expected to know the direction of displacement of particles/fields relative to the direction of energy propagation and that all electromagnetic waves travel at the same speed in a vacuum (3.3.1.2)', 'Polarisation as evidence for the nature of transverse waves; applications of polarisers to include Polaroid material and the alignment of aerials for transmission and reception'),
      keyterms([['Transverse', 'Oscillations perpendicular to the direction of energy transfer.'], ['Longitudinal', 'Oscillations parallel to the direction of energy transfer.'], ['Compression / rarefaction', 'Regions of higher / lower pressure in a longitudinal wave.'], ['Plane polarised', 'Oscillations confined to one plane that contains the direction of travel.']]),
      prior(['Example of a longitudinal wave', 'Sound'], ['Speed of EM waves in vacuum', '3.00 × 10⁸ m s⁻¹'], ['Can sound travel through a vacuum?', 'No: it needs a medium']),
      h('Skill 1: the two types'),
      diagram(longTrans, 'The particles oscillate across the direction of travel (top) or along it (bottom).'),
      table(['', 'Transverse', 'Longitudinal'], [
        ['Oscillation direction', 'Perpendicular to energy transfer', 'Parallel to energy transfer'],
        ['Examples', 'All EM waves, waves on a string, S-waves, ripples (approx.)', 'Sound, P-waves, pressure waves in a spring'],
        ['Features', 'Crests and troughs', 'Compressions and rarefactions'],
        ['Polarisable?', 'Yes', 'No']
      ]),
      p('**Why EM waves are transverse:** they are oscillating electric and magnetic fields, at right angles to each other and to the direction of travel. They need no medium, and all travel at c = 3.00 × 10⁸ m s⁻¹ in a vacuum, whatever their frequency.'),
      p('**Why sound needs a medium:** it is a pressure wave carried by particles pushing on their neighbours. With no particles, there is nothing to compress.'),
      tryIt(mcq('lplt-1', T2, 1, 'Which of these is a longitudinal wave?', ['sound in air', 'light', 'a wave on a guitar string', 'microwaves'], 'Pressure wave.')),
      h('Skill 2: polarisation'),
      diagram(polarPic, 'A polariser passes only one plane; a crossed analyser blocks it completely.'),
      p('Unpolarised light (from the Sun or a bulb) has oscillations in all planes perpendicular to its direction. A polarising filter only lets through the component in one plane. A second filter (the analyser) rotated through 90° then blocks it all. Rotating the analyser through 360° gives two maxima and two minima.'),
      p('**Why this proves light is transverse:** in a longitudinal wave the oscillation is along the direction of travel, so there is only one possible direction and nothing to filter. Only a wave with oscillations across its direction can have one plane selected. Sound cannot be polarised; light can.'),
      table(['Application', 'How polarisation is used'], [
        ['Polaroid sunglasses', 'Light reflected off water or roads is partly horizontally polarised; vertically aligned Polaroid filters block it and reduce glare'],
        ['TV and radio aerials', 'Transmitters send plane-polarised waves; a receiving aerial must be aligned in the same plane (rods horizontal or vertical) for the strongest signal'],
        ['Photography', 'Polarising filters cut reflections and darken skies'],
        ['Stress analysis', 'Transparent plastics under stress rotate polarised light, showing stress patterns as coloured fringes']
      ]),
      ex('Example 2.1', 'Explain why a TV aerial with horizontal rods receives a weak signal from a vertically polarised transmitter.',
        ['The transmitted electric field oscillates vertically', 'Horizontal rods are perpendicular to the oscillation, so very little of the signal induces a current in them', 'Rotating the aerial so the rods are vertical aligns them with the field'],
        'Aerial must be aligned with the plane of polarisation'),
      mistake('A polarising filter does not "block horizontal light and let vertical light through" for already-polarised light at 45°. It passes the component in its own plane, so some light gets through at any angle except exactly 90°.'),
      exercise('Exercise B · Wave types and polarisation', [
        q('State the direction of particle oscillation in a sound wave travelling east.', 'East–west (parallel to the direction of travel)'),
        q('Give two differences between sound waves and light waves.', 'Sound longitudinal, light transverse; sound needs a medium, light does not; light can be polarised; very different speeds'),
        q('Describe what is seen as an analyser is rotated through 360° in front of plane-polarised light.', 'Intensity varies: two maxima and two minima (zero) 90° apart', undefined, 'P'),
        q('Explain why polarisation provides evidence that light is a transverse wave.', 'Only transverse waves have oscillations in more than one plane perpendicular to travel, so only they can be restricted to one plane', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe the difference between longitudinal and transverse waves, giving one example of each. [3]', 3,
        ['Longitudinal: oscillation parallel to direction of energy transfer (B1)', 'Transverse: oscillation perpendicular to direction of energy transfer (B1)', 'Valid examples, e.g. sound and light (B1)']),
      exam('Explain how Polaroid sunglasses reduce glare from the surface of a lake. [2]', 2,
        ['Reflected light is (partially) plane polarised / horizontally polarised (B1)', 'The Polaroid filter transmits only vertical oscillations, so blocks most of the reflected light (B1)']),
      stretch('Malus\'s law', [p('Beyond the spec: when plane-polarised light of intensity I₀ meets an analyser at angle θ to its plane, the transmitted intensity is I₀cos²θ. At 45° half gets through. Three filters at 0°, 45° and 90° let through I₀/8 of the polarised light, even though two crossed filters alone let through none. Explain how adding a filter can increase the light transmitted.')]),
      link('PMT\'s AQA Physics 3.3 notes on longitudinal and transverse waves are on the Notes tab.')
    ],
    summary: ['Transverse: oscillation ⟂ energy transfer (EM, strings)', 'Longitudinal: oscillation ∥ energy transfer (sound)', 'All EM waves travel at c in a vacuum', 'Only transverse waves can be polarised: evidence light is transverse', 'Uses: Polaroid sunglasses, aerial alignment'],
    checks: [mcq('lc-plt-1', T2, 1, 'Polarisation shows that light is…', ['transverse', 'longitudinal', 'a particle', 'faster than sound'], 'Only transverse waves polarise.')],
    quiz: [
      mcq('lq-plt-1', T2, 1, 'In a longitudinal wave, particles oscillate…', ['parallel to energy transfer', 'perpendicular to energy transfer', 'in circles', 'not at all'], 'Along the direction of travel.'),
      mcq('lq-plt-2', T2, 1, 'Which cannot be polarised?', ['sound', 'light', 'radio waves', 'microwaves'], 'Longitudinal.'),
      mcq('lq-plt-3', T2, 2, 'Two polarising filters at 90° to each other transmit…', ['no light', 'half the light', 'all the light', 'only red light'], 'Crossed polarisers.'),
      mcq('lq-plt-4', T2, 2, 'A receiving aerial should be…', ['aligned with the plane of polarisation of the transmitter', 'at 90° to the transmitter\'s plane', 'any orientation', 'always vertical'], 'To pick up the oscillating field.'),
      short('lq-plt-5', T2, 2, 'State two properties all electromagnetic waves share.', ['Transverse', 'Travel at 3.00 × 10⁸ m s⁻¹ in a vacuum / need no medium'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-stationary', topicId: T3, subject: 'physics', title: 'Superposition and stationary waves (Required Practical 1)', minutes: 45, mode: 'revise',
    intro: 'When two waves overlap their displacements add. Two identical waves travelling in opposite directions produce a stationary wave with fixed nodes and antinodes. This lesson covers harmonics on a string, the formula f = (1/2L)√(T/μ), stationary microwaves and sound, and Required Practical 1.',
    blocks: [
      spec('Stationary waves; nodes and antinodes on strings; f = (1/2l)√(T/μ) for first harmonic; the formation of stationary waves by two waves of the same frequency travelling in opposite directions; a graphical explanation of formation of stationary waves will be expected; stationary waves formed on a string and those produced with microwaves and sound waves should be considered (3.3.1.3)', 'Required practical 1: investigation into the variation of the frequency of stationary waves on a string with length, tension and mass per unit length of the string'),
      keyterms([['Superposition', 'Where waves meet, the resultant displacement is the vector sum of the individual displacements.'], ['Stationary wave', 'A wave pattern that does not transfer energy along it, with fixed nodes and antinodes.'], ['Node', 'Point of zero amplitude.'], ['Antinode', 'Point of maximum amplitude.'], ['Harmonic', 'A stationary wave pattern at a whole-number multiple of the lowest (fundamental) frequency.']]),
      prior(['v = fλ rearranged for f', 'f = v/λ'], ['Mass per unit length unit', 'kg m⁻¹'], ['Weight of 2.0 kg (g = 9.81)', '19.6 N']),
      h('Skill 1: superposition and how stationary waves form'),
      p('Superposition: where two waves overlap, add their displacements at each point. Crest meets crest gives a bigger crest (constructive); crest meets trough cancels (destructive).'),
      p('A stationary wave forms when a wave reflects back on itself, so two waves of the same frequency, wavelength and (similar) amplitude travel in opposite directions. At some points they always cancel (nodes). Halfway between, they reinforce as much as possible (antinodes).'),
      p('**Why the nodes stay still (graphical explanation):** picture the two waves at successive quarter-periods. At t = 0 they line up and add to a big wave. A quarter-period later each has moved λ/4 in opposite directions, so they are in antiphase everywhere and cancel to a flat line. At every instant, the points spaced λ/2 apart where one wave is +y and the other −y always cancel. Those points never move: nodes.'),
      table(['', 'Progressive wave', 'Stationary wave'], [
        ['Energy', 'Transferred along the wave', 'Not transferred; stored'],
        ['Amplitude', 'Same for all points (no losses)', 'Varies from zero (node) to maximum (antinode)'],
        ['Phase', 'Varies continuously along the wave', 'All points between adjacent nodes in phase; points either side of a node in antiphase'],
        ['Wavelength', 'Distance between adjacent in-phase points', 'Twice the distance between adjacent nodes']
      ]),
      h('Skill 2: harmonics on a string'),
      diagram(harmonics, 'The first three harmonics on a string fixed at both ends.'),
      p('A string fixed at both ends must have nodes at the ends. The simplest pattern is one loop: L = λ/2, so λ = 2L. This is the first harmonic (fundamental). The next patterns fit 2, 3, … loops, so λ = 2L/n and f = nf₁.'),
      f('v = √(T/μ)        f₁ = v/2L = (1/2L)√(T/μ)'),
      p('**Why tension and μ matter:** a tighter string pulls each element back harder, so disturbances travel faster (v rises with T). A heavier string (larger mass per unit length μ) has more inertia, so it responds more slowly (v falls). The pitch of a guitar string goes up when you tighten it, shorten it (fretting), or use a thinner string.'),
      ex('Example 2.1', 'A string of length 0.80 m and mass per unit length 1.0 × 10⁻³ kg m⁻¹ is under a tension of 40 N. Find the wave speed, the first harmonic frequency and the third harmonic frequency.',
        ['v = √(40 / 1.0 × 10⁻³) = √40 000 = 200 m s⁻¹', 'f₁ = v/2L = 200/1.6 = 125 Hz', 'f₃ = 3 × 125'],
        '200 m s⁻¹; 125 Hz; 375 Hz'),
      ex('Example 2.2: finding μ', 'A steel wire (density 7800 kg m⁻³) has diameter 0.50 mm. Find μ and the first harmonic for L = 0.80 m, T = 40 N.',
        ['μ = density × cross-sectional area = 7800 × π(0.25 × 10⁻³)²', 'μ = 1.53 × 10⁻³ kg m⁻¹', 'f₁ = (1/1.6)√(40/1.53 × 10⁻³)'],
        'μ = 1.53 × 10⁻³ kg m⁻¹; f₁ = 101 Hz'),
      mistake('L in f₁ = (1/2L)√(T/μ) is the vibrating length between the two nodes, not the total length of the string, and only works for the first harmonic. For the nth harmonic multiply by n.'),
      tryIt(num('lpstw-1', T3, 2, 'First harmonic frequency (Hz) for L = 0.50 m, wave speed 150 m s⁻¹?', 150, 0, 'f₁ = v/2L = 150/1.0.')),
      h('Skill 3: Required Practical 1'),
      diagram(rp1Pic, 'A vibration generator drives the string; hanging masses set the tension.'),
      table(['Investigation', 'Change', 'Keep constant', 'Graph', 'Expected'], [
        ['Length', 'L (move the bridge)', 'T, μ', 'f against 1/L', 'Straight line through origin, gradient √(T/μ)/2'],
        ['Tension', 'T = mg (add masses)', 'L, μ', 'f against √T, or f² against T', 'Straight line through origin'],
        ['Mass per unit length', 'Different strings', 'L, T', 'f against 1/√μ', 'Straight line through origin']
      ]),
      p('**Improving accuracy:** use a fixed-frequency strobe or a node-locating method to find the exact resonance; measure L with a metre ruler from vibrator to pulley as the node positions; repeat each frequency reading approaching from above and below and average. Safety: masses could fall, so use a cushion beneath them and keep feet clear; wear eye protection in case the string snaps.'),
      h('Skill 4: stationary microwaves and sound'),
      p('Microwaves from a transmitter reflected off a metal plate form a stationary wave. Moving a detector between them shows maxima (antinodes) and minima (nodes). Adjacent nodes are λ/2 apart, so measuring across several nodes gives λ accurately.'),
      ex('Example 4.1', 'A detector moves 7.0 cm between the 1st and 6th nodes of a stationary microwave pattern. Find λ and f.',
        ['1st to 6th node is 5 gaps of λ/2: 5 × λ/2 = 7.0 cm', 'λ/2 = 1.4 cm, so λ = 2.8 cm', 'f = c/λ = 3.00 × 10⁸ / 0.028'],
        'λ = 2.8 cm; f = 1.07 × 10¹⁰ Hz'),
      p('Sound in a tube forms stationary waves too: a closed end is a displacement node and an open end is an antinode. Resonance in an air column, used in wind instruments, is exactly this.'),
      watch('Search "stationary waves on a string required practical 1 AQA" for a demonstration.'),
      exercise('Exercise C · Stationary waves', [
        q('State the distance between adjacent nodes on a stationary wave of wavelength 0.60 m.', '0.30 m'),
        q('A string vibrates in its second harmonic at 240 Hz. What is its first harmonic frequency?', '120 Hz'),
        q('The tension in a string is quadrupled. By what factor does the first harmonic frequency change?', 'f ∝ √T, so it doubles', undefined, 'P'),
        q('Explain why a stationary wave does not transfer energy along the string.', 'It is the superposition of two equal waves carrying equal energy in opposite directions; nodes never move, so there is no net energy flow', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how a stationary wave is formed on a string fixed at both ends. [3]', 3,
        ['A wave travels along the string and reflects at the fixed end (B1)', 'The incident and reflected waves have the same frequency / wavelength and travel in opposite directions (B1)', 'They superpose; nodes form where they always cancel, antinodes where they reinforce (B1)']),
      exam('A string of length 0.65 m has μ = 4.0 × 10⁻⁴ kg m⁻¹. Calculate the tension needed for a first harmonic of 196 Hz. [3]', 3,
        ['f₁ = (1/2L)√(T/μ) ⇒ √(T/μ) = 2Lf = 254.8 m s⁻¹ (C1)', 'T = μ × 254.8² (C1)', 'T = 26 N (A1)']),
      stretch('Phase in a stationary wave', [p('All points between two adjacent nodes move in phase: they reach their maximum displacement at the same moment, just with different amplitudes. Points in neighbouring loops are in antiphase. Compare this with a progressive wave, where phase changes smoothly with position. Sketch a stationary wave at t = 0, T/4, T/2 and 3T/4 and mark two points that are in antiphase.')]),
      link('PMT\'s AQA Physics 3.3 notes on stationary waves and the RP1 guide are on the Notes tab.')
    ],
    summary: ['Superposition: displacements add', 'Stationary wave: two equal waves in opposite directions; nodes and antinodes', 'Adjacent nodes λ/2 apart', 'f₁ = (1/2L)√(T/μ); fₙ = nf₁', 'RP1: f ∝ 1/L, f ∝ √T, f ∝ 1/√μ'],
    checks: [mcq('lc-pstw-1', T3, 1, 'The distance between adjacent nodes is…', ['λ/2', 'λ', 'λ/4', '2λ'], 'One loop is half a wavelength.')],
    quiz: [
      num('lq-pstw-1', T3, 2, 'First harmonic (Hz) for L = 0.80 m, T = 40 N, μ = 1.0 × 10⁻³ kg m⁻¹?', 125, 1, '200 m s⁻¹ / 1.6 m.'),
      mcq('lq-pstw-2', T3, 1, 'At a node the amplitude is…', ['zero', 'maximum', 'half maximum', 'equal to the wavelength'], 'Always cancels.'),
      num('lq-pstw-3', T3, 2, 'Microwave nodes 1.4 cm apart: wavelength in cm?', 2.8, 0.01, 'λ = 2 × node spacing.'),
      mcq('lq-pstw-4', T3, 2, 'Doubling the length of a string (same T and μ) makes the first harmonic…', ['halve', 'double', 'quadruple', 'stay the same'], 'f₁ ∝ 1/L.'),
      short('lq-pstw-5', T3, 3, 'Give two differences between a stationary wave and a progressive wave.', ['Stationary: no net energy transfer; progressive transfers energy', 'Stationary: amplitude varies with position (nodes/antinodes); progressive: constant amplitude', 'Phase: in phase between nodes vs varies continuously'], 'Any two.', 2)
    ]
  },

  {
    id: 'l-phys-interference', topicId: T4, subject: 'physics', title: 'Interference: path difference, coherence and Young\'s double slit', minutes: 40, mode: 'revise',
    intro: 'When waves from two coherent sources overlap they interfere, giving fixed patterns of maxima and minima. This lesson covers path difference, coherence, Young\'s double slit experiment with w = λD/s, white light fringes, laser safety, and interference of sound and microwaves.',
    blocks: [
      spec('Path difference; coherence; interference; Young\'s double-slit experiment; fringe spacing w = λD/s; production of interference pattern using laser light; appearance of interference fringes produced using a double slit with white light (3.3.2.1)', 'Safety issues associated with using lasers; interference of sound and microwaves; students should be aware that knowledge and understanding of the nature of electromagnetic radiation has changed over time', 'Required practical 2 (part): investigation of interference effects to include the Young\'s slit experiment'),
      keyterms([['Coherent', 'Sources with the same frequency (wavelength) and a constant phase difference.'], ['Path difference', 'The difference in distance travelled by two waves from their sources to a point.'], ['Fringe spacing w', 'Distance between adjacent bright (or dark) fringes.'], ['Monochromatic', 'Of a single wavelength.']]),
      prior(['Superposition of crest and trough', 'Cancellation (destructive)'], ['Convert 633 nm to m', '6.33 × 10⁻⁷ m'], ['Diffraction', 'Spreading of waves through a gap']),
      h('Skill 1: path difference'),
      table(['Path difference', 'Waves arrive', 'Result'], [['0, λ, 2λ, … = nλ', 'In phase', 'Constructive: maximum (bright fringe, loud sound)'], ['λ/2, 3λ/2, … = (n + ½)λ', 'In antiphase', 'Destructive: minimum (dark fringe, quiet)']]),
      p('**Why coherence is essential:** interference fringes are only fixed if the phase difference between the sources stays constant. Two separate light bulbs emit random bursts with changing phase, so their pattern shifts millions of times a second and averages to even illumination. Sending light from one source through two slits makes the two slits coherent, because they share the same original waves. A laser is also coherent on its own, and monochromatic.'),
      h('Skill 2: Young\'s double slit'),
      diagram(youngPic, 'Two slits act as coherent sources; fringes appear where path differences are whole wavelengths.'),
      f('w = λD / s      (valid when D ≫ s)'),
      p('**Why w = λD/s makes sense:** a longer wavelength needs a bigger angle to build up one extra λ of path difference, so fringes spread out. A larger D lets the same angle cover more distance on the screen. Slits further apart (bigger s) build up path difference faster, so fringes squeeze together.'),
      ex('Example 2.1', 'Laser light of wavelength 633 nm passes through slits 0.50 mm apart onto a screen 1.5 m away. Find the fringe spacing.',
        ['w = λD/s = 633 × 10⁻⁹ × 1.5 / 0.50 × 10⁻³'],
        '1.90 × 10⁻³ m = 1.9 mm'),
      ex('Example 2.2: finding λ', 'In a Young\'s experiment, 10 fringe spacings measure 19.0 mm. s = 0.50 mm, D = 1.50 m. Find λ.',
        ['w = 19.0/10 = 1.90 mm (measuring across many fringes cuts the percentage uncertainty)', 'λ = ws/D = 1.90 × 10⁻³ × 0.50 × 10⁻³ / 1.50'],
        '6.33 × 10⁻⁷ m = 633 nm'),
      mistake('Count gaps, not fringes. From the 1st to the 11th bright fringe there are 10 spacings.'),
      tryIt(num('lpint-1', T4, 2, 'Fringe spacing in mm for λ = 532 nm, D = 2.0 m, s = 0.25 mm?', 4.26, 0.02, 'w = λD/s.')),
      h('Skill 3: white light and safety'),
      p('With white light, the central fringe is white because every wavelength has zero path difference there. The other fringes are spectra: blue (short λ, small w) fringes appear closest to the centre, red furthest out. Further out the colours overlap and the pattern fades to white.'),
      table(['Laser safety rule', 'Why'], [['Never look into the beam or its reflection', 'The eye focuses the beam onto a tiny spot on the retina, causing permanent damage'], ['Use a matt screen, remove reflective jewellery', 'Specular reflections send the beam into eyes unexpectedly'], ['Keep the beam below eye level, warning signs', 'Others in the room are protected'], ['Use a low-power (Class 2) laser', 'The blink reflex protects against brief exposure']]),
      h('Skill 4: sound and microwaves'),
      p('Two loudspeakers connected to the same signal generator are coherent. Walking across in front of them, you hear loud and quiet regions: the same maxima and minima as light, with wavelengths of tens of centimetres. Microwaves (λ ≈ 3 cm) through two slits in a metal sheet give maxima detected with a probe. The same equation applies.'),
      ex('Example 4.1', 'Two speakers 1.5 m apart emit 680 Hz sound in phase (v = 340 m s⁻¹). A listener 8.0 m away hears maxima. Estimate the spacing between loud regions.',
        ['λ = 340/680 = 0.50 m', 'w = λD/s = 0.50 × 8.0 / 1.5'],
        '2.7 m (approximate, as D ≫ s is only roughly true)'),
      p('**How ideas changed:** Newton argued light was made of particles ("corpuscles"). Young\'s 1801 double-slit experiment showed interference, which only waves do, and the wave model became accepted. A century later the photoelectric effect brought particles back, leading to wave-particle duality. Each change came from new experimental evidence.'),
      watch('Search "Young\'s double slit experiment laser A level" to see the fringes.'),
      exercise('Exercise D · Interference', [
        q('Two coherent sources are in phase. At a point the path difference is 2.5λ. What is observed?', 'A minimum (destructive interference)'),
        q('Find the fringe spacing for λ = 450 nm, s = 0.30 mm, D = 1.2 m.', '1.8 mm'),
        q('State and explain the effect on the fringes of halving s.', 'w doubles: path difference grows more slowly with angle, so fringes spread out', undefined, 'P'),
        q('Explain why two car headlights do not produce an interference pattern.', 'They are not coherent: independent sources with random, changing phase and many wavelengths', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain what is meant by coherent sources and why coherent sources are needed to see interference fringes. [3]', 3,
        ['Same frequency / wavelength (B1)', 'Constant phase difference (B1)', 'Otherwise the positions of maxima and minima change rapidly and no stable pattern is seen (B1)']),
      exam('In a double-slit experiment with D = 2.40 m and s = 0.30 mm, the distance across 8 fringe spacings is 34.0 mm. Calculate λ. [3]', 3,
        ['w = 34.0/8 = 4.25 mm (C1)', 'λ = ws/D = 4.25 × 10⁻³ × 0.30 × 10⁻³ / 2.40 (C1)', '5.3 × 10⁻⁷ m (A1)']),
      stretch('Deriving w = λD/s', [p('For a point at distance y from the centre, the path difference is s sin θ. For small angles, sin θ ≈ tan θ = y/D. A bright fringe needs s(y/D) = nλ, so y = nλD/s, and adjacent fringes are λD/s apart. Where does the small-angle approximation fail, and what happens to the fringes far from the centre?')]),
      link('PMT\'s AQA Physics 3.3 notes on interference and the RP2 guide are on the Notes tab.')
    ],
    summary: ['Coherent: same f, constant phase difference', 'Path difference nλ: maximum; (n + ½)λ: minimum', 'w = λD/s; measure across many fringes', 'White light: white centre, coloured fringes (blue inside)', 'Laser safety: never look along the beam, avoid reflections'],
    checks: [mcq('lc-pint-1', T4, 1, 'Increasing the slit separation s makes the fringes…', ['closer together', 'further apart', 'brighter', 'disappear'], 'w = λD/s.')],
    quiz: [
      num('lq-pint-1', T4, 2, 'Fringe spacing (mm, 2 s.f.) for λ = 633 nm, D = 1.5 m, s = 0.50 mm?', 1.9, 0.02, '633e−9 × 1.5 / 0.5e−3.'),
      mcq('lq-pint-2', T4, 1, 'A path difference of 3λ gives…', ['a maximum', 'a minimum', 'no wave', 'half intensity'], 'Whole number of wavelengths.'),
      mcq('lq-pint-3', T4, 2, 'Coherent sources have…', ['a constant phase difference', 'the same amplitude only', 'different frequencies', 'random phase'], 'And the same frequency.'),
      mcq('lq-pint-4', T4, 2, 'With white light, the fringe nearest the centre on each side is…', ['blue/violet edged', 'red edged', 'black', 'white'], 'Short λ, small w.'),
      short('lq-pint-5', T4, 2, 'Give two safety precautions when using a laser.', ['Do not look into the beam / along it', 'Avoid reflective surfaces / use a matt screen / warning signs / low power'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-diffraction', topicId: T5, subject: 'physics', title: 'Diffraction: single slit and the diffraction grating', minutes: 40, mode: 'revise',
    intro: 'Diffraction is the spreading of waves through a gap or round an obstacle. This lesson covers the single-slit pattern and how it changes with slit width and wavelength, the diffraction grating equation d sin θ = nλ and its derivation, the maximum order, and applications in spectroscopy and crystallography.',
    blocks: [
      spec('Appearance of the diffraction pattern from a single slit using monochromatic and white light; qualitative treatment of the variation of the width of the central diffraction maximum with wavelength and slit width; the graph of intensity against angular separation is not required (3.3.2.2)', 'Plane transmission diffraction grating at normal incidence; derivation of d sin θ = nλ; use of the spectrometer will not be tested; applications of diffraction gratings', 'Required practical 2 (part): investigation of interference effects to include diffraction grating'),
      keyterms([['Diffraction', 'The spreading of a wave as it passes through a gap or round an obstacle.'], ['Central maximum', 'The bright, widest band in the middle of a single-slit pattern.'], ['Diffraction grating', 'A plate with many equally spaced parallel slits.'], ['Order n', 'The number of the maximum counted from the centre (n = 0 straight through).']]),
      prior(['Path difference for a maximum', 'nλ'], ['300 lines per mm, spacing d in m', '3.33 × 10⁻⁶ m'], ['sin⁻¹(0.5)', '30°']),
      h('Skill 1: single-slit diffraction'),
      diagram(singleSlit, 'Intensity across a single-slit pattern. The central maximum is twice as wide as the others.'),
      p('Diffraction is most noticeable when the gap is about the same size as the wavelength. With monochromatic light through a narrow slit you see a bright, wide central maximum with fainter, narrower maxima either side, separated by dark minima.'),
      table(['Change', 'Effect on central maximum', 'Why'], [
        ['Narrower slit', 'Wider', 'More diffraction when the gap is closer to λ'],
        ['Longer wavelength (red instead of blue)', 'Wider', 'λ is larger compared with the gap'],
        ['White light', 'White centre, coloured side maxima', 'Each colour diffracts by a different amount; red spreads most']
      ]),
      p('**Why the central maximum gets fainter as it widens:** the same amount of light energy passing through the slit is spread over a wider area, and a narrower slit lets less light through in the first place.'),
      h('Skill 2: the diffraction grating'),
      diagram(gratingPic, 'Light leaves the grating in sharp beams at angles that satisfy d sin θ = nλ.'),
      f('d sin θ = nλ        d = 1 / N   (N = lines per metre)'),
      p('**Derivation (needed for the exam):** light from adjacent slits, a distance d apart, travelling at angle θ has path difference d sin θ (the short side of a right-angled triangle with hypotenuse d). For a maximum, the waves from adjacent slits must arrive in phase, so the path difference must be a whole number of wavelengths: d sin θ = nλ. If adjacent slits are in phase, every slit is in phase, giving a bright, sharp maximum.'),
      ex('Example 2.1', 'Sodium light of wavelength 589 nm falls normally on a grating with 300 lines per mm. Find the angles of the first and second orders and the highest order visible.',
        ['d = 1/(300 × 10³) = 3.33 × 10⁻⁶ m', 'n = 1: sin θ = 589 × 10⁻⁹ / 3.33 × 10⁻⁶ = 0.177, θ = 10.2°', 'n = 2: sin θ = 0.353, θ = 20.7°', 'Highest order: n ≤ d/λ = 5.66, so n = 5'],
        '10.2°, 20.7°; highest order 5'),
      mistake('Always round the maximum order down. n = 5.66 means 5, because n = 6 would need sin θ > 1.'),
      ex('Example 2.2: finding λ', 'A grating with 600 lines per mm gives a first-order maximum at 20.7°. Find λ.',
        ['d = 1.67 × 10⁻⁶ m', 'λ = d sin θ = 1.67 × 10⁻⁶ × sin 20.7°'],
        '5.89 × 10⁻⁷ m = 589 nm'),
      tip('In RP2, measure the angle to the nth order on both sides and halve the total. This removes the error from not having the grating exactly normal to the beam. Or measure distances on a screen and use tan θ = x/D.'),
      tryIt(num('lpdif-1', T5, 2, 'Highest order visible for λ = 450 nm on a grating with 600 lines/mm?', 3, 0, 'd/λ = 1.67e−6 / 4.5e−7 = 3.7.')),
      h('Skill 3: applications'),
      table(['Application', 'How'], [
        ['Spectroscopy', 'A grating splits light from a star or flame into sharp lines; measuring θ gives exact wavelengths, which identify elements (and red shift gives a star\'s speed)'],
        ['X-ray crystallography', 'Atoms in a crystal act like a 3D grating for X-rays (λ ≈ atomic spacing); the pattern reveals the structure, e.g. DNA\'s double helix'],
        ['CDs and DVDs', 'Closely spaced tracks act as a reflection grating, giving the rainbow colours']
      ]),
      p('**Why a grating beats a double slit for measuring λ:** with hundreds of slits per mm, the maxima are very bright and very sharp, and the angles are large, so they can be measured precisely. Double-slit fringes are dim and broad with tiny spacings.'),
      watch('Search "diffraction grating required practical 2 AQA" for the method.'),
      exercise('Exercise E · Diffraction', [
        q('State two changes that would make a single-slit central maximum wider.', 'Narrower slit; longer wavelength'),
        q('A grating has 500 lines per mm. Find the first-order angle for 650 nm light.', 'd = 2.0 × 10⁻⁶ m, θ = 19.0°'),
        q('Light of 450 nm and 650 nm passes through a 600 lines/mm grating. Find each second-order angle.', '32.7° and 51.3°', undefined, 'P'),
        q('Derive the diffraction grating equation.', 'Path difference between adjacent slits at angle θ is d sin θ; maximum when it equals nλ', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe the pattern seen on a screen when monochromatic light passes through a single narrow slit. [3]', 3,
        ['Central bright maximum (B1)', 'Central maximum twice the width of the others / wider and brighter (B1)', 'Fainter maxima either side, separated by dark fringes, equally spaced (B1)']),
      exam('Light of wavelength 520 nm is incident normally on a diffraction grating. The second-order maximum is at 38.6°. Calculate the number of lines per mm and the highest order observable. [4]', 4,
        ['d = 2λ/sin θ = 2 × 520 × 10⁻⁹ / sin 38.6° = 1.67 × 10⁻⁶ m (C1 A1)', 'N = 1/d = 600 lines per mm (A1)', 'n ≤ d/λ = 3.2, so third order (B1)']),
      stretch('Resolving close lines', [p('Sodium\'s yellow light is actually two lines at 589.0 nm and 589.6 nm. Calculate the angular separation of their first orders for a 600 lines/mm grating, then for the third order. Higher orders spread the lines further apart, which is why spectroscopists use high orders and fine gratings to separate close wavelengths.')]),
      link('PMT\'s AQA Physics 3.3 notes on diffraction are on the Notes tab.')
    ],
    summary: ['Diffraction greatest when gap ≈ λ', 'Single slit: central maximum twice as wide; wider for narrower slit or longer λ', 'Grating: d sin θ = nλ, d = 1/N', 'Highest order: round d/λ down', 'Uses: spectroscopy, X-ray crystallography'],
    checks: [mcq('lc-pdif-1', T5, 2, 'Making the slit narrower makes the central maximum…', ['wider', 'narrower', 'brighter', 'unchanged'], 'More diffraction.')],
    quiz: [
      num('lq-pdif-1', T5, 2, 'First-order angle (degrees, 1 d.p.) for 589 nm on 300 lines/mm?', 10.2, 0.1, 'sin θ = λ/d.'),
      num('lq-pdif-2', T5, 2, 'Highest order for 589 nm on 300 lines/mm?', 5, 0, 'd/λ = 5.66.'),
      mcq('lq-pdif-3', T5, 1, 'The grating spacing d for 500 lines per mm is…', ['2.0 × 10⁻⁶ m', '5.0 × 10⁻⁴ m', '2.0 × 10⁻³ m', '500 m'], '1/(5 × 10⁵).'),
      mcq('lq-pdif-4', T5, 2, 'A use of diffraction gratings is…', ['identifying elements from spectra', 'polarising light', 'amplifying sound', 'measuring temperature'], 'Spectroscopy.'),
      short('lq-pdif-5', T5, 3, 'Explain why the path difference between adjacent slits is d sin θ.', ['Draw the right-angled triangle between adjacent slits', 'Hypotenuse d, angle θ, so the extra path is the opposite side d sin θ'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-refraction', topicId: T6, subject: 'physics', title: 'Refraction, total internal reflection and optical fibres', minutes: 40, mode: 'revise',
    intro: 'Light changes speed, and usually direction, as it crosses a boundary. This lesson covers refractive index n = c/cₛ, Snell\'s law, the critical angle and total internal reflection, and step-index optical fibres including material and modal dispersion, absorption and pulse broadening.',
    blocks: [
      spec('Refractive index of a substance, n = c/cₛ; students should recall that the refractive index of air is approximately 1; Snell\'s law of refraction for a boundary n₁ sin θ₁ = n₂ sin θ₂; total internal reflection sin θc = n₂/n₁ (3.3.2.3)', 'Simple treatment of fibre optics including the function of the cladding; optical fibres will be limited to step index only; material and modal dispersion; students are expected to understand the principles and consequences of pulse broadening and absorption'),
      keyterms([['Refractive index n', 'Speed of light in vacuum ÷ speed in the material.'], ['Normal', 'Line at 90° to the boundary at the point where the ray meets it.'], ['Critical angle θc', 'Angle of incidence giving a refraction angle of 90°.'], ['Total internal reflection (TIR)', 'All light reflected back at a boundary into a less dense medium when θ > θc.'], ['Dispersion', 'Spreading of a pulse in time as it travels along a fibre.']]),
      prior(['sin⁻¹(1/1.5)', '41.8°'], ['Speed of light in vacuum', '3.00 × 10⁸ m s⁻¹'], ['Angles of incidence are measured from…', 'the normal']),
      h('Skill 1: refractive index and Snell\'s law'),
      f('n = c / cₛ        n₁ sin θ₁ = n₂ sin θ₂'),
      diagram(refractPic, 'Refraction into glass (left) and the critical angle and TIR (right).'),
      p('**Why light bends:** when one side of a wavefront enters a slower medium first, that side slows while the rest carries on, so the wavefront pivots. Going into a higher n (slower) material, the ray bends towards the normal; going into a lower n material, it bends away.'),
      ex('Example 1.1', 'Light in air hits glass (n = 1.50) at 40° to the normal. Find the angle of refraction and the speed of light in the glass.',
        ['1.00 × sin 40° = 1.50 × sin θ₂', 'sin θ₂ = 0.643/1.50 = 0.429, θ₂ = 25.4°', 'cₛ = c/n = 3.00 × 10⁸ / 1.50'],
        '25.4°; 2.00 × 10⁸ m s⁻¹'),
      ex('Example 1.2: between two materials', 'Light passes from water (n = 1.33) into glass (n = 1.50) at 30°. Find the angle of refraction.',
        ['1.33 sin 30° = 1.50 sin θ₂', 'sin θ₂ = 0.665/1.50 = 0.443'],
        '26.3°'),
      mistake('Measure angles from the normal, not from the surface. A ray "at 50° to the surface" has angle of incidence 40°.'),
      tryIt(num('lpref-1', T6, 2, 'Speed of light (× 10⁸ m s⁻¹) in water of n = 1.33, to 2 d.p.?', 2.26, 0.01, '3.00/1.33.')),
      h('Skill 2: critical angle and TIR'),
      f('sin θc = n₂ / n₁   (n₁ > n₂)'),
      p('TIR happens only when light travels from a higher n to a lower n material, and the angle of incidence exceeds θc. At exactly θc the refracted ray travels along the boundary (90°); above it, no refracted ray exists and all the light reflects.'),
      p('**Where sin θc = n₂/n₁ comes from:** put θ₂ = 90° into Snell\'s law: n₁ sin θc = n₂ sin 90° = n₂.'),
      ex('Example 2.1', 'Find the critical angle for (a) glass (n = 1.50) to air (b) glass to water (n = 1.33).',
        ['(a) sin θc = 1.00/1.50, θc = 41.8°', '(b) sin θc = 1.33/1.50, θc = 62.5°'],
        '41.8°; 62.5°'),
      p('**Why θc is larger into water:** water\'s refractive index is closer to glass\'s, so light bends less at the boundary and has to hit it more steeply before TIR can occur.'),
      h('Skill 3: step-index optical fibres'),
      diagram(fibrePic, 'Light zigzags along the core by TIR. Rays at different angles take different paths.'),
      p('A step-index fibre has a glass core surrounded by cladding of slightly lower refractive index. Light hitting the core–cladding boundary above θc is totally internally reflected and stays in the core.'),
      table(['The cladding…', 'Why'], [['Has lower n than the core', 'So TIR can happen at the boundary'], ['Protects the core from scratches', 'A scratch would change the angle and let light escape'], ['Prevents crossover between fibres', 'Without it, touching cores would leak signal (and data) into each other']]),
      ex('Example 3.1', 'Core n = 1.48, cladding n = 1.46. Find the critical angle at the boundary.',
        ['sin θc = 1.46/1.48 = 0.9865'],
        '80.6°: only rays nearly parallel to the axis stay in the core'),
      h('Skill 4: dispersion, absorption and pulse broadening'),
      table(['Problem', 'Cause', 'Effect', 'Reduced by'], [
        ['Modal dispersion', 'Rays at different angles take different path lengths', 'Pulse broadens: steep rays arrive later', 'A very narrow core (monomode fibre) so only one path is possible'],
        ['Material dispersion', 'n depends on wavelength, so different λ travel at different speeds', 'Pulse broadens', 'Monochromatic light (a laser)'],
        ['Absorption', 'Some energy absorbed by the fibre material', 'Amplitude falls', 'Very pure glass; repeaters/amplifiers along the fibre']
      ]),
      p('**Why pulse broadening matters:** digital data is a stream of pulses. If each one spreads out in time, neighbouring pulses overlap and 1s and 0s can no longer be told apart. That limits how close together pulses can be sent, so it limits the data rate and the distance before the signal must be regenerated.'),
      ex('Example 4.1: modal dispersion', 'A 1.00 km fibre has core n = 1.48 and cladding n = 1.46. Compare the travel time of an axial ray with that of a ray at the critical angle.',
        ['Speed in core: c/1.48. Axial time = 1000 × 1.48 / 3.00 × 10⁸ = 4.933 µs', 'A ray at θc travels 1000 / sin θc = 1000 × 1.48/1.46 m', 'Time = 4.933 × 1.48/1.46 = 5.001 µs'],
        'Difference about 68 ns per km'),
      watch('Search "optical fibres modal material dispersion A level physics" for animations.'),
      exercise('Exercise F · Refraction', [
        q('Light enters glass of n = 1.52 from air at 55°. Find the angle of refraction.', '32.6°'),
        q('Find the critical angle for water (n = 1.33) to air.', '48.8°'),
        q('Explain why the core of an optical fibre must have a higher refractive index than the cladding.', 'TIR only occurs going from higher to lower n', undefined, 'P'),
        q('Explain how using a laser and a narrow core improves the data rate of an optical fibre.', 'Laser: monochromatic, reducing material dispersion. Narrow core: one path, reducing modal dispersion. Less pulse broadening, so pulses can be sent closer together', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State two conditions for total internal reflection. [2]', 2,
        ['Light travels from a medium of higher refractive index to one of lower refractive index (B1)', 'Angle of incidence greater than the critical angle (B1)']),
      exam('Explain what is meant by modal dispersion in an optical fibre and how it affects the signal. [3]', 3,
        ['Light rays take different paths / enter at different angles (B1)', 'Rays with longer paths take longer, so a pulse spreads out (broadens) (B1)', 'Pulses may overlap, limiting the data rate / distance (B1)']),
      stretch('The acceptance angle', [p('Light entering the end of a fibre from air must refract to an angle that will still be above θc at the side wall. For core 1.48 and cladding 1.46, θc = 80.6°, so inside the core the ray must be within 9.4° of the axis. Using Snell\'s law at the end face, sin θ_air = 1.48 sin 9.4°, giving about 14°. Rays entering at a steeper angle leak out through the cladding.')]),
      link('PMT\'s AQA Physics 3.3 notes on refraction and optical fibres are on the Notes tab.')
    ],
    summary: ['n = c/cₛ; air ≈ 1', 'n₁ sin θ₁ = n₂ sin θ₂; angles from the normal', 'sin θc = n₂/n₁; TIR needs higher → lower n and θ > θc', 'Cladding: lower n, protects, prevents crossover', 'Modal and material dispersion cause pulse broadening; absorption reduces amplitude'],
    checks: [mcq('lc-pref-1', T6, 2, 'Light travelling into a material of higher refractive index bends…', ['towards the normal', 'away from the normal', 'not at all', 'parallel to the boundary'], 'It slows down.')],
    quiz: [
      num('lq-pref-1', T6, 2, 'Angle of refraction (degrees, 1 d.p.) for 40° from air into n = 1.50?', 25.4, 0.1, 'sin θ = sin 40°/1.5.'),
      num('lq-pref-2', T6, 2, 'Critical angle (degrees, 1 d.p.) for glass n = 1.50 to air?', 41.8, 0.1, 'sin⁻¹(1/1.5).'),
      mcq('lq-pref-3', T6, 2, 'Material dispersion is reduced by using…', ['monochromatic light', 'a wider core', 'longer fibres', 'more cladding'], 'One wavelength travels at one speed.'),
      mcq('lq-pref-4', T6, 2, 'Modal dispersion is caused by…', ['rays taking different paths', 'different wavelengths', 'absorption', 'scratches'], 'Different path lengths.'),
      short('lq-pref-5', T6, 3, 'Explain why pulse broadening limits the rate at which data can be sent.', ['Pulses spread out in time', 'Neighbouring pulses overlap and cannot be distinguished, so pulses must be spaced further apart'], 'Two points.', 2)
    ]
  }
]
