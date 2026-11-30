import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, problem, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { absorption, bindingCurve, chainReaction, gammaLevels, inverseSquare, nzPlot, radiusGraphs, reactorPic, rutherfordPaths, rutherfordSetup } from './physicsNucDiagrams'

// AQA 7408 section 3.8 Nuclear physics, full depth (3.8.1.1, .2, .4–.8). 3.8.1.3 Radioactive decay is l-phys-decay in physicsCore.ts.
// Format follows l-mrev-parametric: spec, key terms, recall, taught sections that explain why, worked examples, exercises, exam question, quiz.

const N1 = 'physics-nuclear-1', N2 = 'physics-nuclear-2', N4 = 'physics-nuclear-4', N5 = 'physics-nuclear-5', N6 = 'physics-nuclear-6', N7 = 'physics-nuclear-7', N8 = 'physics-nuclear-8'

export const physicsNuclearLessons: Lesson[] = [
  {
    id: 'l-phys-rutherford', topicId: N1, subject: 'physics', title: 'Rutherford scattering and the nuclear atom', minutes: 60, mode: 'learn',
    intro: 'How do you find out what is inside something far too small to see? You fire things at it and watch how they bounce. This lesson covers the plum pudding model, the Geiger–Marsden α-scattering experiment, exactly what each observation tells you, and how our picture of the atom changed over time.',
    blocks: [
      spec(
        'Qualitative study of Rutherford scattering (3.8.1.1)',
        'Appreciation of how knowledge and understanding of the structure of the nucleus has changed over time (3.8.1.1)'
      ),
      keyterms([
        ['Plum pudding model', 'Thomson\'s model (1904): the atom is a sphere of spread-out positive charge with electrons embedded in it.'],
        ['α particle', 'A helium-4 nucleus: 2 protons and 2 neutrons, charge +2e, relatively massive.'],
        ['Nuclear model', 'Rutherford\'s model (1911): almost all the mass and all the positive charge is in a tiny central nucleus, with electrons far outside it.'],
        ['Deflection / scattering angle θ', 'The angle between the α particle\'s original direction and its direction after passing the nucleus.'],
        ['Coulomb repulsion', 'The electrostatic force between two like charges, F = Qq/(4πε₀r²).']
      ]),
      prior(['What is the charge of an α particle?', '+2e (+3.2 × 10⁻¹⁹ C)'], ['How does electrostatic force vary with distance?', 'F ∝ 1/r²: halve the distance, four times the force'], ['What is the electric potential energy of charges Q and q a distance r apart?', 'Eₚ = Qq/(4πε₀r)']),

      h('Section 1: the model being tested'),
      p('In 1904 J.J. Thomson, who had discovered the electron, proposed the **plum pudding model**: the atom is a ball of positive charge spread evenly through its volume, with negative electrons dotted through it. Overall it is neutral.'),
      p('**What the plum pudding model predicts:** the positive charge is spread thinly over the whole atom, so nowhere is the electric field strong. An α particle passing through should feel only weak, roughly balanced forces, and be deflected by **at most a tiny fraction of a degree**. It should never bounce back.'),

      h('Section 2: the experiment'),
      diagram(rutherfordSetup, 'Geiger and Marsden\'s apparatus (1909). A narrow beam of α particles hits thin gold foil inside a vacuum. A detector (originally a zinc sulphide screen viewed through a microscope) is moved round to count α particles at each angle.'),
      table(['Feature', 'Why it is needed'], [
        ['Vacuum', 'α particles have a range of only a few cm in air: collisions with air molecules would stop or scatter them before the foil'],
        ['Narrow, collimated beam', 'So all α particles start in the same direction and any change in direction is due to the foil'],
        ['Single energy (one source)', 'Deflection depends on speed, so all α must have the same kinetic energy for the pattern to be meaningful'],
        ['Very thin gold foil', 'So each α particle is likely to be scattered by at most one nucleus. Gold can be beaten extremely thin, and its nuclei are heavy with a large charge (Z = 79)'],
        ['Detector moved to many angles', 'To measure how the number of α particles varies with deflection angle']
      ]),

      h('Section 3: the results and what each one means'),
      diagram(rutherfordPaths, 'What happens near a nucleus. Most α particles miss every nucleus by a long way; the closer an α particle\'s path comes to a nucleus, the larger the deflection. Only a near head-on approach turns it back.'),
      table(['Observation', 'Conclusion', 'Why'], [
        ['Almost all α particles passed straight through, undeflected', 'The atom is mostly **empty space**', 'If there were matter or strong fields everywhere, most would be deflected'],
        ['A small number were deflected through large angles', 'The positive charge is concentrated in a **very small** region, so the field near it is very strong', 'A large deflection needs a large force; F ∝ 1/r², so the α must pass very close to a concentrated charge'],
        ['About 1 in 8000 was deflected by more than 90° (bounced back)', 'That small region also contains **most of the mass**', 'To turn a fast, heavy α particle back, the thing it hits must be much more massive than it; electrons (1/7000 of the α mass) could not do this'],
        ['Deflections were symmetrical and repulsive', 'The nucleus is **positively charged**', 'Like charges repel, pushing the α away from the centre']
      ]),
      watch('Each conclusion needs its matching observation. A common lost mark is writing "the nucleus is small and positive" without saying which observation shows "small" (only a few large deflections) and which shows "positive" (repulsion).'),
      p('**Why the electrons do not matter here:** an α particle is about 7300 times as massive as an electron. Hitting an electron is like a bowling ball hitting a table-tennis ball: the α carries on almost undisturbed. All the significant scattering is caused by the nucleus.'),
      tryIt(mcq('lnr-1', N1, 1, 'Which observation shows that most of an atom is empty space?', ['Most α particles passed straight through the foil', 'Some α particles were deflected through large angles', 'A few α particles bounced back', 'The foil became positively charged'], 'Nothing in the way, nothing to deflect them.')),

      h('Section 4: how close does an α get? (link to nuclear radius)'),
      p('For a head-on collision the α particle slows as it approaches, stops momentarily at the **distance of closest approach** d, and is pushed back. At that instant all its kinetic energy has become electric potential energy:'),
      f('Eₖ = Qq / (4πε₀d),  where Q = Ze (nucleus) and q = 2e (α)', 'Energy conservation at closest approach'),
      ex('Example 4.1', 'A 5.0 MeV α particle is fired head-on at a gold nucleus (Z = 79). Find the distance of closest approach.',
        ['Convert the energy: 5.0 MeV = 5.0 × 10⁶ × 1.60 × 10⁻¹⁹ = 8.0 × 10⁻¹³ J', 'Set Eₖ = Qq/(4πε₀d), so d = Qq/(4πε₀Eₖ)', 'Q = 79 × 1.60 × 10⁻¹⁹ C, q = 2 × 1.60 × 10⁻¹⁹ C', 'd = (8.99 × 10⁹ × 79 × 2 × (1.60 × 10⁻¹⁹)²) / 8.0 × 10⁻¹³', 'Why this is only an upper limit for the radius: the α stopped before touching the nucleus, so the nucleus must be smaller than d'],
        'd = 4.6 × 10⁻¹⁴ m (about 46 fm); the gold nucleus is in fact about 7 fm in radius'),
      p('This tells us the nucleus is at most about 10⁻¹⁴ m across, while the atom is about 10⁻¹⁰ m. The nucleus is roughly **10 000 times smaller** than the atom (a pea in the middle of a football stadium). The method and its limitations are covered more fully in the nuclear radius lesson.'),

      h('Section 5: how the model changed over time'),
      table(['Date', 'Model', 'Evidence that led to it'], [
        ['~400 BC / 1803', 'Atoms as solid, indivisible spheres (Democritus; Dalton)', 'Chemical reactions combine elements in fixed ratios'],
        ['1897–1904', 'Plum pudding (Thomson)', 'Discovery of the electron: atoms contain smaller, negative particles, so there must be positive charge too'],
        ['1911', 'Nuclear model (Rutherford)', 'α scattering: tiny, dense, positive nucleus'],
        ['1913', 'Electrons in fixed energy levels (Bohr)', 'Line spectra: electrons only have certain energies'],
        ['1919 / 1932', 'Protons, then neutrons (Rutherford; Chadwick)', 'Hydrogen nuclei knocked out of nitrogen; the nucleus had too much mass for its charge alone'],
        ['Later', 'Quarks inside nucleons; quantum model of electrons', 'High-energy electron scattering (deep inelastic scattering)']
      ]),
      tip('This is how science works: a model makes predictions; an experiment tests them; a result the model cannot explain (here, α particles bouncing back) forces a new model. Rutherford said it was "as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you".'),
      exercise('Exercise · Rutherford scattering', [
        q('Describe the plum pudding model of the atom.', 'A sphere of positive charge spread throughout, with electrons embedded in it'),
        q('Explain why the experiment was carried out in a vacuum.', 'α particles would be absorbed/scattered by air molecules (range only a few cm), so they would not reach the foil and detector reliably'),
        q('State what conclusion was drawn from the fact that a few α particles were deflected by more than 90°.', 'Most of the mass and all the positive charge is concentrated in a very small nucleus'),
        q('Find the distance of closest approach of a 4.0 MeV α particle to a silver nucleus (Z = 47).', '3.4 × 10⁻¹⁴ m'),
        q('Explain why the plum pudding model cannot account for α particles being scattered through large angles.', 'The positive charge is spread out, so the electric field everywhere in the atom is weak; the force on an α would be too small to deflect it through a large angle, let alone turn it back', undefined, 'P'),
        q('Explain why the gold foil had to be very thin.', 'So that each α particle interacts with only one nucleus; multiple scatterings would make the angles impossible to interpret', undefined, 'P'),
        q('An α particle of higher energy is used. Explain the effect on the distance of closest approach, and why there is a limit to how high the energy can usefully be.', 'd is inversely proportional to Eₖ so it decreases. At high enough energy the α reaches the nucleus and the strong nuclear force acts, so it no longer obeys Coulomb\'s law and the simple calculation fails', undefined, 'E')
      ]),
      exam('In the Rutherford scattering experiment, α particles were directed at a thin gold foil.\n(a) Describe the main observations. [3]\n(b) Explain how these observations led to the nuclear model of the atom. [3]', 6,
        ['(a) Most α particles passed straight through / undeflected (1)', '(a) Some were deflected through small angles, a few through large angles (1)', '(a) A very small number (about 1 in 8000) were deflected by more than 90° / back towards the source (1)', '(b) Most pass through: the atom is mostly empty space (1)', '(b) Large deflections: the positive charge is concentrated in a very small volume / nucleus (1)', '(b) Back-scattering: the nucleus contains most of the mass of the atom (1)'],
        'Pair each observation with its conclusion. "Bounce back" alone, without saying "a very small number", does not get the mark.'),
      link('PMT\'s notes and Isaac Physics questions on Rutherford scattering go well with this lesson: open them from the Notes tab on this topic.')
    ],
    summary: ['Plum pudding: spread-out positive charge with embedded electrons; predicts only tiny deflections', 'Vacuum, collimated mono-energetic α beam, thin gold foil, detector moved round', 'Most straight through: mostly empty space', 'Few large deflections: positive charge concentrated in a tiny nucleus', 'About 1 in 8000 back: nucleus has most of the mass', 'Closest approach: Eₖ = Qq/(4πε₀d) gives an upper limit for nuclear radius (~10⁻¹⁴ m)'],
    checks: [mcq('lc-nr-1', N1, 2, 'Why could electrons in the gold atoms not cause the large deflections observed?', ['Electrons are far less massive than α particles', 'Electrons have no charge', 'Electrons are inside the nucleus', 'Electrons attract α particles too strongly'], 'A light electron cannot turn back a massive α.')],
    quiz: [
      mcq('lq-nr-1', N1, 1, 'What did the back-scattering of a few α particles show?', ['The nucleus contains most of the atom\'s mass in a tiny volume', 'Atoms are mostly empty space', 'Electrons orbit the nucleus', 'Nuclei contain neutrons'], 'Only a massive, concentrated object can turn an α back.'),
      mcq('lq-nr-2', N1, 2, 'Why was gold chosen for the foil?', ['It can be made extremely thin and has heavy, highly charged nuclei', 'It is radioactive', 'It is a good electrical conductor', 'It does not absorb α particles at all'], 'Thinness gives single scattering; Z = 79 gives strong scattering.'),
      num('lq-nr-3', N1, 3, 'A 7.7 MeV α particle approaches a gold nucleus (Z = 79) head-on. Find the distance of closest approach in fm (1 fm = 10⁻¹⁵ m).', 29.5, 0.6, 'd = 2 × 79 × e² / (4πε₀ × 7.7 × 1.60 × 10⁻¹³) = 2.95 × 10⁻¹⁴ m = 29.5 fm.', 'fm'),
      short('lq-nr-4', N1, 2, 'State two conclusions from Rutherford scattering and the observation that supports each.', ['Atom mostly empty space: most α undeflected', 'Small, positive, massive nucleus: few large deflections / a very few back-scattered'], 'Observation + conclusion pairs.', 2)
    ]
  },

  {
    id: 'l-phys-radiation', topicId: N2, subject: 'physics', title: 'α, β and γ radiation: properties, inverse-square law and safety', minutes: 75, mode: 'learn',
    intro: 'The three kinds of nuclear radiation behave very differently because they are very different things: a heavy charged particle, a light charged particle and a photon. This lesson explains their ionising and penetrating powers from what they are, how to identify them experimentally, the inverse-square law for γ (Required Practical 12), background radiation, and how to handle sources safely.',
    blocks: [
      spec(
        'Their properties and experimental identification using simple absorption experiments; applications, e.g. to relative hazards of exposure to humans (3.8.1.2)',
        'Applications also include thickness measurements of aluminium foil, paper and steel (3.8.1.2)',
        'Inverse-square law for γ radiation: I = k/x²; experimental verification of the inverse-square law (3.8.1.2)',
        'Applications, e.g. to safe handling of radioactive sources (3.8.1.2)',
        'Background radiation; examples of its origins and experimental elimination from calculations (3.8.1.2)',
        'Required practical 12: investigation of the inverse-square law for γ radiation'
      ),
      keyterms([
        ['Ionisation', 'Removing electrons from atoms, leaving ions. Ionising radiation damages cells by ionising molecules such as DNA.'],
        ['Range', 'The distance radiation travels through a material before it is absorbed (it has lost all its energy).'],
        ['Background radiation', 'Radiation present all the time from natural and artificial sources, which must be subtracted from measurements.'],
        ['Count rate', 'Number of counts per unit time recorded by a detector such as a Geiger–Müller (GM) tube.'],
        ['Inverse-square law', 'For a point source of γ, intensity I = k/x², where x is the distance from the source.'],
        ['Corrected count rate', 'Measured count rate minus the background count rate.']
      ]),
      prior(['What is an α particle?', 'A helium nucleus: 2 protons + 2 neutrons, charge +2e'], ['What is a β⁻ particle?', 'A fast electron emitted from the nucleus'], ['What is a γ ray?', 'A high-energy electromagnetic photon emitted from the nucleus']),

      h('Section 1: properties come from what each radiation is'),
      table(['', 'α', 'β⁻ (β⁺)', 'γ'], [
        ['Nature', 'Helium nucleus ⁴₂He', 'Electron (positron)', 'EM photon'],
        ['Charge', '+2e', '−e (+e)', '0'],
        ['Mass', '≈ 4 u (heavy)', '≈ 0.00055 u (light)', '0'],
        ['Typical speed', '≈ 5% of c', 'Up to ≈ 99% of c', 'c'],
        ['Ionising power', 'Very strong', 'Moderate', 'Weak'],
        ['Range in air', 'A few cm', 'About 1 m (varies)', 'Effectively unlimited; intensity falls as 1/x²'],
        ['Stopped by', 'Paper, skin', 'A few mm of aluminium', 'Never fully: reduced by several cm of lead or metres of concrete'],
        ['Deflection in a field', 'Small (heavy)', 'Large, opposite way to α', 'None']
      ]),
      p('**Why α ionises so strongly:** it has a large charge (+2e), so it exerts a large force on electrons it passes; and it is slow and heavy, so it spends a long time near each atom. It creates several thousand ion pairs per mm of air. Each ionisation costs energy (about 30 eV in air), so it loses its few MeV within a few centimetres. **Strong ionisation and short range are the same fact.**'),
      p('**Why β is in between:** smaller charge (−e) and much faster, so less time near each atom, fewer ionisations per mm and a longer range. **Why γ penetrates furthest:** it is uncharged, so it does not interact continuously; a photon travels until it happens to interact with an atom (and is then absorbed or scattered). That is why a beam is reduced gradually and never cut off completely.'),
      diagram(absorption, 'Penetration. α is stopped by paper; β by a few millimetres of aluminium; γ is only reduced, even by several centimetres of lead.'),

      h('Section 2: identifying radiation by absorption'),
      ex('Example 2.1: identifying an unknown source', 'Readings from a GM tube 3 cm from a source (background 20 counts per minute): no absorber 820; paper 815; 5 mm aluminium 22; 2 cm lead 21. What does the source emit?',
        ['Correct for background first: 800, 795, 2, 1 counts per minute.', 'Paper hardly changes it (800 → 795): there is no significant α (or the α is not reaching the tube, but at 3 cm α would be detected).', '5 mm aluminium cuts it to almost zero: the source emits β.', 'After aluminium the count is at background: no γ. (γ would pass through aluminium.)', 'Why we keep the distance short and fixed: α has a range of only a few cm in air, so a long distance would hide it.'],
        'A pure β emitter'),
      watch('Always **subtract background** before comparing readings. A reading of 22 counts per minute with a background of 20 is essentially zero, not "a little γ".'),
      h('Section 3: applications of penetration'),
      p('**Thickness monitoring:** a source on one side of a sheet being made, a detector on the other. If the sheet gets thicker, more radiation is absorbed and the count rate falls; the machine adjusts the rollers. The radiation must be partly absorbed by the material, so that a small change in thickness gives a measurable change in count:'),
      table(['Material', 'Radiation', 'Why'], [
        ['Paper', 'β', 'α would be stopped completely; γ would pass through almost unaffected'],
        ['Aluminium foil', 'β', 'Thin foil absorbs a measurable fraction of β'],
        ['Steel sheet', 'γ', 'β would be stopped completely by steel']
      ]),
      p('**Relative hazards to humans:** outside the body, α is the least dangerous (stopped by the dead outer layer of skin) and γ the most (reaches organs). **Inside** the body (swallowed or inhaled) α is the most dangerous, because all its energy is deposited in a small volume of living tissue, causing intense local ionisation.'),

      h('Section 4: the inverse-square law for γ'),
      p('A point source emits γ photons equally in all directions. At distance x they are spread over a sphere of area 4πx². So the intensity (power per unit area, or photons per second per unit area) is:'),
      f('I = k / x²', 'Inverse-square law for γ (k is a constant for the source)'),
      p('**Why only γ:** α and β are absorbed by the air within a metre, so their intensity falls much faster than 1/x². γ is hardly absorbed by air, so only the spreading out matters.'),
      ex('Example 4.1', 'A γ source gives a corrected count rate of 400 counts per minute at 10 cm. Find the corrected count rate at 25 cm.',
        ['C ∝ 1/x², so C₂ = C₁ × (x₁/x₂)²', 'C₂ = 400 × (10/25)² = 400 × 0.16'],
        '64 counts per minute'),
      h('Required Practical 12: verifying the inverse-square law'),
      p('Measure the background count rate first (no source nearby, e.g. over 10 minutes). Place the γ source (e.g. cobalt-60) in front of a GM tube on a ruler; record counts over a fixed time at a range of distances, and subtract background from each.'),
      p('**The problem:** you cannot measure x exactly, because the radioactive material sits somewhere inside its holder and the detecting point is somewhere inside the GM tube. So the true distance is x + c, where x is what you measure and c is an unknown offset. Then:'),
      f('C = k / (x + c)²  ⟹  1/√C = (x + c)/√k', 'Rearranged into straight-line form'),
      diagram(inverseSquare, 'Left: count rate falls as 1/x². Right: plotting 1/√C against measured distance x gives a straight line; the law is verified if it is straight, and the negative x-intercept is the offset c.'),
      p('**Why this graph:** 1/√C = (1/√k) x + c/√k is in the form y = mx + b. A straight line confirms the inverse-square law, and the x-intercept (−c) corrects for the hidden offset. Because decay is random, count over long enough times to get large counts (uncertainty ≈ √N) and repeat.'),
      h('Section 5: background radiation'),
      table(['Source', 'Natural or artificial'], [
        ['Radon gas from rocks such as granite (largest contribution in the UK)', 'Natural'],
        ['Rocks and building materials', 'Natural'],
        ['Cosmic rays from space', 'Natural'],
        ['Food and drink (e.g. potassium-40, carbon-14)', 'Natural'],
        ['Medical uses (X-rays, scans)', 'Artificial'],
        ['Nuclear weapons testing, nuclear accidents and power industry', 'Artificial (small)']
      ]),
      h('Section 6: safe handling of sources'),
      p('The aim is to keep dose as low as reasonably practicable. **Distance** is the most effective protection against γ because of the inverse-square law: doubling the distance quarters the dose. So:'),
      table(['Precaution', 'Why'], [
        ['Use long-handled tongs; never touch sources', 'Increases distance (inverse-square) and stops contamination of skin'],
        ['Keep sources in lead-lined boxes when not in use', 'Shielding absorbs radiation'],
        ['Minimise time of exposure', 'Dose is proportional to time'],
        ['Point sources away from people', 'Avoids direct exposure'],
        ['Label, log and store sources securely; wash hands after', 'Prevents loss, misuse and ingestion']
      ]),
      exercise('Exercise · α, β and γ', [
        q('Explain why α particles have a short range in air.', 'They are strongly ionising (large charge, slow), so they lose energy quickly with each ionisation and stop within a few cm'),
        q('A source\'s count rate is unchanged by paper, falls significantly with 3 mm aluminium, but remains above background behind 10 mm aluminium. What does it emit?', 'β and γ (no α)'),
        q('Which radiation would be used to monitor the thickness of steel sheet, and why?', 'γ: β would be completely absorbed by steel; γ is partially absorbed, so changes in thickness change the count rate'),
        q('A γ source gives 900 counts per minute (corrected) at 20 cm. Find the count rate at 60 cm.', '100 counts per minute'),
        q('Explain why the inverse-square law does not apply to β radiation in air.', 'β is absorbed by air over distances of order 1 m, so intensity falls faster than 1/x²', undefined, 'P'),
        q('In Required Practical 12, explain why a graph of 1/√C against x is plotted rather than C against x.', 'It gives a straight line if C = k/(x + c)², which is easy to test, and the x-intercept gives the unknown offset c between measured and true distance', undefined, 'P'),
        q('Explain why an α source is less dangerous than a γ source outside the body, but more dangerous inside.', 'Outside, α is stopped by the dead outer skin layer, while γ reaches organs. Inside, α deposits all its energy in a small volume of living tissue causing intense ionisation and damage, while γ mostly passes out of the body', undefined, 'E')
      ]),
      exam('A student investigates how the count rate from a γ source varies with distance x from a Geiger–Müller tube.\n(a) Describe how the student should correct the readings for background radiation. [2]\n(b) Explain why the student plots 1/√C against x, and how the graph shows the inverse-square law is obeyed. [3]\n(c) State and explain one safety precaution. [2]', 7,
        ['(a) Measure count over a long time with no source present (1)', '(a) Subtract the background count rate from each reading (1)', '(b) C = k/(x + c)², so 1/√C = (x + c)/√k (1)', '(b) A straight line shows the inverse-square law is obeyed (1)', '(b) The x-intercept gives −c, the systematic error in measured distance (1)', '(c) Use tongs / keep source at arm\'s length / store in lead box when not in use / minimise time (1)', '(c) Increases distance so intensity falls as 1/x² / shielding absorbs radiation / dose ∝ time (1)']),
      link('PMT\'s notes on α, β and γ radiation and the Required Practical 12 method sheet: open them from the Notes tab on this topic.')
    ],
    summary: ['α: He nucleus, +2e, strongly ionising, a few cm in air, stopped by paper', 'β⁻: electron, −e, moderately ionising, ~1 m in air, stopped by a few mm Al', 'γ: photon, weakly ionising, reduced by cm of lead, never stopped completely', 'Strong ionisation ⟺ short range: energy is lost with each ionisation', 'Thickness monitoring: β for paper/foil, γ for steel', 'γ obeys I = k/x²; RP12: plot 1/√C against x, intercept gives offset', 'Always subtract background; radon is the largest UK source', 'Safety: distance (tongs), shielding, short time, secure storage'],
    checks: [mcq('lc-nrad-1', N2, 2, 'Why does γ radiation obey the inverse-square law in air but α does not?', ['γ is hardly absorbed by air; α is absorbed within a few cm', 'γ travels faster', 'α is uncharged', 'γ has a longer half-life'], 'Only spreading out affects γ in air.')],
    quiz: [
      mcq('lq-nrad-1', N2, 1, 'Which radiation is the most ionising?', ['α', 'β⁻', 'γ', 'All equal'], 'Large charge and slow speed.'),
      mcq('lq-nrad-2', N2, 2, 'Which radiation is used to monitor the thickness of paper during manufacture?', ['β', 'α', 'γ', 'Any of them'], 'Paper absorbs a measurable fraction of β.'),
      num('lq-nrad-3', N2, 2, 'A γ source gives 480 counts per minute (corrected) at 0.10 m. What is the corrected count rate at 0.40 m?', 30, 0.5, '480 × (0.10/0.40)² = 480/16 = 30.', 'counts per minute'),
      mcq('lq-nrad-4', N2, 1, 'What is the largest source of background radiation in the UK?', ['Radon gas', 'Medical X-rays', 'Nuclear power', 'Cosmic rays'], 'Radon from rocks.'),
      short('lq-nrad-5', N2, 2, 'Explain why distance is an effective way of reducing exposure to a γ source.', ['Intensity follows the inverse-square law', 'Doubling the distance reduces intensity/dose to a quarter'], 'I = k/x².', 2)
    ]
  },

  {
    id: 'l-phys-instability', topicId: N4, subject: 'physics', title: 'Nuclear instability: the N–Z graph, decay equations and excited nuclei', minutes: 60, mode: 'learn',
    intro: 'Why are some nuclei stable for ever while others decay in microseconds, and how do you know which way an unstable nucleus will decay? This lesson uses the graph of N against Z to explain α, β⁻, β⁺ and electron capture, writes the decay equations properly (including the neutrinos), and explains γ emission from excited nuclei and why technetium-99m is so useful.',
    blocks: [
      spec(
        'Graph of N against Z for stable nuclei (3.8.1.4)',
        'Possible decay modes of unstable nuclei including α, β⁺, β⁻ and electron capture (3.8.1.4)',
        'Changes of N and Z caused by radioactive decay and representation in simple decay equations (3.8.1.4)',
        'Existence of nuclear excited states; γ ray emission; application, e.g. use of technetium-99m as a γ source in medical diagnosis (3.8.1.4)'
      ),
      keyterms([
        ['Nucleon number A', 'Number of protons + neutrons.'],
        ['Proton number Z', 'Number of protons; defines the element.'],
        ['Neutron number N', 'N = A − Z.'],
        ['Line (band) of stability', 'The region of the N–Z graph where stable nuclei lie.'],
        ['Electron capture', 'A proton in the nucleus captures an inner-shell electron and becomes a neutron, emitting a neutrino: p + e⁻ → n + νₑ.'],
        ['Excited state', 'A nucleus with more energy than its ground state; it de-excites by emitting a γ photon.'],
        ['Metastable state', 'An excited state that lasts a relatively long time (e.g. Tc-99m, hours) before emitting γ.']
      ]),
      prior(['What forces act between nucleons?', 'The strong nuclear force (attractive between all nucleons at ~1 fm, repulsive below ~0.5 fm) and electrostatic repulsion between protons'], ['Write the quark change in β⁻ decay.', 'udd → uud: a down quark becomes an up quark (n → p + e⁻ + ν̄ₑ)'], ['Which particles are leptons?', 'Electrons, muons, neutrinos and their antiparticles']),

      h('Section 1: why some nuclei are unstable'),
      p('Every nucleon attracts its immediate neighbours by the **strong nuclear force**, which has a very short range (about 3 fm). Every proton repels **every other proton** in the nucleus by the electrostatic force, which has an infinite range. That difference is the key:'),
      p('In a small nucleus, every nucleon is close to most of the others, so equal numbers of protons and neutrons are stable (N ≈ Z). In a big nucleus, the repulsion between protons adds up across the whole nucleus, but each nucleon only feels the strong force from its near neighbours. Extra neutrons add strong-force attraction **without** adding repulsion, so heavy stable nuclei need **more neutrons than protons**. Beyond Z = 82 (lead), no number of neutrons is enough: every heavier nucleus is unstable.'),
      diagram(nzPlot, 'The N–Z graph. Stable nuclei lie along a band that starts at N = Z and curves upwards (N/Z ≈ 1.5 for lead). Nuclei above the band have too many neutrons and decay by β⁻; below it, too many protons, β⁺ or electron capture; very heavy nuclei decay by α.'),

      h('Section 2: the decay modes and which way they move'),
      table(['Decay', 'Who does it', 'Change', 'Effect on Z and N', 'Moves on the graph'], [
        ['α', 'Very heavy nuclei (mostly Z > 82)', 'Emits ⁴₂He', 'Z − 2, N − 2 (A − 4)', 'Diagonally down-left, towards smaller nuclei'],
        ['β⁻', 'Too many neutrons (above the band)', 'n → p + e⁻ + ν̄ₑ', 'Z + 1, N − 1 (A same)', 'Down-right, towards the band'],
        ['β⁺', 'Too many protons (below the band)', 'p → n + e⁺ + νₑ', 'Z − 1, N + 1 (A same)', 'Up-left, towards the band'],
        ['Electron capture', 'Too many protons', 'p + e⁻ → n + νₑ', 'Z − 1, N + 1 (A same)', 'Same as β⁺'],
        ['γ', 'Nucleus in an excited state', 'Emits a photon', 'No change', 'Does not move']
      ]),
      p('**Why each decay "fixes" the nucleus:** a neutron-rich nucleus turns a neutron into a proton (β⁻), increasing Z and decreasing N, moving it towards the band. A proton-rich nucleus does the reverse (β⁺ or electron capture). An oversized nucleus sheds two protons and two neutrons at once (α): the α particle is so tightly bound that ejecting it releases energy.'),

      h('Section 3: writing decay equations'),
      p('In every equation **nucleon number A and charge are conserved**, and so is **lepton number** (which is why the neutrino or antineutrino appears).'),
      ex('Example 3.1: α decay', 'Radium-226 (Z = 88) decays by α emission. Write the equation.',
        ['A: 226 = 222 + 4, so the daughter has A = 222', 'Z: 88 = 86 + 2, so the daughter has Z = 86, which is radon', 'Why no neutrino: no lepton is created, so lepton number is already conserved'],
        '²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He'),
      ex('Example 3.2: β⁻ decay', 'Carbon-14 (Z = 6) decays by β⁻ emission. Write the equation.',
        ['A unchanged: 14', 'Z increases by 1: 7, which is nitrogen', 'Charge: 6 = 7 + (−1) ✓', 'Lepton number: 0 = 0 + 1 + (−1) ✓: an electron (+1) needs an electron antineutrino (−1)'],
        '¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̄ₑ'),
      ex('Example 3.3: β⁺ decay and electron capture', 'Fluorine-18 (Z = 9) decays by β⁺. Potassium-40 (Z = 19) can decay by electron capture. Write both equations.',
        ['β⁺: Z decreases by 1 to 8 (oxygen), A unchanged', 'Lepton number: positron −1, so a neutrino (+1) is emitted', 'Electron capture: the electron is on the left; Z falls by 1 to 18 (argon)', 'Lepton number: electron (+1) on the left, neutrino (+1) on the right ✓'],
        '¹⁸₉F → ¹⁸₈O + ⁰₊₁e + νₑ;  ⁴⁰₁₉K + ⁰₋₁e → ⁴⁰₁₈Ar + νₑ'),
      watch('β⁻ emits an **anti**neutrino; β⁺ and electron capture emit a neutrino. Getting this wrong costs the mark even if the nuclei are correct.'),
      p('**Why we know the neutrino exists:** β particles from one isotope come out with a **continuous range** of kinetic energies, up to a maximum. If only the electron and the daughter nucleus were produced, energy and momentum conservation would force the electron to have one fixed energy. Pauli proposed (1930) that a third, almost undetectable particle carries away the rest. It was finally detected in 1956.'),
      tryIt(mcq('lnin-1', N4, 2, 'A nucleus lies above the band of stability on an N–Z graph. How is it most likely to decay?', ['β⁻', 'β⁺', 'Electron capture', 'γ only'], 'Above the band means too many neutrons; β⁻ converts a neutron into a proton.')),

      h('Section 4: excited nuclei and γ emission'),
      p('After α or β decay the daughter nucleus is often left in an **excited state**: its nucleons are in a higher-energy arrangement, just as an atom\'s electrons can be excited. Nuclei have discrete energy levels, like atoms, but the gaps are about a million times bigger (keV to MeV, not eV). The nucleus drops to lower levels by emitting **γ photons**, each with energy equal to the gap between two levels.'),
      diagram(gammaLevels, 'Cobalt-60 β⁻ decays to an excited state of nickel-60, which reaches its ground state by emitting two γ photons of 1.17 MeV and 1.33 MeV. The γ energies are exact, giving a line spectrum.'),
      p('**Why γ comes "with" α and β:** the γ is emitted by the daughter, almost immediately after the decay (usually within 10⁻¹² s). So a source labelled "β emitter" may also give γ.'),
      h('Section 5: technetium-99m in medicine'),
      p('Some excited states are **metastable**: they last much longer before emitting γ. Technetium-99m (m for metastable) is made when molybdenum-99 β⁻ decays. It stays excited with a half-life of about **6 hours**, then emits a **140 keV γ** photon and becomes ordinary Tc-99. It is the most widely used medical tracer:'),
      table(['Property of Tc-99m', 'Why it is ideal for diagnosis'], [
        ['Emits γ only (no α or β)', 'γ leaves the body to be detected by a gamma camera; there are no charged particles to deposit dose inside the patient'],
        ['Half-life about 6 h', 'Long enough to prepare, inject and scan; short enough that activity falls to a low level within a day or two'],
        ['140 keV photon energy', 'Penetrating enough to escape the body, low enough to be detected efficiently'],
        ['Can be bonded to many chemicals', 'Targets particular organs (bone, heart, kidneys)'],
        ['Produced on site from Mo-99 (half-life 66 h) in a generator', 'Hospitals can "milk" fresh Tc-99m daily from one delivery']
      ]),
      exercise('Exercise · Nuclear instability', [
        q('Explain why heavy stable nuclei have more neutrons than protons.', 'Protons repel all other protons (long-range), but the strong force acts only between neighbours; extra neutrons add attraction without adding repulsion'),
        q('Complete: ²³⁸₉₂U → ? + ⁴₂He', '²³⁴₉₀Th'),
        q('Write the equation for the β⁻ decay of strontium-90 (Z = 38) to yttrium.', '⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e + ν̄ₑ'),
        q('A nucleus decays by electron capture. State the changes in A, Z and N.', 'A unchanged, Z decreases by 1, N increases by 1'),
        q('Explain how the β⁻ energy spectrum provided evidence for the neutrino.', 'β energies are continuous up to a maximum; with only two products the electron would have a single energy, so a third particle must share the energy', undefined, 'P'),
        q('Explain why the γ photons from a nucleus have discrete energies.', 'Nuclei have discrete energy levels; a γ photon\'s energy equals the difference between two levels', undefined, 'P'),
        q('Explain why an α emitter with a 6-hour half-life would be unsuitable as a medical tracer, even though its half-life matches Tc-99m.', 'α would not escape the body, so it could not be detected outside; it is strongly ionising, so it would give a large dose to the tissue around it', undefined, 'E')
      ]),
      exam('Technetium-99m is used in medical diagnosis.\n(a) Explain what is meant by the "m" in technetium-99m and why the nucleus emits γ radiation. [2]\n(b) Give three reasons why technetium-99m is suitable for medical diagnosis. [3]\n(c) Molybdenum-99 (Z = 42) decays to technetium-99 by β⁻ emission. Write the decay equation. [2]', 7,
        ['(a) Metastable: an excited state that lasts a relatively long time (1)', '(a) The nucleus loses its excess energy by emitting a γ photon (energy = difference between levels) (1)', '(b) Emits only γ, which can leave the body and be detected (1)', '(b) Half-life (6 h) long enough to carry out the procedure but short enough to limit dose (1)', '(b) Weakly ionising / no α or β so little damage; can be attached to chemicals to target organs; produced on site from Mo-99 (1)', '(c) ⁹⁹₄₂Mo → ⁹⁹₄₃Tc + ⁰₋₁e (1)', '(c) + ν̄ₑ (electron antineutrino) (1)']),
      link('PMT\'s notes on nuclear instability: open them from the Notes tab on this topic.')
    ],
    summary: ['Strong force is short range; electrostatic repulsion is long range, so heavy nuclei need N > Z; all Z > 82 unstable', 'Above band (neutron-rich): β⁻, Z + 1, N − 1', 'Below band (proton-rich): β⁺ or electron capture, Z − 1, N + 1', 'Very heavy: α, Z − 2, N − 2', 'Conserve A, charge and lepton number: β⁻ gives ν̄ₑ, β⁺ and EC give νₑ', 'Continuous β spectrum is the evidence for the neutrino', 'Excited daughters emit γ of exact energies; Tc-99m is metastable (6 h, 140 keV γ)'],
    checks: [mcq('lc-nin-1', N4, 2, 'In electron capture, which particle is emitted?', ['An electron neutrino', 'An electron', 'A positron', 'An α particle'], 'p + e⁻ → n + νₑ.')],
    quiz: [
      mcq('lq-nin-1', N4, 1, 'Which decay leaves both A and Z unchanged?', ['γ emission', 'α decay', 'β⁻ decay', 'Electron capture'], 'Only energy is released.'),
      mcq('lq-nin-2', N4, 2, 'Which particle accompanies β⁺ emission?', ['An electron neutrino', 'An electron antineutrino', 'An electron', 'A proton'], 'Positron (lepton number −1) needs a neutrino (+1).'),
      num('lq-nin-3', N4, 2, 'U-238 (Z = 92) decays by α emission, then the daughter decays by two β⁻ emissions. What is the proton number of the final nucleus?', 92, 0, '92 − 2 + 1 + 1 = 92 (it is uranium-234).'),
      mcq('lq-nin-4', N4, 2, 'Why do all nuclei with Z > 82 decay?', ['Electrostatic repulsion between protons outweighs the short-range strong force', 'They contain too few protons', 'The strong force becomes repulsive', 'They have too many electrons'], 'Repulsion acts across the whole nucleus.'),
      short('lq-nin-5', N4, 2, 'Explain why technetium-99m emits γ radiation only.', ['It is a metastable excited state of Tc-99', 'It loses energy by emitting a photon, so A and Z do not change and no particle is emitted'], 'Excited state de-excites.', 2)
    ]
  },

  {
    id: 'l-phys-radius', topicId: N5, subject: 'physics', title: 'Nuclear radius and density: closest approach, electron diffraction and R = R₀A^(1/3)', minutes: 65, mode: 'learn',
    intro: 'How big is a nucleus, and how could anyone measure something 10⁻¹⁵ m across? This lesson covers two methods (α closest approach and electron diffraction) and why the second is better, how radius depends on nucleon number, the log graph that proves it, and the startling result that every nucleus has the same density.',
    blocks: [
      spec(
        'Estimate of radius from closest approach of alpha particles and determination of radius from electron diffraction (3.8.1.5)',
        'Knowledge of typical values for nuclear radius (3.8.1.5)',
        'Students will need to be familiar with the Coulomb equation for the closest approach estimate (3.8.1.5)',
        'Dependence of radius on nucleon number: R = R₀A^(1/3) derived from experimental data (3.8.1.5)',
        'Interpretation of equation as evidence for constant density of nuclear material (3.8.1.5)',
        'Calculation of nuclear density (3.8.1.5)',
        'Students should be familiar with the graph of intensity against angle for electron diffraction by a nucleus (3.8.1.5)'
      ),
      keyterms([
        ['Distance of closest approach', 'The minimum separation of an α particle and a nucleus in a head-on collision, where all Eₖ has become electric potential energy.'],
        ['Electron diffraction', 'High-energy electrons behave as waves and diffract around nuclei, producing a pattern with minima.'],
        ['de Broglie wavelength', 'λ = h/p; for electrons with E ≫ mₑc², λ ≈ hc/E.'],
        ['R₀', 'A constant (about 1.2 fm, though questions may use values from 1.0 to 1.4 fm), the radius of a single nucleon.'],
        ['femtometre (fm)', '10⁻¹⁵ m.']
      ]),
      prior(['Eₚ between charges Q and q at separation r?', 'Qq/(4πε₀r)'], ['Condition for the first minimum when light passes a circular obstacle?', 'Diffraction is significant when λ is comparable to the obstacle size; the angle of the first minimum depends on λ/size'], ['Volume of a sphere?', '(4/3)πr³']),

      h('Section 1: method 1, closest approach of α particles'),
      p('As in the Rutherford lesson: at closest approach in a head-on collision, all the α particle\'s kinetic energy has become electric potential energy, so d = Qq/(4πε₀Eₖ). For a 5.0 MeV α and gold this gives d ≈ 4.6 × 10⁻¹⁴ m.'),
      table(['Limitation of the closest-approach method', 'Why it matters'], [
        ['It gives only an **upper limit**', 'The α stops before touching the nucleus, so the true radius is smaller than d'],
        ['α particles are hadrons (feel the strong force)', 'If they get close enough to touch the nucleus, the strong force acts and Coulomb\'s law no longer describes the interaction'],
        ['The α particle has finite size', 'd is between two centres, not to the surface'],
        ['Recoil of the nucleus', 'Some energy goes into the nucleus\'s motion, so not all Eₖ becomes Eₚ (small for gold)']
      ]),

      h('Section 2: method 2, electron diffraction'),
      p('Electrons are **leptons**: they do not feel the strong force, so they probe the nucleus only through the electric force, which we understand exactly. Accelerated to hundreds of MeV, their de Broglie wavelength is about 10⁻¹⁵ m, comparable to the size of a nucleus, so they **diffract** around it like light around a small circular obstacle.'),
      f('λ = h/p ≈ hc/E   (for E ≫ 0.511 MeV, as the electrons are relativistic)', 'Wavelength of high-energy electrons'),
      diagram(radiusGraphs, 'Left: intensity of scattered electrons against angle falls overall but has a clear first minimum. Right: radii found this way plotted against A^(1/3) lie on a straight line through the origin, so R = R₀A^(1/3).'),
      f('sin θ ≈ 0.61λ / R', 'Angle of the first minimum (given if needed)'),
      watch('The intensity graph never reaches zero at the minimum (unlike a perfect diffraction pattern), because the nucleus has a fuzzy edge rather than a sharp one, and it falls steadily with angle overall.'),
      ex('Example 2.1', 'Electrons of energy 420 MeV are scattered by oxygen-16 nuclei. The first minimum is at 44°. Find the nuclear radius.',
        ['λ ≈ hc/E. hc = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ = 1.99 × 10⁻²⁵ J m', 'E = 420 × 10⁶ × 1.60 × 10⁻¹⁹ = 6.72 × 10⁻¹¹ J', 'λ = 1.99 × 10⁻²⁵ / 6.72 × 10⁻¹¹ = 2.96 × 10⁻¹⁵ m', 'R = 0.61λ / sin θ = 0.61 × 2.96 × 10⁻¹⁵ / sin 44°', 'Why λ = hc/E is allowed: 420 MeV is about 800 times the electron rest energy, so E ≈ pc'],
        'R ≈ 2.6 × 10⁻¹⁵ m'),
      table(['', 'α closest approach', 'Electron diffraction'], [
        ['Particle type', 'Hadron: strong force interferes', 'Lepton: only the electric force acts'],
        ['Result', 'Upper limit only', 'An actual value of R'],
        ['Disadvantage', 'Inaccurate', 'Needs very high-energy electrons (an accelerator); the edge of the nucleus is not sharp']
      ]),
      tryIt(mcq('lnrad-1', N5, 2, 'Why are electrons better than α particles for measuring nuclear radii?', ['Electrons are leptons and are not affected by the strong force', 'Electrons have a larger mass', 'Electrons are positively charged', 'Electrons cannot diffract'], 'Only the well-understood electric force acts.')),

      h('Section 3: R = R₀A^(1/3)'),
      p('Measuring R for many nuclei and plotting against A shows that R increases more slowly than A. The data fit:'),
      f('R = R₀A^(1/3)    with R₀ ≈ 1.2 fm', 'Nuclear radius'),
      p('**How to show this from data:** take logs: ln R = ln R₀ + (1/3) ln A. A graph of **ln R against ln A** is a straight line of **gradient 1/3** and y-intercept **ln R₀**. Alternatively plot R against A^(1/3): a straight line through the origin with gradient R₀.'),
      ex('Example 3.1', 'Using R₀ = 1.2 fm, find the radius of a gold-197 nucleus, and the ratio of the radii of lead-208 and carbon-12.',
        ['R = 1.2 × 197^(1/3) = 1.2 × 5.82', 'Ratio: R_Pb / R_C = (208/12)^(1/3) = 17.33^(1/3)', 'Why the 1/3 power: a nucleus 17 times as heavy is only 2.6 times as wide, because volume scales as R³'],
        'R_Au ≈ 7.0 fm; ratio ≈ 2.6'),
      p('Typical values: nuclear radii range from about 1 fm (hydrogen) to about 7–8 fm (uranium). Atoms are about 10⁻¹⁰ m, roughly 10⁴ to 10⁵ times larger.'),

      h('Section 4: constant nuclear density'),
      p('Cube both sides: R³ = R₀³A. The volume of a nucleus is V = (4/3)πR³ = (4/3)πR₀³A, so **volume is proportional to the number of nucleons**. Each nucleon takes up the same volume, however big the nucleus. That means nucleons are packed together like marbles in a bag, and **every nucleus has the same density**.'),
      ex('Example 4.1: nuclear density', 'Taking the mass of a nucleon as 1 u = 1.66 × 10⁻²⁷ kg and R₀ = 1.2 fm, calculate the density of nuclear matter.',
        ['Mass of nucleus ≈ A × 1.66 × 10⁻²⁷ kg', 'Volume = (4/3)π(R₀A^(1/3))³ = (4/3)πR₀³A', 'ρ = A × 1.66 × 10⁻²⁷ / ((4/3)πR₀³A): A cancels, which is the point', 'ρ = 1.66 × 10⁻²⁷ / ((4/3)π × (1.2 × 10⁻¹⁵)³) = 1.66 × 10⁻²⁷ / 7.24 × 10⁻⁴⁵'],
        'ρ ≈ 2.3 × 10¹⁷ kg m⁻³'),
      p('**Why so huge?** Ordinary matter is about 10³ kg m⁻³. Almost all of an atom\'s mass is in the nucleus, but the nucleus is 10⁴–10⁵ times smaller in radius, so 10¹² to 10¹⁵ times smaller in volume. A teaspoon of nuclear matter would have a mass of about a billion tonnes; neutron stars are made of it.'),
      mistake('Using R₀ = 1.4 fm when the question gave 1.2 fm (or vice versa). R₀ values differ between textbooks; always use the one given. With 1.4 fm the density is 1.4 × 10¹⁷ kg m⁻³.'),
      exercise('Exercise · Nuclear radius', [
        q('Using R₀ = 1.2 fm, calculate the radius of a uranium-238 nucleus.', '7.4 fm'),
        q('Give two reasons why the closest approach method gives only an estimate of the nuclear radius.', ['Gives an upper limit: α does not touch the nucleus', 'Strong force may act if it gets close; nucleus recoils; α has finite size']),
        q('Electrons of energy 300 MeV are used for diffraction. Calculate their de Broglie wavelength.', '4.1 × 10⁻¹⁵ m'),
        q('A nucleus has three times the nucleon number of another. Find the ratio of their radii.', '3^(1/3) = 1.44'),
        q('Describe how you would use values of R and A to find R₀ and to show the relationship is R = R₀A^(1/3).', 'Plot ln R against ln A: straight line with gradient 1/3 confirms the power; R₀ = e^(intercept)', undefined, 'P'),
        q('Show that the density of a nucleus does not depend on A.', 'm ∝ A and V = (4/3)πR₀³A ∝ A, so ρ = m/V has A cancelling', undefined, 'P'),
        q('Explain why the intensity of the electron diffraction pattern does not fall to zero at the first minimum.', 'The nucleus does not have a sharp edge (its density falls off gradually), and electrons are also scattered elastically by the overall charge, so the pattern is smeared', undefined, 'E')
      ]),
      exam('High-energy electrons are diffracted by nuclei to determine nuclear radii.\n(a) Explain why electrons are used rather than α particles. [2]\n(b) Electrons of energy 380 MeV give a first minimum at 38° for carbon-12. Using sin θ = 0.61λ/R, calculate the radius of a carbon-12 nucleus. [3]\n(c) Use R = R₀A^(1/3) to show that nuclear density is independent of nucleon number. [2]', 7,
        ['(a) Electrons are leptons / do not experience the strong force (1)', '(a) α only gives an upper limit (closest approach) / electrons give a direct measurement (1)', '(b) λ = hc/E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸)/(380 × 10⁶ × 1.60 × 10⁻¹⁹) = 3.27 × 10⁻¹⁵ m (1)', '(b) R = 0.61λ / sin 38° (1)', '(b) R = 3.2 × 10⁻¹⁵ m (1)', '(c) V = (4/3)πR₀³A, mass ≈ A × nucleon mass (1)', '(c) ρ = m/V: A cancels, so density is constant (1)'],
        'Convert MeV to J before using λ = hc/E: forgetting the 1.60 × 10⁻¹⁹ is the most common slip.'),
      stretch('Stretch: how thick is a nucleus\'s "skin"?', [
        p('Electron scattering shows the charge density inside a nucleus is roughly constant, then falls from 90% to 10% of that value over about 2.3 fm, whatever the size of the nucleus. So R₀A^(1/3) is really the radius where the density has fallen to half. For small nuclei the "skin" is a large fraction of the radius, which is why R = R₀A^(1/3) fits light nuclei less well.')
      ]),
      link('PMT\'s notes on nuclear radius: open them from the Notes tab on this topic.')
    ],
    summary: ['Closest approach: d = Qq/(4πε₀Eₖ), an upper limit (strong force, recoil, finite size)', 'Electron diffraction: leptons, λ ≈ hc/E ~ 10⁻¹⁵ m; first minimum sin θ ≈ 0.61λ/R', 'R = R₀A^(1/3), R₀ ≈ 1.2 fm; ln R vs ln A has gradient 1/3', 'Nuclear radii ~1–8 fm; atoms ~10⁻¹⁰ m', 'V ∝ A, so density is constant ≈ 2.3 × 10¹⁷ kg m⁻³ (R₀ = 1.2 fm)'],
    checks: [num('lc-nrad-1', N5, 2, 'Using R₀ = 1.2 fm, what is the radius (in fm) of a nucleus with A = 125?', 6.0, 0.05, 'R = 1.2 × 125^(1/3) = 1.2 × 5 = 6.0 fm.', 'fm')],
    quiz: [
      mcq('lq-nrad-1', N5, 2, 'A graph of ln R against ln A has gradient…', ['1/3', '3', 'R₀', 'ln R₀'], 'ln R = ln R₀ + (1/3) ln A.'),
      num('lq-nrad-2', N5, 3, 'Using R₀ = 1.4 fm and nucleon mass 1.66 × 10⁻²⁷ kg, find nuclear density in units of 10¹⁷ kg m⁻³.', 1.44, 0.04, 'ρ = 1.66 × 10⁻²⁷ / ((4/3)π(1.4 × 10⁻¹⁵)³) = 1.44 × 10¹⁷ kg m⁻³.', '× 10¹⁷ kg m⁻³'),
      mcq('lq-nrad-3', N5, 2, 'Why does α closest approach give only an upper limit for nuclear radius?', ['The α particle stops before reaching the nucleus', 'α particles are leptons', 'The nucleus is negatively charged', 'α particles diffract'], 'It turns back before touching.'),
      num('lq-nrad-4', N5, 2, 'Nucleus X has A = 27 and radius 3.6 fm. Find the radius (fm) of nucleus Y with A = 216.', 7.2, 0.05, 'Ratio (216/27)^(1/3) = 8^(1/3) = 2, so 7.2 fm.', 'fm'),
      short('lq-nrad-5', N5, 2, 'Explain what R = R₀A^(1/3) tells us about the arrangement of nucleons.', ['Volume ∝ R³ ∝ A, so each nucleon occupies the same volume', 'Nucleons are closely packed; all nuclei have the same density'], 'Constant density.', 2)
    ]
  },

  {
    id: 'l-phys-massenergy', topicId: N6, subject: 'physics', title: 'Mass and energy: mass defect, binding energy, fission and fusion', minutes: 75, mode: 'learn',
    intro: 'A helium nucleus has less mass than the two protons and two neutrons it is made from. Where did the mass go? This lesson explains E = mc² in nuclear processes, the mass defect and binding energy, the binding energy per nucleon curve and why it means both fission and fusion release energy, with full calculations from nuclear masses.',
    blocks: [
      spec(
        'Appreciation that E = mc² applies to all energy changes (3.8.1.6)',
        'Simple calculations involving mass difference and binding energy (3.8.1.6)',
        'Atomic mass unit, u; conversion of units; 1 u = 931.5 MeV (3.8.1.6)',
        'Fission and fusion processes (3.8.1.6)',
        'Simple calculations from nuclear masses of energy released in fission and fusion reactions (3.8.1.6)',
        'Graph of average binding energy per nucleon against nucleon number (3.8.1.6)',
        'Students may be expected to identify, on the plot, the regions where nuclei will release energy when undergoing fission/fusion (3.8.1.6)',
        'Appreciation that knowledge of the physics of nuclear energy allows society to use science to inform decision making (3.8.1.6)'
      ),
      keyterms([
        ['Mass defect Δm', 'The difference between the total mass of the separate nucleons and the mass of the nucleus.'],
        ['Binding energy', 'The energy needed to separate a nucleus completely into its individual protons and neutrons (equivalently, the energy released when it forms). E = Δmc².'],
        ['Binding energy per nucleon', 'Binding energy ÷ nucleon number: a measure of how tightly bound (stable) a nucleus is.'],
        ['Atomic mass unit u', '1/12 of the mass of a carbon-12 atom = 1.661 × 10⁻²⁷ kg, equivalent to 931.5 MeV.'],
        ['Fission', 'A large nucleus splits into two smaller nuclei (plus neutrons), releasing energy.'],
        ['Fusion', 'Two light nuclei join to form a heavier nucleus, releasing energy.']
      ]),
      prior(['1 eV in joules?', '1.60 × 10⁻¹⁹ J'], ['What is the speed of light?', '3.00 × 10⁸ m s⁻¹'], ['Mass of a proton and a neutron in u?', 'mₚ = 1.00728 u, mₙ = 1.00867 u (data sheet)']),

      h('Section 1: E = mc² for everything'),
      p('Einstein showed that mass and energy are equivalent: any change in energy ΔE comes with a change in mass Δm = ΔE/c². This applies to **every** energy change (a hot cup of tea is slightly more massive than a cold one), but c² is so large (9 × 10¹⁶) that the mass changes are only measurable in nuclear processes, where the energies are about a million times bigger than chemical ones.'),
      f('ΔE = Δm c²', 'Mass-energy equivalence'),
      p('**Units:** nuclear masses are given in **atomic mass units** u. Using E = mc²: 1 u × c² = 1.661 × 10⁻²⁷ × (3.00 × 10⁸)² = 1.49 × 10⁻¹⁰ J, which with precise constants is **931.5 MeV**. So multiply a mass in u by 931.5 to get energy in MeV.'),

      h('Section 2: mass defect and binding energy'),
      p('Nucleons in a nucleus are held together by the strong force. To pull them apart you must do work: this is the **binding energy**. By E = mc², energy put in means mass gained, so the separated nucleons have **more** mass than the nucleus. The difference is the **mass defect**.'),
      ex('Example 2.1: helium-4', 'A helium-4 nucleus has mass 4.00150 u. Find its mass defect, binding energy and binding energy per nucleon. (mₚ = 1.00728 u, mₙ = 1.00867 u)',
        ['Mass of separate nucleons = 2 × 1.00728 + 2 × 1.00867 = 4.03190 u', 'Mass defect = 4.03190 − 4.00150 = 0.03040 u', 'Binding energy = 0.03040 × 931.5', 'Per nucleon: ÷ 4', 'Why it is less massive: energy (28 MeV) was released when the nucleus formed, and that energy carried mass away'],
        'Δm = 0.0304 u; BE = 28.3 MeV; 7.1 MeV per nucleon'),
      watch('Data tables often give **atomic** masses (including electrons). Either subtract the electrons (Z × 0.000549 u) to get the nuclear mass, or, in reaction calculations, check that electron numbers balance on both sides and use atomic masses throughout.'),
      tryIt(num('lnme-1', N6, 2, 'A carbon-12 nucleus has mass 11.99671 u. Find its binding energy per nucleon in MeV. (mₚ = 1.00728 u, mₙ = 1.00867 u)', 7.68, 0.03, 'Nucleons: 6 × 1.00728 + 6 × 1.00867 = 12.09570 u. Δm = 0.09899 u. BE = 92.2 MeV. Per nucleon 7.68 MeV.', 'MeV')),

      h('Section 3: the binding energy per nucleon curve'),
      diagram(bindingCurve, 'Average binding energy per nucleon against nucleon number. It rises steeply for light nuclei, peaks at about 8.8 MeV around iron-56, then falls slowly. Helium-4 sits unusually high. Moving towards the peak, from either side, releases energy.'),
      table(['Region', 'Why the curve has this shape'], [
        ['Steep rise for light nuclei', 'In a small nucleus many nucleons are on the surface with fewer neighbours to bond with; adding nucleons gives each more neighbours'],
        ['Peak near A ≈ 56–62 (Fe, Ni), ≈ 8.8 MeV', 'Balance point: the strong force is saturated (each nucleon has its full set of neighbours) but repulsion is not yet large'],
        ['Slow fall for heavy nuclei', 'Electrostatic repulsion between all the protons grows faster than the strong-force attraction, reducing binding per nucleon'],
        ['He-4 above the curve', 'Two protons and two neutrons form a particularly tightly bound arrangement, which is why α particles are emitted as a unit']
      ]),
      p('**The key idea:** a higher binding energy per nucleon means the nucleons are more tightly bound and have **less mass each**. Any reaction whose products have a higher total binding energy than the reactants loses mass, and that mass appears as released energy. So:'),
      table(['', 'Fission', 'Fusion'], [
        ['Nuclei involved', 'Heavy (A > ~100, e.g. U-235)', 'Light (e.g. hydrogen isotopes)'],
        ['What happens', 'Splits into two medium nuclei', 'Two light nuclei join'],
        ['Why energy is released', 'Products are nearer the peak: higher BE per nucleon', 'Product is nearer the peak: higher BE per nucleon'],
        ['Energy per reaction', '≈ 200 MeV', '≈ 17.6 MeV (D–T)'],
        ['Energy per nucleon', '≈ 0.9 MeV', '≈ 3.5 MeV (larger: the curve is steeper on the left)'],
        ['Conditions needed', 'A slow neutron to induce it', 'Very high temperature and pressure so nuclei overcome electrostatic repulsion']
      ]),
      mistake('Saying "binding energy is released when a nucleus splits". Binding energy is the energy **needed** to separate a nucleus. Energy is released in fission because the **products have more binding energy** in total than the original nucleus.'),

      h('Section 4: energy released in reactions'),
      ex('Example 4.1: fission', 'U-235 absorbs a neutron and splits: ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n. Atomic masses: U-235 235.04393 u, Ba-141 140.91441 u, Kr-92 91.92616 u, n 1.00867 u. Find the energy released.',
        ['Check electrons balance: Z = 92 on the left and 56 + 36 = 92 on the right, so atomic masses can be used directly.', 'Mass before: 235.04393 + 1.00867 = 236.05260 u', 'Mass after: 140.91441 + 91.92616 + 3 × 1.00867 = 235.86658 u', 'Mass lost: 236.05260 − 235.86658 = 0.18602 u', 'Energy = 0.18602 × 931.5 MeV', 'Where it goes: mostly kinetic energy of the fragments, plus neutrons and γ rays'],
        '≈ 173 MeV (2.8 × 10⁻¹¹ J)'),
      ex('Example 4.2: fusion', 'Deuterium-tritium fusion: ²H + ³H → ⁴He + n. Atomic masses: ²H 2.01410 u, ³H 3.01605 u, ⁴He 4.00260 u, n 1.00867 u. Find the energy released.',
        ['Mass before: 2.01410 + 3.01605 = 5.03015 u', 'Mass after: 4.00260 + 1.00867 = 5.01127 u', 'Mass lost: 0.01888 u', 'Energy = 0.01888 × 931.5'],
        '≈ 17.6 MeV'),
      ex('Example 4.3: scale', 'Estimate the energy released if 1.0 kg of U-235 undergoes fission, at 200 MeV per fission. Compare with burning 1 kg of coal (about 30 MJ).',
        ['Number of nuclei = (1000 g ÷ 235 g mol⁻¹) × 6.02 × 10²³ = 2.56 × 10²⁴', 'Energy = 2.56 × 10²⁴ × 200 × 1.60 × 10⁻¹³ J', '= 8.2 × 10¹³ J', 'Ratio to coal: 8.2 × 10¹³ / 3.0 × 10⁷'],
        '8.2 × 10¹³ J, nearly 3 million times as much as coal'),
      tip('Decision making: these numbers are why nuclear power produces so little fuel waste by mass and no CO₂ in operation. Weighing that against the risks of radioactive waste and accidents is the kind of decision the spec expects you to discuss with evidence.'),
      exercise('Exercise · Mass and energy', [
        q('Define binding energy.', 'The energy required to separate a nucleus into its individual nucleons'),
        q('Convert 0.00450 u into MeV and joules.', '4.19 MeV; 6.71 × 10⁻¹³ J'),
        q('Use the binding energy curve to explain why iron-56 cannot release energy by fission or fusion.', 'It is at the peak: any change moves to lower binding energy per nucleon, which would require energy input'),
        q('Ra-226 (226.02541 u) decays to Rn-222 (222.01758 u) by emitting an α particle (He-4, 4.00260 u). Find the energy released.', '4.87 MeV'),
        q('Explain why fusion releases more energy per nucleon than fission.', 'The binding energy per nucleon curve is much steeper for light nuclei, so the increase per nucleon on fusing is larger', undefined, 'P'),
        q('Explain why very high temperatures are needed for fusion.', 'Nuclei are positively charged and repel; they need very high kinetic energy to get close enough (~fm) for the strong force to act', undefined, 'P'),
        q('A 1000 MW (thermal) reactor uses U-235 at 200 MeV per fission. Estimate the mass of U-235 used per day.', 'Fissions per second = 10⁹ / 3.2 × 10⁻¹¹ = 3.1 × 10¹⁹; per day 2.7 × 10²⁴ nuclei ≈ 1.05 kg', undefined, 'E')
      ]),
      exam('(a) Explain what is meant by the binding energy of a nucleus. [1]\n(b) Calculate the binding energy per nucleon, in MeV, of an iron-56 nucleus (Z = 26). Mass of Fe-56 nucleus = 55.92066 u; mₚ = 1.00728 u; mₙ = 1.00867 u. [3]\n(c) With reference to the graph of binding energy per nucleon against nucleon number, explain why energy is released when a uranium-235 nucleus undergoes fission. [2]', 6,
        ['(a) Energy needed to separate a nucleus into its constituent protons and neutrons (1)', '(b) Mass of nucleons = 26 × 1.00728 + 30 × 1.00867 = 56.44938 u; Δm = 0.52872 u (1)', '(b) BE = 0.52872 × 931.5 = 492.5 MeV (1)', '(b) Per nucleon = 492.5/56 = 8.79 MeV (1)', '(c) The fission products have a higher binding energy per nucleon than U-235 (they are nearer the peak) (1)', '(c) So the total mass decreases and the mass difference is released as energy (E = Δmc²) (1)']),
      link('PMT\'s notes on mass and energy: open them from the Notes tab on this topic.')
    ],
    summary: ['E = mc² for every energy change; 1 u = 931.5 MeV', 'Mass defect = mass of separate nucleons − mass of nucleus', 'Binding energy = energy to separate the nucleus = Δm × 931.5 MeV', 'BE per nucleon peaks near Fe-56 (≈ 8.8 MeV); He-4 is unusually high', 'Fission (heavy) and fusion (light) both move towards the peak, so release energy', 'Energy released = (mass before − mass after) × 931.5 MeV: check electrons balance'],
    checks: [mcq('lc-nme-1', N6, 2, 'Why is energy released when two light nuclei fuse?', ['The product has a higher binding energy per nucleon', 'The product has more mass', 'Binding energy is released from the reactants', 'Protons are converted into energy'], 'More tightly bound products have less mass.')],
    quiz: [
      num('lq-nme-1', N6, 2, 'Mass defect of a nucleus is 0.0500 u. What is its binding energy in MeV?', 46.6, 0.1, '0.0500 × 931.5 = 46.6 MeV.', 'MeV'),
      mcq('lq-nme-2', N6, 1, 'Which nucleus has the highest binding energy per nucleon?', ['Iron-56', 'Helium-4', 'Uranium-235', 'Hydrogen-2'], 'The peak of the curve.'),
      num('lq-nme-3', N6, 3, 'D–T fusion: ²H (2.01410 u) + ³H (3.01605 u) → ⁴He (4.00260 u) + n (1.00867 u). Energy released in MeV?', 17.6, 0.1, 'Δm = 5.03015 − 5.01127 = 0.01888 u; × 931.5 = 17.6 MeV.', 'MeV'),
      mcq('lq-nme-4', N6, 2, 'Which statement about binding energy is correct?', ['It is the energy needed to separate a nucleus into its nucleons', 'It is the energy released when a nucleus splits', 'It is greater for a nucleus than for its separate nucleons', 'It is zero for stable nuclei'], 'Energy needed, not released.'),
      short('lq-nme-5', N6, 2, 'Explain, using the binding energy per nucleon curve, why both fission and fusion can release energy.', ['The curve peaks at about A = 56', 'Fission of heavy nuclei and fusion of light nuclei both produce nuclei closer to the peak, with higher BE per nucleon and so less total mass'], 'Both move towards the peak.', 2)
    ]
  },

  {
    id: 'l-phys-fission', topicId: N7, subject: 'physics', title: 'Induced fission and the thermal nuclear reactor', minutes: 65, mode: 'learn',
    intro: 'A single fission releases about 200 MeV, but a power station needs about 10¹⁹ fissions every second, controlled exactly. This lesson covers induced fission by thermal neutrons, chain reactions and critical mass, and the job of every part of a thermal reactor (moderator, control rods, coolant), with the physics behind each choice of material.',
    blocks: [
      spec(
        'Fission induced by thermal neutrons; possibility of a chain reaction; critical mass (3.8.1.7)',
        'The functions of the moderator, control rods and coolant in a thermal nuclear reactor (3.8.1.7)',
        'Details of particular reactors are not required (3.8.1.7)',
        'Students should study a simple mechanical model of moderation by elastic collisions (3.8.1.7)',
        'Factors affecting the choice of materials for the moderator, control rods and coolant. Examples of materials used for these functions (3.8.1.7)'
      ),
      keyterms([
        ['Induced fission', 'Fission caused when a nucleus absorbs a neutron.'],
        ['Thermal neutron', 'A slow neutron with kinetic energy about 0.025 eV, similar to the thermal energy of particles at room temperature.'],
        ['Chain reaction', 'Neutrons from one fission cause further fissions, which release more neutrons.'],
        ['Critical mass', 'The minimum mass of fissile material for a chain reaction to be self-sustaining (on average one neutron from each fission causes another).'],
        ['Moderator', 'Material that slows fast neutrons to thermal speeds by elastic collisions.'],
        ['Control rods', 'Rods that absorb neutrons, controlling the rate of fission.'],
        ['Coolant', 'Fluid that carries heat away from the core to produce steam.']
      ]),
      prior(['Energy released per U-235 fission?', 'About 200 MeV'], ['What is conserved in an elastic collision?', 'Momentum and kinetic energy'], ['Why can a neutron approach a nucleus easily?', 'It is uncharged, so there is no electrostatic repulsion']),

      h('Section 1: induced fission'),
      p('Uranium-235 rarely splits on its own. But when it **absorbs a neutron** it becomes U-236 in a highly excited, unstable state, which splits almost immediately into two smaller nuclei (fission fragments), 2 or 3 fast neutrons and γ rays, releasing about 200 MeV.'),
      f('²³⁵₉₂U + ¹₀n → ²³⁶₉₂U* → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n', 'A typical induced fission (many different fragment pairs are possible)'),
      p('**Why neutrons are used:** they are uncharged, so they are not repelled by the nucleus and can get close enough to be absorbed. **Why slow (thermal) neutrons:** U-235 is far more likely to absorb a slow neutron than a fast one, because it spends longer near the nucleus. The neutrons released by fission are fast (about 2 MeV), so they must be slowed down before they can efficiently cause further fissions.'),

      h('Section 2: chain reactions and critical mass'),
      diagram(chainReaction, 'Each fission releases 2–3 neutrons. Some escape or are absorbed without causing fission; the rest can cause further fissions.'),
      table(['Average number of neutrons per fission that cause another fission', 'Name', 'What happens'], [
        ['Less than 1', 'Subcritical', 'The reaction dies away'],
        ['Exactly 1', 'Critical', 'Steady rate of fission: what a reactor runs at'],
        ['More than 1', 'Supercritical', 'The rate grows exponentially: uncontrolled (as in a weapon)']
      ]),
      p('**Why there is a critical mass:** neutrons are produced throughout the volume but lost through the surface. A small lump has a large surface area compared with its volume, so many neutrons escape before causing a fission. As the mass increases, volume (∝ r³) grows faster than surface area (∝ r²), so a smaller fraction escape. The **critical mass** is the mass at which, on average, exactly one neutron per fission causes another. It depends on shape, density, purity and what surrounds it (a neutron reflector reduces it).'),
      tryIt(mcq('lnfi-1', N7, 2, 'Why is there a minimum (critical) mass for a chain reaction?', ['Below it, too many neutrons escape through the surface', 'Below it, the uranium is not radioactive', 'Below it, neutrons move too slowly', 'Below it, there are no fast neutrons'], 'Surface-to-volume ratio is large for small masses.')),

      h('Section 3: the thermal reactor'),
      diagram(reactorPic, 'A thermal fission reactor. Fuel rods sit in a moderator; control rods move in and out; a coolant carries heat to a heat exchanger, where steam is made to drive turbines. Thick concrete surrounds the core.'),
      table(['Part', 'Function', 'Material examples', 'Why that material'], [
        ['Fuel rods', 'Contain the fissile fuel', 'Uranium enriched to ~3% U-235 (natural is 0.7%), as oxide pellets in metal tubes', 'Enough U-235 for criticality; tubes keep fission products sealed in'],
        ['Moderator', 'Slows fast neutrons to thermal speeds so they can cause fission', 'Water, heavy water, graphite', 'Light nuclei (efficient energy transfer per collision) that do not absorb many neutrons'],
        ['Control rods', 'Absorb neutrons to keep exactly one per fission causing another; inserted fully to shut down', 'Boron, cadmium', 'Nuclei that absorb neutrons readily without fissioning'],
        ['Coolant', 'Removes heat from the core to make steam (and stops the core overheating)', 'Water (pressurised), carbon dioxide gas, liquid sodium', 'High specific heat capacity, easily pumped, does not absorb many neutrons; water can also be the moderator']
      ]),
      p('**How control rods control the rate:** pushing them further in absorbs more neutrons, so fewer cause fission and the rate falls; pulling them out does the opposite. The reactor is kept exactly critical. In an emergency they are dropped fully in, which shuts the reaction down in seconds.'),

      h('Section 4: moderation as elastic collisions'),
      p('The spec asks for a simple mechanical model. A fast neutron loses energy by colliding elastically with moderator nuclei. How much energy it loses in each collision depends on the mass of the nucleus it hits:'),
      table(['Collision (head-on, elastic)', 'Result'], [
        ['Neutron hits a nucleus of the same mass (hydrogen, 1 u)', 'Like one snooker ball hitting another: the neutron can stop dead, transferring **all** its kinetic energy'],
        ['Neutron hits a much heavier nucleus (e.g. lead)', 'Like a ball bouncing off a wall: the neutron rebounds with almost all its kinetic energy, so it barely slows'],
        ['Neutron hits carbon-12', 'Loses at most about 28% of its energy per collision, so it needs on average more than 100 collisions']
      ]),
      ex('Why light nuclei moderate best: the head-on elastic collision result', 'A neutron (mass m, speed u) hits a stationary nucleus of mass M head-on, elastically. Find the fraction of kinetic energy transferred.',
        ['Momentum: mu = mv + MV. Kinetic energy: ½mu² = ½mv² + ½MV²', 'Solving gives V = 2mu/(m + M)', 'Fraction transferred = (½MV²)/(½mu²) = 4mM/(m + M)²', 'Hydrogen (M = m): 4m²/(2m)² = 1, so all of it', 'Carbon (M = 12m): 48/169 = 0.28', 'Why not just use hydrogen? Ordinary hydrogen absorbs some neutrons, which is why heavy water (deuterium) or graphite are also used despite being less efficient per collision'],
        'Fraction = 4mM/(m + M)²: 100% for hydrogen, 28% for carbon'),
      watch('In the exam you need the idea, not the derivation: momentum transfer is most efficient when the masses are similar, so the moderator should have light nuclei; and it must not absorb the neutrons it is slowing.'),
      exercise('Exercise · Fission and reactors', [
        q('Explain why neutrons, rather than protons, are used to induce fission.', 'Neutrons are uncharged so they are not repelled by the nucleus'),
        q('State the function of the moderator.', 'To slow fast neutrons (by elastic collisions) to thermal speeds so they are more likely to be absorbed by U-235 and cause fission'),
        q('State the function of the control rods and name a suitable material.', 'Absorb neutrons to control the rate of fission (keep it critical / shut down); boron or cadmium'),
        q('Explain what is meant by critical mass.', 'The minimum mass of fissile material for a self-sustaining chain reaction, where on average one neutron from each fission causes another fission'),
        q('Use 4mM/(m + M)² to find the fraction of a neutron\'s energy transferred in a head-on elastic collision with a deuterium nucleus (M = 2m).', '8/9 ≈ 0.89', undefined, 'P'),
        q('Explain why a moderator made of lead would not work.', 'Lead nuclei are much heavier than neutrons: neutrons would bounce off with almost no loss of kinetic energy, so they would not be slowed', undefined, 'P'),
        q('Explain why the rate of fission would increase if the control rods were withdrawn slightly, and why it would not increase without limit in normal operation.', 'Fewer neutrons absorbed, so more than one per fission causes another; operators then reinsert the rods to return to critical. Also, in water-moderated reactors, a rise in temperature reduces water density and moderation, reducing the rate (negative feedback)', undefined, 'E')
      ]),
      exam('In a thermal nuclear reactor, uranium-235 nuclei undergo fission.\n(a) Explain why a moderator is needed, and why the moderator should be made of a material with low nucleon number. [3]\n(b) Explain how the control rods are used to keep the power output constant. [2]\n(c) State two properties a coolant should have. [2]', 7,
        ['(a) Neutrons released by fission are fast / U-235 is more likely to absorb slow (thermal) neutrons (1)', '(a) Neutrons are slowed by (elastic) collisions with moderator nuclei (1)', '(a) Kinetic energy/momentum transfer is greatest when the masses are similar, so light nuclei slow neutrons in fewer collisions (1)', '(b) Control rods absorb neutrons (1)', '(b) Their depth is adjusted so that on average exactly one neutron from each fission goes on to cause another fission (critical) (1)', '(c) Any two: high specific heat capacity; does not absorb neutrons; liquid/gas that can be pumped; non-corrosive / chemically unreactive (1)(1)']),
      link('PMT\'s notes on induced fission and reactors: open them from the Notes tab on this topic.')
    ],
    summary: ['U-235 absorbs a thermal neutron → U-236* → two fragments + 2–3 fast neutrons + ~200 MeV', 'Neutrons used because uncharged; slow neutrons are absorbed more readily', 'Chain reaction: critical when one neutron per fission causes another; critical mass due to surface losses', 'Moderator (water, graphite): slows neutrons by elastic collisions; light nuclei transfer most energy', 'Control rods (boron, cadmium): absorb neutrons; adjust rate, shut down', 'Coolant (water, CO₂, sodium): high specific heat, carries heat to make steam'],
    checks: [mcq('lc-nfi-1', N7, 2, 'Which material is used for control rods?', ['Boron', 'Graphite', 'Water', 'Uranium-238'], 'Boron absorbs neutrons strongly.')],
    quiz: [
      mcq('lq-nfi-1', N7, 1, 'What is the function of the moderator?', ['To slow down neutrons', 'To absorb neutrons', 'To remove heat', 'To shield workers'], 'Slows them to thermal speeds.'),
      mcq('lq-nfi-2', N7, 2, 'Why do light nuclei make good moderators?', ['A neutron transfers a large fraction of its kinetic energy to a nucleus of similar mass', 'Light nuclei absorb neutrons', 'Light nuclei are fissile', 'Light nuclei are positively charged'], 'Similar masses: efficient energy transfer.'),
      num('lq-nfi-3', N7, 3, 'Fraction of kinetic energy transferred when a neutron collides head-on elastically with a carbon-12 nucleus (use 4mM/(m + M)²)? Give to 2 d.p.', 0.28, 0.01, '4 × 12 / 13² = 48/169 = 0.28.'),
      mcq('lq-nfi-4', N7, 2, 'If on average more than one neutron per fission causes another fission, the reactor is…', ['Supercritical', 'Critical', 'Subcritical', 'Moderated'], 'Rate grows exponentially.'),
      short('lq-nfi-5', N7, 2, 'Explain why a small piece of U-235 cannot sustain a chain reaction.', ['Large surface area to volume ratio', 'Too many neutrons escape before causing fission, so fewer than one per fission causes another'], 'Below critical mass.', 2)
    ]
  },

  {
    id: 'l-phys-nucsafety', topicId: N8, subject: 'physics', title: 'Safety aspects of nuclear power and radioactive waste', minutes: 45, mode: 'learn',
    intro: 'A reactor contains enormous amounts of radioactive material. This lesson covers how the fuel, the core and the waste are kept safe: shielding, emergency shut-down, remote handling, the types of radioactive waste and how each is stored, and how to weigh the risks against the benefits of nuclear power with evidence.',
    blocks: [
      spec(
        'Fuel used, remote handling of fuel, shielding, emergency shut-down (3.8.1.8)',
        'Production, remote handling, and storage of radioactive waste materials (3.8.1.8)',
        'Appreciation of balance between risk and benefits in the development of nuclear power (3.8.1.8)'
      ),
      keyterms([
        ['Spent fuel', 'Used fuel rods, containing highly radioactive fission products and some plutonium.'],
        ['Fission products', 'The fragments formed in fission: neutron-rich and therefore highly radioactive (mostly β⁻ and γ emitters).'],
        ['High-level waste (HLW)', 'Highly radioactive, heat-generating waste, mainly spent fuel and its fission products.'],
        ['Intermediate-level waste (ILW)', 'Radioactive but not heat-generating to the same degree, e.g. fuel cladding, reactor components.'],
        ['Low-level waste (LLW)', 'Slightly contaminated items such as clothing, gloves and paper.'],
        ['Vitrification', 'Mixing liquid high-level waste with glass-forming materials and melting it into solid glass blocks.']
      ]),
      prior(['Why are fission fragments radioactive?', 'They have too many neutrons for their size (above the band of stability), so they decay by β⁻ emission'], ['Which radiation needs the thickest shielding?', 'γ (and neutrons)'], ['What do control rods do?', 'Absorb neutrons to control the rate of fission']),

      h('Section 1: safety in the reactor'),
      table(['Measure', 'What it involves', 'Why'], [
        ['Shielding', 'The core is inside a thick steel pressure vessel and several metres of reinforced concrete', 'Absorbs γ rays and neutrons from the core; concrete (containing water) slows and absorbs neutrons'],
        ['Emergency shut-down', 'Control rods are fully inserted automatically (in some designs they fall in under gravity if power is lost)', 'Absorbing neutrons stops the chain reaction within seconds'],
        ['Continued cooling', 'Back-up pumps and coolant supplies', 'Even after shut-down, fission products keep decaying and produce a lot of heat; without cooling the core can melt (as at Fukushima, 2011)'],
        ['Remote handling of fuel', 'New and spent fuel rods are moved by machines and robotic arms', 'Spent rods are intensely radioactive; distance (inverse-square) and shielding protect workers']
      ]),
      p('**Fuel:** new fuel (uranium oxide enriched to a few % U-235) is only weakly radioactive (mostly α, which the casing stops), so it can be handled relatively safely. **Spent fuel** is far more dangerous: fission has filled it with neutron-rich fission products that emit intense β and γ radiation and generate heat.'),

      h('Section 2: radioactive waste'),
      table(['Type', 'Examples', 'How it is handled'], [
        ['Low level', 'Protective clothing, gloves, paper towels, lab equipment', 'Compacted, sealed in drums and buried in shallow landfill sites designed for it'],
        ['Intermediate level', 'Fuel cladding, reactor components, chemical sludge, filters', 'Encased in concrete in steel drums; stored in shielded buildings, eventually deep underground'],
        ['High level', 'Spent fuel rods and the fission products separated from them', 'Remote handling only. Stored under water in cooling ponds for years (water cools and shields). Then may be reprocessed; liquid waste is vitrified, sealed in steel canisters, stored, and planned for deep geological disposal']
      ]),
      p('**Why high-level waste is the hardest problem:** it is very radioactive (short-lived fission products), hot (so it needs cooling) and also contains long-lived isotopes (some plutonium and other actinides with half-lives of thousands of years). It must be isolated from the environment, especially groundwater, for thousands of years. Vitrified glass does not dissolve easily, and deep geological repositories in stable rock add further barriers.'),
      tip('Why cooling ponds use water: water absorbs heat well, absorbs neutrons, and a few metres of water shields γ enough that workers can stand at the pool edge. You can also see what is happening, so remote handling is easier.'),
      tryIt(mcq('lnsa-1', N8, 1, 'Why are spent fuel rods first stored in cooling ponds?', ['To remove heat produced by radioactive decay and to shield radiation', 'To make them fissile again', 'To dissolve the fission products', 'To slow down neutrons for re-use'], 'Decay heat and γ shielding.')),

      h('Section 3: balancing risks and benefits'),
      table(['Benefits', 'Risks and costs'], [
        ['No CO₂ or other greenhouse gases during operation', 'Long-lived high-level waste that must be stored safely for thousands of years'],
        ['Very large energy from very little fuel (≈ 3 million times coal per kg)', 'Small chance of a serious accident with widespread contamination (Chernobyl 1986, Fukushima 2011)'],
        ['Reliable "baseload" power regardless of weather', 'High building and decommissioning costs; long construction times'],
        ['Fuel reserves last a long time', 'Risk of nuclear materials being used in weapons; security costs']
      ]),
      p('Evidence matters in this discussion: for example, measured deaths per unit of electricity generated are very low for nuclear power, comparable to wind and solar and far below coal, but public perception of risk is much higher because accidents are rare, dramatic and involve an invisible hazard. Society has to decide using evidence of risk, cost, climate impact and energy security.'),
      exercise('Exercise · Nuclear safety', [
        q('Describe what happens in an emergency shut-down.', 'Control rods are fully inserted, absorbing neutrons, so the chain reaction stops'),
        q('Why must a reactor still be cooled after shut-down?', 'Fission products continue to decay and release heat'),
        q('Why is spent fuel more dangerous than new fuel?', 'It contains neutron-rich fission products, which emit intense β and γ radiation and produce heat; new fuel emits mainly α, stopped by the casing'),
        q('Give the three categories of radioactive waste with one example each.', ['Low: protective clothing/gloves', 'Intermediate: fuel cladding/reactor parts', 'High: spent fuel / fission products']),
        q('Explain why high-level waste is vitrified before long-term storage.', 'Turning it into a solid glass that is insoluble and stable prevents radioactive material leaking into groundwater over thousands of years', undefined, 'P'),
        q('Discuss one advantage and one disadvantage of nuclear power compared with fossil fuels, with a reason for each.', ['Advantage: no CO₂ emissions in operation, so does not contribute to climate change / huge energy per kg of fuel', 'Disadvantage: long-lived radioactive waste must be stored for thousands of years / risk of accident'], undefined, 'E')
      ]),
      exam('Discuss the safety features of a nuclear power station and the methods used to deal with radioactive waste. [6, extended response]', 6,
        ['Level 3 (5–6): covers reactor safety and all categories of waste with clear explanations; logical structure', 'Shielding: steel and thick concrete absorb γ and neutrons', 'Emergency shut-down: control rods fully inserted to absorb neutrons; continued cooling needed for decay heat', 'Remote handling of spent fuel because of intense radiation', 'LLW: compacted and buried in shallow sites', 'ILW: encased in concrete, stored in shielded buildings', 'HLW: cooling ponds (removes heat, water shields), reprocessing, vitrification, steel canisters, deep geological storage', 'Level 2 (3–4): several features described, some explanation; Level 1 (1–2): a few relevant points'],
        'Six-mark answers are marked by level: cover both halves of the question (reactor safety and waste) and explain why each measure works.'),
      link('PMT\'s notes on safety aspects of nuclear power: open them from the Notes tab on this topic.')
    ],
    summary: ['Shielding: steel vessel + thick concrete absorbs γ and neutrons', 'Emergency shut-down: control rods fully inserted; cooling still needed for decay heat', 'Spent fuel: intensely radioactive, handled remotely', 'LLW: buried in shallow sites; ILW: concrete-encased, stored; HLW: cooling ponds, vitrification, deep geological disposal', 'Benefits (no CO₂, huge energy per kg, reliable) vs risks (long-lived waste, rare serious accidents, cost)'],
    checks: [mcq('lc-nsa-1', N8, 2, 'Which waste category includes contaminated protective clothing?', ['Low level', 'Intermediate level', 'High level', 'It is not radioactive waste'], 'Slightly contaminated items.')],
    quiz: [
      mcq('lq-nsa-1', N8, 1, 'What is vitrification?', ['Turning liquid high-level waste into solid glass', 'Burying low-level waste', 'Inserting control rods', 'Enriching uranium'], 'Glass is stable and insoluble.'),
      mcq('lq-nsa-2', N8, 2, 'Why is thick concrete used around a reactor core?', ['To absorb γ rays and neutrons', 'To moderate neutrons for fission', 'To cool the core', 'To absorb α particles from the fuel'], 'Shielding.'),
      mcq('lq-nsa-3', N8, 2, 'Why are fission products radioactive?', ['They have too many neutrons to be stable', 'They have too many protons', 'They are in the band of stability', 'They have absorbed electrons'], 'Neutron-rich: β⁻ emitters.'),
      short('lq-nsa-4', N8, 2, 'Give two reasons spent fuel is stored in cooling ponds.', ['Water removes the heat generated by radioactive decay', 'Water shields the radiation (γ and neutrons)'], 'Cooling and shielding.', 2)
    ]
  }
]
