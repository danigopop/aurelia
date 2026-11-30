import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, mcq, mistake, num, p, prior, q, recap, short, stretch, table, tip, tryIt } from './helpers'
import { blackBody, cassegrain, exoplanetGraphs, hubbleGraph, magScale, parallax, rayleigh, redshift, refractorRays, spectralBar, windows } from './astroDiagrams'
import { extendAstro } from './physicsAstroExtra'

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

const physicsAstroBase: Lesson[] = [
  {
    id: 'l-astro-refractor', topicId: t(1), subject: 'physics', title: 'Astronomical refracting telescopes', minutes: 35, mode: 'learn',
    intro: 'The first telescope topic: two converging lenses, one ray diagram you must be able to draw, and the angular magnification formula.',
    blocks: [
      prior(
        ['What does a converging lens do to parallel rays?', 'Brings them to a focus at the principal focus, a focal length from the lens.'],
        ['Define angular size.', 'The angle an object subtends at the eye.']
      ),
      recap('Recap: converging lenses', [
        p('A converging lens brings parallel rays to a **principal focus** a distance f (the **focal length**) from the lens. Rays from a very distant object (like a star) arrive parallel. A ray through the centre of a lens is not deviated.')
      ]),
      h('The set-up'),
      p('An astronomical refractor uses two converging lenses:\n• the **objective lens**, with a long focal length fₒ, which collects light and forms a real image of the distant object at its principal focus;\n• the **eyepiece lens**, with a short focal length fₑ, which acts as a magnifying glass on that image.\nIn **normal adjustment**, the image formed by the objective is at the principal focus of **both** lenses, so the lenses are fₒ + fₑ apart and the final image is **at infinity** (relaxed viewing).'),
      h('The ray diagram (learn to draw it)'),
      diagram(refractorRays, 'Normal adjustment: parallel rays at angle α enter the objective, meet at the shared focal point, and leave the eyepiece parallel at a larger angle β. The lenses are fₒ + fₑ apart.'),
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
      exercise('Exercise', [
        q('A refracting telescope has fₒ = 1.20 m and fₑ = 40 mm, in normal adjustment.', ['M = 1.20/0.040 = 30', 'fₒ + fₑ = 1.24 m', 'β = Mα = 30 × 9.0 × 10⁻³ = 0.27 rad'], ['Find the angular magnification.', 'Find the distance between the lenses.', 'The Moon subtends 9.0 × 10⁻³ rad at the naked eye. What angle does its image subtend?']),
        q('What eyepiece focal length gives M = 50 with an objective of focal length 1.5 m?', 'fₑ = fₒ/M = 1.5/50 = 0.030 m (30 mm)'),
        q('Explain why the objective lens of a refractor should have a large diameter.', 'It collects more light (collecting power ∝ D²), so fainter objects can be seen, and it gives better resolving power (θ ≈ λ/D).', undefined, 'P')
      ]),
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
    ],
    quiz: [
      mcq('lq-ar-1', t(1), 1, 'In normal adjustment the final image is formed…', ['at infinity', 'at the eyepiece', 'at the objective\'s focal point', 'at the near point'], 'Rays leave the eyepiece parallel.'),
      num('lq-ar-2', t(1), 1, 'Find M for fₒ = 900 mm, fₑ = 25 mm.', 36, 0.01, 'M = 900/25.'),
      mcq('lq-ar-3', t(1), 2, 'Angular magnification is defined as…', ['angle subtended by the image at the eye ÷ angle subtended by the object at the unaided eye', 'image height ÷ object height', 'fₑ/fₒ', 'objective diameter ÷ eyepiece diameter'], 'M = β/α.')
    ]
  },

  {
    id: 'l-astro-reflector', topicId: t(2), subject: 'physics', title: 'Reflecting telescopes and aberrations', minutes: 30, mode: 'learn',
    intro: 'Why all big research telescopes use mirrors: the Cassegrain design, chromatic and spherical aberration, and a clear comparison of refractors and reflectors.',
    blocks: [
      prior(
        ['What is the law of reflection?', 'The angle of incidence equals the angle of reflection.'],
        ['Why does white light split into colours in a prism?', 'Different wavelengths have different refractive indices, so they refract by different amounts (dispersion).']
      ),
      h('The Cassegrain arrangement'),
      diagram(cassegrain, 'Cassegrain reflector: a concave parabolic primary mirror reflects light to a small convex secondary, which sends it back through a hole in the primary to the eyepiece or camera.'),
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
      exercise('Exercise', [
        q('Explain why reflecting telescopes do not suffer from chromatic aberration.', 'Reflection does not depend on wavelength, so all colours are reflected to the same focus. (Chromatic aberration comes from dispersion in lenses.)'),
        q('How is spherical aberration avoided in a reflecting telescope?', 'Use a parabolic (not spherical) primary mirror, so all parallel rays meet at one focus.'),
        q('Give three reasons why all large research telescopes are reflectors.', ['Mirrors can be supported from behind; large lenses sag under their own weight and distort', 'No chromatic aberration', 'Only one surface needs to be precisely shaped; lenses must be flawless all the way through and absorb some light'], undefined, 'E'),
        q('Compare the collecting power of an 8.0 m mirror with a 2.0 m mirror.', 'Collecting power ∝ D², so (8.0/2.0)² = 16 times greater.', undefined, 'P')
      ]),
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
    ],
    quiz: [
      mcq('lq-rf-1', t(2), 1, 'The secondary mirror in a Cassegrain telescope is…', ['convex', 'concave', 'flat', 'parabolic and concave'], 'A small convex mirror sends the light back through the primary.'),
      mcq('lq-rf-2', t(2), 2, 'One disadvantage of the Cassegrain design is…', ['the secondary mirror blocks some light and causes diffraction', 'chromatic aberration', 'the tube must be very long', 'it cannot use a CCD'], 'The secondary sits in the light path.'),
      mcq('lq-rf-3', t(2), 2, 'Chromatic aberration produces…', ['coloured fringes around images', 'a dimmer image', 'a magnified image', 'an inverted image'], 'Different colours focus at different points.')
    ]
  },

  {
    id: 'l-astro-nonoptical', topicId: t(3), subject: 'physics', title: 'Radio, infrared, UV and X-ray telescopes', minutes: 30, mode: 'learn',
    intro: 'Different wavelengths reveal different objects, but the atmosphere blocks many of them. This lesson covers where each kind of telescope goes and how they compare in resolving and collecting power.',
    blocks: [
      prior(
        ['List the EM spectrum from longest to shortest wavelength.', 'Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.'],
        ['What limits the resolving power of a telescope?', 'Diffraction: θ ≈ λ/D.']
      ),
      h('Why use other wavelengths?'),
      diagram(windows, 'The atmosphere lets through visible light and radio waves (the two atmospheric windows), plus a little infrared. X-ray, UV and most infrared telescopes have to go into space.'),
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
      exercise('Exercise', [
        q('Find the minimum angular resolution of:', ['θ = 0.21/100 = 2.1 × 10⁻³ rad', 'θ = 550 × 10⁻⁹ / 0.10 = 5.5 × 10⁻⁶ rad'], ['a 100 m radio dish observing at 21 cm', 'a 10 cm optical telescope at 550 nm']),
        q('What diameter of radio dish would match the resolution of the 10 cm optical telescope at 21 cm wavelength? How do astronomers achieve this in practice?', 'D = λ/θ = 0.21/5.5 × 10⁻⁶ ≈ 38 km. They link many dishes over large distances (interferometry) to act like one huge dish.', undefined, 'P'),
        q('State which telescopes must be placed in space, and why. [3]', ['X-ray and gamma-ray telescopes: absorbed by the atmosphere', 'UV: absorbed (by ozone)', 'Most infrared: absorbed by water vapour/CO₂, and the warm atmosphere emits IR itself'], undefined, 'E')
      ]),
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
    ],
    quiz: [
      mcq('lq-no-1', t(3), 1, 'Which telescope must be in space?', ['X-ray', 'radio', 'optical', 'all of them'], 'X-rays are absorbed by the atmosphere.'),
      mcq('lq-no-2', t(3), 2, 'Radio telescopes need very large dishes mainly because…', ['radio wavelengths are long, so resolution θ ≈ λ/D is poor otherwise', 'radio waves are weak only near Earth', 'radio waves can\'t be reflected', 'the atmosphere absorbs radio waves'], 'Longer λ needs bigger D for the same θ.'),
      mcq('lq-no-3', t(3), 2, 'X-ray telescopes use mirrors at grazing incidence because…', ['X-rays would pass straight through a normal mirror', 'X-rays are too slow', 'the mirrors are cheaper', 'it reduces chromatic aberration'], 'X-rays only reflect at very shallow angles.')
    ]
  },

  {
    id: 'l-astro-diameter', topicId: t(4), subject: 'physics', title: 'Resolving power, collecting power and CCDs', minutes: 30, mode: 'learn',
    intro: 'Bigger telescopes see finer detail and fainter objects. You will use the Rayleigh criterion and collecting power, and compare CCDs with the eye.',
    blocks: [
      prior(
        ['Write the condition for the first diffraction minimum for a single slit (approximately).', 'sin θ ≈ λ/b, so θ ≈ λ/b for small angles.'],
        ['How does the area of a circle depend on its diameter?', 'A = πD²/4, so A ∝ D².']
      ),
      h('Resolving power: the Rayleigh criterion'),
      diagram(rayleigh, 'Two point sources are just resolved when the central maximum of one diffraction pattern lies on the first minimum of the other.'),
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
      exercise('Exercise', [
        q('The Hubble Space Telescope has a 2.4 m mirror. For light of 500 nm:', ['θ = λ/D = 2.1 × 10⁻⁷ rad', 'No: 1.0 × 10⁻⁷ rad is smaller than 2.1 × 10⁻⁷ rad', 's = θd = 2.1 × 10⁻⁷ × 3.84 × 10⁸ ≈ 80 m'], ['find its minimum angular resolution', 'could it resolve two stars 1.0 × 10⁻⁷ rad apart?', 'what is the smallest separation it could resolve on the Moon (3.84 × 10⁸ m away)?']),
        q('Compare a CCD with the human eye for astronomy in terms of quantum efficiency, spectral range and convenience. [4]', ['CCD quantum efficiency ≈ 80%; eye ≈ 1–4%: CCD detects far fainter objects', 'CCD responds from IR to UV; eye only visible', 'CCD images can be stored, processed and taken over long exposures; eye can\'t accumulate light for long', 'CCD resolution limited by pixel size; eye by spacing of rods/cones'], undefined, 'E'),
        q('Telescope A has twice the diameter of telescope B. State how A compares with B for collecting power and resolving power.', 'Collecting power 4 times greater (∝ D²); minimum resolvable angle halved, i.e. twice the resolving power (θ ∝ 1/D).', undefined, 'P')
      ]),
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
    ],
    quiz: [
      num('lq-di-1', t(4), 2, 'Find θ (in µrad) for a 0.50 m telescope at 600 nm.', 1.2, 0.01, 'θ = 600 × 10⁻⁹ / 0.50 = 1.2 × 10⁻⁶ rad.', 'µrad'),
      mcq('lq-di-2', t(4), 1, 'Quantum efficiency is…', ['the percentage of incident photons that produce a signal', 'the number of pixels', 'the wavelength range', 'the exposure time'], 'CCDs ≈ 80%.'),
      mcq('lq-di-3', t(4), 2, 'Doubling a mirror\'s diameter makes its collecting power…', ['4 times bigger', 'twice as big', 'half', 'unchanged'], '∝ D².')
    ]
  },

  {
    id: 'l-astro-apparentmag', topicId: t(5), subject: 'physics', title: 'Apparent magnitude', minutes: 25, mode: 'learn',
    intro: 'How bright a star looks from Earth: the Hipparcos scale, why it runs backwards, and the factor of 2.51.',
    blocks: [
      prior(
        ['What is 2.51⁵ approximately?', '100.'],
        ['What does log₁₀(100) equal?', '2.']
      ),
      h('The Hipparcos scale'),
      diagram(magScale, 'The magnitude scale runs backwards: brighter objects have smaller (even negative) magnitudes. Each step of 1 is a brightness factor of 2.51.'),
      p('Hipparcos ranked stars from **1** (brightest he could see) to **6** (faintest visible to the naked eye). The **apparent magnitude m** describes how bright an object appears from Earth, which depends on its power and its distance.\n• **Lower** (even negative) = **brighter**. Sirius is −1.46; the Sun is −26.7.\n• The scale is logarithmic: the eye responds logarithmically to intensity.'),
      h('The factor of 2.51'),
      p('A difference of **5 magnitudes** corresponds to an intensity ratio of exactly **100**. So 1 magnitude is a factor of 100^(1/5) ≈ **2.51**.'),
      f('I₂ / I₁ = 2.51^(m₁ − m₂)', 'Intensity ratio'),
      ex('Worked example', 'How many times brighter does Sirius (m = −1.46) appear than a star of magnitude 4.54?',
        ['Magnitude difference = 4.54 − (−1.46) = 6.00', 'Ratio = 2.51⁶ ≈ 250'], 'Sirius appears about 250 times brighter.'),
      tryIt(num('las-5a', t(5), 2, 'Star A has m = 2.0 and star B has m = 7.0. How many times more intense is A\'s light at Earth?', 100, 1, 'Difference of 5 magnitudes = factor of 100.')),
      mistake('Getting the direction wrong: the star with the **smaller** magnitude number is the brighter one.'),
      exercise('Exercise', [
        q('How many times brighter is:', ['2.51⁵ = 100 times', '2.51³ ≈ 16 times', '2.51^1.5 ≈ 4 times'], ['a star of magnitude 2 than one of magnitude 7', 'a star of magnitude 1 than one of magnitude 4', 'a star of magnitude 0.5 than one of magnitude 2.0']),
        q('A star appears 40 times brighter than a star of magnitude 6.0. Find its apparent magnitude.', 'Δm = 2.5 log₁₀ 40 = 4.0, so m = 6.0 − 4.0 = 2.0', undefined, 'P'),
        q('Explain why apparent magnitude alone does not tell you which of two stars is more luminous.', 'Apparent magnitude depends on distance as well as luminosity: a nearby dim star can look brighter than a distant luminous one.')
      ]),
      exam('Explain what is meant by the apparent magnitude of a star, and why a star of magnitude 1 is described as 100 times brighter than a star of magnitude 6.', 3, [
        'Apparent magnitude is a measure of how bright a star appears from Earth',
        'Depends on luminosity/power and distance',
        'The scale is logarithmic: a difference of 5 magnitudes is defined as a factor of 100 in intensity'
      ])
    ],
    summary: ['m = brightness as seen from Earth', 'Lower m = brighter; can be negative', '5 magnitudes = ×100; 1 magnitude = ×2.51', 'I₂/I₁ = 2.51^(m₁ − m₂)'],
    checks: [
      mcq('lc-as5-1', t(5), 1, 'Which star appears brightest?', ['m = −0.5', 'm = 0', 'm = 1.2', 'm = 6'], 'The lowest value is brightest.')
    ],
    quiz: [
      mcq('lq-am-1', t(5), 1, 'Which star appears brightest?', ['m = −1.5', 'm = 0', 'm = 1.0', 'm = 6.0'], 'Smaller (more negative) magnitude = brighter.'),
      num('lq-am-2', t(5), 2, 'Two stars differ by 10 magnitudes. Find the brightness ratio.', 10000, 1, '100² = 10 000.'),
      mcq('lq-am-3', t(5), 1, 'The faintest stars visible to the naked eye have magnitude about…', ['+6', '0', '−6', '+20'], 'Hipparcos put the faintest at 6.')
    ]
  },

  {
    id: 'l-astro-absmag', topicId: t(6), subject: 'physics', title: 'Absolute magnitude and distance', minutes: 35, mode: 'learn',
    intro: 'To compare stars fairly we imagine them all at 10 parsecs. This lesson defines the parsec and light-year and uses m − M = 5 log(d/10).',
    blocks: [
      prior(
        ['What is 1 AU?', 'The mean Earth–Sun distance, 1.50 × 10¹¹ m.'],
        ['Rearrange m − M = 5 log(d/10) for d.', 'd = 10 × 10^((m − M)/5) parsecs.']
      ),
      h('Units of distance'),
      diagram(parallax, 'Parallax: as the Earth orbits, a near star appears to move against distant stars. If the angle θ (half the total shift) is 1 arcsecond, the star is 1 parsec away.'),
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
      exercise('Exercise', [
        q('Calculate:', ['M = 3.0 − 5 log(40/10) = 0.0', 'd = 10 × 10^((8 + 2)/5) = 1000 pc', 'd = 1/0.020 = 50 pc', '50 pc = 50 × 3.08 × 10¹⁶ / 9.46 × 10¹⁵ = 163 ly'], ['the absolute magnitude of a star 40 pc away with m = 3.0', 'the distance to a star with M = −2.0 and m = 8.0', 'the distance to a star with a parallax angle of 0.020 arcseconds', 'that distance in light-years']),
        q('Explain why a star with a large negative absolute magnitude must be very luminous.', 'Absolute magnitude is how bright it would look from 10 pc; a large negative value means it would look extremely bright from that standard distance, so it emits a lot of power.'),
        q('A Cepheid (or Type Ia supernova) of known absolute magnitude is seen with m = 22. If M = −19, how far away is it?', 'd = 10 × 10^((22 + 19)/5) = 10 × 10^8.2 = 1.6 × 10⁹ pc', undefined, 'P')
      ]),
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
    ],
    quiz: [
      num('lq-ab-1', t(6), 1, 'Find the distance in pc for a parallax angle of 0.25 arcseconds.', 4, 0.01, 'd = 1/0.25.', 'pc'),
      mcq('lq-ab-2', t(6), 1, 'Absolute magnitude is the apparent magnitude a star would have at…', ['10 parsecs', '1 parsec', '1 light-year', '1 AU'], 'The standard distance.'),
      mcq('lq-ab-3', t(6), 2, 'If m − M = 0, the star is…', ['10 pc away', '1 pc away', 'at infinity', '100 pc away'], '5 log(d/10) = 0 → d = 10 pc.')
    ]
  },

  {
    id: 'l-astro-blackbody', topicId: t(7), subject: 'physics', title: 'Black-body radiation: Wien and Stefan', minutes: 40, mode: 'learn',
    intro: 'Stars behave almost like black bodies. Two laws let you read a star\'s temperature from its colour and work out its size from its power.',
    blocks: [
      prior(
        ['What is the surface area of a sphere?', '4πr².'],
        ['Which is hotter: a red-hot or a blue-white object?', 'Blue-white.']
      ),
      h('Black bodies'),
      diagram(blackBody, 'Black-body curves for three temperatures. The hotter body peaks at a shorter wavelength and its total power (area under the curve) is much greater.'),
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
      exercise('Exercise', [
        q('Calculate:', ['λmax = 2.9 × 10⁻³ / 5800 = 5.0 × 10⁻⁷ m (500 nm)', 'T = 2.9 × 10⁻³ / 290 × 10⁻⁹ = 1.0 × 10⁴ K', 'P = 4π(7.0 × 10⁸)² × 5.67 × 10⁻⁸ × 5800⁴ = 4.0 × 10²⁶ W'], ['the peak wavelength for the Sun (5800 K)', 'the temperature of a star whose spectrum peaks at 290 nm', 'the power output of a star with radius 7.0 × 10⁸ m and temperature 5800 K']),
        q('Star X has twice the radius of star Y and half its surface temperature. Find the ratio of their power outputs.', 'P ∝ r²T⁴: (2)² × (½)⁴ = 4/16 = ¼, so X emits a quarter of Y\'s power', undefined, 'P'),
        q('A red giant and a white dwarf have the same luminosity. Explain which is larger. [2]', ['The red giant is cooler (red)', 'Same P with smaller T needs a much bigger area, since P = σAT⁴: the red giant is larger'], undefined, 'E')
      ]),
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
    ],
    quiz: [
      mcq('lq-bb-1', t(7), 1, 'Wien\'s law relates…', ['peak wavelength and temperature', 'power and temperature', 'luminosity and distance', 'magnitude and distance'], 'λmax T = 2.9 × 10⁻³ m K.'),
      mcq('lq-bb-2', t(7), 2, 'Doubling a star\'s temperature at fixed radius multiplies its power by…', ['16', '4', '2', '8'], 'P ∝ T⁴.'),
      num('lq-bb-3', t(7), 2, 'Find T (K) for a peak at 725 nm.', 4000, 10, 'T = 2.9 × 10⁻³ / 725 × 10⁻⁹.', 'K')
    ]
  },

  {
    id: 'l-astro-spectral', topicId: t(8), subject: 'physics', title: 'Stellar spectral classes', minutes: 30, mode: 'learn',
    intro: 'Absorption lines in a star\'s spectrum reveal its temperature. Learn the OBAFGKM sequence and why hydrogen Balmer lines are strongest in A stars.',
    blocks: [
      prior(
        ['How is an absorption spectrum produced?', 'Cooler gas in front of a hot source absorbs photons at specific wavelengths, leaving dark lines.'],
        ['What is the Balmer series?', 'Hydrogen transitions to or from the n = 2 level; visible lines.']
      ),
      h('Absorption spectra'),
      p('Light from a star\'s hot interior passes through cooler outer layers. Atoms there absorb photons of particular energies, leaving dark **absorption lines** at characteristic wavelengths. Which lines appear depends on temperature, because temperature decides which energy levels are occupied and which atoms are ionised.'),
      h('The classes'),
      diagram(spectralBar, 'The OBAFGKM sequence, from hottest to coolest, with the main absorption lines seen in each class.'),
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
      exercise('Exercise', [
        q('Put these classes in order of increasing temperature: G, B, M, A, K, O, F.', 'M, K, G, F, A, B, O'),
        q('Explain why hydrogen Balmer lines are strongest in A-class stars and weak in O and M stars. [3]', ['Balmer absorption needs electrons in the n = 2 level', 'In A stars (~10 000 K) many hydrogen atoms are excited to n = 2', 'In O stars most hydrogen is ionised; in M stars most electrons are in n = 1 (too cool to excite)'], undefined, 'E'),
        q('State the class and colour of a star whose spectrum shows strong TiO bands.', 'M class: red (coolest, < 3500 K).', undefined, 'P')
      ]),
      exam('Explain why the hydrogen Balmer absorption lines are strongest in the spectra of A-type stars.', 3, [
        'Balmer lines involve absorption by electrons in the n = 2 level',
        'In cooler stars most electrons are in n = 1 (ground state)',
        'In hotter stars hydrogen is mostly ionised; A stars have the most hydrogen with electrons in n = 2'
      ])
    ],
    summary: ['O B A F G K M: hottest (blue) to coolest (red)', 'Absorption lines depend on temperature', 'Balmer lines need electrons in n = 2, strongest in A stars'],
    checks: [
      mcq('lc-as8-1', t(8), 1, 'The Sun is a G-type star. Its temperature range is…', ['5000–6000 K', '7500–11 000 K', '< 3500 K', '25 000–50 000 K'], 'G stars are yellow-white, 5000–6000 K.')
    ],
    quiz: [
      mcq('lq-sp-1', t(8), 1, 'Which spectral class is hottest?', ['O', 'A', 'G', 'M'], 'Oh Be A Fine Girl/Guy Kiss Me: hottest first.'),
      mcq('lq-sp-2', t(8), 1, 'The Sun is in spectral class…', ['G', 'A', 'K', 'O'], 'About 5800 K.'),
      mcq('lq-sp-3', t(8), 2, 'Molecular bands such as TiO appear only in cool stars because…', ['molecules would break apart at higher temperatures', 'only cool stars contain titanium', 'hot stars have no atmosphere', 'TiO absorbs only red light'], 'Molecules survive only in cool atmospheres.')
    ]
  },

  {
    id: 'l-astro-hr', topicId: t(9), subject: 'physics', title: 'The Hertzsprung–Russell diagram', minutes: 35, mode: 'learn',
    intro: 'One graph that organises every star. You need to sketch it with correct axes, place the main groups, and trace the life of a Sun-like star.',
    blocks: [
      prior(
        ['What is luminosity?', 'The total power output of a star, in W.'],
        ['Which way does temperature run on an HR diagram?', 'Decreasing from left to right (hot on the left).']
      ),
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
      exercise('Exercise', [
        q('On an HR diagram, state where you would find: (a) the Sun, (b) red giants, (c) white dwarfs.', ['On the main sequence, near the middle (M ≈ +5, 5800 K)', 'Top right: cool but luminous', 'Bottom left: hot but dim']),
        q('Explain why white dwarfs are hot but have low luminosity.', 'They are very small, so although σT⁴ is large, the area 4πr² is tiny and P = σAT⁴ is small.'),
        q('Describe the evolution of a Sun-like star from the main sequence to the end of its life, referring to its path on the HR diagram. [6]', ['Main sequence: fusing hydrogen to helium in the core; stable', 'Core hydrogen runs out; core contracts and heats; shell burning', 'Outer layers expand and cool: red giant (moves up and to the right)', 'Helium fusion in core', 'Outer layers lost as a planetary nebula', 'Core remains as a white dwarf (bottom left), slowly cooling'], undefined, 'E')
      ]),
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
    ],
    quiz: [
      mcq('lq-hr-1', t(9), 1, 'The y-axis of the HR diagram is…', ['luminosity or absolute magnitude', 'apparent magnitude', 'distance', 'mass'], 'It must be an intrinsic property.'),
      mcq('lq-hr-2', t(9), 2, 'A star in the top-left of the HR diagram is…', ['hot and luminous', 'cool and luminous', 'hot and dim', 'cool and dim'], 'Hot on the left, bright at the top.'),
      mcq('lq-hr-3', t(9), 2, 'A Sun-like star ends as…', ['a white dwarf', 'a neutron star', 'a black hole', 'a red supergiant'], 'Not massive enough for a supernova.')
    ]
  },

  {
    id: 'l-astro-supernova', topicId: t(10), subject: 'physics', title: 'Supernovae, neutron stars and black holes', minutes: 35, mode: 'learn',
    intro: 'How massive stars die, why Type Ia supernovae revealed dark energy, and the Schwarzschild radius.',
    blocks: [
      prior(
        ['What is escape velocity?', 'The minimum speed needed to escape a body\'s gravitational field: v = √(2GM/r).'],
        ['What is a standard candle?', 'An object of known luminosity (absolute magnitude), used to find distance.']
      ),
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
      exercise('Exercise', [
        q('Find the Schwarzschild radius of a black hole of 10 solar masses (M☉ = 1.99 × 10³⁰ kg).', 'Rs = 2GM/c² = 2 × 6.67 × 10⁻¹¹ × 1.99 × 10³¹ / (3.00 × 10⁸)² = 2.9 × 10⁴ m (about 30 km)'),
        q('A Type Ia supernova (M = −19.3) is observed with peak apparent magnitude m = 19.3. Find its distance in Mpc.', 'd = 10 × 10^((19.3 + 19.3)/5) pc = 5.2 × 10⁸ pc ≈ 520 Mpc', undefined, 'P'),
        q('Explain how observations of Type Ia supernovae led to the idea of dark energy. [3]', ['Type Ia supernovae have a known peak absolute magnitude, so they are standard candles', 'Distant ones appeared fainter (further away) than expected from their redshift', 'So the expansion of the universe is accelerating; dark energy is proposed to explain this'], undefined, 'E')
      ]),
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
    ],
    quiz: [
      mcq('lq-sn-1', t(10), 1, 'Type Ia supernovae are useful because they…', ['all reach about the same peak absolute magnitude', 'are very close to Earth', 'emit only X-rays', 'last for years'], 'Standard candles.'),
      num('lq-sn-2', t(10), 2, 'Find the Schwarzschild radius (in km) of a 3.0 solar-mass black hole.', 8.85, 0.1, 'Rs = 2GM/c² = 8.8 × 10³ m.', 'km'),
      mcq('lq-sn-3', t(10), 2, 'A neutron star is formed when…', ['the core of a massive star collapses in a supernova', 'a white dwarf cools', 'a red giant loses its outer layers', 'two planets collide'], 'Electrons and protons combine to form neutrons.')
    ]
  },

  {
    id: 'l-astro-doppler', topicId: t(11), subject: 'physics', title: 'Doppler effect and redshift', minutes: 30, mode: 'learn',
    intro: 'Moving sources shift spectral lines. You will calculate radial velocities from redshift and read spectroscopic binary graphs.',
    blocks: [
      prior(
        ['Give the Doppler equation for small speeds.', 'Δf/f = v/c and Δλ/λ = −v/c (z = −v/c, with receding positive redshift).'],
        ['What happens to the pitch of a siren moving away from you?', 'It falls: the wavelength is stretched.']
      ),
      h('Redshift and blueshift'),
      diagram(redshift, 'The same absorption lines appear in a galaxy\'s spectrum, all shifted towards the red. The size of the shift gives the speed of recession.'),
      p('If a source moves **away** from us, the waves we receive are stretched: wavelengths increase, which is a **redshift**. If it moves **towards** us, they are squashed: a **blueshift**. Astronomers measure the shift of known absorption lines.'),
      f('Δf/f = −Δλ/λ = v/c', 'Doppler (v ≪ c)'),
      f('z = Δλ/λ ≈ v/c', 'Redshift'),
      ex('Worked example 1', 'The hydrogen line normally at 656.3 nm is observed at 662.9 nm in a galaxy\'s spectrum. Find its recession velocity.',
        ['Δλ = 662.9 − 656.3 = 6.6 nm', 'z = 6.6 ÷ 656.3 = 0.0101', 'v = zc = 0.0101 × 3.00 × 10⁸ = 3.0 × 10⁶ m s⁻¹, moving away'], '3.0 × 10⁶ m s⁻¹ away from us'),
      h('Spectroscopic binaries'),
      p('Two stars orbiting each other may be too close to resolve. As they orbit, each moves towards then away from us, so their spectral lines **split and merge periodically**. From a graph of line shift (or velocity) against time, read the **orbital period** and the maximum orbital speed. Lines are merged when both stars move across our line of sight; maximum separation when one approaches and the other recedes.'),
      tryIt(num('las-11a', t(11), 2, 'A spectral line of wavelength 500.0 nm is observed at 499.5 nm. Find the star\'s speed, in m s⁻¹.', 3.0e5, 0.05e5, 'Δλ = −0.5 nm, so v = 0.5/500 × 3.0 × 10⁸ = 3.0 × 10⁵ m s⁻¹ towards us (blueshift).', 'm s⁻¹')),
      mistake('Using the formula for galaxies with z near 1 or above. z ≈ v/c only works when v ≪ c.'),
      exercise('Exercise', [
        q('The Hα line (lab wavelength 656.3 nm) is observed at 662.9 nm in a galaxy.', ['z = 6.6/656.3 = 0.010 (redshift, so receding)', 'v = zc = 3.0 × 10⁶ m s⁻¹ away from us'], ['Find z.', 'Find the recession speed.']),
        q('In a spectroscopic binary, the Hα line shifts by up to ±0.020 nm. Find the maximum line-of-sight speed of the star.', 'v = (Δλ/λ)c = (0.020/656.3) × 3.0 × 10⁸ = 9.1 × 10³ m s⁻¹', undefined, 'P'),
        q('Explain how a spectroscopic binary is identified from its spectrum. [3]', ['The two stars orbit their common centre of mass', 'Each star alternately moves towards and away from us, so its lines are alternately blue- and redshifted', 'Lines split and merge periodically; the period of this cycle is the orbital period'], undefined, 'E')
      ]),
      exam('In a spectroscopic binary, a line splits and merges with a period of 8.0 days. Explain what causes the splitting and state the orbital period.', 3, [
        'When one star moves towards Earth its light is blueshifted; the other moves away and is redshifted',
        'So one line becomes two; they merge when both move perpendicular to the line of sight',
        'The pattern repeats each orbit; the period is the time for a full cycle (split–merge–split–merge), so check whether 8.0 days is a full or half cycle from the graph'
      ], 'Lines merge twice per orbit. Read the period carefully from the graph.')
    ],
    summary: ['Receding → redshift; approaching → blueshift', 'Δf/f = −Δλ/λ = v/c; z ≈ v/c for v ≪ c', 'Spectroscopic binaries: lines split and merge periodically'],
    checks: [
      mcq('lc-as11-1', t(11), 1, 'A redshift means the source is…', ['moving away', 'moving towards us', 'cooling', 'getting brighter'], 'Wavelengths are stretched.')
    ],
    quiz: [
      mcq('lq-dp-1', t(11), 1, 'A redshift means the source is…', ['moving away', 'moving towards us', 'hotter', 'larger'], 'Wavelengths are stretched.'),
      num('lq-dp-2', t(11), 2, 'Find v (km s⁻¹) for z = 0.050.', 15000, 50, 'v = zc = 1.5 × 10⁴ km s⁻¹.', 'km s⁻¹'),
      mcq('lq-dp-3', t(11), 2, 'The Doppler formula z = v/c is only valid when…', ['v is much less than c', 'the source is a star', 'the light is visible', 'z is negative'], 'It is a low-speed approximation.')
    ]
  },

  {
    id: 'l-astro-hubble', topicId: t(12), subject: 'physics', title: "Hubble's law and the Big Bang", minutes: 30, mode: 'learn',
    intro: 'Galaxies are receding with speeds proportional to distance. From that one law you get the age of the universe and the case for the Big Bang.',
    blocks: [
      prior(
        ['What is a megaparsec?', '10⁶ pc = 3.08 × 10²² m.'],
        ['What is the gradient of a straight-line graph of v against d?', 'v/d, which is H₀.']
      ),
      h('Hubble\'s law'),
      diagram(hubbleGraph, 'Recession velocity against distance for galaxies. The best-fit line through the origin has gradient H₀.'),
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
      exercise('Exercise', [
        q('Take H₀ = 70 km s⁻¹ Mpc⁻¹.', ['d = v/H₀ = 7000/70 = 100 Mpc', 'H₀ = 70 × 10³ / 3.086 × 10²² = 2.3 × 10⁻¹⁸ s⁻¹', 'Age ≈ 1/H₀ = 4.4 × 10¹⁷ s ≈ 1.4 × 10¹⁰ years'], ['Find the distance of a galaxy receding at 7000 km s⁻¹.', 'Convert H₀ into s⁻¹.', 'Estimate the age of the universe in years.']),
        q('State three pieces of evidence for the Big Bang. [3]', ['Galaxies are receding with speeds ∝ distance (Hubble\'s law): expansion from a hot dense state', 'Cosmic microwave background radiation, a 2.7 K black-body spectrum from all directions', 'The relative abundance of hydrogen and helium (about 3:1 by mass) matches Big Bang predictions'], undefined, 'E'),
        q('Explain why 1/H₀ is only an estimate of the age of the universe.', 'It assumes the expansion rate has always been constant; in reality it slowed (gravity) and is now accelerating (dark energy), and H₀ itself is uncertain.', undefined, 'P')
      ]),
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
    ],
    quiz: [
      mcq('lq-hb-1', t(12), 1, 'Hubble\'s law states that…', ['recession speed is proportional to distance', 'all galaxies are approaching', 'brightness is proportional to distance', 'redshift is constant'], 'v = H₀d.'),
      mcq('lq-hb-2', t(12), 2, 'A bigger value of H₀ would mean the universe is…', ['younger', 'older', 'the same age', 'not expanding'], 'Age ≈ 1/H₀.'),
      mcq('lq-hb-3', t(12), 2, 'The cosmic microwave background is evidence for the Big Bang because…', ['it is the redshifted radiation from the early hot universe', 'it comes from the Sun', 'it is produced by quasars', 'it shows galaxies are approaching'], 'Black-body at 2.7 K from every direction.')
    ]
  },

  {
    id: 'l-astro-quasars', topicId: t(13), subject: 'physics', title: 'Quasars', minutes: 25, mode: 'learn',
    intro: 'Quasars looked like faint stars but turned out to be the most powerful objects known. Learn what they are and how their distance is found.',
    blocks: [
      prior(
        ['How is distance found from redshift?', 'z gives v = zc, and Hubble\'s law gives d = v/H₀.'],
        ['What is meant by the luminosity of a source?', 'Its total power output.']
      ),
      h('Discovery'),
      p('Quasars were first detected as **very bright radio sources**. Optically they look like dim stars, but their spectra show **huge redshifts**, so by Hubble\'s law they are extremely **distant**. To look as bright as they do from so far away, they must have enormous power: around **10⁴⁰ W**, more than whole galaxies, and they vary on short timescales, so they are compact.'),
      h('What are they?'),
      p('A quasar is thought to be an **active galactic nucleus**: a supermassive black hole at a galaxy\'s centre, surrounded by an accretion disc of matter heating up as it spirals in, emitting vast amounts of radiation.'),
      ex('Worked example', 'A quasar has redshift z = 0.16. Taking H₀ = 65 km s⁻¹ Mpc⁻¹, estimate its distance.',
        ['v = zc = 0.16 × 3.00 × 10⁸ = 4.8 × 10⁷ m s⁻¹ = 4.8 × 10⁴ km s⁻¹', 'd = v/H₀ = 4.8 × 10⁴ ÷ 65 = 740 Mpc'], 'About 740 Mpc (2.3 × 10²⁵ m)'),
      tryIt(mcq('las-13a', t(13), 1, 'What does a quasar\'s large redshift tell us?', ['It is extremely distant', 'It is very hot', 'It is moving towards us', 'It is a nearby star'], 'Large z → large recession velocity → large distance (Hubble).')),
      mistake('Describing quasars as stars. They only look star-like; they are galactic nuclei powered by supermassive black holes.'),
      exercise('Exercise', [
        q('The quasar 3C 273 has z = 0.16. Taking H₀ = 70 km s⁻¹ Mpc⁻¹, estimate its distance.', 'v = 0.16 × 3.0 × 10⁵ = 4.8 × 10⁴ km s⁻¹; d = v/H₀ ≈ 690 Mpc'),
        q('Explain why quasars are thought to be very small, despite their huge luminosity.', 'Their brightness varies over days or hours. A source can\'t vary faster than light can cross it, so it must be only light-days across.', undefined, 'P'),
        q('Describe what quasars are thought to be, and the evidence that they are very distant. [3]', ['Active nuclei of distant galaxies, powered by supermassive black holes accreting matter', 'They have very large redshifts', 'so by Hubble\'s law they are very far away, which means their luminosity must be enormous'], undefined, 'E')
      ]),
      exam('Explain why quasars are believed to be very powerful objects.', 3, [
        'Large redshifts show they are very far away (Hubble\'s law)',
        'Yet they appear relatively bright',
        'So their power output must be enormous (≈ 10⁴⁰ W, more than a galaxy)'
      ])
    ],
    summary: ['Quasars: bright radio sources with huge redshifts → very distant', 'Power ≈ 10⁴⁰ W, compact', 'Active galactic nucleus: supermassive black hole with accretion disc'],
    checks: [
      mcq('lc-as13-1', t(13), 2, 'Quasars were first discovered as…', ['bright radio sources', 'X-ray flashes', 'red giants', 'gamma-ray bursts'], 'Radio telescopes found them first.')
    ],
    quiz: [
      mcq('lq-qs-1', t(13), 1, 'Quasars were first discovered as…', ['strong radio sources', 'X-ray flashes', 'dark patches in the sky', 'planets'], 'They were first found by radio astronomy.'),
      mcq('lq-qs-2', t(13), 2, 'A quasar\'s energy is thought to come from…', ['matter falling into a supermassive black hole', 'nuclear fusion in one giant star', 'a supernova', 'antimatter'], 'Accretion releases enormous power.'),
      mcq('lq-qs-3', t(13), 2, 'Large redshifts tell us quasars are…', ['very distant', 'very close', 'very cold', 'moving towards us'], 'Hubble\'s law.')
    ]
  },

  {
    id: 'l-astro-exoplanets', topicId: t(14), subject: 'physics', title: 'Detecting exoplanets', minutes: 25, mode: 'learn',
    intro: 'Exoplanets are almost impossible to see directly. Two indirect methods do the work: radial velocity and transits.',
    blocks: [
      prior(
        ['Why does a star "wobble" if it has a planet?', 'Star and planet orbit their common centre of mass.'],
        ['What fraction of a circle\'s area is covered by a circle with one tenth of its radius?', '(1/10)² = 1/100.']
      ),
      h('Why direct imaging is hard'),
      p('A planet is extremely dim compared with its star, and very close to it in angle, so the star\'s glare swamps it and the two are hard to resolve.'),
      h('Radial velocity (Doppler wobble)'),
      diagram(exoplanetGraphs, 'Left: a transit causes a small, regular dip in brightness. Right: the star\'s radial velocity varies sinusoidally as it orbits the centre of mass.'),
      p('A planet and its star both orbit their common centre of mass, so the star **wobbles**. Its spectral lines are **periodically red- and blueshifted**. The period of the shift gives the planet\'s orbital period; the size of the shift gives the star\'s speed, and hence information about the planet\'s mass. Works best for massive planets close to their star.'),
      h('Transit method'),
      p('If a planet passes in front of its star (as seen from Earth), the star\'s brightness **dips slightly** and regularly. A **light curve** (intensity against time) shows a flat-bottomed dip:\n• the time between dips = orbital period;\n• the depth of the dip ∝ (planet radius ÷ star radius)², because it blocks that fraction of the star\'s disc.\nOnly works if the orbit is edge-on to us.'),
      ex('Worked example', 'A transit causes a 1.0% dip in a star\'s brightness. The star\'s radius is 7.0 × 10⁸ m. Estimate the planet\'s radius.',
        ['Fraction blocked = (r/R)² = 0.010', 'r/R = 0.10', 'r = 0.10 × 7.0 × 10⁸ = 7.0 × 10⁷ m'], 'About 7 × 10⁷ m (Jupiter-sized)'),
      tryIt(mcq('las-14a', t(14), 1, 'In the transit method, the time between dips gives the planet\'s…', ['orbital period', 'mass', 'temperature', 'distance from Earth'], 'One dip per orbit.')),
      mistake('Drawing a transit light curve with a sharp V-shaped dip. Real dips have sloped sides (planet entering and leaving the disc) and a flat bottom.'),
      exercise('Exercise', [
        q('A Jupiter-sized planet (r = 7.0 × 10⁷ m) transits a Sun-sized star (R = 7.0 × 10⁸ m).', ['(r/R)² = 0.010: a 1% dip', '(6.4 × 10⁶ / 7.0 × 10⁸)² = 8.4 × 10⁻⁵: about 0.008%, much harder to detect'], ['Estimate the fractional drop in brightness.', 'Repeat for an Earth-sized planet (r = 6.4 × 10⁶ m).']),
        q('Explain why exoplanets are very difficult to observe directly. [2]', ['The planet is very faint and the star is far brighter (about 10⁹ times)', 'The planet is very close to the star in angle, so it is lost in the star\'s glare / can\'t be resolved'], undefined, 'E'),
        q('Explain why the transit method only detects some planets.', 'The planet\'s orbit must be edge-on to us so it passes in front of the star; most orbits are tilted.', undefined, 'P')
      ]),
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
    ],
    quiz: [
      mcq('lq-ex-1', t(14), 1, 'The radial velocity method detects…', ['periodic Doppler shifts in the star\'s spectrum', 'a dip in brightness', 'light reflected from the planet', 'the planet\'s heat'], 'The star moves towards and away from us.'),
      mcq('lq-ex-2', t(14), 2, 'The depth of a transit dip depends on…', ['(planet radius / star radius)²', 'the planet\'s mass', 'the distance to the star', 'the planet\'s temperature'], 'Fraction of the star\'s disc covered.'),
      mcq('lq-ex-3', t(14), 2, 'The time between transits gives the planet\'s…', ['orbital period', 'mass', 'radius', 'temperature'], 'One transit per orbit.')
    ]
  }
]

export const physicsAstroLessons: Lesson[] = extendAstro(physicsAstroBase)
