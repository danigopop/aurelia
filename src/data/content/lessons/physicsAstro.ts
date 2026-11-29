import type { Lesson } from '../types'
import { diagram, ex, exam, f, h, mcq, mistake, num, p, recap, short, stretch, table, tip, tryIt } from './helpers'

// AQA 7408 3.9 Astrophysics option (Paper 3 Section B). Data booklet values: σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴,
// Wien constant 2.9 × 10⁻³ m K, c = 3.00 × 10⁸ m s⁻¹, 1 pc = 3.08 × 10¹⁶ m, 1 ly = 9.46 × 10¹⁵ m, 1 AU = 1.50 × 10¹¹ m.

const t = (n: number) => `physics-astro-${n}`

const hrSvg = `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, sans-serif" font-size="10" fill="currentColor">
<rect x="50" y="10" width="290" height="210" fill="none" stroke="currentColor" stroke-opacity=".4"/>
<text x="195" y="245" text-anchor="middle">Temperature / K  (hot ← → cool)</text>
<text x="56" y="232">50 000</text><text x="160" y="232">10 000</text><text x="240" y="232">6000</text><text x="312" y="232">2500</text>
<text x="14" y="120" transform="rotate(-90 14 120)" text-anchor="middle">Absolute magnitude (bright at top)</text>
<text x="44" y="20" text-anchor="end">−10</text><text x="44" y="70" text-anchor="end">−5</text><text x="44" y="120" text-anchor="end">0</text><text x="44" y="170" text-anchor="end">+5</text><text x="44" y="218" text-anchor="end">+15</text>
<path d="M70 40 C 140 90, 220 150, 320 205" fill="none" stroke="#8fb3ff" stroke-width="10" stroke-opacity=".55" stroke-linecap="round"/>
<text x="150" y="128" fill="#8fb3ff">main sequence</text>
<ellipse cx="275" cy="85" rx="40" ry="16" fill="#ff9f6b" fill-opacity=".45"/><text x="275" y="88" text-anchor="middle">giants</text>
<ellipse cx="215" cy="30" rx="90" ry="12" fill="#ff6b8a" fill-opacity=".35"/><text x="215" y="33" text-anchor="middle">supergiants</text>
<ellipse cx="110" cy="195" rx="35" ry="11" fill="#e8e3f0" fill-opacity=".35"/><text x="110" y="198" text-anchor="middle">white dwarfs</text>
<circle cx="245" cy="160" r="4" fill="#ffd166"/><text x="252" y="163">Sun</text>
</svg>`

export const physicsAstroLessons: Lesson[] = [
  {
    id: 'l-astro-refractor', topicId: t(1), subject: 'physics', title: 'Astronomical refracting telescopes', minutes: 35, mode: 'learn',
    intro: 'The first telescope topic: two converging lenses, one ray diagram you must be able to draw, and the angular magnification formula.',
    blocks: [
      recap('Recap: converging lenses', [
        p('A converging lens brings parallel rays to a **principal focus** a distance f (the **focal length**) from the lens. Rays from a very distant object (like a star) arrive parallel. A ray through the centre of a lens is not deviated.')
      ]),
      h('The set-up'),
      p('An astronomical refractor uses two converging lenses:\n• the **objective lens**, with a long focal length fₒ, which collects light and forms a real image of the distant object at its principal focus;\n• the **eyepiece lens**, with a short focal length fₑ, which acts as a magnifying glass on that image.\nIn **normal adjustment**, the image formed by the objective is at the principal focus of **both** lenses, so the lenses are fₒ + fₑ apart and the final image is **at infinity** (relaxed viewing).'),
      h('The ray diagram (learn to draw it)'),
      p('1. Draw three parallel rays from a distant object entering the objective at an angle α to the axis.\n2. The ray through the centre of the objective is undeviated; all three meet at one point in the shared focal plane (this is the intermediate image).\n3. Draw a **construction line** from that image point through the centre of the eyepiece.\n4. The three rays leave the eyepiece **parallel to the construction line**, at a bigger angle β to the axis.\nThe final image is inverted and at infinity.'),
      f('M = β / α = fₒ / fₑ', 'Angular magnification (normal adjustment)'),
      p('α is the angle subtended by the object at the unaided eye; β is the angle subtended by the final image. Both are in radians and small, so tan θ ≈ θ.'),
      ex('Worked example 1',
        'A refractor has fₒ = 1.20 m and fₑ = 40 mm. The Moon subtends 9.1 × 10⁻³ rad at the eye. Find the magnification, the length of the telescope in normal adjustment, and the angle the Moon\'s image subtends.',
        ['M = fₒ/fₑ = 1.20 ÷ 0.040 = 30', 'Length = fₒ + fₑ = 1.20 + 0.040 = 1.24 m', 'β = Mα = 30 × 9.1 × 10⁻³ = 0.27 rad'],
        'M = 30; 1.24 m; 0.27 rad'),
      tryIt(num('las-1a', t(1), 1, 'A telescope in normal adjustment is 0.85 m long and has an eyepiece of focal length 50 mm. What is its angular magnification?', 16, 0.01, 'fₒ = 0.85 − 0.050 = 0.80 m; M = 0.80/0.050 = 16.')),
      tip('In the ray diagram, lose easy marks by drawing the final rays converging. In normal adjustment they leave the eyepiece **parallel** to each other.'),
      mistake('Putting the lenses fₒ apart, or fₑ apart. In normal adjustment the separation is **fₒ + fₑ**.'),
      exam('Draw a ray diagram for an astronomical refracting telescope in normal adjustment, showing three rays from a distant non-axial point object passing through both lenses. Label the principal focus of each lens.', 3, [
        'Three parallel rays entering objective, meeting at a point in the common focal plane',
        'Construction line from that point through eyepiece centre (or correct use of focal point)',
        'Rays leaving eyepiece parallel to each other (and to the construction line), with foci labelled and coinciding'
      ], 'Use a ruler, and make the eyepiece much closer to the shared focus than the objective is.')
    ],
    summary: ['Objective: long fₒ; eyepiece: short fₑ', 'Normal adjustment: lenses fₒ + fₑ apart, final image at infinity', 'M = β/α = fₒ/fₑ', 'Final rays leave parallel; image inverted'],
    checks: [
      mcq('lc-as1-1', t(1), 1, 'In normal adjustment, the final image of a refracting telescope is…', ['at infinity', 'at the eyepiece focus', 'at the objective', '25 cm from the eye'], 'Rays leave parallel, so the image is at infinity.'),
      num('lc-as1-2', t(1), 2, 'fₒ = 2.0 m, M = 50. Find fₑ in mm.', 40, 0.5, 'fₑ = fₒ/M = 2.0/50 = 0.040 m = 40 mm.', 'mm')
    ]
  },

  {
    id: 'l-astro-reflector', topicId: t(2), subject: 'physics', title: 'Reflecting telescopes and aberrations', minutes: 30, mode: 'learn',
    intro: 'Why all big research telescopes use mirrors: the Cassegrain design, chromatic and spherical aberration, and a clear comparison of refractors and reflectors.',
    blocks: [
      h('The Cassegrain arrangement'),
      p('A **Cassegrain** reflector uses a large **concave parabolic primary mirror** to collect light. Before the light reaches focus, a small **convex secondary mirror** reflects it back through a hole in the centre of the primary to an eyepiece (or camera) behind it.\nRay diagram: parallel rays hit the primary, converge towards its focus, are intercepted by the convex secondary, and reflect back through the hole, converging to a focus behind the primary.'),
      h('Chromatic aberration'),
      p('Glass refracts different wavelengths by different amounts (blue more than red). So a lens brings blue light to a focus **closer** to the lens than red. The image of a white star has **coloured fringes** and is blurred. Mirrors reflect all wavelengths the same way, so **reflectors have no chromatic aberration**.'),
      h('Spherical aberration'),
      p('A lens or mirror with a **spherical** surface brings rays far from the axis to a focus at a different point from rays near the axis, blurring the image. A **parabolic** mirror brings all parallel rays to one focus, which is why primary mirrors are parabolic.'),
      tryIt(mcq('las-2a', t(2), 1, 'Chromatic aberration happens because…', ['different wavelengths are refracted by different amounts', 'the mirror is spherical', 'light is absorbed by glass', 'the eyepiece is too short'], 'Refractive index depends on wavelength, so colours focus at different points.')),
      h('Refractors versus reflectors'),
      table(['Issue', 'Refractor', 'Reflector'], [
        ['Chromatic aberration', 'Yes (lenses)', 'None'],
        ['Size', 'Large lenses are very heavy and sag, because they can only be supported at the edge', 'Mirrors can be supported across the whole back, so they can be huge'],
        ['Glass quality', 'Whole lens must be flawless (no bubbles) and transparent', 'Only a thin reflective surface needs to be perfect'],
        ['Absorption', 'Glass absorbs some light, especially UV', 'Reflective coating reflects a wide range'],
        ['Drawbacks', 'Long tube', 'Secondary mirror blocks some light and causes diffraction; mirror coating degrades']
      ]),
      ex('Worked example: an explain question',
        'Explain why the largest optical telescopes in the world are reflectors.',
        ['Large lenses sag under their own weight because they can only be supported at their edges, distorting the image; mirrors can be supported from behind.',
          'A large lens must be free of flaws all the way through; a mirror needs only a perfect surface, so it is easier and cheaper to make.',
          'Mirrors have no chromatic aberration.'],
        'Any two of these, each explained, earns full marks.'),
      mistake('Saying reflectors have no spherical aberration. A spherical mirror does have it; only a **parabolic** mirror avoids it.'),
      exam('Describe what is meant by spherical aberration and explain how it is avoided in a Cassegrain telescope.', 3, [
        'Rays at different distances from the principal axis are brought to a focus at different points',
        'Causing a blurred image',
        'Avoided by using a parabolic primary mirror'
      ])
    ],
    summary: ['Cassegrain: parabolic concave primary + convex secondary, focus behind primary', 'Chromatic aberration: colours focus at different points (lenses only)', 'Spherical aberration: off-axis rays focus at a different point (avoid with parabolic mirror)', 'Big telescopes are reflectors: no sag, no chromatic aberration, easier to make'],
    checks: [
      mcq('lc-as2-1', t(2), 1, 'The secondary mirror in a Cassegrain telescope is…', ['convex', 'concave', 'flat', 'parabolic and concave'], 'A convex secondary reflects light back through the primary.'),
      mcq('lc-as2-2', t(2), 2, 'Which is a disadvantage of a reflector?', ['The secondary mirror blocks some incoming light', 'Chromatic aberration', 'Lenses sag', 'It cannot be made large'], 'The secondary sits in the light path.')
    ]
  },

  {
    id: 'l-astro-nonoptical', topicId: t(3), subject: 'physics', title: 'Radio, infrared, UV and X-ray telescopes', minutes: 30, mode: 'learn',
    intro: 'Different wavelengths reveal different objects, but the atmosphere blocks many of them. This lesson covers where each kind of telescope goes and how they compare in resolving and collecting power.',
    blocks: [
      h('Why use other wavelengths?'),
      p('Cool dust clouds glow in infrared, very hot gas emits X-rays and UV, and cold hydrogen emits radio waves at 21 cm. To see the whole universe we need telescopes across the spectrum. Principle: most work like reflectors, with a curved collector focusing waves onto a detector.'),
      table(['Type', 'Where it must be', 'Why', 'Notes'], [
        ['Radio', 'Ground', 'Atmosphere is transparent to radio', 'Parabolic dish (wire mesh is fine as long as gaps ≪ λ); very large dishes or arrays because λ is long'],
        ['Infrared', 'High mountains or space', 'Water vapour absorbs most IR', 'Must be **cooled** so its own heat doesn\'t swamp the signal'],
        ['Ultraviolet', 'Space', 'Ozone layer absorbs UV', 'Similar design to optical reflectors'],
        ['X-ray', 'Space', 'Atmosphere absorbs X-rays', 'X-rays pass through normal mirrors, so they use **grazing incidence** mirrors that reflect at shallow angles']
      ]),
      h('Comparing resolving and collecting power'),
      p('Resolving power depends on θ ≈ λ/D. Radio wavelengths are about a million times longer than visible light, so a radio dish needs to be enormous to resolve as finely as a small optical telescope. Collecting power depends on area, ∝ D², so big dishes also gather more energy from faint sources.'),
      ex('Worked example: resolution of a radio telescope',
        'The Lovell telescope has a 76 m dish and observes at 21 cm. Compare its minimum angular resolution with the human eye (pupil 5 mm, λ = 500 nm).',
        ['Lovell: θ ≈ λ/D = 0.21 ÷ 76 = 2.8 × 10⁻³ rad', 'Eye: θ ≈ 500 × 10⁻⁹ ÷ 5 × 10⁻³ = 1.0 × 10⁻⁴ rad', 'The eye\'s resolving power is about 28 times better.'],
        'Despite its huge size, the Lovell dish resolves less detail than your eye.'),
      tryIt(mcq('las-3a', t(3), 2, 'Why must infrared telescopes be cooled?', ['Their own thermal emission would swamp the faint IR signal', 'To stop the mirror melting', 'To reduce chromatic aberration', 'Because IR is absorbed by ozone'], 'Anything warm emits IR, including the telescope itself.')),
      mistake('Saying UV telescopes go to space "because of the atmosphere" without naming why. Say **ozone absorbs UV**; for IR, say **water vapour absorbs IR**.'),
      exam('Compare a ground-based radio telescope with an optical reflecting telescope in terms of their positioning and their resolving power.', 4, [
        'Both can be ground-based / the atmosphere is transparent to both',
        'But optical telescopes are affected by weather/cloud and light pollution, radio is not',
        'Radio wavelengths are much longer',
        'So radio telescopes have much poorer resolving power for the same diameter (θ ≈ λ/D), and need very large dishes'
      ], '"Compare" means say something about both in every point.')
    ],
    summary: ['Radio on the ground; IR on mountains or in space; UV and X-ray in space', 'IR telescopes must be cooled', 'X-ray telescopes use grazing incidence mirrors', 'Resolution θ ≈ λ/D: long radio λ needs huge dishes'],
    checks: [
      mcq('lc-as3-1', t(3), 1, 'Which telescope can operate on the ground at sea level?', ['Radio', 'X-ray', 'Ultraviolet', 'Gamma'], 'The atmosphere is transparent to radio.'),
      num('lc-as3-2', t(3), 2, 'Calculate the minimum angular resolution, in rad, of a 300 m dish at λ = 0.30 m.', 1.0e-3, 0.02e-3, 'θ ≈ λ/D = 0.30/300 = 1.0 × 10⁻³ rad.', 'rad')
    ]
  },

  {
    id: 'l-astro-diameter', topicId: t(4), subject: 'physics', title: 'Resolving power, collecting power and CCDs', minutes: 30, mode: 'learn',
    intro: 'Bigger telescopes see finer detail and fainter objects. You will use the Rayleigh criterion and collecting power, and compare CCDs with the eye.',
    blocks: [
      h('Resolving power: the Rayleigh criterion'),
      p('Light passing through a circular aperture **diffracts**, so a star\'s image is a central bright disc with faint rings (an Airy pattern). Two stars can just be **resolved** when the centre of one pattern falls on the first minimum of the other.'),
      f('θ ≈ λ / D', 'Minimum angular resolution (θ in radians)'),
      p('Smaller θ means better resolving power. So: larger diameter D or shorter wavelength λ resolves finer detail.'),
      ex('Worked example 1', 'Can the Hubble Space Telescope (D = 2.4 m) resolve two stars 1.0 × 10⁻⁷ rad apart at 500 nm?',
        ['θ ≈ 500 × 10⁻⁹ ÷ 2.4 = 2.1 × 10⁻⁷ rad', 'The stars are separated by less than θ.'], 'No: 1.0 × 10⁻⁷ rad is smaller than its limit of 2.1 × 10⁻⁷ rad, so they appear as one.'),
      h('Collecting power'),
      p('**Collecting power** is the energy collected per second, which is proportional to the **area** of the objective or mirror, so ∝ D². Double the diameter and you collect four times as much light, so you can detect fainter objects.'),
      f('collecting power ∝ D²'),
      tryIt(num('las-4a', t(4), 1, 'How many times greater is the collecting power of an 8.0 m mirror than a 0.50 m mirror?', 256, 0.5, '(8.0/0.50)² = 16² = 256.')),
      h('CCDs versus the eye'),
      table(['Property', 'Eye', 'CCD'], [
        ['Quantum efficiency', 'About 1%', 'Up to about 80%: far more photons detected'],
        ['Wavelengths', '400–700 nm only', 'Wider: near IR to UV'],
        ['Resolution', 'About 100 µm between rods', 'Pixels around 10 µm, so finer detail'],
        ['Convenience', 'Must be there; no record', 'Digital image; can be stored, processed and long exposures built up']
      ]),
      mistake('Using degrees in θ ≈ λ/D. The formula gives radians.'),
      exam('A student compares two telescopes: A has a 0.20 m objective, B a 0.60 m mirror. Compare their collecting powers and minimum angular resolutions at 550 nm.', 4, [
        'Collecting power ∝ D², so B collects (0.60/0.20)² = 9 times more',
        'θ_A = 550 × 10⁻⁹ / 0.20 = 2.75 × 10⁻⁶ rad',
        'θ_B = 550 × 10⁻⁹ / 0.60 = 9.2 × 10⁻⁷ rad',
        'B resolves three times finer detail (smaller θ)'
      ])
    ],
    summary: ['Rayleigh criterion: θ ≈ λ/D (radians)', 'Bigger D or shorter λ → better resolution', 'Collecting power ∝ D²', 'CCD: higher quantum efficiency, wider range, finer resolution, stored images'],
    checks: [
      mcq('lc-as4-1', t(4), 1, 'Doubling a telescope\'s diameter makes its collecting power…', ['4 times bigger', '2 times bigger', 'unchanged', 'half'], '∝ D².'),
      mcq('lc-as4-2', t(4), 2, 'The quantum efficiency of a CCD is about…', ['80%', '1%', '100%', '10%'], 'Most photons striking it produce a signal.')
    ]
  },

  {
    id: 'l-astro-apparentmag', topicId: t(5), subject: 'physics', title: 'Apparent magnitude', minutes: 25, mode: 'learn',
    intro: 'How bright a star looks from Earth: the Hipparcos scale, why it runs backwards, and the factor of 2.51.',
    blocks: [
      h('The Hipparcos scale'),
      p('Hipparcos ranked stars from **1** (brightest he could see) to **6** (faintest visible to the naked eye). The **apparent magnitude m** describes how bright an object appears from Earth, which depends on its power and its distance.\n• **Lower** (even negative) = **brighter**. Sirius is −1.46; the Sun is −26.7.\n• The scale is logarithmic: the eye responds logarithmically to intensity.'),
      h('The factor of 2.51'),
      p('A difference of **5 magnitudes** corresponds to an intensity ratio of exactly **100**. So 1 magnitude is a factor of 100^(1/5) ≈ **2.51**.'),
      f('I₂ / I₁ = 2.51^(m₁ − m₂)', 'Intensity ratio'),
      ex('Worked example', 'How many times brighter does Sirius (m = −1.46) appear than a star of magnitude 4.54?',
        ['Magnitude difference = 4.54 − (−1.46) = 6.00', 'Ratio = 2.51⁶ ≈ 250'], 'Sirius appears about 250 times brighter.'),
      tryIt(num('las-5a', t(5), 2, 'Star A has m = 2.0 and star B has m = 7.0. How many times more intense is A\'s light at Earth?', 100, 1, 'Difference of 5 magnitudes = factor of 100.')),
      mistake('Getting the direction wrong: the star with the **smaller** magnitude number is the brighter one.'),
      exam('Explain what is meant by the apparent magnitude of a star, and why a star of magnitude 1 is described as 100 times brighter than a star of magnitude 6.', 3, [
        'Apparent magnitude is a measure of how bright a star appears from Earth',
        'Depends on luminosity/power and distance',
        'The scale is logarithmic: a difference of 5 magnitudes is defined as a factor of 100 in intensity'
      ])
    ],
    summary: ['m = brightness as seen from Earth', 'Lower m = brighter; can be negative', '5 magnitudes = ×100; 1 magnitude = ×2.51', 'I₂/I₁ = 2.51^(m₁ − m₂)'],
    checks: [
      mcq('lc-as5-1', t(5), 1, 'Which star appears brightest?', ['m = −0.5', 'm = 0', 'm = 1.2', 'm = 6'], 'The lowest value is brightest.')
    ]
  },

  {
    id: 'l-astro-absmag', topicId: t(6), subject: 'physics', title: 'Absolute magnitude and distance', minutes: 35, mode: 'learn',
    intro: 'To compare stars fairly we imagine them all at 10 parsecs. This lesson defines the parsec and light-year and uses m − M = 5 log(d/10).',
    blocks: [
      h('Units of distance'),
      p('• **Astronomical unit (AU)**: mean Earth–Sun distance, 1.50 × 10¹¹ m.\n• **Light-year (ly)**: the distance light travels in a year, 9.46 × 10¹⁵ m.\n• **Parsec (pc)**: the distance at which 1 AU subtends an angle of **1 arcsecond** (1/3600 of a degree). 1 pc = 3.08 × 10¹⁶ m ≈ 3.26 ly.\nParsecs come from **parallax**: as Earth orbits, a near star shifts against distant stars. A star with a parallax angle of 1 arcsecond is 1 pc away.'),
      h('Absolute magnitude'),
      p('The **absolute magnitude M** is the apparent magnitude an object **would have if it were 10 pc away**. It measures true brightness (luminosity) and lets us compare stars fairly.'),
      f('m − M = 5 log₁₀(d / 10)', 'd in parsecs'),
      ex('Worked example 1: finding M', 'A star has m = 5.0 and is 40 pc away. Find M.',
        ['m − M = 5 log(40/10) = 5 log 4 = 3.01', 'M = 5.0 − 3.01 = 1.99'], 'M ≈ 2.0 (it would look brighter if it were closer, at 10 pc)'),
      ex('Worked example 2: finding distance', 'A star has m = 9.0 and M = −1.0. How far away is it, in pc and in m?',
        ['m − M = 10 = 5 log(d/10)', 'log(d/10) = 2, so d/10 = 100', 'd = 1000 pc = 1000 × 3.08 × 10¹⁶ = 3.1 × 10¹⁹ m'], '1000 pc ≈ 3.1 × 10¹⁹ m'),
      tryIt(num('las-6a', t(6), 2, 'A star 100 pc away has an apparent magnitude of 7.5. Find its absolute magnitude.', 2.5, 0.05, 'm − M = 5 log(10) = 5, so M = 7.5 − 5 = 2.5.')),
      tip('If d < 10 pc, then m < M (the star looks brighter than it would at 10 pc), and log(d/10) is negative.'),
      stretch('Standard candles', [
        p('If you know an object\'s M (a **standard candle**), measuring m gives its distance. Type Ia supernovae all peak at about M = −19.3, so they can measure distances to galaxies billions of light-years away. You will use this in the supernova lesson.')
      ]),
      mistake('Using d in light-years or metres in the formula. It must be in **parsecs**.'),
      exam('Define the parsec. Star X has apparent magnitude 3.2 and absolute magnitude −4.8. Calculate its distance in light-years.', 4, [
        'Distance at which 1 AU subtends an angle of 1 arcsecond',
        'm − M = 8.0 = 5 log(d/10)',
        'd = 10 × 10^1.6 = 398 pc',
        '398 × 3.26 ≈ 1300 ly'
      ])
    ],
    summary: ['1 pc: 1 AU subtends 1 arcsecond (3.08 × 10¹⁶ m)', 'M = magnitude at 10 pc', 'm − M = 5 log(d/10), d in pc', 'Standard candles have known M'],
    checks: [
      num('lc-as6-1', t(6), 2, 'm − M = 0 for a star. How far away is it, in pc?', 10, 0.01, 'log(d/10) = 0, so d = 10 pc.', 'pc'),
      mcq('lc-as6-2', t(6), 1, 'Absolute magnitude is the apparent magnitude at…', ['10 parsecs', '1 parsec', '1 light-year', '1 AU'], 'By definition.')
    ]
  },

  {
    id: 'l-astro-blackbody', topicId: t(7), subject: 'physics', title: 'Black-body radiation: Wien and Stefan', minutes: 40, mode: 'learn',
    intro: 'Stars behave almost like black bodies. Two laws let you read a star\'s temperature from its colour and work out its size from its power.',
    blocks: [
      h('Black bodies'),
      p('A **black body** absorbs all radiation that falls on it and emits a characteristic spectrum that depends only on its **temperature**. Stars are good approximations. The black-body curve (intensity against wavelength) has a peak; hotter bodies have taller curves with peaks at **shorter** wavelengths.'),
      f('λ_max T = 2.9 × 10⁻³ m K', "Wien's displacement law"),
      ex('Worked example 1: temperature from colour', 'The Sun\'s spectrum peaks at about 500 nm. Estimate its surface temperature.',
        ['T = 2.9 × 10⁻³ ÷ 500 × 10⁻⁹', '= 5800 K'], 'About 5800 K'),
      h('Stefan\'s law'),
      p('The total power (luminosity) radiated by a star depends on its surface area and the fourth power of its temperature:'),
      f('P = σAT⁴, with A = 4πr² for a sphere', "Stefan's law (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴)"),
      p('At distance d, the power spreads over a sphere: intensity I = P/(4πd²) (inverse square law).'),
      ex('Worked example 2: comparing stars', 'Star A is 100 times as luminous as the Sun and has a surface temperature of 12 000 K. The Sun\'s is 5800 K. How many times the Sun\'s radius is A?',
        ['P ∝ r²T⁴, so r ∝ √P ÷ T²', 'r_A/r_Sun = √100 ÷ (12 000/5800)²', '= 10 ÷ 4.28 = 2.3'], 'About 2.3 times the Sun\'s radius'),
      tryIt(num('las-7a', t(7), 1, 'A star\'s spectrum peaks at 290 nm. Find its surface temperature in K.', 10000, 50, 'T = 2.9 × 10⁻³ / 290 × 10⁻⁹ = 1.0 × 10⁴ K.', 'K')),
      tryIt(mcq('las-7b', t(7), 2, 'Two stars have the same temperature but star P has three times the radius of star Q. P\'s luminosity is…', ['9 times Q\'s', '3 times Q\'s', '81 times Q\'s', 'the same'], 'P ∝ r² at fixed T.')),
      mistake('Forgetting the fourth power. Doubling T multiplies power by 2⁴ = 16.'),
      exam('Betelgeuse has a surface temperature of 3500 K and a luminosity of 4.5 × 10³¹ W.\n(a) Calculate the peak wavelength of its spectrum. [1]\n(b) Calculate its radius. [3]', 4, [
        '(a) λ = 2.9 × 10⁻³ / 3500 = 8.3 × 10⁻⁷ m',
        '(b) A = P/(σT⁴) = 4.5 × 10³¹ / (5.67 × 10⁻⁸ × 3500⁴)',
        '(b) A = 5.3 × 10²⁴ m²',
        '(b) r = √(A/4π) = 6.5 × 10¹¹ m'
      ])
    ],
    summary: ['Hotter black body: peak at shorter λ, more power', 'Wien: λ_max T = 2.9 × 10⁻³ m K', 'Stefan: P = σAT⁴, A = 4πr²', 'Intensity at Earth: I = P/(4πd²)'],
    checks: [
      mcq('lc-as7-1', t(7), 2, 'If a star\'s temperature doubles and radius halves, its power…', ['is 4 times bigger', 'is 16 times bigger', 'is unchanged', 'halves'], '(½)² × 2⁴ = 4.')
    ]
  },

  {
    id: 'l-astro-spectral', topicId: t(8), subject: 'physics', title: 'Stellar spectral classes', minutes: 30, mode: 'learn',
    intro: 'Absorption lines in a star\'s spectrum reveal its temperature. Learn the OBAFGKM sequence and why hydrogen Balmer lines are strongest in A stars.',
    blocks: [
      h('Absorption spectra'),
      p('Light from a star\'s hot interior passes through cooler outer layers. Atoms there absorb photons of particular energies, leaving dark **absorption lines** at characteristic wavelengths. Which lines appear depends on temperature, because temperature decides which energy levels are occupied and which atoms are ionised.'),
      h('The classes'),
      table(['Class', 'Colour', 'Temperature / K', 'Prominent absorption lines'], [
        ['O', 'blue', '25 000–50 000', 'He⁺, He, H'],
        ['B', 'blue', '11 000–25 000', 'He, H'],
        ['A', 'blue-white', '7500–11 000', 'H (strongest), ionised metals'],
        ['F', 'white', '6000–7500', 'ionised metals'],
        ['G', 'yellow-white', '5000–6000', 'ionised and neutral metals'],
        ['K', 'orange', '3500–5000', 'neutral metals'],
        ['M', 'red', '< 3500', 'neutral atoms, TiO']
      ]),
      tip('Mnemonic: "Oh Be A Fine Girl/Guy, Kiss Me". Hottest first.'),
      h('The Balmer series'),
      p('Hydrogen Balmer lines (visible) are produced when electrons in the **n = 2** level absorb photons and jump higher. For strong Balmer lines, lots of hydrogen atoms must have electrons in n = 2.\n• Too cool (K, M): most electrons are in n = 1, so Balmer lines are weak.\n• Too hot (O, B): much hydrogen is ionised, so there are few electrons at all.\n• **A stars** (about 10 000 K) have the most atoms in n = 2: the strongest Balmer lines.'),
      tryIt(mcq('las-8a', t(8), 2, 'Why are hydrogen Balmer lines weak in O-type stars?', ['Most hydrogen is ionised, so few atoms have electrons in n = 2', 'There is no hydrogen in O stars', 'Electrons are all in n = 1', 'O stars are too cool'], 'At very high temperatures, hydrogen loses its electron.')),
      mistake('Saying Balmer lines need electrons in the ground state. They need electrons in **n = 2** (the first excited state).'),
      exam('Explain why the hydrogen Balmer absorption lines are strongest in the spectra of A-type stars.', 3, [
        'Balmer lines involve absorption by electrons in the n = 2 level',
        'In cooler stars most electrons are in n = 1 (ground state)',
        'In hotter stars hydrogen is mostly ionised; A stars have the most hydrogen with electrons in n = 2'
      ])
    ],
    summary: ['O B A F G K M: hottest (blue) to coolest (red)', 'Absorption lines depend on temperature', 'Balmer lines need electrons in n = 2, strongest in A stars'],
    checks: [
      mcq('lc-as8-1', t(8), 1, 'The Sun is a G-type star. Its temperature range is…', ['5000–6000 K', '7500–11 000 K', '< 3500 K', '25 000–50 000 K'], 'G stars are yellow-white, 5000–6000 K.')
    ]
  },

  {
    id: 'l-astro-hr', topicId: t(9), subject: 'physics', title: 'The Hertzsprung–Russell diagram', minutes: 35, mode: 'learn',
    intro: 'One graph that organises every star. You need to sketch it with correct axes, place the main groups, and trace the life of a Sun-like star.',
    blocks: [
      h('The axes (where marks are lost)'),
      p('• **y-axis**: absolute magnitude, from about **+15 at the bottom** to **−10 at the top** (brighter upwards). Sometimes luminosity instead.\n• **x-axis**: temperature, **decreasing** from left to right, from about **50 000 K** to **2500 K**, on a non-linear scale. Spectral classes O to M can be shown along the top.'),
      diagram(hrSvg, 'A sketch of the HR diagram. Hot, bright stars are at the top left; cool, dim stars at the bottom right.'),
      h('The main regions'),
      table(['Group', 'Position', 'What they are'], [
        ['Main sequence', 'Diagonal band, top left to bottom right', 'Stars fusing hydrogen into helium in their cores (about 90% of stars, including the Sun)'],
        ['Giants (red giants)', 'Above the main sequence, to the right', 'Cool but very luminous, so very large'],
        ['Supergiants', 'Across the very top', 'Extremely luminous and huge'],
        ['White dwarfs', 'Bottom left', 'Hot but dim, so very small: the leftover cores of Sun-like stars']
      ]),
      tip('Use Stefan\'s law to reason: a star that is cool (right) but bright (top) must be **large**; hot (left) but dim (bottom) must be **small**.'),
      h('Evolution of a Sun-like star'),
      p('**Protostar** (contracting gas cloud heats up) → joins the **main sequence** when hydrogen fusion starts → when core hydrogen runs out, it expands and cools into a **red giant** (moves up and right) → outer layers are thrown off as a planetary nebula → the core remains as a **white dwarf** (moves down and left), which slowly cools.'),
      tryIt(mcq('las-9a', t(9), 1, 'Where on the HR diagram are white dwarfs?', ['Bottom left', 'Top right', 'Top left', 'Bottom right'], 'Hot (left) but dim (bottom).')),
      tryIt(short('las-9b', t(9), 2, 'Describe the path on the HR diagram of a star like the Sun from the main sequence to the end of its life.', ['Moves up and to the right to become a red giant', 'Throws off outer layers (planetary nebula)', 'Core moves down and to the left to become a white dwarf'], 'Main sequence → red giant (up and right) → white dwarf (down and left).')),
      mistake('Drawing temperature increasing to the right. On the HR diagram it **decreases** to the right.'),
      exam('Sketch an HR diagram. Label the axes with suitable scales, and show the positions of the main sequence, red giants and white dwarfs. Show the position of the Sun.', 4, [
        'y-axis absolute magnitude from about +15 (bottom) to −10 (top)',
        'x-axis temperature decreasing left to right, about 50 000 K to 2500 K',
        'Main sequence, giants (top right) and white dwarfs (bottom left) correctly placed',
        'Sun on the main sequence at about 5800 K and M ≈ +5'
      ])
    ],
    summary: ['y: absolute magnitude, +15 to −10 upwards; x: temperature, 50 000 → 2500 K', 'Main sequence diagonal; giants top right; white dwarfs bottom left', 'Sun-like star: main sequence → red giant → white dwarf'],
    checks: [
      mcq('lc-as9-1', t(9), 2, 'A star at the top right of the HR diagram is…', ['cool and very large', 'hot and small', 'hot and dim', 'cool and small'], 'Cool (right) yet bright (top) means a huge surface area.')
    ]
  },

  {
    id: 'l-astro-supernova', topicId: t(10), subject: 'physics', title: 'Supernovae, neutron stars and black holes', minutes: 35, mode: 'learn',
    intro: 'How massive stars die, why Type Ia supernovae revealed dark energy, and the Schwarzschild radius.',
    blocks: [
      h('Supernovae'),
      p('A **supernova** is a rapid, huge increase in absolute magnitude: a star briefly outshines its whole galaxy. In massive stars it happens when the core collapses at the end of fusion.\n**Type Ia** supernovae happen when a white dwarf in a binary system gains mass from its companion until it reaches a critical mass and explodes. Because this critical mass is always about the same, they all reach the same peak absolute magnitude, about **M = −19.3**. They are **standard candles**.'),
      p('Light curves (absolute magnitude against time) for Type Ia show a rapid rise to −19.3 then a steady, gradual decline over months.'),
      h('Dark energy'),
      p('Distant Type Ia supernovae turned out to be **dimmer** than expected for their redshift, meaning they are further away than a constantly expanding universe predicts. The expansion is **accelerating**. The unknown cause is called **dark energy**. This is still controversial and debated, which AQA likes you to mention.'),
      h('Neutron stars and black holes'),
      p('After a core-collapse supernova, the remnant may be a **neutron star**: incredibly dense (around the density of a nucleus, about 10¹⁷ kg m⁻³), made almost entirely of neutrons. If the core is massive enough, nothing can stop the collapse and it forms a **black hole**.\nA black hole\'s **event horizon** is the boundary inside which the escape velocity exceeds c, so nothing, not even light, can escape. Its radius is the **Schwarzschild radius**:'),
      f('R_s = 2GM / c²', 'Schwarzschild radius'),
      ex('Worked example', 'Calculate the Schwarzschild radius for a black hole of one solar mass (1.99 × 10³⁰ kg).',
        ['R_s = 2 × 6.67 × 10⁻¹¹ × 1.99 × 10³⁰ ÷ (3.00 × 10⁸)²', '= 2.65 × 10²⁰ ÷ 9.00 × 10¹⁶', '= 2.9 × 10³ m'], 'About 3 km'),
      p('**Supermassive black holes** (millions to billions of solar masses) are thought to exist at the centres of most galaxies.'),
      tryIt(num('las-10a', t(10), 2, 'A black hole has a Schwarzschild radius of 30 km. Find its mass in kg.', 2.0e31, 0.05e31, 'M = R_s c²/2G = 3.0 × 10⁴ × 9.0 × 10¹⁶ ÷ (2 × 6.67 × 10⁻¹¹) = 2.0 × 10³¹ kg.', 'kg')),
      stretch('Gamma-ray bursts', [
        p('Gamma-ray bursts are short, intense flashes of gamma rays from very distant galaxies, thought to come from the collapse of very massive stars (long bursts) or merging neutron stars (short bursts). AQA mentions them alongside supernovae; one sentence is enough.')
      ]),
      mistake('Saying light "can\'t escape because a black hole is dense". The precise reason is that the **escape velocity at the event horizon equals c**.'),
      exam('Explain how observations of Type Ia supernovae led to the idea of dark energy.', 4, [
        'Type Ia supernovae have the same peak absolute magnitude, so they are standard candles',
        'Measuring apparent magnitude gives their distance',
        'Distant ones were dimmer (further away) than expected from their redshift',
        'So the expansion of the universe is accelerating; dark energy is proposed as the cause (controversial)'
      ])
    ],
    summary: ['Supernova: rapid increase in absolute magnitude', 'Type Ia peak M ≈ −19.3: standard candles', 'Accelerating expansion → dark energy (debated)', 'Neutron star: nuclear density', 'Black hole event horizon: R_s = 2GM/c²'],
    checks: [
      mcq('lc-as10-1', t(10), 1, 'At the event horizon of a black hole, the escape velocity equals…', ['the speed of light', 'zero', 'the orbital speed', 'half the speed of light'], 'That is the definition of the event horizon.')
    ]
  },

  {
    id: 'l-astro-doppler', topicId: t(11), subject: 'physics', title: 'Doppler effect and redshift', minutes: 30, mode: 'learn',
    intro: 'Moving sources shift spectral lines. You will calculate radial velocities from redshift and read spectroscopic binary graphs.',
    blocks: [
      h('Redshift and blueshift'),
      p('If a source moves **away** from us, the waves we receive are stretched: wavelengths increase, which is a **redshift**. If it moves **towards** us, they are squashed: a **blueshift**. Astronomers measure the shift of known absorption lines.'),
      f('Δf/f = −Δλ/λ = v/c', 'Doppler (v ≪ c)'),
      f('z = Δλ/λ ≈ v/c', 'Redshift'),
      ex('Worked example 1', 'The hydrogen line normally at 656.3 nm is observed at 662.9 nm in a galaxy\'s spectrum. Find its recession velocity.',
        ['Δλ = 662.9 − 656.3 = 6.6 nm', 'z = 6.6 ÷ 656.3 = 0.0101', 'v = zc = 0.0101 × 3.00 × 10⁸ = 3.0 × 10⁶ m s⁻¹, moving away'], '3.0 × 10⁶ m s⁻¹ away from us'),
      h('Spectroscopic binaries'),
      p('Two stars orbiting each other may be too close to resolve. As they orbit, each moves towards then away from us, so their spectral lines **split and merge periodically**. From a graph of line shift (or velocity) against time, read the **orbital period** and the maximum orbital speed. Lines are merged when both stars move across our line of sight; maximum separation when one approaches and the other recedes.'),
      tryIt(num('las-11a', t(11), 2, 'A spectral line of wavelength 500.0 nm is observed at 499.5 nm. Find the star\'s speed, in m s⁻¹.', 3.0e5, 0.05e5, 'Δλ = −0.5 nm, so v = 0.5/500 × 3.0 × 10⁸ = 3.0 × 10⁵ m s⁻¹ towards us (blueshift).', 'm s⁻¹')),
      mistake('Using the formula for galaxies with z near 1 or above. z ≈ v/c only works when v ≪ c.'),
      exam('In a spectroscopic binary, a line splits and merges with a period of 8.0 days. Explain what causes the splitting and state the orbital period.', 3, [
        'When one star moves towards Earth its light is blueshifted; the other moves away and is redshifted',
        'So one line becomes two; they merge when both move perpendicular to the line of sight',
        'The pattern repeats each orbit; the period is the time for a full cycle (split–merge–split–merge), so check whether 8.0 days is a full or half cycle from the graph'
      ], 'Lines merge twice per orbit. Read the period carefully from the graph.')
    ],
    summary: ['Receding → redshift; approaching → blueshift', 'Δf/f = −Δλ/λ = v/c; z ≈ v/c for v ≪ c', 'Spectroscopic binaries: lines split and merge periodically'],
    checks: [
      mcq('lc-as11-1', t(11), 1, 'A redshift means the source is…', ['moving away', 'moving towards us', 'cooling', 'getting brighter'], 'Wavelengths are stretched.')
    ]
  },

  {
    id: 'l-astro-hubble', topicId: t(12), subject: 'physics', title: "Hubble's law and the Big Bang", minutes: 30, mode: 'learn',
    intro: 'Galaxies are receding with speeds proportional to distance. From that one law you get the age of the universe and the case for the Big Bang.',
    blocks: [
      h('Hubble\'s law'),
      p('Hubble found that the **recession velocity** of a galaxy is proportional to its **distance**:'),
      f('v = H₀d', "Hubble's law"),
      p('H₀ is the **Hubble constant**, about 65 to 70 km s⁻¹ Mpc⁻¹ (AQA questions give the value). The units matter: convert carefully.'),
      h('The age of the universe'),
      p('If everything started at one point and moved at constant speed, time = distance ÷ speed = d/(H₀d) = **1/H₀**. Convert H₀ to s⁻¹ first.'),
      ex('Worked example', 'Taking H₀ = 65 km s⁻¹ Mpc⁻¹, estimate the age of the universe in years.',
        ['1 Mpc = 10⁶ × 3.08 × 10¹⁶ m = 3.08 × 10²² m', 'H₀ = 65 × 10³ ÷ 3.08 × 10²² = 2.11 × 10⁻¹⁸ s⁻¹', 'Age ≈ 1/H₀ = 4.74 × 10¹⁷ s', '÷ 3.15 × 10⁷ s per year ≈ 1.5 × 10¹⁰ years'], 'About 15 billion years'),
      tryIt(num('las-12a', t(12), 2, 'A galaxy is receding at 7000 km s⁻¹. With H₀ = 70 km s⁻¹ Mpc⁻¹, how far away is it, in Mpc?', 100, 0.5, 'd = v/H₀ = 7000/70 = 100 Mpc.', 'Mpc')),
      h('Evidence for the Big Bang'),
      p('• **Expansion** (Hubble\'s law): galaxies receding, so the universe was once much smaller and denser.\n• **Cosmic microwave background (CMB)**: radiation from every direction, a black-body spectrum at about 2.7 K. It is the redshifted remnant of radiation from when the universe became transparent.\n• **Relative abundance of hydrogen and helium**: about 75% H, 25% He by mass, matching predictions of fusion in the early hot universe.'),
      mistake('Forgetting the Mpc-to-metres conversion when finding 1/H₀. Leave km in too and the age is a factor of 1000 out.'),
      exam('Describe two pieces of evidence for the Big Bang theory.', 4, [
        'Cosmic microwave background radiation observed uniformly from all directions',
        'Explained as the redshifted remnant of radiation from the early hot universe (2.7 K black body)',
        'Relative abundance of H and He (about 3:1 by mass)',
        'Matches predictions of nucleosynthesis in the early universe (or Hubble\'s law / expansion as alternative)'
      ])
    ],
    summary: ['v = H₀d', 'Age of universe ≈ 1/H₀ (convert to s⁻¹)', 'Evidence: expansion, CMB at 2.7 K, H/He abundance'],
    checks: [
      mcq('lc-as12-1', t(12), 1, 'The CMB has a black-body temperature of about…', ['2.7 K', '27 K', '270 K', '5800 K'], 'It is microwave radiation from a very cold black body.')
    ]
  },

  {
    id: 'l-astro-quasars', topicId: t(13), subject: 'physics', title: 'Quasars', minutes: 25, mode: 'learn',
    intro: 'Quasars looked like faint stars but turned out to be the most powerful objects known. Learn what they are and how their distance is found.',
    blocks: [
      h('Discovery'),
      p('Quasars were first detected as **very bright radio sources**. Optically they look like dim stars, but their spectra show **huge redshifts**, so by Hubble\'s law they are extremely **distant**. To look as bright as they do from so far away, they must have enormous power: around **10⁴⁰ W**, more than whole galaxies, and they vary on short timescales, so they are compact.'),
      h('What are they?'),
      p('A quasar is thought to be an **active galactic nucleus**: a supermassive black hole at a galaxy\'s centre, surrounded by an accretion disc of matter heating up as it spirals in, emitting vast amounts of radiation.'),
      ex('Worked example', 'A quasar has redshift z = 0.16. Taking H₀ = 65 km s⁻¹ Mpc⁻¹, estimate its distance.',
        ['v = zc = 0.16 × 3.00 × 10⁸ = 4.8 × 10⁷ m s⁻¹ = 4.8 × 10⁴ km s⁻¹', 'd = v/H₀ = 4.8 × 10⁴ ÷ 65 = 740 Mpc'], 'About 740 Mpc (2.3 × 10²⁵ m)'),
      tryIt(mcq('las-13a', t(13), 1, 'What does a quasar\'s large redshift tell us?', ['It is extremely distant', 'It is very hot', 'It is moving towards us', 'It is a nearby star'], 'Large z → large recession velocity → large distance (Hubble).')),
      mistake('Describing quasars as stars. They only look star-like; they are galactic nuclei powered by supermassive black holes.'),
      exam('Explain why quasars are believed to be very powerful objects.', 3, [
        'Large redshifts show they are very far away (Hubble\'s law)',
        'Yet they appear relatively bright',
        'So their power output must be enormous (≈ 10⁴⁰ W, more than a galaxy)'
      ])
    ],
    summary: ['Quasars: bright radio sources with huge redshifts → very distant', 'Power ≈ 10⁴⁰ W, compact', 'Active galactic nucleus: supermassive black hole with accretion disc'],
    checks: [
      mcq('lc-as13-1', t(13), 2, 'Quasars were first discovered as…', ['bright radio sources', 'X-ray flashes', 'red giants', 'gamma-ray bursts'], 'Radio telescopes found them first.')
    ]
  },

  {
    id: 'l-astro-exoplanets', topicId: t(14), subject: 'physics', title: 'Detecting exoplanets', minutes: 25, mode: 'learn',
    intro: 'Exoplanets are almost impossible to see directly. Two indirect methods do the work: radial velocity and transits.',
    blocks: [
      h('Why direct imaging is hard'),
      p('A planet is extremely dim compared with its star, and very close to it in angle, so the star\'s glare swamps it and the two are hard to resolve.'),
      h('Radial velocity (Doppler wobble)'),
      p('A planet and its star both orbit their common centre of mass, so the star **wobbles**. Its spectral lines are **periodically red- and blueshifted**. The period of the shift gives the planet\'s orbital period; the size of the shift gives the star\'s speed, and hence information about the planet\'s mass. Works best for massive planets close to their star.'),
      h('Transit method'),
      p('If a planet passes in front of its star (as seen from Earth), the star\'s brightness **dips slightly** and regularly. A **light curve** (intensity against time) shows a flat-bottomed dip:\n• the time between dips = orbital period;\n• the depth of the dip ∝ (planet radius ÷ star radius)², because it blocks that fraction of the star\'s disc.\nOnly works if the orbit is edge-on to us.'),
      ex('Worked example', 'A transit causes a 1.0% dip in a star\'s brightness. The star\'s radius is 7.0 × 10⁸ m. Estimate the planet\'s radius.',
        ['Fraction blocked = (r/R)² = 0.010', 'r/R = 0.10', 'r = 0.10 × 7.0 × 10⁸ = 7.0 × 10⁷ m'], 'About 7 × 10⁷ m (Jupiter-sized)'),
      tryIt(mcq('las-14a', t(14), 1, 'In the transit method, the time between dips gives the planet\'s…', ['orbital period', 'mass', 'temperature', 'distance from Earth'], 'One dip per orbit.')),
      mistake('Drawing a transit light curve with a sharp V-shaped dip. Real dips have sloped sides (planet entering and leaving the disc) and a flat bottom.'),
      exam('Describe the transit method of detecting an exoplanet and sketch the light curve you would expect.', 4, [
        'Planet passes between star and Earth, blocking some light',
        'Observed intensity of the star drops by a small amount',
        'Sketch: constant intensity, sloped decrease, flat minimum, sloped return',
        'Dips repeat with the planet\'s orbital period'
      ])
    ],
    summary: ['Direct imaging is hard: planet dim and close to its star', 'Radial velocity: star\'s lines periodically Doppler shifted', 'Transit: periodic small dips in brightness; depth ∝ (r/R)²'],
    checks: [
      num('lc-as14-1', t(14), 2, 'A planet with half the radius of another, transiting the same star, causes a dip how many times smaller?', 4, 0.01, 'Depth ∝ r², so (½)² = ¼: four times smaller.')
    ]
  }
]
