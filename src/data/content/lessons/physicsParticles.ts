import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7408 section 3.2.1 (particles): constituents of the atom, stable and unstable nuclei, particles/antiparticles/photons,
// particle interactions, classification, quarks, conservation laws. Data booklet constants; numbers checked with Python.

const T1 = 'physics-particles-1', T2 = 'physics-particles-2', T3 = 'physics-particles-3', T4 = 'physics-particles-4', T5 = 'physics-particles-5', T6 = 'physics-particles-6', T7 = 'physics-particles-7'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const wavy = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const n = 8, dx = (x2 - x1) / (n * 2), dy = (y2 - y1) / (n * 2)
  const len = Math.hypot(x2 - x1, y2 - y1), px = -(y2 - y1) / len * 5, py = (x2 - x1) / len * 5
  let d = `M${x1} ${y1}`
  for (let i = 1; i <= n * 2; i++) { const s = i % 2 ? 1 : -1; d += ` Q${(x1 + dx * (i - 0.5) + px * s).toFixed(1)} ${(y1 + dy * (i - 0.5) + py * s).toFixed(1)} ${(x1 + dx * i).toFixed(1)} ${(y1 + dy * i).toFixed(1)}` }
  return path(d, { color: c, fill: 'none' })
}
const feyn = (ox: number, title: string, bl: string, tl: string, br: string, tr: string, w: string, rightIn = false) => {
  // left (hadron) vertex L, right (lepton) vertex R; time runs upwards
  const L = [ox + 45, 105], R = [ox + 115, rightIn ? 105 : 60]
  return [
    lbl(ox + 80, 18, title, col.gold, 'middle', 11),
    arrow(ox + 25, 175, L[0], L[1], { color: col.blue }), arrow(L[0], L[1], ox + 25, 44, { color: col.blue }),
    lbl(ox + 20, 190, bl, undefined, 'middle', 11), lbl(ox + 20, 36, tl, undefined, 'middle', 11),
    wavy(L[0], L[1], R[0], R[1], col.rose), lbl((L[0] + R[0]) / 2 + 2, (L[1] + R[1]) / 2 + (rightIn ? -14 : 20), w, col.rose, 'middle', 10.5),
    rightIn
      ? arrow(ox + 140, 175, R[0], R[1], { color: col.purple }) + arrow(R[0], R[1], ox + 140, 44, { color: col.purple }) + lbl(ox + 146, 190, br, undefined, 'middle', 11) + lbl(ox + 146, 36, tr, undefined, 'middle', 11)
      : arrow(R[0], R[1], ox + 150, 30, { color: col.purple }) + arrow(R[0], R[1], ox + 155, 92, { color: col.purple }) + lbl(ox + 158, 28, tr, undefined, 'start', 11) + lbl(ox + 160, 100, br, undefined, 'start', 11)
  ].join('')
}

const nuclide = svg(620, 180, [
  text(250, 110, 'X', { size: 54, weight: 700, color: col.gold }),
  text(208, 68, 'A', { size: 22, weight: 700, color: col.blue }), text(208, 130, 'Z', { size: 22, weight: 700, color: col.purple }),
  arrow(198, 62, 150, 40, { color: col.blue }), lbl(146, 36, 'nucleon (mass) number', col.blue, 'end', 10.5),
  arrow(198, 128, 150, 152, { color: col.purple }), lbl(146, 158, 'proton number', col.purple, 'end', 10.5),
  lbl(320, 50, 'Neutrons N = A − Z', undefined, 'start', 12),
  lbl(320, 80, 'e.g. ²³⁵₉₂U: 92 protons, 143 neutrons', col.gold, 'start', 11),
  lbl(320, 110, 'Isotopes: same Z, different N', undefined, 'start', 11), lbl(320, 128, '(same element and chemistry, different mass)', undefined, 'start', 10),
  lbl(320, 158, '¹²₆C and ¹⁴₆C are isotopes of carbon', undefined, 'start', 11)
].join(''))

const strongForce = (() => {
  const X = (r: number) => 60 + r * 90, Y = (F: number) => 110 - F * 40
  let d = ''
  for (let i = 0; i <= 150; i++) { const r = 0.3 + i * 0.025; const F = 2.5 * (Math.exp(-6 * (r - 0.5)) - 1) * Math.exp(-0.9 * (r - 0.5)); const yy = Y(F); if (yy > 12 && yy < 212) d += `${d ? ' L' : 'M'}${X(r).toFixed(1)} ${yy.toFixed(1)}` }
  return svg(640, 240, [
    arrow(60, 110, 420, 110, { width: 1.2, opacity: 0.6 }), arrow(60, 220, 60, 10, { width: 1.2, opacity: 0.6 }),
    path(d, { color: col.blue, fill: 'none' }),
    line(X(0.5), 20, X(0.5), 210, { dash: '3 3', opacity: 0.5 }), line(X(3), 20, X(3), 210, { dash: '3 3', opacity: 0.5 }),
    lbl(X(0.5), 228, '0.5 fm', undefined, 'middle', 10), lbl(X(3), 228, '3 fm', undefined, 'middle', 10), lbl(420, 126, 'separation', undefined, 'end', 10),
    lbl(70, 24, 'repulsive', col.rose, 'start', 10.5), lbl(X(1.1), 188, 'attractive', col.green, 'start', 10.5),
    lbl(450, 50, 'Below ~0.5 fm: repulsive', col.rose, 'start', 11), lbl(460, 66, '(stops nucleons merging)', undefined, 'start', 10),
    lbl(450, 96, '0.5–3 fm: attractive', col.green, 'start', 11), lbl(460, 112, '(holds the nucleus together,', undefined, 'start', 10), lbl(460, 128, 'beats electrostatic repulsion)', undefined, 'start', 10),
    lbl(450, 158, 'Beyond ~3 fm: negligible', undefined, 'start', 11), lbl(460, 174, '(short range, so it acts', undefined, 'start', 10), lbl(460, 190, 'only between neighbours)', undefined, 'start', 10)
  ].join(''))
})()

const annihilation = svg(640, 200, [
  lbl(160, 20, 'Annihilation', col.gold, 'middle', 12),
  circle(90, 100, 12, { color: col.blue }), lbl(90, 104, 'e⁻', col.blue, 'middle', 11), arrow(104, 100, 142, 100, { color: col.blue }),
  circle(230, 100, 12, { color: col.rose }), lbl(230, 104, 'e⁺', col.rose, 'middle', 11), arrow(216, 100, 178, 100, { color: col.rose }),
  wavy(160, 92, 160, 40, col.gold), wavy(160, 108, 160, 160, col.gold), lbl(172, 50, 'γ', col.gold, 'start', 12), lbl(172, 160, 'γ', col.gold, 'start', 12),
  lbl(160, 188, 'mass → two photons (opposite directions, momentum conserved)', undefined, 'middle', 10),
  lbl(480, 20, 'Pair production', col.gold, 'middle', 12),
  wavy(360, 100, 450, 100, col.gold), lbl(400, 88, 'γ', col.gold, 'middle', 12), circle(460, 100, 6, { color: col.faint, opacity: 0.5 }), lbl(460, 124, 'near a nucleus', undefined, 'middle', 9.5),
  arrow(466, 96, 540, 50, { color: col.blue }), lbl(548, 48, 'e⁻', col.blue, 'start', 11),
  arrow(466, 104, 540, 150, { color: col.rose }), lbl(548, 158, 'e⁺', col.rose, 'start', 11),
  lbl(480, 188, 'photon → particle + antiparticle, needs hf ≥ 2E₀', undefined, 'middle', 10)
].join(''))

const feynman = svg(680, 210, [
  feyn(0, 'β⁻ decay', 'n', 'p', 'ν̄ₑ', 'e⁻', 'W⁻'),
  feyn(170, 'β⁺ decay', 'p', 'n', 'νₑ', 'e⁺', 'W⁺'),
  feyn(340, 'Electron capture', 'p', 'n', 'e⁻', 'νₑ', 'W⁺', true),
  feyn(510, 'e⁻–p collision', 'p', 'n', 'e⁻', 'νₑ', 'W⁻', true)
].join(''))

const classTree = svg(640, 230, [
  box(250, 10, 140, 34, 'Particles', { color: col.gold }),
  line(320, 44, 160, 80, { opacity: 0.6 }), line(320, 44, 480, 80, { opacity: 0.6 }),
  box(80, 80, 160, 34, 'Hadrons', { color: col.blue }), lbl(160, 128, 'feel the strong force; made of quarks', undefined, 'middle', 9.5),
  box(400, 80, 160, 34, 'Leptons', { color: col.purple }), lbl(480, 128, 'do not feel the strong force; fundamental', undefined, 'middle', 9.5),
  line(160, 136, 80, 160, { opacity: 0.6 }), line(160, 136, 240, 160, { opacity: 0.6 }),
  box(20, 160, 120, 34, 'Baryons (qqq)', { color: col.blue }), box(180, 160, 130, 34, 'Mesons (qq̄)', { color: col.blue }),
  lbl(80, 210, 'p, n, Λ, Σ', undefined, 'middle', 10), lbl(245, 210, 'π, K', undefined, 'middle', 10),
  lbl(480, 176, 'e⁻, μ⁻, νₑ, ν_μ', undefined, 'middle', 10.5), lbl(480, 196, '(and antiparticles)', undefined, 'middle', 10)
].join(''))

const quarkPics = (() => {
  const q = (cx: number, cy: number, s: string, c: string) => circle(cx, cy, 16, { color: c, fill: 'none' }) + lbl(cx, cy + 5, s, c, 'middle', 13)
  const group = (x: number, name: string, qs: [string, string][], note: string) => [
    circle(x, 90, 50, { color: col.faint, opacity: 0.35 }),
    ...qs.map(([s, c], i) => q(x + (qs.length === 3 ? [-20, 20, 0][i] : [-18, 18][i]), 90 + (qs.length === 3 ? [-12, -12, 20][i] : 0), s, c)),
    lbl(x, 160, name, col.gold, 'middle', 12), lbl(x, 180, note, undefined, 'middle', 10)
  ].join('')
  return svg(660, 200, [
    group(80, 'proton', [['u', col.blue], ['u', col.blue], ['d', col.purple]], '+⅔ + ⅔ − ⅓ = +1'),
    group(240, 'neutron', [['u', col.blue], ['d', col.purple], ['d', col.purple]], '+⅔ − ⅓ − ⅓ = 0'),
    group(400, 'π⁺', [['u', col.blue], ['d̄', col.rose]], '+⅔ + ⅓ = +1'),
    group(560, 'K⁺', [['u', col.blue], ['s̄', col.green]], 'strangeness +1'),
    lbl(330, 18, 'Charges: u +⅔, d −⅓, s −⅓ (antiquarks opposite). Baryon number of each quark: +⅓.', undefined, 'middle', 10.5)
  ].join(''))
})()

export const physicsParticlesLessons: Lesson[] = [
  {
    id: 'l-phys-atom', topicId: T1, subject: 'physics', title: 'Constituents of the atom, nuclide notation and specific charge', minutes: 35, mode: 'revise',
    intro: 'Protons, neutrons and electrons with their charges and masses, nuclide notation and isotopes, and specific charge (charge ÷ mass) for particles, nuclei and ions, the calculation that appears in almost every Paper 1.',
    blocks: [
      spec('Simple model of the atom, including the proton, neutron and electron; charge and mass in SI units and relative units; specific charge of nuclei and ions; proton number Z, nucleon number A, nuclide notation; isotopes (3.2.1.1)'),
      keyterms([['Nucleon', 'A proton or neutron.'], ['Proton number Z', 'Number of protons; defines the element.'], ['Nucleon number A', 'Number of protons + neutrons.'], ['Isotopes', 'Atoms with the same Z but different numbers of neutrons.'], ['Specific charge', 'Charge ÷ mass, in C kg⁻¹.']]),
      prior(['Charge on an electron', '−1.60 × 10⁻¹⁹ C'], ['What holds electrons in an atom?', 'Electrostatic attraction to the nucleus'], ['1.67 × 10⁻²⁷ × 16 = ?', '2.67 × 10⁻²⁶']),
      h('Skill 1: particles and notation'),
      table(['Particle', 'Charge / C', 'Relative charge', 'Mass / kg', 'Relative mass'], [['Proton', '+1.60 × 10⁻¹⁹', '+1', '1.673 × 10⁻²⁷', '1'], ['Neutron', '0', '0', '1.675 × 10⁻²⁷', '1'], ['Electron', '−1.60 × 10⁻¹⁹', '−1', '9.11 × 10⁻³¹', '≈ 0.0005 (1/1836)']]),
      diagram(nuclide, 'Nuclide notation: A on top, Z underneath.'),
      p('**Why isotopes behave the same chemically:** chemistry depends on the electrons, and the number of electrons in a neutral atom equals Z. Isotopes differ only in neutrons, so only their mass (and nuclear stability) changes.'),
      h('Skill 2: specific charge'),
      f('specific charge = charge / mass   (C kg⁻¹)'),
      ex('Example 2.1', 'Calculate the specific charge of (a) a proton (b) an electron (c) a ¹⁶₈O nucleus.',
        ['(a) 1.60 × 10⁻¹⁹ / 1.673 × 10⁻²⁷ = 9.56 × 10⁷ C kg⁻¹', '(b) 1.60 × 10⁻¹⁹ / 9.11 × 10⁻³¹ = 1.76 × 10¹¹ C kg⁻¹', '(c) Charge = 8 protons = 8 × 1.60 × 10⁻¹⁹ = 1.28 × 10⁻¹⁸ C', 'Mass = 8 protons + 8 neutrons = 8(1.673 + 1.675) × 10⁻²⁷ = 2.678 × 10⁻²⁶ kg', 'Specific charge = 4.78 × 10⁷ C kg⁻¹'],
        '9.56 × 10⁷; 1.76 × 10¹¹; 4.78 × 10⁷ C kg⁻¹'),
      ex('Example 2.2: an ion', 'Calculate the specific charge of a ²³₁₁Na⁺ ion.',
        ['Charge: one electron missing, so +1.60 × 10⁻¹⁹ C (the nucleus\'s +11e is balanced by 10 electrons)', 'Mass: 11 protons + 12 neutrons + 10 electrons = 3.85 × 10⁻²⁶ kg (the electrons barely matter)', '1.60 × 10⁻¹⁹ / 3.85 × 10⁻²⁶'],
        '4.15 × 10⁶ C kg⁻¹'),
      mistake('For an ion, the charge is only the net charge (+1e for Na⁺), not the nuclear charge (+11e). For a nucleus, the charge is Z × e.'),
      tryIt(mcq('lpat-1', T1, 1, 'How many neutrons are in ²³⁵₉₂U?', ['143', '92', '235', '327'], 'N = A − Z.')),
      exercise('Exercise A · The atom', [
        q('State the number of protons, neutrons and electrons in a ¹⁴₆C atom.', '6, 8, 6'),
        q('Which particle has the largest specific charge? Explain.', 'The electron: same size charge as a proton but about 1/1836 of the mass'),
        q('Calculate the specific charge of a ⁷₃Li nucleus.', '3e / (3mp + 4mn) = 4.10 × 10⁷ C kg⁻¹', undefined, 'P'),
        q('An ion has specific charge 4.82 × 10⁷ C kg⁻¹ and mass 6.68 × 10⁻²⁷ kg. Find its charge and identify it, given it has nucleon number 4.', 'Q = 3.22 × 10⁻¹⁹ C = 2e; ⁴₂He²⁺ (an alpha particle)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('An isotope of chlorine is ³⁷₁₇Cl.\n(a) State the number of nucleons in the nucleus. [1]\n(b) Calculate the specific charge of the ³⁷₁₇Cl⁻ ion. [3]', 4,
        ['(a) 37 (B1)', '(b) Charge = 1.60 × 10⁻¹⁹ C (magnitude, one extra electron) (B1)', '(b) Mass ≈ 17(1.673 × 10⁻²⁷) + 20(1.675 × 10⁻²⁷) + 18(9.11 × 10⁻³¹) = 6.19 × 10⁻²⁶ kg (B1)', '(b) 2.58 × 10⁶ C kg⁻¹ (B1)'],
        'Using 37 × 1.67 × 10⁻²⁷ for the mass is accepted; the electron mass changes the answer only in the fourth figure.'),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Proton +e, neutron 0, electron −e; e = 1.60 × 10⁻¹⁹ C', 'ᴬ_Z X: A nucleons, Z protons, N = A − Z neutrons', 'Isotopes: same Z, different N', 'Specific charge = charge/mass; nucleus charge Ze; ion charge = net charge'],
    checks: [mcq('lc-pat-1', T1, 1, 'Isotopes have the same…', ['proton number', 'nucleon number', 'neutron number', 'mass'], 'Same element.')],
    quiz: [
      mcq('lq-pat-1', T1, 1, 'The unit of specific charge is…', ['C kg⁻¹', 'C', 'kg C⁻¹', 'C m⁻¹'], 'Charge per mass.'),
      num('lq-pat-2', T1, 2, 'Specific charge of an electron (× 10¹¹ C kg⁻¹, 2 d.p.)?', 1.76, 0.01, '1.60e−19 / 9.11e−31.'),
      num('lq-pat-3', T1, 2, 'Specific charge of a proton (× 10⁷ C kg⁻¹, 2 d.p.)?', 9.56, 0.03, '1.60e−19 / 1.673e−27.'),
      mcq('lq-pat-4', T1, 2, 'The charge used for the specific charge of ¹⁶₈O²⁻ is…', ['2e', '8e', '16e', '10e'], 'Net charge of the ion.'),
      short('lq-pat-5', T1, 2, 'Explain why isotopes of an element have the same chemical properties.', ['Same number of protons, so same number of electrons (neutral atom)', 'Chemistry depends on electrons'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-stability', topicId: T2, subject: 'physics', title: 'Stable and unstable nuclei: the strong force, alpha and beta decay', minutes: 40, mode: 'revise',
    intro: 'Why nuclei hold together at all (the strong nuclear force and its odd shape), why some nuclei are unstable, alpha and beta-minus decay equations, and how the beta energy spectrum led to the prediction of the neutrino.',
    blocks: [
      spec('The strong nuclear force; its role in keeping the nucleus stable; short-range attraction up to approximately 3 fm, very-short range repulsion closer than approximately 0.5 fm; unstable nuclei; alpha and beta decay; equations for alpha decay, β⁻ decay including the need for the neutrino (3.2.1.2)'),
      keyterms([['Strong nuclear force', 'The force between nucleons that holds the nucleus together.'], ['Alpha particle', '⁴₂He: 2 protons and 2 neutrons.'], ['β⁻ particle', 'A fast electron emitted when a neutron becomes a proton.'], ['Antineutrino', 'A neutral, almost massless lepton emitted in β⁻ decay.']]),
      prior(['Do like charges attract or repel?', 'Repel'], ['What is 1 fm?', '10⁻¹⁵ m'], ['Nucleon number of an alpha particle', '4']),
      h('Skill 1: the strong nuclear force'),
      diagram(strongForce, 'The strong force: repulsive at very short range, attractive up to about 3 fm, then negligible.'),
      p('**Why the nucleus needs it:** protons repel each other electrostatically, and gravity is far too weak to hold them. The strong force must be attractive and stronger than the electrostatic repulsion at nuclear distances. It must also become repulsive at very short range, or the nucleons would collapse into each other. And it must be short range, otherwise all nuclei would attract each other.'),
      p('**Why large nuclei are unstable:** the strong force acts only between neighbours, but electrostatic repulsion acts across the whole nucleus. In a big nucleus the total repulsion grows faster than the binding, so very large nuclei (Z > 82) emit alpha particles to become smaller.'),
      h('Skill 2: decay equations'),
      f('Alpha:  ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂α        β⁻:  ᴬ_Z X → ᴬ_{Z+1} Y + ⁰₋₁β + ν̄ₑ', 'A and Z both balance on each side'),
      ex('Example 2.1', 'Write equations for (a) the alpha decay of ²²⁶₈₈Ra (b) the β⁻ decay of ¹⁴₆C.',
        ['(a) Lose 4 nucleons and 2 protons: ²²²₈₆Rn + ⁴₂α (element 86 is radon)', '(b) A neutron becomes a proton: A unchanged, Z up by 1: ¹⁴₇N + ⁰₋₁β + ν̄ₑ', 'Check: (a) 226 = 222 + 4, 88 = 86 + 2; (b) 14 = 14, 6 = 7 − 1'],
        '²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂α;  ¹⁴₆C → ¹⁴₇N + ⁰₋₁β + ν̄ₑ'),
      p('**Why the neutrino was predicted:** in alpha decay all alphas from one isotope have the same energy. Beta particles from one isotope have a continuous range of energies up to a maximum. If only two particles were produced, energy and momentum conservation would force a single energy. So Pauli proposed a third, neutral, almost massless particle that carries off the missing energy. It was detected 26 years later.'),
      watch('Always include the antineutrino in β⁻ decay equations (and a neutrino in β⁺). Leaving it out loses the mark and breaks lepton number conservation.'),
      tryIt(mcq('lpst-1', T2, 2, 'In β⁻ decay, the nucleon number…', ['stays the same', 'decreases by 1', 'increases by 1', 'decreases by 4'], 'A neutron becomes a proton.')),
      exercise('Exercise A · Stability and decay', [
        q('State the range over which the strong force is attractive.', 'About 0.5 fm to 3 fm'),
        q('Write the equation for the alpha decay of ²³⁸₉₂U.', '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂α'),
        q('Write the equation for the β⁻ decay of ⁹⁰₃₈Sr.', '⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁β + ν̄ₑ'),
        q('Explain why the strong force must be repulsive at very small separations.', 'Otherwise nucleons would be pulled into each other and the nucleus would collapse', undefined, 'P'),
        q('Explain how the energy spectrum of beta particles provides evidence for the neutrino.', 'Betas have a range of energies up to a maximum; the missing energy is carried by a third particle (the antineutrino), so energy is conserved', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('(a) Describe how the strong nuclear force between two nucleons varies with separation. [3]\n(b) Explain why the strong force does not affect electrons. [1]', 4,
        ['(a) Repulsive below about 0.5 fm (B1)', '(a) Attractive from about 0.5 to 3 fm (B1)', '(a) Negligible beyond about 3 fm (B1)', '(b) Electrons are leptons, which do not experience the strong force (B1)']),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Strong force: repulsive < 0.5 fm, attractive 0.5–3 fm, negligible beyond; acts between nucleons', 'Big nuclei: repulsion outgrows binding, so they alpha decay', 'Alpha: A − 4, Z − 2; β⁻: A same, Z + 1, plus an antineutrino', 'The continuous beta energy spectrum led to the neutrino prediction'],
    checks: [mcq('lc-pst-1', T2, 1, 'Alpha decay reduces the proton number by…', ['2', '4', '1', '0'], 'An alpha has 2 protons.')],
    quiz: [
      mcq('lq-pst-1', T2, 1, 'The strong force is negligible beyond about…', ['3 fm', '0.5 fm', '1 nm', '1 m'], 'Short range.'),
      mcq('lq-pst-2', T2, 2, '¹⁴₆C β⁻ decays to…', ['¹⁴₇N', '¹⁴₅B', '¹⁰₄Be', '¹⁴₆C'], 'Z up by 1.'),
      mcq('lq-pst-3', T2, 2, 'The particle emitted with a β⁻ particle is…', ['an electron antineutrino', 'an electron neutrino', 'a photon only', 'a positron'], 'Lepton number conservation.'),
      num('lq-pst-4', T2, 1, 'Nucleon number after ²³⁸U emits an alpha?', 234, 0, '238 − 4.'),
      short('lq-pst-5', T2, 2, 'Explain why the neutrino was hypothesised.', ['Beta particles have a continuous range of energies', 'Energy conservation needs another particle carrying the rest'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-antiparticles', topicId: T3, subject: 'physics', title: 'Particles, antiparticles and photons', minutes: 40, mode: 'revise',
    intro: 'Antiparticles and their properties, the photon model (E = hf = hc/λ), rest energy in MeV, annihilation and pair production, and the minimum photon energy for pair production, with the exam-standard calculations.',
    blocks: [
      spec('For every type of particle there is a corresponding antiparticle; comparison of particle and antiparticle masses, charge and rest energy in MeV; photon model of electromagnetic radiation, E = hf = hc/λ; knowledge of annihilation and pair production and the energies involved (3.2.1.3)'),
      keyterms([['Antiparticle', 'Same mass and rest energy as its particle, opposite charge (and opposite other quantum numbers).'], ['Photon', 'A packet (quantum) of electromagnetic energy, E = hf.'], ['Annihilation', 'A particle and its antiparticle meet and convert into two photons.'], ['Pair production', 'A photon converts into a particle–antiparticle pair.']]),
      prior(['Speed of light', '3.00 × 10⁸ m s⁻¹'], ['1 eV in joules', '1.60 × 10⁻¹⁹ J'], ['What does E = mc² say?', 'Mass and energy are equivalent']),
      h('Skill 1: antiparticles and photons'),
      table(['Particle', 'Antiparticle', 'Charge', 'Rest energy / MeV'], [['electron e⁻', 'positron e⁺', '∓1', '0.511'], ['proton p', 'antiproton p̄', '±1', '938.3'], ['neutron n', 'antineutron n̄', '0', '939.6'], ['neutrino νₑ', 'antineutrino ν̄ₑ', '0', '≈ 0']]),
      f('E = hf = hc/λ', 'h = 6.63 × 10⁻³⁴ J s'),
      ex('Example 1.1', 'Find the energy of a photon of wavelength 500 nm in J and eV.',
        ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(500 × 10⁻⁹)', '= 3.98 × 10⁻¹⁹ J', '÷ 1.60 × 10⁻¹⁹ = 2.49 eV'],
        '3.98 × 10⁻¹⁹ J = 2.49 eV'),
      h('Skill 2: annihilation and pair production'),
      diagram(annihilation, 'Annihilation turns mass into photons; pair production turns a photon into mass.'),
      p('**Why two photons in annihilation:** if the pair is at rest, the total momentum is zero. One photon would carry momentum, so two photons are produced travelling in opposite directions. **Why pair production needs a nucleus:** the nucleus absorbs some momentum, allowing both energy and momentum to be conserved.'),
      f('Pair production: hf_min = 2E₀        Annihilation at rest: each photon hf = E₀', 'E₀ = rest energy of one particle'),
      ex('Example 2.1', 'Find the minimum frequency of a photon that can produce an electron–positron pair.',
        ['E_min = 2 × 0.511 MeV = 1.022 MeV', 'In joules: 1.022 × 10⁶ × 1.60 × 10⁻¹⁹ = 1.64 × 10⁻¹³ J', 'f = E/h = 1.64 × 10⁻¹³ / 6.63 × 10⁻³⁴'],
        '2.47 × 10²⁰ Hz'),
      ex('Example 2.2', 'An electron and a positron at rest annihilate. Find the wavelength of each photon.',
        ['Each photon has E = 0.511 MeV = 8.18 × 10⁻¹⁴ J', 'λ = hc/E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/8.18 × 10⁻¹⁴'],
        '2.43 × 10⁻¹² m'),
      mistake('Forgetting the factor of 2 in pair production (you must create two particles), or using 2E₀ per photon in annihilation (each photon carries one rest energy).'),
      tryIt(mcq('lpap-1', T3, 2, 'The minimum photon energy to produce a proton–antiproton pair is about…', ['1877 MeV', '938 MeV', '1.02 MeV', '469 MeV'], '2 × 938.3 MeV.')),
      exercise('Exercise A · Antiparticles and photons', [
        q('State two properties a positron shares with an electron and one that is different.', 'Same mass and rest energy; opposite charge'),
        q('Find the wavelength of a 1.33 MeV gamma photon.', 'λ = hc/E = 9.35 × 10⁻¹³ m'),
        q('Explain why annihilation of a pair at rest produces two photons, not one.', 'Momentum is zero before; two photons in opposite directions give zero total momentum', undefined, 'P'),
        q('A photon of energy 3.0 MeV produces an electron–positron pair. Find the total kinetic energy of the pair.', '3.0 − 1.022 = 1.98 MeV', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('A gamma photon produces an electron–positron pair.\n(a) Calculate the minimum frequency of the photon. [2]\n(b) The positron later meets an electron and they annihilate. State two quantities conserved in annihilation. [2]', 4,
        ['(a) E = 2 × 0.511 MeV = 1.64 × 10⁻¹³ J (C1)', '(a) f = E/h = 2.47 × 10²⁰ Hz (A1)', '(b) Any two: charge, momentum, energy (mass-energy), lepton number (B2)']),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Antiparticles: same mass and rest energy, opposite charge', 'E = hf = hc/λ; convert J ↔ eV with 1.60 × 10⁻¹⁹', 'Annihilation at rest: two photons, each E₀', 'Pair production: minimum photon energy 2E₀, near a nucleus'],
    checks: [mcq('lc-pap-1', T3, 1, 'The antiparticle of the electron is the…', ['positron', 'proton', 'neutrino', 'photon'], 'e⁺.')],
    quiz: [
      mcq('lq-pap-1', T3, 1, 'An antiproton has charge…', ['−1', '+1', '0', '−⅓'], 'Opposite to the proton.'),
      num('lq-pap-2', T3, 2, 'Photon energy at 500 nm in eV (2 d.p.)?', 2.49, 0.02, 'hc/λ ÷ e.'),
      num('lq-pap-3', T3, 2, 'Minimum photon energy (MeV) for e⁻e⁺ pair production? (3 d.p.)', 1.022, 0.002, '2 × 0.511.'),
      mcq('lq-pap-4', T3, 2, 'Pair production must take place near a nucleus so that…', ['momentum can be conserved', 'charge can be conserved', 'the photon slows down', 'the positron is attracted'], 'The nucleus recoils.'),
      short('lq-pap-5', T3, 2, 'Describe what happens in annihilation.', ['A particle meets its antiparticle', 'Their mass is converted to energy as two photons'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-interactions', topicId: T4, subject: 'physics', title: 'Particle interactions, exchange particles and Feynman diagrams', minutes: 45, mode: 'revise',
    intro: 'The four fundamental interactions and their exchange particles, why forces are carried by exchanged particles, and the four weak interaction Feynman diagrams AQA expects: β⁻ decay, β⁺ decay, electron capture and electron–proton collisions.',
    blocks: [
      spec('Four fundamental interactions: gravity, electromagnetic, weak nuclear, strong nuclear; exchange particles; electromagnetic force: virtual photons; weak interaction limited to β⁻, β⁺ decay, electron capture and electron–proton collisions; W⁺ and W⁻ as exchange particles; simple diagrams (3.2.1.4)'),
      keyterms([['Exchange particle', 'A virtual particle that carries a force between two particles.'], ['Virtual photon', 'The exchange particle of the electromagnetic force.'], ['W boson', 'W⁺ or W⁻: exchange particle of the weak interaction, which can change a particle\'s type.'], ['Feynman diagram', 'A diagram of a particle interaction: straight lines for particles, wavy lines for exchange particles.']]),
      prior(['β⁻ decay changes which nucleon into which?', 'Neutron into proton'], ['Charge of a positron', '+1'], ['Is a neutrino charged?', 'No']),
      h('Skill 1: the four interactions'),
      table(['Interaction', 'Acts on', 'Exchange particle', 'Range'], [['Strong', 'Hadrons (quarks)', 'Gluon (pion between nucleons)', '~3 fm'], ['Electromagnetic', 'Charged particles', 'Virtual photon γ', 'Infinite'], ['Weak', 'All particles', 'W⁺, W⁻ (and Z⁰)', '~10⁻¹⁸ m'], ['Gravity', 'Particles with mass', '(Graviton, not detected)', 'Infinite']]),
      p('**Why exchange particles:** an analogy is two skaters throwing a ball. Each throw transfers momentum, pushing them apart. In particle physics, a virtual particle carries momentum (and sometimes charge) between particles, which is what a force is. Heavy exchange particles (W bosons) can only exist briefly, so the weak force has a very short range.'),
      h('Skill 2: weak interaction diagrams'),
      diagram(feynman, 'The four AQA weak-interaction diagrams. Charge is conserved at each vertex.'),
      table(['Interaction', 'Equation', 'Exchange'], [['β⁻ decay', 'n → p + e⁻ + ν̄ₑ', 'W⁻'], ['β⁺ decay', 'p → n + e⁺ + νₑ', 'W⁺'], ['Electron capture', 'p + e⁻ → n + νₑ', 'W⁺ (from p to e⁻)'], ['Electron–proton collision', 'e⁻ + p → n + νₑ', 'W⁻ (from e⁻ to p)']]),
      watch('Check charge at each vertex to pick the W. In β⁻ decay the neutron (0) becomes a proton (+1), so a W⁻ must leave that vertex. At the other vertex W⁻ → e⁻ + ν̄ₑ (−1 → −1 + 0).'),
      mistake('Feynman diagram lines must not show the particles meeting at a point from the wrong direction. Time runs upward (in AQA diagrams): incoming particles at the bottom, outgoing at the top.'),
      tryIt(mcq('lpin-1', T4, 2, 'The exchange particle in β⁺ decay is…', ['W⁺', 'W⁻', 'a virtual photon', 'a gluon'], 'p (+1) → n (0) emits W⁺.')),
      exercise('Exercise A · Interactions', [
        q('State the exchange particle of the electromagnetic interaction.', 'The virtual photon'),
        q('Write the equation for electron capture.', 'p + e⁻ → n + νₑ'),
        q('Explain why β⁻ decay must involve a W⁻ rather than a W⁺.', 'At the nucleon vertex charge goes 0 → +1, so −1 must leave; W⁻ then decays into e⁻ and ν̄ₑ', undefined, 'P'),
        q('Explain why the weak interaction has a much shorter range than the electromagnetic interaction.', 'W bosons are very massive, so they can only exist for a very short time; photons are massless', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('(a) Draw a Feynman diagram for β⁺ decay, labelling all particles. [3]\n(b) State which fundamental interaction is responsible. [1]', 4,
        ['(a) p in, n out at one vertex (B1)', '(a) W⁺ from that vertex to a second vertex (B1)', '(a) e⁺ and νₑ out of the second vertex (B1)', '(b) Weak interaction (B1)']),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Strong (gluons/pions), EM (virtual photons), weak (W±), gravity', 'Forces are carried by exchange particles; massive W gives the weak force a tiny range', 'β⁻: n → p + e⁻ + ν̄ₑ (W⁻); β⁺: p → n + e⁺ + νₑ (W⁺)', 'Electron capture: p + e⁻ → n + νₑ (W⁺); e⁻–p collision: same products (W⁻)', 'Check charge at every vertex'],
    checks: [mcq('lc-pin-1', T4, 1, 'Which interaction can change a quark\'s type?', ['Weak', 'Strong', 'Electromagnetic', 'Gravity'], 'Only the weak.')],
    quiz: [
      mcq('lq-pin-1', T4, 1, 'The exchange particle of the EM force is the…', ['virtual photon', 'W boson', 'gluon', 'pion'], 'γ.'),
      mcq('lq-pin-2', T4, 2, 'In electron capture, a proton and electron produce…', ['a neutron and an electron neutrino', 'a neutron and an antineutrino', 'a positron', 'two photons'], 'p + e⁻ → n + νₑ.'),
      mcq('lq-pin-3', T4, 2, 'Which force acts on neutrinos?', ['Weak only (and gravity)', 'Strong', 'Electromagnetic', 'None'], 'They are neutral leptons.'),
      mcq('lq-pin-4', T4, 2, 'β⁻ decay is mediated by…', ['W⁻', 'W⁺', 'Z⁰ only', 'γ'], 'Charge at the nucleon vertex.'),
      short('lq-pin-5', T4, 2, 'Explain what is meant by an exchange particle.', ['A virtual particle passed between interacting particles', 'It transfers momentum/energy (and possibly charge), producing the force'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-classify', topicId: T5, subject: 'physics', title: 'Classification of particles: hadrons, leptons and strange particles', minutes: 40, mode: 'revise',
    intro: 'Hadrons (baryons and mesons) and leptons, baryon number and lepton number, the stability of the proton, pions and kaons, muons, and strange particles (produced by the strong interaction in pairs, decaying by the weak interaction).',
    blocks: [
      spec('Hadrons are subject to the strong interaction; baryons (proton, neutron) and antibaryons; mesons (pion, kaon); baryon number as a quantum number; the proton is the only stable baryon; leptons (electron, muon, neutrino); lepton number; strange particles, strangeness; strangeness conserved in strong interactions, can change by 0, +1 or −1 in weak interactions (3.2.1.5)'),
      keyterms([['Hadron', 'A particle that feels the strong force; made of quarks.'], ['Baryon', 'A hadron made of three quarks (B = +1).'], ['Meson', 'A hadron made of a quark and an antiquark (B = 0).'], ['Lepton', 'A fundamental particle that does not feel the strong force.'], ['Strange particle', 'A particle containing a strange quark (S ≠ 0).']]),
      prior(['What are protons made of?', 'Quarks'], ['Which force holds the nucleus together?', 'The strong force'], ['Charge of a muon', '−1']),
      h('Skill 1: the families'),
      diagram(classTree, 'Particle classification.'),
      table(['Particle', 'Family', 'Baryon number B', 'Lepton number L', 'Strangeness S'], [['p, n', 'Baryon', '+1', '0', '0'], ['p̄, n̄', 'Antibaryon', '−1', '0', '0'], ['π⁺, π⁰, π⁻', 'Meson', '0', '0', '0'], ['K⁺, K⁰', 'Meson', '0', '0', '+1'], ['K⁻, K̄⁰', 'Meson', '0', '0', '−1'], ['e⁻, νₑ', 'Lepton', '0', 'Lₑ = +1', '0'], ['μ⁻, ν_μ', 'Lepton', '0', 'L_μ = +1', '0']]),
      p('**Why the proton is stable:** baryon number must be conserved, and the proton is the lightest baryon. Any decay would need a lighter baryon to carry B = +1, and there is none. All other baryons (including a free neutron, half-life about 10 minutes) eventually decay to a proton.'),
      p('**Muons:** a heavy electron (about 207 times the mass). It decays: μ⁻ → e⁻ + ν̄ₑ + ν_μ, conserving both electron and muon lepton number.'),
      h('Skill 2: strange particles'),
      p('**Why "strange":** kaons are produced quickly in large numbers (strong interaction) but decay slowly (weak interaction). The explanation is a new quantum number, strangeness, that is conserved in strong interactions but can change by ±1 in weak ones. So strange particles are always made in pairs (total S = 0), and each then decays by the weak interaction.'),
      ex('Example 2.1', 'Explain whether π⁻ + p → K⁰ + Λ⁰ (Λ⁰ has S = −1) can occur by the strong interaction.',
        ['Charge: −1 + 1 = 0 + 0 ✓', 'Baryon number: 0 + 1 = 0 + 1 ✓', 'Strangeness: 0 + 0 = +1 + (−1) ✓', 'All conserved, including strangeness, so it can be strong'],
        'Yes: charge, B and S are all conserved'),
      tryIt(mcq('lpcl-1', T5, 2, 'Which particle is a lepton?', ['muon', 'pion', 'kaon', 'neutron'], 'Muons are fundamental and do not feel the strong force.')),
      exercise('Exercise A · Classification', [
        q('State the baryon number of (a) a neutron (b) an antiproton (c) a pion.', ['+1', '−1', '0']),
        q('Explain why the proton is the only stable baryon.', 'It is the lightest baryon, and baryon number must be conserved, so it has nothing to decay into'),
        q('State the decay of a μ⁻.', 'μ⁻ → e⁻ + ν̄ₑ + ν_μ'),
        q('Why are strange particles always produced in pairs?', 'They are produced by the strong interaction, which conserves strangeness, so total S must stay 0', undefined, 'P'),
        q('K⁺ → π⁺ + π⁰. Which interaction is responsible? Explain.', 'Weak: strangeness changes from +1 to 0', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('A kaon K⁺ decays into a muon and a muon neutrino: K⁺ → μ⁺ + ν_μ.\n(a) State the class of particle to which each belongs. [2]\n(b) Explain which interaction is responsible for the decay. [2]', 4,
        ['(a) K⁺: meson (hadron) (B1)', '(a) μ⁺ and ν_μ: leptons (B1)', '(b) Weak interaction (B1)', '(b) Strangeness changes from +1 to 0 / leptons involved (B1)']),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Hadrons feel the strong force: baryons (qqq, B = 1) and mesons (qq̄, B = 0)', 'Leptons are fundamental: e, μ, neutrinos; Lₑ and L_μ separately conserved', 'The proton is the only stable baryon (lightest; B conserved)', 'Strangeness: conserved in strong, can change by ±1 in weak; strange particles made in pairs'],
    checks: [mcq('lc-pcl-1', T5, 1, 'A meson is made of…', ['a quark and an antiquark', 'three quarks', 'three antiquarks', 'leptons'], 'qq̄.')],
    quiz: [
      mcq('lq-pcl-1', T5, 1, 'Which is a baryon?', ['neutron', 'electron', 'pion', 'muon'], 'Three quarks.'),
      mcq('lq-pcl-2', T5, 2, 'Strangeness is conserved in…', ['strong interactions', 'weak interactions', 'all interactions', 'no interactions'], 'Weak can change it by ±1.'),
      mcq('lq-pcl-3', T5, 2, 'A muon decays to an electron and…', ['ν̄ₑ + ν_μ', 'νₑ + ν_μ', 'a photon', 'a pion'], 'Conserve Lₑ and L_μ.'),
      mcq('lq-pcl-4', T5, 2, 'The strangeness of K⁺ is…', ['+1', '−1', '0', '+½'], 'It contains s̄.'),
      short('lq-pcl-5', T5, 2, 'State two differences between hadrons and leptons.', ['Hadrons feel the strong force; leptons do not', 'Hadrons are made of quarks; leptons are fundamental'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-quarks', topicId: T6, subject: 'physics', title: 'Quarks and antiquarks', minutes: 35, mode: 'revise',
    intro: 'The up, down and strange quarks and their properties, the quark make-up of protons, neutrons, pions and kaons, and β⁻ and β⁺ decay at quark level.',
    blocks: [
      spec('Properties of quarks and antiquarks: charge, baryon number and strangeness; combinations of quarks and antiquarks required for baryons (proton and neutron only), antibaryons (antiproton and antineutron only) and mesons (pion and kaon only); change of quark character in β⁻ and β⁺ decay (3.2.1.6)'),
      keyterms([['Quark', 'A fundamental particle that makes up hadrons: up, down, strange (at A level).'], ['Antiquark', 'Opposite charge, baryon number and strangeness to its quark.'], ['Quark confinement', 'Quarks are never found on their own.']]),
      prior(['Charge of a proton', '+1'], ['Baryon number of a proton', '+1'], ['Strangeness of a kaon K⁺', '+1']),
      h('Skill 1: quark properties and combinations'),
      table(['Quark', 'Charge Q', 'Baryon number B', 'Strangeness S'], [['u', '+⅔', '+⅓', '0'], ['d', '−⅓', '+⅓', '0'], ['s', '−⅓', '+⅓', '−1'], ['ū', '−⅔', '−⅓', '0'], ['d̄', '+⅓', '−⅓', '0'], ['s̄', '+⅓', '−⅓', '+1']]),
      diagram(quarkPics, 'Add the quark charges to get the particle\'s charge.'),
      table(['Particle', 'Quarks'], [['p', 'uud'], ['n', 'udd'], ['p̄', 'ūūd̄'], ['n̄', 'ūd̄d̄'], ['π⁺', 'ud̄'], ['π⁰', 'uū or dd̄'], ['π⁻', 'dū'], ['K⁺', 'us̄'], ['K⁰', 'ds̄'], ['K⁻', 'sū'], ['K̄⁰', 'sd̄']]),
      mistake('A strange quark has strangeness −1, not +1. So K⁺ (us̄) has S = +1 because it contains an anti-strange quark.'),
      h('Skill 2: beta decay at quark level'),
      ex('Example 2.1', 'Describe β⁻ and β⁺ decay in terms of quarks.',
        ['β⁻: n (udd) → p (uud), so one d quark becomes a u quark: d → u + e⁻ + ν̄ₑ', 'Check charge: −⅓ → +⅔ + (−1) + 0 ✓', 'β⁺: p (uud) → n (udd), so u → d + e⁺ + νₑ', 'Check charge: +⅔ → −⅓ + 1 + 0 ✓', 'Only the weak interaction can change quark type (flavour)'],
        'β⁻: d → u; β⁺: u → d'),
      tryIt(mcq('lpqk-1', T6, 2, 'Which quark combination is a π⁻?', ['dū', 'ud̄', 'uū', 'sū'], 'Charge −⅓ − ⅔ = −1.')),
      exercise('Exercise A · Quarks', [
        q('Show that the quark combination udd gives a neutron\'s charge and baryon number.', 'Q: +⅔ − ⅓ − ⅓ = 0; B: ⅓ × 3 = 1'),
        q('Give the quark composition of an antiproton and state its charge.', 'ūūd̄: −⅔ − ⅔ + ⅓ = −1'),
        q('A particle has quarks s ū. Identify it.', 'K⁻ (Q = −1, S = −1)'),
        q('Explain why a particle made of uds would be a strange baryon.', 'Three quarks (B = 1), contains s (S = −1); charge 0 (it is the Λ⁰)', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('(a) State the quark composition of the proton and the neutron. [1]\n(b) Describe the change in quark character that takes place in β⁻ decay, and name the interaction responsible. [2]', 3,
        ['(a) p = uud, n = udd (B1)', '(b) A down quark changes into an up quark (B1)', '(b) Weak interaction (B1)']),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['u (+⅔), d (−⅓), s (−⅓, S = −1); each quark B = ⅓; antiquarks opposite', 'p = uud, n = udd; π⁺ = ud̄, π⁻ = dū; K⁺ = us̄, K⁻ = sū, K⁰ = ds̄', 'β⁻: d → u + e⁻ + ν̄ₑ; β⁺: u → d + e⁺ + νₑ', 'Only the weak interaction changes quark flavour'],
    checks: [mcq('lc-pqk-1', T6, 1, 'The charge of an up quark is…', ['+⅔', '−⅓', '+⅓', '−⅔'], 'u = +⅔.')],
    quiz: [
      mcq('lq-pqk-1', T6, 1, 'A proton is made of…', ['uud', 'udd', 'uds', 'ud̄'], 'Charge +1.'),
      mcq('lq-pqk-2', T6, 2, 'The strangeness of an s quark is…', ['−1', '+1', '0', '−⅓'], 'Watch the sign.'),
      mcq('lq-pqk-3', T6, 2, 'K⁰ is made of…', ['ds̄', 'us̄', 'sd̄', 'dd̄'], 'Charge −⅓ + ⅓ = 0, S = +1.'),
      mcq('lq-pqk-4', T6, 2, 'In β⁺ decay a…', ['u quark becomes a d quark', 'd quark becomes a u quark', 's quark becomes a u quark', 'quark becomes a lepton'], 'p → n.'),
      short('lq-pqk-5', T6, 2, 'Show that ud̄ has charge +1 and baryon number 0.', ['Q: +⅔ + ⅓ = +1', 'B: +⅓ − ⅓ = 0'], 'Add each property.', 2)
    ]
  },

  {
    id: 'l-phys-conservation', topicId: T7, subject: 'physics', title: 'Applications of conservation laws', minutes: 35, mode: 'revise',
    intro: 'The checklist for deciding whether a particle interaction is possible: charge, baryon number, lepton number (electron and muon separately), strangeness (strong only), energy and momentum. Applied to the reactions AQA asks about.',
    blocks: [
      spec('Change of quark character in β⁻ and β⁺ decay; application of the conservation laws for charge, baryon number, lepton number and strangeness to particle interactions; the necessary data will be provided in questions for particles outside those specified (3.2.1.7)'),
      keyterms([['Conserved quantity', 'A quantity whose total is the same before and after an interaction.'], ['Always conserved', 'Charge, baryon number, lepton numbers, energy, momentum.'], ['Sometimes conserved', 'Strangeness: conserved in strong and EM, may change by ±1 in weak.']]),
      prior(['Baryon number of a pion', '0'], ['Lₑ of a positron', '−1'], ['Strangeness of Λ⁰', '−1']),
      h('Skill 1: the checklist'),
      table(['Check', 'Rule'], [['Charge Q', 'Always conserved'], ['Baryon number B', 'Always conserved'], ['Electron lepton number Lₑ', 'Always conserved'], ['Muon lepton number L_μ', 'Always conserved (separately from Lₑ)'], ['Strangeness S', 'Conserved in strong; can change by 0, ±1 in weak'], ['Energy and momentum', 'Always conserved (a particle cannot decay into heavier products at rest)']]),
      tip('Set out a table: one row per quantity, with columns for each side. Tick or cross each row. If anything that must be conserved is not, the reaction cannot happen, and you must say which rule it breaks.'),
      h('Skill 2: applying it'),
      ex('Example 2.1', 'Decide whether each can happen: (a) p + p → p + π⁺ (b) n → p + e⁻ + νₑ (c) μ⁻ → e⁻ + ν̄ₑ + ν_μ (d) p → e⁺ + π⁰.',
        ['(a) Q: 2 → 1 + 1 ✓; B: 2 → 1 + 0 ✗. Not possible (baryon number)', '(b) Q ✓, B ✓; Lₑ: 0 → 0 + 1 + 1 = 2 ✗. Not possible (should be ν̄ₑ)', '(c) Q: −1 → −1 ✓; Lₑ: 0 → +1 − 1 = 0 ✓; L_μ: +1 → +1 ✓. Possible', '(d) Q ✓; B: 1 → 0 ✗ (and Lₑ: 0 → −1 ✗). Not possible: the proton is stable'],
        '(a) no (B); (b) no (Lₑ); (c) yes; (d) no (B, Lₑ)'),
      ex('Example 2.2: identifying the interaction', 'K⁺ → π⁺ + π⁰. Show it is allowed and identify the interaction.',
        ['Q: +1 → +1 + 0 ✓; B: 0 → 0 ✓; L: 0 → 0 ✓', 'S: +1 → 0 + 0, a change of −1', 'Strangeness changes, so it cannot be strong; a change of 1 is allowed in the weak interaction'],
        'Allowed, by the weak interaction'),
      mistake('Adding Lₑ and L_μ together. They are conserved separately: μ⁻ → e⁻ + γ conserves "total lepton number" but breaks both Lₑ and L_μ, and has never been observed.'),
      tryIt(mcq('lpcv-1', T7, 2, 'Why can\'t n → p + e⁻ + νₑ happen?', ['Lepton number is not conserved', 'Charge is not conserved', 'Baryon number is not conserved', 'Strangeness is not conserved'], 'Lₑ goes 0 → 2.')),
      exercise('Exercise A · Conservation', [
        q('Show that π⁻ + p → K⁰ + Λ⁰ conserves charge, baryon number and strangeness.', 'Q: 0 = 0; B: 1 = 1; S: 0 = +1 − 1'),
        q('Can p + p → p + p + π⁰ happen? Justify.', 'Yes (given enough kinetic energy): Q 2 = 2, B 2 = 2, L 0 = 0, S 0 = 0'),
        q('Complete: e⁻ + p → n + ?', 'νₑ (Q, B, Lₑ conserved)'),
        q('Λ⁰ → p + π⁻. Which interaction? Explain.', 'Weak: S changes from −1 to 0', undefined, 'P'),
        q('Explain why a free proton cannot decay into a neutron, a positron and a neutrino, even though Q, B and L are conserved.', 'The neutron is heavier than the proton, so energy would not be conserved (it can happen inside some nuclei, where the nucleus supplies energy)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A student suggests the reaction p + π⁻ → n + π⁰ + K⁰.\n(a) Show that charge and baryon number are conserved. [2]\n(b) Explain why this reaction cannot occur via the strong interaction. [2]', 4,
        ['(a) Q: +1 − 1 = 0 + 0 + 0 (B1)', '(a) B: 1 + 0 = 1 + 0 + 0 (B1)', '(b) S: 0 → +1 (K⁰ has S = +1) (B1)', '(b) Strangeness is not conserved, but it must be in strong interactions (B1)'],
        'Always state the rule you are using, not just "S is wrong".'),
      link('PMT\'s AQA Physics 3.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Always conserved: Q, B, Lₑ, L_μ, energy, momentum', 'Strangeness: conserved in strong, may change by ±1 in weak', 'Use a table, tick each quantity, and name the rule that is broken', 'Lₑ and L_μ are conserved separately'],
    checks: [mcq('lc-pcv-1', T7, 1, 'Which is NOT always conserved?', ['Strangeness', 'Charge', 'Baryon number', 'Lepton number'], 'It can change in weak interactions.')],
    quiz: [
      mcq('lq-pcv-1', T7, 1, 'p + p → p + π⁺ breaks conservation of…', ['baryon number', 'charge', 'lepton number', 'strangeness'], 'B: 2 → 1.'),
      mcq('lq-pcv-2', T7, 2, 'Which decay is allowed?', ['μ⁻ → e⁻ + ν̄ₑ + ν_μ', 'μ⁻ → e⁻ + γ', 'μ⁻ → e⁻ + νₑ + ν_μ', 'μ⁻ → π⁻'], 'Check Lₑ and L_μ.'),
      mcq('lq-pcv-3', T7, 2, 'K⁺ → π⁺ + π⁰ occurs by the…', ['weak interaction', 'strong interaction', 'EM interaction', 'it cannot occur'], 'S changes by 1.'),
      mcq('lq-pcv-4', T7, 2, 'The missing particle in e⁻ + p → n + ? is…', ['νₑ', 'ν̄ₑ', 'e⁺', 'π⁰'], 'Lₑ must stay +1.'),
      short('lq-pcv-5', T7, 2, 'Explain why p → e⁺ + π⁰ is not observed.', ['Baryon number goes 1 → 0, not conserved', 'Lepton number goes 0 → −1, not conserved'], 'Name the rules.', 2)
    ]
  }
]
