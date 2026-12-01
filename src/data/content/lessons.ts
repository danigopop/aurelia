import type { Lesson } from './types'
import { csDatabaseLessons } from './lessons/csDatabases'
import { physicsFieldLessons } from './lessons/physicsFields'
import { physicsFieldLessons2 } from './lessons/physicsFields2'
import { physicsAstroLessons } from './lessons/physicsAstro'
import { mathsRevisionLessons } from './lessons/mathsRevision'
import { mathsParametricLessons } from './lessons/mathsParametric'
import { mathsDiffY2Lessons } from './lessons/mathsDiffY2'
import { mathsSuvatLessons } from './lessons/mathsSuvat'
import { mathsForcesLessons } from './lessons/mathsForces'
import { mathsTrigY2Lessons } from './lessons/mathsTrigY2'
import { mathsIntY2Lessons } from './lessons/mathsIntY2'
import { mathsHypY2Lessons } from './lessons/mathsHypY2'
import { csCoreLessons } from './lessons/csCore'
import { physicsCoreLessons } from './lessons/physicsCore'
import { mathsCoreLessons } from './lessons/mathsCore'
import { csNetworkLessons1 } from './lessons/csNetworking'
import { csNetworkLessons2 } from './lessons/csNetworking2'
import { csProgrammingLessons } from './lessons/csProgramming'
import { csProgramming2Lessons } from './lessons/csProgramming2'
import { csDataStructuresLessons } from './lessons/csDataStructures'
import { csAlgorithmsLessons } from './lessons/csAlgorithms'
import { csTheoryLessons } from './lessons/csTheory'
import { csDataRep1Lessons } from './lessons/csDataRep1'
import { csDataRep2Lessons } from './lessons/csDataRep2'
import { csSystemsLessons } from './lessons/csSystems'
import { csArchLessons } from './lessons/csArch'
import { csFunctionalLessons } from './lessons/csFunctional'
import { csSdlcLessons } from './lessons/csSdlc'
import { csNeaLessons } from './lessons/csNea'
import { physicsNuclearLessons } from './lessons/physicsNuclear'
import { physicsMeasureLessons } from './lessons/physicsMeasure'
import { physicsParticlesLessons } from './lessons/physicsParticles'
import { physicsQuantumLessons } from './lessons/physicsQuantum'
import { physicsWavesLessons } from './lessons/physicsWaves'
import { physicsMech1Lessons } from './lessons/physicsMech1'
import { physicsMech2Lessons } from './lessons/physicsMech2'
import { physicsElecLessons } from './lessons/physicsElec'
import { physicsFurtherLessons } from './lessons/physicsFurther'
import { physicsGravLessons } from './lessons/physicsGrav'
import { physicsPracticals1Lessons } from './lessons/physicsPracticals1'
import { physicsPracticals2Lessons } from './lessons/physicsPracticals2'
import { physicsMathsSkillsLessons } from './lessons/physicsMathsSkills'
import { mathsPure1aLessons } from './lessons/mathsPure1a'
import { mathsPure1bLessons } from './lessons/mathsPure1b'
import { mathsPure1cLessons } from './lessons/mathsPure1c'
import { mathsPure1dLessons } from './lessons/mathsPure1d'
import { mathsPure1eLessons } from './lessons/mathsPure1e'
import { mathsPure2aLessons } from './lessons/mathsPure2a'
import { mathsTrigFnsLessons } from './lessons/mathsTrigFns'
import { mathsPure2bLessons } from './lessons/mathsPure2b'
import { mathsStats1Lessons } from './lessons/mathsStats1'
import { mathsStats2Lessons } from './lessons/mathsStats2'
import { mathsMech1Lessons } from './lessons/mathsMech1'
import { mathsMech2Lessons } from './lessons/mathsMech2'
import { mathsRadiansLessons } from './lessons/mathsRadians'
import { mathsDiffDeepLessons } from './lessons/mathsDiffDeep'
import { mathsIntDeepLessons } from './lessons/mathsIntDeep'
import { deepen } from './lessons/deepen'
import { deepen1 } from './lessons/deepen1'
import { deepen2 } from './lessons/deepen2'

// Aurelia's own written lessons. Each is aligned to a spec reference via topicId.
// More lessons are added over time; topics without one show their videos and practice instead.

const coreLessons: Lesson[] = [
  // ───────────────────────────── MATHS ─────────────────────────────
  {
    id: 'l-maths-diff', topicId: 'maths-pure1-12', subject: 'maths', title: 'Differentiation from the ground up', minutes: 25,
    intro: 'Differentiation finds the gradient of a curve at any point. You will use it for tangents, normals, stationary points and optimisation on every Pure paper.',
    blocks: [
      { type: 'text', text: 'The gradient of a straight line is constant, but the gradient of a curve changes. The **derivative** dy/dx gives the gradient of the tangent at each point. Formally it is the limit of the gradient of a chord as the chord shrinks to zero length.' },
      { type: 'formula', label: 'First principles', text: "f'(x) = lim (h→0) [f(x + h) − f(x)] / h" },
      { type: 'example', title: 'Worked example: first principles', question: 'Prove from first principles that the derivative of x² is 2x.', steps: ['f(x + h) − f(x) = (x + h)² − x² = x² + 2xh + h² − x² = 2xh + h²', 'Divide by h: (2xh + h²)/h = 2x + h', 'As h → 0, 2x + h → 2x', "So f'(x) = 2x"], answer: "f'(x) = 2x" },
      { type: 'formula', label: 'Power rule', text: 'If y = axⁿ then dy/dx = anxⁿ⁻¹' },
      { type: 'tip', text: 'Rewrite everything as powers of x **before** differentiating: √x = x^½, 1/x² = x⁻², 3/√x = 3x^−½.' },
      { type: 'example', title: 'Worked example: tangent', question: 'Find the equation of the tangent to y = x³ − 4x + 1 at the point where x = 2.', steps: ['dy/dx = 3x² − 4', 'At x = 2: gradient = 3(4) − 4 = 8', 'At x = 2: y = 8 − 8 + 1 = 1, so the point is (2, 1)', 'y − 1 = 8(x − 2), so y = 8x − 15'], answer: 'y = 8x − 15' },
      { type: 'text', text: 'The **normal** is perpendicular to the tangent, so its gradient is −1 ÷ (gradient of tangent).\n**Stationary points** occur where dy/dx = 0. Use the second derivative d²y/dx² to classify them: positive means a minimum, negative means a maximum.' },
      { type: 'mistake', text: 'Differentiating 1/x as 1 or ln x. Write it as x⁻¹ first: the derivative is −x⁻² = −1/x².' }
    ],
    summary: ['dy/dx is the gradient function', 'Power rule: axⁿ → anxⁿ⁻¹', 'Tangent uses the gradient; normal uses −1/gradient', 'Stationary points: dy/dx = 0; classify with d²y/dx²'],
    checks: [
      { id: 'lc-md-1', topicId: 'maths-pure1-12', kind: 'mcq', difficulty: 1, prompt: 'Differentiate y = 5x⁴ − 3x.', options: ['20x³ − 3', '5x³ − 3', '20x³', '20x⁵ − 3x'], answer: 0, solution: 'Power rule on each term: 5·4x³ = 20x³ and the derivative of −3x is −3.' },
      { id: 'lc-md-2', topicId: 'maths-pure1-12', kind: 'numeric', difficulty: 2, prompt: 'Find the gradient of y = 4√x at x = 9.', answer: 0.6667, tolerance: 0.005, solution: 'y = 4x^½ so dy/dx = 2x^−½ = 2/√x. At x = 9: 2/3 ≈ 0.667.' },
      { id: 'lc-md-3', topicId: 'maths-pure1-12', kind: 'mcq', difficulty: 2, prompt: 'At a stationary point d²y/dx² = −6. What type of point is it?', options: ['Local maximum', 'Local minimum', 'Point of inflection', 'Cannot tell'], answer: 0, solution: 'A negative second derivative means the gradient is decreasing through zero: a maximum.' }
    ]
  },
  {
    id: 'l-maths-ibp', topicId: 'maths-pure2-11', subject: 'maths', title: 'Integration by parts', minutes: 25,
    intro: 'Integration by parts reverses the product rule. It is the standard method for integrals like x eˣ, x sin x and ln x.',
    blocks: [
      { type: 'formula', label: 'Integration by parts (in the formula booklet)', text: '∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx' },
      { type: 'text', text: 'Choose **u** so that it gets simpler when differentiated, and **dv/dx** so you can integrate it. A common order of preference for u is **L**ogs, then **A**lgebra (powers of x), then **T**rig and **E**xponentials (LATE).' },
      { type: 'example', title: 'Worked example', question: 'Find ∫ x eˣ dx.', steps: ['Let u = x, so du/dx = 1', 'Let dv/dx = eˣ, so v = eˣ', '∫ x eˣ dx = x eˣ − ∫ eˣ · 1 dx', '= x eˣ − eˣ + c'], answer: 'eˣ(x − 1) + c' },
      { type: 'example', title: 'Worked example: ln x', question: 'Find ∫ ln x dx.', steps: ['Write it as ∫ 1 · ln x dx', 'u = ln x, du/dx = 1/x; dv/dx = 1, v = x', '= x ln x − ∫ x · (1/x) dx = x ln x − ∫ 1 dx', '= x ln x − x + c'], answer: 'x ln x − x + c' },
      { type: 'tip', text: 'For x² eˣ or x² sin x, apply integration by parts **twice**. For definite integrals, apply the limits to uv as well: [uv]ₐᵇ − ∫ₐᵇ v (du/dx) dx.' },
      { type: 'mistake', text: 'Forgetting the minus sign before the second integral, or choosing u = eˣ, which never gets simpler.' }
    ],
    summary: ['∫ u v′ dx = uv − ∫ v u′ dx', 'Pick u using LATE', 'Repeat for x² terms', 'Write ln x as 1 · ln x'],
    checks: [
      { id: 'lc-ibp-1', topicId: 'maths-pure2-11', kind: 'mcq', difficulty: 1, prompt: 'For ∫ x cos x dx, which is the best choice of u?', options: ['u = x', 'u = cos x', 'u = x cos x', 'u = sin x'], answer: 0, solution: 'x differentiates to 1, which makes the second integral simple.' },
      { id: 'lc-ibp-2', topicId: 'maths-pure2-11', kind: 'mcq', difficulty: 2, prompt: '∫ x cos x dx = ?', options: ['x sin x + cos x + c', 'x sin x − cos x + c', '−x sin x + cos x + c', 'x² sin x / 2 + c'], answer: 0, solution: 'u = x, v = sin x: x sin x − ∫ sin x dx = x sin x + cos x + c.' },
      { id: 'lc-ibp-3', topicId: 'maths-pure2-11', kind: 'numeric', difficulty: 3, prompt: 'Evaluate ∫₀¹ x eˣ dx exactly (give a decimal).', answer: 1, tolerance: 0.001, solution: '[eˣ(x − 1)]₀¹ = e⁰·0 − e⁰(−1) = 0 − (−1) = 1.' }
    ]
  },
  {
    id: 'l-maths-normal', topicId: 'maths-stats-10', subject: 'maths', title: 'The normal distribution', minutes: 30,
    intro: 'The normal distribution models continuous data that clusters symmetrically around a mean, such as heights or measurement errors.',
    blocks: [
      { type: 'text', text: 'If X ~ N(μ, σ²), the curve is bell-shaped and symmetric about μ. About 68% of data lies within one standard deviation of the mean, 95% within two, and 99.7% within three. The total area under the curve is 1.' },
      { type: 'formula', label: 'Standardising', text: 'Z = (X − μ) / σ, where Z ~ N(0, 1²)' },
      { type: 'tip', text: 'Your calculator gives P(a < X < b) directly using Normal CD, and Inverse Normal gives x from a probability. Always state the distribution and the probability you are finding.' },
      { type: 'example', title: 'Worked example: finding σ', question: 'X ~ N(50, σ²) and P(X > 62) = 0.1. Find σ.', steps: ['P(Z > z) = 0.1 so z = 1.2816 (inverse normal of 0.9)', '(62 − 50)/σ = 1.2816', 'σ = 12 / 1.2816 = 9.36 (3 s.f.)'], answer: 'σ ≈ 9.36' },
      { type: 'text', text: '**Approximating a binomial**: if n is large and p is close to 0.5, B(n, p) ≈ N(np, np(1 − p)). Apply a **continuity correction**: P(X ≤ 20) becomes P(Y < 20.5).' },
      { type: 'text', text: '**Hypothesis test for a mean**: if X ~ N(μ, σ²) then the sample mean X̄ ~ N(μ, σ²/n). Compare the test statistic or p-value with the significance level.' },
      { type: 'mistake', text: 'Using the variance instead of the standard deviation. N(50, 16) has σ = 4, not 16.' }
    ],
    summary: ['X ~ N(μ, σ²); symmetric about μ', 'Standardise with Z = (X − μ)/σ', 'Use inverse normal to find unknown μ or σ', 'X̄ ~ N(μ, σ²/n) for tests on the mean'],
    checks: [
      { id: 'lc-nd-1', topicId: 'maths-stats-10', kind: 'numeric', difficulty: 1, prompt: 'X ~ N(20, 9). Find P(X < 23) to 4 d.p.', answer: 0.8413, tolerance: 0.0005, solution: 'σ = 3, so z = (23 − 20)/3 = 1. P(Z < 1) = 0.8413.' },
      { id: 'lc-nd-2', topicId: 'maths-stats-10', kind: 'mcq', difficulty: 2, prompt: 'X ~ B(100, 0.5) is approximated by Y ~ N(50, 25). Which is the correct continuity correction for P(X ≥ 55)?', options: ['P(Y > 54.5)', 'P(Y > 55.5)', 'P(Y > 55)', 'P(Y < 54.5)'], answer: 0, solution: 'X ≥ 55 includes 55, so start from 54.5.' },
      { id: 'lc-nd-3', topicId: 'maths-stats-10', kind: 'mcq', difficulty: 2, prompt: 'X ~ N(μ, 4²) and a sample of 16 is taken. What is the distribution of X̄?', options: ['N(μ, 1)', 'N(μ, 4)', 'N(μ, 0.25)', 'N(μ, 16)'], answer: 0, solution: 'Var(X̄) = σ²/n = 16/16 = 1.' }
    ]
  },
  {
    id: 'l-maths-radians', topicId: 'maths-pure2-5', subject: 'maths', title: 'Radians, arcs and sectors', minutes: 20,
    intro: 'Radians are the natural unit for angles in calculus. Every trig derivative and integral in Year 2 assumes radians.',
    blocks: [
      { type: 'text', text: 'One radian is the angle subtended at the centre of a circle by an arc equal in length to the radius. A full turn is 2π radians, so π radians = 180°.' },
      { type: 'formula', label: 'Arc length and sector area (θ in radians)', text: 's = rθ        A = ½r²θ' },
      { type: 'example', title: 'Worked example', question: 'A sector has radius 6 cm and angle 0.8 rad. Find its perimeter and area.', steps: ['Arc length s = 6 × 0.8 = 4.8 cm', 'Perimeter = 4.8 + 6 + 6 = 16.8 cm', 'Area = ½ × 36 × 0.8 = 14.4 cm²'], answer: 'Perimeter 16.8 cm, area 14.4 cm²' },
      { type: 'formula', label: 'Small angle approximations (θ in radians)', text: 'sin θ ≈ θ     tan θ ≈ θ     cos θ ≈ 1 − θ²/2' },
      { type: 'tip', text: 'Segment area = sector area − triangle area = ½r²(θ − sin θ). Check your calculator is in radian mode.' }
    ],
    summary: ['π rad = 180°', 's = rθ, A = ½r²θ', 'Small angles: sin θ ≈ θ, cos θ ≈ 1 − θ²/2'],
    checks: [
      { id: 'lc-rad-1', topicId: 'maths-pure2-5', kind: 'mcq', difficulty: 1, prompt: 'Convert 135° to radians.', options: ['3π/4', '2π/3', '5π/6', '3π/2'], answer: 0, solution: '135 × π/180 = 3π/4.' },
      { id: 'lc-rad-2', topicId: 'maths-pure2-5', kind: 'numeric', difficulty: 2, prompt: 'Find the area of a segment of a circle of radius 10 cut off by an angle of 1 rad (2 d.p.).', answer: 7.93, tolerance: 0.01, solution: '½ × 100 × (1 − sin 1) = 50 × 0.15853 = 7.93.' },
      { id: 'lc-rad-3', topicId: 'maths-pure2-5', kind: 'mcq', difficulty: 2, prompt: 'For small θ, (1 − cos θ)/θ² ≈ ?', options: ['1/2', '1', '0', '2'], answer: 0, solution: '1 − cos θ ≈ θ²/2, so the ratio ≈ 1/2.' }
    ]
  },
  {
    id: 'l-maths-suvat', topicId: 'maths-mech-2', subject: 'maths', title: 'Constant acceleration (suvat)', minutes: 20,
    intro: 'When acceleration is constant, five equations link displacement s, initial velocity u, final velocity v, acceleration a and time t.',
    blocks: [
      { type: 'formula', label: 'The suvat equations', text: 'v = u + at\ns = ½(u + v)t\ns = ut + ½at²\ns = vt − ½at²\nv² = u² + 2as' },
      { type: 'text', text: 'List the three quantities you know and the one you want, then pick the equation that leaves out the fifth. Choose a positive direction and stick to it.' },
      { type: 'example', title: 'Worked example: vertical motion', question: 'A ball is thrown upwards at 14 m s⁻¹. Find the greatest height (g = 9.8 m s⁻²).', steps: ['Take up as positive: u = 14, v = 0, a = −9.8, s = ?', 'v² = u² + 2as → 0 = 196 − 19.6s', 's = 10 m'], answer: '10 m' },
      { type: 'tip', text: 'Velocity–time graphs: the gradient is acceleration and the area is displacement.' },
      { type: 'mistake', text: 'Mixing directions: if up is positive, g must be −9.8.' }
    ],
    summary: ['Use suvat only for constant acceleration', 'Pick the equation missing the unknown you don\'t need', 'Fix a positive direction'],
    checks: [
      { id: 'lc-suvat-1', topicId: 'maths-mech-2', kind: 'numeric', difficulty: 1, prompt: 'A car accelerates from 4 m s⁻¹ at 2 m s⁻² for 5 s. Find the distance travelled (m).', answer: 45, tolerance: 0.01, solution: 's = ut + ½at² = 20 + 25 = 45 m.' },
      { id: 'lc-suvat-2', topicId: 'maths-mech-2', kind: 'numeric', difficulty: 2, prompt: 'A stone is dropped from rest from a 20 m cliff. How long does it take to hit the sea? (g = 9.8, 2 d.p.)', answer: 2.02, tolerance: 0.01, unit: 's', solution: '20 = ½ × 9.8 × t², t² = 4.082, t = 2.02 s.' },
      { id: 'lc-suvat-3', topicId: 'maths-mech-2', kind: 'mcq', difficulty: 1, prompt: 'Which equation does not involve t?', options: ['v² = u² + 2as', 'v = u + at', 's = ut + ½at²', 's = ½(u + v)t'], answer: 0, solution: 'v² = u² + 2as is the only one without time.' }
    ]
  },

  // ───────────────────────────── PHYSICS ─────────────────────────────
  {
    id: 'l-phys-photo', topicId: 'physics-particles-8', subject: 'physics', title: 'The photoelectric effect', minutes: 25,
    intro: 'Shining light of high enough frequency on a metal releases electrons. The way this happens is evidence that light comes in packets: photons.',
    blocks: [
      { type: 'text', text: 'Key observations:\n• No electrons are emitted below a **threshold frequency**, however intense the light.\n• Above it, emission is instant.\n• The maximum kinetic energy of the electrons depends on frequency, not intensity.\n• Intensity only changes the number of electrons emitted per second.\nA wave model cannot explain these. A photon model can: one photon gives all its energy to one electron.' },
      { type: 'formula', label: 'Photon energy and Einstein\'s equation', text: 'E = hf        hf = φ + Eₖ(max)' },
      { type: 'text', text: 'The **work function** φ is the minimum energy needed to free an electron from the surface. Threshold frequency f₀ = φ/h. The **stopping potential** Vₛ is the p.d. needed to stop the fastest electrons: eVₛ = Eₖ(max).' },
      { type: 'example', title: 'Worked example', question: 'Light of wavelength 400 nm falls on a metal with work function 2.3 eV. Find Eₖ(max) in eV.', steps: ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(400 × 10⁻⁹) = 4.97 × 10⁻¹⁹ J', 'In eV: 4.97 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 3.11 eV', 'Eₖ(max) = 3.11 − 2.3 = 0.81 eV'], answer: '≈ 0.81 eV' },
      { type: 'tip', text: 'A graph of Eₖ(max) against f is a straight line with gradient h and x-intercept f₀; the y-intercept is −φ.' },
      { type: 'mistake', text: 'Saying brighter light gives faster electrons. Intensity changes the rate of emission, not the maximum kinetic energy.' }
    ],
    summary: ['E = hf; one photon frees one electron', 'hf = φ + Eₖ(max)', 'Threshold frequency f₀ = φ/h', 'Intensity affects rate, frequency affects Eₖ(max)'],
    checks: [
      { id: 'lc-pe-1', topicId: 'physics-particles-8', kind: 'mcq', difficulty: 1, prompt: 'Doubling the intensity of light above the threshold frequency…', options: ['doubles the number of electrons emitted per second', 'doubles Eₖ(max)', 'halves the work function', 'has no effect at all'], answer: 0, solution: 'More photons per second means more electrons per second; each photon still has the same energy.' },
      { id: 'lc-pe-2', topicId: 'physics-particles-8', kind: 'numeric', difficulty: 2, prompt: 'A metal has work function 3.2 × 10⁻¹⁹ J. Find its threshold frequency in units of 10¹⁴ Hz (h = 6.63 × 10⁻³⁴ J s).', answer: 4.83, tolerance: 0.02, unit: '× 10¹⁴ Hz', solution: 'f₀ = φ/h = 3.2 × 10⁻¹⁹ / 6.63 × 10⁻³⁴ = 4.83 × 10¹⁴ Hz.' },
      { id: 'lc-pe-3', topicId: 'physics-particles-8', kind: 'short', difficulty: 2, marks: 3, prompt: 'Explain why the wave theory of light cannot explain the threshold frequency.', markScheme: ['Wave theory: energy delivered continuously and depends on intensity', 'So any frequency should eventually release electrons given enough time/intensity', 'Observed: no emission below f₀ regardless of intensity, so energy must come in quanta (photons) of hf'], solution: 'In the wave model energy builds up continuously, so even low-frequency light should eventually free electrons. Experimentally it never does below f₀, which shows energy arrives in packets of hf.' }
    ]
  },
  {
    id: 'l-phys-cap', topicId: 'physics-fields-12', subject: 'physics', title: 'Capacitor charge and discharge', minutes: 25,
    intro: 'When a capacitor discharges through a resistor, the charge falls exponentially. The same mathematics appears in radioactive decay.',
    blocks: [
      { type: 'formula', label: 'Discharge', text: 'Q = Q₀e^(−t/RC)     V = V₀e^(−t/RC)     I = I₀e^(−t/RC)' },
      { type: 'formula', label: 'Charging (Q and V)', text: 'Q = Q₀(1 − e^(−t/RC))' },
      { type: 'text', text: 'The **time constant** τ = RC is the time for the charge to fall to 1/e (about 37%) of its starting value when discharging. After 5RC the capacitor is effectively fully discharged. The time to halve is T½ = 0.69RC.' },
      { type: 'example', title: 'Worked example', question: 'A 470 μF capacitor charged to 12 V discharges through a 10 kΩ resistor. Find the p.d. after 3.0 s.', steps: ['RC = 470 × 10⁻⁶ × 10 × 10³ = 4.7 s', 'V = 12e^(−3.0/4.7) = 12 × 0.528', 'V = 6.3 V'], answer: '6.3 V' },
      { type: 'tip', text: 'Take natural logs: ln V = ln V₀ − t/RC. A graph of ln V against t is a straight line with gradient −1/RC. This is the method in Required Practical 9.' },
      { type: 'mistake', text: 'Using microfarads or kilohms without converting to farads and ohms.' }
    ],
    summary: ['Discharge: X = X₀e^(−t/RC)', 'τ = RC; 37% left after one time constant', 'T½ = 0.69RC', 'ln V vs t gives gradient −1/RC'],
    checks: [
      { id: 'lc-cap-1', topicId: 'physics-fields-12', kind: 'numeric', difficulty: 1, prompt: 'Find the time constant (s) for a 220 μF capacitor and a 50 kΩ resistor.', answer: 11, tolerance: 0.01, unit: 's', solution: 'RC = 220 × 10⁻⁶ × 50 × 10³ = 11 s.' },
      { id: 'lc-cap-2', topicId: 'physics-fields-12', kind: 'mcq', difficulty: 2, prompt: 'After two time constants, what fraction of the original charge remains?', options: ['about 0.14', 'about 0.37', 'about 0.25', 'about 0.50'], answer: 0, solution: 'e⁻² ≈ 0.135.' },
      { id: 'lc-cap-3', topicId: 'physics-fields-12', kind: 'mcq', difficulty: 2, prompt: 'A graph of ln I against t has gradient −0.25 s⁻¹. What is RC?', options: ['4 s', '0.25 s', '−4 s', '2.5 s'], answer: 0, solution: 'Gradient = −1/RC, so RC = 4 s.' }
    ]
  },
  {
    id: 'l-phys-shm', topicId: 'physics-further-2', subject: 'physics', title: 'Simple harmonic motion', minutes: 25,
    intro: 'SHM is oscillation where the acceleration is proportional to the displacement and directed towards the equilibrium position.',
    blocks: [
      { type: 'formula', label: 'Defining equation', text: 'a = −ω²x,  where ω = 2πf = 2π/T' },
      { type: 'formula', label: 'Displacement, velocity and acceleration', text: 'x = A cos(ωt)     v = ±ω√(A² − x²)     vₘₐₓ = ωA     aₘₐₓ = ω²A' },
      { type: 'text', text: 'Velocity is greatest at equilibrium (x = 0) and zero at the extremes. Acceleration is greatest at the extremes. Energy swaps between kinetic and potential, with total energy constant if there is no damping.' },
      { type: 'formula', label: 'Time periods', text: 'Mass–spring: T = 2π√(m/k)     Pendulum (small angles): T = 2π√(l/g)' },
      { type: 'example', title: 'Worked example', question: 'A mass on a spring oscillates with amplitude 0.05 m and period 0.8 s. Find the maximum speed.', steps: ['ω = 2π/0.8 = 7.85 rad s⁻¹', 'vₘₐₓ = ωA = 7.85 × 0.05', 'vₘₐₓ = 0.39 m s⁻¹'], answer: '0.39 m s⁻¹' },
      { type: 'mistake', text: 'The period of a pendulum does not depend on mass or (for small angles) amplitude.' }
    ],
    summary: ['a = −ω²x defines SHM', 'vₘₐₓ = ωA, aₘₐₓ = ω²A', 'T = 2π√(m/k) or 2π√(l/g)', 'Period independent of amplitude'],
    checks: [
      { id: 'lc-shm-1', topicId: 'physics-further-2', kind: 'numeric', difficulty: 2, prompt: 'Find the period (s) of a 0.40 kg mass on a spring with k = 25 N m⁻¹ (2 d.p.).', answer: 0.79, tolerance: 0.01, unit: 's', solution: 'T = 2π√(0.40/25) = 2π × 0.1265 = 0.79 s.' },
      { id: 'lc-shm-2', topicId: 'physics-further-2', kind: 'mcq', difficulty: 1, prompt: 'Where is the acceleration of an SHM oscillator greatest?', options: ['At maximum displacement', 'At equilibrium', 'Halfway to the maximum', 'It is constant'], answer: 0, solution: 'a = −ω²x is largest when |x| = A.' },
      { id: 'lc-shm-3', topicId: 'physics-further-2', kind: 'mcq', difficulty: 2, prompt: 'A pendulum\'s length is quadrupled. Its period…', options: ['doubles', 'quadruples', 'halves', 'is unchanged'], answer: 0, solution: 'T ∝ √l, so ×4 length gives ×2 period.' }
    ]
  },
  {
    id: 'l-phys-decay', topicId: 'physics-nuclear-3', subject: 'physics', title: 'Radioactive decay', minutes: 20,
    intro: 'Radioactive decay is random for individual nuclei but predictable for large numbers, which gives exponential decay.',
    blocks: [
      { type: 'formula', label: 'Decay equations', text: 'A = λN     N = N₀e^(−λt)     A = A₀e^(−λt)' },
      { type: 'formula', label: 'Half-life', text: 'T½ = ln 2 / λ' },
      { type: 'text', text: 'The **decay constant** λ is the probability per unit time that a nucleus decays. **Activity** A is the number of decays per second, measured in becquerels (Bq).' },
      { type: 'example', title: 'Worked example', question: 'A sample has activity 8000 Bq and half-life 6.0 hours. Find the activity after 15 hours.', steps: ['λ = ln 2 / 6.0 = 0.1155 h⁻¹', 'A = 8000e^(−0.1155 × 15) = 8000 × 0.177', 'A ≈ 1400 Bq'], answer: '≈ 1400 Bq' },
      { type: 'tip', text: 'Keep units consistent: if λ is in s⁻¹ then t must be in seconds. Subtract background count before analysing data.' }
    ],
    summary: ['A = λN', 'N = N₀e^(−λt)', 'T½ = ln2/λ', 'Random for one nucleus, predictable for many'],
    checks: [
      { id: 'lc-dec-1', topicId: 'physics-nuclear-3', kind: 'numeric', difficulty: 1, prompt: 'Find λ (s⁻¹) for a half-life of 30 s (3 s.f.).', answer: 0.0231, tolerance: 0.0002, unit: 's⁻¹', solution: 'λ = 0.693/30 = 0.0231 s⁻¹.' },
      { id: 'lc-dec-2', topicId: 'physics-nuclear-3', kind: 'mcq', difficulty: 1, prompt: 'After 3 half-lives, what fraction of the original nuclei remain?', options: ['1/8', '1/3', '1/6', '1/9'], answer: 0, solution: '(1/2)³ = 1/8.' },
      { id: 'lc-dec-3', topicId: 'physics-nuclear-3', kind: 'mcq', difficulty: 2, prompt: 'Which statement about λ is correct?', options: ['It is the probability per unit time that a given nucleus decays', 'It increases as the sample decays', 'It is measured in Bq', 'It depends on the number of nuclei'], answer: 0, solution: 'λ is a constant for the isotope with unit s⁻¹.' }
    ]
  },

  // ───────────────────────────── COMPUTER SCIENCE ─────────────────────────────
  {
    id: 'l-cs-twos', topicId: 'cs-datarep-4', subject: 'cs', title: 'Two\'s complement', minutes: 20,
    intro: 'Two\'s complement represents negative integers in binary so that ordinary binary addition still works.',
    blocks: [
      { type: 'text', text: 'In an 8-bit two\'s complement number, the most significant bit has place value **−128**. The other bits are worth 64, 32, 16, 8, 4, 2, 1 as normal. The range is −128 to +127.' },
      { type: 'table', head: ['−128', '64', '32', '16', '8', '4', '2', '1', 'Value'], rows: [['1', '1', '1', '1', '1', '0', '1', '0', '−6'], ['0', '0', '0', '0', '0', '1', '1', '0', '+6']] },
      { type: 'text', text: 'To negate a number: **flip all the bits and add 1**. A shortcut: copy bits from the right up to and including the first 1, then flip the rest.' },
      { type: 'example', title: 'Worked example', question: 'Represent −45 in 8-bit two\'s complement.', steps: ['+45 = 00101101', 'Flip: 11010010', 'Add 1: 11010011'], answer: '11010011' },
      { type: 'text', text: '**Subtraction** is done by adding the negative: A − B = A + (−B). Ignore any carry out of the most significant bit; **overflow** happens if two numbers of the same sign give a result of the opposite sign.' }
    ],
    summary: ['MSB is worth −2ⁿ⁻¹', 'Negate: flip bits, add 1', '8-bit range −128 to 127', 'Subtract by adding the negative'],
    checks: [
      { id: 'lc-tc-1', topicId: 'cs-datarep-4', kind: 'numeric', difficulty: 1, prompt: 'What is 10000001 in 8-bit two\'s complement (denary)?', answer: -127, tolerance: 0, solution: '−128 + 1 = −127.' },
      { id: 'lc-tc-2', topicId: 'cs-datarep-4', kind: 'mcq', difficulty: 1, prompt: 'Which is −1 in 8-bit two\'s complement?', options: ['11111111', '10000001', '10000000', '01111111'], answer: 0, solution: '−128 + 127 = −1.' },
      { id: 'lc-tc-3', topicId: 'cs-datarep-4', kind: 'mcq', difficulty: 2, prompt: 'What is the range of a 6-bit two\'s complement integer?', options: ['−32 to 31', '−31 to 32', '−64 to 63', '0 to 63'], answer: 0, solution: '−2⁵ to 2⁵ − 1.' }
    ]
  },
  {
    id: 'l-cs-stacks', topicId: 'cs-ds-4', subject: 'cs', title: 'Stacks', minutes: 20,
    intro: 'A stack is a last-in, first-out (LIFO) abstract data type. It underpins subroutine calls, undo, and expression evaluation.',
    blocks: [
      { type: 'table', head: ['Operation', 'Effect'], rows: [['push(item)', 'Add item to the top'], ['pop()', 'Remove and return the top item'], ['peek()', 'Return the top item without removing it'], ['isEmpty()', 'True if there are no items'], ['isFull()', 'True if a static stack has no space']] },
      { type: 'code', caption: 'Array-based stack in Python', text: 'class Stack:\n    def __init__(self, size):\n        self.items = [None] * size\n        self.top = -1\n\n    def push(self, item):\n        if self.top == len(self.items) - 1:\n            raise OverflowError("Stack full")\n        self.top += 1\n        self.items[self.top] = item\n\n    def pop(self):\n        if self.top == -1:\n            raise IndexError("Stack empty")\n        item = self.items[self.top]\n        self.top -= 1\n        return item' },
      { type: 'text', text: 'The **call stack** stores a stack frame for each subroutine call: return address, parameters and local variables. Deep recursion can cause **stack overflow**.' },
      { type: 'mistake', text: 'Forgetting to check for an empty stack before popping (underflow) or a full stack before pushing (overflow).' }
    ],
    summary: ['LIFO', 'push, pop, peek, isEmpty, isFull', 'Top pointer tracks the last item', 'Used for call stacks and RPN'],
    checks: [
      { id: 'lc-st-1', topicId: 'cs-ds-4', kind: 'mcq', difficulty: 1, prompt: 'push(3), push(7), pop(), push(5), peek() returns…', options: ['5', '7', '3', '12'], answer: 0, solution: 'Stack after operations: [3, 5]; top is 5.' },
      { id: 'lc-st-2', topicId: 'cs-ds-4', kind: 'mcq', difficulty: 1, prompt: 'Which is a typical use of a stack?', options: ['Storing return addresses for subroutine calls', 'Print queue', 'Breadth-first search', 'Round-robin scheduling'], answer: 0, solution: 'The others use queues.' },
      { id: 'lc-st-3', topicId: 'cs-ds-4', kind: 'short', difficulty: 2, marks: 3, prompt: 'Describe the steps to pop an item from an array-based stack.', markScheme: ['Check whether the stack is empty (top = −1) and report an error if so', 'Copy the item at position top', 'Decrement the top pointer and return the item'], solution: 'Check for underflow, read items[top], decrement top, return the item.' }
    ]
  },
  {
    id: 'l-cs-dijkstra', topicId: 'cs-algo-6', subject: 'cs', title: 'Dijkstra\'s shortest path algorithm', minutes: 25,
    intro: 'Dijkstra\'s algorithm finds the shortest path from one start node to every other node in a weighted graph with non-negative weights.',
    blocks: [
      { type: 'text', text: '1. Set the distance to the start node to 0 and every other node to infinity.\n2. Pick the unvisited node with the smallest distance and mark it visited.\n3. For each unvisited neighbour, if distance(current) + edge weight is smaller than its recorded distance, update it and record the current node as its previous node.\n4. Repeat until every node is visited (or the target is visited).' },
      { type: 'code', caption: 'Python using a priority queue', text: 'import heapq\n\ndef dijkstra(graph, start):\n    dist = {n: float("inf") for n in graph}\n    dist[start] = 0\n    pq = [(0, start)]\n    while pq:\n        d, node = heapq.heappop(pq)\n        if d > dist[node]:\n            continue\n        for nbr, w in graph[node].items():\n            if d + w < dist[nbr]:\n                dist[nbr] = d + w\n                heapq.heappush(pq, (dist[nbr], nbr))\n    return dist' },
      { type: 'tip', text: 'In exams you are usually asked to trace it with a table of nodes, distances and previous nodes. Read the path backwards using the previous-node column.' },
      { type: 'mistake', text: 'Updating a node that has already been visited, or forgetting it fails with negative edge weights.' }
    ],
    summary: ['Greedy: always expand the closest unvisited node', 'Relax edges: keep the shorter distance', 'Track previous nodes to rebuild the path', 'Needs non-negative weights'],
    checks: [
      { id: 'lc-dj-1', topicId: 'cs-algo-6', kind: 'mcq', difficulty: 1, prompt: 'Which data structure makes Dijkstra efficient?', options: ['Priority queue', 'Stack', 'Hash table', 'Binary tree only'], answer: 0, solution: 'A priority queue returns the closest unvisited node quickly.' },
      { id: 'lc-dj-2', topicId: 'cs-algo-6', kind: 'numeric', difficulty: 2, prompt: 'Edges: A–B 4, A–C 1, C–B 2, B–D 1, C–D 6. Shortest distance from A to D?', answer: 4, tolerance: 0, solution: 'A→C (1) → B (3) → D (4).' },
      { id: 'lc-dj-3', topicId: 'cs-algo-6', kind: 'mcq', difficulty: 2, prompt: 'Dijkstra\'s algorithm may give wrong answers when…', options: ['some edges have negative weights', 'the graph is directed', 'the graph has cycles', 'weights are decimals'], answer: 0, solution: 'It assumes a visited node\'s distance is final, which negative weights break.' }
    ]
  },
  {
    id: 'l-cs-bigo', topicId: 'cs-theory-5', subject: 'cs', title: 'Comparing algorithms with Big-O', minutes: 20,
    intro: 'Big-O notation describes how an algorithm\'s time or space requirement grows as the input size n grows, ignoring constants.',
    blocks: [
      { type: 'table', head: ['Complexity', 'Name', 'Example'], rows: [['O(1)', 'Constant', 'Accessing an array element by index'], ['O(log n)', 'Logarithmic', 'Binary search'], ['O(n)', 'Linear', 'Linear search'], ['O(n log n)', 'Linearithmic', 'Merge sort'], ['O(n²)', 'Polynomial', 'Bubble sort, nested loops'], ['O(2ⁿ)', 'Exponential', 'Brute-force subsets'], ['O(n!)', 'Factorial', 'Brute-force travelling salesman']] },
      { type: 'text', text: 'Keep only the fastest-growing term and drop constants: 3n² + 5n + 2 is O(n²). Problems solvable in polynomial time are **tractable**; problems with no polynomial-time solution are **intractable**, and heuristics are used to find good-enough answers.' },
      { type: 'tip', text: 'Count loops: a loop over n items is O(n); a loop inside a loop over n is O(n²); halving the problem each step gives O(log n).' }
    ],
    summary: ['Big-O = growth rate', 'Drop constants and lower terms', 'Polynomial = tractable', 'Heuristics for intractable problems'],
    checks: [
      { id: 'lc-bo-1', topicId: 'cs-theory-5', kind: 'mcq', difficulty: 1, prompt: 'What is the time complexity of binary search?', options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], answer: 0, solution: 'The search space halves each step.' },
      { id: 'lc-bo-2', topicId: 'cs-theory-5', kind: 'mcq', difficulty: 1, prompt: 'Simplify 4n³ + 100n² + 7.', options: ['O(n³)', 'O(4n³)', 'O(n²)', 'O(n⁵)'], answer: 0, solution: 'Keep the dominant term, drop the constant.' },
      { id: 'lc-bo-3', topicId: 'cs-theory-5', kind: 'mcq', difficulty: 2, prompt: 'An intractable problem is one that…', options: ['has no polynomial-time solution', 'cannot be solved at all', 'needs a Turing machine', 'is O(n log n)'], answer: 0, solution: 'Unsolvable problems (like the Halting problem) are different from intractable ones.' }
    ]
  }
]

// Deep lessons first in each subject, by spec order of what's being taught now.
export const lessons: Lesson[] = deepen([...csDatabaseLessons, ...csNetworkLessons1, ...csNetworkLessons2, ...csProgrammingLessons, ...csProgramming2Lessons, ...csDataStructuresLessons, ...csAlgorithmsLessons, ...csTheoryLessons, ...csDataRep1Lessons, ...csDataRep2Lessons, ...csSystemsLessons, ...csArchLessons, ...csFunctionalLessons, ...csSdlcLessons, ...csNeaLessons, ...physicsNuclearLessons, ...physicsMeasureLessons, ...physicsParticlesLessons, ...physicsQuantumLessons, ...physicsWavesLessons, ...physicsMech1Lessons, ...physicsMech2Lessons, ...physicsElecLessons, ...physicsFurtherLessons, ...physicsGravLessons, ...physicsPracticals1Lessons, ...physicsPracticals2Lessons, ...physicsMathsSkillsLessons, ...mathsPure1aLessons, ...mathsPure1bLessons, ...mathsPure1cLessons, ...mathsPure1dLessons, ...mathsPure1eLessons, ...mathsPure2aLessons, ...mathsTrigFnsLessons, ...mathsPure2bLessons, ...mathsStats1Lessons, ...mathsStats2Lessons, ...mathsMech1Lessons, ...mathsMech2Lessons, ...mathsRadiansLessons, ...mathsDiffDeepLessons, ...mathsIntDeepLessons, ...physicsFieldLessons, ...physicsFieldLessons2, ...physicsAstroLessons, ...mathsParametricLessons, ...mathsDiffY2Lessons, ...mathsTrigY2Lessons, ...mathsIntY2Lessons, ...mathsHypY2Lessons, ...mathsRevisionLessons.filter(l => ![...mathsDiffY2Lessons, ...mathsTrigY2Lessons, ...mathsIntY2Lessons, ...mathsHypY2Lessons].some(c => c.id === l.id)), ...csCoreLessons, ...physicsCoreLessons, ...mathsCoreLessons.filter(l => l.id !== 'l-maths-radians'), ...mathsSuvatLessons, ...mathsForcesLessons, ...coreLessons.filter(l => ![...csCoreLessons, ...physicsCoreLessons, ...mathsCoreLessons, ...mathsSuvatLessons].some(c => c.id === l.id))], deepen1, deepen2)

export const lessonsByTopic: Record<string, Lesson[]> = lessons.reduce((m, l) => { (m[l.topicId] ??= []).push(l); return m }, {} as Record<string, Lesson[]>)
