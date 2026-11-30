import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, recap, short, spec, stretch, table, tip, watch } from './helpers'
import { decayCurve, photocell, rcCurves, shmEnergy, shmGraphs } from './physicsCoreDiagrams'

// Upgraded Physics lessons (v0.5 format). Constants from the AQA data booklet; every number checked with Python.

export const physicsCoreLessons: Lesson[] = [
  {
    id: 'l-phys-photo', topicId: 'physics-particles-8', subject: 'physics', title: 'The photoelectric effect', minutes: 60, mode: 'learn',
    intro: 'Shine light of a high enough frequency on a clean metal and electrons fly off. The details of how this happens could not be explained by waves, and were the first strong evidence that light comes in packets: photons.',
    blocks: [
      spec('Threshold frequency; photon explanation of threshold frequency (3.2.2.1)', 'Work function φ, stopping potential', 'Photoelectric equation hf = φ + Eₖ(max)', 'Eₖ(max) is the maximum kinetic energy of the photoelectrons', 'The experimental details of the measurement of stopping potential are not required'),
      prior(['What is the energy of a photon of frequency f?', 'E = hf, where h = 6.63 × 10⁻³⁴ J s.'], ['How do you convert between joules and electronvolts?', '1 eV = 1.60 × 10⁻¹⁹ J. Divide joules by 1.60 × 10⁻¹⁹ to get eV.'], ['How are wavelength and frequency linked for light?', 'c = fλ, so f = c/λ and E = hc/λ.']),
      h('What is observed'),
      p('When ultraviolet light falls on a clean zinc plate, electrons (**photoelectrons**) are emitted. Experiments show four key facts:\n• Below a **threshold frequency** f₀ no electrons are emitted, however intense the light and however long it shines.\n• Above f₀, emission starts **instantly**.\n• The **maximum kinetic energy** of the electrons increases with frequency, but does not depend on intensity.\n• Increasing the **intensity** increases the **number** of electrons emitted per second.'),
      diagram(photocell, 'Left: light releases electrons from the cathode, which cross to the anode and are detected as a current. Right: Eₖ(max) against frequency is a straight line of gradient h.'),
      h('Why waves fail'),
      p('In the wave model, energy arrives continuously and is spread across the surface, with more intense light delivering more energy per second. So any frequency should free electrons if it is bright enough or shines for long enough, and brighter light should give faster electrons. Neither happens.'),
      h('The photon explanation'),
      p('Einstein proposed that light arrives as **photons**, each with energy E = hf. Each electron absorbs **one whole photon**, in a one-to-one interaction. To escape, the electron needs at least the **work function φ**: the minimum energy needed to remove an electron from the metal surface. Any energy left over becomes kinetic energy.'),
      f('hf = φ + Eₖ(max)', 'Photoelectric equation'),
      p('Eₖ(max) is a **maximum** because electrons below the surface lose some energy on the way out; only those at the surface leave with all the spare energy. This explains every observation: if hf < φ no single photon has enough energy (threshold, f₀ = φ/h); one photon is absorbed at once (instant); more frequency means more energy per photon (higher Eₖ); more intensity means more photons per second, so more electrons, each with the same maximum energy.'),
      ex('Worked example 1', 'Light of wavelength 400 nm falls on a metal with work function 2.3 eV. Find Eₖ(max) in eV and the threshold frequency.', ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(400 × 10⁻⁹) = 4.97 × 10⁻¹⁹ J', 'In eV: 4.97 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 3.11 eV', 'Eₖ(max) = 3.11 − 2.3 = 0.81 eV', 'f₀ = φ/h = (2.3 × 1.60 × 10⁻¹⁹)/(6.63 × 10⁻³⁴) = 5.6 × 10¹⁴ Hz'], 'Eₖ(max) = 0.81 eV; f₀ = 5.6 × 10¹⁴ Hz'),
      h('Stopping potential'),
      p('If the anode is made negative, it repels the electrons. The **stopping potential** Vₛ is the smallest p.d. that stops even the fastest electrons, so the current falls to zero. The work done by the field equals the maximum kinetic energy:'),
      f('eVₛ = Eₖ(max)', 'Stopping potential'),
      tip('If Eₖ(max) is in eV, the stopping potential in volts is the same number: Eₖ(max) = 0.81 eV means Vₛ = 0.81 V.'),
      ex('Worked example 2', 'UV light of wavelength 250 nm falls on zinc (φ = 4.3 eV). Find the stopping potential.', ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(250 × 10⁻⁹) = 7.96 × 10⁻¹⁹ J = 4.97 eV', 'Eₖ(max) = 4.97 − 4.3 = 0.67 eV', 'Vₛ = 0.67 V'], '0.67 V'),
      h('The graph of Eₖ(max) against f'),
      p('Rearranging: Eₖ(max) = hf − φ, which is y = mx + c. So the graph is a straight line with **gradient h**, x-intercept **f₀** and y-intercept **−φ**. Every metal gives a line with the same gradient, shifted sideways by its work function.'),
      mistake('Saying brighter light gives faster electrons. Intensity changes the number emitted per second, not Eₖ(max).'),
      watch('Use the full photon energy hf, not hf minus anything, when finding how many photons per second a beam delivers: N = P / hf.'),
      exercise('Exercise · Photoelectric effect', [
        q('A metal has work function 3.2 × 10⁻¹⁹ J. Find its threshold frequency.', '4.8 × 10¹⁴ Hz'),
        q('Find the threshold wavelength for a metal with φ = 2.3 eV.', '5.4 × 10⁻⁷ m (540 nm)'),
        q('Light of wavelength 200 nm falls on zinc (φ = 4.3 eV). Find Eₖ(max) in eV and in J.', ['1.9 eV', '3.1 × 10⁻¹⁹ J']),
        q('A 2.0 mW laser emits light of wavelength 450 nm. How many photons does it emit per second?', '4.5 × 10¹⁵ s⁻¹'),
        q('For the electrons in Worked example 1 (Eₖ(max) = 0.81 eV), find the maximum speed. (mₑ = 9.11 × 10⁻³¹ kg)', '5.3 × 10⁵ m s⁻¹'),
        q('A graph of Eₖ(max) against f for a metal crosses the f-axis at 5.6 × 10¹⁴ Hz. Find the work function in eV and state the gradient.', ['2.3 eV', 'h = 6.63 × 10⁻³⁴ J s'], undefined, 'P')
      ]),
      exam('Explain how the photon model of light accounts for the existence of a threshold frequency in the photoelectric effect.', 3, ['Light consists of photons each of energy hf', 'One electron absorbs one (whole) photon', 'The electron needs energy at least equal to the work function to escape, so emission only happens if hf ≥ φ, i.e. f ≥ φ/h'], 'Mention "one photon, one electron". Without it, a bright low-frequency beam could add up energy, which is the wave-model mistake.'),
      keyterms([['Threshold frequency f₀', 'The minimum frequency of light that causes photoelectric emission; f₀ = φ/h.'], ['Work function φ', 'The minimum energy needed to remove an electron from the surface of a metal.'], ['Stopping potential Vₛ', 'The minimum p.d. needed to stop the fastest photoelectrons; eVₛ = Eₖ(max).'], ['Electronvolt', 'The energy gained by an electron moved through a p.d. of 1 V: 1.60 × 10⁻¹⁹ J.']]),
      stretch('Why Eₖ(max) and not a single value?', [p('An electron deep in the metal must lose energy in collisions before reaching the surface, so electrons leave with a spread of energies from 0 up to Eₖ(max). Only electrons right at the surface lose nothing beyond φ.')]),
      link('Next: collisions of electrons with atoms, energy levels and line spectra, where photon energies match the gaps between levels.')
    ],
    summary: ['E = hf; one photon frees at most one electron', 'hf = φ + Eₖ(max); f₀ = φ/h', 'eVₛ = Eₖ(max)', 'Intensity affects rate; frequency affects Eₖ(max)', 'Eₖ(max)–f graph: gradient h, x-intercept f₀, y-intercept −φ'],
    checks: [
      mcq('lc-pe-1', 'physics-particles-8', 1, 'Doubling the intensity of light above the threshold frequency…', ['doubles the number of electrons emitted per second', 'doubles Eₖ(max)', 'halves the work function', 'has no effect at all'], 'More photons per second, each with the same energy.'),
      num('lc-pe-2', 'physics-particles-8', 2, 'A metal has work function 3.2 × 10⁻¹⁹ J. Find its threshold frequency in units of 10¹⁴ Hz (h = 6.63 × 10⁻³⁴ J s).', 4.83, 0.02, 'f₀ = φ/h = 3.2 × 10⁻¹⁹ / 6.63 × 10⁻³⁴ = 4.83 × 10¹⁴ Hz.', '× 10¹⁴ Hz'),
      short('lc-pe-3', 'physics-particles-8', 2, 'Explain why the wave theory of light cannot explain the threshold frequency.', ['Wave theory: energy delivered continuously and depends on intensity', 'So any frequency should eventually release electrons given enough intensity or time', 'But below f₀ no electrons are emitted, however intense the light'], 'Waves predict no threshold.', 3)
    ],
    quiz: [
      num('lq-pe-1', 'physics-particles-8', 2, 'Find the stopping potential (V) when 250 nm light falls on a metal with φ = 4.3 eV (2 s.f.).', 0.67, 0.02, 'hc/λ = 4.97 eV; 4.97 − 4.3 = 0.67 eV, so Vₛ = 0.67 V.', 'V'),
      mcq('lq-pe-2', 'physics-particles-8', 1, 'The gradient of an Eₖ(max) against f graph is…', ['the Planck constant', 'the work function', 'the threshold frequency', 'the electron charge'], 'Eₖ(max) = hf − φ.'),
      mcq('lq-pe-3', 'physics-particles-8', 2, 'Why is the kinetic energy described as a maximum?', ['Electrons below the surface lose energy before escaping', 'Photons have a range of frequencies', 'The work function varies with intensity', 'Some photons are absorbed by two electrons'], 'Only surface electrons keep all of hf − φ.'),
      mcq('lq-pe-4', 'physics-particles-8', 2, 'Emission begins instantly even in very dim light above f₀ because…', ['each electron absorbs one photon\'s energy all at once', 'dim light has a higher frequency', 'electrons store energy until they escape', 'the work function falls in dim light'], 'No build-up time is needed.')
    ]
  },
  {
    id: 'l-phys-cap', topicId: 'physics-fields-12', subject: 'physics', title: 'Capacitor charge and discharge', minutes: 60, mode: 'learn',
    intro: 'When a capacitor charges or discharges through a resistor, the current, charge and p.d. change exponentially. This lesson builds the equations, the time constant and the log-graph method used in Required Practical 9.',
    blocks: [
      spec('Graphical representation of charging and discharging of capacitors through resistors; corresponding equations for Q, V and I (3.7.4.4)', 'Interpretation of gradients and areas under graphs where appropriate', 'Time constant τ = RC; calculation of time constant including from graphical data', 'Time to halve T½ = 0.69RC', 'Quantitative treatment of capacitor discharge Q = Q₀e^(−t/RC) and charge Q = Q₀(1 − e^(−t/RC))', 'Required practical 9: investigation of the charge and discharge of capacitors; analysis using log-linear plots'),
      prior(['What is the definition of capacitance?', 'C = Q/V: the charge stored per unit p.d., measured in farads.'], ['What is current in terms of charge?', 'I = ΔQ/Δt: the rate of flow of charge.'], ['What does ln(e^x) equal?', 'x. Taking natural logs undoes the exponential.']),
      h('Discharging'),
      p('A charged capacitor connected across a resistor pushes current through it. As charge leaves, the p.d. falls (V = Q/C), so the current falls (I = V/R), so charge leaves more slowly. The rate of loss is proportional to what is left, which is the signature of **exponential decay**.'),
      f('Q = Q₀e^(−t/RC)     V = V₀e^(−t/RC)     I = I₀e^(−t/RC)', 'Discharge: all three decay with the same time constant'),
      h('Charging'),
      p('Charging from a supply of e.m.f. ε through a resistor: at first the capacitor is empty, so the full ε is across R and the current is largest. As charge builds, the capacitor\'s p.d. opposes the supply, so the current falls exponentially while Q and V rise towards their final values.'),
      f('Q = Q₀(1 − e^(−t/RC))     V = V₀(1 − e^(−t/RC))     I = I₀e^(−t/RC)', 'Charging: Q and V rise; I still decays'),
      diagram(rcCurves, 'Left: V against t for charging and discharging. After one time constant the discharging p.d. is 37% of V₀ and the charging p.d. is 63% of its final value. Right: ln V against t for discharge is a straight line.'),
      h('The time constant'),
      p('The **time constant τ = RC** (in seconds when R is in ohms and C in farads). After one time constant, a discharging capacitor has **1/e ≈ 37%** of its charge left; a charging capacitor has reached **63%** of its final charge. After about **5RC** it is effectively fully discharged or charged.\nThe **time to halve** is found from ½ = e^(−T½/RC), giving T½ = RC ln 2:'),
      f('T½ = 0.69RC', 'Time to halve'),
      ex('Worked example 1', 'A 470 μF capacitor charged to 12 V discharges through a 10 kΩ resistor. Find the p.d. after 3.0 s.', ['RC = 470 × 10⁻⁶ × 10 × 10³ = 4.7 s', 'V = 12e^(−3.0/4.7) = 12 × 0.528', 'V = 6.3 V'], '6.3 V'),
      ex('Worked example 2', 'A 100 μF capacitor discharges through 22 kΩ. How long does it take for the p.d. to fall from 9.0 V to 3.0 V?', ['RC = 100 × 10⁻⁶ × 22 × 10³ = 2.2 s', '3.0 = 9.0e^(−t/2.2), so e^(−t/2.2) = 1/3', '−t/2.2 = ln(1/3) = −1.099', 't = 2.4 s'], '2.4 s'),
      notation('The data booklet gives Q = Q₀e^(−t/RC) for discharge. Remember that I and V follow exactly the same shape, so you can swap the letter.'),
      h('Gradients and areas'),
      p('On a Q–t graph the **gradient** is the current. On an I–t graph the **area** under the curve is the charge that has flowed. The initial gradient of a discharge curve, extended to the time axis, hits it at t = RC: a quick way to read the time constant off a graph.'),
      h('Required practical 9: the log-linear plot'),
      p('Taking natural logs of V = V₀e^(−t/RC) gives **ln V = ln V₀ − t/RC**. Plotting ln V against t gives a straight line with **gradient −1/RC** and intercept ln V₀. A straight line confirms the decay is exponential, and the gradient gives RC more reliably than reading one point.'),
      tip('Use a large capacitor and resistor (RC of tens of seconds) so readings can be taken by hand with a stopwatch, or use a data logger for small RC.'),
      mistake('Using microfarads or kilohms without converting to farads and ohms, or using log base 10 with the e-based equations.'),
      exercise('Exercise · RC circuits', [
        q('Find the time constant for a 220 μF capacitor and a 50 kΩ resistor.', '11 s'),
        q('What fraction of the original charge remains after 2RC? After 5RC?', ['0.14 (e⁻²)', '0.0067 (e⁻⁵), effectively zero']),
        q('A 1000 μF capacitor charges through 5.0 kΩ from a 6.0 V supply. Find the initial current, the p.d. across the capacitor after 10 s, and the current after 5.0 s.', ['1.2 mA', '5.2 V', '0.44 mA']),
        q('Find the time to halve for the circuit in Worked example 2.', '1.5 s'),
        q('A capacitor stores 5.64 mC. How much charge is left after one time constant of discharge?', '2.1 mC'),
        q('A student plots ln I against t and gets a gradient of −0.25 s⁻¹. The resistor is 20 kΩ. Find C.', '200 μF (RC = 4.0 s)', undefined, 'P')
      ]),
      exam('A capacitor of capacitance 470 μF is charged to 12 V and then discharged through a 10 kΩ resistor.\n(a) Calculate the energy stored initially.\n(b) Calculate the time taken for the p.d. to fall to 3.0 V.', 4, ['(a) E = ½CV² = ½ × 470 × 10⁻⁶ × 12²', '= 0.034 J', '(b) 3.0 = 12e^(−t/4.7), so t = 4.7 ln 4', '= 6.5 s'], 'Show RC = 4.7 s clearly: it carries a method mark even if the final arithmetic slips.', ['(a) E = ½ × 470 × 10⁻⁶ × 144 = 0.0338 J ≈ 0.034 J', '(b) RC = 4.7 s; e^(−t/4.7) = 0.25; t = 4.7 × ln 4 = 4.7 × 1.386 = 6.5 s (this is exactly 2 halvings: 2 × 0.69RC)']),
      keyterms([['Time constant τ', 'τ = RC: the time for a discharging quantity to fall to 1/e (37%) of its initial value.'], ['Time to halve', 'T½ = 0.69RC = RC ln 2.'], ['Exponential decay', 'A quantity whose rate of decrease is proportional to its current value.']]),
      link('Radioactive decay follows exactly the same mathematics: λ plays the role of 1/RC and half-life T½ = ln 2 / λ.')
    ],
    summary: ['Discharge: Q, V, I = X₀e^(−t/RC)', 'Charge: Q, V = X₀(1 − e^(−t/RC)); I still decays', 'τ = RC: 37% left (discharge), 63% reached (charge)', 'T½ = 0.69RC', 'ln V against t: gradient −1/RC'],
    checks: [
      num('lc-cap-1', 'physics-fields-12', 1, 'Find the time constant (s) for a 220 μF capacitor and a 50 kΩ resistor.', 11, 0.01, 'RC = 220 × 10⁻⁶ × 50 × 10³ = 11 s.', 's'),
      mcq('lc-cap-2', 'physics-fields-12', 2, 'After two time constants, what fraction of the original charge remains?', ['about 0.14', 'about 0.37', 'about 0.25', 'about 0.50'], 'e⁻² ≈ 0.135.'),
      mcq('lc-cap-3', 'physics-fields-12', 2, 'A graph of ln I against t has gradient −0.25 s⁻¹. What is RC?', ['4 s', '0.25 s', '−4 s', '2.5 s'], 'Gradient = −1/RC, so RC = 4 s.')
    ],
    quiz: [
      num('lq-cap-1', 'physics-fields-12', 2, 'A 100 μF capacitor discharges through 22 kΩ. Time (s) for V to fall from 9.0 V to 3.0 V (2 s.f.)?', 2.4, 0.05, 't = RC ln 3 = 2.2 × 1.099 = 2.4 s.', 's'),
      mcq('lq-cap-2', 'physics-fields-12', 1, 'While a capacitor is charging, the current…', ['decreases exponentially', 'increases exponentially', 'stays constant', 'increases linearly'], 'As the capacitor\'s p.d. rises, less p.d. is left across R.'),
      mcq('lq-cap-3', 'physics-fields-12', 2, 'The area under an I–t graph for a discharging capacitor represents…', ['the charge that has flowed', 'the energy stored', 'the time constant', 'the p.d.'], 'Q = ∫I dt.'),
      num('lq-cap-4', 'physics-fields-12', 2, 'Find the time to halve (s) for RC = 4.7 s (2 s.f.).', 3.2, 0.05, '0.69 × 4.7 = 3.2 s.', 's')
    ]
  },
  {
    id: 'l-phys-shm', topicId: 'physics-further-2', subject: 'physics', title: 'Simple harmonic motion', minutes: 60, mode: 'learn',
    intro: 'Simple harmonic motion is the oscillation where acceleration is proportional to displacement and always directed back towards the centre. It describes springs, pendulums, vibrating atoms and much more, and its graphs and equations come up every year.',
    blocks: [
      spec('Analysis of characteristics of simple harmonic motion: condition a ∝ −x; defining equation a = −ω²x (3.6.1.2)', 'x = A cos ωt and v = ±ω√(A² − x²)', 'Graphical representations linking x, v, a and t; velocity as gradient of displacement–time graph', 'Maximum speed ωA; maximum acceleration ω²A', 'Qualitative treatment of energy: variation of Eₖ and Eₚ with time and displacement'),
      prior(['What is angular frequency ω in terms of f and T?', 'ω = 2πf = 2π/T, in rad s⁻¹.'], ['How do you find velocity from a displacement–time graph?', 'From its gradient.'], ['What is cos 0 and cos π?', '1 and −1.']),
      h('The defining condition'),
      p('Motion is **simple harmonic** if the acceleration is **directly proportional to the displacement from equilibrium** and **always directed towards the equilibrium position**. The minus sign captures "towards":'),
      f('a = −ω²x', 'Defining equation of SHM'),
      p('ω is the **angular frequency**, ω = 2πf = 2π/T. The **amplitude** A is the maximum displacement. A key property: the period does **not** depend on the amplitude (the motion is **isochronous**).'),
      h('Displacement, velocity and acceleration'),
      p('If timing starts at maximum displacement, the solution of a = −ω²x is:'),
      f('x = A cos(ωt)     v = ±ω√(A² − x²)     vₘₐₓ = ωA     aₘₐₓ = ω²A', 'From the data booklet'),
      table(['Position', 'Displacement', 'Speed', 'Acceleration'], [['Equilibrium (x = 0)', '0', 'maximum, ωA', '0'], ['Extremes (x = ±A)', '±A', '0', 'maximum, ω²A (towards centre)']]),
      diagram(shmGraphs, 'x, v and a against time. Velocity is the gradient of x–t and is a quarter cycle (π/2) ahead; acceleration is the gradient of v–t and is in antiphase with x.'),
      notation('Use radians when working out cos(ωt): set your calculator to RAD. If timing starts at the centre, use x = A sin(ωt) instead.'),
      ex('Worked example 1', 'A mass oscillates in SHM with amplitude 0.05 m and period 0.8 s. Find the maximum speed and maximum acceleration.', ['ω = 2π/0.8 = 7.85 rad s⁻¹', 'vₘₐₓ = ωA = 7.85 × 0.05 = 0.39 m s⁻¹', 'aₘₐₓ = ω²A = 7.85² × 0.05 = 3.1 m s⁻²'], '0.39 m s⁻¹; 3.1 m s⁻²'),
      ex('Worked example 2', 'An object in SHM has f = 2.5 Hz and A = 3.0 cm, released from maximum displacement. Find its speed when x = 1.5 cm and its displacement at t = 0.050 s.', ['ω = 2π × 2.5 = 15.7 rad s⁻¹', 'v = ω√(A² − x²) = 15.7 × √(0.030² − 0.015²) = 0.41 m s⁻¹', 'x = A cos(ωt) = 0.030 cos(15.7 × 0.050) = 0.030 cos(0.785) = 0.021 m'], '0.41 m s⁻¹; 2.1 cm'),
      h('Energy in SHM'),
      p('With no damping, the total energy is constant and swaps between kinetic and potential. Eₖ is greatest at the centre; Eₚ is greatest at the extremes. Against displacement both are parabolas; against time each varies at **twice** the oscillation frequency, because energy peaks twice per cycle.'),
      diagram(shmEnergy, 'Kinetic and potential energy against displacement. Their sum is constant.'),
      ex('Worked example 3', 'A mass on a spring (k = 50 N m⁻¹) oscillates with amplitude 0.040 m. Find the total energy and the kinetic energy when x = 0.020 m.', ['Total E = ½kA² = ½ × 50 × 0.040² = 0.040 J', 'Eₚ at x = 0.020 m: ½kx² = ½ × 50 × 0.020² = 0.010 J', 'Eₖ = 0.040 − 0.010 = 0.030 J'], '0.040 J; 0.030 J'),
      mistake('Thinking velocity and acceleration are greatest at the same place. Speed peaks at the centre; acceleration peaks at the extremes.'),
      watch('a = −ω²x and graphs of a against x: the graph is a straight line through the origin with gradient −ω². Exam questions often give this graph and ask for f.'),
      exercise('Exercise · SHM', [
        q('An oscillator has period 0.50 s and amplitude 4.0 cm. Find ω, vₘₐₓ and aₘₐₓ.', ['12.6 rad s⁻¹', '0.50 m s⁻¹', '6.3 m s⁻²']),
        q('For f = 2.5 Hz and A = 3.0 cm, find vₘₐₓ and aₘₐₓ.', ['0.47 m s⁻¹', '7.4 m s⁻²']),
        q('A graph of a against x for an oscillator is a straight line through the origin with gradient −400 s⁻². Find the frequency.', '3.2 Hz (ω = 20 rad s⁻¹)'),
        q('Sketch v against t for an oscillator released from rest at x = +A. Where is v first zero after release?', 'v = −Aω sin(ωt): starts at 0, reaches −ωA at T/4, and is next zero at T/2 (at x = −A).'),
        q('Explain why the kinetic energy of an oscillator varies with a frequency twice that of the oscillation.', 'Eₖ is maximum each time the object passes through equilibrium, which happens twice per cycle (once in each direction).', undefined, 'P')
      ]),
      exam('A body moves with simple harmonic motion of amplitude 25 mm and frequency 1.6 Hz.\nCalculate the maximum acceleration of the body and its speed when it is 15 mm from equilibrium.', 4, ['ω = 2π × 1.6 = 10.1 rad s⁻¹', 'aₘₐₓ = ω²A = 10.1² × 0.025 = 2.5 m s⁻²', 'v = ω√(A² − x²) = 10.1 × √(0.025² − 0.015²)', '= 0.20 m s⁻¹'], 'Convert mm to m before squaring. A common slip is mixing 25 and 0.025 in the same equation.', ['ω = 10.05 rad s⁻¹', 'aₘₐₓ = 101.1 × 0.025 = 2.53 m s⁻²', '√(0.000625 − 0.000225) = √0.0004 = 0.020 m', 'v = 10.05 × 0.020 = 0.20 m s⁻¹']),
      keyterms([['Simple harmonic motion', 'Motion in which acceleration is proportional to displacement from equilibrium and directed towards it.'], ['Amplitude', 'Maximum displacement from equilibrium.'], ['Angular frequency ω', 'ω = 2πf, in rad s⁻¹.'], ['Isochronous', 'Period independent of amplitude.']]),
      link('Simple harmonic systems (next): T = 2π√(m/k) for a mass–spring and T = 2π√(l/g) for a pendulum at small angles.')
    ],
    summary: ['SHM: a = −ω²x (proportional, towards centre)', 'x = A cos ωt; v = ±ω√(A² − x²)', 'vₘₐₓ = ωA at the centre; aₘₐₓ = ω²A at the extremes', 'v leads x by T/4; a in antiphase with x', 'Total energy constant; Eₖ and Eₚ swap twice per cycle'],
    checks: [
      num('lc-shm-1', 'physics-further-2', 2, 'Find the period (s) of a 0.40 kg mass on a spring with k = 25 N m⁻¹ (2 d.p.).', 0.79, 0.01, 'T = 2π√(0.40/25) = 2π × 0.1265 = 0.79 s.', 's'),
      mcq('lc-shm-2', 'physics-further-2', 1, 'Where is the acceleration of an SHM oscillator greatest?', ['At maximum displacement', 'At equilibrium', 'Halfway to the maximum', 'It is constant'], 'a = −ω²x is largest when |x| = A.'),
      mcq('lc-shm-3', 'physics-further-2', 2, 'A pendulum\'s length is quadrupled. Its period…', ['doubles', 'quadruples', 'halves', 'is unchanged'], 'T ∝ √l, so ×4 length gives ×2 period.')
    ],
    quiz: [
      num('lq-shm-1', 'physics-further-2', 2, 'Amplitude 0.05 m, period 0.8 s. Maximum acceleration (m s⁻², 2 s.f.)?', 3.1, 0.05, 'ω = 7.85; ω²A = 3.08.', 'm s⁻²'),
      mcq('lq-shm-2', 'physics-further-2', 2, 'The phase difference between displacement and acceleration in SHM is…', ['π rad', 'π/2 rad', '0', '2π rad'], 'a = −ω²x: always opposite.'),
      num('lq-shm-3', 'physics-further-2', 2, 'k = 50 N m⁻¹, A = 0.040 m. Kinetic energy (J) at x = 0.020 m?', 0.03, 0.001, '½k(A² − x²) = 25 × 0.0012 = 0.030 J.', 'J'),
      mcq('lq-shm-4', 'physics-further-2', 1, 'Doubling the amplitude of an ideal SHM oscillator…', ['leaves the period unchanged', 'doubles the period', 'halves the period', 'quadruples the period'], 'SHM is isochronous.')
    ]
  },
  {
    id: 'l-phys-decay', topicId: 'physics-nuclear-3', subject: 'physics', title: 'Radioactive decay', minutes: 55, mode: 'learn',
    intro: 'You can never say when one nucleus will decay, but with billions of them the total behaves perfectly predictably. This lesson turns that randomness into the exponential decay equations, half-life and their uses.',
    blocks: [
      spec('Random nature of radioactive decay; constant decay probability of a given nucleus (3.8.1.3)', 'ΔN/Δt = −λN and N = N₀e^(−λt); activity A = λN', 'Use of activity and the decay constant; A = A₀e^(−λt)', 'Half-life T½ = ln 2/λ; determination of half-life from graphical decay data including log graphs', 'Applications, e.g. radioactive dating, and the choice of radioisotope for medical diagnosis', 'Modelling with constant decay probability'),
      prior(['What is meant by an isotope?', 'Atoms of the same element (same proton number) with different numbers of neutrons.'], ['What does ln 2 equal?', '0.693.'], ['How many seconds are in a day?', '86 400.']),
      h('Random but predictable'),
      p('Decay is **random**: you cannot predict which nucleus will decay next, or when. It is also **spontaneous**: not affected by temperature, pressure or chemistry. But every nucleus of a given isotope has the **same constant probability** of decaying per unit time. That probability per second is the **decay constant λ**.'),
      p('With N undecayed nuclei, the expected number decaying per second is λN. This is the **activity** A, measured in **becquerels** (1 Bq = 1 decay per second):'),
      f('A = λN     ΔN/Δt = −λN', 'Activity and the decay equation'),
      p('Because the rate of decay is proportional to the number left, N falls exponentially, just like charge on a discharging capacitor:'),
      f('N = N₀e^(−λt)     A = A₀e^(−λt)', 'Exponential decay'),
      h('Half-life'),
      p('The **half-life T½** is the average time for the number of undecayed nuclei (or the activity) to halve. Setting N = N₀/2 gives:'),
      f('T½ = ln 2 / λ = 0.693/λ', 'Half-life'),
      diagram(decayCurve, 'Each half-life halves the number left: N₀ → N₀/2 → N₀/4 → N₀/8.'),
      ex('Worked example 1', 'A sample has activity 8000 Bq and half-life 6.0 hours. Find the activity after 15 hours, and how long it takes to fall to 10% of its starting value.', ['λ = ln 2 / 6.0 = 0.1155 h⁻¹', 'A = 8000e^(−0.1155 × 15) = 8000 × 0.177 = 1400 Bq', '0.10 = e^(−0.1155t), so t = ln 10 / 0.1155 = 19.9 h'], '1400 Bq; 20 h'),
      ex('Worked example 2', 'Iodine-131 has a half-life of 8.0 days. A sample has activity 3.7 × 10⁴ Bq. How many I-131 nuclei does it contain?', ['Convert: T½ = 8.0 × 86 400 = 6.91 × 10⁵ s', 'λ = 0.693 / 6.91 × 10⁵ = 1.00 × 10⁻⁶ s⁻¹', 'N = A/λ = 3.7 × 10⁴ / 1.00 × 10⁻⁶ = 3.7 × 10¹⁰'], '3.7 × 10¹⁰ nuclei'),
      watch('Units must match: λ in s⁻¹ with t in seconds, and A = λN only gives becquerels when λ is in s⁻¹.'),
      h('Finding the half-life from data'),
      p('From an N–t or A–t curve, read off the time to halve, and repeat from several starting points and average. Better: take logs. ln A = ln A₀ − λt, so a graph of **ln A against t** is a straight line of gradient **−λ**. Always **subtract the background count** from each reading first.'),
      h('Applications'),
      p('**Radiocarbon dating:** living things keep a constant ratio of carbon-14; after death it decays with T½ = 5730 years, so the remaining activity gives the age. Useful from a few hundred to about 50 000 years.\n**Medical tracers:** a diagnostic isotope should be a **gamma emitter** (penetrates out of the body, ionises weakly) with a half-life of **hours** (long enough to do the scan, short enough to give a small dose). Technetium-99m (T½ ≈ 6 h) is the standard example.\n**Smoke alarms** use americium-241 (alpha, T½ 432 years: lasts the life of the alarm).'),
      ex('Worked example 3', 'Charcoal from an ancient fire has 30% of the C-14 activity of living wood. Estimate its age (T½ = 5730 years).', ['λ = 0.693/5730 = 1.21 × 10⁻⁴ yr⁻¹', '0.30 = e^(−λt)', 't = ln(1/0.30)/λ = 1.204 / 1.21 × 10⁻⁴'], '≈ 10 000 years'),
      problem('Why is radiocarbon dating unreliable for very old samples? After about 10 half-lives the activity is about 1/1000 of the original, close to background, so the uncertainty becomes huge.'),
      mistake('Saying "half-life is half the time for the sample to decay". A sample never fully decays in a fixed time; the half-life is the time for half of what remains to decay.'),
      exercise('Exercise · Radioactive decay', [
        q('Find λ (in s⁻¹) for a half-life of 30 s.', '0.0231 s⁻¹'),
        q('What fraction of a sample remains after 20 days if T½ = 8.0 days?', '0.18'),
        q('A source has activity 1200 Bq. Six hours later it is 150 Bq. Find the half-life.', '2.0 h (three halvings)'),
        q('A graph of ln A against t (in hours) has gradient −0.035 h⁻¹. Find the half-life.', '19.8 h'),
        q('Explain why technetium-99m is better than an alpha emitter with a 6-hour half-life for imaging.', 'Alpha would not leave the body, so it could not be detected outside, and it is highly ionising so it would do more damage; Tc-99m emits gamma, which escapes and is weakly ionising.', undefined, 'P')
      ]),
      exam('A radioactive source has a half-life of 6.0 hours. Its initial activity, after correcting for background, is 8000 Bq.\nCalculate the number of undecayed nuclei at the start, and the activity after 24 hours.', 4, ['λ = 0.693/(6.0 × 3600) = 3.21 × 10⁻⁵ s⁻¹', 'N = A/λ = 8000 / 3.21 × 10⁻⁵ = 2.5 × 10⁸', '24 h = 4 half-lives', 'A = 8000/2⁴ = 500 Bq'], 'Use seconds for λ when finding N from activity in Bq; spotting "4 half-lives" saves the exponential.'),
      keyterms([['Decay constant λ', 'The probability per unit time that a given nucleus will decay.'], ['Activity', 'The number of nuclei decaying per second; A = λN, in Bq.'], ['Half-life', 'The average time for the number of undecayed nuclei (or activity) to halve.'], ['Random', 'It cannot be predicted when a particular nucleus will decay.']]),
      stretch('Modelling decay with dice', [p('Throw 100 dice; remove every six; repeat. Each die has a 1/6 chance per throw, like a nucleus with fixed λ. The number left falls exponentially with a "half-life" of about 3.8 throws (ln 2 / −ln(5/6)). This is the "modelling with constant decay probability" the spec mentions, and it can be done in a spreadsheet.')])
    ],
    summary: ['Random and spontaneous; constant probability λ per nucleus', 'A = λN; N = N₀e^(−λt); A = A₀e^(−λt)', 'T½ = ln 2/λ', 'ln A against t: gradient −λ (subtract background first)', 'Medical tracers: gamma, half-life of hours'],
    checks: [
      num('lc-dec-1', 'physics-nuclear-3', 1, 'Find λ (s⁻¹) for a half-life of 30 s (3 s.f.).', 0.0231, 0.0002, 'λ = 0.693/30 = 0.0231 s⁻¹.', 's⁻¹'),
      mcq('lc-dec-2', 'physics-nuclear-3', 1, 'After 3 half-lives, what fraction of the original nuclei remain?', ['1/8', '1/3', '1/6', '1/9'], '(1/2)³ = 1/8.'),
      mcq('lc-dec-3', 'physics-nuclear-3', 2, 'Which statement about λ is correct?', ['It is the probability per unit time that a given nucleus decays', 'It increases as the sample decays', 'It is measured in Bq', 'It depends on the number of nuclei'], 'λ is a constant for each isotope.')
    ],
    quiz: [
      num('lq-dec-1', 'physics-nuclear-3', 2, 'Activity 8000 Bq, T½ = 6.0 h. Activity (Bq) after 24 h?', 500, 1, '24 h = 4 half-lives: 8000/16 = 500 Bq.', 'Bq'),
      mcq('lq-dec-2', 'physics-nuclear-3', 2, 'A graph of ln A against t has gradient…', ['−λ', '−T½', 'λN', 'ln 2'], 'ln A = ln A₀ − λt.'),
      mcq('lq-dec-3', 'physics-nuclear-3', 1, 'The best isotope for a medical scan is a…', ['gamma emitter with a half-life of a few hours', 'alpha emitter with a half-life of a few hours', 'gamma emitter with a half-life of 1000 years', 'beta emitter with a half-life of 1 second'], 'Gamma escapes the body; hours is long enough to scan but limits dose.'),
      num('lq-dec-4', 'physics-nuclear-3', 3, 'A sample has 30% of the C-14 activity of living material (T½ = 5730 y). Age in thousands of years (2 s.f.)?', 9.95, 0.15, 't = ln(1/0.30) × 5730/0.693 = 9950 y.', '× 1000 years')
    ]
  }
]
