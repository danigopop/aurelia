import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// AQA 7408 section 3.2.2 (quantum phenomena): collisions of electrons with atoms, energy levels and photon emission,
// wave-particle duality. The photoelectric effect (3.2.2.1) is l-phys-photo. Numbers checked with Python
// (h = 6.63e-34, c = 3.00e8, e = 1.60e-19, me = 9.11e-31).

const T9 = 'physics-particles-9', T10 = 'physics-particles-10', T11 = 'physics-particles-11'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const rect = (x: number, y: number, w: number, hh: number, fill: string, op = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${fill}" fill-opacity="${op}"/>`

// visible wavelength (nm) to an approximate display colour
const wl = (n: number) => n < 440 ? '#8a5cf5' : n < 490 ? '#3d7bff' : n < 510 ? '#25c3d9' : n < 580 ? '#5fd35f' : n < 600 ? '#f2e03a' : n < 640 ? '#ff9a2e' : '#ff3b3b'

const collisions = svg(660, 250, [
  lbl(165, 18, 'Excitation', col.gold, 'middle', 12),
  circle(165, 110, 46, { color: col.blue, opacity: 0.5 }), circle(165, 110, 26, { color: col.blue, opacity: 0.5 }),
  circle(165, 110, 7, { color: col.gold, fill: col.gold }),
  circle(191, 110, 5, { color: col.purple, fill: col.purple, opacity: 0.4 }), arrow(196, 106, 205, 82, { color: col.purple }), circle(207, 78, 5, { color: col.purple, fill: col.purple }),
  lbl(214, 72, 'electron moves up', col.purple, 'start', 10), lbl(214, 85, 'to a higher level', col.purple, 'start', 10),
  circle(30, 170, 5, { color: col.green, fill: col.green }), arrow(36, 166, 118, 130, { color: col.green }), lbl(30, 192, 'incoming e⁻, 6.0 eV', col.green, 'start', 10),
  arrow(212, 132, 300, 172, { color: col.green, dash: '4 3' }), lbl(300, 190, 'leaves with less KE', col.green, 'end', 10),
  lbl(165, 225, 'Atom keeps the electron; KE lost = ΔE', undefined, 'middle', 10.5),
  lbl(495, 18, 'Ionisation', col.gold, 'middle', 12),
  circle(495, 110, 46, { color: col.blue, opacity: 0.5 }), circle(495, 110, 26, { color: col.blue, opacity: 0.5 }),
  circle(495, 110, 7, { color: col.gold, fill: col.gold }),
  circle(521, 110, 5, { color: col.purple, fill: col.purple, opacity: 0.4 }), arrow(526, 106, 600, 50, { color: col.purple }), circle(604, 47, 5, { color: col.purple, fill: col.purple }),
  lbl(560, 36, 'electron removed', col.purple, 'start', 10),
  circle(360, 170, 5, { color: col.green, fill: col.green }), arrow(366, 166, 448, 130, { color: col.green }), lbl(360, 192, 'incoming e⁻, enough KE', col.green, 'start', 10),
  arrow(542, 132, 630, 172, { color: col.green, dash: '4 3' }),
  lbl(495, 225, 'A positive ion is left behind', undefined, 'middle', 10.5),
  line(330, 30, 330, 235, { dash: '3 4', opacity: 0.4 })
].join(''))

const tube = svg(660, 230, [
  `<rect x="60" y="60" width="540" height="90" rx="45" fill="${col.blue}" fill-opacity=".08" stroke="${col.blue}" stroke-width="1.5"/>`,
  `<rect x="68" y="68" width="524" height="74" rx="37" fill="none" stroke="#f4f4f4" stroke-opacity=".5" stroke-width="4" stroke-dasharray="2 3"/>`,
  line(80, 90, 80, 120, { width: 3 }), line(580, 90, 580, 120, { width: 3 }),
  lbl(80, 175, 'electrode', undefined, 'middle', 10), lbl(580, 175, 'electrode', undefined, 'middle', 10),
  circle(150, 105, 4, { color: col.green, fill: col.green }), arrow(156, 105, 215, 105, { color: col.green }),
  lbl(185, 96, 'e⁻', col.green, 'middle', 10),
  circle(240, 105, 9, { color: col.gold }), lbl(240, 85, 'Hg atom', col.gold, 'middle', 10),
  arrow(258, 105, 330, 105, { color: col.purple, dash: '3 3' }), lbl(296, 96, 'UV photon', col.purple, 'middle', 10),
  circle(345, 105, 9, { color: col.rose }), lbl(345, 132, 'coating atom', col.rose, 'middle', 10),
  arrow(358, 98, 410, 70, { color: '#5fd35f' }), arrow(360, 105, 418, 105, { color: '#f2e03a' }), arrow(358, 112, 410, 140, { color: '#ff3b3b' }),
  lbl(430, 92, 'several lower-energy', undefined, 'start', 10), lbl(430, 106, 'visible photons', undefined, 'start', 10), lbl(430, 120, '(cascade down)', undefined, 'start', 10),
  lbl(330, 30, 'Fluorescent tube: high voltage accelerates free electrons through mercury vapour', undefined, 'middle', 11),
  lbl(330, 205, '1 collision excites Hg  →  2 Hg de-excites, emits UV  →  3 coating absorbs UV  →  4 coating emits visible light', col.gold, 'middle', 10.5)
].join(''))

const levels = (() => {
  const E = [-13.6, -3.40, -1.51, -0.85, -0.54], pos: Record<string, number> = { '-13.6': 232, '-3.4': 150, '-1.51': 108, '-0.85': 80, '-0.54': 58 }, Y = (e: number) => pos[String(e)]
  const out: string[] = [line(110, 30, 330, 30, { dash: '4 3' }), lbl(340, 34, '0 eV  (ionisation, n = ∞)', undefined, 'start', 10.5)]
  E.forEach((e, i) => {
    const y = Y(e)
    out.push(line(110, y, 330, y, { color: i === 0 ? col.gold : col.blue, width: 2 }))
    out.push(lbl(100, y + 4, `n = ${i + 1}`, undefined, 'end', 10.5))
    if (i < 3 || i === 4) out.push(lbl(340, y + 4, `${e.toFixed(2)} eV`, undefined, 'start', 10.5))
  })
  out.push(lbl(340, Y(-0.85) + 4, '−0.85 eV', undefined, 'start', 10))
  const tr = (x: number, a: number, b: number, c: string, s: string) => arrow(x, Y(E[a]), x, Y(E[b]) - 2, { color: c }) + lbl(x + 5, (Y(E[a]) + Y(E[b])) / 2 + 4, s, c, 'start', 9.5)
  out.push(tr(140, 1, 0, col.purple, '10.2 eV'))
  out.push(tr(200, 2, 1, '#ff3b3b', '1.89 eV'))
  out.push(tr(250, 3, 1, '#25c3d9', '2.55 eV'))
  out.push(lbl(470, 60, 'Emission: electron drops,', col.gold, 'start', 11), lbl(470, 76, 'photon hf = E₁ − E₂', col.gold, 'start', 11))
  out.push(lbl(470, 106, '3 → 2: 1.89 eV, 658 nm (red)', '#ff3b3b', 'start', 10.5))
  out.push(lbl(470, 124, '4 → 2: 2.55 eV, 488 nm (cyan)', '#25c3d9', 'start', 10.5))
  out.push(lbl(470, 142, '2 → 1: 10.2 eV, 122 nm (UV)', col.purple, 'start', 10.5))
  out.push(lbl(470, 176, 'Levels get closer together', undefined, 'start', 10), lbl(470, 190, 'as n increases. Energies', undefined, 'start', 10), lbl(470, 204, 'are negative: work must be', undefined, 'start', 10), lbl(470, 218, 'done to free the electron.', undefined, 'start', 10))
  return svg(660, 250, out.join(''))
})()

const spectra = (() => {
  const x0 = 60, w = 540, X = (n: number) => x0 + (n - 400) / 300 * w
  const out: string[] = [lbl(330, 18, 'Hydrogen in the visible range (400 to 700 nm)', col.gold, 'middle', 11.5)]
  out.push(lbl(x0, 42, 'Continuous spectrum (hot solid)', undefined, 'start', 10.5))
  for (let n = 400; n < 700; n += 3) out.push(rect(X(n), 48, w / 100 + 0.6, 28, wl(n)))
  out.push(lbl(x0, 98, 'Emission line spectrum (hot gas)', undefined, 'start', 10.5))
  out.push(rect(x0, 104, w, 28, '#0b0b12'))
  for (const n of [410, 434, 486, 656]) out.push(rect(X(n) - 2, 104, 4, 28, wl(n)))
  out.push(lbl(x0, 154, 'Absorption line spectrum (white light through cool gas)', undefined, 'start', 10.5))
  for (let n = 400; n < 700; n += 3) out.push(rect(X(n), 160, w / 100 + 0.6, 28, wl(n), 0.85))
  for (const n of [410, 434, 486, 656]) out.push(rect(X(n) - 2, 160, 4, 28, '#0b0b12'))
  for (const n of [410, 434, 486, 656]) out.push(lbl(X(n), 204, `${n}`, undefined, 'middle', 9.5))
  out.push(lbl(330, 224, 'Same wavelengths: the lines are the same energy gaps, emitted or absorbed', undefined, 'middle', 10.5))
  return svg(660, 236, out.join(''))
})()

const diffraction = svg(660, 250, [
  `<path d="M40 125 L120 95 L560 70 Q600 125 560 180 L120 155 Z" fill="${col.blue}" fill-opacity=".07" stroke="${col.blue}" stroke-width="1.4"/>`,
  line(70, 112, 70, 138, { width: 3 }), lbl(60, 196, 'heated cathode', undefined, 'middle', 10), line(70, 186, 70, 142, { opacity: 0.4 }),
  line(120, 105, 120, 118, { width: 3 }), line(120, 132, 120, 145, { width: 3 }), lbl(150, 178, 'anode (+V)', undefined, 'start', 10), line(146, 174, 122, 148, { opacity: 0.4 }),
  arrow(80, 125, 230, 125, { color: col.green }), lbl(165, 117, 'electron beam', col.green, 'middle', 10),
  line(240, 108, 240, 142, { color: col.gold, width: 3 }), lbl(240, 56, 'thin graphite film', col.gold, 'middle', 10), line(240, 60, 240, 106, { color: col.gold, opacity: 0.5 }),
  line(240, 125, 572, 92, { color: col.green, dash: '3 3', opacity: 0.7 }), line(240, 125, 572, 158, { color: col.green, dash: '3 3', opacity: 0.7 }),
  line(240, 125, 572, 107, { color: col.green, dash: '3 3', opacity: 0.7 }), line(240, 125, 572, 143, { color: col.green, dash: '3 3', opacity: 0.7 }),
  `<ellipse cx="575" cy="125" rx="8" ry="33" fill="none" stroke="${col.green}" stroke-width="2"/>`,
  `<ellipse cx="575" cy="125" rx="5" ry="18" fill="none" stroke="${col.green}" stroke-width="2"/>`,
  circle(575, 125, 2.5, { color: col.green, fill: col.green }),
  lbl(600, 60, 'fluorescent', undefined, 'middle', 10), lbl(600, 72, 'screen', undefined, 'middle', 10),
  lbl(330, 26, 'Electron diffraction: rings show electrons behave as waves', col.gold, 'middle', 11.5),
  lbl(330, 212, 'Spacing between carbon atoms ≈ 10⁻¹⁰ m, similar to λ of the electrons', undefined, 'middle', 10.5),
  lbl(330, 232, 'Increase V → faster electrons → shorter λ → less diffraction → smaller rings', col.purple, 'middle', 10.5)
].join(''))

const duality = svg(660, 170, [
  box(20, 30, 300, 120, '', { color: col.blue }), box(340, 30, 300, 120, '', { color: col.purple }),
  lbl(170, 52, 'Light', col.blue, 'middle', 12.5),
  lbl(36, 78, 'Wave: diffraction, interference', undefined, 'start', 10.5), lbl(36, 98, '(Young\'s slits, gratings)', undefined, 'start', 10),
  lbl(36, 122, 'Particle: photoelectric effect', undefined, 'start', 10.5), lbl(36, 140, '(photons, E = hf)', undefined, 'start', 10),
  lbl(490, 52, 'Electrons', col.purple, 'middle', 12.5),
  lbl(356, 78, 'Particle: deflected by fields,', undefined, 'start', 10.5), lbl(356, 98, 'have mass and charge', undefined, 'start', 10),
  lbl(356, 122, 'Wave: electron diffraction', undefined, 'start', 10.5), lbl(356, 140, '(λ = h / mv)', undefined, 'start', 10),
  lbl(330, 18, 'Neither model alone explains everything', col.gold, 'middle', 11.5)
].join(''))

export const physicsQuantumLessons: Lesson[] = [
  {
    id: 'l-phys-collisions', topicId: T9, subject: 'physics', title: 'Collisions of electrons with atoms: excitation and ionisation', minutes: 35, mode: 'revise',
    intro: 'What happens when a moving electron hits an atom: it can bounce off, lift one of the atom\'s electrons to a higher level (excitation), or knock it out completely (ionisation). This lesson introduces the electron volt, explains why atoms take only certain amounts of energy, and sets up the energy levels lesson that follows.',
    blocks: [
      spec('Ionisation and excitation; understanding of ionisation and excitation in the fluorescent tube (3.2.2.2)', 'The electron volt: 1 eV = 1.60 × 10⁻¹⁹ J'),
      keyterms([['Excitation', 'An orbital electron absorbs energy and moves to a higher energy level; it stays in the atom.'], ['Ionisation', 'An orbital electron gains enough energy to leave the atom, leaving a positive ion.'], ['Electron volt (eV)', 'The energy gained by one electron accelerated through a p.d. of 1 V: 1.60 × 10⁻¹⁹ J.'], ['Ionisation energy', 'The minimum energy needed to remove an electron from the ground state of an atom.'], ['Ground state', 'The lowest energy level an electron can occupy.']]),
      prior(['Work done moving charge Q through p.d. V?', 'W = QV'], ['Charge on an electron?', '1.60 × 10⁻¹⁹ C'], ['KE formula?', 'E = ½mv²']),
      h('Skill 1: the electron volt'),
      p('Energies inside atoms are tiny in joules (around 10⁻¹⁸ J), so we use a unit sized for them. An electron accelerated through a p.d. of V volts has work done on it W = QV = eV. With V = 1 V, that is 1.60 × 10⁻¹⁹ J, which we call 1 electron volt.'),
      f('1 eV = 1.60 × 10⁻¹⁹ J      eV → J: × 1.60 × 10⁻¹⁹      J → eV: ÷ 1.60 × 10⁻¹⁹'),
      p('**Why it is so convenient:** an electron accelerated from rest through 50 V gains exactly 50 eV of kinetic energy. The number of volts is the number of eV, so no calculation is needed until you want joules or a speed.'),
      ex('Example 1.1', 'An electron is accelerated from rest through a p.d. of 150 V. Find its kinetic energy in eV and J, and its speed.',
        ['KE = 150 eV (the p.d. in volts)', 'In joules: 150 × 1.60 × 10⁻¹⁹ = 2.40 × 10⁻¹⁷ J', '½mv² = KE, so v = √(2KE/m) = √(2 × 2.40 × 10⁻¹⁷ / 9.11 × 10⁻³¹)', 'v = 7.26 × 10⁶ m s⁻¹'],
        '150 eV = 2.40 × 10⁻¹⁷ J; 7.26 × 10⁶ m s⁻¹'),
      mistake('The electron volt is a unit of energy, not of p.d. "2.4 eV" is an energy; "2.4 V" is a voltage. A doubly charged ion (2e) accelerated through 100 V gains 200 eV.'),
      tryIt(num('lpcol-1', T9, 1, 'Convert 3.2 × 10⁻¹⁹ J to eV.', 2, 0.01, '3.2 × 10⁻¹⁹ ÷ 1.60 × 10⁻¹⁹.')),
      h('Skill 2: what a collision can do'),
      diagram(collisions, 'Excitation keeps the electron in the atom at a higher level; ionisation removes it.'),
      p('A free electron moving through a gas collides with atoms. Three outcomes are possible, and which one happens depends on the incoming kinetic energy compared with the atom\'s energy gaps:'),
      table(['Outcome', 'What happens to the atom', 'What happens to the incoming electron'], [
        ['Elastic collision', 'Nothing changes inside it', 'Bounces off with (almost) all its KE'],
        ['Excitation', 'An orbital electron jumps up to a specific higher level', 'Loses exactly the energy gap ΔE, keeps the rest'],
        ['Ionisation', 'An orbital electron is removed: a positive ion forms', 'Loses at least the ionisation energy']
      ]),
      p('**Why the electron can only lose certain amounts:** the orbital electrons can only exist at definite energy levels (next lesson). The atom can accept only the energy needed to go from one allowed level to another. An incoming electron with more than enough simply keeps the surplus as kinetic energy. This is the key difference from a photon, which must be absorbed whole or not at all.'),
      ex('Example 2.1: mercury', 'Mercury has levels above the ground state at 4.9 eV, 6.7 eV and 8.8 eV, and an ionisation energy of 10.4 eV. An electron with 6.0 eV of kinetic energy collides with a mercury atom in its ground state. Describe the possible outcomes.',
        ['It can excite the atom to the 4.9 eV level, because 4.9 < 6.0', 'It cannot reach 6.7 eV or 8.8 eV, and cannot ionise (needs 10.4 eV)', 'If excitation happens, the electron leaves with 6.0 − 4.9 = 1.1 eV', 'Otherwise the collision is elastic and it leaves with 6.0 eV'],
        'Excitation to 4.9 eV (electron keeps 1.1 eV) or an elastic collision'),
      ex('Example 2.2: what if a photon arrives?', 'A 6.0 eV photon hits the same ground-state mercury atom. What happens?',
        ['A photon is absorbed only if its energy exactly matches a gap from the ground state', '6.0 eV matches none of 4.9, 6.7, 8.8 or ≥ 10.4', 'So the photon is not absorbed: it passes straight through'],
        'Not absorbed (no exact match)'),
      tip('Exam wording to use: "the electron gives up energy equal to the difference between two energy levels" and "the remaining energy stays as kinetic energy of the incident electron".'),
      h('Skill 3: ionisation energy'),
      p('Ionisation energy is measured from the ground state to the point where the electron is free (0 eV). For hydrogen it is 13.6 eV; for mercury, 10.4 eV. Any electron arriving with at least this much KE can ionise the atom. An atom that is already excited needs less to ionise it, because its electron starts from a higher level.'),
      ex('Example 3.1', 'Calculate the minimum speed an electron needs to ionise a hydrogen atom in its ground state.',
        ['Energy needed = 13.6 eV = 13.6 × 1.60 × 10⁻¹⁹ = 2.18 × 10⁻¹⁸ J', 'v = √(2E/m) = √(2 × 2.18 × 10⁻¹⁸ / 9.11 × 10⁻³¹)'],
        '2.19 × 10⁶ m s⁻¹'),
      h('Skill 4: the fluorescent tube'),
      diagram(tube, 'Four steps from electrons in mercury vapour to visible light.'),
      p('This is the spec\'s named application, and exam answers need every step in order:'),
      table(['Step', 'What happens', 'Why'], [
        ['1', 'A high p.d. across the tube accelerates free electrons to high speeds', 'Work done eV gives them kinetic energy'],
        ['2', 'They collide with mercury atoms, exciting (and sometimes ionising) them', 'The electrons have enough KE to lift orbital electrons to higher levels; ionisation frees more electrons, keeping the current going'],
        ['3', 'The mercury atoms de-excite and emit photons, mostly ultraviolet', 'Mercury\'s energy gaps are large (e.g. 4.9 eV gives 254 nm UV)'],
        ['4', 'The phosphor coating on the inside of the glass absorbs the UV, then emits visible light', 'Its electrons are excited by the UV, then fall back down in several smaller steps, each giving a lower-energy visible photon']
      ]),
      p('**Why the coating is needed:** UV is invisible and harmful. The coating converts each high-energy UV photon into several lower-energy visible ones. Different coatings give different colour mixes, which is why "warm white" and "cool white" tubes look different.'),
      watch('Search "fluorescent tube excitation A level physics" for an animation of the four steps.'),
      exercise('Exercise A · Collisions', [
        q('Convert 13.6 eV to joules.', '2.18 × 10⁻¹⁸ J'),
        q('An α particle (charge +2e) is accelerated through 2000 V. State its kinetic energy in eV.', '4000 eV (charge 2e × 2000 V)'),
        q('An electron with 8.0 eV collides with a ground-state mercury atom (levels 4.9, 6.7, 8.8 eV above ground). List the possible kinetic energies of the electron afterwards.', '8.0 eV (elastic), 3.1 eV (to 4.9), 1.3 eV (to 6.7)', undefined, 'P'),
        q('Explain why an incident electron can excite an atom when it has more energy than the gap, but a photon with that same energy cannot.', 'The electron can give up exactly ΔE and keep the rest as KE; a photon is absorbed whole, so its energy must exactly equal a gap', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how a fluorescent tube produces visible light. [5]', 5,
        ['High p.d. accelerates electrons / electrons gain KE (B1)', 'Electrons collide with mercury atoms and excite them (orbital electrons move to higher levels) (B1)', 'Mercury atoms de-excite, emitting (UV) photons (B1)', 'Coating absorbs UV photons, exciting its atoms (B1)', 'Coating atoms de-excite in smaller steps, emitting visible photons (B1)'],
        'The commonest lost mark is skipping the coating: mercury on its own gives mostly UV, not visible light.'),
      exam('An electron of kinetic energy 5.5 eV collides with a mercury atom in its ground state. The first excitation energy of mercury is 4.9 eV.\n(a) Calculate the maximum kinetic energy of the electron after the collision if it excites the atom. [1]\n(b) Explain why the atom cannot be ionised in this collision. Ionisation energy = 10.4 eV. [1]', 2,
        ['(a) 5.5 − 4.9 = 0.6 eV (B1)', '(b) 5.5 eV is less than the 10.4 eV needed to remove an electron from the ground state (B1)']),
      stretch('The Franck-Hertz experiment', [p('In the Franck-Hertz experiment (beyond the spec but good context), the current through mercury vapour drops sharply every 4.9 V as the accelerating voltage rises. Each drop is where electrons first have enough energy to excite mercury and lose it. This was early direct evidence that atomic energy levels exist.')]),
      link('PMT\'s AQA Physics 3.2 notes on collisions of electrons with atoms are on the Notes tab.')
    ],
    summary: ['1 eV = 1.60 × 10⁻¹⁹ J; electron through V volts gains V eV', 'Excitation: electron moves to a higher level, stays in atom', 'Ionisation: electron removed, positive ion left', 'Incident electron gives up exactly ΔE and keeps the rest; a photon must match exactly', 'Fluorescent tube: accelerate, excite Hg, Hg emits UV, coating absorbs UV and emits visible'],
    checks: [mcq('lc-pcol-1', T9, 1, 'In excitation, an orbital electron…', ['moves to a higher energy level', 'leaves the atom', 'joins the nucleus', 'loses energy'], 'It stays in the atom.')],
    quiz: [
      mcq('lq-pcol-1', T9, 1, '1 eV is equal to…', ['1.60 × 10⁻¹⁹ J', '9.11 × 10⁻³¹ J', '6.63 × 10⁻³⁴ J', '1 J'], 'Charge of an electron × 1 V.'),
      num('lq-pcol-2', T9, 2, 'Speed (× 10⁶ m s⁻¹, 2 d.p.) of an electron accelerated from rest through 150 V?', 7.26, 0.03, 'v = √(2 × 150 × 1.60e−19 / 9.11e−31).'),
      num('lq-pcol-3', T9, 2, 'An electron with 7.0 eV excites mercury to its 4.9 eV level. Its kinetic energy afterwards in eV?', 2.1, 0.01, '7.0 − 4.9.'),
      mcq('lq-pcol-4', T9, 2, 'In a fluorescent tube the phosphor coating…', ['absorbs UV and emits visible light', 'emits electrons', 'absorbs visible light', 'ionises mercury'], 'It converts UV to visible.'),
      short('lq-pcol-5', T9, 3, 'Distinguish between excitation and ionisation.', ['Excitation: electron moves to a higher energy level but stays in the atom', 'Ionisation: electron gains enough energy to leave the atom (positive ion formed)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-levels', topicId: T10, subject: 'physics', title: 'Energy levels and photon emission: line spectra', minutes: 40, mode: 'revise',
    intro: 'Electrons in atoms can only have certain energies. When they drop between levels they emit a photon whose energy is exactly the gap, which is why every element has its own fingerprint of spectral lines. This lesson covers energy level diagrams, the equation hf = E₁ − E₂, counting possible lines, and emission versus absorption spectra.',
    blocks: [
      spec('Line spectra (e.g. of atomic hydrogen) as evidence for transitions between discrete energy levels in atoms (3.2.2.3)', 'hf = E₁ − E₂', 'In questions, energy levels may be given in eV or J'),
      keyterms([['Energy level', 'One of the discrete (definite) energies an electron in an atom is allowed to have.'], ['De-excitation', 'An electron drops to a lower level, emitting a photon.'], ['Line spectrum', 'A set of separate wavelengths emitted or absorbed by a gas, unique to each element.'], ['Discrete', 'Taking only certain separate values, not a continuous range.']]),
      prior(['Photon energy equation?', 'E = hf = hc/λ'], ['1 eV in J?', '1.60 × 10⁻¹⁹ J'], ['Visible wavelengths?', 'About 400 nm (violet) to 700 nm (red)']),
      h('Skill 1: reading an energy level diagram'),
      diagram(levels, 'Hydrogen\'s energy levels. Each downward arrow emits one photon whose energy is the gap (spacing not to scale).'),
      p('**Why the energies are negative:** 0 eV is defined as the energy of an electron that has just been freed (n = ∞). A bound electron has less energy than that, so its energy is negative. The ground state, −13.6 eV for hydrogen, is the most tightly bound; that number is the ionisation energy.'),
      p('**Why the levels get closer together:** higher levels are further from the nucleus where the electrostatic attraction is weaker, so each extra step out needs less energy. In hydrogen, Eₙ = −13.6/n² eV, which you do not need to recall but explains the pattern.'),
      h('Skill 2: photon energy from a transition'),
      f('hf = E₁ − E₂      (E₁ higher level, E₂ lower level)      λ = hc / (E₁ − E₂)'),
      p('**Why there is exactly one photon per drop:** energy is conserved. The atom loses E₁ − E₂, and all of it goes into a single photon. Because the levels are fixed, the gap is fixed, so the photon frequency is fixed. That is why the light comes out at sharp wavelengths, not a smear.'),
      ex('Example 2.1', 'Calculate the wavelength of the photon emitted when an electron in hydrogen falls from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). State the region of the spectrum.',
        ['ΔE = −1.51 − (−3.40) = 1.89 eV', 'In joules: 1.89 × 1.60 × 10⁻¹⁹ = 3.02 × 10⁻¹⁹ J', 'λ = hc/ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 3.02 × 10⁻¹⁹'],
        '6.58 × 10⁻⁷ m = 658 nm, red light'),
      ex('Example 2.2: working backwards', 'A hydrogen atom emits a photon of wavelength 488 nm. Show that this is the transition from n = 4 to n = 2.',
        ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 488 × 10⁻⁹ = 4.08 × 10⁻¹⁹ J', 'In eV: 4.08 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 2.55 eV', 'Gap n = 4 to n = 2: −0.85 − (−3.40) = 2.55 eV ✓'],
        'Gap matches 2.55 eV'),
      mistake('Subtract the energies, never the n numbers, and keep the signs right: −1.51 − (−3.40) = +1.89, not −4.91. Always convert eV to J before using hc/λ.'),
      tryIt(num('lpel-1', T10, 2, 'Photon energy in eV for hydrogen n = 2 (−3.40 eV) to n = 1 (−13.6 eV)?', 10.2, 0.01, '−3.40 − (−13.6).')),
      h('Skill 3: how many lines?'),
      p('An electron excited to level n can fall back by any route: straight down, or in several smaller steps. Each different pair of levels gives a different line. From level n, the number of possible lines is the number of pairs among n levels:'),
      f('number of lines = n(n − 1) / 2'),
      ex('Example 3.1', 'Mercury levels (in eV) are −10.4, −5.5, −3.7, −1.6. Atoms are excited to the −1.6 eV level. List all the photon energies that could be emitted.',
        ['4 levels give 4 × 3 / 2 = 6 possible transitions', '−1.6 → −3.7: 2.1 eV; −1.6 → −5.5: 3.9 eV; −1.6 → −10.4: 8.8 eV', '−3.7 → −5.5: 1.8 eV; −3.7 → −10.4: 6.7 eV', '−5.5 → −10.4: 4.9 eV'],
        '1.8, 2.1, 3.9, 4.9, 6.7, 8.8 eV'),
      tip('If a question asks which photon has the longest wavelength, find the smallest gap (here 1.8 eV, 691 nm). Shortest wavelength = largest gap (8.8 eV, 141 nm).'),
      h('Skill 4: emission and absorption spectra'),
      diagram(spectra, 'Hydrogen\'s visible lines appear bright in emission and dark in absorption, at the same wavelengths.'),
      table(['Spectrum', 'How it is made', 'What you see', 'Why'], [
        ['Continuous', 'Hot dense solid (filament)', 'All colours with no gaps', 'Atoms packed together: energy levels smear into bands'],
        ['Emission line', 'Hot low-pressure gas, viewed directly', 'Bright coloured lines on a dark background', 'Excited electrons fall to lower levels, emitting photons of exact energies'],
        ['Absorption line', 'White light passed through cool gas', 'Dark lines in a continuous spectrum', 'Electrons absorb only photons whose energy exactly matches a gap, then re-emit in all directions']
      ]),
      p('**Why line spectra are evidence for energy levels:** if electrons could have any energy, a hot gas would emit a continuous range of photon energies. Instead each element gives a few sharp lines. Sharp lines mean fixed photon energies, which means fixed gaps, which means discrete levels. That chain of reasoning is the 3-mark answer.'),
      p('**Why absorption lines are dark, not black:** the absorbed energy is re-emitted when the electron drops back, but in random directions. Very little of it continues towards the observer, so that wavelength is much dimmer in the direction of the beam.'),
      watch('Search "hydrogen emission spectrum energy levels" for a spectroscope view of the four visible hydrogen lines.'),
      exercise('Exercise B · Energy levels', [
        q('Calculate the wavelength of the photon from hydrogen n = 4 (−0.85 eV) to n = 3 (−1.51 eV). Which region?', '0.66 eV, 1.88 × 10⁻⁶ m (1880 nm), infrared'),
        q('How many spectral lines are possible from atoms excited to n = 5?', '10'),
        q('A photon of energy 3.02 × 10⁻¹⁹ J is emitted by hydrogen. Identify the transition.', '1.89 eV, n = 3 to n = 2', undefined, 'P'),
        q('Explain why a cool gas absorbs only certain wavelengths from white light.', 'Electrons can only move between discrete levels, so only photons with energy hf exactly equal to a gap are absorbed', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how the line spectrum of hydrogen provides evidence for discrete energy levels in atoms. [3]', 3,
        ['Each line corresponds to a specific frequency / wavelength / photon energy (B1)', 'Photons are emitted when electrons move from a higher to a lower energy level, hf = E₁ − E₂ (B1)', 'Only certain energies are emitted, so only certain energy differences exist: the levels are discrete (B1)']),
      exam('An electron in a hydrogen atom moves from the n = 3 level (−1.51 eV) to the ground state (−13.6 eV).\n(a) Calculate the energy of the emitted photon in J. [2]\n(b) Calculate its wavelength. [2]', 4,
        ['(a) ΔE = 12.09 eV (C1)', '(a) × 1.60 × 10⁻¹⁹ = 1.93 × 10⁻¹⁸ J (A1)', '(b) λ = hc/E = 1.989 × 10⁻²⁵ / 1.93 × 10⁻¹⁸ (C1)', '(b) 1.03 × 10⁻⁷ m (A1)'],
        'Ultraviolet: every transition to hydrogen\'s ground state is UV, because the smallest gap down to n = 1 is already 10.2 eV.'),
      stretch('Series of lines and starlight', [p('The four visible hydrogen lines (410, 434, 486, 656 nm) are all transitions to n = 2: the Balmer series. Transitions to n = 1 (Lyman) are UV; to n = 3 (Paschen) are infrared. Astronomers identify elements in stars from dark absorption lines in starlight, which is how helium was discovered in the Sun before it was found on Earth.')]),
      link('PMT\'s AQA Physics 3.2 notes on energy levels and photon emission are on the Notes tab.')
    ],
    summary: ['Electrons have discrete energy levels; energies negative, 0 eV = free', 'Photon emitted on dropping: hf = E₁ − E₂ (convert eV to J)', 'From level n: n(n − 1)/2 possible lines', 'Emission: bright lines (hot gas); absorption: dark lines (cool gas, white light)', 'Sharp lines → fixed photon energies → discrete levels'],
    checks: [mcq('lc-pel-1', T10, 1, 'A photon is emitted when an electron…', ['moves to a lower energy level', 'moves to a higher energy level', 'leaves the atom', 'is accelerated'], 'Energy lost becomes the photon.')],
    quiz: [
      num('lq-pel-1', T10, 2, 'Wavelength in nm (3 s.f.) of the hydrogen 3 → 2 photon (1.89 eV)?', 658, 3, 'λ = hc / (1.89 × 1.60e−19).'),
      num('lq-pel-2', T10, 1, 'How many lines are possible from atoms excited to n = 4?', 6, 0, '4 × 3 / 2.'),
      mcq('lq-pel-3', T10, 2, 'Dark lines in a continuous spectrum show…', ['absorption by a cooler gas', 'emission by a hot gas', 'a hot solid', 'ionisation'], 'An absorption spectrum.'),
      mcq('lq-pel-4', T10, 2, 'The largest energy gap gives the photon with the…', ['shortest wavelength', 'longest wavelength', 'lowest frequency', 'lowest speed'], 'E = hc/λ.'),
      short('lq-pel-5', T10, 3, 'Explain why atomic energy levels have negative values.', ['Zero is defined as the energy of a free (just ionised) electron', 'Bound electrons have less energy than this / energy must be supplied to free them'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-duality', topicId: T11, subject: 'physics', title: 'Wave-particle duality and the de Broglie wavelength', minutes: 35, mode: 'revise',
    intro: 'Light behaves as a wave in diffraction and as a particle in the photoelectric effect. Electrons, which we think of as particles, diffract like waves. This lesson covers the evidence for each behaviour, the de Broglie equation λ = h/mv, electron diffraction and how ideas in science become accepted.',
    blocks: [
      spec('Students should know that electromagnetic radiation exhibits both wave and particle properties; photoelectric effect as evidence for particle nature; diffraction as evidence for wave nature (3.2.2.4)', 'Electron diffraction suggests particles possess wave properties; λ = h/mv (de Broglie wavelength)', 'Qualitative effect of changing the speed of the electrons on the diffraction pattern', 'How knowledge and understanding of the nature of matter changes over time; such changes need to be evaluated through peer review and validated by the scientific community'),
      keyterms([['Wave-particle duality', 'All particles and radiation show both wave and particle behaviour, depending on the situation.'], ['De Broglie wavelength', 'The wavelength of a moving particle: λ = h/p = h/mv.'], ['Momentum p', 'Mass × velocity, in kg m s⁻¹.'], ['Diffraction', 'Spreading of a wave through a gap or around an obstacle; strongest when the gap is about the size of the wavelength.']]),
      prior(['Evidence that light is a wave?', 'Diffraction and interference'], ['Evidence that light is a particle?', 'The photoelectric effect'], ['Planck constant?', '6.63 × 10⁻³⁴ J s']),
      h('Skill 1: the evidence for each model'),
      diagram(duality, 'Light and electrons each show both behaviours.'),
      p('**Light as a wave:** light diffracts through narrow slits and produces interference fringes (Young\'s double slit). A particle model cannot explain dark fringes where two beams cancel. **Light as a particle:** in the photoelectric effect, below the threshold frequency no electrons are emitted however bright the light. A wave model predicts that enough intensity should always eventually give an electron enough energy. Only photons, each carrying hf, explain it.'),
      p('**Why we need both:** neither model is "the truth" on its own. Light travels and spreads like a wave, but it gives up energy in lumps (photons), one per interaction.'),
      h('Skill 2: de Broglie\'s idea'),
      p('In 1924 de Broglie suggested that if waves can behave as particles, particles might behave as waves. A photon has momentum p = h/λ; he proposed the same relationship for matter:'),
      f('λ = h / p = h / mv'),
      p('**Why everyday objects show no wave behaviour:** h is tiny (6.63 × 10⁻³⁴ J s). For anything with ordinary mass and speed, mv is huge compared with h, so λ is far smaller than any gap it could pass through, and no diffraction is ever seen.'),
      ex('Example 2.1: a cricket ball', 'Find the de Broglie wavelength of a 0.057 kg ball moving at 30 m s⁻¹.',
        ['p = mv = 0.057 × 30 = 1.71 kg m s⁻¹', 'λ = 6.63 × 10⁻³⁴ / 1.71'],
        '3.9 × 10⁻³⁴ m, far too small to diffract through anything'),
      ex('Example 2.2: an electron', 'An electron is accelerated from rest through 150 V. Find its de Broglie wavelength.',
        ['KE = 150 eV = 2.40 × 10⁻¹⁷ J', 'v = √(2KE/m) = 7.26 × 10⁶ m s⁻¹', 'λ = h/mv = 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 7.26 × 10⁶)'],
        '1.00 × 10⁻¹⁰ m, about the spacing of atoms in a crystal'),
      tip('A useful shortcut: from KE = p²/2m, p = √(2mE), so λ = h / √(2mE). With E = eV for an accelerated electron, λ = h / √(2meV). This saves finding v first.'),
      mistake('Use the particle\'s mass and speed, not c. λ = h/mv applies to particles with mass; for photons use λ = c/f or p = h/λ.'),
      tryIt(num('lpwp-1', T11, 2, 'De Broglie wavelength (× 10⁻¹⁰ m, 2 d.p.) of an electron moving at 2.0 × 10⁶ m s⁻¹?', 3.64, 0.02, '6.63e−34 / (9.11e−31 × 2.0e6).')),
      h('Skill 3: electron diffraction'),
      diagram(diffraction, 'Electrons pass through thin graphite and form rings on a fluorescent screen.'),
      p('Electrons from a heated cathode are accelerated by the anode and pass through a very thin film of graphite. On the screen you see concentric rings, not a single spot. Rings are a diffraction pattern, which only waves produce. So the electrons are behaving as waves.'),
      p('**Why graphite works:** diffraction is significant only when the gap is similar to the wavelength. The spacing between carbon atoms is about 10⁻¹⁰ m, matching the wavelength of electrons accelerated through a few hundred volts (Example 2.2). The rows of atoms act like a diffraction grating.'),
      table(['Change', 'Effect on λ', 'Effect on rings', 'Why'], [
        ['Increase accelerating p.d.', 'Shorter', 'Smaller radius (closer together)', 'Faster electrons have more momentum; λ = h/mv falls, so less diffraction'],
        ['Decrease accelerating p.d.', 'Longer', 'Larger radius (more spread)', 'Slower electrons: larger λ, more diffraction'],
        ['Use heavier particles at the same speed (e.g. neutrons)', 'Much shorter', 'Much smaller rings', 'm is larger, so λ is smaller']
      ]),
      ex('Example 3.1', 'A proton and an electron move at the same speed. Compare their de Broglie wavelengths.',
        ['λ = h/mv with v the same, so λ ∝ 1/m', 'λₑ / λₚ = mₚ / mₑ = 1.673 × 10⁻²⁷ / 9.11 × 10⁻³¹'],
        'The electron\'s wavelength is 1840 times longer (1.84 × 10³)'),
      ex('Example 3.2', 'At what speed would a neutron have a de Broglie wavelength of 1.0 × 10⁻¹⁰ m, suitable for diffraction by crystals?',
        ['v = h / (mλ) = 6.63 × 10⁻³⁴ / (1.675 × 10⁻²⁷ × 1.0 × 10⁻¹⁰)'],
        '4.0 × 10³ m s⁻¹ (slow, "thermal" neutrons)'),
      h('Skill 4: how science accepted this'),
      p('De Broglie\'s idea was a prediction with no evidence behind it at first. It became accepted only after independent experiments (Davisson and Germer, and G. P. Thomson, in 1927) observed electron diffraction with wavelengths matching λ = h/mv. The results were published, checked by other scientists (peer review) and repeated. This is the process the spec wants you to describe: new ideas are evaluated through peer review and validated by the scientific community, and our model of matter changes when evidence demands it.'),
      watch('Search "electron diffraction tube demonstration" to see the rings shrink as the voltage is turned up.'),
      exercise('Exercise C · Wave-particle duality', [
        q('State one piece of evidence that light has a particle nature and one that it has a wave nature.', 'Particle: photoelectric effect. Wave: diffraction or interference'),
        q('Calculate the de Broglie wavelength of an electron accelerated from rest through 5000 V.', 'v = 4.19 × 10⁷ m s⁻¹, λ = 1.74 × 10⁻¹¹ m'),
        q('What kinetic energy (in eV) gives an electron a wavelength of 0.20 nm?', 'p = h/λ = 3.32 × 10⁻²⁴; E = p²/2m = 6.03 × 10⁻¹⁸ J = 37.7 eV', undefined, 'P'),
        q('Explain why electron diffraction rings get smaller when the accelerating voltage is increased.', 'Higher V gives faster electrons with more momentum; λ = h/mv is shorter; diffraction angle depends on λ/spacing, so electrons spread less', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('In an electron diffraction experiment, electrons are accelerated through a p.d. and pass through a thin graphite film, producing rings on a screen.\n(a) Explain how the pattern shows that electrons have wave properties. [2]\n(b) State and explain the effect on the rings of increasing the accelerating p.d. [3]', 5,
        ['(a) Rings are a diffraction pattern (B1)', '(a) Diffraction is a property of waves (B1)', '(b) Rings get smaller / closer together (B1)', '(b) Electrons have greater speed / momentum (B1)', '(b) Smaller de Broglie wavelength (λ = h/mv), so less diffraction (B1)']),
      exam('Calculate the de Broglie wavelength of an electron travelling at 7.26 × 10⁶ m s⁻¹. [2]', 2,
        ['λ = h/mv = 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 7.26 × 10⁶) (C1)', '1.00 × 10⁻¹⁰ m (A1)']),
      stretch('Electron microscopes', [p('Electron microscopes use this idea: electrons accelerated through tens of kV have wavelengths around 10⁻¹¹ m, thousands of times shorter than visible light, so they can resolve much finer detail. Resolution is limited by wavelength, which is why higher voltages give sharper images.')]),
      link('PMT\'s AQA Physics 3.2 notes on wave-particle duality are on the Notes tab.')
    ],
    summary: ['Light: wave (diffraction, interference) and particle (photoelectric effect)', 'Particles have wavelength λ = h/mv (de Broglie)', 'Electron diffraction through graphite: rings show wave behaviour', 'Higher accelerating p.d. → faster → shorter λ → smaller rings', 'Ideas are accepted after peer review and independent confirmation'],
    checks: [mcq('lc-pwp-1', T11, 1, 'Which shows that electrons behave as waves?', ['electron diffraction', 'the photoelectric effect', 'deflection in a magnetic field', 'ionisation'], 'Diffraction is a wave property.')],
    quiz: [
      mcq('lq-pwp-1', T11, 1, 'The photoelectric effect is evidence that light…', ['behaves as particles', 'behaves as waves', 'has mass', 'travels at c'], 'Photons with E = hf.'),
      num('lq-pwp-2', T11, 2, 'De Broglie wavelength (× 10⁻¹⁰ m, 2 d.p.) of an electron accelerated through 150 V?', 1.0, 0.02, 'v = 7.26e6; λ = h/mv.'),
      mcq('lq-pwp-3', T11, 2, 'Increasing the accelerating p.d. makes the diffraction rings…', ['smaller', 'larger', 'unchanged', 'disappear'], 'Shorter λ, less diffraction.'),
      num('lq-pwp-4', T11, 3, 'A proton and an electron have the same speed. λ(electron) ÷ λ(proton), to 3 s.f.?', 1840, 10, 'Ratio of masses 1.673e−27 / 9.11e−31.'),
      short('lq-pwp-5', T11, 3, 'Explain why a moving cricket ball shows no diffraction.', ['Its momentum is very large compared with h', 'So λ = h/mv is tiny (about 10⁻³⁴ m), far smaller than any gap'], 'Two points.', 2)
    ]
  }
]
