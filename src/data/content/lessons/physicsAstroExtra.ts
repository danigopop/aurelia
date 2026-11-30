import type { Lesson, LessonBlock } from '../types'
import { diagram, ex, h, keyterms, mcq, num, p, short, spec, table, tryIt, watch } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Deepening for the Astrophysics option lessons (AQA 7408 3.9): spec points, key terms, extra skills with worked
// examples and diagrams, and extra quiz questions. Merged into the base lessons by extendAstro(). Numbers checked in
// Python (G = 6.67 × 10⁻¹¹, c = 3.00 × 10⁸, M☉ = 1.99 × 10³⁰ kg, 1 pc = 3.08 × 10¹⁶ m).

const t = (n: number) => `physics-astro-${n}`
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const lightCurvePic = svg(660, 220, [
  axes(60, 190, 560, 170, 'time / days', 'M'),
  lbl(56, 40, '−19', undefined, 'end', 10), lbl(56, 180, '−13', undefined, 'end', 10),
  plot(60, 190, 540, 150, d => (d < 20 ? 6.3 * (d / 20) ** 0.6 : Math.max(0, 6.3 - 0.035 * (d - 20))), 0, 160, 0, 6.6, { color: col.gold }),
  plot(60, 190, 540, 150, d => (d < 15 ? 4.5 * (d / 15) ** 0.6 : d < 90 ? 4.5 - 0.004 * (d - 15) : 4.2 - 0.04 * (d - 90)), 0, 160, 0, 6.6, { color: col.blue, dash: '6 4' }),
  lbl(200, 46, 'Type Ia: peak M ≈ −19.3 every time,', col.gold, 'start', 10.5), lbl(200, 62, 'then a steady decline', col.gold, 'start', 10.5),
  lbl(150, 150, 'Type II (core collapse): dimmer peak,', col.blue, 'start', 10.5), lbl(150, 166, 'often a long plateau', col.blue, 'start', 10.5)
].join(''))

const collapsePic = svg(660, 200, [
  ...[['Fusion to iron', col.gold], ['Core > 1.4 M☉ collapses', col.rose], ['Rebound shock wave', col.purple], ['Remnant', col.green]].map(([s, c], i) =>
    `<rect x="${20 + i * 160}" y="40" width="140" height="50" rx="8" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.5"/>` + lbl(90 + i * 160, 70, s, c, 'middle', 10.5)),
  ...[0, 1, 2].map(i => arrow(160 + i * 160, 65, 180 + i * 160, 65, { color: col.faint })),
  lbl(90, 112, 'no energy released', undefined, 'middle', 9.5), lbl(90, 126, 'by fusing iron', undefined, 'middle', 9.5),
  lbl(250, 112, 'p + e⁻ → n + ν', undefined, 'middle', 9.5), lbl(250, 126, 'in milliseconds', undefined, 'middle', 9.5),
  lbl(410, 112, 'outer layers blasted out', undefined, 'middle', 9.5), lbl(410, 126, '= supernova', undefined, 'middle', 9.5),
  lbl(570, 112, 'core < ~3 M☉: neutron star', undefined, 'middle', 9.5), lbl(570, 126, 'core > ~3 M☉: black hole', undefined, 'middle', 9.5),
  lbl(330, 170, 'Core-collapse (Type II) supernova of a massive star', undefined, 'middle', 11)
].join(''))

const binaryPic = svg(660, 220, [
  circle(110, 110, 60, { opacity: 0.4, dash: '4 3' }), circle(110, 50, 9, { fill: col.blue, color: col.blue }), circle(110, 170, 9, { fill: col.rose, color: col.rose }),
  arrow(120, 50, 160, 50, { color: col.blue }), arrow(100, 170, 60, 170, { color: col.rose }), circle(110, 110, 2.5, { fill: 'currentColor' }),
  lbl(110, 210, 'Earth is far away to the right →', undefined, 'middle', 10),
  axes(270, 110, 280, 90, 'time', 'v', 90),
  plot(270, 200, 270, 180, tt => Math.sin(tt), 0, 4 * Math.PI, -1.15, 1.15, { color: col.blue }),
  plot(270, 200, 270, 180, tt => -Math.sin(tt), 0, 4 * Math.PI, -1.15, 1.15, { color: col.rose }),
  lbl(560, 60, 'star A', col.blue, 'start', 10), lbl(560, 76, 'star B', col.rose, 'start', 10), lbl(560, 110, 'v > 0: receding', undefined, 'start', 9.5), lbl(560, 124, '(redshift)', undefined, 'start', 9.5), lbl(560, 158, 'v < 0: approaching', undefined, 'start', 9.5), lbl(560, 172, '(blueshift)', undefined, 'start', 9.5),
  lbl(280, 14, 'Lines merge when both v = 0 (twice per orbit)', col.gold, 'start', 10)
].join(''))

const agePic = svg(660, 190, [
  circle(80, 100, 6, { fill: col.gold, color: col.gold }), lbl(80, 126, 'us', undefined, 'middle', 10),
  circle(420, 100, 6, { fill: col.blue, color: col.blue }), lbl(420, 126, 'galaxy', col.blue, 'middle', 10),
  arrow(426, 100, 520, 100, { color: col.blue }), lbl(530, 104, 'v = H₀d', col.blue, 'start', 11),
  line(80, 150, 420, 150, { color: col.faint }), lbl(250, 168, 'd', undefined, 'middle', 11),
  lbl(250, 40, 'Run the film backwards at constant speed:', undefined, 'middle', 10.5), lbl(250, 58, 'time to cover d = d / v = d / (H₀d) = 1 / H₀', col.gold, 'middle', 11),
  lbl(250, 76, 'the same for every galaxy, so all started together', undefined, 'middle', 10)
].join(''))

const agnPic = svg(660, 210, [
  `<ellipse cx="200" cy="110" rx="150" ry="26" fill="${col.gold}" fill-opacity=".18" stroke="${col.gold}" stroke-width="1.5"/>`,
  circle(200, 110, 14, { fill: '#000', color: 'currentColor' }),
  arrow(200, 90, 200, 20, { color: col.purple, width: 3 }), arrow(200, 130, 200, 200, { color: col.purple, width: 3 }),
  lbl(212, 34, 'jet', col.purple, 'start', 10), lbl(352, 114, 'accretion disc (millions of K)', col.gold, 'start', 10),
  lbl(222, 150, 'supermassive black hole (10⁶–10⁹ M☉)', undefined, 'start', 10),
  lbl(440, 40, 'Matter spiralling in loses', undefined, 'start', 10.5), lbl(440, 58, 'gravitational potential energy,', undefined, 'start', 10.5), lbl(440, 76, 'heating the disc to emit', undefined, 'start', 10.5), lbl(440, 94, 'across the spectrum.', undefined, 'start', 10.5),
  lbl(440, 180, 'Active galactic nucleus', col.gold, 'start', 11)
].join(''))

const transitPic = svg(660, 210, [
  circle(140, 100, 70, { fill: col.gold, color: col.gold, opacity: 0.6 }), `<circle cx="140" cy="100" r="70" fill="${col.gold}" fill-opacity=".25"/>`,
  circle(110, 90, 10, { fill: '#000', color: 'currentColor' }), arrow(124, 90, 170, 90, { color: col.faint }),
  lbl(140, 196, 'planet (radius r) crossing star (radius R)', undefined, 'middle', 10),
  axes(300, 170, 330, 140, 'time', 'brightness'),
  path('M 300 50 L 420 50 L 440 70 L 500 70 L 520 50 L 620 50', { color: col.blue, width: 2.2 }),
  lbl(470, 88, 'dip = (r/R)²', col.blue, 'middle', 10.5), lbl(436, 106, 'sloped: entering', undefined, 'end', 9.5), lbl(504, 106, 'leaving', undefined, 'start', 9.5)
].join(''))

type Extra = { minutes?: number, pre: LessonBlock[], mid: LessonBlock[], quiz: any[] }

const extras: Record<string, Extra> = {
  'l-astro-supernova': {
    minutes: 50,
    pre: [
      spec('Supernova: rapid increase in absolute magnitude (3.9.2.5)', 'Compare the energy output of a supernova with that of the Sun; light curves of Type Ia supernovae; use of Type Ia supernovae as standard candles to determine distances; controversy concerning dark energy', 'Neutron stars and black holes: properties; gamma-ray bursts due to the collapse of supergiant stars to form neutron stars or black holes; supermassive black holes at the centre of galaxies', 'Event horizon; calculation of the radius of the event horizon for a black hole, Schwarzschild radius R_s = 2GM/c²'),
      keyterms([['Supernova', 'A rapid, huge increase in absolute magnitude of a star.'], ['Standard candle', 'An object of known absolute magnitude, so its distance follows from its apparent magnitude.'], ['Neutron star', 'Remnant core made of neutrons, density about that of a nucleus.'], ['Event horizon', 'Boundary of a black hole where the escape velocity equals c.'], ['Dark energy', 'Proposed cause of the accelerating expansion of the universe.']])
    ],
    mid: [
      h('Skill: why massive stars collapse'),
      diagram(collapsePic, 'The core-collapse sequence.'),
      p('**Why fusion stops at iron:** fusing nuclei lighter than iron releases energy because the products have higher binding energy per nucleon. Iron-56 is at the peak of the binding-energy curve, so fusing it **absorbs** energy. With no energy release, nothing supports the core against gravity. Once it exceeds about 1.4 M☉, electron pressure cannot hold it and it collapses in milliseconds; electrons and protons combine into neutrons. The infalling outer layers rebound off the incompressible core and are blasted outwards.'),
      h('Skill: light curves and distances'),
      diagram(lightCurvePic, 'Sketch light curves. Type Ia always peaks at the same absolute magnitude.'),
      ex('Example: distance with a standard candle', 'A Type Ia supernova reaches a peak apparent magnitude m = 15.0. Find its distance.', ['Type Ia peak M = −19.3', 'm − M = 5 log(d/10): 15.0 + 19.3 = 34.3 = 5 log(d/10)', 'log(d/10) = 6.86, d = 10 × 10⁶·⁸⁶ pc'], 'd = 7.2 × 10⁷ pc = 72 Mpc'),
      p('**Why Type Ia are all the same:** a white dwarf gains mass from a companion until it reaches the same critical mass (the Chandrasekhar limit, about 1.4 M☉), then detonates. Same fuel, same mass, so the same peak brightness, about 10⁹ times the Sun\'s luminosity, comparable with a whole galaxy.'),
      h('Skill: comparing remnants'),
      table(['Remnant', 'Typical mass', 'Radius', 'What supports it'], [['White dwarf', '< 1.4 M☉', '~Earth size, 10⁷ m', 'Electron pressure'], ['Neutron star', '1.4 to ~3 M☉', '~10 km', 'Neutron pressure'], ['Black hole', '> ~3 M☉ core', 'R_s = 2GM/c²', 'Nothing: collapse continues']]),
      ex('Example: neutron star density', 'A neutron star has mass 1.4 M☉ and radius 10 km. Find its mean density.', ['M = 1.4 × 1.99 × 10³⁰ = 2.79 × 10³⁰ kg', 'V = (4/3)π(1.0 × 10⁴)³ = 4.19 × 10¹² m³', 'ρ = M/V'], '6.7 × 10¹⁷ kg m⁻³, similar to nuclear density'),
      ex('Example: a supermassive black hole', 'The black hole at the centre of the Milky Way has mass about 4 × 10⁶ M☉. Find R_s.', ['R_s = 2GM/c² = 2 × 6.67 × 10⁻¹¹ × 8.0 × 10³⁶ ÷ 9.0 × 10¹⁶'], '1.2 × 10¹⁰ m (about 0.08 AU)'),
      watch('A "compare energy output" question wants numbers: a supernova can briefly emit ~10⁹ times the Sun\'s power (and ~10⁴⁴ J in total for Type Ia).')
    ],
    quiz: [
      num('lq-snx-1', t(10), 2, 'Type Ia supernova (M = −19.3) seen at peak m = 15.0. Distance in Mpc?', 72, 1, 'd = 10 × 10^(34.3/5) pc.', 'Mpc'),
      mcq('lq-snx-2', t(10), 2, 'Fusion in a massive star\'s core stops at iron because…', ['fusing iron absorbs rather than releases energy', 'iron is radioactive', 'iron is a gas', 'the star runs out of hydrogen'], 'Peak binding energy per nucleon.'),
      short('lq-snx-3', t(10), 3, 'Explain why Type Ia supernovae can be used as standard candles.', ['A white dwarf explodes on reaching the same critical mass (B1)', 'So every Type Ia reaches the same peak absolute magnitude (≈ −19.3), and m gives d (B1)'], 'Standard candle.', 2)
    ]
  },
  'l-astro-doppler': {
    minutes: 40,
    pre: [
      spec('For v ≪ c applied to optical and radio frequencies: Δf/f = v/c, Δλ/λ = −v/c, z = −v/c (3.9.3.1)', 'Calculations on binary stars viewed in the plane of orbit', 'Galaxies and quasars'),
      keyterms([['Redshift z', 'Fractional change in wavelength Δλ/λ (for v ≪ c, z ≈ v/c).'], ['Radial velocity', 'Component of velocity along the line of sight.'], ['Spectroscopic binary', 'Two stars too close to resolve, detected from periodic Doppler shifts.']])
    ],
    mid: [
      h('Skill: why the wavelength changes'),
      p('Each wave crest is emitted from a slightly further position when the source recedes, so crests arrive spread out: longer λ, lower f. The fractional change is the ratio of the source\'s speed to the wave speed, v/c. **Only the radial component** of velocity matters: a star moving across our line of sight gives no shift.'),
      ex('Example: approaching galaxy', 'Andromeda approaches at 300 km s⁻¹. Find the observed wavelength of the 656.3 nm line.', ['Δλ = −λv/c = −656.3 × 3.0 × 10⁵ / 3.0 × 10⁸', '= −0.66 nm'], '655.6 nm (blueshift)'),
      h('Skill: reading a binary star graph'),
      diagram(binaryPic, 'Two stars in a circular orbit seen edge-on. Their radial velocities are equal and opposite.'),
      ex('Example: orbit from the spectrum', 'In an edge-on binary, the 656.3 nm line of one star shifts by up to ±0.050 nm and the pattern repeats every 10.0 days. Find the star\'s orbital speed and orbital radius.', ['v = (Δλ/λ)c = (0.050/656.3) × 3.0 × 10⁸ = 2.29 × 10⁴ m s⁻¹', 'T = 10.0 × 86 400 = 8.64 × 10⁵ s', 'Circular orbit: v = 2πr/T, so r = vT/2π'], 'v = 2.3 × 10⁴ m s⁻¹, r = 3.1 × 10⁹ m'),
      watch('Check whether the graph shows one full orbit or half: the lines merge twice per orbit, so the time between successive mergings is half the period.')
    ],
    quiz: [
      num('lq-dpx-1', t(11), 2, 'Max shift 0.050 nm on 656.3 nm. Star speed (×10⁴ m s⁻¹)?', 2.29, 0.02, '(0.050/656.3) × 3.0 × 10⁸.'),
      mcq('lq-dpx-2', t(11), 2, 'A star moving exactly across our line of sight shows…', ['no Doppler shift', 'a redshift', 'a blueshift', 'a split line'], 'No radial component.'),
      num('lq-dpx-3', t(11), 3, 'v = 2.29 × 10⁴ m s⁻¹, T = 10.0 days. Orbital radius (×10⁹ m)?', 3.14, 0.03, 'vT/2π.')
    ]
  },
  'l-astro-hubble': {
    minutes: 40,
    pre: [
      spec('Hubble\'s law v = Hd for receding galaxies; simple interpretation as expansion of the universe; estimation of the age of the universe assuming H is constant (3.9.3.2)', 'Qualitative treatment of Big Bang theory including evidence from cosmological microwave background radiation and the relative abundance of H and He', 'Controversy concerning cosmological models; dark energy'),
      keyterms([['Hubble constant H₀', 'Gradient of v against d; about 65 to 70 km s⁻¹ Mpc⁻¹.'], ['CMB', 'Cosmic microwave background: black-body radiation at 2.7 K from all directions.'], ['Big Bang', 'The universe began in a hot, dense state and has expanded and cooled since.']])
    ],
    mid: [
      h('Skill: why age ≈ 1/H₀'),
      diagram(agePic, 'Every galaxy gives the same travel-back time, 1/H₀.'),
      p('**Why this points to a beginning:** if v ∝ d, then d/v is the same for every galaxy. Running the motion backwards, all galaxies would have been together at one time, 1/H₀ ago. It is only an estimate because the expansion rate has not been constant.'),
      table(['Conversion', 'Value'], [['1 Mpc', '3.08 × 10²² m'], ['70 km s⁻¹ Mpc⁻¹', '2.27 × 10⁻¹⁸ s⁻¹'], ['1 year', '3.15 × 10⁷ s'], ['1/H₀ for H₀ = 70', '4.4 × 10¹⁷ s = 1.4 × 10¹⁰ years']]),
      h('Skill: the CMB as evidence'),
      ex('Example: the CMB peak', 'The CMB is a black body at 2.7 K. Find its peak wavelength.', ['Wien: λ_max T = 2.9 × 10⁻³ m K', 'λ_max = 2.9 × 10⁻³ / 2.7'], '1.1 × 10⁻³ m: microwaves'),
      p('**Why the CMB supports the Big Bang:** the early universe was hot and opaque. About 380 000 years after the Big Bang it cooled enough for atoms to form and became transparent, releasing radiation at about 3000 K. Expansion has stretched (redshifted) that radiation by a factor of about 1100, giving a 2.7 K black body that fills all of space evenly, exactly as predicted. A steady-state universe has no natural explanation for it.'),
      watch('In "evidence for the Big Bang" answers, give the observation and then explain how the Big Bang predicts it. An observation alone gets half the credit.')
    ],
    quiz: [
      num('lq-hbx-1', t(12), 2, 'Peak wavelength (mm) of a 2.7 K black body?', 1.07, 0.02, '2.9 × 10⁻³ / 2.7.', 'mm'),
      num('lq-hbx-2', t(12), 3, 'Age estimate (×10¹⁰ years) for H₀ = 70 km s⁻¹ Mpc⁻¹?', 1.4, 0.02, '1/H₀ with H₀ in s⁻¹.'),
      short('lq-hbx-3', t(12), 3, 'Explain why Hubble\'s law suggests the universe had a beginning.', ['d/v = 1/H₀ is the same for all galaxies (B1)', 'So running the expansion backwards, all were together at one time (B1)'], 'Age.', 2)
    ]
  },
  'l-astro-quasars': {
    minutes: 35,
    pre: [
      spec('Quasars as the most distant measurable objects; discovery as bright radio sources; quasars show large optical red shifts; estimation of distance (3.9.3.3)', 'Power output of a quasar is about the same as several galaxies; quasars are believed to be the result of supermassive black holes'),
      keyterms([['Quasar', 'Quasi-stellar radio source: an extremely luminous, distant active galactic nucleus.'], ['Active galactic nucleus', 'A galaxy centre where a supermassive black hole is accreting matter.'], ['Accretion disc', 'Disc of hot matter spiralling into a black hole.']])
    ],
    mid: [
      h('Skill: the engine'),
      diagram(agnPic, 'A quasar is an active galactic nucleus.'),
      p('**Why a black hole can outshine a galaxy:** matter falling towards a supermassive black hole loses enormous gravitational potential energy. Friction in the accretion disc turns this into heat, so the disc glows across the spectrum, from radio to X-rays. Converting mass to radiation this way is far more efficient than fusion.'),
      h('Skill: size from variability'),
      ex('Example: how big can it be?', 'A quasar\'s brightness changes significantly over 1 day. Estimate its maximum size.', ['A change across the whole source cannot happen faster than light can cross it', 'Size ≤ c × t = 3.0 × 10⁸ × 86 400'], '≤ 2.6 × 10¹³ m, about 170 AU: tiny for something brighter than a galaxy'),
      h('Skill: how bright are they?'),
      ex('Example: absolute magnitude of 3C 273', '3C 273 has apparent magnitude 12.9 and distance 690 Mpc. Find its absolute magnitude and compare with a large galaxy (M ≈ −21).', ['M = m − 5 log(d/10) with d = 6.9 × 10⁸ pc', 'M = 12.9 − 5 log(6.9 × 10⁷) = −26.3', 'Difference 5.3 magnitudes: ratio 10^(5.3/2.5) ≈ 130'], 'M ≈ −26.3, about 100 times brighter than a whole large galaxy'),
      watch('Link the chain in explanations: large redshift → large recession speed → (Hubble\'s law) large distance → bright despite distance → huge power.')
    ],
    quiz: [
      num('lq-qsx-1', t(13), 2, 'A quasar varies over 1 day. Maximum size in units of 10¹³ m?', 2.6, 0.05, 'c × 86 400 s.'),
      num('lq-qsx-2', t(13), 3, 'm = 12.9, d = 690 Mpc. Absolute magnitude M?', -26.3, 0.1, 'm − 5 log(d/10).'),
      mcq('lq-qsx-3', t(13), 2, 'Rapid variability tells us a quasar is…', ['compact', 'cold', 'nearby', 'a star'], 'Light-crossing time.')
    ]
  },
  'l-astro-exoplanets': {
    minutes: 35,
    pre: [
      spec('Difficulties in the direct detection of exoplanets (3.9.3.4)', 'Detection techniques will be limited to variation in Doppler shift (radial velocity method) and the transit method', 'Typical light curve'),
      keyterms([['Exoplanet', 'A planet orbiting a star other than the Sun.'], ['Radial velocity method', 'Detects the star\'s periodic Doppler shifts as it orbits the common centre of mass.'], ['Transit method', 'Detects the periodic small dip in a star\'s brightness as a planet crosses it.']])
    ],
    mid: [
      h('Skill: interpreting the transit curve'),
      diagram(transitPic, 'Geometry of a transit and the resulting light curve.'),
      p('**Why depth = (r/R)²:** the star looks like a disc of area πR²; the planet blocks a disc of area πr². The fraction of light lost is the fraction of area covered, πr²/πR² = (r/R)² (ignoring limb darkening). **Why the sloped sides:** the planet takes time to move fully onto and off the disc; the flat bottom is when it is entirely in front.'),
      h('Skill: how small the radial velocity signal is'),
      ex('Example: the Sun\'s wobble', 'Jupiter makes the Sun move at about 12.5 m s⁻¹. Find the shift of the 656.3 nm line seen by a distant observer in the plane of the orbit.', ['Δλ = λv/c = 656.3 × 10⁻⁹ × 12.5 / 3.0 × 10⁸'], '2.7 × 10⁻¹⁴ m: needs extremely stable, precise spectrometers'),
      p('**Comparing the methods:** both favour large planets close to their stars (bigger wobble, bigger dip, shorter period so many cycles can be observed). The transit method also needs an edge-on orbit. Combining them gives the planet\'s radius (transit) and mass (radial velocity), hence its density.'),
      watch('Sketch light curves with a flat line, a sloped fall, a flat bottom, a sloped rise, and repeating dips at equal intervals.')
    ],
    quiz: [
      num('lq-exx-1', t(14), 2, 'A dip of 0.25% for a star of radius 7.0 × 10⁸ m. Planet radius (×10⁷ m)?', 3.5, 0.05, 'r/R = 0.05.'),
      mcq('lq-exx-2', t(14), 2, 'Combining transit and radial velocity data gives the planet\'s…', ['density', 'colour', 'age', 'magnetic field'], 'Radius + mass.'),
      short('lq-exx-3', t(14), 2, 'Explain why both detection methods favour large planets close to their stars.', ['Larger planet: bigger dip / bigger wobble, so easier to detect (B1)', 'Close orbit: shorter period so repeated signals observed sooner, and larger star velocity (B1)'], 'Bias.', 2)
    ]
  }
}

export function extendAstro(lessons: Lesson[]): Lesson[] {
  return lessons.map(l => {
    const x = extras[l.id]
    if (!x) return l
    const blocks = [...l.blocks]
    const at = blocks.findIndex(b => b.type === 'exercise')
    const cut = at === -1 ? blocks.length : at
    return { ...l, minutes: x.minutes ?? l.minutes, blocks: [...x.pre, ...blocks.slice(0, cut), ...x.mid, ...blocks.slice(cut)], quiz: [...(l.quiz ?? []), ...x.quiz] }
  })
}

