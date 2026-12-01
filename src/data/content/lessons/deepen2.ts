import type { LessonExtra } from './deepen'
import { code, diagram, ex, h, keyterms, mcq, mistake, num, p, short, spec, table, tip, tryIt } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Deepening batch 2: the telescope and spectral-class Astrophysics lessons, trees and vectors in CS.
// Numbers checked in Python (h = 6.63 × 10⁻³⁴, c = 3.00 × 10⁸, Wien constant 2.9 × 10⁻³ m K).

const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'middle', size = 11) => text(x, y, s, { size, color: c, anchor })

// ── Refractor: where M = fo/fe comes from ──
const magGeomPic = svg(660, 210, [
  line(20, 120, 640, 120, { dash: '4 4', opacity: 0.4 }),
  `<ellipse cx="80" cy="120" rx="8" ry="70" fill="${col.blue}" fill-opacity=".15" stroke="${col.blue}"/>`, lbl(80, 206, 'objective', col.blue),
  `<ellipse cx="520" cy="120" rx="6" ry="40" fill="${col.blue}" fill-opacity=".15" stroke="${col.blue}"/>`, lbl(520, 206, 'eyepiece', col.blue),
  line(80, 120, 440, 170, { color: col.gold }), line(440, 170, 520, 120, { color: col.gold }),
  line(440, 120, 440, 170, { color: col.rose, width: 2.4 }), lbl(448, 152, 'h', col.rose, 'start', 12),
  lbl(260, 112, 'fₒ', undefined, 'middle', 12), lbl(480, 112, 'fₑ', undefined, 'middle', 12),
  path('M140,120 A60,60 0 0 1 139,128', { color: col.gold }), lbl(150, 134, 'α', col.gold, 'start', 12),
  path('M500,120 A20,20 0 0 0 504,132', { color: col.gold }), lbl(492, 140, 'β', col.gold, 'end', 12),
  lbl(330, 30, 'tan α ≈ α = h / fₒ        tan β ≈ β = h / fₑ', undefined, 'middle', 12),
  lbl(330, 52, 'M = β / α = (h / fₑ) ÷ (h / fₒ) = fₒ / fₑ', col.gold, 'middle', 12),
  lbl(440, 190, 'intermediate image (shared focal plane)', col.rose, 'middle', 10)
].join(''))

// ── Reflector: the two aberrations ──
const aberrPic = svg(660, 230, [
  lbl(165, 18, 'Chromatic aberration (lens)', undefined, 'middle', 12),
  line(20, 120, 310, 120, { dash: '4 4', opacity: 0.4 }),
  `<ellipse cx="80" cy="120" rx="9" ry="70" fill="${col.purple}" fill-opacity=".14" stroke="${col.purple}"/>`,
  ...[60, 180].map(y => line(20, y, 80, y, { opacity: 0.7 })),
  line(80, 60, 220, 120, { color: col.blue }), line(80, 180, 220, 120, { color: col.blue }),
  line(80, 60, 280, 120, { color: col.rose }), line(80, 180, 280, 120, { color: col.rose }),
  lbl(215, 168, 'blue focus', col.blue), lbl(290, 168, 'red focus', col.rose),
  lbl(165, 214, 'blue refracts more, so it focuses closer', undefined, 'middle', 10.5),
  lbl(495, 18, 'Spherical aberration (spherical mirror)', undefined, 'middle', 12),
  line(340, 120, 640, 120, { dash: '4 4', opacity: 0.4 }),
  path('M600,40 A120,120 0 0 1 600,200', { color: col.blue, width: 3 }),
  line(350, 55, 611, 55, { opacity: 0.7 }), line(611, 55, 565, 159, { color: col.gold }),
  line(350, 95, 628, 95, { opacity: 0.7 }), line(628, 95, 544, 132, { color: col.green }),
  lbl(560, 180, 'edge rays cross nearer the mirror', col.gold, 'end', 10.5), lbl(520, 112, 'near-axis', col.green, 'end', 10.5),
  lbl(495, 214, 'a parabolic mirror sends all of them to one focus', undefined, 'middle', 10.5)
].join(''))

// ── X-ray grazing incidence ──
const grazePic = svg(660, 170, [
  line(20, 85, 640, 85, { dash: '4 4', opacity: 0.4 }),
  path('M200,30 Q380,48 560,72', { color: col.blue, width: 3 }), path('M200,140 Q380,122 560,98', { color: col.blue, width: 3 }),
  ...[[40, 36], [40, 134]].map(([x, y]) => line(x, y, 300, y < 85 ? 42 : 128, { color: col.gold }) + line(300, y < 85 ? 42 : 128, 620, 85, { color: col.gold })),
  circle(620, 85, 4, { fill: col.rose }), lbl(620, 108, 'detector', col.rose),
  lbl(380, 24, 'mirror surface almost parallel to the rays', col.blue, 'middle', 10.5),
  lbl(380, 160, 'X-rays only reflect at grazing angles (a degree or two); straight on, they pass into the mirror', undefined, 'middle', 10.5)
].join(''))

// ── Balmer line strength against temperature ──
const balmerPic = svg(640, 220, [
  axes(60, 180, 540, 150, 'temperature', 'Balmer line strength'),
  plot(60, 180, 520, 140, x => Math.exp(-((x - 10) ** 2) / (x < 10 ? 12 : 70)), 0, 40, 0, 1.05, { color: col.gold }),
  ...[['M', 3], ['K', 4.5], ['G', 5.6], ['F', 7], ['A', 9.5], ['B', 18], ['O', 35]].map(([c, x]) => lbl(60 + (x as number) / 40 * 520, 198, c as string, col.blue, 'middle', 12)),
  lbl(70, 58, 'too cool:', undefined, 'start', 10.5), lbl(70, 72, 'electrons in n = 1', undefined, 'start', 10.5),
  lbl(420, 60, 'too hot:', undefined, 'start', 10.5), lbl(420, 74, 'hydrogen ionised', undefined, 'start', 10.5),
  lbl(250, 30, 'A stars (~10 000 K): most atoms with electrons in n = 2', col.gold, 'start', 10.5)
].join(''))

// ── Tree as arrays ──
const treeArrPic = svg(660, 220, [
  ...[[110, 40, '50'], [60, 110, '30'], [160, 110, '70'], [30, 180, '20'], [90, 180, '40']].map(([x, y, s]) => circle(x as number, y as number, 17, { color: col.purple }) + lbl(x as number, (y as number) + 4, s as string)),
  line(98, 52, 72, 98), line(122, 52, 148, 98), line(52, 124, 38, 165), line(68, 124, 82, 165),
  ...['index', 'left', 'data', 'right'].map((s, i) => lbl(300 + i * 90, 40, s, col.gold, 'middle', 11.5)),
  ...[[0, 1, 50, 2], [1, 3, 30, 4], [2, -1, 70, -1], [3, -1, 20, -1], [4, -1, 40, -1]].map((r, j) =>
    r.map((v, i) => lbl(300 + i * 90, 72 + j * 28, String(v), i === 2 ? undefined : col.blue)).join('') + line(250, 80 + j * 28, 620, 80 + j * 28, { opacity: 0.15 })),
  lbl(435, 214, '−1 means "no child" (a null pointer)', undefined, 'middle', 10.5)
].join(''))

// ── Vectors: convex combination ──
const convexPic = svg(620, 230, [
  axes(60, 190, 520, 170, 'x', 'y'),
  line(60 + 1 * 70, 190 - 5 * 30, 60 + 6 * 70, 190, { color: col.gold, width: 2.4 }),
  arrow(60, 190, 60 + 1 * 70 - 4, 190 - 5 * 30 + 6, { color: col.blue }), lbl(110, 30, 'u = [1, 5]', col.blue, 'start'),
  arrow(60, 190, 60 + 6 * 70 - 6, 190, { color: col.rose }), lbl(480, 210, 'v = [6, 0]', col.rose),
  circle(60 + 4.5 * 70, 190 - 1.5 * 30, 5, { fill: col.green }), lbl(60 + 4.5 * 70 + 10, 190 - 1.5 * 30 - 8, '0.3u + 0.7v = [4.5, 1.5]', col.green, 'start'),
  lbl(300, 100, 'every convex combination lies on this segment', col.gold, 'start', 10.5)
].join(''))

const A1 = 'physics-astro-1', A2 = 'physics-astro-2', A3 = 'physics-astro-3', A8 = 'physics-astro-8', T6 = 'cs-ds-6', V9 = 'cs-ds-9'

export const deepen2: Record<string, LessonExtra> = {
  'l-astro-refractor': {
    minutes: 45,
    pre: [
      spec('Astronomical refracting telescope consisting of two converging lenses; ray diagram to show the image formation in normal adjustment (3.9.1.1)', 'Angular magnification in normal adjustment: M = angle subtended by image at eye ÷ angle subtended by object at unaided eye = fₒ / fₑ', 'Focal point; focal length'),
      keyterms([['Objective lens', 'The large, long-focal-length lens that collects light and forms the intermediate image.'], ['Eyepiece', 'The short-focal-length lens used as a magnifier to view that image.'], ['Normal adjustment', 'The lenses are fₒ + fₑ apart, so the final image is at infinity and the eye is relaxed.'], ['Angular magnification', 'β/α: how many times bigger the angle subtended by the image is than the angle subtended by the object.']])
    ],
    mid: [
      h('Why M = fₒ / fₑ'),
      p('A telescope cannot make a star "bigger" in metres; it makes it look bigger by increasing the **angle** it subtends at your eye. The proof uses the intermediate image of height h, which sits in the focal plane that both lenses share.'),
      diagram(magGeomPic, 'The ray through the centre of each lens is undeviated. Both triangles share the image height h, so the angles are h/fₒ and h/fₑ, and their ratio is fₒ/fₑ.'),
      p('So a **long objective** and a **short eyepiece** give high magnification. The objective is also made **wide**, for two separate reasons: a bigger diameter collects more light (collecting power ∝ D²), and it reduces diffraction, so finer detail can be resolved (θ ≈ λ/D). Magnification alone is useless if the image is too dim or blurred.'),
      ex('Example 3.1: designing a telescope', 'You want an angular magnification of 50 using an objective of focal length 1.50 m. What eyepiece do you need, and how long will the telescope be in normal adjustment?', ['fₑ = fₒ / M = 1.50 / 50 = 0.030 m', 'Length = fₒ + fₑ = 1.50 + 0.030'], 'A 30 mm eyepiece; length 1.53 m'),
      ex('Example 3.2: what you see', 'Jupiter (diameter 1.43 × 10⁸ m) is 6.3 × 10¹¹ m from Earth. Find the angle it subtends at the unaided eye, and through a telescope with M = 100.', ['α = 1.43 × 10⁸ / 6.3 × 10¹¹ = 2.3 × 10⁻⁴ rad', 'β = Mα = 100 × 2.3 × 10⁻⁴ = 0.023 rad'], 'β ≈ 0.023 rad (about 1.3°), more than twice the angle the full Moon subtends to the eye'),
      tip('Small-angle questions: keep angles in radians, and use θ ≈ size ÷ distance. Convert to degrees only if the question asks.'),
      mistake('Saying the eyepiece "collects light". The objective collects the light; the eyepiece only magnifies the image the objective has made.'),
      tryIt(num('dp2-rf1', A1, 2, 'A telescope with fₒ = 0.90 m gives M = 36 in normal adjustment. What is fₑ in mm?', 25, 0.1, 'fₑ = 0.90/36 = 0.025 m.'))
    ],
    quiz: [
      mcq('dp2-rf2', A1, 1, 'In normal adjustment, the rays leaving the eyepiece are…', ['parallel', 'converging', 'diverging from the eyepiece focus', 'focused on the retina by the eyepiece'], 'The final image is at infinity.'),
      mcq('dp2-rf3', A1, 2, 'Why is the objective lens made with a large diameter?', ['To collect more light and improve resolution', 'To increase the magnification', 'To reduce the length', 'To remove chromatic aberration'], 'M depends on the focal lengths only.'),
      short('dp2-rf4', A1, 3, 'Show that the angular magnification of a refractor in normal adjustment is fₒ/fₑ.', ['Intermediate image of height h at the common focal point', 'α = h/fₒ and β = h/fₑ (small angles)', 'M = β/α = fₒ/fₑ'], 'Use the shared image height.')
    ]
  },

  'l-astro-reflector': {
    minutes: 40,
    pre: [
      spec('Reflecting telescopes: Cassegrain arrangement using a parabolic concave primary mirror and convex secondary mirror; ray diagram to show the path of rays through the telescope as far as the eyepiece (3.9.1.1)', 'Relative merits of reflectors and refractors, including a qualitative treatment of spherical and chromatic aberration'),
      keyterms([['Primary mirror', 'The large concave parabolic mirror that collects the light.'], ['Secondary mirror', 'A small convex mirror that sends the light back through a hole in the primary.'], ['Chromatic aberration', 'Different colours brought to a focus at different points, giving coloured fringes. Only lenses suffer from it.'], ['Spherical aberration', 'Rays at different distances from the axis focus at different points. Avoided with a parabolic mirror.']])
    ],
    mid: [
      h('The two aberrations side by side'),
      diagram(aberrPic, 'Left: a lens focuses blue light closer than red, so a white star gets coloured fringes. Right: a spherical mirror focuses edge rays closer than near-axis rays, so the image blurs.'),
      p('**Why blue focuses closer:** the refractive index of glass is slightly higher for shorter wavelengths, so blue light bends more at each surface and crosses the axis sooner. A mirror reflects every wavelength at the same angle, so it has no chromatic aberration at all.'),
      p('**Why parabolic beats spherical:** a parabola is the one shape that reflects every ray parallel to its axis through a single point. A sphere is close to a parabola near the centre, which is why small spherical mirrors work, but the edges of a large spherical mirror send rays too close to the mirror.'),
      h('The downsides of reflectors'),
      table(['Problem', 'Why it happens'], [['Some light is blocked', 'The secondary mirror and its supports sit in the light path'], ['Diffraction spikes on bright stars', 'Light diffracts around the supports holding the secondary'], ['Mirror coating degrades', 'The thin aluminium layer tarnishes and must be re-coated'], ['Mirror can distort', 'Thin mirrors can bend with temperature changes, so they are often actively supported']]),
      ex('Example 4.1: an explain question', 'A student says "reflecting telescopes have no aberrations". Evaluate this claim. [3]', ['Reflectors have no chromatic aberration, because reflection does not depend on wavelength', 'But a spherical mirror does suffer spherical aberration', 'So the claim is only true for a parabolic primary mirror, and the eyepiece lens can still add some chromatic aberration'], 'Partly true: no chromatic aberration from the mirror, but spherical aberration unless the mirror is parabolic'),
      mistake('Drawing the Cassegrain secondary mirror as concave. It is **convex**, and it reflects the light back through a hole in the primary before the rays reach focus.'),
      tryIt(mcq('dp2-rl1', A2, 2, 'Why does a lens bring blue light to a focus closer to it than red light?', ['Glass has a higher refractive index for blue light', 'Blue light travels faster in glass', 'Red light is absorbed', 'Blue light has a longer wavelength'], 'Higher n means more bending.'))
    ],
    quiz: [
      mcq('dp2-rl2', A2, 1, 'In a Cassegrain telescope the secondary mirror is…', ['convex', 'concave', 'flat', 'parabolic concave'], 'Convex secondary, concave parabolic primary.'),
      mcq('dp2-rl3', A2, 2, 'Which is a disadvantage of a reflector compared with a refractor?', ['The secondary mirror blocks some incoming light', 'It has chromatic aberration', 'Large mirrors sag', 'It needs flawless glass throughout'], 'The other three are problems for refractors.'),
      short('dp2-rl4', A2, 2, 'Explain why reflecting telescopes do not suffer from chromatic aberration.', ['Chromatic aberration comes from refraction (dispersion) in lenses', 'Reflection is the same for all wavelengths, so all colours focus at the same point'], 'No dispersion in reflection.')
    ]
  },

  'l-astro-nonoptical': {
    minutes: 40,
    pre: [
      spec('Single dish radio, infrared, ultraviolet and X-ray telescopes (3.9.1.3)', 'Similarities and differences of radio, I-R, U-V and X-ray telescopes compared with optical telescopes, including structure, positioning and use, including comparisons of resolving and collecting powers'),
      keyterms([['Collecting power', 'Energy collected per second; proportional to the collecting area, so ∝ D².'], ['Resolving power', 'The smallest angle between two objects that can be told apart, θ ≈ λ/D. Smaller θ = better.'], ['Grazing incidence', 'Reflection at a very shallow angle, the only way to focus X-rays.']])
    ],
    mid: [
      h('How each one is built'),
      table(['Type', 'Collector', 'Detector', 'Main difficulty'], [['Radio', 'Huge parabolic dish (can be wire mesh if the gaps are much smaller than λ)', 'Antenna at the focus', 'Poor resolution, since λ is long'], ['Infrared', 'Mirror, like an optical reflector', 'Cooled CCD-type sensor', 'The telescope\'s own heat emits IR, so it must be cooled'], ['Ultraviolet', 'Mirror, like an optical reflector', 'CCD-type sensor', 'Ozone absorbs UV, so it must be in space'], ['X-ray', 'Nested grazing-incidence mirrors', 'CCD-type or proportional counter', 'X-rays pass into ordinary mirrors, and the atmosphere absorbs them']]),
      diagram(grazePic, 'X-ray telescopes use mirrors that are almost parallel to the incoming rays. Several are nested inside each other to increase the collecting area.'),
      h('Collecting power: a ratio question'),
      p('Collecting power ∝ area ∝ D². So comparing two dishes is just (D₁/D₂)². A bigger collector lets you detect fainter sources, or the same source in less time.'),
      ex('Example 4.1', 'Compare the collecting power of the 76 m Lovell dish with a 25 m dish.', ['Ratio = (76/25)²'], 'About 9.2 times as much'),
      ex('Example 4.2: matching optical resolution', 'What dish diameter would let a radio telescope at 21 cm resolve as finely as a 0.10 m optical telescope at 550 nm?', ['Optical: θ = 550 × 10⁻⁹ / 0.10 = 5.5 × 10⁻⁶ rad', 'Radio: D = λ/θ = 0.21 / 5.5 × 10⁻⁶'], 'About 38 km, far too big for one dish. Real radio astronomers link dishes across continents instead (interferometry).'),
      p('**Why radio telescopes still matter:** radio waves pass through dust and the atmosphere, work day and night and in cloud, and show things nothing else can, such as cold hydrogen gas (the 21 cm line), pulsars and the cosmic microwave background.'),
      tip('In "compare" questions, use the spec\'s three headings: **structure** (what collects and detects), **positioning** (ground or space, and why) and **use** (what each reveals), then add resolving and collecting power.'),
      tryIt(num('dp2-no1', A3, 2, 'Dish A is 3 times the diameter of dish B. How many times greater is A\'s collecting power?', 9, 0, 'Collecting power ∝ D².'))
    ],
    quiz: [
      mcq('dp2-no2', A3, 2, 'How are X-rays focused in an X-ray telescope?', ['Grazing-incidence mirrors', 'Glass lenses', 'A wire mesh dish', 'A normal parabolic mirror at normal incidence'], 'They only reflect at very shallow angles.'),
      mcq('dp2-no3', A3, 1, 'Which type of telescope must be placed in space because of ozone?', ['Ultraviolet', 'Radio', 'Optical', 'Infrared on a mountain'], 'Ozone absorbs UV.'),
      short('dp2-no4', A3, 2, 'Explain why a radio telescope dish can be made of wire mesh but an optical mirror cannot.', ['The gaps in the mesh are much smaller than the radio wavelength, so it reflects like a solid surface', 'Visible wavelengths are far smaller than any mesh gap, so the surface must be smooth to a fraction of 500 nm'], 'Compare gap size with λ.')
    ]
  },

  'l-astro-spectral': {
    minutes: 40,
    pre: [
      spec('Description of the main classes O, B, A, F, G, K, M (3.9.2.3)', 'Temperature related to absorption spectra, limited to hydrogen Balmer absorption lines: requirement for atoms in an n = 2 state'),
      keyterms([['Spectral class', 'A letter (OBAFGKM) grouping stars by the absorption lines in their spectra, which depends on surface temperature.'], ['Balmer lines', 'Visible hydrogen absorption lines produced by electrons in the n = 2 level absorbing photons.'], ['Absorption line', 'A dark line where photons of one wavelength have been absorbed by atoms in the star\'s cooler outer layers.']])
    ],
    mid: [
      h('Why Balmer lines peak in A stars'),
      diagram(balmerPic, 'The strength of the hydrogen Balmer lines rises with temperature up to about 10 000 K, then falls as hydrogen becomes ionised.'),
      p('Temperature controls where hydrogen\'s electrons are. In a cool star, collisions are too gentle to lift many electrons out of n = 1, so few atoms can absorb Balmer photons. In a very hot star, collisions knock electrons out completely (ionisation), and an ion has no electron to absorb anything. In between, around 10 000 K, the number of atoms with an electron in n = 2 is greatest, so A-class stars show the strongest Balmer lines.'),
      ex('Example 3.1: the Hα line', 'The strongest Balmer line has λ = 656 nm. Find the photon energy in eV and show it matches a transition from n = 2 (−3.40 eV) to n = 3 (−1.51 eV).', ['E = hc/λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / 656 × 10⁻⁹ = 3.03 × 10⁻¹⁹ J', 'In eV: 3.03 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 1.89 eV', 'Level gap: −1.51 − (−3.40) = 1.89 eV ✓'], '1.89 eV, exactly the n = 2 → 3 gap'),
      h('Linking classes to Wien\'s law'),
      table(['Class', 'Typical T / K', 'Peak λ = 2.9 × 10⁻³ / T', 'Where the peak is'], [['O', '30 000', '97 nm', 'Ultraviolet (looks blue)'], ['A', '10 000', '290 nm', 'Near UV (looks blue-white)'], ['G (Sun)', '5800', '500 nm', 'Visible (looks yellow-white)'], ['M', '3000', '970 nm', 'Infrared (looks red)']]),
      ex('Example 3.2: classifying a star', 'A star shows very strong hydrogen Balmer lines and its spectrum peaks at 290 nm. Find its temperature and class.', ['T = 2.9 × 10⁻³ / 290 × 10⁻⁹ = 10 000 K', 'Strongest Balmer lines and 10 000 K both point to the same class'], 'About 10 000 K, class A'),
      tip('Two stars can have equally weak Balmer lines for opposite reasons (one too cool, one too hot). The colour or other lines (ionised helium in O, molecules like TiO in M) tell you which side of the peak a star is on.'),
      tryIt(mcq('dp2-sp1', A8, 2, 'A star\'s spectrum shows strong titanium oxide (TiO) bands and very weak Balmer lines. Its class is most likely…', ['M', 'O', 'A', 'B'], 'Molecules only survive in the coolest stars.'))
    ],
    quiz: [
      mcq('dp2-sp2', A8, 1, 'Which class contains the hottest stars?', ['O', 'M', 'A', 'G'], 'OBAFGKM, hottest first.'),
      num('dp2-sp3', A8, 2, 'A star\'s spectrum peaks at 725 nm. Using Wien\'s law (constant 2.9 × 10⁻³ m K), find its temperature in K.', 4000, 10, 'T = 2.9 × 10⁻³ / 725 × 10⁻⁹.'),
      short('dp2-sp4', A8, 3, 'Explain why the Balmer lines are weak in the spectra of O-type stars.', ['Balmer absorption needs hydrogen atoms with electrons in n = 2', 'O stars are so hot that most hydrogen is ionised', 'So very few atoms have an electron in n = 2 to absorb'], 'Ionisation at high temperature.')
    ]
  },

  'l-cs-trees': {
    minutes: 50,
    mid: [
      h('Skill 3: storing a tree in arrays'),
      p('Exam questions often store a binary tree in three arrays (or one array of records): **left pointer**, **data** and **right pointer**. A pointer is just the index of the child; −1 (or 0 in some papers) means "no child". This is how a tree is built in languages without objects, and it is how AQA tests your understanding of pointers.'),
      diagram(treeArrPic, 'The BST from inserting 50, 30, 70, 20, 40, stored as arrays. Node 0 is the root; its left child is index 1 (30) and its right child is index 2 (70).'),
      ex('Example 3.1: insert into the array version', 'Insert 60 into the tree in the diagram. Which entries change?', ['60 goes in the next free slot: index 5, with left = right = −1', 'Start at the root (50): 60 > 50, go right to index 2 (70)', '60 < 70 and left[2] = −1, so set left[2] = 5'], 'New row 5 (−1, 60, −1), and left[2] changes from −1 to 5'),
      h('Skill 4: why a BST is fast (when it is balanced)'),
      p('Each comparison discards one whole subtree. In a balanced tree of height h there are up to 2ʰ − 1 nodes, so a tree of 1023 nodes has height 10. Finding any item takes at most 10 comparisons, compared with up to 1023 for a linear search through an unsorted list.'),
      table(['Nodes', 'Height if balanced', 'Worst case if inserted in sorted order'], [['7', '3', '7'], ['1023', '10', '1023'], ['about 1 million', '20', 'about 1 million']]),
      code('def search(t, v):\n    if t is None:\n        return False          # fell off the tree: not present\n    if v == t.v:\n        return True\n    if v < t.v:\n        return search(t.l, v)   # discard the whole right subtree\n    return search(t.r, v)', 'Recursive BST search: the base cases are "not found" and "found"'),
      p('**Other uses of rooted trees:** an **expression tree** stores (3 + 4) × 2 with operators at internal nodes and operands at leaves; traversing it in post-order gives the Reverse Polish form 3 4 + 2 ×. A **file system** is a rooted tree with folders as internal nodes. A **decision tree** asks a question at each node.'),
      mistake('Calling any graph with no cycles a tree. It must also be **connected**: two separate trees together form a forest, not a tree.'),
      tryIt(num('dp2-tr1', T6, 2, 'What is the maximum number of nodes in a binary tree of height 5?', 31, 0, '2⁵ − 1 = 31.'))
    ],
    quiz: [
      mcq('dp2-tr2', T6, 2, 'Inserting 10, 20, 30, 40, 50 in that order into a BST gives a tree that…', ['behaves like a linked list, so search is O(n)', 'is perfectly balanced', 'has 50 at the root', 'cannot be built'], 'Each value goes to the right of the last.'),
      mcq('dp2-tr3', T6, 1, 'In the array representation, what does a pointer value of −1 mean?', ['There is no child', 'The node is the root', 'The node has been deleted', 'The tree is full'], 'A null pointer.'),
      short('dp2-tr4', T6, 2, 'Explain why searching a balanced binary search tree is O(log n).', ['Each comparison eliminates half of the remaining nodes (one subtree)', 'So the number of comparisons is about log₂ n, the height of the tree'], 'Halving each step.'),
      mcq('dp2-tr5', T6, 2, 'Which traversal of a BST outputs the values in ascending order?', ['In-order', 'Pre-order', 'Post-order', 'Breadth-first'], 'Left, node, right.')
    ]
  },

  'l-cs-vectors': {
    minutes: 45,
    mid: [
      h('Skill 3: convex combinations, pictured'),
      diagram(convexPic, 'αu + βv with α, β ≥ 0 and α + β = 1 always lands on the straight line between the tips of u and v. Here α = 0.3, β = 0.7, so the point is 70% of the way from u to v.'),
      ex('Example 3.1', 'Find 0.3u + 0.7v for u = [1, 5] and v = [6, 0]. Is it a convex combination?', ['0.3[1, 5] = [0.3, 1.5]; 0.7[6, 0] = [4.2, 0]', 'Sum = [4.5, 1.5]', 'α, β ≥ 0 and 0.3 + 0.7 = 1, so yes'], '[4.5, 1.5], on the segment from u to v'),
      p('**Why it matters:** convex combinations are how graphics programs blend: the point a fraction of the way along a line, a colour part-way between two colours, or a frame part-way through an animation (linear interpolation).'),
      h('Skill 4: the dot product as a parity check'),
      p('Over bits with addition mod 2, the dot product of a data vector with [1, 1, …, 1] counts the 1s and keeps only whether the count is odd or even. That is exactly the **parity** of the data, so the dot product is one way to describe a parity check.'),
      ex('Example 4.1', 'Find the parity of 1011001 using the dot product with 1111111 (mod 2).', ['1·1 + 0·1 + 1·1 + 1·1 + 0·1 + 0·1 + 1·1 = 4', '4 mod 2 = 0'], '0: an even number of 1s, so the even-parity bit is 0'),
      h('Skill 5: sparse vectors as dictionaries'),
      p('A vector with thousands of components that are mostly zero wastes memory as a list. Storing only the non-zero components in a dictionary (index → value) uses the **function view** of a vector: the dictionary is the function from index to value, and any missing key means 0.'),
      code('u = {0: 3, 5: 2, 9: -1}          # [3, 0, 0, 0, 0, 2, 0, 0, 0, -1]\nv = {2: 1, 5: 4, 9: 6}\ndot = sum(u[k] * v[k] for k in u if k in v)\nprint(dot)                          # 2*4 + (-1)*6 = 2', 'Dot product of sparse vectors: only shared indices contribute'),
      mistake('Writing the dot product as a vector. u · v is a single number (a scalar); u + v and ku are vectors.'),
      tryIt(mcq('dp2-ve1', V9, 2, 'Which of these is a convex combination of u and v?', ['0.6u + 0.4v', '0.6u + 0.6v', '1.2u − 0.2v', '0.5u + 0.3v'], 'Both coefficients non-negative and adding to 1.'))
    ],
    quiz: [
      num('dp2-ve2', V9, 1, 'What is [2, −1, 4] · [3, 5, 1]?', 5, 0, '6 − 5 + 4.'),
      mcq('dp2-ve3', V9, 2, 'Why might a dictionary be used to store a vector?', ['To save memory when most components are zero', 'To keep the components sorted', 'Because lists cannot hold numbers', 'To make addition impossible'], 'Sparse vectors.'),
      short('dp2-ve4', V9, 2, 'Describe the geometric meaning of a convex combination of two vectors u and v.', ['It is a point on the straight line segment joining the tips of u and v', 'Because α, β ≥ 0 and α + β = 1'], 'A point between them.'),
      mcq('dp2-ve5', V9, 2, 'If u · v = 0 (both non-zero), the vectors are…', ['perpendicular', 'parallel', 'equal', 'opposite'], 'cos 90° = 0.')
    ]
  }
}
