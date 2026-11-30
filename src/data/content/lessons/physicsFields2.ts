import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, link, mcq, mistake, notation, num, p, prior, problem, q, recap, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { capCircuit, circlePath, dielectric, energyArea, fluxAngle, rotatingCoil, scope, transformer, wireForce } from './physicsFieldDiagrams'

// AQA 7408 3.7.4 Capacitance (except charge/discharge, which is the older RC lesson) and 3.7.5 Magnetic fields.
// Full-depth format: prior check, spec box, diagrams, worked examples, exercises with answers, exam questions, end quiz.

const t = (n: number) => `physics-fields-${n}`

export const physicsFieldLessons2: Lesson[] = [
  {
    id: 'l-phys-capacitance', topicId: t(9), subject: 'physics', title: 'Capacitance', minutes: 45, mode: 'learn',
    intro: 'What a capacitor is, what happens to the charges as it charges, what a farad is, and how charge and p.d. are linked. The foundation for every other capacitor lesson.',
    blocks: [
      spec('Define capacitance, C = Q/V, and use the farad (3.7.4.1)', 'Describe what happens to the charges on the plates as a capacitor charges', 'Interpret the Q–V graph for a capacitor', 'Link charge to current: ΔQ = IΔt'),
      prior(
        ['What is electric current?', 'The rate of flow of charge, I = ΔQ/Δt.'],
        ['What is the charge on one electron?', '−1.60 × 10⁻¹⁹ C.'],
        ['Write 470 µF in farads.', '4.70 × 10⁻⁴ F.']
      ),
      h('What a capacitor is'),
      p('A capacitor is **two conducting plates separated by an insulator** (the dielectric, which can just be air). It is drawn as two short parallel lines.'),
      diagram(capCircuit, 'Charging: the battery pulls electrons off one plate and pushes the same number onto the other. The plates end up with charges +Q and −Q. Charge flows round the circuit, never across the gap. The graph shows Q ∝ V, with gradient C.'),
      p('When it is connected to a battery:\n1. Electrons flow from the negative terminal onto one plate, which becomes negatively charged.\n2. The same number of electrons are pulled off the other plate towards the positive terminal, so it becomes positive.\n3. As charge builds up, the p.d. across the capacitor rises. Charging stops when the capacitor\'s p.d. equals the battery\'s e.m.f.\nA current flows in the wires **only while the capacitor is charging**. Once it is full, the current is zero.'),
      watch('"The charge on a capacitor" means Q, the size of the charge on **either** plate. The total charge on the whole capacitor is +Q + (−Q) = 0.'),
      h('Capacitance'),
      f('C = Q / V', 'Capacitance: the charge stored per unit p.d.'),
      p('**Capacitance** is the charge stored per unit potential difference across the capacitor. The unit is the **farad (F)**: 1 F = 1 C V⁻¹. One farad is enormous, so real values are usually in µF (10⁻⁶ F), nF (10⁻⁹ F) or pF (10⁻¹² F).\nBecause Q = CV, a graph of Q against V is a **straight line through the origin with gradient C**. A bigger capacitance stores more charge at the same p.d.'),
      notation('Prefixes trip people up more than the physics. µ = 10⁻⁶, n = 10⁻⁹, p = 10⁻¹². Convert to farads before you calculate, and convert back at the end if the question asks for µF.'),
      ex('Example 1: charge and electrons', 'A 470 µF capacitor is charged to 12 V. How much charge is stored, and how many electrons have moved from one plate to the other?', ['Q = CV = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C', 'Number of electrons = Q/e = 5.64 × 10⁻³ ÷ 1.60 × 10⁻¹⁹', '= 3.5 × 10¹⁶'], '5.6 mC; 3.5 × 10¹⁶ electrons'),
      tryIt(num('lpc-1', t(9), 1, 'A capacitor stores 2.0 × 10⁻⁴ C at 50 V. Find its capacitance in µF.', 4, 0.01, 'C = Q/V = 2.0 × 10⁻⁴ / 50 = 4.0 × 10⁻⁶ F = 4.0 µF.', 'µF')),
      ex('Example 2: charging with a constant current', 'A capacitor is charged by a constant current of 25 µA. After 40 s the p.d. across it is 5.0 V. Find its capacitance.', ['Charge delivered: Q = It = 25 × 10⁻⁶ × 40 = 1.0 × 10⁻³ C', 'C = Q/V = 1.0 × 10⁻³ ÷ 5.0'], '2.0 × 10⁻⁴ F = 200 µF'),
      link('ΔQ = IΔt links this lesson to the charging and discharging lesson: the area under a current–time graph is the charge that has flowed on to (or off) the plates.'),
      h('Uses of capacitors'),
      table(['Use', 'Why a capacitor?'], [
        ['Camera flash, defibrillator', 'Releases stored energy very quickly as a large current'],
        ['Back-up power (memory, clocks)', 'Keeps a small current flowing for a while if the supply fails'],
        ['Smoothing a rectified supply', 'Charges at the peaks and discharges in the dips, evening out the p.d.'],
        ['Timing circuits', 'Charge and discharge at a predictable rate set by RC']
      ]),
      mistake('Saying the capacitor stores charge 2Q because each plate has Q. The charge stored is Q.'),
      exercise('Exercise · Capacitance', [
        q('Calculate the missing quantity.', ['Q = 2.0 × 10⁻³ C (1.98 mC)', 'C = 5.0 × 10⁻⁶ F = 5.0 µF', 'V = 5.0 V', '1.9 × 10¹⁶ electrons (Q = 3.0 mC)'],
          ['C = 220 µF, V = 9.0 V; find Q', 'Q = 6.0 × 10⁻⁵ C, V = 12 V; find C', 'C = 47 nF, Q = 2.35 × 10⁻⁷ C; find V', 'A 1000 µF capacitor is charged to 3.0 V. How many electrons have moved?']),
        q('A Q–V graph for a capacitor is a straight line through the origin passing through (5.0 V, 2.5 mC). Find the capacitance.', 'Gradient = 2.5 × 10⁻³ / 5.0 = 5.0 × 10⁻⁴ F = 500 µF'),
        q('A capacitor is charged by a constant current of 20 µA for 30 s and reaches 6.0 V. Find C.', 'Q = It = 6.0 × 10⁻⁴ C; C = Q/V = 1.0 × 10⁻⁴ F = 100 µF', undefined, 'P'),
        q('Explain why an ammeter in series with a capacitor shows a current while it is charging, even though no charge passes through the insulator.', 'Electrons flow onto one plate from the battery and an equal number flow off the other plate back to the battery, so charge moves through every part of the wires. The current stops once the capacitor\'s p.d. equals the e.m.f.', undefined, 'E')
      ]),
      exam('Define capacitance and state its unit. A capacitor charged to 6.0 V stores 0.36 mC. Calculate its capacitance.', 3, ['Charge stored per unit p.d. (C = Q/V)', 'Farad (F) or C V⁻¹', 'C = 0.36 × 10⁻³ / 6.0 = 6.0 × 10⁻⁵ F (60 µF)'], undefined, ['Capacitance is the charge stored per unit potential difference across the capacitor, C = Q/V.', 'Unit: farad, F (1 F = 1 C V⁻¹).', 'C = 0.36 × 10⁻³ ÷ 6.0 = 6.0 × 10⁻⁵ F = 60 µF.'])
    ],
    summary: ['Plates carry +Q and −Q; current flows only while charging', 'C = Q/V, unit farad (C V⁻¹)', 'Q–V graph: straight line, gradient C', 'ΔQ = IΔt'],
    checks: [mcq('lc-pc-1', t(9), 1, '1 farad equals…', ['1 coulomb per volt', '1 volt per coulomb', '1 joule per coulomb', '1 coulomb per second'], 'C = Q/V.')],
    quiz: [
      num('lq-pc-1', t(9), 1, 'Find the charge on a 330 µF capacitor at 9.0 V, in mC.', 2.97, 0.02, 'Q = CV = 330 × 10⁻⁶ × 9.0 = 2.97 × 10⁻³ C.', 'mC'),
      mcq('lq-pc-2', t(9), 1, 'When a capacitor is fully charged, the current in the charging circuit is…', ['zero', 'at its maximum', 'equal to V/R', 'reversed'], 'Charging stops once its p.d. equals the e.m.f.'),
      mcq('lq-pc-3', t(9), 2, 'The gradient of a Q–V graph for a capacitor is…', ['its capacitance', 'the energy stored', '1/capacitance', 'the current'], 'Q = CV.'),
      num('lq-pc-4', t(9), 2, 'A constant 50 µA charges a 100 µF capacitor from 0 V. Find the p.d. after 10 s.', 5, 0.01, 'Q = 50 × 10⁻⁶ × 10 = 5.0 × 10⁻⁴ C; V = Q/C = 5.0 V.', 'V')
    ]
  },

  {
    id: 'l-phys-parallelplate', topicId: t(10), subject: 'physics', title: 'Parallel plate capacitors and dielectrics', minutes: 50, mode: 'learn',
    intro: 'What decides a capacitor\'s capacitance, why an insulator between the plates increases it, and how to explain that in terms of molecules.',
    blocks: [
      spec('Use C = Aε₀εᵣ/d (3.7.4.2)', 'Define relative permittivity εᵣ = C/C₀', 'Describe the action of a simple polar molecule that rotates in an electric field, and explain how a dielectric increases capacitance'),
      prior(
        ['What is the electric field strength between parallel plates with p.d. V and separation d?', 'E = V/d.'],
        ['What is a polar molecule?', 'A molecule with a permanent separation of charge: one end slightly positive, the other slightly negative (a dipole).'],
        ['Define capacitance.', 'Charge stored per unit p.d., C = Q/V.']
      ),
      h('The formula'),
      f('C = Aε₀εᵣ / d', 'Parallel plate capacitor'),
      p('• **A**: the area of overlap of the plates. Bigger plates spread the same charge more thinly, so more charge fits at a given p.d. C ∝ A.\n• **d**: the separation. Closer plates mean a stronger attraction between the opposite charges, so more charge is held at the same p.d. C ∝ 1/d.\n• **ε₀** = 8.85 × 10⁻¹² F m⁻¹, the permittivity of free space.\n• **εᵣ**: the **relative permittivity** (dielectric constant) of the material between the plates. It has no unit. Air ≈ 1; polythene ≈ 2.3; glass ≈ 5–10; water ≈ 80.'),
      f('εᵣ = C / C₀', 'C with the dielectric ÷ C with a vacuum'),
      ex('Example 1', 'Square plates of side 10 cm are 1.0 mm apart in air. Find C. A dielectric with εᵣ = 4.0 is then inserted to fill the gap. Find the new C.', ['A = 0.10² = 0.010 m²', 'C = 0.010 × 8.85 × 10⁻¹² × 1 ÷ 1.0 × 10⁻³ = 8.85 × 10⁻¹¹ F (88.5 pF)', 'With the dielectric: 4.0 × 88.5 pF = 354 pF'], '88.5 pF, then 354 pF'),
      tryIt(mcq('lpc-2', t(10), 2, 'The plate separation of an air-filled capacitor is halved and a dielectric with εᵣ = 3 is inserted. The capacitance becomes…', ['6 times bigger', '1.5 times bigger', '3 times bigger', '2/3 of the original'], 'C ∝ εᵣ/d: 3 × 2 = 6.')),
      h('How a dielectric works'),
      diagram(dielectric, 'In the field between the plates, polar molecules rotate so that their negative ends face the positive plate. Together they produce a field that opposes the applied field.'),
      p('A dielectric is made of **polar molecules** (or molecules that become polarised in a field). Between charged plates:\n1. Each molecule feels a turning effect and **rotates to line up** with the field, negative end towards the positive plate.\n2. The aligned molecules produce their own electric field, **opposite** to the applied field.\n3. The **resultant field** between the plates is therefore **smaller**.\n4. Since V = Ed, the p.d. for the same charge is smaller, and C = Q/V is **larger**.'),
      table(['Situation', 'Q', 'V', 'C', 'Why'], [
        ['Isolated capacitor (disconnected), dielectric inserted', 'same', 'falls', 'rises ×εᵣ', 'Charge can\'t go anywhere; the opposing field lowers V'],
        ['Capacitor still connected to the supply', 'rises ×εᵣ', 'same', 'rises ×εᵣ', 'V is fixed by the supply, so extra charge flows on']
      ]),
      problem('Always decide first what is held constant. "Disconnected" or "isolated" means Q is fixed. "Connected to a supply" means V is fixed. Then use C = Q/V.'),
      mistake('Saying the dielectric "stores charge". It doesn\'t: it reduces the field between the plates so more charge can be held on the plates at a given p.d.'),
      exercise('Exercise · Parallel plates and dielectrics', [
        q('Calculate the capacitance.', ['C = 0.020 × 8.85 × 10⁻¹² / 0.50 × 10⁻³ = 3.5 × 10⁻¹⁰ F (354 pF)', '2.3 × 354 pF = 8.1 × 10⁻¹⁰ F (814 pF)'],
          ['Plates of area 0.020 m², 0.50 mm apart, in air', 'The same plates with polythene (εᵣ = 2.3) filling the gap']),
        q('By what factor does C change if…', ['×2', '÷3 (one third)', '×2.5'], ['the area is doubled', 'the separation is tripled', 'a dielectric with εᵣ = 5 is inserted and the area is halved']),
        q('What separation is needed for plates of area 0.10 m² with a dielectric of εᵣ = 3.0 to give C = 1.0 nF?', 'd = Aε₀εᵣ/C = 0.10 × 8.85 × 10⁻¹² × 3.0 / 1.0 × 10⁻⁹ = 2.7 × 10⁻³ m (2.7 mm)', undefined, 'P'),
        q('An air capacitor is charged to 10 V and then disconnected. A dielectric with εᵣ = 4.0 is slid in to fill the gap.', ['Q stays the same; C becomes 4 times bigger; V = Q/C falls to 2.5 V', 'V stays at 10 V; C is 4 times bigger so Q = CV becomes 4 times bigger, as extra charge flows from the supply'],
          ['State and explain what happens to Q, C and V.', 'Repeat (a) for the case where it stays connected to the 10 V supply.'], 'E')
      ]),
      exam('Explain, in terms of molecules, why inserting a dielectric between the plates of a charged, isolated capacitor reduces the p.d. across it.', 3, ['Dielectric molecules are polar and rotate to align in the field (negative ends towards positive plate)', 'This produces an opposing field, reducing the resultant field between the plates', 'Charge is unchanged (isolated), so V = Ed falls (and C = Q/V rises)'], undefined, ['The dielectric contains polar molecules.', 'In the field between the plates they rotate, negative ends towards the positive plate.', 'Their alignment creates an electric field opposing the applied field, so the resultant field is weaker.', 'The capacitor is isolated, so Q can\'t change; with a weaker field, V = Ed is smaller.'])
    ],
    summary: ['C = Aε₀εᵣ/d', 'Bigger area, smaller gap, bigger εᵣ → bigger C', 'εᵣ = C/C₀ (no unit)', 'Polar molecules align and oppose the field, so V falls for the same Q', 'Isolated: Q fixed. Connected: V fixed'],
    checks: [num('lc-pp-1', t(10), 2, 'An air capacitor of 50 pF has a dielectric inserted that raises C to 300 pF. What is εᵣ?', 6, 0.01, 'εᵣ = 300/50 = 6.')],
    quiz: [
      mcq('lq-pp-1', t(10), 1, 'The unit of relative permittivity is…', ['none (it is a ratio)', 'F m⁻¹', 'F', 'C V⁻¹'], 'εᵣ = C/C₀.'),
      num('lq-pp-2', t(10), 2, 'Plates of area 0.050 m² are 2.0 mm apart in air. Find C in pF.', 221, 2, 'C = 0.050 × 8.85 × 10⁻¹² / 2.0 × 10⁻³ = 2.2 × 10⁻¹⁰ F.', 'pF'),
      mcq('lq-pp-3', t(10), 2, 'A dielectric increases capacitance because its molecules…', ['align to produce a field that opposes the applied field', 'conduct charge between the plates', 'increase the area of the plates', 'store extra electrons'], 'The resultant field, and so V, falls for the same Q.'),
      mcq('lq-pp-4', t(10), 2, 'A capacitor stays connected to a 12 V supply while a dielectric (εᵣ = 3) is inserted. The charge on it…', ['triples', 'stays the same', 'falls to one third', 'doubles'], 'V fixed, C × 3, so Q = CV × 3.')
    ]
  },

  {
    id: 'l-phys-capenergy', topicId: t(11), subject: 'physics', title: 'Energy stored by a capacitor', minutes: 45, mode: 'learn',
    intro: 'Why the energy stored is ½QV and not QV, the three forms of the formula, where the other half of the energy goes, and real uses.',
    blocks: [
      spec('Interpret the area under a graph of charge against p.d. (3.7.4.3)', 'Use E = ½QV = ½CV² = ½Q²/C', 'Explain that the supply transfers QV but only ½QV is stored'),
      prior(
        ['Define potential difference.', 'The work done (energy transferred) per unit charge, V = W/Q.'],
        ['What is the area of a triangle?', '½ × base × height.'],
        ['Find Q for a 100 µF capacitor at 6.0 V.', 'Q = CV = 6.0 × 10⁻⁴ C.']
      ),
      h('Area under the V–Q graph'),
      p('Moving charge ΔQ through a p.d. V takes work VΔQ. As a capacitor charges, the p.d. **rises** from 0 to V, so early charge is easy to push on and later charge is harder. Adding up all the strips VΔQ gives the **area under the V–Q graph**, a triangle of base Q and height V.'),
      diagram(energyArea, 'The work done adding each small charge ΔQ is the strip VΔQ. The total is the triangle area, ½QV.'),
      f('E = ½QV = ½CV² = ½Q²/C', 'Energy stored'),
      p('The three forms come from substituting Q = CV. Choose the one that uses the quantities you know, or the one where the other variables stay constant.'),
      ex('Example 1', 'A 2200 µF capacitor is charged to 9.0 V. Calculate the energy stored.', ['E = ½CV² = 0.5 × 2200 × 10⁻⁶ × 9.0²', '= 0.5 × 2.2 × 10⁻³ × 81'], '0.089 J'),
      tryIt(num('lpc-3', t(11), 2, 'The p.d. across a capacitor is tripled. By what factor does the stored energy increase?', 9, 0.01, 'E ∝ V² so ×9.')),
      h('Where the other half goes'),
      p('The battery moves charge Q through its e.m.f. V, so it supplies energy **QV**. The capacitor stores only **½QV**. The other half is **dissipated as heat** in the resistance of the circuit (wires, internal resistance, any resistor) while charging. Surprisingly, the fraction lost is always half, whatever the resistance: a bigger resistance just makes charging slower.'),
      ex('Example 2: partial discharge', 'A 4700 µF capacitor at 6.0 V discharges until its p.d. is 3.0 V. How much energy is released, and what fraction of the original energy is that?', ['E at 6.0 V = ½ × 4.7 × 10⁻³ × 36 = 0.0846 J', 'E at 3.0 V = ½ × 4.7 × 10⁻³ × 9 = 0.0212 J', 'Released = 0.0635 J', 'Fraction = 0.0635/0.0846 = 0.75'], '0.063 J; 75% (halving V quarters the energy)'),
      tip('Pick the version of the formula that uses what you are given. If C stays fixed and V changes, use ½CV². If the capacitor is isolated (Q fixed), use ½Q²/C.'),
      watch('Energy released between two p.d.s is ½C(V₁² − V₂²), **not** ½C(V₁ − V₂)².'),
      exercise('Exercise · Energy stored', [
        q('Calculate the energy stored.', ['0.034 J', '9.0 × 10⁻³ J', '0.020 J'], ['470 µF at 12 V', 'Q = 3.0 mC at 6.0 V', 'Q = 2.0 mC on a 100 µF capacitor']),
        q('A 9.0 V battery charges a 1000 µF capacitor through a resistor.', ['QV = 9.0 × 10⁻³ × 9.0 = 0.081 J', '½QV = 0.041 J', '0.041 J, as heat in the resistor and wires'], ['How much energy does the battery supply?', 'How much is stored?', 'How much is dissipated, and where?']),
        q('A camera flash uses a 120 µF capacitor charged to 330 V. It discharges in 1.0 ms. Find the energy stored and the mean power output.', 'E = ½ × 120 × 10⁻⁶ × 330² = 6.5 J; P = 6.5 / 1.0 × 10⁻³ = 6.5 × 10³ W', undefined, 'P'),
        q('An isolated, charged capacitor has its plate separation doubled. Explain what happens to the energy stored, and where any extra energy comes from.', 'Q is fixed and C halves (C ∝ 1/d), so E = ½Q²/C doubles. The extra energy comes from the work done pulling the oppositely charged plates apart against their attraction.', undefined, 'E')
      ]),
      exam('A defibrillator capacitor of 150 µF is charged to 2.5 kV.\n(a) Calculate the energy stored. [2]\n(b) It discharges in 5.0 ms. Calculate the mean power delivered. [1]', 3, ['(a) E = ½ × 150 × 10⁻⁶ × (2500)²', '(a) = 470 J', '(b) P = 470 / 5.0 × 10⁻³ = 9.4 × 10⁴ W'], undefined, ['E = ½CV² = 0.5 × 150 × 10⁻⁶ × 2500² = 469 J ≈ 470 J', 'P = E/t = 469 / 5.0 × 10⁻³ = 9.4 × 10⁴ W'])
    ],
    summary: ['Energy = area under V–Q graph', 'E = ½QV = ½CV² = ½Q²/C', 'Supply gives QV; half is lost as heat in the resistance', 'Released energy = ½C(V₁² − V₂²)'],
    checks: [mcq('lc-ce-1', t(11), 1, 'What does the area under a graph of p.d. against charge represent for a capacitor?', ['Energy stored', 'Capacitance', 'Current', 'Time constant'], 'Area = ½QV.')],
    quiz: [
      num('lq-ce-1', t(11), 1, 'Find the energy stored in a 1.0 F capacitor at 5.0 V, in J.', 12.5, 0.05, 'E = ½CV² = 0.5 × 1.0 × 25.', 'J'),
      mcq('lq-ce-2', t(11), 2, 'A battery charges a capacitor through a resistor. The fraction of the battery\'s energy stored is…', ['one half, whatever the resistance', 'all of it', 'it depends on the resistance', 'one quarter'], 'QV supplied, ½QV stored.'),
      mcq('lq-ce-3', t(11), 2, 'The charge on an isolated capacitor is constant. Its capacitance halves. The energy stored…', ['doubles', 'halves', 'stays the same', 'quarters'], 'E = ½Q²/C.'),
      num('lq-ce-4', t(11), 3, 'A 2000 µF capacitor discharges from 10 V to 4.0 V. Find the energy released in J.', 0.084, 0.001, '½ × 2.0 × 10⁻³ × (100 − 16) = 0.084 J.', 'J')
    ]
  },

  {
    id: 'l-phys-bfield', topicId: t(13), subject: 'physics', title: 'Magnetic flux density and F = BIl', minutes: 50, mode: 'learn',
    intro: 'The force on a current-carrying wire in a magnetic field, Fleming\'s left-hand rule, what a tesla is, and required practical 10.',
    blocks: [
      spec('Use F = BIl for a wire at right angles to a uniform field (3.7.5.1)', 'Use Fleming\'s left-hand rule for the direction of the force', 'Define magnetic flux density B and the tesla', 'Required practical 10: investigate how the force on a wire varies with flux density, current and length using a top-pan balance'),
      prior(
        ['Which way do magnetic field lines point outside a bar magnet?', 'From the north pole to the south pole.'],
        ['What is the shape of the field around a straight current-carrying wire?', 'Concentric circles around the wire (right-hand grip rule gives the direction).'],
        ['What is the motor effect?', 'The force on a current-carrying conductor in a magnetic field.']
      ),
      recap('Recap: magnetic fields', [p('Field lines go from north to south outside a magnet; closer lines mean a stronger field. A current in a wire produces a circular field around it (right-hand grip rule: thumb along the current, fingers curl the way of the field). A coil (solenoid) produces a field like a bar magnet\'s. When the wire\'s field overlaps another field, the wire feels a force: the **motor effect**.')]),
      h('The force on a wire'),
      p('A straight wire of length l carrying current I at right angles to a uniform field of flux density B feels a force:'),
      f('F = BIl', 'Wire perpendicular to the field'),
      p('If the wire is at angle θ to the field, only the perpendicular component counts: **F = BIl sin θ**. Parallel to the field (θ = 0): no force at all.'),
      diagram(wireForce, 'Left: current into the page between N and S poles gives a downward force (Fleming\'s left-hand rule). Right: in required practical 10, a graph of force against current is a straight line through the origin with gradient Bl.'),
      p('**Direction: Fleming\'s left-hand rule.** Hold your thumb, first finger and second finger at right angles.\n• **F**irst finger: **F**ield (north to south)\n• Se**c**ond finger: **c**urrent (conventional, + to −)\n• Thu**m**b: **m**otion (the force)'),
      notation('⊗ means current (or field) going **into** the page, like the tail feathers of an arrow. ⊙ means **out of** the page, like the arrow\'s point.'),
      h('Defining the tesla'),
      p('Rearranging, B = F/(Il). **Magnetic flux density** is the force per unit length per unit current on a wire at right angles to the field. **1 tesla (T)** is the flux density that produces a force of 1 N on 1 m of wire carrying 1 A at right angles to the field. So 1 T = 1 N A⁻¹ m⁻¹. Typical values: Earth ≈ 5 × 10⁻⁵ T; a school magnet ≈ 0.1 T; an MRI scanner ≈ 1.5–3 T.'),
      ex('Example 1', 'A wire 5.0 cm long carries 3.0 A at right angles to a field of 0.25 T. Find the force. What happens if the wire is turned to 30° to the field?', ['F = BIl = 0.25 × 3.0 × 0.050 = 0.0375 N', 'At 30°: F = 0.0375 × sin 30° = 0.019 N'], '0.038 N; 0.019 N'),
      tryIt(num('lpb-1', t(13), 1, 'A 20 cm wire carrying 4.0 A at right angles to a field feels a force of 0.12 N. Find B in T.', 0.15, 0.001, 'B = F/(Il) = 0.12/(4.0 × 0.20) = 0.15 T.', 'T')),
      h('Required practical 10: measuring the force'),
      p('A U-shaped magnet sits on a top-pan balance, and a stiff horizontal wire is clamped so it passes between the poles without touching. When a current flows, the wire is pushed (say) up, so by **Newton\'s third law** the magnet is pushed down equally, and the balance reading rises by Δm.\n• Force: F = Δm g.\n• Vary I (with a variable resistor), record Δm, and plot F against I. The line passes through the origin with **gradient = Bl**, so B = gradient ÷ l.\n• Zero the balance with no current first; reverse the current and average to cancel any systematic effects.'),
      ex('Example 2: from balance readings', 'With a 5.0 cm length of wire in the field, the balance reading increases by 2.4 g when the current is 3.0 A. Find B.', ['F = Δm g = 2.4 × 10⁻³ × 9.81 = 0.0235 N', 'B = F/(Il) = 0.0235 / (3.0 × 0.050)'], '0.16 T'),
      mistake('Using the right hand for the motor effect. Motor: **left** hand. (The right hand is for generators and for the field around a wire.)'),
      exercise('Exercise · F = BIl', [
        q('Calculate:', ['F = 0.30 × 2.0 × 0.15 = 0.090 N', 'F = 0.090 × sin 40° = 0.058 N', 'I = F/(Bl) = 0.050 / (0.20 × 0.10) = 2.5 A'], ['the force on a 15 cm wire carrying 2.0 A perpendicular to a 0.30 T field', 'the force if the same wire is at 40° to the field', 'the current needed for a 10 cm wire in a 0.20 T field to feel 0.050 N']),
        q('A wire lies between magnetic poles, with the N pole on the left and S pole on the right. The current flows into the page. State the direction of the force…', ['Downwards', 'Upwards'], ['as described', 'if the current is reversed']),
        q('Using F = BIl, show that 1 T = 1 kg s⁻² A⁻¹.', 'B = F/(Il), so 1 T = 1 N / (1 A × 1 m) = 1 kg m s⁻² / (A m) = 1 kg s⁻² A⁻¹', undefined, 'P'),
        q('Describe how you would use a top-pan balance to determine the flux density between the poles of a magnet. Include how you would analyse your results. [6]', ['Magnet on balance; wire clamped between poles, not touching; zero the balance', 'Pass a current measured with an ammeter; record balance change Δm', 'Repeat for a range of currents (and reverse current to average)', 'F = Δm g', 'Plot F against I: straight line through origin', 'Gradient = Bl; measure l (length in field) with a ruler; B = gradient / l'], undefined, 'E')
      ]),
      exam('Define the tesla. A horizontal wire of length 0.060 m carries 2.5 A perpendicular to a horizontal magnetic field. The force on it is 9.0 mN. Calculate B.', 3, ['1 T: field producing 1 N on 1 m of wire carrying 1 A at right angles to the field', 'B = F/(Il) = 9.0 × 10⁻³ / (2.5 × 0.060)', 'B = 0.060 T'], undefined, ['The tesla is the flux density that produces a force of 1 N on a 1 m length of wire carrying 1 A at right angles to the field.', 'B = F/(Il) = 9.0 × 10⁻³ ÷ (2.5 × 0.060) = 0.060 T'])
    ],
    summary: ['F = BIl (perpendicular); BIl sin θ at angle θ', 'Fleming\'s left-hand rule: First finger Field, seCond Current, thuMb Motion', '1 T = 1 N A⁻¹ m⁻¹', 'RP10: F = Δm g; F–I graph gradient Bl'],
    checks: [mcq('lc-bf-1', t(13), 1, 'A current-carrying wire parallel to a magnetic field feels…', ['no force', 'maximum force', 'a force along the wire', 'a force equal to BIl'], 'sin 0° = 0.')],
    quiz: [
      num('lq-bf-1', t(13), 1, 'Find the force on 0.40 m of wire carrying 5.0 A at right angles to a 0.050 T field, in N.', 0.1, 0.001, 'F = BIl = 0.050 × 5.0 × 0.40.', 'N'),
      mcq('lq-bf-2', t(13), 1, 'In Fleming\'s left-hand rule, the second finger represents…', ['the conventional current', 'the field', 'the force', 'the electron flow'], 'seCond = Current.'),
      mcq('lq-bf-3', t(13), 2, 'In required practical 10 the balance reading increases when the current is switched on. This is because…', ['the wire pushes the magnet down (Newton\'s third law)', 'the current heats the magnet', 'the wire gets heavier', 'the field pulls the balance pan'], 'The force on the wire has an equal and opposite partner on the magnet.'),
      num('lq-bf-4', t(13), 2, 'An F–I graph has gradient 0.012 N A⁻¹ for a 6.0 cm wire. Find B in T.', 0.2, 0.001, 'B = gradient/l = 0.012/0.060.', 'T')
    ]
  },

  {
    id: 'l-phys-movingcharge', topicId: t(14), subject: 'physics', title: 'Charged particles in magnetic fields', minutes: 55, mode: 'learn',
    intro: 'Why charged particles move in circles in a magnetic field, the radius and period of the circle, and how cyclotrons, velocity selectors and mass spectrometers use this.',
    blocks: [
      spec('Use F = BQv for a charge moving perpendicular to a field (3.7.5.2)', 'Explain why a charged particle moves in a circular path, and use r = mv/(BQ)', 'Describe the operation of a cyclotron and use f = BQ/(2πm)'),
      prior(
        ['What is the formula for centripetal force?', 'F = mv²/r.'],
        ['How much work does a force do if it is perpendicular to the motion?', 'None: W = Fs cos 90° = 0.'],
        ['What is the kinetic energy gained by a charge Q accelerated through p.d. V?', 'QV = ½mv².']
      ),
      h('The force on a moving charge'),
      f('F = BQv', 'Velocity perpendicular to the field'),
      p('This follows from F = BIl: a current is just moving charge. Direction: Fleming\'s left-hand rule, with "current" in the direction a **positive** charge moves. For an electron (negative), point the second finger the **opposite** way to its motion.\nThe force is always **perpendicular to the velocity**, so it does no work: the **speed and kinetic energy stay constant**, but the direction keeps changing. A constant-size force always at right angles to the velocity gives **circular motion**.'),
      diagram(circlePath, 'A positive charge in a field coming out of the page. The force BQv always points to the centre of the circle, so it acts as the centripetal force.'),
      h('Radius and period of the circle'),
      p('The magnetic force provides the centripetal force: BQv = mv²/r, so'),
      f('r = mv / (BQ)', 'Radius'),
      p('• Faster or heavier particles make **bigger** circles (more momentum to turn).\n• Stronger fields or bigger charges make **smaller** circles.\n• The time for one orbit is T = 2πr/v = **2πm/(BQ)**: it does **not** depend on the speed.'),
      ex('Example 1', 'An electron moving at 3.0 × 10⁷ m s⁻¹ enters a field of 2.0 mT at right angles. Find the radius of its path.', ['r = mv/(BQ) = 9.11 × 10⁻³¹ × 3.0 × 10⁷ ÷ (2.0 × 10⁻³ × 1.60 × 10⁻¹⁹)', '= 2.73 × 10⁻²³ ÷ 3.2 × 10⁻²²'], '0.085 m (8.5 cm)'),
      tryIt(num('lpm-1', t(14), 2, 'A proton (m = 1.67 × 10⁻²⁷ kg) moves at 2.0 × 10⁶ m s⁻¹ perpendicular to a 0.50 T field. Find the radius in cm.', 4.2, 0.05, 'r = 1.67 × 10⁻²⁷ × 2.0 × 10⁶ / (0.50 × 1.60 × 10⁻¹⁹) = 0.042 m = 4.2 cm.', 'cm')),
      ex('Example 2: accelerated first', 'An electron is accelerated from rest through 2000 V and then enters a 5.0 mT field at right angles. Find the radius of its path.', ['eV = ½mv², so v = √(2eV/m) = √(2 × 1.60 × 10⁻¹⁹ × 2000 / 9.11 × 10⁻³¹) = 2.65 × 10⁷ m s⁻¹', 'r = mv/(Be) = 9.11 × 10⁻³¹ × 2.65 × 10⁷ / (5.0 × 10⁻³ × 1.60 × 10⁻¹⁹)'], '0.030 m (3.0 cm)'),
      h('The cyclotron'),
      p('A cyclotron accelerates charged particles (for example protons for cancer therapy, or to make radioactive tracers).\n• Two hollow D-shaped electrodes ("**dees**") sit in a uniform magnetic field, perpendicular to their faces.\n• An **alternating p.d.** across the gap accelerates the particle each time it crosses.\n• Inside a dee there is no electric field, so the particle moves in a semicircle at constant speed.\n• After each crossing it is faster, so its radius is bigger: it **spirals outwards**, and leaves at the edge.\n• The time for each semicircle is πm/(BQ), the same at every speed, so a **constant-frequency** supply stays in step:'),
      f('f = BQ / (2πm)', 'Cyclotron frequency'),
      ex('Example 3', 'Find the frequency of the a.c. supply for a cyclotron accelerating protons in a 1.5 T field.', ['f = 1.5 × 1.60 × 10⁻¹⁹ ÷ (2π × 1.67 × 10⁻²⁷)'], '2.3 × 10⁷ Hz (23 MHz)'),
      tryIt(mcq('lpm-2', t(14), 2, 'The speed of a charged particle in a uniform magnetic field doubles. Its time period of circular motion…', ['stays the same', 'doubles', 'halves', 'quadruples'], 'T = 2πm/(BQ): no v in it. Radius doubles, but so does speed.')),
      h('Velocity selectors and mass spectrometers'),
      p('In a **velocity selector**, an electric field and a magnetic field are at right angles to each other and to the beam. The electric force EQ and magnetic force BQv point in opposite directions. Only particles with **EQ = BQv**, so **v = E/B**, go straight through; faster ones are deflected one way, slower ones the other.\nIn a **mass spectrometer**, ions of one known speed then enter a magnetic field alone. Since r = mv/(BQ), ions of different mass (or charge) land at different radii.'),
      mistake('Saying the magnetic force speeds the particle up. It is perpendicular to the motion, so it only changes direction. In a cyclotron, the **electric field** in the gap does the accelerating.'),
      exercise('Exercise · Moving charges', [
        q('Find the force on an electron moving at 4.0 × 10⁶ m s⁻¹ at right angles to a 0.50 T field.', 'F = BQv = 0.50 × 1.60 × 10⁻¹⁹ × 4.0 × 10⁶ = 3.2 × 10⁻¹³ N'),
        q('An alpha particle (m = 6.64 × 10⁻²⁷ kg, Q = +3.20 × 10⁻¹⁹ C) moves at 1.5 × 10⁷ m s⁻¹ perpendicular to a 0.80 T field. Find the radius of its path.', 'r = mv/(BQ) = 6.64 × 10⁻²⁷ × 1.5 × 10⁷ / (0.80 × 3.20 × 10⁻¹⁹) = 0.39 m'),
        q('A velocity selector has E = 2.0 × 10⁴ V m⁻¹ and B = 0.10 T. Find the speed of the particles that pass straight through.', 'v = E/B = 2.0 × 10⁵ m s⁻¹'),
        q('A cyclotron accelerates protons in a 0.60 T field. Its dees have a radius of 0.50 m.', ['f = BQ/(2πm) = 9.1 × 10⁶ Hz', 'v = BQr/m = 2.9 × 10⁷ m s⁻¹', 'Eₖ = ½mv² = 6.9 × 10⁻¹³ J ≈ 4.3 MeV'], ['Find the frequency of the alternating p.d.', 'Find the maximum speed of the protons.', 'Find their maximum kinetic energy in J and in MeV.'], 'P'),
        q('Explain why the kinetic energy of a charged particle moving in a uniform magnetic field stays constant, but its velocity does not. [3]', ['The force BQv is always perpendicular to the velocity', 'so no work is done on the particle and its speed/kinetic energy is constant', 'but the direction of motion changes continuously, so velocity (a vector) changes'], undefined, 'E')
      ]),
      exam('Explain why a charged particle moving at right angles to a uniform magnetic field travels in a circle, and show that its radius is r = mv/(BQ).', 4, ['Force BQv is perpendicular to the velocity', 'So it changes direction but not speed (no work done)', 'Constant-size force always towards a centre gives circular motion (centripetal force)', 'BQv = mv²/r → r = mv/(BQ)'], undefined, ['The magnetic force F = BQv acts at right angles to the velocity.', 'It does no work, so the speed is constant and the force has constant size.', 'A force of constant size always perpendicular to the velocity acts towards a fixed centre: it is a centripetal force, so the path is a circle.', 'BQv = mv²/r, so r = mv/(BQ).'])
    ],
    summary: ['F = BQv, perpendicular to velocity', 'Speed constant; path circular', 'r = mv/(BQ); T = 2πm/(BQ), independent of speed', 'Cyclotron f = BQ/(2πm)', 'Velocity selector: v = E/B'],
    checks: [mcq('lc-mc-1', t(14), 1, 'The work done by a magnetic field on a moving charge is…', ['zero', 'BQv', 'BQvr', '½mv²'], 'Force perpendicular to motion does no work.')],
    quiz: [
      mcq('lq-mc-1', t(14), 2, 'A proton and an electron enter the same field at the same speed. Compared with the proton, the electron\'s circle is…', ['much smaller and curves the opposite way', 'much bigger and curves the same way', 'the same size, opposite way', 'much smaller, same way'], 'r = mv/(BQ): much smaller mass; opposite charge reverses the force.'),
      num('lq-mc-2', t(14), 2, 'Find the speed passed by a velocity selector with E = 6.0 × 10³ V m⁻¹ and B = 0.020 T, in m s⁻¹.', 300000, 1000, 'v = E/B = 3.0 × 10⁵ m s⁻¹.', 'm s⁻¹'),
      mcq('lq-mc-3', t(14), 2, 'In a cyclotron, the particles are accelerated by…', ['the electric field in the gap between the dees', 'the magnetic field inside the dees', 'both fields equally', 'gravity'], 'The magnetic field only bends the path.'),
      num('lq-mc-4', t(14), 3, 'Find the radius (in m) for a proton with kinetic energy 1.0 MeV in a 0.40 T field.', 0.361, 0.005, 'v = √(2 × 1.6 × 10⁻¹³ / 1.67 × 10⁻²⁷) = 1.38 × 10⁷ m s⁻¹; r = mv/(BQ) = 0.36 m.', 'm')
    ]
  },

  {
    id: 'l-phys-flux', topicId: t(15), subject: 'physics', title: 'Magnetic flux and flux linkage', minutes: 40, mode: 'learn',
    intro: 'Flux and flux linkage are the quantities electromagnetic induction depends on. Get the cos θ right here and the next lesson is easy.',
    blocks: [
      spec('Define magnetic flux Φ = BA and the weber (3.7.5.3)', 'Define flux linkage NΦ and use NΦ = BAN cos θ for a coil at an angle to the field'),
      prior(
        ['What is the unit of magnetic flux density?', 'The tesla, T.'],
        ['cos 0° = ?, cos 60° = ?, cos 90° = ?', '1, 0.5, 0.'],
        ['What is the area of a circle of radius 2.0 cm in m²?', 'π × 0.020² = 1.26 × 10⁻³ m².']
      ),
      h('Flux'),
      f('Φ = BA', 'Magnetic flux, with B perpendicular to the area A'),
      p('Flux is a measure of "how much field passes through" an area: think of it as the number of field lines crossing it. Unit: the **weber (Wb)** = T m². Rearranged, B = Φ/A, which is why B is called the flux **density**: flux per unit area.'),
      h('Flux linkage'),
      p('A coil of N turns links the flux through it N times, so the **flux linkage** is NΦ. If the field is not perpendicular to the coil, only the component of B along the **normal** to the coil counts:'),
      f('NΦ = BAN cos θ', 'θ is the angle between the field and the NORMAL to the coil'),
      diagram(fluxAngle, 'A coil tilted in a uniform field. The angle θ in the formula is measured between the field lines and the normal (the line sticking straight out of the coil\'s face).'),
      p('• Coil faces the field (normal parallel to B): θ = 0, **maximum** linkage BAN.\n• Coil edge-on to the field (plane parallel to B): θ = 90°, **zero** linkage.\nUnit: weber-turns (Wb-turns), or just Wb.'),
      ex('Example 1', 'A 200-turn coil of area 4.0 × 10⁻⁴ m² is in a 0.050 T field. The normal to the coil makes 60° with the field. Find the flux linkage.', ['NΦ = BAN cos θ = 0.050 × 4.0 × 10⁻⁴ × 200 × cos 60°'], '2.0 × 10⁻³ Wb-turns'),
      tryIt(mcq('lpf-1', t(15), 2, 'A coil\'s plane is parallel to a uniform magnetic field. Its flux linkage is…', ['zero', 'maximum', 'BAN/2', 'BAN'], 'Plane parallel to B means the normal is at 90°: cos 90° = 0.')),
      ex('Example 2: change in flux linkage', 'A 50-turn circular coil of radius 3.0 cm faces a 0.20 T field. It is turned through 90° so that it is edge-on. Find the change in flux linkage.', ['A = π × 0.030² = 2.83 × 10⁻³ m²', 'Initial: BAN = 0.20 × 2.83 × 10⁻³ × 50 = 0.0283 Wb-turns', 'Final: 0 (θ = 90°)'], 'Change = 0.028 Wb-turns'),
      mistake('Using θ as the angle between the field and the **plane** of the coil. The formula uses the angle to the **normal**. If a question gives the angle to the plane, use sin of that angle (or 90° − angle with cos).'),
      exercise('Exercise · Flux and flux linkage', [
        q('Calculate:', ['Φ = 0.40 × 0.050 = 0.020 Wb', 'NΦ = 0.15 × 2.0 × 10⁻³ × 300 = 0.090 Wb-turns', 'Angle to normal is 60°: NΦ = 0.090 × cos 60° = 0.045 Wb-turns'], ['the flux through an area of 0.050 m² perpendicular to a 0.40 T field', 'the flux linkage for a 300-turn coil of area 2.0 × 10⁻³ m² facing a 0.15 T field', 'the flux linkage for the same coil when its plane is at 30° to the field']),
        q('A 50-turn coil of area 1.2 × 10⁻³ m² has a maximum flux linkage of 0.012 Wb-turns in a uniform field. Find B.', 'B = NΦ/(AN) = 0.012 / (1.2 × 10⁻³ × 50) = 0.20 T'),
        q('A coil starts facing a field and is rotated through 180°. Explain why the change in flux linkage is 2BAN, not zero.', 'The flux now passes through the coil in the opposite direction relative to the coil, so the linkage goes from +BAN to −BAN: a change of 2BAN.', undefined, 'P')
      ]),
      exam('A square coil of side 3.0 cm has 150 turns. It is placed with its plane at 30° to a uniform field of 0.20 T. Calculate the flux linkage.', 2, ['Angle to normal = 60° (or use sin 30°)', 'NΦ = 0.20 × 9.0 × 10⁻⁴ × 150 × cos 60° = 0.0135 Wb-turns'], 'If the angle is given to the plane, convert it to the angle to the normal first and say so.', ['A = 0.030² = 9.0 × 10⁻⁴ m²', 'Plane at 30° to B, so the normal is at 60° to B', 'NΦ = 0.20 × 9.0 × 10⁻⁴ × 150 × cos 60° = 0.0135 Wb-turns'])
    ],
    summary: ['Φ = BA (Wb = T m²)', 'NΦ = BAN cos θ, θ to the normal', 'Maximum when the coil faces the field; zero when edge-on', 'Turning through 180° changes linkage by 2BAN'],
    checks: [mcq('lc-fl-1', t(15), 1, 'The unit of magnetic flux is…', ['weber', 'tesla', 'henry', 'farad'], 'Wb = T m².')],
    quiz: [
      mcq('lq-fl-1', t(15), 1, '1 Wb is equal to…', ['1 T m²', '1 T m⁻²', '1 T m', '1 N A⁻¹'], 'Φ = BA.'),
      num('lq-fl-2', t(15), 2, 'Find the flux linkage of a 400-turn coil of area 5.0 × 10⁻⁴ m² whose normal is at 30° to a 0.10 T field.', 0.0173, 0.0003, 'NΦ = 0.10 × 5.0 × 10⁻⁴ × 400 × cos 30° = 0.0173 Wb-turns.', 'Wb-turns'),
      mcq('lq-fl-3', t(15), 2, 'The flux density through a coil doubles and the coil\'s area halves. The flux linkage…', ['stays the same', 'doubles', 'halves', 'quadruples'], 'BAN: ×2 × ½.')
    ]
  },

  {
    id: 'l-phys-induction', topicId: t(16), subject: 'physics', title: 'Electromagnetic induction: Faraday and Lenz', minutes: 60, mode: 'learn',
    intro: 'Changing flux linkage induces an e.m.f. Faraday\'s and Lenz\'s laws, moving rods, eddy currents and the rotating coil that every generator is based on.',
    blocks: [
      spec('Use Faraday\'s law, ε = N ΔΦ/Δt (3.7.5.4)', 'Use Lenz\'s law to find the direction of an induced e.m.f. or current', 'Use ε = Blv for a straight conductor moving through a field', 'Use ε = BANω sin ωt for a coil rotating uniformly in a field, and interpret flux linkage and e.m.f. graphs'),
      prior(
        ['Write NΦ for a coil facing a field.', 'NΦ = BAN.'],
        ['What is the gradient of a graph of y against t?', 'The rate of change of y, Δy/Δt.'],
        ['Convert 3000 revolutions per minute into angular speed ω.', 'ω = 3000 × 2π / 60 = 314 rad s⁻¹.']
      ),
      h('Faraday\'s law'),
      p('An e.m.f. is induced whenever the **flux linkage through a circuit changes**: moving a magnet, moving a wire, changing the field strength, or rotating a coil. If the circuit is complete, the e.m.f. drives a current. The size of the induced e.m.f. equals the **rate of change of flux linkage**:'),
      f('ε = N ΔΦ / Δt', 'Faraday\'s law (magnitude)'),
      h('Lenz\'s law'),
      p('The **direction** of the induced e.m.f. (and any current it drives) is such that it **opposes the change** that produced it.\n• Push a north pole into a coil: the near end of the coil becomes a **north** pole, repelling the magnet.\n• Pull the north pole out: the near end becomes a **south** pole, attracting the magnet back.\nThis is energy conservation: you must do work against the opposing force, and that work becomes electrical energy. If the induced current helped the change, you would get energy for nothing.'),
      f('ε = −N ΔΦ / Δt', 'Faraday + Lenz: the minus sign shows opposition'),
      ex('Example 1: changing field', 'A 500-turn coil of area 2.0 × 10⁻³ m² is perpendicular to a field that falls steadily from 0.40 T to zero in 0.10 s. Find the induced e.m.f.', ['Change in flux linkage = NΔ(BA) = 500 × 0.40 × 2.0 × 10⁻³ = 0.40 Wb-turns', 'ε = 0.40 ÷ 0.10'], '4.0 V'),
      h('A moving straight conductor'),
      p('A rod of length l moving at speed v perpendicular to a field B sweeps out an area lv every second, so the flux it "cuts" per second is Blv:'),
      f('ε = Blv', 'Straight conductor moving perpendicular to B'),
      p('Direction of the induced current: Fleming\'s **right**-hand rule (generator), with the same finger meanings as the left-hand rule: First finger Field, seCond finger Current, thuMb Motion.'),
      tryIt(num('lpi-1', t(16), 1, 'A 0.50 m rod moves at 4.0 m s⁻¹ at right angles to a 0.060 T field. Find the induced e.m.f. in V.', 0.12, 0.001, 'ε = Blv = 0.060 × 0.50 × 4.0 = 0.12 V.', 'V')),
      ex('Example 2: an aircraft', 'An aircraft with a wingspan of 40 m flies horizontally at 250 m s⁻¹. The vertical component of the Earth\'s field is 4.0 × 10⁻⁵ T. Find the e.m.f. between the wingtips.', ['The wings cut the vertical component of the field', 'ε = Blv = 4.0 × 10⁻⁵ × 40 × 250'], '0.40 V'),
      h('The rotating coil (a.c. generator)'),
      p('A coil rotating at angular speed ω in a uniform field has flux linkage NΦ = BAN cos ωt. Its rate of change gives:'),
      f('ε = BANω sin ωt,  peak ε₀ = BANω', 'Rotating coil'),
      diagram(rotatingCoil, 'Flux linkage (blue) and induced e.m.f. (gold) for a rotating coil. The e.m.f. is the negative gradient of the flux linkage graph, so it is a quarter of a cycle out of step.'),
      p('The e.m.f. is **maximum when the coil\'s plane is parallel to the field** (linkage zero, but changing fastest) and **zero when the coil faces the field** (linkage maximum, momentarily not changing). Doubling the speed of rotation doubles **both** the peak e.m.f. and the frequency.'),
      ex('Example 3', 'A 100-turn coil of area 0.010 m² rotates at 50 Hz in a 0.20 T field. Find the peak e.m.f.', ['ω = 2πf = 314 rad s⁻¹', 'ε₀ = BANω = 0.20 × 0.010 × 100 × 314'], '63 V'),
      tryIt(mcq('lpi-2', t(16), 2, 'At the instant the induced e.m.f. in a rotating coil is zero, the coil\'s plane is…', ['perpendicular to the field (flux linkage maximum)', 'parallel to the field', 'at 45° to the field', 'moving fastest through the field'], 'Linkage is at a maximum and momentarily not changing.')),
      h('Graphs and eddy currents'),
      p('Since ε = −d(NΦ)/dt, the **e.m.f. is the negative gradient of the flux linkage–time graph**, and the **area under an e.m.f.–time graph is the change in flux linkage**.\n**Eddy currents** are induced currents that swirl inside solid conductors in changing fields. By Lenz\'s law they oppose the change: a magnet dropped down a copper pipe falls slowly, and eddy-current brakes slow trains without contact. They also waste energy as heat in transformer cores (next-but-one lesson).'),
      mistake('Thinking a large flux gives a large e.m.f. It is the **rate of change** that matters: a huge steady flux induces nothing.'),
      exercise('Exercise · Induction', [
        q('Calculate the induced e.m.f.', ['ε = 200 × 3.0 × 10⁻³ / 0.020 = 30 V', 'ε = Blv = 0.40 × 0.30 × 2.5 = 0.30 V', 'ε₀ = BANω = 0.25 × 4.0 × 10⁻³ × 150 × 314 = 47 V'],
          ['A 200-turn coil\'s flux falls from 3.0 mWb to zero in 20 ms.', 'A 30 cm rod moves at 2.5 m s⁻¹ perpendicular to a 0.40 T field.', 'Peak e.m.f. of a 150-turn coil of area 4.0 × 10⁻³ m² rotating at 3000 revolutions per minute in a 0.25 T field.']),
        q('The north pole of a magnet is pushed towards one end of a coil connected to a meter. State the polarity of that end of the coil, and explain why.', 'It becomes a north pole, so it repels the approaching magnet. The induced current opposes the change (Lenz\'s law); work done pushing against it becomes electrical energy.'),
        q('A flux linkage–time graph rises steadily from 0 to 0.060 Wb-turns in 0.20 s, stays constant for 0.10 s, then falls steadily to zero in 0.10 s. Describe the e.m.f.–time graph.', '0.30 V for the first 0.20 s; zero for the next 0.10 s; then 0.60 V of the opposite sign for 0.10 s.', undefined, 'P'),
        q('Explain why a strong magnet falls much more slowly through a vertical copper pipe than through a plastic one. [4]', ['As the magnet falls, the flux through each part of the copper pipe changes', 'This induces eddy currents in the copper (a conductor); none in plastic (insulator)', 'By Lenz\'s law, the currents create a field that opposes the motion of the magnet', 'The magnet\'s kinetic energy is transferred to heat in the pipe, so it falls slowly (reaches a low terminal speed)'], undefined, 'E')
      ]),
      exam('A bar magnet is dropped through a coil connected to a data logger. Describe and explain the shape of the e.m.f.–time graph.', 4, ['E.m.f. induced as magnet enters (flux linkage increasing), then reverses as it leaves (decreasing)', 'Second peak is opposite in sign (Lenz\'s law)', 'Second peak is larger in size and shorter because the magnet is moving faster (accelerating)', 'Areas under both peaks are equal (same change in flux linkage)'], undefined, ['As the magnet enters, the flux linkage increases, inducing an e.m.f. (first peak).', 'As it leaves, the flux linkage decreases, so the e.m.f. reverses sign.', 'The magnet accelerates, so it leaves faster: the second peak is larger and narrower.', 'The change in flux linkage is the same both times, so the areas under the two peaks are equal.'])
    ],
    summary: ['ε = NΔΦ/Δt (Faraday)', 'Induced e.m.f. opposes the change (Lenz): energy conservation', 'Moving rod: ε = Blv; direction by right-hand rule', 'Rotating coil: ε = BANω sin ωt, peak BANω', 'e.m.f. = −gradient of NΦ–t graph; area under ε–t = ΔNΦ'],
    checks: [mcq('lc-ei-1', t(16), 2, 'Lenz\'s law is a consequence of conservation of…', ['energy', 'charge', 'momentum', 'mass'], 'If the induced current helped the change, you\'d get energy for nothing.')],
    quiz: [
      mcq('lq-ei-1', t(16), 1, 'An e.m.f. is induced in a coil when…', ['the flux linkage through it changes', 'it is in a strong steady field', 'a steady current flows in it', 'it is made of iron'], 'Only a change induces an e.m.f.'),
      num('lq-ei-2', t(16), 2, 'A 1000-turn coil has its flux increased from 0 to 2.0 × 10⁻⁴ Wb in 0.050 s. Find the e.m.f. in V.', 4, 0.01, 'ε = 1000 × 2.0 × 10⁻⁴ / 0.050.', 'V'),
      mcq('lq-ei-3', t(16), 2, 'The rotation speed of a generator is halved. The peak e.m.f. and frequency…', ['both halve', 'peak halves, frequency stays the same', 'both stay the same', 'peak stays the same, frequency halves'], 'ε₀ = BANω and f = ω/2π.'),
      mcq('lq-ei-4', t(16), 2, 'The area under an e.m.f.–time graph represents…', ['the change in flux linkage', 'the energy produced', 'the charge', 'the flux density'], 'ε = d(NΦ)/dt, so ∫ε dt = Δ(NΦ).')
    ]
  },

  {
    id: 'l-phys-ac', topicId: t(17), subject: 'physics', title: 'Alternating currents and the oscilloscope', minutes: 40, mode: 'learn',
    intro: 'Peak, peak-to-peak and rms values, why rms is used for power, and how to read an oscilloscope trace.',
    blocks: [
      spec('Use I_rms = I₀/√2 and V_rms = V₀/√2 for sinusoidal a.c. (3.7.5.5)', 'Use peak and peak-to-peak values; calculate mains electricity peak and peak-to-peak values', 'Use an oscilloscope as a d.c. and a.c. voltmeter, to measure time intervals and frequencies, and to display a.c. waveforms'),
      prior(
        ['Write the power dissipated in a resistor in terms of V and R.', 'P = V²/R (also I²R and IV).'],
        ['How are period and frequency related?', 'f = 1/T.'],
        ['What does √2 equal, to 3 s.f.?', '1.41.']
      ),
      h('Describing alternating current'),
      p('An alternating current (or p.d.) repeatedly reverses direction. For a sinusoidal supply: **peak value** I₀ or V₀ is the maximum from zero; **peak-to-peak** is the distance from the top to the bottom, 2 × peak; the **period** T is the time for one cycle, f = 1/T.'),
      h('rms values'),
      p('The **mean** value of a sinusoidal a.c. is zero, which is useless for working out power. Instead we use the **root mean square (rms)** value: the steady d.c. value that would dissipate the **same power** in a resistor. Square the current (always positive), take the mean (I₀²/2 for a sine wave), then take the square root:'),
      f('I_rms = I₀ / √2,  V_rms = V₀ / √2', 'Sinusoidal a.c.'),
      p('Mains in the UK is **230 V rms**, so its peak is 230 × √2 = **325 V** and its peak-to-peak is 650 V. For power, use rms values: P = I_rms × V_rms = I_rms² R = V_rms²/R. The **peak** power is twice the mean power.'),
      watch('Only sinusoidal waveforms have rms = peak/√2. A square wave that switches between +V₀ and −V₀ has rms = V₀.'),
      h('Reading an oscilloscope'),
      diagram(scope, 'An oscilloscope trace. Count divisions, then multiply by the settings: Y-gain (volts per division) for p.d.s, time base (time per division) for times.'),
      p('• **Y-gain** (volts per division, V/div) sets the vertical scale: peak voltage = divisions from the centre line to the peak × Y-gain. Measuring peak-to-peak and halving is usually more accurate.\n• **Time base** (time per division) sets the horizontal scale: period = divisions for one cycle × time base; then f = 1/T.\n• With the time base off, an a.c. signal shows as a vertical line whose length is the peak-to-peak value.\n• A d.c. p.d. shifts the horizontal line up or down; the oscilloscope can be used as a voltmeter with very high resistance.'),
      ex('Example 1', 'A trace has a peak 3.2 divisions above the centre with Y-gain 5 V/div. One cycle spans 4.0 divisions with time base 2 ms/div. Find V₀, V_rms and f.', ['V₀ = 3.2 × 5 = 16 V', 'V_rms = 16/√2 = 11.3 V', 'T = 4.0 × 2 ms = 8.0 ms, so f = 125 Hz'], 'V₀ = 16 V, V_rms = 11 V, f = 125 Hz'),
      tryIt(num('lpa-1', t(17), 1, 'An a.c. supply has a peak-to-peak voltage of 34 V. Find its rms voltage.', 12.0, 0.1, 'V₀ = 17 V; V_rms = 17/√2 = 12.0 V.', 'V')),
      mistake('Dividing the peak-to-peak value by √2. Halve it first to get the peak.'),
      exercise('Exercise · a.c. and the oscilloscope', [
        q('Calculate:', ['V_rms = 12/√2 = 8.5 V', 'V₀ = 230√2 = 325 V; peak-to-peak 650 V', 'I₀ = 3.0√2 = 4.2 A'], ['the rms value of a p.d. with peak 12 V', 'the peak and peak-to-peak values of 230 V rms mains', 'the peak current when the rms current is 3.0 A']),
        q('An oscilloscope trace is 6.0 divisions from top to bottom with Y-gain 2.0 V/div. One complete wave spans 5.0 divisions with the time base at 0.50 ms/div.', ['V₀ = 6.0 × 2.0 / 2 = 6.0 V', 'V_rms = 6.0/√2 = 4.2 V', 'T = 2.5 ms, f = 400 Hz'], ['Find the peak voltage.', 'Find the rms voltage.', 'Find the frequency.']),
        q('A 2.3 kW kettle runs on 230 V rms mains. Find the rms current and the peak current.', 'I_rms = P/V_rms = 10 A; I₀ = 10√2 = 14 A', undefined, 'P'),
        q('Explain what is meant by the rms value of an alternating current, and why it is used rather than the mean. [3]', ['The rms value is the value of direct current that would dissipate the same power in a resistor', 'The mean of a sinusoidal current is zero (equal positive and negative halves)', 'so the mean gives no information about power; rms does, because power depends on I²'], undefined, 'E')
      ]),
      exam('A 12 Ω heater is connected to a supply of peak voltage 34 V. Calculate the mean power dissipated.', 2, ['V_rms = 34/√2 = 24 V', 'P = V_rms²/R = 24²/12 = 48 W'], undefined, ['V_rms = 34 ÷ √2 = 24.0 V', 'P = V_rms² ÷ R = 24.0² ÷ 12 = 48 W'])
    ],
    summary: ['rms = peak ÷ √2 (sinusoidal)', 'Peak-to-peak = 2 × peak', 'Mains: 230 V rms, 325 V peak', 'Use rms for power', 'Oscilloscope: Y-gain for volts, time base for period'],
    checks: [mcq('lc-ac-1', t(17), 1, 'UK mains 230 V is the…', ['rms value', 'peak value', 'peak-to-peak value', 'mean value'], 'Mains is quoted as rms.')],
    quiz: [
      num('lq-ac-1', t(17), 1, 'Find the peak voltage of a 120 V rms supply.', 170, 1, 'V₀ = 120√2 = 170 V.', 'V'),
      mcq('lq-ac-2', t(17), 2, 'The time base on an oscilloscope is changed from 5 ms/div to 10 ms/div. A wave that spanned 4 divisions now spans…', ['2 divisions', '8 divisions', '4 divisions', '1 division'], 'Each division now shows twice the time.'),
      mcq('lq-ac-3', t(17), 2, 'The mean power of a sinusoidal supply compared with its peak power is…', ['half', 'the same', '1/√2', 'double'], 'P_mean = I_rms V_rms = I₀V₀/2.'),
      num('lq-ac-4', t(17), 2, 'A trace has peak-to-peak 4.0 div at 5.0 V/div. Find V_rms.', 7.07, 0.05, 'V₀ = 10 V; V_rms = 7.07 V.', 'V')
    ]
  },

  {
    id: 'l-phys-transformer', topicId: t(18), subject: 'physics', title: 'Transformers and the National Grid', minutes: 50, mode: 'learn',
    intro: 'How transformers step voltage up and down, why they aren\'t 100% efficient, and why the National Grid uses such high voltages.',
    blocks: [
      spec('Use Nₛ/Nₚ = Vₛ/Vₚ (3.7.5.6)', 'Calculate efficiency = IₛVₛ/(IₚVₚ)', 'Explain the causes of inefficiency: eddy currents, resistance of coils, hysteresis, flux leakage, and how they are reduced', 'Explain why transmission is at high voltage'),
      prior(
        ['What does Faraday\'s law say?', 'The induced e.m.f. equals the rate of change of flux linkage.'],
        ['Write the power dissipated in a resistance in terms of I.', 'P = I²R.'],
        ['Why can a steady d.c. not induce an e.m.f. in a nearby coil?', 'Its flux is constant, so there is no change in flux linkage.']
      ),
      h('How a transformer works'),
      diagram(transformer, 'A transformer: two coils on a shared laminated soft iron core. The core guides the changing flux from the primary through the secondary.'),
      p('1. An **alternating current** in the **primary coil** produces an **alternating (changing) magnetic flux** in the soft iron **core**.\n2. The core carries this changing flux through the **secondary coil**.\n3. The changing flux linkage **induces an alternating e.m.f.** in the secondary (Faraday\'s law).\nA transformer only works with **a.c.**: a steady d.c. gives a constant flux, so nothing is induced.'),
      f('Nₛ / Nₚ = Vₛ / Vₚ', 'Turns ratio (ideal transformer)'),
      p('More turns on the secondary: **step-up** (Vₛ > Vₚ). Fewer: **step-down**. For an **ideal** (100% efficient) transformer, power in = power out: IₚVₚ = IₛVₛ, so stepping the voltage up steps the current **down** by the same factor.'),
      f('efficiency = IₛVₛ / IₚVₚ', 'Efficiency'),
      ex('Example 1', 'A transformer has 4000 primary turns and 200 secondary turns, with 230 V across the primary. The secondary current is 2.0 A and the primary current is 0.11 A. Find Vₛ and the efficiency.', ['Vₛ = 230 × 200/4000 = 11.5 V', 'Efficiency = (2.0 × 11.5) ÷ (0.11 × 230) = 23 ÷ 25.3'], '11.5 V; 91%'),
      h('Energy losses and how to reduce them'),
      table(['Loss', 'Cause', 'Reduced by'], [
        ['Eddy currents', 'The changing flux induces currents in the core itself, which heat it', 'A laminated core: thin sheets insulated from each other, breaking up the current paths'],
        ['Resistance (I²R)', 'Heating in the coils', 'Thick, low-resistance copper wire (especially for the high-current coil)'],
        ['Hysteresis', 'Energy needed to magnetise and demagnetise the core every cycle', 'A soft iron core, which is easily magnetised and demagnetised'],
        ['Flux leakage', 'Not all the flux from the primary passes through the secondary', 'Good core design; winding the coils on top of each other']
      ]),
      tryIt(mcq('lpt-1', t(18), 2, 'Why is a transformer core laminated?', ['To reduce eddy currents', 'To increase flux leakage', 'To reduce coil resistance', 'To make it work with d.c.'], 'Insulated layers break up eddy current paths.')),
      h('The National Grid'),
      p('For a fixed power P = IV, transmitting at **high voltage** means a **low current**. The power wasted in the cables is **P_loss = I²R**, so a small current wastes far less energy. **Step-up** transformers raise the voltage to hundreds of kilovolts at power stations; **step-down** transformers lower it in stages to 230 V for homes. This is the main reason the grid uses a.c.: transformers need it.'),
      ex('Example 2', '1.0 MW is sent through cables of total resistance 5.0 Ω. Compare the power lost at 400 kV and at 25 kV.', ['At 400 kV: I = 1.0 × 10⁶ / 4.0 × 10⁵ = 2.5 A; loss = 2.5² × 5.0 = 31 W', 'At 25 kV: I = 40 A; loss = 40² × 5.0 = 8000 W'], '31 W versus 8.0 kW: 256 times less at the higher voltage'),
      problem('Loss ∝ I² ∝ 1/V². Multiplying the transmission voltage by k divides the cable loss by k². In Example 2, 400/25 = 16 and 16² = 256.'),
      mistake('Saying high voltage reduces resistance. The cables\' resistance doesn\'t change; the **current** is smaller, so I²R is smaller.'),
      exercise('Exercise · Transformers and the grid', [
        q('Calculate:', ['Vₛ = 230 × 25/500 = 11.5 V', 'Nₛ/Nₚ = 400/11 = 36 (step-up)', 'Iₚ = IₛVₛ/Vₚ = 2.0 × 12/230 = 0.10 A'], ['Vₛ for 500 primary turns, 25 secondary turns and 230 V input', 'the turns ratio needed to step 11 kV up to 400 kV', 'the primary current for an ideal transformer giving 2.0 A at 12 V from 230 V mains']),
        q('A transformer takes 0.50 A at 230 V and delivers 4.5 A at 24 V. Find its efficiency.', '(4.5 × 24) / (0.50 × 230) = 108/115 = 0.94 (94%)'),
        q('500 MW is transmitted through lines of total resistance 10 Ω. Find the power lost, and the percentage of the power lost, at 400 kV and at 132 kV.', ['400 kV: I = 1250 A; loss = 1250² × 10 = 15.6 MW (3.1%)', '132 kV: I = 3790 A; loss = 1.4 × 10⁸ W (29%)'], undefined, 'P'),
        q('Describe the causes of energy loss in a transformer and explain how each is reduced. [6]', ['Eddy currents: induced in the core by the changing flux, heating it', 'Reduced by laminating the core (insulated layers)', 'Resistance of coils: I²R heating', 'Reduced by thick (low-resistance) copper wire', 'Hysteresis: energy used to repeatedly magnetise/demagnetise the core; reduced with soft iron', 'Flux leakage: not all primary flux links the secondary; reduced by core design/winding coils together'], undefined, 'E')
      ]),
      exam('Explain why electrical power is transmitted at very high voltages in the National Grid.', 3, ['For a given power, P = IV, so high V means low I', 'Power lost in cables = I²R', 'So less energy is wasted as heat in the cables'], undefined, ['The power to be delivered is fixed, and P = IV, so a higher V means a lower I.', 'The power wasted heating the cables is I²R.', 'A lower current therefore wastes far less energy (loss ∝ 1/V²).'])
    ],
    summary: ['Changing primary current → changing flux in core → induced e.m.f. in secondary', 'Vₛ/Vₚ = Nₛ/Nₚ; efficiency = IₛVₛ/IₚVₚ', 'Losses: eddy currents (laminate), I²R (thick wire), hysteresis (soft iron), leakage', 'Grid: high V, low I, small I²R loss (loss ∝ 1/V²)'],
    checks: [mcq('lc-tr-1', t(18), 1, 'A transformer will not work with…', ['direct current', 'alternating current', 'a soft iron core', 'more secondary turns than primary'], 'A.c. is needed to produce a changing flux.')],
    quiz: [
      num('lq-tr-1', t(18), 1, 'A step-down transformer has 1200 primary turns and 60 secondary turns. Find Vₛ for 240 V input.', 12, 0.01, 'Vₛ = 240 × 60/1200.', 'V'),
      mcq('lq-tr-2', t(18), 2, 'In an ideal step-up transformer, the secondary current is…', ['smaller than the primary current', 'larger than the primary current', 'equal to the primary current', 'zero'], 'IₚVₚ = IₛVₛ.'),
      mcq('lq-tr-3', t(18), 2, 'Doubling the transmission voltage for the same power changes the cable loss by a factor of…', ['¼', '½', '2', '4'], 'I halves, so I²R quarters.'),
      mcq('lq-tr-4', t(18), 2, 'Hysteresis loss is reduced by using…', ['a soft iron core', 'a laminated core', 'thick copper wire', 'more turns'], 'Soft iron is easily magnetised and demagnetised.')
    ]
  }
]
