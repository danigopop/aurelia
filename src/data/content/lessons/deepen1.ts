import type { LessonExtra } from './deepen'
import { code, diagram, ex, h, keyterms, mcq, mistake, num, p, short, spec, table, tip, tryIt, f } from './helpers'
import { arrow, axes, circle, col, line, path, plot, svg, text } from './svg'

// Deepening batch 1: particle conservation laws, work and power, dictionaries, and the first three Astrophysics
// classification lessons. Numbers checked in Python (g = 9.81 for AQA).

const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'middle', size = 11) => text(x, y, s, { size, color: c, anchor })
const zig = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const n = 8, dx = (x2 - x1) / n, dy = (y2 - y1) / n, len = Math.hypot(dx, dy), nx = -dy / len * 5, ny = dx / len * 5
  let d = `M${x1},${y1}`
  for (let i = 1; i <= n; i++) d += ` L${(x1 + dx * (i - 0.5) + (i % 2 ? nx : -nx)).toFixed(1)},${(y1 + dy * (i - 0.5) + (i % 2 ? ny : -ny)).toFixed(1)} L${(x1 + dx * i).toFixed(1)},${(y1 + dy * i).toFixed(1)}`
  return path(d, { color: c })
}

// ── Particles: β decay Feynman diagrams ──
const betaPic = svg(660, 230, [
  ...[[0, 'β⁻ decay: d → u', 'n (udd)', 'p (uud)', 'W⁻', 'e⁻', 'ν̄ₑ', col.blue], [330, 'β⁺ decay: u → d', 'p (uud)', 'n (udd)', 'W⁺', 'e⁺', 'νₑ', col.rose]].map(([o, title, inn, out, w, l1, l2, c]) => {
    const x = o as number
    return [
      lbl(x + 160, 20, title as string, c as string, 'middle', 12),
      arrow(x + 110, 210, x + 110, 120, { color: col.faint }), line(x + 110, 120, x + 110, 50),
      lbl(x + 100, 214, inn as string, undefined, 'end'), lbl(x + 100, 54, out as string, undefined, 'end'),
      zig(x + 110, 120, x + 210, 100, c as string), lbl(x + 160, 132, w as string, c as string),
      line(x + 210, 100, x + 180, 45), line(x + 210, 100, x + 250, 45),
      lbl(x + 175, 40, l1 as string), lbl(x + 258, 40, l2 as string),
      circle(x + 110, 120, 3, { fill: 'currentColor' }), circle(x + 210, 100, 3, { fill: 'currentColor' })
    ].join('')
  })
].join(''))

// ── Work: force at an angle ──
const anglePic = svg(620, 200, [
  line(40, 150, 580, 150),
  `<rect x="150" y="105" width="110" height="45" rx="6" fill="${col.purple}" fill-opacity=".18" stroke="${col.purple}" stroke-width="1.5"/>`, lbl(205, 133, 'sledge'),
  arrow(260, 115, 400, 40, { color: col.gold }), lbl(410, 36, 'F', col.gold, 'start', 13),
  arrow(260, 115, 400, 115, { color: col.blue }), lbl(410, 119, 'F cos θ  (does work)', col.blue, 'start'),
  arrow(400, 115, 400, 42, { color: col.rose, dash: '5 4' }), lbl(408, 80, 'F sin θ  (no work: ⟂ to motion)', col.rose, 'start'),
  path('M300,115 A40,40 0 0 0 296,96', { color: col.faint }), lbl(312, 104, 'θ', undefined, 'start'),
  arrow(150, 175, 280, 175, { color: col.green }), lbl(215, 192, 'displacement s', col.green)
].join(''))

// ── Work: F–s graph area ──
const fsPic = svg(620, 230, [
  axes(70, 190, 500, 160, 's / m', 'F / N'),
  `<path d="M70,190 L230,50 L470,50 L470,190 Z" fill="${col.gold}" fill-opacity=".18"/>`,
  path('M70,190 L230,50 L470,50', { color: col.gold }),
  line(230, 50, 230, 190, { dash: '4 4', color: col.faint }), line(470, 50, 470, 190, { dash: '4 4', color: col.faint }),
  lbl(230, 206, '2.0', undefined, 'middle', 10), lbl(470, 206, '5.0', undefined, 'middle', 10), lbl(62, 54, '400', undefined, 'end', 10),
  lbl(170, 160, 'triangle', col.gold), lbl(170, 176, '½ × 2.0 × 400 = 400 J', col.gold),
  lbl(350, 120, 'rectangle', col.gold), lbl(350, 136, '3.0 × 400 = 1200 J', col.gold)
].join(''))

// ── CS: hash table behind a dictionary ──
const hashPic = svg(660, 250, [
  ...[['"cat"', 4], ['"dog"', 6], ['"act"', 4], ['"owl"', 2]].map(([k, b], i) => {
    const y = 40 + i * 50
    return lbl(60, y + 4, k as string, col.gold) + arrow(95, y, 185, y, { color: col.faint }) +
      `<rect x="190" y="${y - 15}" width="140" height="30" rx="6" fill="${col.purple}" fill-opacity=".12" stroke="${col.purple}"/>` +
      lbl(260, y + 4, `hash → ${b}`, col.purple, 'middle', 10.5) + arrow(335, y, 445, 40 + (b as number) * 30 - 2, { color: col.faint, opacity: 0.6 })
  }),
  ...[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="450" y="${25 + i * 30}" width="190" height="26" rx="4" fill="none" stroke="currentColor" stroke-opacity=".4"/>` + lbl(440, 43 + i * 30, String(i), undefined, 'end', 10)),
  lbl(545, 103, '"owl": 3', undefined, 'middle', 10.5),
  lbl(545, 163, '"cat": 1  →  "act": 5', col.rose, 'middle', 10.5),
  lbl(545, 223, '"dog": 2', undefined, 'middle', 10.5),
  lbl(330, 246, 'hash = (sum of character codes) MOD 7. "cat" and "act" collide in bucket 4, so they are chained.', undefined, 'middle', 10.5)
].join(''))

// ── Astro: magnitude difference vs intensity ratio ──
const magPic = svg(620, 225, [
  axes(70, 185, 520, 150, '', 'intensity ratio'), lbl(330, 214, 'magnitude difference Δm', undefined, 'middle', 11),
  plot(70, 185, 480, 140, d => 2.512 ** d, 0, 5, 0, 100, { color: col.gold }),
  ...[1, 2, 3, 4, 5].map(d => lbl(70 + d * 96, 200, String(d), undefined, 'middle', 10)),
  ...[[1, 2.51], [2, 6.31], [3, 15.8], [4, 39.8], [5, 100]].map(([d, r]) => circle(70 + d * 96, 185 - r / 100 * 140, 3.5, { fill: col.gold }) + lbl(62 + d * 96, 178 - r / 100 * 140, String(r), col.gold, 'end', 10)),
  lbl(300, 70, 'each step of 1 magnitude multiplies by 2.51,', undefined, 'middle', 10.5),
  lbl(300, 86, 'so 5 steps = 2.51⁵ = 100', undefined, 'middle', 10.5)
].join(''))

// ── Astro: inverse square law → distance modulus ──
const distPic = svg(640, 190, [
  circle(60, 95, 16, { fill: col.gold }), lbl(60, 135, 'star'),
  ...[[180, 'at 10 pc', 'm = M'], [460, 'at d pc', 'm']].map(([x, a, b]) => line(x as number, 40, x as number, 150, { color: col.blue, dash: '5 4' }) + lbl(x as number, 30, a as string, col.blue) + lbl(x as number, 170, b as string, col.blue)),
  arrow(80, 95, 175, 95, { color: col.faint }), arrow(80, 95, 455, 95, { color: col.faint, opacity: 0.5 }),
  lbl(320, 80, 'I ∝ 1/d², so I₁₀ / I_d = (d / 10)²', col.gold),
  lbl(320, 120, 'm − M = 2.5 log(I₁₀ / I_d) = 5 log(d / 10)', col.gold)
].join(''))

// ── Astro: HR diagram with evolution tracks ──
const hrPic = svg(640, 330, [
  `<rect x="80" y="20" width="500" height="260" fill="none" stroke="currentColor" stroke-opacity=".5"/>`,
  lbl(330, 312, 'temperature / K  (decreasing →)', undefined, 'middle', 11),
  ...[['50 000', 80], ['10 000', 230], ['6000', 360], ['2500', 580]].map(([s, x]) => lbl(x as number, 296, s as string, undefined, 'middle', 10)),
  text(24, 150, 'absolute magnitude', { size: 11, anchor: 'middle' }).replace('<text', '<text transform="rotate(-90 24 150)"'),
  lbl(72, 28, '−10', undefined, 'end', 10), lbl(72, 150, '+5', undefined, 'end', 10), lbl(72, 280, '+15', undefined, 'end', 10),
  `<path d="M95,40 C200,90 300,130 370,160 S520,250 570,268" fill="none" stroke="${col.blue}" stroke-width="14" stroke-opacity=".25" stroke-linecap="round"/>`, lbl(120, 100, 'main sequence', col.blue, 'start'),
  `<ellipse cx="460" cy="85" rx="70" ry="22" fill="${col.rose}" fill-opacity=".16"/>`, lbl(500, 76, 'red giants', col.rose),
  `<ellipse cx="400" cy="38" rx="120" ry="12" fill="${col.purple}" fill-opacity=".16"/>`, lbl(400, 42, 'supergiants', col.purple),
  `<ellipse cx="190" cy="250" rx="55" ry="14" fill="${col.green}" fill-opacity=".16"/>`, lbl(190, 254, 'white dwarfs', col.green),
  circle(370, 160, 5, { fill: col.gold }), lbl(382, 194, 'Sun', col.gold, 'start'),
  path('M370,160 C400,150 440,120 455,90', { color: col.gold, dash: '5 4' }), arrow(450, 98, 456, 88, { color: col.gold }),
  path('M455,88 C380,110 260,190 200,245', { color: col.gold, dash: '5 4' }), arrow(208, 238, 199, 246, { color: col.gold }),
  lbl(320, 222, 'planetary nebula,', col.gold, 'start', 10), lbl(320, 235, 'core left behind', col.gold, 'start', 10)
].join(''))

const P7 = 'physics-particles-7', W7 = 'physics-mechmat-7', D8 = 'cs-ds-8', A5 = 'physics-astro-5', A6 = 'physics-astro-6', A9 = 'physics-astro-9'

export const deepen1: Record<string, LessonExtra> = {
  'l-phys-conservation': {
    minutes: 50,
    mid: [
      h('Skill 3: what really happens in β decay'),
      p('A neutron and a proton differ by one quark: n = udd, p = uud. In **β⁻ decay** a down quark turns into an up quark. The **weak interaction** is the only one that can change a quark\'s type (its "flavour"), and it does it by emitting a W boson, which then decays into the lepton pair.'),
      diagram(betaPic, 'Time runs upwards. In β⁻ decay a d quark becomes u by emitting a W⁻, which decays into an electron and an electron antineutrino. In β⁺ decay a u quark becomes d by emitting a W⁺, which decays into a positron and an electron neutrino.'),
      table(['Decay', 'Quark change', 'Boson', 'Leptons out', 'Check Lₑ'], [['β⁻', 'd → u', 'W⁻', 'e⁻ + ν̄ₑ', '0 → +1 − 1 = 0'], ['β⁺', 'u → d', 'W⁺', 'e⁺ + νₑ', '0 → −1 + 1 = 0']]),
      p('**Why the antineutrino in β⁻:** the electron has Lₑ = +1, so something with Lₑ = −1 must come out with it to keep the total at zero. That is the antineutrino. The same reasoning in β⁺ gives a neutrino to balance the positron\'s Lₑ = −1.'),
      h('Skill 4: checking with quark charges'),
      table(['Quark', 'Q', 'B', 'S'], [['u', '+⅔', '+⅓', '0'], ['d', '−⅓', '+⅓', '0'], ['s', '−⅓', '+⅓', '−1'], ['antiquarks ū, d̄, s̄', 'opposite sign', '−⅓', 's̄ has S = +1']]),
      p('If a question gives quark contents, you can build every quantum number yourself. Each quark has B = ⅓, so three quarks make B = 1 (baryons) and a quark–antiquark pair makes B = 0 (mesons). This is the deeper reason baryon number is conserved: quarks are never created or destroyed on their own, only in quark–antiquark pairs, which add nothing to B.'),
      ex('Example 4.1: quantum numbers from quarks', 'The Σ⁺ is uus. Find its charge, baryon number and strangeness.', ['Q = ⅔ + ⅔ − ⅓ = +1', 'B = ⅓ + ⅓ + ⅓ = 1', 'S = 0 + 0 − 1 = −1 (one strange quark)'], 'Q = +1, B = 1, S = −1: a strange baryon'),
      ex('Example 4.2: the reaction that found the Ω⁻', 'K⁻ + p → Ω⁻ + K⁺ + K⁰. Given S(K⁻) = −1, S(Ω⁻) = −3, S(K⁺) = S(K⁰) = +1, show this can happen through the strong interaction.', ['Q: −1 + 1 = 0 → −1 + 1 + 0 = 0 ✓', 'B: 0 + 1 = 1 → 1 + 0 + 0 = 1 ✓', 'L: 0 → 0 ✓', 'S: −1 + 0 = −1 → −3 + 1 + 1 = −1 ✓', 'Strangeness is conserved as well, so nothing forbids the strong interaction'], 'All conserved, so it can go by the strong interaction'),
      h('Skill 5: energy also has to balance'),
      p('Conservation of energy means a particle **at rest** can only decay into products whose total rest energy is smaller. The difference becomes kinetic energy of the products.'),
      ex('Example 5.1', 'Rest energies: n 939.57 MeV, p 938.27 MeV, e⁻ 0.511 MeV, ν̄ₑ ≈ 0. Show that a free neutron can decay, and find the energy released.', ['Products: 938.27 + 0.511 = 938.78 MeV', 'This is less than 939.57 MeV, so the decay is allowed', 'Energy released = 939.57 − 938.78'], '0.79 MeV, shared as kinetic energy of the products'),
      p('**Why the proton does not decay:** it is the lightest baryon. Any decay would need a lighter baryon to carry B = 1, and there isn\'t one, so baryon number conservation makes the proton stable.'),
      h('Skill 6: which interaction?'),
      table(['Clue', 'Interaction'], [['Only hadrons, strangeness conserved, very fast', 'Strong'], ['A neutrino or antineutrino is involved', 'Weak'], ['Strangeness changes by 1, or a quark changes flavour', 'Weak'], ['Photons and charged particles only', 'Electromagnetic']]),
      tip('In a "can this happen?" answer, name the rule that is broken. "Baryon number is not conserved: 1 on the left, 0 on the right" scores; "the numbers don\'t add up" does not.'),
      mistake('Forgetting that antiparticles have the opposite value of every quantum number. ν̄ₑ has Lₑ = −1, the antiproton has B = −1, and K⁺ (us̄) has S = +1 because it contains an anti-strange quark.'),
      tryIt(mcq('dp1-pc1', P7, 2, 'Which quark change happens in β⁺ decay?', ['u → d', 'd → u', 's → u', 'u → s'], 'p (uud) becomes n (udd), so one up quark becomes a down quark.'))
    ],
    quiz: [
      mcq('dp1-pc2', P7, 2, 'Why must an antineutrino be emitted in β⁻ decay rather than a neutrino?', ['To conserve electron lepton number', 'To conserve charge', 'To conserve baryon number', 'To conserve strangeness'], 'The e⁻ has Lₑ = +1, so the other lepton must have Lₑ = −1.'),
      mcq('dp1-pc3', P7, 2, 'K⁰ is ds̄. What is its strangeness?', ['+1', '−1', '0', '+2'], 'The anti-strange quark has S = +1.'),
      short('dp1-pc4', P7, 3, 'Explain why the proton is thought to be stable.', ['It is the lightest baryon', 'Baryon number must be conserved, so it cannot decay into lighter non-baryons'], 'Lightest baryon + baryon number conservation.'),
      num('dp1-pc5', P7, 2, 'Σ⁻ is dds. What is its charge (in units of e)?', -1, 0.01, '−⅓ − ⅓ − ⅓ = −1.')
    ]
  },

  'l-phys-workpower': {
    minutes: 50,
    mid: [
      h('Skill 4: why only part of the force counts'),
      diagram(anglePic, 'Only the component of F along the displacement, F cos θ, transfers energy. The vertical component F sin θ is perpendicular to the motion and does no work (though it does reduce the normal reaction).'),
      h('Skill 5: area under a force–displacement graph'),
      p('When the force changes, W = Fs no longer works directly. Instead, split the motion into tiny steps: over each step the force is almost constant, so the work is F × Δs, which is a thin strip of area under the graph. Adding all the strips gives **work = area under the F–s graph**. This is the same idea as finding displacement from the area under a v–t graph.'),
      diagram(fsPic, 'Split the area into shapes you can calculate: here a triangle and a rectangle, giving 1600 J in total.'),
      ex('Example 5.1', 'The force on an object rises steadily from 0 to 400 N over the first 2.0 m, then stays at 400 N until 5.0 m. Find the total work done.', ['Triangle: ½ × 2.0 × 400 = 400 J', 'Rectangle: 3.0 × 400 = 1200 J', 'Total = 400 + 1200'], '1600 J'),
      tip('For a curved graph, count squares: find the work represented by one square (its width × height in N and m), count the squares under the curve (half squares count as half), and multiply.'),
      h('Skill 6: energy accounting with friction'),
      p('Work done against friction is energy transferred to the surroundings as heat. So for an object moving on a slope: **loss of Eₚ = gain of Eₖ + work done against friction**. Each term is an energy in joules, so you can add and subtract them directly.'),
      ex('Example 6.1', 'A 70 kg skier starts from rest and slides 50 m down a slope at 20° to the horizontal. The average friction and air resistance total 60 N. Find their speed at the bottom.', ['Height lost = 50 sin 20° = 17.1 m', 'Loss of Eₚ = 70 × 9.81 × 17.1 = 11 700 J', 'Work against resistance = 60 × 50 = 3000 J', 'Gain in Eₖ = 11 743 − 3000 = 8743 J', 'v = √(2 × 8743 / 70)'], '15.8 m s⁻¹'),
      h('Skill 7: power when the vehicle accelerates'),
      p('P = Fv gives the **driving force** at any speed: F = P/v. At low speed the engine can push hard; at high speed the same power gives a smaller force. Newton\'s second law then gives the acceleration: driving force − resistance = ma. The top speed is reached when the driving force has dropped to equal the resistance.'),
      ex('Example 7.1', 'A 1200 kg car\'s engine delivers 30 kW. Resistive forces are 800 N. Find (a) its acceleration at 20 m s⁻¹ and (b) its top speed if the resistance stays at 800 N.', ['(a) Driving force = 30 000 / 20 = 1500 N', 'Resultant force = 1500 − 800 = 700 N', 'a = 700 / 1200 = 0.58 m s⁻²', '(b) At top speed, driving force = resistance, so 30 000 / v = 800', 'v = 37.5 m s⁻¹'], '(a) 0.58 m s⁻² (b) 37.5 m s⁻¹'),
      mistake('Using P = Fv with the resultant force. P = Fv uses the force the engine provides (the driving force), not the resultant force.'),
      tryIt(num('dp1-wp1', W7, 2, 'An engine delivers 45 kW at 15 m s⁻¹. What is the driving force, in N?', 3000, 5, 'F = P/v = 45 000 / 15.'))
    ],
    quiz: [
      mcq('dp1-wp2', W7, 1, 'What does the area under a force–displacement graph represent?', ['Work done', 'Power', 'Impulse', 'Momentum'], 'Each strip F × Δs is work, so the total area is work done.'),
      mcq('dp1-wp3', W7, 2, 'A box is pulled along the floor by a rope at 40° to the horizontal. Which component of the tension does work?', ['T cos 40°', 'T sin 40°', 'T', 'T tan 40°'], 'Only the component along the motion transfers energy.'),
      num('dp1-wp4', W7, 3, 'A 1000 kg car has 40 kW of engine power and constant resistance of 1000 N. What is its top speed in m s⁻¹?', 40, 0.5, 'At top speed P/v = resistance: v = 40 000 / 1000.'),
      short('dp1-wp5', W7, 2, 'A ball rolls down a ramp. Explain why its kinetic energy at the bottom is less than the gravitational potential energy it has lost.', ['Work is done against friction/air resistance', 'This energy is transferred to the surroundings as heat (thermal energy)'], 'Loss of Eₚ = gain in Eₖ + work done against resistance.')
    ]
  },

  'l-cs-dictionaries': {
    minutes: 45,
    mid: [
      h('Skill 2: what happens inside a dictionary'),
      p('A dictionary is an **abstract data type**: it describes what you can do (add, look up, delete by key), not how. Most languages implement it with a **hash table**. The key is passed through a hash function, which turns it into the index of a bucket, and the value is stored there.'),
      diagram(hashPic, 'A toy hash table with 7 buckets. Looking up "dog" means hashing it to 6 and going straight there, without scanning the other keys.'),
      ex('Example 2.1: hashing by hand', 'Use hash(key) = (sum of the ASCII codes) MOD 7. Find the buckets for "cat" (c = 99, a = 97, t = 116), "dog" (d = 100, o = 111, g = 103) and "act".', ['"cat": 99 + 97 + 116 = 312, and 312 MOD 7 = 4', '"dog": 100 + 111 + 103 = 314, and 314 MOD 7 = 6', '"act": same letters, so the same sum, 312 → bucket 4'], '"cat" and "act" collide in bucket 4'),
      p('**Why collisions happen and how they are handled:** there are far more possible keys than buckets, so two keys will sometimes hash to the same place. **Chaining** stores a small list in each bucket; **open addressing** (linear probing) moves on to the next free bucket. When the table gets too full (a high load factor), it is **rehashed** into a bigger table. That keeps lookups close to O(1) on average.'),
      p('**Why keys must be immutable:** the bucket is chosen from the key\'s value when it is stored. If the key could change afterwards, its hash would change and the dictionary would look in the wrong bucket. That is why Python allows strings, numbers and tuples as keys but not lists.'),
      h('Skill 3: choosing a dictionary'),
      table(['Task', 'Best structure', 'Why'], [['Look up a student by ID', 'Dictionary', 'Direct access by key, O(1) on average'], ['Keep the order of arrivals', 'List / queue', 'Dictionaries are about keys, not position'], ['Find all students with a grade above 7', 'Either, but you must scan all items', 'No key helps with a range query'], ['Count how often each word appears', 'Dictionary', 'Key = word, value = count']]),
      h('Skill 4: applications'),
      p('**Information retrieval** is the classic use. A search engine keeps an **inverted index**: a dictionary whose keys are words and whose values are the documents that contain them. To find pages containing "theatre", it looks up one key instead of reading every page.'),
      code('index = {}\ndocs = {1: "book a theatre seat", 2: "theatre tickets on sale", 3: "seat map"}\nfor doc_id, text in docs.items():\n    for word in text.split():\n        index.setdefault(word, set()).add(doc_id)\n\nprint(index["theatre"])                 # {1, 2}\nprint(index["seat"] & index["theatre"])  # {1}: pages with both words', 'An inverted index built with a dictionary of sets'),
      p('Dictionaries can also hold records: each value can be another dictionary, such as seats = {"A1": {"price": 12.5, "booked": True}}. This is how JSON data is structured, and it is a natural way to store seat data in a booking system like StageSeat.'),
      ex('Example 4.1: trace it', 'What is printed?\nstock = {"pen": 4, "ink": 0}\nstock["pen"] -= 1\nstock["pad"] = stock.get("pad", 0) + 3\nfor k in stock:\n    if stock[k] > 0: print(k, stock[k])', ['After line 2: pen = 3', 'Line 3: "pad" is missing, so get returns 0, and pad = 3', 'The loop skips ink (0)'], 'pen 3, then pad 3'),
      mistake('Saying a dictionary is "sorted". Its purpose is fast access by key. Python keeps insertion order, but you cannot assume keys are in any sorted order.'),
      tryIt(mcq('dp1-cd1', D8, 2, 'Why can a Python list not be used as a dictionary key?', ['It is mutable, so its hash could change after it is stored', 'Lists are too long to hash', 'Keys must be strings', 'Lists cannot be compared'], 'Keys must be immutable so their hash stays the same.'))
    ],
    quiz: [
      mcq('dp1-cd2', D8, 1, 'A dictionary is usually implemented using…', ['a hash table', 'a stack', 'a linked list only', 'a binary tree only'], 'Hashing the key gives the bucket directly.'),
      mcq('dp1-cd3', D8, 2, 'Two different keys hash to the same bucket. This is called…', ['a collision', 'an overflow', 'a rehash', 'a key error'], 'Collisions are handled by chaining or open addressing.'),
      short('dp1-cd4', D8, 2, 'Explain how a dictionary could be used by a search engine to find web pages containing a given word.', ['Keys are words', 'Each value is the list/set of pages containing that word, so a lookup by word returns the pages directly'], 'An inverted index.'),
      num('dp1-cd5', D8, 2, 'Using hash = (sum of ASCII codes) MOD 7, which bucket does "emu" go in? (e = 101, m = 109, u = 117)', 5, 0, '101 + 109 + 117 = 327; 327 MOD 7 = 5.')
    ]
  },

  'l-astro-apparentmag': {
    minutes: 40,
    pre: [
      spec('Apparent magnitude, m. Hipparcos scale; the dimmest visible stars have a magnitude of 6 (3.9.2.1)', 'Relation between brightness and apparent magnitude; a difference of 1 on the magnitude scale is an intensity ratio of 2.51', 'Brightness is a subjective scale of measurement'),
      keyterms([['Apparent magnitude m', 'How bright an object appears from Earth, on the Hipparcos scale. Smaller (or more negative) = brighter.'], ['Intensity', 'Power received per unit area, in W m⁻². What a detector actually measures.'], ['Brightness', 'How bright something looks to the eye. It is subjective, which is why the scale is logarithmic.']])
    ],
    mid: [
      h('Why the scale is logarithmic'),
      p('The eye does not respond to intensity linearly: each step that **looks** equal is really a multiplication by roughly the same factor. Hipparcos\'s 6 classes were equal steps of perceived brightness, so they turned out to be equal **ratios** of intensity. When this was measured, magnitude 1 was about 100 times as intense as magnitude 6, and the modern scale fixes that ratio at exactly 100.'),
      diagram(magPic, 'Each step of 1 magnitude multiplies the intensity by 2.51. Five steps make 2.51⁵ = 100.'),
      f('m₁ − m₂ = 2.5 log₁₀(I₂ / I₁)', 'The same rule in log form'),
      p('**Where the log form comes from:** start from I₂/I₁ = 100^((m₁ − m₂)/5). Take log₁₀ of both sides: log(I₂/I₁) = 2(m₁ − m₂)/5, so m₁ − m₂ = 2.5 log(I₂/I₁). Use it when you know the intensity ratio and want the magnitude difference.'),
      ex('Example 2.1: from intensity to magnitude', 'Star A delivers 40 times the intensity of star B at Earth. Star B has m = 6.5. Find m for star A.', ['m_B − m_A = 2.5 log(40) = 4.0', 'm_A = 6.5 − 4.0'], 'm_A = 2.5'),
      ex('Example 2.2: very bright objects', 'The Sun has m = −26.7 and the full Moon m = −12.7. How many times greater is the Sun\'s intensity?', ['Δm = −12.7 − (−26.7) = 14.0', 'Ratio = 10^(0.4 × 14.0) = 10^5.6'], 'About 4 × 10⁵ times'),
      table(['Object', 'm'], [['Sun', '−26.7'], ['Full Moon', '−12.7'], ['Venus at its brightest', '−4.6'], ['Sirius (brightest star)', '−1.46'], ['Faintest visible to the eye', '+6'], ['Faintest seen by the Hubble Space Telescope', 'about +31']]),
      tip('2.51^Δm and 10^(0.4Δm) are the same number, since 2.51 ≈ 10^0.4. Use whichever your calculator handles more easily, but be consistent.'),
      tryIt(num('dp1-am1', A5, 2, 'Vega has m = 0.03 and Polaris has m = 1.98. How many times more intense is Vega\'s light?', 6.0, 0.1, '2.51^1.95 ≈ 6.0.'))
    ],
    quiz: [
      mcq('dp1-am2', A5, 1, 'Which star appears brightest from Earth?', ['m = −1.5', 'm = 0', 'm = 1.5', 'm = 6'], 'More negative = brighter.'),
      mcq('dp1-am3', A5, 2, 'Why is the magnitude scale logarithmic?', ['The eye responds to ratios of intensity, not differences', 'Stars are far away', 'Intensity follows an inverse square law', 'Hipparcos used a telescope'], 'Equal perceived steps are equal intensity ratios.'),
      num('dp1-am4', A5, 2, 'Two stars differ in intensity by a factor of 1000. What is their difference in apparent magnitude?', 7.5, 0.05, '2.5 log(1000) = 7.5.')
    ]
  },

  'l-astro-absmag': {
    minutes: 50,
    pre: [
      spec('Absolute magnitude, M. Parsec and light year (3.9.2.2)', 'Definition of M; relation to m: m − M = 5 log(d/10)'),
      keyterms([['Absolute magnitude M', 'The apparent magnitude a star would have at a distance of 10 parsecs.'], ['Parsec (pc)', 'The distance at which 1 AU subtends an angle of 1 arcsecond. 1 pc = 3.08 × 10¹⁶ m ≈ 3.26 ly.'], ['Light-year (ly)', 'Distance light travels in one year: 9.46 × 10¹⁵ m.'], ['Standard candle', 'An object of known absolute magnitude, used to find distances.']])
    ],
    mid: [
      h('Where m − M = 5 log(d/10) comes from'),
      diagram(distPic, 'The same star seen from 10 pc and from d pc. The inverse square law gives the intensity ratio, and the magnitude scale turns that ratio into a difference.'),
      p('At distance d the intensity is I_d; at 10 pc it would be I₁₀. By the **inverse square law**, I₁₀/I_d = (d/10)². Using the log form of the magnitude scale: m − M = 2.5 log(I₁₀/I_d) = 2.5 log((d/10)²) = **5 log(d/10)**. The factor 5 is 2.5 × 2, with the 2 coming from the square in the inverse square law.'),
      p('**Why this matters:** m tells you how bright a star looks; M tells you how bright it really is (its luminosity). The difference m − M, called the **distance modulus**, depends only on distance.'),
      h('Parallax and the parsec'),
      p('As Earth orbits the Sun, a nearby star seems to shift against the distant background. The parallax angle p is half the total shift. For small angles, d (in pc) = 1 / p (in arcseconds). That is the whole point of the parsec: it makes this relation as simple as possible.'),
      ex('Example 3.1', 'A star has a parallax angle of 0.004 arcseconds. Find its distance in pc and in light-years.', ['d = 1/0.004 = 250 pc', 'In light-years: 250 × 3.26'], '250 pc ≈ 815 ly'),
      ex('Example 3.2: the Sun\'s absolute magnitude', 'The Sun has m = −26.7 at a distance of 1 AU = 1.50 × 10¹¹ m. Find M.', ['d = 1.50 × 10¹¹ / 3.08 × 10¹⁶ = 4.87 × 10⁻⁶ pc', 'm − M = 5 log(4.87 × 10⁻⁷) = −31.6', 'M = −26.7 + 31.6'], 'M ≈ +4.9: an ordinary star, which is why it sits mid-way along the main sequence'),
      ex('Example 3.3: predicting m', 'A star with M = −2.0 is 250 pc away. Will it be visible to the naked eye?', ['m = M + 5 log(250/10) = −2.0 + 5 log 25', '= −2.0 + 6.99 = 5.0'], 'm ≈ 5.0, just visible (the naked-eye limit is about 6)'),
      tip('Quick check on the sign: further than 10 pc means m > M (looks dimmer than it would at 10 pc); closer than 10 pc means m < M.'),
      tryIt(num('dp1-ab1', A6, 2, 'A star has m = 12.0 and M = 2.0. How far away is it, in pc?', 1000, 1, 'm − M = 10 = 5 log(d/10), so d/10 = 100.'))
    ],
    quiz: [
      mcq('dp1-ab2', A6, 1, 'Absolute magnitude is defined as the apparent magnitude a star would have at…', ['10 pc', '1 pc', '1 ly', '10 ly'], 'Definition.'),
      mcq('dp1-ab3', A6, 2, 'In m − M = 5 log(d/10), where does the 5 come from?', ['2.5 from the magnitude scale × 2 from the inverse square law', 'Five magnitudes = factor 100', 'There are 5 parsecs in 10 ly', 'It is an experimental constant'], '2.5 log((d/10)²) = 5 log(d/10).'),
      num('dp1-ab4', A6, 2, 'A star\'s parallax is 0.025 arcseconds. What is its distance in pc?', 40, 0.1, 'd = 1/p.'),
      short('dp1-ab5', A6, 2, 'Explain why absolute magnitude, not apparent magnitude, is used to compare the luminosities of stars.', ['Apparent magnitude depends on distance as well as luminosity', 'Absolute magnitude puts every star at the same distance (10 pc), so differences are due to luminosity only'], 'A fair test: same distance for all.')
    ]
  },

  'l-astro-hr': {
    minutes: 50,
    pre: [
      spec('General shape of the HR diagram: main sequence, dwarfs and giants (3.9.2.4)', 'Axis scales range from −10 to +15 (absolute magnitude) and 50 000 K to 2500 K (temperature) or OBAFGKM (spectral class)', 'Position of the Sun on the HR diagram', 'Stellar evolution: path of a star similar to our Sun on the HR diagram from formation to white dwarf'),
      keyterms([['Main sequence', 'The band of stars fusing hydrogen into helium in their cores.'], ['Red giant', 'A star that has left the main sequence, swollen and cooled at its surface, but very luminous.'], ['White dwarf', 'The hot, dense, dim core left behind by a Sun-like star; no fusion.'], ['Planetary nebula', 'The outer layers thrown off by a red giant, leaving the core exposed.']])
    ],
    mid: [
      h('Reading the diagram with Stefan\'s law'),
      p('Every position on the HR diagram is a pair (temperature, luminosity). Stefan\'s law, L = 4πr²σT⁴, links these to the star\'s **radius**. So the diagram is secretly a size chart: stars get bigger towards the **top right** and smaller towards the **bottom left**.'),
      f('r / r☉ = √(L / L☉) ÷ (T / T☉)²', 'From Stefan\'s law, comparing a star to the Sun'),
      ex('Example 4.1: how big is a white dwarf?', 'A white dwarf has a surface temperature of 10 000 K and a luminosity of 0.010 L☉. The Sun\'s surface temperature is 5800 K and its radius is 6.96 × 10⁸ m. Find the white dwarf\'s radius.', ['r/r☉ = √0.010 ÷ (10 000/5800)²', '= 0.10 ÷ 2.97 = 0.034', 'r = 0.034 × 6.96 × 10⁸'], 'r ≈ 2.3 × 10⁷ m, only a few times the radius of Earth'),
      h('The Sun\'s life on the diagram'),
      diagram(hrPic, 'The Sun sits on the main sequence at about 5800 K and M ≈ +5. When its core hydrogen runs out it moves up and right to become a red giant, then sheds a planetary nebula and its core drops down and left to the white dwarf region.'),
      table(['Stage', 'Where it moves', 'Why'], [['Protostar → main sequence', 'Arrives on the main sequence', 'Core becomes hot and dense enough for hydrogen fusion; radiation pressure balances gravity'], ['Main sequence (about 10¹⁰ years for the Sun)', 'Stays almost still', 'Steady hydrogen fusion keeps L and T nearly constant'], ['Red giant', 'Up and to the right', 'Core contracts and heats, hydrogen fuses in a shell, outer layers expand and cool: larger r gives higher L despite lower T'], ['Planetary nebula', 'Moves quickly left', 'Outer layers drift away, exposing the hot core'], ['White dwarf', 'Down and to the left', 'No fusion: hot but tiny, so dim; it slowly cools over billions of years']]),
      p('**More massive stars** start higher up the main sequence (hotter, brighter), burn through their hydrogen much faster, and swell into **supergiants** at the very top. They end as supernovae, leaving neutron stars or black holes, which are not plotted on the HR diagram.'),
      tip('In a "describe the path" question, give direction words (up, down, left, right) and the reason for each move in terms of temperature and luminosity. That is where the marks are.'),
      tryIt(mcq('dp1-hr1', A9, 2, 'Star X is at the same temperature as star Y but 100 times more luminous. How do their radii compare?', ['X is 10 times larger', 'X is 100 times larger', 'X is 10 000 times larger', 'They are the same size'], 'L ∝ r² at fixed T, so r ∝ √L = √100 = 10.'))
    ],
    quiz: [
      mcq('dp1-hr2', A9, 1, 'What is the approximate absolute magnitude of the Sun?', ['+5', '−5', '+15', '−10'], 'M ≈ +4.8.'),
      mcq('dp1-hr3', A9, 2, 'Red giants are cool but very luminous. This means they must be…', ['very large', 'very small', 'very close', 'very dense'], 'Stefan\'s law: low T, high L needs a large surface area.'),
      short('dp1-hr4', A9, 3, 'Describe and explain the change in position on the HR diagram when a Sun-like star leaves the main sequence.', ['Moves up and to the right', 'Its surface cools (lower T, so right)', 'It expands greatly, so its luminosity increases (up)'], 'Red giant stage.'),
      mcq('dp1-hr5', A9, 2, 'Which way does temperature increase along the x-axis of an HR diagram?', ['To the left', 'To the right', 'Upwards', 'It is not plotted'], 'Hot stars are on the left.')
    ]
  }
}
