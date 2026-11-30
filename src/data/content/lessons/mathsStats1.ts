import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, f, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { axes, circle, col, line, path, svg, text } from './svg'

// Edexcel 9MA0 Statistics Year 1 chapters 1 to 4: data collection and sampling, measures of location and spread,
// representations of data, correlation and regression. Revision style in the l-mrev-parametric format.
// Every statistic here was checked in Python (numpy).

const S1 = 'maths-stats-1', S2 = 'maths-stats-2', S3 = 'maths-stats-3', S4 = 'maths-stats-4'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const dot = (x: number, y: number, c: string = col.blue, r = 3.5) => circle(x, y, r, { fill: c, color: c })

const samplingPic = (() => {
  const out: string[] = []
  const panels: [string, string, (i: number) => boolean, (i: number) => string][] = [
    ['Simple random', 'every member equally likely', i => [3, 8, 14, 21, 27, 33].includes(i), () => col.faint],
    ['Systematic', 'every 6th from a random start (3)', i => i % 6 === 3, () => col.faint],
    ['Stratified', 'same proportion from each group', i => [1, 4, 13, 16, 26, 30].includes(i), i => i < 12 ? col.purple : i < 24 ? col.green : col.rose]
  ]
  panels.forEach(([name, sub, chosen, base], k) => {
    const x0 = 20 + k * 215
    for (let i = 0; i < 36; i++) {
      const cx = x0 + 18 + (i % 6) * 30, cy = 40 + Math.floor(i / 6) * 22
      out.push(chosen(i) ? dot(cx, cy, col.gold, 6) : circle(cx, cy, 6, { color: base(i), opacity: 0.8 }))
    }
    out.push(lbl(x0 + 93, 186, name, col.gold, 'middle', 11), lbl(x0 + 93, 202, sub, undefined, 'middle', 9.5))
  })
  return svg(660, 212, out.join(''))
})()

const spreadPic = (() => {
  const X = (v: number) => 60 + (v - 0) * 36, out: string[] = []
  out.push(line(40, 110, 620, 110))
  for (let v = 0; v <= 15; v++) out.push(line(X(v), 106, X(v), 114, { width: 1 }), lbl(X(v), 130, String(v), undefined, 'middle', 9.5))
  ;[3, 5, 6, 8, 9, 12, 14].forEach(v => out.push(dot(X(v), 94, col.blue, 5)))
  out.push(line(X(8.143), 60, X(8.143), 110, { color: col.gold, width: 2 }), lbl(X(8.143), 52, 'mean 8.14', col.gold, 'middle', 10.5))
  out.push(line(X(8.143 - 3.603), 160, X(8.143 + 3.603), 160, { color: col.rose, width: 2 }), line(X(8.143 - 3.603), 154, X(8.143 - 3.603), 166, { color: col.rose }), line(X(8.143 + 3.603), 154, X(8.143 + 3.603), 166, { color: col.rose }), lbl(X(8.143), 182, 'mean ± 1 sd: 4.54 to 11.75', col.rose, 'middle', 10.5))
  out.push(lbl(X(5), 76, 'Q₁', col.green, 'middle', 10), lbl(X(12), 76, 'Q₃', col.green, 'middle', 10))
  out.push(lbl(620, 30, 'Data: 3, 5, 6, 8, 9, 12, 14', undefined, 'end', 10.5), lbl(620, 48, 'Σx = 57, Σx² = 555', undefined, 'end', 10.5))
  return svg(660, 194, out.join(''))
})()

const cumPic = (() => {
  const X = (t: number) => 60 + t * 3.4, Y = (c: number) => 190 - c * 3.2, out: string[] = []
  out.push(axes(60, 190, 330, 175, 't (min)', 'cumulative frequency'))
  const pts: [number, number][] = [[0, 0], [10, 5], [20, 17], [30, 35], [50, 45], [80, 50]]
  out.push(path('M ' + pts.map(([t, c]) => `${X(t).toFixed(1)} ${Y(c).toFixed(1)}`).join(' L '), { color: col.blue, width: 2 }))
  pts.forEach(([t, c]) => out.push(dot(X(t), Y(c))))
  const marks: [number, number, string, string][] = [[12.5, 16.25, 'Q₁ = 16.25', col.green], [25, 24.44, 'median = 24.4', col.gold], [37.5, 35, 'Q₃ = 35', col.green]]
  marks.forEach(([c, t, s, k]) => out.push(line(X(0), Y(c), X(t), Y(c), { color: k, dash: '4 3', width: 1.2 }), line(X(t), Y(c), X(t), 190, { color: k, dash: '4 3', width: 1.2 })))
  ;[0, 10, 20, 30, 40, 50, 60, 70, 80].forEach(t => out.push(lbl(X(t), 204, String(t), undefined, 'middle', 9)))
  ;[10, 20, 30, 40, 50].forEach(c => out.push(lbl(54, Y(c) + 3, String(c), undefined, 'end', 9)))
  out.push(lbl(400, 50, 'Read across from n/4, n/2, 3n/4', undefined, 'start', 10.5), lbl(400, 68, '(n = 50: 12.5, 25, 37.5)', undefined, 'start', 10.5))
  marks.forEach(([, , s, k], i) => out.push(lbl(400, 100 + i * 20, s, k, 'start', 10.5)))
  out.push(lbl(400, 172, 'Plot at upper class boundaries', col.blue, 'start', 10.5))
  return svg(660, 214, out.join(''))
})()

const histPic = (() => {
  const X = (t: number) => 60 + t * 3.4, Y = (fd: number) => 180 - fd * 80, out: string[] = []
  out.push(axes(60, 180, 330, 165, 't (min)', 'frequency density'))
  const bars: [number, number, number][] = [[0, 10, 5], [10, 20, 12], [20, 30, 18], [30, 50, 10], [50, 80, 5]]
  bars.forEach(([a, b, fr]) => { const fd = fr / (b - a); out.push(`<rect x="${X(a)}" y="${Y(fd)}" width="${X(b) - X(a)}" height="${180 - Y(fd)}" fill="${col.blue}" fill-opacity="0.35" stroke="${col.blue}" stroke-width="1.4"/>`) })
  ;[0, 10, 20, 30, 50, 80].forEach(t => out.push(lbl(X(t), 194, String(t), undefined, 'middle', 9)))
  ;[0.5, 1, 1.5].forEach(v => out.push(lbl(54, Y(v) + 3, String(v), undefined, 'end', 9)))
  out.push(lbl(400, 40, 'frequency density = frequency ÷ class width', col.gold, 'start', 10.5))
  const rows = ['0–10: 5 ÷ 10 = 0.5', '10–20: 12 ÷ 10 = 1.2', '20–30: 18 ÷ 10 = 1.8', '30–50: 10 ÷ 20 = 0.5', '50–80: 5 ÷ 30 ≈ 0.17']
  rows.forEach((r, i) => out.push(lbl(400, 66 + i * 18, r, undefined, 'start', 10)))
  out.push(lbl(400, 170, 'Area of each bar ∝ frequency', col.blue, 'start', 10.5))
  return svg(660, 204, out.join(''))
})()

const boxPic = (() => {
  const X = (v: number) => 50 + v * 7, out: string[] = []
  out.push(line(X(0), 150, X(80), 150))
  for (let v = 0; v <= 80; v += 10) out.push(line(X(v), 146, X(v), 154, { width: 1 }), lbl(X(v), 170, String(v), undefined, 'middle', 9.5))
  const y = 90
  out.push(line(X(2), y, X(16), y, { color: col.blue }), line(X(35), y, X(60), y, { color: col.blue }), line(X(2), y - 10, X(2), y + 10, { color: col.blue }), line(X(60), y - 10, X(60), y + 10, { color: col.blue }))
  out.push(`<rect x="${X(16)}" y="${y - 22}" width="${X(35) - X(16)}" height="44" fill="${col.blue}" fill-opacity="0.2" stroke="${col.blue}" stroke-width="1.6"/>`, line(X(24), y - 22, X(24), y + 22, { color: col.gold, width: 2.2 }))
  out.push(line(X(75) - 5, y - 5, X(75) + 5, y + 5, { color: col.rose, width: 2 }), line(X(75) - 5, y + 5, X(75) + 5, y - 5, { color: col.rose, width: 2 }))
  const tags: [number, string, string][] = [[2, 'lowest 2', col.blue], [16, 'Q₁ 16', col.green], [24, 'median 24', col.gold], [35, 'Q₃ 35', col.green], [60, 'highest non-outlier 60', col.blue], [75, 'outlier 75', col.rose]]
  tags.forEach(([v, s, k], i) => out.push(lbl(X(v), i % 2 ? 128 : 56, s, k, 'middle', 10)))
  out.push(lbl(50, 196, 'Outlier if > Q₃ + 1.5 × IQR = 35 + 1.5 × 19 = 63.5 (or < Q₁ − 1.5 × IQR = −12.5)', undefined, 'start', 10.5))
  return svg(660, 206, out.join(''))
})()

const corrPic = (() => {
  const out: string[] = []
  const P: [number, number][] = [[0.1, 0.2], [0.2, 0.35], [0.3, 0.25], [0.4, 0.5], [0.5, 0.45], [0.6, 0.7], [0.7, 0.6], [0.8, 0.85], [0.9, 0.75], [0.35, 0.4]]
  const sets: [string, [number, number][], string][] = [['Positive (r = 0.93)', P, col.blue], ['Negative (r = −0.93)', P.map(([a, b]) => [a, 1 - b]), col.rose], ['No correlation (r ≈ 0)', [[0.1, 0.6], [0.2, 0.2], [0.3, 0.8], [0.4, 0.4], [0.5, 0.65], [0.6, 0.15], [0.7, 0.55], [0.8, 0.85], [0.9, 0.3], [0.55, 0.4]], col.gold]]
  sets.forEach(([name, pts, c], k) => {
    const x0 = 30 + k * 215
    out.push(axes(x0, 160, 175, 140, 'x', 'y'))
    pts.forEach(([a, b]) => out.push(dot(x0 + 8 + a * 160, 160 - 8 - b * 125, c)))
    out.push(lbl(x0 + 88, 190, name, c, 'middle', 10.5))
  })
  return svg(660, 200, out.join(''))
})()

const regPic = (() => {
  const X = (h: number) => 60 + h * 22, Y = (s: number) => 190 - s * 1.5, out: string[] = []
  out.push(axes(60, 190, 400, 170, 'hours revised, x', 'score, y'))
  out.push(`<rect x="${X(2)}" y="22" width="${X(12) - X(2)}" height="168" fill="${col.green}" fill-opacity="0.08"/>`)
  out.push(line(X(0), Y(26.24), X(12), Y(26.24 + 4.549 * 12), { color: col.blue, width: 2 }), line(X(12), Y(26.24 + 4.549 * 12), X(17), Y(26.24 + 4.549 * 17), { color: col.blue, width: 2, dash: '5 4' }))
  ;[[2, 35], [4, 44], [5, 50], [7, 58], [8, 62], [10, 73], [12, 80]].forEach(([a, b]) => out.push(dot(X(a), Y(b), col.gold, 4)))
  out.push(lbl(X(7), 40, 'interpolation: within data', col.green, 'middle', 10), lbl(X(14.8), 150, 'extrapolation', col.rose, 'middle', 10), lbl(X(14.8), 164, '(unreliable)', col.rose, 'middle', 10))
  ;[0, 2, 4, 6, 8, 10, 12, 14].forEach(h => out.push(lbl(X(h), 204, String(h), undefined, 'middle', 9)))
  ;[20, 40, 60, 80, 100].forEach(s => out.push(lbl(54, Y(s) + 3, String(s), undefined, 'end', 9)))
  out.push(lbl(480, 80, 'y = 26.2 + 4.55x', col.blue, 'start', 11.5), lbl(480, 104, 'b = 4.55: each extra hour', undefined, 'start', 10), lbl(480, 120, 'adds about 4.55 marks', undefined, 'start', 10), lbl(480, 146, 'a = 26.2: predicted score', undefined, 'start', 10), lbl(480, 162, 'with no revision', undefined, 'start', 10))
  return svg(660, 214, out.join(''))
})()

export const mathsStats1Lessons: Lesson[] = [
  {
    id: 'l-mrev-sampling', topicId: S1, subject: 'maths', title: 'Data collection: populations, samples and sampling methods', minutes: 50, mode: 'revise',
    intro: 'Statistics Year 1 chapter 1. Before analysing data you need to know where it came from. This lesson covers populations, censuses and samples, the five sampling methods with their advantages and disadvantages, types of data, and the large data set.',
    blocks: [
      spec('Understand and use the terms "population" and "sample" (Stats 1.1)', 'Use samples to make informal inferences about the population', 'Understand and use sampling techniques, including simple random sampling and opportunity sampling', 'Select or critique sampling techniques in the context of solving a statistical problem, including understanding that different samples can lead to different conclusions about the population'),
      keyterms([['Population', 'The whole set of items that are of interest.'], ['Census', 'Observes or measures every member of a population.'], ['Sample', 'A selection of observations taken from a subset of the population, used to find out about the whole.'], ['Sampling unit', 'An individual member of the population that can be sampled.'], ['Sampling frame', 'A list of all the sampling units, named or numbered, from which a sample is chosen.'], ['Quantitative / qualitative', 'Numerical data / non-numerical (categorical) data.'], ['Discrete / continuous', 'Takes only specific values / can take any value in a range.']]),
      prior(['What fraction of 600 is 30?', '1/20'], ['240/600 × 30 = ?', '12'], ['Is shoe size discrete or continuous?', 'Discrete']),
      h('Skill 1: census or sample?'),
      table(['', 'Advantages', 'Disadvantages'], [['Census', 'Completely accurate result; every member included', 'Time-consuming and expensive; impossible when testing destroys the item; large volume of data to process'], ['Sample', 'Cheaper and quicker; less data to process; only option when testing is destructive', 'Data may not be accurate; may not be large enough to represent small subgroups; natural variation between samples']]),
      p('**Why different samples give different results:** each sample contains different members, so its mean or proportion varies from sample to sample by chance. Larger samples vary less, which is why they give more reliable inferences about the population. This is why exam answers about improving reliability almost always say "use a larger sample".'),
      h('Skill 2: the five sampling methods'),
      diagram(samplingPic, 'Three random methods. Gold circles are the members chosen for the sample.'),
      table(['Method', 'How', 'Advantages', 'Disadvantages'], [
        ['Simple random', 'Number the sampling frame; choose using random numbers (calculator or table), ignoring repeats', 'Free of bias; easy and cheap for small populations; each unit equally likely', 'Needs a sampling frame; not suitable for large populations'],
        ['Systematic', 'Choose every kth member, k = population ÷ sample size, starting from a random member in the first k', 'Simple; quick; good for large populations', 'Needs a sampling frame; can introduce bias if the frame is not random (e.g. has a pattern)'],
        ['Stratified', 'Split into groups (strata); sample randomly from each in proportion to its size', 'Reflects population structure; guarantees proportional representation of each group', 'Population must be clearly classified into strata; each stratum needs its own frame'],
        ['Quota', 'Interviewer selects people to fill quotas for each group, without random selection', 'Small sample can still represent groups; no sampling frame needed; quick and cheap', 'Non-random so can introduce bias; non-responses not recorded; interviewer choice affects the sample'],
        ['Opportunity (convenience)', 'Take whoever is available at the time and fits the criteria', 'Easy to carry out; very cheap', 'Unlikely to be representative; highly dependent on the researcher']
      ]),
      ex('Example 2.1: stratified sample', 'A sixth form has 240 students studying sciences, 200 humanities and 160 languages. A stratified sample of 30 is needed. How many from each group, and how should they be chosen?', ['Total = 600, so the sampling fraction is 30/600 = 1/20', 'Sciences: 240 ÷ 20 = 12; humanities: 200 ÷ 20 = 10; languages: 160 ÷ 20 = 8', 'Within each group, number the students and use random numbers to pick (simple random sampling within each stratum)'], '12, 10, 8, chosen at random within each group'),
      ex('Example 2.2: systematic sample', 'Describe how to take a systematic sample of 25 from a list of 500 customers.', ['k = 500 ÷ 25 = 20', 'Pick a random start between 1 and 20, say 7', 'Then take every 20th: 7, 27, 47, …, 487'], 'Every 20th customer from a random start in 1–20'),
      mistake('Quota and opportunity sampling are non-random. If a question asks for a random method, do not give these, and when critiquing them always mention bias.'),
      tryIt(mcq('lmsam-1', S1, 2, 'Which sampling method does not need a sampling frame?', ['Quota sampling', 'Simple random sampling', 'Systematic sampling', 'Stratified sampling'], 'Quota sampling fills groups without a list.')),
      h('Skill 3: types of data and the large data set'),
      p('Quantitative data can be **discrete** (counts: number of rainy days) or **continuous** (measurements: temperature). Continuous data is often grouped into classes such as 10 ≤ t < 20; the **class boundaries** are 10 and 20, the class width is 10, and the midpoint is 15.'),
      p('The **Edexcel large data set** contains daily weather data for UK and overseas weather stations for May to October in 1987 and 2015 (temperature, rainfall, sunshine, wind, humidity, pressure, visibility, cloud cover). Exam questions expect you to know its structure, for example that "tr" means trace (less than 0.05 mm of rain), that some values are missing ("n/a"), and which variables are measured where.'),
      watch('When asked about the large data set, give answers rooted in it: e.g. "Rainfall recorded as tr must be replaced with a value such as 0 before calculating a mean".'),
      exercise('Exercise A · Sampling', [
        q('A factory makes 2000 bulbs a day. Give one reason a census of lifetimes is not sensible.', 'Testing lifetime destroys the bulbs'),
        q('A club has 45 juniors, 105 adults and 30 seniors. Find the numbers for a stratified sample of 24.', '6, 14, 4'),
        q('Explain how to take a simple random sample of 40 from 800 employees.', 'Number employees 001–800; use a random number generator to pick 40 distinct numbers, ignoring repeats; select those employees', undefined, 'P'),
        q('A student surveys the first 20 people leaving a gym about exercise habits. Name the method and give two criticisms.', 'Opportunity sampling; not representative (gym-goers exercise more), biased, small sample', undefined, 'P'),
        q('Explain why two different random samples from the same population might lead to different conclusions, and how to reduce this.', 'Natural variation between samples; use a larger sample', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A researcher wants to find the mean amount of money spent by students in a canteen. She chooses the first 30 students in the queue.\n(a) State the name of this sampling method. [1]\n(b) Give one disadvantage of this method. [1]\n(c) The canteen has a list of all 450 students. Describe how a systematic sample of 30 could be taken. [2]', 4, ['(a) Opportunity sampling (B1)', '(b) Not random / unlikely to be representative / biased (B1)', '(c) Interval 450 ÷ 30 = 15 (B1); random start between 1 and 15 then every 15th student (B1)']),
      exam('Give one advantage and one disadvantage of stratified sampling. [2]', 2, ['Advantage: sample reflects the population structure / proportional representation of groups (B1)', 'Disadvantage: population must be clearly classified into distinct strata / needs a frame for each stratum (B1)']),
      stretch('Cluster sampling', [p('Cluster sampling (not named in the spec, but useful) splits the population into natural groups such as schools or postcodes, randomly chooses a few whole clusters, then samples everyone in them. It is cheap when the population is spread out, but if the clusters differ from each other the sample may be unrepresentative. It is often confused with stratified sampling: strata are all sampled from, clusters are not.')]),
      link('PMT\'s Edexcel Statistics notes on data collection and the large data set are on the Notes tab.')
    ],
    summary: ['Census: whole population; sample: subset', 'Random: simple random, systematic, stratified', 'Non-random: quota, opportunity (risk of bias)', 'Stratified: sample size ∝ stratum size', 'Larger samples give more reliable inferences', 'Know the large data set: weather, May–Oct, 1987 and 2015'],
    checks: [mcq('lc-msam-1', S1, 1, 'A list of all the sampling units is called…', ['a sampling frame', 'a census', 'a stratum', 'a quota'], 'Sampling frame.')],
    quiz: [
      num('lq-msam-1', S1, 1, 'Stratified sample of 30 from 600 students: how many from a group of 240?', 12, 0, '240 × 30/600.'),
      mcq('lq-msam-2', S1, 1, 'Opportunity sampling is…', ['non-random', 'random', 'the same as systematic', 'a census'], 'Whoever is available.'),
      num('lq-msam-3', S1, 2, 'Systematic sample of 25 from 500: interval k?', 20, 0, '500 ÷ 25.'),
      mcq('lq-msam-4', S1, 2, 'A census is suitable when…', ['the population is small and testing is not destructive', 'testing destroys items', 'the population is huge', 'results are needed immediately'], 'Accuracy without destruction.'),
      short('lq-msam-5', S1, 2, 'Give two disadvantages of quota sampling.', ['Non-random so can introduce bias', 'Non-responses not recorded / interviewer choice affects sample'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-mrev-locspread', topicId: S2, subject: 'maths', title: 'Measures of location and spread, including coding', minutes: 70, mode: 'revise',
    intro: 'Statistics Year 1 chapter 2. This lesson covers mean, median, mode, quartiles and percentiles for raw and grouped data (with interpolation), range, IQR, variance and standard deviation using the Σx² formula, and coding.',
    blocks: [
      spec('Interpret measures of central tendency and variation, extending to standard deviation (Stats 2.3)', 'Be able to calculate standard deviation, including from summary statistics', 'Use linear interpolation to calculate percentiles from grouped data', 'Understand and use coding'),
      keyterms([['Mean x̄', 'Σx/n, or Σfx/Σf for frequency data.'], ['Median', 'The middle value when data are in order.'], ['Quartiles Q₁, Q₃', 'Values one quarter and three quarters of the way through the ordered data.'], ['Interquartile range', 'IQR = Q₃ − Q₁: spread of the middle 50%.'], ['Variance σ²', 'Mean of the squared deviations: Σx²/n − x̄².'], ['Standard deviation σ', '√variance, in the same units as the data.'], ['Coding', 'Transforming data by y = (x − a)/b to make calculations easier.']]),
      prior(['Mean of 2, 4, 9', '5'], ['√16 = ?', '4'], ['(57/7)² to 3 s.f.', '66.3']),
      h('Skill 1: averages and quartiles for raw data'),
      p('For n ordered values (Edexcel convention): **median**: if n/2 is a whole number, average that value and the next; otherwise round up. **Q₁**: same rule with n/4; **Q₃**: with 3n/4. **Mode** is the most frequent value (or modal class). Choose the mean when the data are fairly symmetrical with no outliers, the median when there are outliers or skew, and the mode for qualitative data.'),
      ex('Example 1.1', 'For 3, 5, 6, 8, 9, 12, 14 find the mean, median, Q₁, Q₃ and IQR.', ['Mean = 57 ÷ 7 = 8.14', 'n/2 = 3.5: round up to 4th value, median = 8', 'n/4 = 1.75: 2nd value, Q₁ = 5; 3n/4 = 5.25: 6th value, Q₃ = 12', 'IQR = 12 − 5'], 'Mean 8.14, median 8, Q₁ 5, Q₃ 12, IQR 7'),
      h('Skill 2: variance and standard deviation'),
      diagram(spreadPic, 'The standard deviation measures the typical distance of the data from the mean.'),
      f('σ² = Σ(x − x̄)²/n = Σx²/n − x̄²        σ = √(σ²)        S_xx = Σx² − (Σx)²/n, σ² = S_xx/n'),
      p('**Why the formula is built this way:** a deviation x − x̄ measures how far a value is from the mean. Simply averaging deviations always gives zero (positives and negatives cancel), so we square them first. Averaging the squares gives the variance; square-rooting returns to the original units. The form Σx²/n − x̄² ("mean of the squares minus square of the mean") is algebraically identical but needs only Σx and Σx², which is how summary-statistics questions are set.'),
      ex('Example 2.1: from summary statistics', 'For the data above, Σx = 57 and Σx² = 555. Find the variance and standard deviation.', ['x̄ = 57/7 = 8.143', 'σ² = 555/7 − (57/7)² = 79.286 − 66.306', '= 12.98', 'σ = √12.98'], 'σ² = 12.98, σ = 3.60'),
      mistake('Do not round x̄ before squaring it. Using 8.1 instead of 8.143 gives 79.286 − 65.61 = 13.68, a noticeably wrong variance. Keep full calculator values.'),
      tryIt(num('lmls-1', S2, 2, 'n = 10, Σx = 50, Σx² = 290. Find the standard deviation.', 2, 0.001, 'σ² = 29 − 25 = 4.')),
      h('Skill 3: grouped data and interpolation'),
      table(['Time t (min)', 'Frequency f', 'Midpoint x', 'Cumulative f'], [['0 ≤ t < 10', '5', '5', '5'], ['10 ≤ t < 20', '12', '15', '17'], ['20 ≤ t < 30', '18', '25', '35'], ['30 ≤ t < 50', '10', '40', '45'], ['50 ≤ t < 80', '5', '65', '50']]),
      ex('Example 3.1: estimate the mean and sd', 'Use the table to estimate the mean and standard deviation.', ['Σfx = 25 + 180 + 450 + 400 + 325 = 1380, so x̄ = 1380 ÷ 50 = 27.6', 'Σfx² = 125 + 2700 + 11 250 + 16 000 + 21 125 = 51 200', 'σ² = 51 200 ÷ 50 − 27.6² = 1024 − 761.76 = 262.24', 'σ = 16.2 (estimates, because midpoints stand in for the actual values)'], 'x̄ ≈ 27.6 min, σ ≈ 16.2 min'),
      ex('Example 3.2: median by interpolation', 'Estimate the median.', ['n/2 = 25th value (Edexcel uses n/2 for grouped data)', 'Cumulative frequency reaches 17 by t = 20, 35 by t = 30: the 25th value is in 20 ≤ t < 30', 'It is 25 − 17 = 8 of the 18 values into the class, so 8/18 of the way through a width of 10', 'Median ≈ 20 + (8/18) × 10'], '24.4 min'),
      p('**Why interpolation works:** we assume the values in a class are spread evenly across it, so the 8th of 18 values sits 8/18 of the way along. The same method gives Q₁ (12.5th value: 10 + 7.5/12 × 10 = 16.25), Q₃ (37.5th value: 30 + 2.5/10 × 20 = 35) and any percentile, e.g. the 10th percentile is the 5th value, t = 10.'),
      h('Skill 4: coding'),
      f('If y = (x − a)/b:   ȳ = (x̄ − a)/b,   σ_y = σ_x / b'),
      p('**Why only b affects spread:** subtracting a slides every value along by the same amount, which moves the mean but leaves the gaps between values unchanged. Dividing by b shrinks every gap by a factor of b, so the standard deviation is divided by b too (and the variance by b²).'),
      ex('Example 4.1', 'Data are coded using y = (x − 100)/5, giving ȳ = 2.4 and σ_y = 1.8. Find x̄ and σ_x.', ['Rearrange: x = 5y + 100', 'x̄ = 5 × 2.4 + 100 = 112', 'σ_x = 5 × 1.8 (adding 100 has no effect on spread)'], 'x̄ = 112, σ_x = 9'),
      exercise('Exercise B · Location and spread', [
        q('Find the median and IQR of 12, 15, 17, 20, 22, 25, 28, 31.', 'n/2 = 4: median (20 + 22)/2 = 21; n/4 = 2: Q₁ = (15 + 17)/2 = 16; 3n/4 = 6: Q₃ = (25 + 28)/2 = 26.5; IQR 10.5'),
        q('n = 20, Σx = 340, Σx² = 6180. Find x̄ and σ.', 'x̄ = 17; σ² = 309 − 289 = 20; σ = 4.47'),
        q('Using the grouped table above, estimate the number of times above 40 minutes.', 'Half of 30–50 (5) + 5 = 10'),
        q('Data coded by y = (x − 20)/4 give Σy = 30, Σy² = 140, n = 10. Find the mean and sd of x.', 'ȳ = 3, σ_y = √(14 − 9) = 2.236; x̄ = 32, σ_x = 8.94', undefined, 'P'),
        q('Explain why the median may be a better average than the mean for house prices.', 'A few very expensive houses (outliers / positive skew) pull the mean up; the median is unaffected', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The times, t minutes, for 50 customers are summarised by Σt = 1380 and Σt² = 51 200.\n(a) Find the mean and standard deviation. [3]\n(b) A further customer with t = 27.6 is added. State, giving a reason, the effect on the mean and the standard deviation. [2]', 5, ['(a) x̄ = 27.6 (B1); σ² = 51 200/50 − 27.6² (M1); σ = 16.2 (A1)', '(b) Mean unchanged since value equals the mean (B1); sd decreases since a value with zero deviation is added and n increases (B1)']),
      exam('Data are coded using y = (x − 50)/10. For the coded data ȳ = 1.2 and σ_y = 0.8. Find the mean and standard deviation of x. [2]', 2, ['x̄ = 10 × 1.2 + 50 = 62 (B1)', 'σ_x = 10 × 0.8 = 8 (B1)']),
      stretch('Why divide by n − 1?', [p('Your calculator shows both σ (divide by n) and s (divide by n − 1). Edexcel uses σ. When estimating a population variance from a sample, dividing by n slightly underestimates it, because the sample mean is the point that minimises the squared deviations of that sample. Dividing by n − 1 corrects this bias, which is why university statistics uses s.')]),
      link('PMT\'s Edexcel Statistics notes on location and spread are on the Notes tab.')
    ],
    summary: ['Median/quartiles (raw): n/2, n/4, 3n/4; whole → average with next, else round up', 'σ² = Σx²/n − x̄²; σ in original units; do not round x̄', 'Grouped: midpoints for estimates; interpolate with n/2, n/4, 3n/4', 'Coding y = (x − a)/b: ȳ = (x̄ − a)/b, σ_y = σ_x/b', 'Median for skewed data/outliers; mean for symmetrical'],
    checks: [mcq('lc-mls-1', S2, 2, 'If every data value has 10 added, the standard deviation…', ['stays the same', 'increases by 10', 'increases by 100', 'is multiplied by 10'], 'Adding shifts but does not spread.')],
    quiz: [
      num('lq-mls-1', S2, 2, 'Σx = 57, Σx² = 555, n = 7. Variance (2 d.p.)?', 12.98, 0.01, '555/7 − (57/7)².'),
      num('lq-mls-2', S2, 2, 'Estimated mean from Σfx = 1380, Σf = 50?', 27.6, 0.01, '1380/50.'),
      num('lq-mls-3', S2, 3, 'Median by interpolation: 25th value; cf 17 at 20, 35 at 30 (class width 10). Median (1 d.p.)?', 24.4, 0.1, '20 + 8/18 × 10.'),
      num('lq-mls-4', S2, 2, 'y = (x − 100)/5, σ_y = 1.8. σ_x?', 9, 0.001, '5 × 1.8.'),
      short('lq-mls-5', S2, 2, 'State one advantage of the IQR over the range as a measure of spread.', ['IQR is not affected by extreme values / outliers', 'Because it uses only the middle 50% of the data'], 'Robust to outliers.', 1)
    ]
  },

  {
    id: 'l-mrev-datarep', topicId: S3, subject: 'maths', title: 'Representations of data: outliers, box plots, cumulative frequency and histograms', minutes: 60, mode: 'revise',
    intro: 'Statistics Year 1 chapter 3. This lesson covers identifying outliers, cleaning data, box plots, cumulative frequency diagrams, histograms with frequency density, and comparing distributions in context.',
    blocks: [
      spec('Interpret diagrams for single-variable data, including understanding that area in a histogram represents frequency (Stats 2.1)', 'Connect to probability distributions', 'Recognise and interpret possible outliers in data sets and statistical diagrams (Stats 2.4)', 'Select or critique data presentation techniques in the context of a statistical problem', 'Be able to clean data, including dealing with missing data, errors and outliers'),
      keyterms([['Outlier', 'An extreme value; Edexcel usually defines it as more than 1.5 × IQR beyond the nearer quartile (the question will say).'], ['Box plot', 'Shows lowest value, Q₁, median, Q₃, highest value and outliers.'], ['Cumulative frequency', 'Running total of frequencies; plotted at upper class boundaries.'], ['Frequency density', 'Frequency ÷ class width; the height of a histogram bar.'], ['Skew', 'Asymmetry: positive skew has a long tail to the right (Q₂ − Q₁ < Q₃ − Q₂).']]),
      prior(['IQR when Q₁ = 16, Q₃ = 35', '19'], ['18 ÷ 10 = ?', '1.8'], ['Area of a rectangle 20 wide, 0.5 tall', '10']),
      h('Skill 1: outliers and cleaning data'),
      p('The usual rule: a value is an outlier if it is greater than Q₃ + 1.5 × IQR or less than Q₁ − 1.5 × IQR. Other rules (e.g. beyond mean ± 2σ) may be given; always use the one in the question. **Cleaning data** means removing values that are errors (e.g. a height of 17 m), dealing with missing values, and deciding whether outliers are genuine. A genuine extreme value should usually be kept; an impossible one should be removed.'),
      ex('Example 1.1', 'Q₁ = 16, Q₃ = 35. The largest values are 60 and 75. Are they outliers?', ['IQR = 19; 1.5 × IQR = 28.5', 'Upper fence = 35 + 28.5 = 63.5', '60 < 63.5 so not an outlier; 75 > 63.5 so an outlier'], '75 is an outlier; 60 is not'),
      h('Skill 2: box plots'),
      diagram(boxPic, 'A box plot. Whiskers go to the most extreme values that are not outliers; outliers are marked with a cross.'),
      p('Box plots are ideal for **comparing** distributions side by side. Compare a measure of location (median) and a measure of spread (IQR or range), and always interpret in context: "The median time in group A is higher, so group A generally took longer; the IQR of A is smaller, so A\'s times were more consistent."'),
      tip('In comparison questions, give one comparison of location and one of spread, each with a number and a sentence in context. Two marks are typically lost by writing "A is bigger" with no context.'),
      h('Skill 3: cumulative frequency'),
      diagram(cumPic, 'Cumulative frequency plotted at upper class boundaries, with quartiles read off.'),
      p('**Why plot at the upper boundary:** the cumulative frequency of 17 for 10 ≤ t < 20 counts every value less than 20, so it belongs at t = 20. Drawing straight lines between points is the graphical version of linear interpolation, so readings match the calculations from the previous lesson.'),
      tryIt(num('lmdr-1', S3, 2, 'Using the cumulative frequency graph, estimate how many customers took less than 25 minutes.', 26, 1, 'cf at 25 ≈ 17 + 9 = 26.')),
      h('Skill 4: histograms'),
      diagram(histPic, 'A histogram with unequal class widths. Heights are frequency densities.'),
      f('frequency density = frequency ÷ class width        frequency = area of bar (× a constant k)'),
      p('**Why use frequency density:** with unequal class widths, plotting raw frequency makes wide classes look more important than they are. Dividing by width makes the **area** of each bar proportional to frequency, so the picture is fair. If a question gives a histogram with no scale, find k from one bar whose frequency is known: k = frequency ÷ area.'),
      ex('Example 4.1: histogram with an unknown scale', 'On a histogram, a bar for 10 ≤ t < 20 with frequency 12 is 3 cm wide and 6 cm tall. Another bar is 6 cm wide and 2.5 cm tall. Find its frequency.', ['Area of known bar = 3 × 6 = 18 cm² for 12 values', 'So 1 cm² ↔ 12/18 = 2/3 of a value', 'Other bar: area 6 × 2.5 = 15 cm²', 'Frequency = 15 × 2/3'], '10'),
      mistake('Do not read frequency off the vertical axis of a histogram. The vertical axis is frequency density; frequency is the area.'),
      h('Skill 5: comparing and choosing diagrams'),
      table(['Diagram', 'Good for', 'Limitations'], [['Box plot', 'Comparing distributions; shows outliers and skew', 'Hides detail of the shape; needs quartiles'], ['Cumulative frequency', 'Estimating median, quartiles, percentiles from grouped data', 'Original values lost'], ['Histogram', 'Shape of continuous grouped data, including unequal widths', 'Original values lost; needs frequency density'], ['Stem-and-leaf', 'Small data sets; keeps raw values; back-to-back comparisons', 'Unwieldy for large data']]),
      exercise('Exercise C · Representations', [
        q('Q₁ = 42, Q₃ = 58. Find the outlier fences.', '18 and 82'),
        q('A class 30 ≤ t < 50 has frequency 10. Find its frequency density.', '0.5'),
        q('A histogram bar of width 5 has frequency density 3.2. Find its frequency.', '16'),
        q('Two box plots: A has median 24, IQR 19; B has median 30, IQR 8. Compare the distributions in context (times in minutes).', 'B\'s median is higher so B\'s times are generally longer; B\'s IQR is smaller so B\'s times are more consistent', undefined, 'P'),
        q('A data set has Q₁ = 16, Q₂ = 24, Q₃ = 35. Describe its skew and explain how you know.', 'Q₂ − Q₁ = 8 < Q₃ − Q₂ = 11, so positive skew', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The table shows times for 50 customers (0–10: 5; 10–20: 12; 20–30: 18; 30–50: 10; 50–80: 5). A histogram is drawn. The bar for 20–30 is 2 cm wide and 7.2 cm tall.\n(a) Find the width and height of the bar for 50–80. [3]\n(b) Estimate the number of customers who took between 25 and 40 minutes. [2]', 5, ['(a) Width: 30 min ↔ 6 cm (B1); 7.2 × 2 = 14.4 cm² for 18 ⇒ 0.8 cm² per customer (M1); area 4 cm² ÷ 6 = 0.67 cm tall (A1)', '(b) 25–30: 9; 30–40: 5 (M1); total 14 (A1)']),
      exam('Explain why a box plot may be more suitable than a histogram for comparing two data sets. [1]', 1, ['Easy to compare medians / IQRs / spread side by side, and shows outliers (B1)']),
      stretch('Skew from measures', [p('Pearson\'s skewness coefficient is 3(mean − median)/σ. A positive value means positive skew (tail to the right): the mean is dragged above the median by the large values. For the customer times, 3(27.6 − 24.4)/16.2 ≈ 0.59, mild positive skew, matching the box plot.')]),
      link('PMT\'s Edexcel Statistics notes on representations of data are on the Notes tab.')
    ],
    summary: ['Outlier usually beyond Q₁ − 1.5 IQR or Q₃ + 1.5 IQR', 'Box plots: compare medians and IQRs in context', 'Cumulative frequency at upper boundaries; read n/4, n/2, 3n/4', 'Histogram: height = frequency density; area ∝ frequency', 'Positive skew: Q₃ − Q₂ > Q₂ − Q₁'],
    checks: [mcq('lc-mdr-1', S3, 1, 'In a histogram, frequency is represented by…', ['the area of the bar', 'the height of the bar', 'the width of the bar', 'the frequency density'], 'Area ∝ frequency.')],
    quiz: [
      num('lq-mdr-1', S3, 1, 'Frequency density for frequency 18 in a class of width 10?', 1.8, 0.001, '18 ÷ 10.'),
      num('lq-mdr-2', S3, 2, 'Q₁ = 16, Q₃ = 35: upper outlier fence?', 63.5, 0.01, '35 + 1.5 × 19.'),
      mcq('lq-mdr-3', S3, 2, 'Cumulative frequencies are plotted at…', ['upper class boundaries', 'midpoints', 'lower boundaries', 'class widths'], 'All values below the boundary.'),
      num('lq-mdr-4', S3, 2, 'Bar width 5, frequency density 3.2. Frequency?', 16, 0, '5 × 3.2.'),
      short('lq-mdr-5', S3, 2, 'Give two things you should compare when comparing two box plots.', ['A measure of location: median', 'A measure of spread: IQR or range, interpreted in context'], 'Location and spread.', 2)
    ]
  },

  {
    id: 'l-mrev-correlation', topicId: S4, subject: 'maths', title: 'Correlation and regression lines', minutes: 45, mode: 'revise',
    intro: 'Statistics Year 1 chapter 4. This lesson covers scatter diagrams, describing correlation, why correlation does not imply causation, explanatory and response variables, interpreting a regression line y = a + bx, and the dangers of extrapolation. Calculating and testing the PMCC is in the Year 2 regression lesson.',
    blocks: [
      spec('Interpret scatter diagrams and regression lines for bivariate data, including recognition of scatter diagrams which include distinct sections of the population (Stats 2.2)', 'Understand informal interpretation of correlation', 'Understand that correlation does not imply causation', 'Use and interpret the equation of a regression line; make predictions within the range of the data; understand the dangers of extrapolation'),
      keyterms([['Bivariate data', 'Pairs of values for two variables.'], ['Correlation', 'How close the points are to a straight line; positive, negative or none.'], ['Explanatory (independent) variable', 'The variable you control or that explains the other; plotted on the x-axis.'], ['Response (dependent) variable', 'The variable that responds; plotted on the y-axis.'], ['Regression line of y on x', 'The line y = a + bx of best fit, used to predict y from x.'], ['Extrapolation', 'Predicting outside the range of the data: unreliable.']]),
      prior(['Gradient of y = 26 + 4.5x', '4.5'], ['y when x = 6 in y = 26.2 + 4.55x', '53.5'], ['Which axis for the variable you control?', 'x-axis']),
      h('Skill 1: describing correlation'),
      diagram(corrPic, 'Positive, negative and no correlation. r measures strength from −1 to 1.'),
      p('Describe correlation by type (positive / negative / none) and, if asked, strength (strong / weak), then **interpret in context**: "As temperature increases, ice-cream sales tend to increase". The product moment correlation coefficient r runs from −1 (perfect negative) to +1 (perfect positive); r near 0 means no linear correlation. In Year 1 you interpret r; calculating and testing it come in Year 2.'),
      p('**Correlation does not imply causation:** two variables can be correlated because both depend on a third (ice-cream sales and drownings both rise in hot weather), or by coincidence. Only a controlled experiment can show cause. A scatter diagram may also contain **distinct sections** of the population (e.g. two weather stations) that each show a different pattern; combining them can create or hide correlation.'),
      tryIt(mcq('lmcor-1', S4, 1, 'Ice-cream sales and sunburn cases are strongly positively correlated. The best explanation is…', ['both are caused by hot sunny weather', 'ice cream causes sunburn', 'sunburn causes ice-cream buying', 'the correlation must be an error'], 'A third variable.')),
      h('Skill 2: interpreting a regression line'),
      diagram(regPic, 'The regression line for revision hours and test score, with the data range shaded.'),
      p('In y = a + bx, **b is the gradient**: the change in y for each increase of 1 in x. **a is the y-intercept**: the predicted y when x = 0, which may or may not be meaningful. Always write the interpretation in context with units.'),
      ex('Example 2.1', 'For seven students, the regression line of score y on hours revised x (2 ≤ x ≤ 12) is y = 26.2 + 4.55x. (a) Interpret 4.55. (b) Predict the score for 6 hours and for 20 hours, commenting on reliability.', ['(a) Each extra hour of revision is associated with about 4.55 more marks', '(b) x = 6: y = 26.2 + 4.55 × 6 = 53.5. 6 is within 2–12 (interpolation), so reliable', 'x = 20: y = 26.2 + 91.0 = 117. 20 is outside the data (extrapolation), and 117 is impossible if the test is out of 100'], '53.5 (reliable); 117 (unreliable extrapolation)'),
      mistake('Only use the regression line of y on x to predict y from x. To predict x from y you would need the regression line of x on y, which is different unless r = ±1.'),
      watch('A regression line can be found for any data, but it is only useful if there is reasonably strong linear correlation. With r ≈ 0, predictions are meaningless.'),
      exercise('Exercise D · Correlation and regression', [
        q('The regression line of fuel used, y litres, on distance, x km, is y = 0.4 + 0.065x. Interpret 0.065.', 'Each extra km uses about 0.065 litres more fuel'),
        q('Using the same line, predict y for x = 200 when data ranged from 50 to 300 km.', '13.4 litres, reliable (interpolation)'),
        q('Explain why the intercept of the line y = 26.2 + 4.55x may not be reliable.', 'x = 0 is outside the data range (2–12), so predicting at x = 0 is extrapolation', undefined, 'P'),
        q('A scatter diagram of daily mean temperature against hours of sunshine in the large data set shows two clusters for two different stations. Explain why a single regression line may be misleading.', 'The two locations form distinct sections with different relationships; combining them distorts the correlation', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('The regression line of y (score) on x (hours) is y = 26.2 + 4.55x for 2 ≤ x ≤ 12.\n(a) Give an interpretation of the gradient. [1]\n(b) Estimate the score for x = 7. [1]\n(c) Comment on using the line to estimate the score for x = 20. [1]', 3, ['(a) For each extra hour, score increases by 4.55 marks (on average) (B1)', '(b) 58.1 (B1)', '(c) Unreliable: extrapolation outside the range of the data (B1)']),
      exam('Explain what is meant by "correlation does not imply causation", with an example. [2]', 2, ['A correlation between two variables does not mean that a change in one causes a change in the other (B1)', 'e.g. both may depend on a third variable such as temperature (B1)']),
      stretch('Least squares', [p('The regression line of y on x is the line that minimises the sum of the squares of the vertical distances (residuals) from the points to the line. Its gradient is b = S_xy / S_xx and it always passes through (x̄, ȳ). For the revision data, S_xy = 331.4, S_xx = 72.86, so b = 4.55, and the line passes through (6.86, 57.4).')]),
      link('PMT\'s Edexcel Statistics notes on correlation and regression are on the Notes tab.')
    ],
    summary: ['Describe correlation by type, strength and context', 'Correlation does not imply causation', 'y = a + bx: b = change in y per unit x; a = y when x = 0', 'Interpolation is reliable; extrapolation is not', 'Use y on x only to predict y from x'],
    checks: [mcq('lc-mcor-1', S4, 1, 'Predicting outside the range of the data is called…', ['extrapolation', 'interpolation', 'regression', 'correlation'], 'Outside the range.')],
    quiz: [
      num('lq-mcor-1', S4, 1, 'y = 26.2 + 4.55x. Predict y for x = 6 (1 d.p.).', 53.5, 0.05, '26.2 + 27.3.'),
      mcq('lq-mcor-2', S4, 1, 'r = −0.93 indicates…', ['strong negative correlation', 'weak positive correlation', 'no correlation', 'strong positive correlation'], 'Close to −1.'),
      mcq('lq-mcor-3', S4, 2, 'The explanatory variable is plotted on…', ['the x-axis', 'the y-axis', 'either axis', 'neither'], 'Independent variable on x.'),
      mcq('lq-mcor-4', S4, 2, 'Using a regression line for x = 20 when data range from 2 to 12 is…', ['unreliable extrapolation', 'reliable interpolation', 'always accurate', 'a census'], 'Outside the range.'),
      short('lq-mcor-5', S4, 2, 'Interpret the gradient 0.065 in y = 0.4 + 0.065x (y litres of fuel, x km).', ['For each additional km travelled', 'about 0.065 litres more fuel is used'], 'In context.', 1)
    ]
  }
]
