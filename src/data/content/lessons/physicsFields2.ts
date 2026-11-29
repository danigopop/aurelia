import type { Lesson } from '../types'
import { ex, exam, f, h, mcq, mistake, num, p, recap, short, stretch, table, tip, tryIt } from './helpers'

// AQA 7408 3.7.4 Capacitance and 3.7.5 Magnetic fields.

const t = (n: number) => `physics-fields-${n}`

export const physicsFieldLessons2: Lesson[] = [
  {
    id: 'l-phys-capacitance', topicId: t(9), subject: 'physics', title: 'Capacitance', minutes: 25, mode: 'learn',
    intro: 'What a capacitor stores, what a farad is, and how charge and p.d. are linked.',
    blocks: [
      h('What a capacitor does'),
      p('A capacitor is two conducting plates separated by an insulator. Connect it to a supply and electrons are pushed onto one plate and pulled off the other. The plates end up with **equal and opposite charges**, +Q and −Q. No charge flows through the insulator; the current only flows while the plates are charging. "The charge on a capacitor" means Q, the charge on either plate.'),
      h('Capacitance'),
      f('C = Q / V', 'Capacitance: charge stored per volt'),
      p('Unit: the **farad (F)** = 1 coulomb per volt. A farad is huge; real capacitors are usually µF (10⁻⁶), nF (10⁻⁹) or pF (10⁻¹²). A graph of Q against V for a capacitor is a straight line through the origin with gradient C.'),
      ex('Worked example', 'A 470 µF capacitor is charged to 12 V. How much charge is stored, and how many electrons have moved?', ['Q = CV = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C', 'Electrons = Q/e = 5.64 × 10⁻³ ÷ 1.60 × 10⁻¹⁹ = 3.5 × 10¹⁶'], '5.6 mC; 3.5 × 10¹⁶ electrons'),
      tryIt(num('lpc-1', t(9), 1, 'A capacitor stores 2.0 × 10⁻⁴ C at 50 V. Find its capacitance in µF.', 4, 0.01, 'C = Q/V = 2.0 × 10⁻⁴ / 50 = 4.0 × 10⁻⁶ F = 4.0 µF.', 'µF')),
      mistake('Saying the capacitor stores charge 2Q because each plate has Q. The charge stored is Q; the net charge on the whole capacitor is zero.'),
      exam('Define capacitance and state its unit. A capacitor charged to 6.0 V stores 0.36 mC. Calculate its capacitance.', 3, ['Charge stored per unit p.d. (C = Q/V)', 'Farad (F) or C V⁻¹', 'C = 0.36 × 10⁻³ / 6.0 = 6.0 × 10⁻⁵ F (60 µF)'])
    ],
    summary: ['Plates carry +Q and −Q', 'C = Q/V, unit farad (C V⁻¹)', 'Q–V graph: straight line, gradient C'],
    checks: [mcq('lc-pc-1', t(9), 1, '1 farad equals…', ['1 coulomb per volt', '1 volt per coulomb', '1 joule per coulomb', '1 coulomb per second'], 'C = Q/V.')]
  },

  {
    id: 'l-phys-parallelplate', topicId: t(10), subject: 'physics', title: 'Parallel plate capacitors and dielectrics', minutes: 30, mode: 'learn',
    intro: 'What decides a capacitor\'s capacitance, and why putting an insulator between the plates increases it.',
    blocks: [
      h('The formula'),
      f('C = Aε₀εᵣ / d', 'Parallel plate capacitor'),
      p('• A: overlapping area of the plates (bigger plates hold more charge)\n• d: separation (closer plates attract charges more strongly)\n• ε₀: permittivity of free space; εᵣ: **relative permittivity** (dielectric constant) of the material between the plates. For air, εᵣ ≈ 1.'),
      ex('Worked example', 'Square plates of side 10 cm are 1.0 mm apart in air. Find C. A dielectric with εᵣ = 4.0 is then inserted to fill the gap. Find the new C.', ['A = 0.10² = 0.010 m²', 'C = 0.010 × 8.85 × 10⁻¹² × 1 ÷ 1.0 × 10⁻³ = 8.85 × 10⁻¹¹ F (88.5 pF)', 'With dielectric: 4.0 × 88.5 pF = 354 pF'], '88.5 pF, then 354 pF'),
      h('How a dielectric works'),
      p('A dielectric is made of **polar molecules** (or molecules that become polarised). In the field between the plates, they rotate to line up: their negative ends face the positive plate. This creates an electric field **opposing** the applied field, so for the same charge on the plates, the p.d. is lower. With C = Q/V, lower V for the same Q means **higher capacitance**. If the capacitor stays connected to the supply (V fixed), more charge flows on instead.\nεᵣ = C (with dielectric) ÷ C (vacuum).'),
      tryIt(mcq('lpc-2', t(10), 2, 'The plate separation of an air-filled capacitor is halved and a dielectric with εᵣ = 3 is inserted. The capacitance becomes…', ['6 times bigger', '1.5 times bigger', '3 times bigger', '2/3 of the original'], 'C ∝ εᵣ/d: 3 × 2 = 6.')),
      mistake('Saying the dielectric "stores charge". It doesn\'t: it reduces the field between the plates so more charge can be stored on the plates at a given p.d.'),
      exam('Explain, in terms of molecules, why inserting a dielectric between the plates of a charged, isolated capacitor reduces the p.d. across it.', 3, ['Dielectric molecules are polar and align in the field (negative ends towards positive plate)', 'This produces an opposing field, reducing the resultant field between the plates', 'Charge is unchanged (isolated), so V = Ed falls (and C = Q/V rises)'])
    ],
    summary: ['C = Aε₀εᵣ/d', 'Bigger area, smaller gap, bigger εᵣ → bigger C', 'Polar molecules align and oppose the field, so V falls for the same Q'],
    checks: [num('lc-pp-1', t(10), 2, 'An air capacitor of 50 pF has a dielectric inserted that raises C to 300 pF. What is εᵣ?', 6, 0.01, 'εᵣ = 300/50 = 6.')]
  },

  {
    id: 'l-phys-capenergy', topicId: t(11), subject: 'physics', title: 'Energy stored by a capacitor', minutes: 25, mode: 'learn',
    intro: 'Why the energy is ½QV and not QV, and where the other half goes.',
    blocks: [
      h('Area under the Q–V graph'),
      p('As a capacitor charges, each extra bit of charge ΔQ has to be pushed on against the p.d. already there, so the work done is VΔQ. Adding these up is the **area under the V–Q graph**: a triangle of base Q and height V.'),
      f('E = ½QV = ½CV² = ½Q²/C', 'Energy stored'),
      ex('Worked example', 'A 2200 µF capacitor is charged to 9.0 V. Calculate the energy stored.', ['E = ½CV² = 0.5 × 2200 × 10⁻⁶ × 9.0²', '= 0.5 × 2.2 × 10⁻³ × 81'], '0.089 J'),
      h('Where the other half goes'),
      p('The battery moves charge Q through p.d. V, so it supplies energy **QV**. The capacitor stores only **½QV**. The other half is dissipated as heat in the resistance of the circuit while charging, whatever that resistance is.'),
      tryIt(num('lpc-3', t(11), 2, 'The p.d. across a capacitor is tripled. By what factor does the stored energy increase?', 9, 0.01, 'E ∝ V² so ×9.')),
      tip('Pick the version of the formula that uses what you are given. If C stays fixed and V changes, use ½CV². If the capacitor is isolated (Q fixed), use ½Q²/C.'),
      exam('A defibrillator capacitor of 150 µF is charged to 2.5 kV. (a) Calculate the energy stored. [2] (b) It discharges in 5.0 ms. Calculate the mean power delivered. [1]', 3, ['(a) E = ½ × 150 × 10⁻⁶ × (2500)²', '(a) = 470 J', '(b) P = 470 / 5.0 × 10⁻³ = 9.4 × 10⁴ W'])
    ],
    summary: ['Energy = area under V–Q graph', 'E = ½QV = ½CV² = ½Q²/C', 'Supply gives QV; half is lost as heat in the resistance'],
    checks: [mcq('lc-ce-1', t(11), 1, 'What does the area under a graph of p.d. against charge represent for a capacitor?', ['Energy stored', 'Capacitance', 'Current', 'Time constant'], 'Area = ½QV.')]
  },

  {
    id: 'l-phys-bfield', topicId: t(13), subject: 'physics', title: 'Magnetic flux density and F = BIl', minutes: 30, mode: 'learn',
    intro: 'The force on a current-carrying wire in a magnetic field, Fleming\'s left-hand rule, and what a tesla is.',
    blocks: [
      recap('Recap: magnetic fields', [p('Field lines go from north to south outside a magnet. A current in a wire produces a circular field around it (right-hand grip rule). When that field overlaps another field, the wire feels a force: the motor effect.')]),
      h('The force on a wire'),
      p('A straight wire of length l carrying current I at right angles to a uniform magnetic field of flux density B feels a force:'),
      f('F = BIl', 'Wire perpendicular to the field'),
      p('If the wire is at angle θ to the field, F = BIl sin θ. Parallel to the field (θ = 0): no force.\n**Direction**: Fleming\'s left-hand rule. First finger = Field (N to S), seCond finger = Current (conventional), thuMb = Motion (force).'),
      h('Defining the tesla'),
      p('Rearranging, B = F/(Il). **Magnetic flux density** is the force per unit length per unit current on a wire at right angles to the field. 1 tesla (T) is the flux density that produces a force of 1 N on 1 m of wire carrying 1 A perpendicular to the field.'),
      ex('Worked example', 'A wire 5.0 cm long carries 3.0 A at right angles to a field of 0.25 T. Find the force. What happens if the wire is turned to 30° to the field?', ['F = BIl = 0.25 × 3.0 × 0.050 = 0.0375 N', 'At 30°: F = 0.0375 × sin 30° = 0.019 N'], '0.038 N; 0.019 N'),
      tryIt(num('lpb-1', t(13), 1, 'A 20 cm wire carrying 4.0 A at right angles to a field feels a force of 0.12 N. Find B in T.', 0.15, 0.001, 'B = F/(Il) = 0.12/(4.0 × 0.20) = 0.15 T.', 'T')),
      stretch('Measuring B with a top-pan balance (required practical 10)', [p('A magnet sits on a balance with a wire clamped across its poles. Turning on the current changes the balance reading by Δm, because the wire pushes back on the magnet (Newton\'s 3rd law). Then F = Δm g = BIl, so a graph of F against I has gradient Bl. This is a common Paper 3 practical question.')]),
      mistake('Using the right hand for the motor effect. Motor: **left** hand. (The right hand is for generators and for the field around a wire.)'),
      exam('Define the tesla. A horizontal wire of length 0.060 m carries 2.5 A perpendicular to a horizontal magnetic field. The force on it is 9.0 mN. Calculate B.', 3, ['1 T: field producing 1 N on 1 m of wire carrying 1 A at right angles to the field', 'B = F/(Il) = 9.0 × 10⁻³ / (2.5 × 0.060)', 'B = 0.060 T'])
    ],
    summary: ['F = BIl (perpendicular); BIl sin θ at angle θ', 'Fleming\'s left-hand rule for direction', '1 T = 1 N A⁻¹ m⁻¹'],
    checks: [mcq('lc-bf-1', t(13), 1, 'A current-carrying wire parallel to a magnetic field feels…', ['no force', 'maximum force', 'a force along the wire', 'a force equal to BIl'], 'sin 0° = 0.')]
  },

  {
    id: 'l-phys-movingcharge', topicId: t(14), subject: 'physics', title: 'Charged particles in magnetic fields', minutes: 35, mode: 'learn',
    intro: 'Why charged particles move in circles in a magnetic field, and how cyclotrons and mass spectrometers use this.',
    blocks: [
      h('The force on a moving charge'),
      f('F = BQv', 'Velocity perpendicular to the field'),
      p('Direction from Fleming\'s left-hand rule, with "current" in the direction a **positive** charge moves (for an electron, point the second finger the opposite way).\nThe force is always **perpendicular to the velocity**, so it does no work: speed and kinetic energy stay constant, but the direction changes. The result is **circular motion**.'),
      h('Radius of the circle'),
      p('The magnetic force provides the centripetal force: BQv = mv²/r, so'),
      f('r = mv / (BQ)'),
      ex('Worked example 1', 'An electron moving at 3.0 × 10⁷ m s⁻¹ enters a field of 2.0 mT at right angles. Find the radius of its path.', ['r = mv/(BQ) = 9.11 × 10⁻³¹ × 3.0 × 10⁷ ÷ (2.0 × 10⁻³ × 1.60 × 10⁻¹⁹)', '= 2.73 × 10⁻²³ ÷ 3.2 × 10⁻²²'], '0.085 m (8.5 cm)'),
      tryIt(num('lpm-1', t(14), 2, 'A proton (m = 1.67 × 10⁻²⁷ kg) moves at 2.0 × 10⁶ m s⁻¹ perpendicular to a 0.50 T field. Find the radius in cm.', 4.2, 0.05, 'r = 1.67 × 10⁻²⁷ × 2.0 × 10⁶ / (0.50 × 1.60 × 10⁻¹⁹) = 0.042 m = 4.2 cm.', 'cm')),
      h('The cyclotron'),
      p('A cyclotron accelerates charged particles using two hollow D-shaped electrodes ("dees") in a magnetic field, with an alternating p.d. across the gap. Each time a particle crosses the gap it speeds up, and its radius increases, so it spirals outwards. The time for half a circle is πm/(BQ), which **does not depend on speed**, so a constant-frequency a.c. supply keeps in step:'),
      f('f = BQ / (2πm)', 'Cyclotron frequency'),
      ex('Worked example 2', 'Find the frequency of the a.c. supply for a cyclotron accelerating protons in a 1.5 T field.', ['f = 1.5 × 1.60 × 10⁻¹⁹ ÷ (2π × 1.67 × 10⁻²⁷)'], '2.3 × 10⁷ Hz (23 MHz)'),
      tryIt(mcq('lpm-2', t(14), 2, 'The speed of a charged particle in a uniform magnetic field doubles. Its time period of circular motion…', ['stays the same', 'doubles', 'halves', 'quadruples'], 'T = 2πm/(BQ): no v in it. Radius doubles, but so does speed.')),
      stretch('Velocity selectors and mass spectrometers', [p('Crossed electric and magnetic fields let through only particles with EQ = BQv, that is v = E/B, undeflected. A mass spectrometer then sends these selected ions into a magnetic field alone: r = mv/(BQ), so ions with different masses land at different radii, letting you measure mass.')]),
      mistake('Saying the magnetic force speeds the particle up. It is perpendicular to the motion, so it only changes direction. In a cyclotron, the **electric field** in the gap does the accelerating.'),
      exam('Explain why a charged particle moving at right angles to a uniform magnetic field travels in a circle, and show that its radius is r = mv/(BQ).', 4, ['Force BQv is perpendicular to the velocity', 'So it changes direction but not speed (no work done)', 'Constant-size force always towards a centre gives circular motion (centripetal force)', 'BQv = mv²/r → r = mv/(BQ)'])
    ],
    summary: ['F = BQv, perpendicular to velocity', 'Speed constant; path circular', 'r = mv/(BQ)', 'Cyclotron f = BQ/(2πm), independent of speed'],
    checks: [mcq('lc-mc-1', t(14), 1, 'The work done by a magnetic field on a moving charge is…', ['zero', 'BQv', 'BQvr', '½mv²'], 'Force perpendicular to motion does no work.')]
  },

  {
    id: 'l-phys-flux', topicId: t(15), subject: 'physics', title: 'Magnetic flux and flux linkage', minutes: 25, mode: 'learn',
    intro: 'Flux and flux linkage are the quantities that electromagnetic induction depends on. Get the cos θ right here and the next lesson is easy.',
    blocks: [
      h('Flux'),
      f('Φ = BA', 'Magnetic flux (field perpendicular to the area)'),
      p('Flux is like "how many field lines pass through" an area. Unit: the **weber (Wb)** = T m². If the field isn\'t perpendicular to the area, only the component along the normal counts.'),
      h('Flux linkage'),
      p('A coil of N turns links the flux N times:'),
      f('NΦ = BAN cos θ', 'θ is the angle between the field and the NORMAL to the coil'),
      p('• Plane of the coil perpendicular to B (normal parallel to B): θ = 0, maximum linkage BAN.\n• Plane of the coil parallel to B: θ = 90°, zero linkage.\nUnit: Wb-turns.'),
      ex('Worked example', 'A 200-turn coil of area 4.0 × 10⁻⁴ m² is in a 0.050 T field. The normal to the coil makes 60° with the field. Find the flux linkage.', ['NΦ = BAN cos θ = 0.050 × 4.0 × 10⁻⁴ × 200 × cos 60°'], '2.0 × 10⁻³ Wb-turns'),
      tryIt(mcq('lpf-1', t(15), 2, 'A coil\'s plane is parallel to a uniform magnetic field. Its flux linkage is…', ['zero', 'maximum', 'BAN/2', 'BAN'], 'Plane parallel to B means the normal is at 90°: cos 90° = 0.')),
      mistake('Using θ as the angle between the field and the **plane** of the coil. The formula uses the angle to the **normal**. If a question gives the angle to the plane, use sin instead (or 90° − angle).'),
      exam('A square coil of side 3.0 cm has 150 turns. It is placed with its plane at 30° to a uniform field of 0.20 T. Calculate the flux linkage.', 2, ['Angle to normal = 60° (or use sin 30°)', 'NΦ = 0.20 × 9.0 × 10⁻⁴ × 150 × cos 60° = 0.0135 Wb-turns'])
    ],
    summary: ['Φ = BA (Wb)', 'NΦ = BAN cos θ, θ to the normal', 'Maximum when the coil faces the field; zero when edge-on'],
    checks: [mcq('lc-fl-1', t(15), 1, 'The unit of magnetic flux is…', ['weber', 'tesla', 'henry', 'farad'], 'Wb = T m².')]
  },

  {
    id: 'l-phys-induction', topicId: t(16), subject: 'physics', title: 'Electromagnetic induction: Faraday and Lenz', minutes: 40, mode: 'learn',
    intro: 'Changing flux linkage induces an e.m.f. This lesson covers Faraday\'s and Lenz\'s laws, moving rods, and the rotating coil that every generator is based on.',
    blocks: [
      h('Faraday\'s law'),
      p('An e.m.f. is induced whenever the **flux linkage through a circuit changes**: by moving a magnet, moving a wire, changing the field, or rotating a coil. The size of the induced e.m.f. equals the **rate of change of flux linkage**:'),
      f('ε = N ΔΦ / Δt', "Faraday's law (magnitude)"),
      h('Lenz\'s law'),
      p('The **direction** of the induced e.m.f. (and any current it drives) is such that it **opposes the change** that produced it. Push a north pole into a coil and the coil\'s near end becomes a north pole, repelling the magnet. This is energy conservation: you must do work to induce a current.'),
      ex('Worked example 1: changing field', 'A 500-turn coil of area 2.0 × 10⁻³ m² is perpendicular to a field that falls steadily from 0.40 T to zero in 0.10 s. Find the induced e.m.f.', ['Change in flux linkage = NΔ(BA) = 500 × 0.40 × 2.0 × 10⁻³ = 0.40 Wb-turns', 'ε = 0.40 ÷ 0.10'], '4.0 V'),
      h('A moving straight conductor'),
      p('A rod of length l moving at speed v perpendicular to a field B sweeps out area lv each second, so ε = Blv. Direction: Fleming\'s **right**-hand rule (generator).'),
      tryIt(num('lpi-1', t(16), 1, 'A 0.50 m rod moves at 4.0 m s⁻¹ at right angles to a 0.060 T field. Find the induced e.m.f. in V.', 0.12, 0.001, 'ε = Blv = 0.060 × 0.50 × 4.0 = 0.12 V.', 'V')),
      h('The rotating coil (a.c. generator)'),
      p('A coil rotating at angular speed ω in a uniform field has flux linkage NΦ = BAN cos ωt. Its rate of change gives:'),
      f('ε = BANω sin ωt, peak ε₀ = BANω', 'Rotating coil'),
      p('The e.m.f. is **maximum when the coil\'s plane is parallel to the field** (flux linkage is zero but changing fastest) and **zero when the coil faces the field** (linkage maximum, momentarily not changing). Doubling the speed of rotation doubles both the peak e.m.f. and the frequency.'),
      ex('Worked example 2', 'A 100-turn coil of area 0.010 m² rotates at 50 Hz in a 0.20 T field. Find the peak e.m.f.', ['ω = 2πf = 314 rad s⁻¹', 'ε₀ = BANω = 0.20 × 0.010 × 100 × 314'], '63 V'),
      tryIt(mcq('lpi-2', t(16), 2, 'At the instant the induced e.m.f. in a rotating coil is zero, the coil\'s plane is…', ['perpendicular to the field (flux linkage maximum)', 'parallel to the field', 'at 45° to the field', 'moving fastest through the field'], 'Linkage is at a maximum and momentarily not changing.')),
      stretch('Graphs: flux linkage and e.m.f.', [p('Since ε = −d(NΦ)/dt, the e.m.f.–time graph is the **negative gradient** of the flux linkage–time graph. A cosine flux graph gives a sine e.m.f. graph, shifted by a quarter cycle. The area under an e.m.f.–time graph gives the change in flux linkage.')]),
      mistake('Thinking a large flux gives a large e.m.f. It is the **rate of change** that matters: a huge steady flux induces nothing.'),
      exam('A bar magnet is dropped through a coil connected to a data logger. Describe and explain the shape of the e.m.f.–time graph.', 4, ['E.m.f. induced as magnet enters (flux linkage increasing), then reverses as it leaves (decreasing)', 'Second peak is opposite in sign (Lenz\'s law)', 'Second peak is larger in size and shorter because the magnet is moving faster (accelerating)', 'Areas under both peaks are equal (same change in flux linkage)'])
    ],
    summary: ['ε = NΔΦ/Δt (Faraday)', 'Induced e.m.f. opposes the change (Lenz)', 'Moving rod: ε = Blv', 'Rotating coil: ε = BANω sin ωt, peak BANω'],
    checks: [mcq('lc-ei-1', t(16), 2, 'Lenz\'s law is a consequence of conservation of…', ['energy', 'charge', 'momentum', 'mass'], 'If the induced current helped the change, you\'d get energy for nothing.')]
  },

  {
    id: 'l-phys-ac', topicId: t(17), subject: 'physics', title: 'Alternating currents and the oscilloscope', minutes: 25, mode: 'learn',
    intro: 'Peak, peak-to-peak and rms values, and reading an oscilloscope trace.',
    blocks: [
      h('rms values'),
      p('An alternating current changes direction, so its average is zero. To compare its heating effect with d.c., we use the **root mean square (rms)** value: the d.c. value that would dissipate the same power in a resistor.'),
      f('I_rms = I₀ / √2,  V_rms = V₀ / √2', 'Sinusoidal a.c.'),
      p('Peak-to-peak = 2 × peak. Mains in the UK is 230 V **rms**, so its peak is 230 × √2 = 325 V. For power, use rms values: P = I_rms V_rms.'),
      h('Reading an oscilloscope'),
      p('• **Y-gain** (volts per division) sets the vertical scale: peak voltage = number of divisions from centre to peak × Y-gain.\n• **Time base** (time per division) sets the horizontal scale: period = divisions for one cycle × time base; f = 1/T.'),
      ex('Worked example', 'A trace has a peak 3.2 divisions above the centre with Y-gain 5 V/div. One cycle spans 4.0 divisions with time base 2 ms/div. Find V₀, V_rms and f.', ['V₀ = 3.2 × 5 = 16 V', 'V_rms = 16/√2 = 11.3 V', 'T = 4.0 × 2 ms = 8.0 ms, so f = 125 Hz'], 'V₀ = 16 V, V_rms = 11 V, f = 125 Hz'),
      tryIt(num('lpa-1', t(17), 1, 'An a.c. supply has a peak-to-peak voltage of 34 V. Find its rms voltage.', 12.0, 0.1, 'V₀ = 17 V; V_rms = 17/√2 = 12.0 V.', 'V')),
      mistake('Dividing the peak-to-peak value by √2. Halve it first to get the peak.'),
      exam('A 12 Ω heater is connected to a supply of peak voltage 34 V. Calculate the mean power dissipated.', 2, ['V_rms = 34/√2 = 24 V', 'P = V_rms²/R = 24²/12 = 48 W'])
    ],
    summary: ['rms = peak ÷ √2 (sinusoidal)', 'Peak-to-peak = 2 × peak', 'Use rms for power', 'Oscilloscope: Y-gain for volts, time base for period'],
    checks: [mcq('lc-ac-1', t(17), 1, 'UK mains 230 V is the…', ['rms value', 'peak value', 'peak-to-peak value', 'mean value'], 'Mains is quoted as rms.')]
  },

  {
    id: 'l-phys-transformer', topicId: t(18), subject: 'physics', title: 'Transformers and the National Grid', minutes: 30, mode: 'learn',
    intro: 'How transformers step voltage up and down, why they aren\'t 100% efficient, and why the grid uses such high voltages.',
    blocks: [
      h('How a transformer works'),
      p('An alternating current in the **primary coil** produces a changing magnetic flux in the soft iron **core**. The core carries this changing flux through the **secondary coil**, inducing an alternating e.m.f. there (Faraday). A transformer only works with a.c.: steady d.c. gives no changing flux.'),
      f('Nₛ / Nₚ = Vₛ / Vₚ', 'Turns ratio'),
      f('efficiency = IₛVₛ / IₚVₚ', 'Efficiency'),
      ex('Worked example', 'A transformer has 4000 primary turns and 200 secondary turns, with 230 V across the primary. The secondary current is 2.0 A and the primary current is 0.11 A. Find Vₛ and the efficiency.', ['Vₛ = 230 × 200/4000 = 11.5 V', 'Efficiency = (2.0 × 11.5) ÷ (0.11 × 230) = 23 ÷ 25.3'], '11.5 V; 91%'),
      h('Energy losses and how to reduce them'),
      table(['Loss', 'Cause', 'Reduced by'], [
        ['Eddy currents', 'Changing flux induces currents in the core, which heat it', 'Laminated core (thin insulated layers)'],
        ['Resistance (I²R)', 'Heating in the coils', 'Thick, low-resistance copper wire'],
        ['Hysteresis', 'Energy needed to repeatedly magnetise and demagnetise the core', 'Soft iron core'],
        ['Flux leakage', 'Not all flux from the primary links the secondary', 'Good core design, coils wound on top of each other']
      ]),
      h('The National Grid'),
      p('For a fixed power P = IV, transmitting at **high voltage** means **low current**. Power lost in the cables is I²R, so a small current wastes far less energy. Step-up transformers raise the voltage at power stations; step-down transformers lower it for homes.'),
      ex('Worked example 2', '1.0 MW is sent through cables of total resistance 5.0 Ω. Compare the power lost at 400 kV and at 25 kV.', ['At 400 kV: I = 1.0 × 10⁶ / 4.0 × 10⁵ = 2.5 A; loss = 2.5² × 5.0 = 31 W', 'At 25 kV: I = 40 A; loss = 40² × 5.0 = 8000 W'], '31 W versus 8.0 kW: 256 times less at the higher voltage'),
      tryIt(mcq('lpt-1', t(18), 2, 'Why is a transformer core laminated?', ['To reduce eddy currents', 'To increase flux leakage', 'To reduce coil resistance', 'To make it work with d.c.'], 'Insulated layers break up eddy current paths.')),
      mistake('Saying high voltage reduces resistance. The cables\' resistance doesn\'t change; the **current** is smaller, so I²R is smaller.'),
      exam('Explain why electrical power is transmitted at very high voltages in the National Grid.', 3, ['For a given power, P = IV, so high V means low I', 'Power lost in cables = I²R', 'So less energy is wasted as heat in the cables'])
    ],
    summary: ['Changing primary current → changing flux in core → induced e.m.f. in secondary', 'Vₛ/Vₚ = Nₛ/Nₚ; efficiency = IₛVₛ/IₚVₚ', 'Losses: eddy currents (laminate), I²R (thick wire), hysteresis (soft iron), leakage', 'Grid: high V, low I, small I²R loss'],
    checks: [mcq('lc-tr-1', t(18), 1, 'A transformer will not work with…', ['direct current', 'alternating current', 'a soft iron core', 'more secondary turns than primary'], 'A.c. is needed to produce a changing flux.')]
  }
]
