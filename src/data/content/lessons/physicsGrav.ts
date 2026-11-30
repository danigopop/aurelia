import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// AQA 7408 sections 3.7.1 and 3.7.2: fields, Newton's law of gravitation, gravitational field strength, gravitational
// potential, orbits of planets and satellites. G = 6.67 × 10⁻¹¹ N m² kg⁻², M_E = 5.97 × 10²⁴ kg, R_E = 6.37 × 10⁶ m.
// All numbers checked with Python.

const G1 = 'physics-fields-1', G2 = 'physics-fields-2', G3 = 'physics-fields-3', G4 = 'physics-fields-4', G5 = 'physics-fields-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'

const fieldPic = (() => {
  const out: string[] = []
  out.push(`<circle cx="110" cy="105" r="34" ${panel} stroke="${col.blue}" stroke-width="2"/>`, lbl(110, 109, 'M', col.blue, 'middle', 12))
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); out.push(arrow(110 + 92 * c, 105 + 92 * s, 110 + 40 * c, 105 + 40 * s, { color: col.blue, width: 1.5 })) }
  out.push(lbl(110, 214, 'Radial: lines point to the centre', col.blue, 'middle', 10))
  out.push(`<rect x="250" y="150" width="160" height="30" ${panel} stroke="${col.green}" stroke-width="2"/>`, lbl(330, 170, 'Earth\'s surface', col.green, 'middle', 10))
  for (let k = 0; k < 5; k++) out.push(arrow(270 + k * 30, 40, 270 + k * 30, 144, { color: col.green, width: 1.5 }))
  out.push(lbl(330, 214, 'Uniform near the surface', col.green, 'middle', 10))
  out.push(`<circle cx="550" cy="105" r="22" ${panel} stroke="${col.rose}" stroke-width="2"/>`, lbl(550, 110, '+', col.rose, 'middle', 16))
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); out.push(arrow(550 + 28 * c, 105 + 28 * s, 550 + 88 * c, 105 + 88 * s, { color: col.rose, width: 1.5 })) }
  out.push(lbl(550, 214, 'Electric (+ charge): outwards', col.rose, 'middle', 10))
  return svg(660, 224, out.join(''))
})()

const invSqPic = (() => {
  const X = (r: number) => 60 + r * 70, Y = (F: number) => 180 - F * 140, out: string[] = []
  out.push(axes(60, 180, 360, 160, 'r', 'F'))
  out.push(plot(X(1), 180, 280, 140, r => 1 / (r * r), 1, 5, 0, 1, { color: col.gold }))
  ;[[1, 'F'], [2, 'F/4'], [3, 'F/9'], [4, 'F/16']].forEach(([r, s]) => { const rr = r as number; out.push(circle(X(rr), Y(1 / (rr * rr)), 4, { fill: col.gold, color: col.gold }), lbl(X(rr) + 8, Y(1 / (rr * rr)) - 6, s as string, undefined, 'start', 10), lbl(X(rr), 196, rr === 1 ? 'r' : `${rr}r`, undefined, 'middle', 10)) })
  out.push(lbl(450, 50, 'F = Gm₁m₂ / r²', col.gold, 'start', 12), lbl(450, 80, 'Double the distance:', undefined, 'start', 10.5), lbl(450, 96, 'force falls to a quarter', undefined, 'start', 10.5), lbl(450, 130, 'Always attractive', undefined, 'start', 10.5), lbl(450, 146, 'r measured centre to centre', col.rose, 'start', 10.5))
  return svg(660, 206, out.join(''))
})()

const gGraphPic = (() => {
  const out: string[] = [], x0 = 60, y0 = 180, R = 60
  out.push(axes(x0, y0, 360, 160, 'r', 'g'))
  out.push(line(x0, y0, x0 + R, y0 - 140, { color: col.blue, dash: '4 3' }))
  out.push(plot(x0 + R, y0, 290, 140, r => 1 / (r * r), 1, 1 + 290 / R, 0, 1, { color: col.blue }))
  out.push(line(x0 + R, y0, x0 + R, y0 + 6), lbl(x0 + R, y0 + 18, 'R', undefined, 'middle', 10.5), lbl(x0 + R + 6, y0 - 144, 'g₀ = 9.81 N kg⁻¹ at the surface', col.blue, 'start', 10))
  out.push(lbl(x0 + 2 * R, y0 - 35 - 6, '2R: g₀/4', undefined, 'start', 10), circle(x0 + 2 * R, y0 - 35, 3.5, { fill: col.gold, color: col.gold }))
  out.push(lbl(450, 60, 'Outside: g = GM/r² ∝ 1/r²', col.blue, 'start', 10.5), lbl(450, 86, 'Inside a uniform planet:', undefined, 'start', 10), lbl(450, 102, 'g ∝ r (dashed, not examined)', undefined, 'start', 10), lbl(450, 136, 'Area under g–r graph', col.gold, 'start', 10.5), lbl(450, 152, '= change in potential ΔV', col.gold, 'start', 10.5))
  return svg(660, 206, out.join(''))
})()

const equipotPic = (() => {
  const out: string[] = []
  out.push(`<circle cx="130" cy="110" r="30" ${panel} stroke="${col.blue}" stroke-width="2"/>`, lbl(130, 114, 'M', col.blue, 'middle', 12))
  ;[50, 72, 100].forEach((r, i) => out.push(circle(130, 110, r, { color: col.gold, dash: '5 4' }), lbl(130, 110 - r + 12, ['−40', '−28', '−20'][i], col.gold, 'middle', 9.5)))
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); out.push(arrow(130 + 104 * c, 110 + 104 * s, 130 + 34 * c, 110 + 34 * s, { color: col.blue, width: 1.2 })) }
  const X = (r: number) => 330 + r * 55, Y = (V: number) => 30 - V * 140, out2: string[] = []
  out2.push(line(330, 30, 640, 30), line(330, 30, 330, 190), lbl(640, 22, 'r', undefined, 'end', 11), lbl(336, 190, 'V', undefined, 'start', 11), lbl(326, 34, '0', undefined, 'end', 10))
  out2.push(plot(X(1), 170, 245, 140, r => -1 / r, 1, 1 + 245 / 55, -1, 0, { color: col.purple }))
  out2.push(line(X(1), 30, X(1), 26), lbl(X(1), 22, 'R', undefined, 'middle', 10), lbl(X(1) + 8, 190, 'V = −GM/R at the surface', col.purple, 'start', 10), lbl(240, 214, 'Equipotentials in MJ kg⁻¹', col.gold, 'start', 9.5))
  out2.push(lbl(470, 120, 'V = −GM/r: rises towards 0', undefined, 'start', 10.5), lbl(470, 138, 'at infinity', undefined, 'start', 10.5), lbl(470, 160, 'g = −ΔV/Δr (gradient)', col.gold, 'start', 10.5))
  return svg(660, 220, out.join('') + out2.join(''))
})()

const orbitPic = svg(660, 220, [
  `<circle cx="140" cy="110" r="40" ${panel} stroke="${col.blue}" stroke-width="2"/>`, lbl(140, 114, 'Earth', col.blue, 'middle', 10.5),
  circle(140, 110, 90, { color: col.faint, dash: '5 4', opacity: 0.6 }),
  circle(203.6, 46.4, 7, { fill: col.gold, color: col.gold }), arrow(203.6, 46.4, 172, 78, { color: col.rose, width: 2 }), lbl(178, 60, 'F', col.rose, 'end', 11),
  arrow(203.6, 46.4, 253, 95, { color: col.green, width: 2 }), lbl(254, 82, 'v', col.green, 'start', 11), line(140, 110, 203.6, 46.4, { dash: '3 3', opacity: 0.5 }), lbl(162, 88, 'r', undefined, 'start', 10.5),
  lbl(300, 40, 'Gravity provides the centripetal force:', undefined, 'start', 10.5),
  lbl(300, 64, 'GMm/r² = mv²/r  →  v = √(GM/r)', col.gold, 'start', 11),
  lbl(300, 90, 'With v = 2πr/T:  T² = (4π²/GM) r³', col.gold, 'start', 11),
  lbl(300, 116, '(Kepler\'s third law: T² ∝ r³)', undefined, 'start', 10),
  lbl(300, 148, 'Energy: KE = GMm/2r,  PE = −GMm/r', undefined, 'start', 10.5),
  lbl(300, 168, 'Total E = −GMm/2r', col.rose, 'start', 11),
  lbl(300, 196, 'Speed and period depend only on r, not on m', undefined, 'start', 10)
].join(''))

export const physicsGravLessons: Lesson[] = [
  {
    id: 'l-phys-fields', topicId: G1, subject: 'physics', title: 'Fields: the concept, field lines, and gravitational vs electric fields', minutes: 25, mode: 'learn',
    intro: 'A field explains how objects can push or pull each other without touching. This lesson covers what a force field is, how field lines represent it, radial and uniform fields, and the similarities and differences between gravitational and electric fields.',
    blocks: [
      spec('Concept of a force field as a region in which a body experiences a non-contact force (3.7.1)', 'Students should recognise that a force field can be represented as a vector, the direction of which must be determined by inspection', 'Force fields arise from the interaction of mass, of static charge, and between moving charges', 'Similarities and differences between gravitational and electrostatic forces: both have inverse-square force laws that have many characteristics in common; differences: masses always attract, but charges may attract or repel'),
      keyterms([['Force field', 'A region in which a body experiences a non-contact force.'], ['Field line', 'Shows the direction of the force on a test mass (or positive test charge); closer lines mean a stronger field.'], ['Radial field', 'Lines spread out from or converge to a point; strength falls with distance.'], ['Uniform field', 'Parallel, equally spaced lines; the same strength and direction everywhere.']]),
      prior(['Name a non-contact force', 'Gravity, electrostatic, magnetic'], ['Is weight a vector?', 'Yes'], ['Inverse square: double r, F becomes…', 'F/4']),
      h('Skill 1: what a field is'),
      p('A field is a region of space where an object with a particular property feels a force: mass in a gravitational field, charge in an electric field, moving charge (current) in a magnetic field. Fields are vector quantities: at every point they have a magnitude and a direction, shown by field lines. **Why we need the idea:** it explains action at a distance. Instead of the Sun somehow "reaching" the Earth, the Sun creates a field and the Earth responds to the field where it is.'),
      diagram(fieldPic, 'Radial gravitational field, uniform field near the Earth\'s surface, and the radial electric field of a positive charge.'),
      p('Over a small region near the Earth\'s surface, radial field lines are almost parallel, so we treat the field as **uniform** with g = 9.81 N kg⁻¹. Over large distances it is **radial**, and the lines spread out, which is why the field gets weaker with distance.'),
      tryIt(mcq('lpfld-1', G1, 1, 'Close-together field lines indicate…', ['a strong field', 'a weak field', 'zero field', 'a repulsive field'], 'Line density shows strength.')),
      h('Skill 2: gravitational vs electric fields'),
      table(['', 'Gravitational', 'Electric'], [['Acts on', 'Mass', 'Charge'], ['Force law', 'F = Gm₁m₂/r² (inverse square)', 'F = Q₁Q₂/(4πε₀r²) (inverse square)'], ['Field strength', 'g = F/m (N kg⁻¹)', 'E = F/Q (N C⁻¹)'], ['Potential', 'V = −GM/r, always negative', 'V = Q/(4πε₀r), sign follows charge'], ['Attract or repel?', 'Always attracts', 'Like charges repel, unlike attract'], ['Relative strength', 'Extremely weak (G = 6.67 × 10⁻¹¹)', 'Very strong (1/4πε₀ = 8.99 × 10⁹)'], ['Shielding', 'Cannot be shielded', 'Can be shielded']]),
      mistake('Gravitational field lines always point towards the mass, because gravity only attracts. Electric field lines point away from positive charges and towards negative charges.'),
      watch('Gravity dominates on large scales even though it is weaker, because large objects are nearly neutral overall (electric forces cancel) but their masses always add up.'),
      exercise('Exercise A · Fields', [
        q('Define a force field.', 'A region in which a body experiences a non-contact force'),
        q('State one similarity and one difference between gravitational and electric fields.', 'Both inverse-square laws / both have field strength and potential; gravity only attracts, electric can repel'),
        q('Explain why the field near the Earth\'s surface can be treated as uniform.', 'Over small heights compared with R, radial lines are almost parallel and g barely changes', undefined, 'P'),
        q('Explain why gravity, not the electric force, holds planets in orbit even though gravity is much weaker.', 'Planets and stars are electrically neutral overall so electric forces cancel; masses always add, so gravity dominates', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State two differences between gravitational fields and electric fields. [2]', 2, ['Gravitational acts on mass, electric acts on charge (B1)', 'Gravitational forces are always attractive; electric can attract or repel (B1)']),
      exam('Sketch the gravitational field lines near the Earth\'s surface and around the Earth as a whole. [2]', 2, ['Near surface: parallel, equally spaced lines pointing down (B1)', 'Whole Earth: radial lines pointing to the centre (B1)']),
      stretch('Fields as real things', [p('Faraday introduced field lines as a picture; Maxwell showed that changing electric and magnetic fields carry energy and momentum as light. Einstein\'s general relativity goes further and describes gravity not as a force at all but as the curvature of spacetime caused by mass, which is why light also bends round the Sun.')]),
      link('PMT\'s AQA Physics 3.7 notes on fields are on the Notes tab.')
    ],
    summary: ['Field: region where a body feels a non-contact force', 'Field lines: direction of force; density shows strength', 'Radial fields weaken with distance; uniform fields do not', 'Gravity and electric: both inverse square', 'Gravity only attracts; charges attract or repel'],
    checks: [mcq('lc-pfld-1', G1, 1, 'Which is true of gravitational forces?', ['They are always attractive', 'They can be repulsive', 'They can be shielded', 'They act only on charges'], 'Masses always attract.')],
    quiz: [
      mcq('lq-pfld-1', G1, 1, 'A force field is a region in which a body experiences…', ['a non-contact force', 'friction', 'a contact force', 'no force'], 'Definition.'),
      mcq('lq-pfld-2', G1, 1, 'Gravitational field lines around a planet are…', ['radial and pointing inwards', 'radial and pointing outwards', 'parallel', 'circular'], 'Attractive and radial.'),
      mcq('lq-pfld-3', G1, 2, 'A uniform field has…', ['parallel, equally spaced lines', 'radial lines', 'no lines', 'lines that cross'], 'Same everywhere.'),
      mcq('lq-pfld-4', G1, 2, 'Both gravitational and electric forces…', ['follow an inverse-square law', 'can repel', 'act on charge', 'can be shielded'], 'Similarity.'),
      short('lq-pfld-5', G1, 2, 'State two differences between gravitational and electric fields.', ['Act on mass vs charge', 'Gravity always attracts; electric can repel / gravity much weaker'], 'Two differences.', 2)
    ]
  },

  {
    id: 'l-phys-newtongrav', topicId: G2, subject: 'physics', title: 'Newton\'s law of gravitation', minutes: 30, mode: 'learn',
    intro: 'Every mass attracts every other mass. This lesson covers Newton\'s law of gravitation, the inverse-square relationship, point masses and spheres, and calculations from apples to the Moon.',
    blocks: [
      spec('Gravity as a universal attractive force acting between all matter (3.7.2.1)', 'Magnitude of force between point masses: F = Gm₁m₂/r² where G is the gravitational constant'),
      keyterms([['Newton\'s law of gravitation', 'The force between two point masses is proportional to the product of their masses and inversely proportional to the square of their separation.'], ['G', 'Gravitational constant, 6.67 × 10⁻¹¹ N m² kg⁻².'], ['Point mass', 'A mass treated as if concentrated at a point; a uniform sphere acts as a point mass at its centre.']]),
      prior(['(3.84 × 10⁸)² = ?', '1.47 × 10¹⁷'], ['Newton\'s third law for two bodies', 'Equal and opposite forces'], ['F ∝ 1/r²: triple r, F…', 'F/9']),
      h('Skill 1: the law'),
      f('F = Gm₁m₂ / r²'),
      diagram(invSqPic, 'Force against separation: each doubling of r quarters the force.'),
      p('**Why 1/r²:** imagine the field lines (or the "influence") of a mass spreading out evenly in all directions. At distance r they are spread over the surface of a sphere of area 4πr², so the density of lines, and the force, falls as 1/r². The force acts on both masses equally and oppositely (Newton\'s third law), so the Earth pulls you and you pull the Earth with the same force.'),
      ex('Example 1.1', 'Find the gravitational force between the Earth (5.97 × 10²⁴ kg) and the Moon (7.35 × 10²² kg), 3.84 × 10⁸ m apart.', ['F = Gm₁m₂/r²', '= 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 7.35 × 10²² ÷ (3.84 × 10⁸)²'], '1.98 × 10²⁰ N'),
      ex('Example 1.2', 'Find the force between two 70 kg people 1.0 m apart. Comment.', ['F = 6.67 × 10⁻¹¹ × 70 × 70 ÷ 1.0²'], '3.3 × 10⁻⁷ N: far too small to notice, which is why gravity only matters when at least one mass is enormous'),
      tryIt(num('lpngr-1', G2, 2, 'Two masses attract with force F. The separation is halved. New force as a multiple of F?', 4, 0, '1/(½)² = 4.')),
      mistake('r is the distance between the centres. For a satellite 400 km above the Earth, r = 6.37 × 10⁶ + 4.0 × 10⁵ = 6.77 × 10⁶ m, not 4.0 × 10⁵ m.'),
      exercise('Exercise B · Newton\'s law', [
        q('Find the force between two 1.0 kg masses 1.0 m apart.', '6.67 × 10⁻¹¹ N'),
        q('The force between two masses is 12 N. One mass is doubled and the separation tripled. Find the new force.', '12 × 2/9 = 2.67 N'),
        q('Show that the units of G are N m² kg⁻² and express them in base units.', 'G = Fr²/m₁m₂: N m² kg⁻² = kg m s⁻² m² kg⁻² = m³ kg⁻¹ s⁻²', undefined, 'P'),
        q('Explain why the Earth\'s acceleration towards a falling apple is unnoticeable even though the forces are equal.', 'Same force, but a = F/m and the Earth\'s mass is about 10²⁴ times bigger, so its acceleration is negligible', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State Newton\'s law of gravitation. [2]', 2, ['Force between two point masses is proportional to the product of the masses (B1)', 'and inversely proportional to the square of their separation (B1)']),
      exam('Calculate the gravitational force between the Earth and the Moon. Earth mass 5.97 × 10²⁴ kg, Moon mass 7.35 × 10²² kg, separation 3.84 × 10⁸ m. [2]', 2, ['Substitution into F = Gm₁m₂/r² (C1)', '2.0 × 10²⁰ N (A1)']),
      stretch('Measuring G', [p('Cavendish (1798) hung two small lead spheres on a thin wire near two large ones and measured the tiny twist as they attracted. From the twist he found the force, and so G. Because g = GM/R² was already known, this "weighed the Earth": M = gR²/G ≈ 6 × 10²⁴ kg.')]),
      link('PMT\'s AQA Physics 3.7 notes on gravitation are on the Notes tab.')
    ],
    summary: ['F = Gm₁m₂/r², always attractive', 'Inverse square: double r → F/4', 'r is centre to centre', 'Equal and opposite forces on both masses', 'G = 6.67 × 10⁻¹¹ N m² kg⁻²'],
    checks: [mcq('lc-pngr-1', G2, 1, 'If the distance between two masses triples, the force becomes…', ['F/9', 'F/3', '3F', '9F'], 'Inverse square.')],
    quiz: [
      num('lq-pngr-1', G2, 2, 'Earth–Moon force (×10²⁰ N)?', 1.98, 0.02, 'Gm₁m₂/r².'),
      mcq('lq-pngr-2', G2, 1, 'G has units…', ['N m² kg⁻²', 'N kg⁻¹', 'N m kg⁻¹', 'kg m⁻²'], 'Rearranged law.'),
      num('lq-pngr-3', G2, 2, 'Force 12 N; one mass doubled, separation tripled. New force (N)?', 2.67, 0.01, '12 × 2/9.'),
      mcq('lq-pngr-4', G2, 2, 'For a satellite 400 km above Earth, r is…', ['6.77 × 10⁶ m', '4.0 × 10⁵ m', '6.37 × 10⁶ m', '6.37 × 10⁵ m'], 'Centre to centre.'),
      short('lq-pngr-5', G2, 2, 'Explain why the gravitational force between everyday objects is not noticed.', ['G is extremely small', 'so unless one mass is huge the force is tiny (e.g. 10⁻⁷ N)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-gfield', topicId: G3, subject: 'physics', title: 'Gravitational field strength', minutes: 30, mode: 'learn',
    intro: 'Field strength tells you the force on each kilogram at a point. This lesson covers g = F/m, g = GM/r² for radial fields, how g varies with distance, and finding the point where two fields cancel.',
    blocks: [
      spec('Representation of a gravitational field by gravitational field lines (3.7.2.2)', 'g as force per unit mass as defined by g = F/m', 'Magnitude of g in a radial field given by g = GM/r²'),
      keyterms([['Gravitational field strength g', 'Force per unit mass at a point, g = F/m (N kg⁻¹); a vector towards the mass.'], ['Radial field', 'g = GM/r², falling as 1/r².'], ['Neutral point', 'Where the fields of two masses are equal and opposite, so the resultant g = 0.']]),
      prior(['F = Gm₁m₂/r²; divide by m₂', 'GM/r²'], ['√(7.35 × 10²²/5.97 × 10²⁴)', '0.111'], ['N kg⁻¹ is the same as…', 'm s⁻²']),
      h('Skill 1: definitions'),
      f('g = F / m        g = GM / r²'),
      p('**Why g = GM/r²:** put a test mass m in the field of mass M. The force is GMm/r², and dividing by m removes the test mass, leaving a quantity that depends only on M and r. That is what makes g a property of the field itself. Its units, N kg⁻¹, are equivalent to m s⁻², because g is also the free-fall acceleration (F = mg = ma).'),
      ex('Example 1.1', 'Find g at the Earth\'s surface and at the International Space Station, 400 km up.', ['Surface: g = GM/R² = 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ ÷ (6.37 × 10⁶)² = 9.81 N kg⁻¹', 'ISS: r = 6.77 × 10⁶ m', 'g = GM/r² = 8.69 N kg⁻¹'], '9.81 N kg⁻¹; 8.69 N kg⁻¹'),
      p('Astronauts on the ISS feel weightless not because there is no gravity (g is still 89% of its surface value) but because they and the station are in free fall together, continuously falling round the Earth.'),
      h('Skill 2: how g varies'),
      diagram(gGraphPic, 'g against distance from the centre of a planet of radius R.'),
      tryIt(num('lpgfs-1', G3, 1, 'g at the Earth\'s surface is 9.81 N kg⁻¹. What is g at a distance 2R from the centre?', 2.45, 0.01, 'g ∝ 1/r²: 9.81/4.')),
      h('Skill 3: the neutral point'),
      ex('Example 3.1', 'Find the distance from the Earth\'s centre where the Earth\'s and Moon\'s fields cancel. (M_E = 5.97 × 10²⁴ kg, M_M = 7.35 × 10²² kg, d = 3.84 × 10⁸ m)', ['Fields equal: GM_E/x² = GM_M/(d − x)²', 'Square root: x/(d − x) = √(M_E/M_M) = 9.01', 'x = 9.01(d − x) → x = 9.01d/10.01'], '3.46 × 10⁸ m (about 90% of the way to the Moon)'),
      mistake('At the neutral point the field strengths are equal, not the masses or the distances. Take square roots to avoid solving a quadratic.'),
      exercise('Exercise C · Field strength', [
        q('A 5.0 kg mass feels a gravitational force of 18.5 N on Mars. Find g there.', '3.7 N kg⁻¹'),
        q('Find g on the surface of Mars (M = 6.42 × 10²³ kg, R = 3.39 × 10⁶ m).', '3.73 N kg⁻¹'),
        q('At what height above the Earth\'s surface is g half its surface value?', 'r = √2 R = 9.01 × 10⁶ m; height 2.64 × 10⁶ m', undefined, 'P'),
        q('Explain why astronauts on the ISS appear weightless.', 'They and the station are in free fall, accelerating at g together, so there is no contact (reaction) force; gravity is still about 8.7 N kg⁻¹', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define gravitational field strength. [1]', 1, ['Force per unit mass (acting on a small test mass) (B1)']),
      exam('Calculate the gravitational field strength at a height of 400 km above the Earth\'s surface. [2]', 2, ['r = 6.77 × 10⁶ m used (C1)', 'g = 8.7 N kg⁻¹ (A1)']),
      stretch('Variation of g on Earth', [p('g at the surface varies from about 9.78 N kg⁻¹ at the equator to 9.83 N kg⁻¹ at the poles. The Earth bulges at the equator, so r is larger there, and the Earth\'s rotation uses part of gravity to provide the centripetal force, reducing the apparent g. Dense rock below the surface also gives local variations used in geological surveys.')]),
      link('PMT\'s AQA Physics 3.7 notes on gravitational field strength are on the Notes tab.')
    ],
    summary: ['g = F/m (N kg⁻¹ = m s⁻²)', 'Radial field: g = GM/r²', 'g ∝ 1/r² outside a planet', 'Neutral point: equal and opposite fields; use square roots', 'Weightlessness in orbit = free fall, not zero gravity'],
    checks: [mcq('lc-pgfs-1', G3, 1, 'The units of g are…', ['N kg⁻¹', 'N m²', 'J kg⁻¹', 'kg m⁻³'], 'Force per mass.')],
    quiz: [
      num('lq-pgfs-1', G3, 2, 'g (N kg⁻¹) at 400 km above Earth?', 8.69, 0.05, 'GM/r² with r = 6.77 × 10⁶.'),
      num('lq-pgfs-2', G3, 1, 'g at 2R if surface g = 9.81?', 2.45, 0.01, '÷ 4.'),
      num('lq-pgfs-3', G3, 2, 'g on Mars (M 6.42 × 10²³ kg, R 3.39 × 10⁶ m)?', 3.73, 0.03, 'GM/R².'),
      num('lq-pgfs-4', G3, 3, 'Earth–Moon neutral point distance from Earth (×10⁸ m)?', 3.46, 0.02, 'x = 9.01d/10.01.'),
      short('lq-pgfs-5', G3, 2, 'Explain why g = GM/r² does not depend on the mass of the object in the field.', ['Force GMm/r² is proportional to m', 'Dividing by m (force per unit mass) cancels it'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-gpotential', topicId: G4, subject: 'physics', title: 'Gravitational potential and potential energy', minutes: 45, mode: 'learn',
    intro: 'Potential tells you the energy per kilogram at a point in a field. This lesson covers gravitational potential V = −GM/r and why it is negative, potential difference and work done, equipotential surfaces, and the graphical links between g and V.',
    blocks: [
      spec('Understanding of definition of gravitational potential, including zero value at infinity (3.7.2.3)', 'Understanding of gravitational potential difference; work done in moving mass m given by ΔW = mΔV', 'Equipotential surfaces; idea that no work is done when moving along an equipotential surface', 'V in a radial field given by V = −GM/r', 'Significance of the negative sign', 'Graphical representations of variations of g and V with r', 'V related to g by g = −ΔV/Δr; ΔV from area under graph of g against r'),
      keyterms([['Gravitational potential V', 'Work done per unit mass to bring a small mass from infinity to that point (J kg⁻¹).'], ['Potential difference ΔV', 'Difference in potential between two points; work = mΔV.'], ['Equipotential', 'A surface on which every point has the same potential; no work is done moving along it.'], ['Escape velocity', 'Minimum launch speed to reach infinity: v = √(2GM/R).']]),
      prior(['GM_E for Earth (G × 5.97 × 10²⁴)', '3.98 × 10¹⁴ N m² kg⁻¹'], ['ΔEₚ = mgΔh is for…', 'a uniform field'], ['Gradient of a straight line', 'Δy/Δx']),
      h('Skill 1: potential and why it is negative'),
      f('V = −GM / r        ΔW = mΔV'),
      p('**Zero at infinity:** we choose V = 0 infinitely far away, where the field has no effect. **Why the sign is negative:** gravity is attractive, so bringing a mass in from infinity, the field does work on it (it would accelerate in by itself). Energy is released rather than supplied, so the work done by us per kilogram is negative, and potential is negative everywhere. The closer to the mass, the more negative V becomes: you are deeper in the "potential well" and need more energy to escape.'),
      ex('Example 1.1', 'Find the gravitational potential at the Earth\'s surface and 400 km above it, and the energy needed to raise a 1000 kg satellite between them.', ['V_surface = −GM/R = −6.25 × 10⁷ J kg⁻¹', 'V_400km = −GM/(6.77 × 10⁶) = −5.88 × 10⁷ J kg⁻¹', 'ΔW = mΔV = 1000 × (−5.88 × 10⁷ − (−6.25 × 10⁷))'], '3.7 × 10⁹ J'),
      mistake('mgΔh only works when g is constant (small height changes). For satellites and planets, use ΔW = mΔV with V = −GM/r.'),
      tryIt(num('lpgpot-1', G4, 2, 'Gravitational potential at the Earth\'s surface (×10⁷ J kg⁻¹, give the negative value)?', -6.25, 0.02, '−GM/R.')),
      h('Skill 2: equipotentials and graphs'),
      diagram(equipotPic, 'Left: equipotentials (dashed) cross field lines at right angles. Right: V against r.'),
      p('Equipotentials around a planet are concentric spheres. They are always perpendicular to field lines, because moving along an equipotential involves no change in potential, hence no work, so there can be no component of force along it. They get further apart with distance because the field weakens.'),
      f('g = −ΔV/Δr        ΔV = area under the g–r graph'),
      p('**Gradient of the V–r graph:** g is the negative of the potential gradient. The minus sign means the field points in the direction of decreasing potential, towards the mass, like a ball rolling downhill. **Area under the g–r graph** between two radii gives the potential difference between them, since ΔV = ∫g dr.'),
      h('Skill 3: escape velocity'),
      p('To escape completely, an object needs enough kinetic energy to climb from the surface (V = −GM/R) to infinity (V = 0): ½mv² = GMm/R, so **v = √(2GM/R)**. For the Earth, v = √(2 × 3.98 × 10¹⁴ ÷ 6.37 × 10⁶) = 11.2 km s⁻¹. It does not depend on the object\'s mass, and in practice rockets are not launched at escape speed but keep thrusting during the climb.'),
      exercise('Exercise D · Potential', [
        q('Find V at a distance 2R from the Earth\'s centre.', '−3.13 × 10⁷ J kg⁻¹'),
        q('How much work is needed to move a 50 kg mass from V = −40 MJ kg⁻¹ to V = −28 MJ kg⁻¹?', '50 × 12 × 10⁶ = 6.0 × 10⁸ J'),
        q('Calculate the escape velocity from Mars (M = 6.42 × 10²³ kg, R = 3.39 × 10⁶ m).', '5.03 km s⁻¹', undefined, 'P'),
        q('Explain why no work is done moving a satellite in a circular orbit.', 'It moves along an equipotential (constant r); force is perpendicular to motion', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Define gravitational potential at a point. [2]', 2, ['Work done per unit mass (B1)', 'to move a small mass from infinity to that point (B1)']),
      exam('Explain why gravitational potential is always negative. [2]', 2, ['Potential is zero at infinity (B1)', 'Gravity is attractive so work is done by the field / energy released as mass moves from infinity, so V < 0 (B1)']),
      exam('Calculate the energy needed to raise a 1000 kg satellite from the Earth\'s surface to a height of 400 km. [3]', 3, ['V values or ΔV = GM(1/R − 1/r) (C1)', 'ΔV = 3.69 × 10⁶ J kg⁻¹ (C1)', 'ΔW = 3.7 × 10⁹ J (A1)']),
      stretch('Gravitational potential energy', [p('The gravitational potential energy of a mass m at distance r is Eₚ = mV = −GMm/r. It is the energy of the pair of masses together, not of one alone. Near the surface, a change in height h gives ΔEₚ = GMm(1/R − 1/(R + h)) ≈ GMmh/R² = mgh, which is where the familiar formula comes from.')]),
      link('PMT\'s AQA Physics 3.7 notes on gravitational potential are on the Notes tab.')
    ],
    summary: ['V = −GM/r; zero at infinity, negative everywhere', 'Work = mΔV (use instead of mgh for large distances)', 'Equipotentials ⊥ field lines; no work along them', 'g = −ΔV/Δr; ΔV = area under g–r graph', 'Escape velocity √(2GM/R) = 11.2 km s⁻¹ for Earth'],
    checks: [mcq('lc-pgpot-1', G4, 2, 'The work done moving a mass along an equipotential is…', ['zero', 'mΔV with ΔV > 0', 'mgh', 'negative'], 'No change in V.')],
    quiz: [
      num('lq-pgpot-1', G4, 2, 'Energy (×10⁹ J) to raise 1000 kg from the surface to 400 km?', 3.69, 0.05, 'mΔV.'),
      num('lq-pgpot-2', G4, 2, 'Escape velocity from Earth (km s⁻¹)?', 11.2, 0.1, '√(2GM/R).'),
      mcq('lq-pgpot-3', G4, 2, 'Gravitational potential is negative because…', ['gravity is attractive and V = 0 at infinity', 'mass can be negative', 'g is negative', 'it is a vector'], 'Energy released bringing mass in.'),
      mcq('lq-pgpot-4', G4, 2, 'The gradient of a V–r graph gives…', ['−g', 'g²', 'the escape velocity', 'potential energy'], 'g = −ΔV/Δr.'),
      short('lq-pgpot-5', G4, 2, 'Explain why equipotentials are perpendicular to field lines.', ['No work done moving along an equipotential', 'So there is no component of force along it; force (field) must be perpendicular'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-phys-orbits', topicId: G5, subject: 'physics', title: 'Orbits of planets and satellites', minutes: 45, mode: 'learn',
    intro: 'A satellite is falling towards the Earth all the time, but moving sideways fast enough to keep missing it. This lesson covers orbital speed and period, Kepler\'s third law, energy in orbit, geostationary and low orbits, and escape velocity.',
    blocks: [
      spec('Orbital period and speed related to radius of circular orbit; derivation of T² ∝ r³ (3.7.2.4)', 'Energy considerations for an orbiting satellite; total energy of an orbiting satellite', 'Escape velocity', 'Synchronous orbits; use of satellites in low orbits and geostationary orbits, to include plane and radius of geostationary orbit'),
      keyterms([['Orbital speed', 'v = √(GM/r) for a circular orbit.'], ['Kepler\'s third law', 'T² ∝ r³ for bodies orbiting the same central mass.'], ['Synchronous orbit', 'Orbital period equals the rotation period of the body being orbited.'], ['Geostationary orbit', 'Synchronous orbit above the equator, moving west to east with T = 24 h, so it stays over one point.'], ['Low Earth orbit', 'A few hundred km up; short period; used for imaging, the ISS, and satellite internet.']]),
      prior(['Centripetal force', 'mv²/r'], ['v = 2πr/T', 'Speed in a circle'], ['Cube root of 7.5 × 10²²', '4.2 × 10⁷']),
      h('Skill 1: speed, period and Kepler\'s third law'),
      diagram(orbitPic, 'Gravity provides exactly the centripetal force needed for a circular orbit.'),
      p('**Derivation:** for a circular orbit gravity is the centripetal force: GMm/r² = mv²/r, so v² = GM/r. Substitute v = 2πr/T: 4π²r²/T² = GM/r, giving **T² = (4π²/GM) r³**. The satellite\'s mass m cancels, so every object at the same radius has the same speed and period, whatever its mass. Higher orbits are slower and take longer.'),
      ex('Example 1.1', 'Find the speed and period of the ISS at r = 6.77 × 10⁶ m.', ['v = √(GM/r) = √(3.98 × 10¹⁴ ÷ 6.77 × 10⁶)', '= 7.67 × 10³ m s⁻¹', 'T = 2πr/v = 5546 s'], '7.7 km s⁻¹; about 92 minutes'),
      tryIt(mcq('lporb-1', G5, 2, 'Satellite B orbits at 4 times the radius of satellite A. Its period is…', ['8 times A\'s', '4 times A\'s', '16 times A\'s', '2 times A\'s'], 'T ∝ r^1.5: 4^1.5 = 8.')),
      h('Skill 2: geostationary and low orbits'),
      ex('Example 2.1', 'Find the radius and height of a geostationary orbit.', ['T = 24 h = 86 400 s', 'r³ = GMT²/4π² = 3.98 × 10¹⁴ × 86 400² ÷ 4π²', 'r = 4.22 × 10⁷ m; height = r − R'], 'r = 4.2 × 10⁷ m; height 3.6 × 10⁷ m (36 000 km)'),
      table(['', 'Geostationary', 'Low Earth orbit'], [['Height', 'About 36 000 km', 'About 200 to 2000 km'], ['Period', '24 h, above equator, west to east', 'About 90 minutes'], ['Ground coverage', 'Fixed point; sees about a third of the Earth', 'Moves across the sky; small area at a time'], ['Uses', 'TV broadcasting, weather (fixed view), communications: dishes need not move', 'Imaging, spying, ISS, GPS-like constellations, low-latency internet'], ['Drawbacks', 'Long signal delay; poor coverage near poles', 'Need many satellites for continuous coverage']]),
      mistake('A geostationary satellite must be above the equator and orbit in the same direction as the Earth spins. A 24-hour orbit at another inclination is synchronous but not geostationary: it drifts north and south.'),
      h('Skill 3: energy in orbit'),
      p('From mv² = GMm/r, the **kinetic energy is GMm/2r**. The **potential energy is −GMm/r**. So the **total energy is −GMm/2r**. Moving to a higher orbit makes the total less negative (more energy needed), even though the satellite ends up moving more slowly: the gain in potential energy is twice the loss in kinetic energy. Atmospheric drag on low satellites removes energy, so they drop to lower orbits and speed up, until they burn up.'),
      ex('Example 3.1', 'Find the kinetic, potential and total energy of a 1000 kg satellite at r = 6.77 × 10⁶ m.', ['KE = GMm/2r = 2.94 × 10¹⁰ J', 'PE = −GMm/r = −5.88 × 10¹⁰ J', 'Total = −2.94 × 10¹⁰ J'], 'KE 2.94 × 10¹⁰ J, PE −5.88 × 10¹⁰ J, total −2.94 × 10¹⁰ J'),
      watch('Escape velocity (11.2 km s⁻¹ from the surface) is √2 times the orbital speed at the same radius. An object at orbital speed has total energy −GMm/2r; at escape speed its total energy is zero.'),
      exercise('Exercise E · Orbits', [
        q('Use Kepler\'s law to find the Moon\'s period (r = 3.84 × 10⁸ m).', 'T = 2π√(r³/GM) = 2.37 × 10⁶ s = 27.4 days'),
        q('Show that the speed of a geostationary satellite is about 3.1 km s⁻¹.', 'v = 2πr/T = 2π × 4.22 × 10⁷ ÷ 86 400 = 3.07 km s⁻¹'),
        q('Explain why a satellite in a lower orbit travels faster.', 'v = √(GM/r): stronger gravity at smaller r needs a larger centripetal acceleration v²/r', undefined, 'P'),
        q('A satellite loses energy to atmospheric drag. Explain what happens to its orbit and speed.', 'Total energy becomes more negative so r decreases; v = √(GM/r) increases; KE rises while PE falls by twice as much', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Show that for a satellite in a circular orbit T² ∝ r³. [3]', 3, ['GMm/r² = mv²/r (M1)', 'v = 2πr/T substituted (M1)', 'T² = 4π²r³/GM so T² ∝ r³ (A1)']),
      exam('State two features of a geostationary orbit and give one use. [3]', 3, ['Period 24 hours / same as Earth\'s rotation (B1)', 'Above the equator, moving west to east / same direction as Earth\'s rotation (B1)', 'Use: communications / TV broadcasting / weather (B1)']),
      stretch('Hohmann transfers', [p('To move from a low orbit to a high one, a spacecraft fires its engine briefly to enter an elliptical transfer orbit whose low point touches the first orbit and high point touches the second, then fires again at the high point to circularise. It is the most fuel-efficient two-burn route, and it is how geostationary satellites are placed.')]),
      link('PMT\'s AQA Physics 3.7 notes on orbits are on the Notes tab.')
    ],
    summary: ['GMm/r² = mv²/r: v = √(GM/r), independent of m', 'T² = (4π²/GM) r³ (Kepler 3)', 'Geostationary: T = 24 h, equatorial, r ≈ 4.2 × 10⁷ m', 'KE = GMm/2r, PE = −GMm/r, total = −GMm/2r', 'Escape velocity = √2 × orbital speed at the same r'],
    checks: [mcq('lc-porb-1', G5, 2, 'A satellite moves to a higher circular orbit. Its speed…', ['decreases', 'increases', 'stays the same', 'becomes zero'], 'v = √(GM/r).')],
    quiz: [
      num('lq-porb-1', G5, 2, 'ISS orbital speed (km s⁻¹) at r = 6.77 × 10⁶ m?', 7.67, 0.05, '√(GM/r).'),
      num('lq-porb-2', G5, 3, 'Geostationary orbit radius (×10⁷ m)?', 4.22, 0.03, '(GMT²/4π²)^(1/3).'),
      num('lq-porb-3', G5, 2, 'ISS period (minutes)?', 92.4, 1, '2πr/v.'),
      mcq('lq-porb-4', G5, 2, 'The total energy of a satellite in circular orbit is…', ['−GMm/2r', 'GMm/2r', '−GMm/r', 'zero'], 'KE + PE.'),
      short('lq-porb-5', G5, 2, 'Give one advantage and one disadvantage of geostationary satellites for communication.', ['Advantage: stays above one point so dishes need not track it', 'Disadvantage: large height gives signal delay / poor polar coverage'], 'Two points.', 2)
    ]
  }
]
