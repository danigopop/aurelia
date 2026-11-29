import type { Lesson } from '../types'
import { ex, exam, f, h, mcq, mistake, num, p, recap, short, stretch, table, tip, tryIt } from './helpers'

// AQA 7408 3.7.3 Electric fields. Values from the AQA data booklet: ε₀ = 8.85 × 10⁻¹² F m⁻¹, e = 1.60 × 10⁻¹⁹ C,
// mₑ = 9.11 × 10⁻³¹ kg, 1/(4πε₀) ≈ 8.99 × 10⁹ N m² C⁻².

const T6 = 'physics-fields-6', T7 = 'physics-fields-7', T8 = 'physics-fields-8'

export const physicsFieldLessons: Lesson[] = [
  {
    id: 'l-phys-coulomb', topicId: T6, subject: 'physics', title: "Coulomb's law", minutes: 35, mode: 'learn',
    intro: 'Every electric field question starts here: the force between two charges. You will build the law up, see why it has the same shape as gravity, and practise the calculations and comparisons examiners ask for.',
    blocks: [
      recap('Recap from GCSE and Year 12', [
        p('Charge is measured in **coulombs (C)**. Like charges repel, unlike charges attract. The smallest free charge is the electron\'s, −e = −1.60 × 10⁻¹⁹ C. A **field** is a region where a body experiences a non-contact force: a charge feels a force in an electric field, just as a mass does in a gravitational field.')
      ]),
      h('The law'),
      p('Coulomb found that the force between two **point charges** Q₁ and Q₂ separated by a distance r:\n• is proportional to the product of the charges, Q₁Q₂\n• is inversely proportional to the square of the separation, 1/r²\nThe constant of proportionality is 1/(4πε₀), where ε₀ is the **permittivity of free space**.'),
      f('F = Q₁Q₂ / (4πε₀r²)', "Coulomb's law"),
      table(['Symbol', 'Meaning', 'Unit'], [
        ['F', 'force on each charge (equal and opposite, Newton\'s 3rd law)', 'N'],
        ['Q₁, Q₂', 'the two charges', 'C'],
        ['r', 'distance between the centres', 'm'],
        ['ε₀', 'permittivity of free space, 8.85 × 10⁻¹² F m⁻¹', 'F m⁻¹']
      ]),
      tip('1/(4πε₀) = 8.99 × 10⁹ N m² C⁻². Work it out once on your calculator and store it. It saves time and avoids bracket errors.'),
      p('The law applies to **point charges**. A uniformly charged sphere behaves as if all its charge were at its centre, so measure r from the centre. For charges in **air**, use ε₀ (air\'s permittivity is almost the same as a vacuum\'s).\n**Sign**: if you substitute the signs of the charges, a **positive** F means repulsion and a **negative** F means attraction. Many people prefer to calculate the size, then state the direction in words.'),
      ex('Worked example 1: the basic calculation',
        'Two small charged spheres carry +2.0 µC and −3.0 µC. Their centres are 5.0 cm apart in air. Calculate the force between them.',
        ['Convert to SI units: Q₁ = 2.0 × 10⁻⁶ C, Q₂ = 3.0 × 10⁻⁶ C (size), r = 0.050 m.',
          'F = (8.99 × 10⁹ × 2.0 × 10⁻⁶ × 3.0 × 10⁻⁶) ÷ 0.050²',
          'Numerator: 8.99 × 10⁹ × 6.0 × 10⁻¹² = 5.39 × 10⁻²',
          'Denominator: 0.050² = 2.5 × 10⁻³',
          'F = 5.39 × 10⁻² ÷ 2.5 × 10⁻³ = 21.6 N',
          'Opposite signs, so the force is **attractive**.'],
        'F ≈ 22 N, attractive'),
      tryIt(num('lfd-c-1', T6, 1, 'Two charges of +4.0 nC are 2.0 cm apart in air. Calculate the size of the force between them, in N.', 3.6e-4, 0.1e-4, 'F = 8.99 × 10⁹ × (4.0 × 10⁻⁹)² ÷ 0.020² = 8.99 × 10⁹ × 1.6 × 10⁻¹⁷ ÷ 4.0 × 10⁻⁴ = 3.6 × 10⁻⁴ N (repulsive).', 'N')),
      h('The inverse square law in action'),
      p('Because F ∝ 1/r², changing the separation has a big effect: double r and F falls to a **quarter**; triple r and F falls to a **ninth**; halve r and F becomes **four times** bigger. Ratio questions like this are quick marks if you don\'t recalculate from scratch.'),
      ex('Worked example 2: ratio reasoning',
        'The force between two charges is 0.80 N. The separation is increased from 3.0 cm to 12 cm and one of the charges is doubled. Find the new force.',
        ['Separation × 4, so the force is divided by 4² = 16.',
          'One charge × 2, so the force is multiplied by 2.',
          'New force = 0.80 × 2 ÷ 16 = 0.10 N.'],
        '0.10 N'),
      tryIt(mcq('lfd-c-2', T6, 2, 'The separation between two point charges is reduced to one third of its original value. The force becomes…', ['9 times larger', '3 times larger', '1/9 of the original', '1/3 of the original'], 'F ∝ 1/r². r → r/3 gives F × 3² = 9F.')),
      h('Electric force versus gravity'),
      p('Coulomb\'s law has the same inverse-square shape as Newton\'s law of gravitation, F = Gm₁m₂/r². But the sizes are wildly different. Between subatomic particles, the electric force utterly dominates, which is why gravity is ignored in particle physics.'),
      ex('Worked example 3: the hydrogen atom',
        'In a hydrogen atom the electron and proton are 5.3 × 10⁻¹¹ m apart. Compare the electrostatic and gravitational forces between them. (mₑ = 9.11 × 10⁻³¹ kg, mₚ = 1.67 × 10⁻²⁷ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻²)',
        ['r² = (5.3 × 10⁻¹¹)² = 2.81 × 10⁻²¹ m²',
          'Electric: F = 8.99 × 10⁹ × (1.60 × 10⁻¹⁹)² ÷ 2.81 × 10⁻²¹ = 8.2 × 10⁻⁸ N',
          'Gravitational: F = 6.67 × 10⁻¹¹ × 9.11 × 10⁻³¹ × 1.67 × 10⁻²⁷ ÷ 2.81 × 10⁻²¹ = 3.6 × 10⁻⁴⁷ N',
          'Ratio: 8.2 × 10⁻⁸ ÷ 3.6 × 10⁻⁴⁷ ≈ 2 × 10³⁹'],
        'The electric force is about 10³⁹ times larger, so gravity is negligible on this scale.'),
      tip('The r² cancels in the ratio, so you can compare the forces without knowing r at all: ratio = (e²/4πε₀) ÷ (Gmₑmₚ). Examiners like this shortcut.'),
      stretch('Forces from more than one charge', [
        p('Forces are vectors, so with three or more charges, work out each force separately and add them as vectors. Along a line, that means choosing a positive direction and adding with signs. At an angle, resolve into components first.'),
        ex('Worked example 4: a charge between two others',
          'A +1.0 nC charge sits on a line, 2.0 cm from a +4.0 nC charge on its left and 3.0 cm from a +9.0 nC charge on its right. Find the resultant force on it.',
          ['Force from left charge (pushes right): 8.99 × 10⁹ × 4.0 × 10⁻⁹ × 1.0 × 10⁻⁹ ÷ 0.020² = 9.0 × 10⁻⁵ N to the right',
            'Force from right charge (pushes left): 8.99 × 10⁹ × 9.0 × 10⁻⁹ × 1.0 × 10⁻⁹ ÷ 0.030² = 9.0 × 10⁻⁵ N to the left',
            'They are equal and opposite.'],
          'Resultant force = 0: this point is where the two fields cancel (a "neutral point").'),
        tryIt(num('lfd-c-3', T6, 3, 'Charges of +2.0 µC and +8.0 µC are 30 cm apart. How far from the +2.0 µC charge, in cm, is the point between them where a third charge feels no resultant force?', 10, 0.2, 'Need 2/x² = 8/(30 − x)², so (30 − x)/x = 2, giving 30 = 3x and x = 10 cm.', 'cm'))
      ]),
      mistake('Forgetting to square r, or leaving r in cm. Write r in metres first, then square it, every time.'),
      exam('Two identical small conducting spheres, each of mass 0.20 g, hang from the same point on insulating threads. Each carries the same charge Q. They repel and settle with their centres 4.0 cm apart, each thread at 10° to the vertical.\n(a) Show that the electrostatic force on each sphere is about 3.5 × 10⁻⁴ N. [2]\n(b) Calculate Q. [2]', 4, [
        '(a) Resolve: F = mg tan 10°',
        '(a) F = 0.20 × 10⁻³ × 9.81 × tan 10° = 3.46 × 10⁻⁴ N',
        '(b) Q² = F × 4πε₀ × r² = 3.46 × 10⁻⁴ × 0.040² ÷ 8.99 × 10⁹',
        '(b) Q = 7.8 × 10⁻⁹ C'
      ], 'For hanging-sphere questions, draw the three forces (weight, tension, electric force) and use tan θ = F ÷ mg.')
    ],
    summary: ['F = Q₁Q₂ / (4πε₀r²): inverse square law', 'Positive F = repulsion, negative F = attraction', 'r is measured between centres, in metres', 'Double r → quarter the force', 'Between particles, the electric force is about 10³⁶ to 10³⁹ times gravity'],
    checks: [
      num('lc-cl-1', T6, 2, 'Calculate the force, in N, between two protons 1.0 × 10⁻¹⁵ m apart (e = 1.60 × 10⁻¹⁹ C).', 230, 5, 'F = 8.99 × 10⁹ × (1.60 × 10⁻¹⁹)² ÷ (1.0 × 10⁻¹⁵)² = 230 N. Huge for two particles, which is why the strong force is needed to hold nuclei together.', 'N'),
      mcq('lc-cl-2', T6, 1, 'What is the unit of ε₀?', ['F m⁻¹', 'N m² C⁻²', 'C m⁻¹', 'N C⁻¹'], 'Permittivity is measured in farads per metre.'),
      mcq('lc-cl-3', T6, 2, 'Why can gravity be ignored when two electrons interact?', ['The electrostatic force is many orders of magnitude larger', 'Electrons have no mass', 'Gravity is only attractive', 'Gravity does not follow an inverse square law'], 'The ratio is around 10⁴², so gravity is negligible.')
    ]
  },

  {
    id: 'l-phys-efield', topicId: T7, subject: 'physics', title: 'Electric field strength', minutes: 40, mode: 'learn',
    intro: 'Electric field strength tells you the force per coulomb at a point. You will learn radial and uniform fields, draw field patterns, and model a charged particle moving through parallel plates, the setup behind cathode ray tubes and mass spectrometers.',
    blocks: [
      h('Defining field strength'),
      p('Rather than calculating the force between two particular charges, we describe the field itself. The **electric field strength E** at a point is the **force per unit positive charge** placed at that point.'),
      f('E = F / Q', 'Definition'),
      p('E is a **vector**. Its direction is the direction of the force on a **positive** test charge. Units: N C⁻¹ (equivalently V m⁻¹, as you\'ll see). A negative charge in the field feels a force **opposite** to E.'),
      h('Field lines'),
      p('Field lines show the direction a positive charge would be pushed. They start on positive charges and end on negative ones, never cross, and their **spacing** shows strength: closer lines mean a stronger field.\n• Around a point charge the lines are **radial**: outward for +, inward for −.\n• Between two oppositely charged parallel plates the lines are **parallel and equally spaced**: a **uniform field**, with the same E everywhere except near the edges.'),
      h('Radial fields: point charges'),
      p('Put a test charge q at distance r from a point charge Q. Coulomb gives F = Qq/(4πε₀r²). Divide by q:'),
      f('E = Q / (4πε₀r²)', 'Radial field of a point charge'),
      ex('Worked example 1: radial field',
        'Calculate the electric field strength 3.0 cm from a +5.0 nC point charge, and the force on an electron placed there.',
        ['E = 8.99 × 10⁹ × 5.0 × 10⁻⁹ ÷ 0.030²',
          '= 44.95 ÷ 9.0 × 10⁻⁴ = 5.0 × 10⁴ N C⁻¹, pointing away from the charge',
          'Force on the electron: F = Eq = 5.0 × 10⁴ × 1.60 × 10⁻¹⁹ = 8.0 × 10⁻¹⁵ N',
          'The electron is negative, so the force is **towards** the +5.0 nC charge.'],
        'E = 5.0 × 10⁴ N C⁻¹ outward; F = 8.0 × 10⁻¹⁵ N towards the charge'),
      tryIt(mcq('lfd-e-1', T7, 1, 'The distance from a point charge is doubled. The electric field strength becomes…', ['a quarter', 'a half', 'double', 'unchanged'], 'Radial E ∝ 1/r².')),
      h('Uniform fields: parallel plates'),
      p('Connect two parallel plates, a distance d apart, to a potential difference V. The field between them is uniform:'),
      f('E = V / d', 'Uniform field between plates'),
      p('This is why N C⁻¹ and V m⁻¹ are the same unit. Doubling the voltage doubles E; moving the plates twice as far apart halves it.'),
      tryIt(num('lfd-e-2', T7, 1, 'Two plates 2.5 cm apart are connected to a 500 V supply. Calculate the field strength between them, in V m⁻¹.', 2.0e4, 0.05e4, 'E = V/d = 500 ÷ 0.025 = 2.0 × 10⁴ V m⁻¹.', 'V m⁻¹')),
      h('Charged particles moving through a uniform field'),
      p('A charged particle entering a uniform field **at right angles** to it behaves exactly like a projectile in gravity:\n• **Along** the plates there is no force, so velocity is constant: x = vt.\n• **Across** the plates there is a constant force F = EQ, so a constant acceleration a = EQ/m. Use suvat: y = ½at².\nThe path is a **parabola**.'),
      ex('Worked example 2: deflecting an electron',
        'An electron enters the uniform field of Worked example 2 (E = 2.0 × 10⁴ V m⁻¹) midway between the plates, moving parallel to them at 2.0 × 10⁷ m s⁻¹. The plates are 5.0 cm long. Find its vertical deflection as it leaves the plates.',
        ['Force: F = EQ = 2.0 × 10⁴ × 1.60 × 10⁻¹⁹ = 3.2 × 10⁻¹⁵ N (towards the positive plate)',
          'Acceleration: a = F/m = 3.2 × 10⁻¹⁵ ÷ 9.11 × 10⁻³¹ = 3.5 × 10¹⁵ m s⁻²',
          'Time between plates (horizontal, constant speed): t = 0.050 ÷ 2.0 × 10⁷ = 2.5 × 10⁻⁹ s',
          'Vertical deflection: y = ½at² = 0.5 × 3.5 × 10¹⁵ × (2.5 × 10⁻⁹)² = 1.1 × 10⁻² m',
          'Check: it started 1.25 cm from each plate, so 1.1 cm means it just misses the plate.'],
        'About 1.1 cm towards the positive plate'),
      tip('Gravity on an electron (≈ 9 × 10⁻³⁰ N) is about 10¹⁵ times smaller than the electric force here. Say so if asked why you ignored it.'),
      tryIt(short('lfd-e-3', T7, 2, 'An alpha particle and a proton enter the same uniform field at the same speed, at right angles to it. Explain which is deflected more.', ['Alpha has twice the charge, so twice the force', 'Alpha has about four times the mass', 'So its acceleration (F/m) is about half the proton\'s', 'Same time in the field, so the proton is deflected more'], 'a = EQ/m: alpha has Q/m = 2e/4u = half the proton\'s e/1u, so it deflects about half as much.')),
      stretch('Fields that combine, and a link to Millikan', [
        p('Field strengths from several charges add as **vectors**, just like forces. Midway between two equal like charges, the fields cancel (E = 0); midway between equal unlike charges, they add.'),
        p('In a uniform vertical field, a charged oil drop can be held still when the electric force balances its weight: QV/d = mg. Millikan used this to show that charge comes in multiples of e. If you see "stationary drop between plates", write QV/d = mg straight away.'),
        tryIt(num('lfd-e-4', T7, 3, 'An oil drop of mass 4.9 × 10⁻¹⁵ kg is held stationary between plates 1.0 cm apart with 1500 V across them. How many electrons\' worth of charge does it carry?', 2, 0.1, 'Q = mgd/V = 4.9 × 10⁻¹⁵ × 9.81 × 0.010 ÷ 1500 = 3.2 × 10⁻¹⁹ C = 2e.', 'electrons'))
      ]),
      mistake('Using E = V/d for a point charge, or E = Q/(4πε₀r²) for plates. V/d is only for **uniform** fields between plates; the 1/r² formula is only for **radial** fields.'),
      exam('A beam of electrons travelling at 3.0 × 10⁷ m s⁻¹ passes between two horizontal plates 6.0 cm long and 2.0 cm apart, with a p.d. of 400 V between them.\n(a) Calculate the vertical acceleration of an electron between the plates. [2]\n(b) Calculate the vertical component of velocity of an electron as it leaves the plates. [2]', 4, [
        '(a) E = 400 ÷ 0.020 = 2.0 × 10⁴ V m⁻¹ and F = Ee = 3.2 × 10⁻¹⁵ N',
        '(a) a = F/m = 3.5 × 10¹⁵ m s⁻²',
        '(b) t = 0.060 ÷ 3.0 × 10⁷ = 2.0 × 10⁻⁹ s',
        '(b) v = at = 3.5 × 10¹⁵ × 2.0 × 10⁻⁹ = 7.0 × 10⁶ m s⁻¹'
      ], 'Treat horizontal and vertical completely separately, exactly as for projectiles.')
    ],
    summary: ['E = F/Q: force per unit positive charge (vector)', 'Radial: E = Q/(4πε₀r²) ∝ 1/r²', 'Uniform: E = V/d between parallel plates', 'N C⁻¹ = V m⁻¹', 'Charges crossing a uniform field follow a parabola: constant velocity along, constant acceleration across'],
    checks: [
      mcq('lc-ef-1', T7, 1, 'The direction of an electric field is the direction of the force on…', ['a positive charge', 'a negative charge', 'an electron', 'any mass'], 'By definition, a positive test charge.'),
      num('lc-ef-2', T7, 2, 'Calculate the force, in N, on a proton in a uniform field made by 2000 V across plates 4.0 cm apart.', 8.0e-15, 0.1e-15, 'E = 2000/0.040 = 5.0 × 10⁴ V m⁻¹; F = 5.0 × 10⁴ × 1.60 × 10⁻¹⁹ = 8.0 × 10⁻¹⁵ N.', 'N'),
      mcq('lc-ef-3', T7, 2, 'The p.d. across a pair of plates is doubled and their separation is doubled. The field strength…', ['stays the same', 'doubles', 'halves', 'quadruples'], 'E = V/d: 2V/2d = V/d.')
    ]
  },

  {
    id: 'l-phys-epotential', topicId: T8, subject: 'physics', title: 'Electric potential and comparing fields', minutes: 40, mode: 'learn',
    intro: 'Potential is the energy view of a field. This lesson defines it, links it to field strength through gradients and areas, and finishes with the gravity-versus-electric comparison that appears on almost every Paper 2.',
    blocks: [
      recap('Recap: gravitational potential', [
        p('You met gravitational potential: V = −GM/r, the work done per unit mass to bring a mass from infinity to that point. Electric potential is the same idea, with charge instead of mass, and one big difference: it can be positive or negative.')
      ]),
      h('What electric potential means'),
      p('The **electric potential V** at a point is the **work done per unit positive charge** in bringing a small positive test charge from **infinity** to that point. Potential is zero at infinity, and it is a **scalar** (no direction).'),
      f('V = Q / (4πε₀r)', 'Potential of a point charge'),
      p('• Near a **positive** charge, V is **positive**: you must do work to push a positive charge towards it (repulsion).\n• Near a **negative** charge, V is **negative**: the field does work for you as a positive charge falls in (attraction).\n• V ∝ 1/r, **not** 1/r². Double the distance, halve the potential.'),
      ex('Worked example 1: potential at a point',
        'Calculate the electric potential 0.20 m from a +8.0 nC point charge.',
        ['V = 8.99 × 10⁹ × 8.0 × 10⁻⁹ ÷ 0.20', '= 71.9 ÷ 0.20 = 360 V'],
        'V ≈ 360 V (positive, because the charge is positive)'),
      h('Work done moving a charge'),
      p('The **potential difference** between two points is the work done per coulomb moving between them. So moving charge Q through a p.d. ΔV takes work:'),
      f('ΔW = QΔV', 'Work done'),
      ex('Worked example 2: moving a charge closer',
        'How much work is needed to move a +2.0 nC charge from 0.20 m to 0.10 m from the +8.0 nC charge above?',
        ['Potential at 0.10 m: V = 8.99 × 10⁹ × 8.0 × 10⁻⁹ ÷ 0.10 = 719 V',
          'ΔV = 719 − 360 = 359 V',
          'W = QΔV = 2.0 × 10⁻⁹ × 359 = 7.2 × 10⁻⁷ J',
          'Positive: work must be done against the repulsion.'],
        '7.2 × 10⁻⁷ J'),
      tryIt(num('lfd-v-1', T8, 2, 'An electron is accelerated from rest through a p.d. of 2000 V. Calculate its final speed, in m s⁻¹.', 2.65e7, 0.05e7, 'Energy gained = eV = 1.60 × 10⁻¹⁹ × 2000 = 3.2 × 10⁻¹⁶ J = ½mv². v = √(2 × 3.2 × 10⁻¹⁶ ÷ 9.11 × 10⁻³¹) = 2.65 × 10⁷ m s⁻¹.', 'm s⁻¹')),
      h('Equipotentials'),
      p('An **equipotential** is a surface on which every point has the same potential. Moving along one takes **no work** (ΔV = 0). Equipotentials are always **perpendicular** to field lines.\n• Point charge: concentric spheres, closer together near the charge.\n• Parallel plates: flat planes parallel to the plates, equally spaced.'),
      h('Linking potential and field strength'),
      p('Field strength is the **potential gradient**: how quickly V changes with distance.'),
      f('E = −ΔV/Δr', 'Field strength from potential'),
      p('Two graph skills come from this:\n• The **gradient** of a V–r graph at a point gives −E there.\n• The **area** under an E–r graph between two distances gives the **potential difference** between them.\nFor uniform fields this is just E = V/d.'),
      tryIt(mcq('lfd-v-2', T8, 2, 'What does the area under a graph of electric field strength against distance represent?', ['Potential difference', 'Force', 'Work done on 1 kg', 'Charge'], 'Area under E–r = ∫E dr = ΔV.')),
      h('Gravitational and electric fields compared'),
      p('AQA often asks for similarities and differences. Learn this table.'),
      table(['', 'Gravitational', 'Electric'], [
        ['Acts on', 'mass', 'charge'],
        ['Force law', 'F = Gm₁m₂/r²', 'F = Q₁Q₂/(4πε₀r²)'],
        ['Field strength', 'g = F/m = GM/r²', 'E = F/Q = Q/(4πε₀r²)'],
        ['Potential', 'V = −GM/r (always negative)', 'V = Q/(4πε₀r) (sign of Q)'],
        ['Nature of force', 'attractive only', 'attractive or repulsive'],
        ['Uniform field', 'near Earth\'s surface', 'between parallel plates'],
        ['Similar', 'both inverse square; potential ∝ 1/r; potential zero at infinity; E and g are potential gradients', '']
      ]),
      stretch('Potential energy of a pair of charges', [
        p('The electric potential energy of two charges is Eₚ = Q₁Q₂/(4πε₀r). Two protons pushed together gain energy; that is the barrier fusion must overcome. Set the kinetic energy of an alpha particle equal to this to find its **distance of closest approach** to a nucleus (Rutherford scattering).'),
        tryIt(num('lfd-v-3', T8, 3, 'An alpha particle (charge +2e) with kinetic energy 5.0 MeV heads straight at a gold nucleus (charge +79e). Calculate its distance of closest approach, in m. (1 MeV = 1.60 × 10⁻¹³ J)', 4.5e-14, 0.1e-14, 'KE = Q₁Q₂/(4πε₀r), so r = 8.99 × 10⁹ × 2 × 79 × (1.60 × 10⁻¹⁹)² ÷ (5.0 × 1.60 × 10⁻¹³) = 4.5 × 10⁻¹⁴ m.', 'm'))
      ]),
      mistake('Using 1/r² for potential. Potential goes as 1/r; field strength and force go as 1/r². A quick check: the formula with the square is the one with "strength" or "force" in its name.'),
      exam('(a) State two similarities and two differences between the gravitational field of a point mass and the electric field of a point charge. [4]\n(b) A sphere carries a charge of +6.0 nC. Calculate the work done in moving a +1.5 nC charge from infinity to a point 0.15 m from the centre of the sphere. [2]', 6, [
        '(a) Similarity: both follow an inverse square law (for force/field strength)',
        '(a) Similarity: potential ∝ 1/r and is zero at infinity (or both are radial / potential gradient)',
        '(a) Difference: gravity acts on mass, electric acts on charge',
        '(a) Difference: gravity only attractive, electric attractive or repulsive (or V always negative vs sign of Q)',
        '(b) V = 8.99 × 10⁹ × 6.0 × 10⁻⁹ ÷ 0.15 = 360 V',
        '(b) W = QV = 1.5 × 10⁻⁹ × 360 = 5.4 × 10⁻⁷ J'
      ], 'In "state similarities" questions, each point needs to be about both fields: "both are inverse square", not just "gravity is inverse square".')
    ],
    summary: ['V = work done per unit positive charge from infinity; scalar; zero at infinity', 'V = Q/(4πε₀r): positive near +, negative near −; ∝ 1/r', 'W = QΔV', 'Equipotentials ⟂ field lines; no work moving along them', 'E = −ΔV/Δr: gradient of V–r; area under E–r = ΔV'],
    checks: [
      mcq('lc-ep-1', T8, 1, 'Electric potential is…', ['a scalar', 'a vector', 'always negative', 'measured in N C⁻¹'], 'Potential has size only. Its unit is the volt.'),
      num('lc-ep-2', T8, 2, 'Calculate the potential, in V, 5.0 cm from a −2.0 nC charge.', -360, 5, 'V = 8.99 × 10⁹ × (−2.0 × 10⁻⁹) ÷ 0.050 = −360 V.', 'V'),
      mcq('lc-ep-3', T8, 2, 'How much work is done moving a 3 µC charge 10 cm along an equipotential?', ['Zero', '3 µJ', '0.3 µJ', 'It depends on the field strength'], 'ΔV = 0 along an equipotential, so W = QΔV = 0.')
    ]
  }
]
