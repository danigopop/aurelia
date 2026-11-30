import type { SubjectId } from '../subjects'

// Links to Physics & Maths Tutor's own notes and cheat sheets (PDFs on PMT's download server).
// Aurelia never stores or redistributes these files: it fetches them live from PMT when you open one,
// and always shows a link back to PMT. Collected from PMT's revision pages on 29 Nov 2026.

const DL = 'https://pmt.physicsandmathstutor.com/download/'
const SITE = 'https://www.physicsandmathstutor.com/'

export type PmtKind = 'Definitions' | 'Advanced notes' | 'Concise notes' | 'Detailed notes' | 'Cheat sheet' | 'Notes'
export interface PmtDoc { id: string; kind: PmtKind; label: string; url: string }
export interface PmtPage { slug: string; title: string; site: string; docs: PmtDoc[] }

const kinds: Record<string, PmtKind> = { D: 'Definitions', A: 'Advanced notes', C: 'Concise notes', N: 'Detailed notes', S: 'Cheat sheet', X: 'Notes' }
type Raw = { dir: string; items: [string, string, string?][] }

// Short form: [kind, label] means the usual PMT file name; a third value is the path relative to dir
// (or a full path from the download root when it starts with a subject folder).
const raw: Record<string, Raw> = {
  'programming': { dir: 'Computer-Science/A-level/Notes/AQA/01-Fundamentals-of-Programming', items: [['D', 'Definitions'], ['A', '1.1. Programming'], ['A', '1.2. Programming Paradigms'], ['C', '1.1. Programming'], ['C', '1.2. Programming Paradigms']] },
  'data-structures': { dir: 'Computer-Science/A-level/Notes/AQA/02-Fundamentals-of-Data-Structures', items: [['D', 'Definitions'], ['A', '2.1. Data Structures and Abstract Data Types'], ['C', '2.1. Data Structures and Abstract Data Types']] },
  'algorithms': { dir: 'Computer-Science/A-level/Notes/AQA/03-Fundamentals-of-Algorithms', items: [['D', 'Definitions'], ['A', '3.1. Graph-Traversal'], ['A', '3.2. Tree-Traversal'], ['A', '3.3. Reverse Polish'], ['A', '3.4. Searching Algorithms'], ['A', '3.5. Sorting Algorithms'], ['A', '3.6. Optimisation Algorithm'], ['C', '3.1. Graph-Traversal'], ['C', '3.2. Tree-Traversal'], ['C', '3.3. Reverse Polish'], ['C', '3.4. Searching Algorithms'], ['C', '3.5. Sorting Algorithms'], ['C', '3.6. Optimisation Algorithms']] },
  'theory-of-computation': { dir: 'Computer-Science/A-level/Notes/AQA/04-Theory-of-Computation', items: [['D', 'Definitions'], ['A', '4.1. Abstraction and Automation'], ['A', '4.2. Regular Languages'], ['A', '4.3. Context-Free Languages'], ['A', '4.4. Classification of Algorithms'], ['A', '4.5. A Model of Computation'], ['C', '4.1. Abstraction and Automation'], ['C', '4.3. Context-Free Languages'], ['C', '4.5. A Model of Computation']] },
  'data-representation': { dir: 'Computer-Science/A-level/Notes/AQA/05-Fundamentals-of-Data-Representation', items: [['D', 'Definitions'], ['A', '5.1. Number Systems'], ['A', '5.2. Number Bases'], ['A', '5.3. Units of Information'], ['A', '5.4. Binary Number System'], ['A', '5.5. Information Coding Systems'], ['A', '5.6. Representing Images, Sound and Other Data'], ['C', '5.1. Number Systems'], ['C', '5.2. Number Bases'], ['C', '5.3. Units of Information'], ['C', '5.4. Binary Number System'], ['C', '5.5. Information Coding Systems'], ['C', '5.6. Representing Images, Sound and Other Data']] },
  'computer-systems': { dir: 'Computer-Science/A-level/Notes/AQA/06-Fundamentals-of-Computer-Systems', items: [['D', 'Definitions'], ['A', '6.1. Hardware and Software'], ['A', '6.2. Classification of Programming Languages'], ['A', '6.3. Types of Program Translator'], ['A', '6.4. Logic Gates'], ['A', '6.5. Boolean Algebra'], ['C', '6.1. Hardware and Software'], ['C', '6.2. Classification of Programming Languages'], ['C', '6.3. Types of Program Translator'], ['C', '6.4. Logic Gates'], ['C', '6.5. Boolean Algebra']] },
  'organisation-and-architecture': { dir: 'Computer-Science/A-level/Notes/AQA/07-Fundamentals-of-Computer-Organisation-and-Architecture', items: [['D', 'Definitions'], ['A', '7.1. Internal Hardware Components of A Computer'], ['A', '7.2. The Stored Program Concept'], ['A', '7.3. Structure and Role of the Processor and its Components'], ['A', '7.4. External Hardware Devices'], ['C', '7.1. Internal Hardware Components of a Computer'], ['C', '7.2. The Stored Program Concept'], ['C', '7.3. Structure and Role of the Processor and its Components'], ['C', '7.4. External Hardware Devices']] },
  'consequences-of-uses': { dir: 'Computer-Science/A-level/Notes/AQA/08-Consequences-of-Uses-of-Computing', items: [['X', '8. Consequences of Uses of Computing', '8. Consequences of Uses of Computing.pdf'], ['D', 'Definitions']] },
  'communication-and-networking': { dir: 'Computer-Science/A-level/Notes/AQA/09-Fundamentals-of-Communication-and-Networking', items: [['D', 'Definitions'], ['A', '9.1. Communication'], ['A', '9.2. Networking'], ['A', '9.3. The Internet'], ['A', '9.4. The Transmission Control Protocol - Internet Protocol (TCP IP)'], ['C', '9.1. Communication'], ['C', '9.2. Networking'], ['C', '9.3. The Internet'], ['C', '9.4. The Transmission Control Protocol - Internet Protocol (TCP IP)']] },
  'databases': { dir: 'Computer-Science/A-level/Notes/AQA/10-Fundamentals-of-Databases', items: [['D', 'Definitions'], ['A', '10. Fundamentals of Databases'], ['C', '10. Fundamentals of Databases']] },
  'big-data': { dir: 'Computer-Science/A-level/Notes/AQA/11-Big-Data', items: [['D', 'Definitions'], ['A', '11. Big Data'], ['C', '11. Big Data']] },
  'functional-programming': { dir: 'Computer-Science/A-level/Notes/AQA/12-Fundamentals-of-Functional-Programming', items: [['D', 'Definitions'], ['A', '12.1. Functional Programming Paradigm'], ['A', '12.2. Writing Functional Programs'], ['C', '12.1. Functional Programming Paradigm']] },
  'problem-solving': { dir: 'Computer-Science/A-level/Notes/AQA/13-Systematic-Approach-to-Problem-Solving', items: [['D', 'Definitions']] },
  'measurements-and-errors': { dir: 'Physics/A-level/Notes/AQA/01-Measurements-and-Errors', items: [['N', 'Detailed notes', 'Detailed Notes - Section 01 Measurements and their Errors - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 1 Measurements and their Errors - AQA Physics A-level.pdf']] },
  'particles-and-radiation': { dir: 'Physics/A-level/Notes/AQA/02-Particles-and-Radiation', items: [['N', 'Detailed notes', 'Detailed Notes - Section 02 Particles and Radiation - AQA Physics A-Level.pdf'], ['D', 'Definitions', 'Definitions - Topic 2 Particles and Radiation - AQA Physics A-level.pdf']] },
  'waves': { dir: 'Physics/A-level/Notes/AQA/03-Waves', items: [['N', 'Detailed notes', 'Detailed Notes - Section 03 Waves - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 3 Waves - AQA Physics A-level.pdf']] },
  'mechanics-and-materials': { dir: 'Physics/A-level/Notes/AQA/04-Mechanics-and-Materials', items: [['N', 'Detailed notes', 'Detailed Notes - Section 04 Mechanics and Materials - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 4 Mechanics and Materials - AQA Physics A-level.pdf']] },
  'electricity': { dir: 'Physics/A-level/Notes/AQA/05-Electricity', items: [['N', 'Detailed notes', 'Detailed Notes - Section 05 Electricity - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 5 Electricity - AQA Physics A-level.pdf']] },
  'further-mechanics': { dir: 'Physics/A-level/Notes/AQA/06-Further-Mechanics', items: [['N', 'Detailed notes: further mechanics', 'Detailed Notes - Section 06 Further Mechanics - AQA Physics A-level.pdf'], ['D', 'Definitions: further mechanics', 'Definitions - Topic 6.1 Further Mechanics - AQA Physics A-level.pdf']] },
  'thermal-physics': { dir: 'Physics/A-level/Notes/AQA/06-Thermal-Physics', items: [['N', 'Detailed notes: thermal physics', 'Detailed Notes - Section 06 Thermal Physics - AQA Physics A-level.pdf'], ['D', 'Definitions: thermal physics', 'Definitions - Topic 6.2 Thermal Physics - AQA Physics A-level.pdf']] },
  'fields': { dir: 'Physics/A-level/Notes/AQA/07-Fields', items: [['N', 'Detailed notes', 'Detailed Notes - Section 07 Fields and their Consequences - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 7 Fields and their Consequences - AQA Physics A-level.pdf']] },
  'nuclear-physics': { dir: 'Physics/A-level/Notes/AQA/08-Nuclear', items: [['N', 'Detailed notes', 'Detailed Notes - Section 08 Nuclear Physics - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 8 Nuclear Physics - AQA Physics A-level.pdf']] },
  'astrophysics': { dir: 'Physics/A-level/Notes/AQA/09-Astrophysics', items: [['N', 'Detailed notes', 'Detailed Notes - Section 09 Astrophysics - AQA Physics A-level.pdf'], ['D', 'Definitions', 'Definitions - Topic 9 Astrophysics - AQA Physics A-level.pdf']] },
  'practical-skills': { dir: 'Physics/A-level/Notes/AQA/Practical-Skills', items: [
    ['X', 'RP 01 - Stationary Waves on a String', 'RP 01 - Stationary Waves on a String.pdf'], ['X', 'RP 02 - Interference Effects', 'RP 02 - Interference Effects.pdf'], ['X', 'RP 03 - Determination of g', 'RP 03 - Determination of g.pdf'], ['X', "RP 04 - Determination of Young's Modulus", "RP 04 - Determination of Young's Modulus.pdf"], ['X', 'RP 05 - Determination of Resistivity of a Wire', 'RP 05 - Determination of Resistivity of a Wire.pdf'], ['X', 'RP 06 - Internal Resistance and emf', 'RP 06 - Internal Resistance and emf.pdf'], ['X', 'RP 07 - Simple Harmonic Motion', 'RP 07 - Simple Harmonic Motion.pdf'], ['X', "RP 08 - Boyle's and Charles's Laws", "RP 08 - Boyle's and Charles's Laws.pdf"], ['X', 'RP 09 - Charging and Discharging Capacitors', 'RP 09 - Charging and Discharging Capacitors.pdf'], ['X', 'RP 10 - Magnetic Force on a Wire', 'RP 10 - Magnetic Force on a Wire.pdf'], ['X', 'RP 11 - Magnetic Flux Linkage', 'RP 11 - Magnetic Flux Linkage.pdf'], ['X', 'RP 12 - Inverse Square Law for Gamma Radiation', 'RP 12 - Inverse Square Law for Gamma Radiation.pdf'], ['X', 'Uncertainties and Methods', 'Uncertainties and Methods.pdf']] }
}

const pageTitles: Record<string, string> = {
  'programming': 'Fundamentals of programming', 'data-structures': 'Data structures', 'algorithms': 'Algorithms', 'theory-of-computation': 'Theory of computation', 'data-representation': 'Data representation', 'computer-systems': 'Computer systems', 'organisation-and-architecture': 'Computer organisation and architecture', 'consequences-of-uses': 'Consequences of computing', 'communication-and-networking': 'Communication and networking', 'databases': 'Databases', 'big-data': 'Big Data', 'functional-programming': 'Functional programming', 'problem-solving': 'Systematic approach to problem solving',
  'measurements-and-errors': 'Measurements and errors', 'particles-and-radiation': 'Particles and radiation', 'waves': 'Waves', 'mechanics-and-materials': 'Mechanics and materials', 'electricity': 'Electricity', 'further-mechanics': 'Further mechanics', 'thermal-physics': 'Thermal physics', 'fields': 'Fields and their consequences', 'nuclear-physics': 'Nuclear physics', 'astrophysics': 'Astrophysics', 'practical-skills': 'Practical skills'
}

const levelFile = (code: string, label: string) => (code === 'A' ? `Advanced/${label} - Advanced.pdf` : code === 'C' ? `Concise/${label} - Concise.pdf` : 'Definitions.pdf')
const enc = (path: string) => DL + path.split('/').map(encodeURIComponent).join('/')

function buildPage(slug: string, subject: SubjectId): PmtPage {
  const r = raw[slug]
  const area = subject === 'cs' ? 'computer-science-revision/a-level-aqa/' : 'physics-revision/a-level-aqa/'
  return {
    slug,
    title: pageTitles[slug] ?? slug,
    site: `${SITE}${area}${slug}/`,
    // Dani wants the Advanced notes, so the Concise versions are left out and full notes come before Definitions.
    docs: r.items.map((it, i) => [it, i] as const).filter(([[code]]) => code !== 'C').sort(([[a]], [[b]]) => (a === 'D' ? 1 : 0) - (b === 'D' ? 1 : 0)).map(([[code, label, file], i]) => ({
      id: `pmt-${slug}-${i}`,
      kind: kinds[code],
      label: code === 'A' || code === 'C' ? label : label,
      url: enc(`${r.dir}/${file ?? levelFile(code, label)}`)
    }))
  }
}

// Which PMT pages belong to each Aurelia section (Physics and CS).
const sectionPages: Record<string, [SubjectId, string[]]> = {
  measure: ['physics', ['measurements-and-errors']], particles: ['physics', ['particles-and-radiation']], waves: ['physics', ['waves']],
  mechmat: ['physics', ['mechanics-and-materials']], elec: ['physics', ['electricity']], further: ['physics', ['further-mechanics', 'thermal-physics']],
  fields: ['physics', ['fields']], nuclear: ['physics', ['nuclear-physics']], astro: ['physics', ['astrophysics']], practicals: ['physics', ['practical-skills']],
  'maths-skills': ['physics', ['measurements-and-errors']],
  prog: ['cs', ['programming']], ds: ['cs', ['data-structures']], algo: ['cs', ['algorithms']], theory: ['cs', ['theory-of-computation']],
  datarep: ['cs', ['data-representation']], systems: ['cs', ['computer-systems']], arch: ['cs', ['organisation-and-architecture']],
  consequences: ['cs', ['consequences-of-uses']], networks: ['cs', ['communication-and-networking']], db: ['cs', ['databases']],
  bigdata: ['cs', ['big-data']], fp: ['cs', ['functional-programming']], sdlc: ['cs', ['problem-solving']], nea: ['cs', ['problem-solving']]
}

// Maths: PMT's Edexcel cheat sheets follow the Pearson textbook chapters, which match Aurelia's topic list one-to-one.
const MS = 'https://www.physicsandmathstutor.com/maths-revision/a-level-edexcel/'
const sheet = (path: string, page: string): [string, string] => [path, page]
const mathsSheets: Record<string, [string, string] | null> = {
  'maths-pure1-1': sheet('Maths/A-level/Pure/Algebra-and-Functions-1/Cheat-Sheets-Edexcel/Ch.1 Algebraic Expressions.pdf', 'algebra-and-functions'),
  'maths-pure1-2': sheet('Maths/A-level/Pure/Algebra-and-Functions-1/Cheat-Sheets-Edexcel/Ch.2 Quadratics.pdf', 'algebra-and-functions'),
  'maths-pure1-3': sheet('Maths/A-level/Pure/Algebra-and-Functions-1/Cheat-Sheets-Edexcel/Ch.3 Equations and Inequalities.pdf', 'algebra-and-functions'),
  'maths-pure1-4': sheet('Maths/A-level/Pure/Algebra-and-Functions-1/Cheat-Sheets-Edexcel/Ch.4 Graphs and Transformations.pdf', 'algebra-and-functions'),
  'maths-pure1-5': sheet('Maths/A-level/Pure/Coordinate-Geometry-1/Cheat-Sheets-Edexcel/Ch.5 Straight Line Graphs.pdf', 'coordinate-geometry'),
  'maths-pure1-6': sheet('Maths/A-level/Pure/Coordinate-Geometry-1/Cheat-Sheets-Edexcel/Ch.6 Circles.pdf', 'coordinate-geometry'),
  'maths-pure1-7': sheet('Maths/A-level/Pure/Algebra-and-Functions-1/Cheat-Sheets-Edexcel/Ch.7 Algebraic Methods.pdf', 'algebra-and-functions'),
  'maths-pure1-8': sheet('Maths/A-level/Pure/Sequences-and-Series-1/Cheat-Sheets-Edexcel/Ch.8 The Binomial Expansion.pdf', 'sequences-and-series'),
  'maths-pure1-9': sheet('Maths/A-level/Pure/Trigonometry-1/Cheat-Sheets-Edexcel/Ch.9 Trigonometric Ratios.pdf', 'trigonometry'),
  'maths-pure1-10': sheet('Maths/A-level/Pure/Trigonometry-1/Cheat-Sheets-Edexcel/Ch.10 Trignometric Identities.pdf', 'trigonometry'),
  'maths-pure1-11': sheet('Maths/A-level/Pure/Vectors-1/Cheat-Sheets-Edexcel/Ch.11 Vectors.pdf', 'vectors'),
  'maths-pure1-12': sheet('Maths/A-level/Pure/Differentiation-1/Cheat-Sheets-Edexcel/Ch.12 Differentiation.pdf', 'differentiation'),
  'maths-pure1-13': sheet('Maths/A-level/Pure/Integration-1/Cheat-Sheets-Edexcel/Ch.13 Integration.pdf', 'integration'),
  'maths-pure1-14': null,
  'maths-pure2-1': sheet('Maths/A-level/Pure/Algebra-and-Functions-2/Cheat-Sheets-Edexcel/Ch.1 Algebraic Methods.pdf', 'algebra-and-functions'),
  'maths-pure2-2': sheet('Maths/A-level/Pure/Algebra-and-Functions-2/Cheat-Sheets-Edexcel/Ch.2 Functions and Graphs.pdf', 'algebra-and-functions'),
  'maths-pure2-3': sheet('Maths/A-level/Pure/Sequences-and-Series-2/Cheat-Sheets-Edexcel/Ch.3 Sequences and Series.pdf', 'sequences-and-series'),
  'maths-pure2-4': sheet('Maths/A-level/Pure/Sequences-and-Series-2/Cheat-Sheets-Edexcel/Ch.4 Binomial Expansion.pdf', 'sequences-and-series'),
  'maths-pure2-5': sheet('Maths/A-level/Pure/Trigonometry-2/Cheat-Sheets-Edexcel/Ch.5 Radians.pdf', 'trigonometry'),
  'maths-pure2-6': sheet('Maths/A-level/Pure/Trigonometry-2/Cheat-Sheets-Edexcel/Ch.6 Trigonometric Functions.pdf', 'trigonometry'),
  'maths-pure2-7': sheet('Maths/A-level/Pure/Trigonometry-2/Cheat-Sheets-Edexcel/Ch.7 Trigonometry and Modelling.pdf', 'trigonometry'),
  'maths-pure2-8': sheet('Maths/A-level/Pure/Coordinate-Geometry-2/Cheat-Sheets-Edexcel/Ch.8 Parametric Equations.pdf', 'coordinate-geometry'),
  'maths-pure2-9': sheet('Maths/A-level/Pure/Differentiation-2/Cheat-Sheets-Edexcel/Ch.9 Differentiation.pdf', 'differentiation'),
  'maths-pure2-10': sheet('Maths/A-level/Pure/Numerical-Methods-2/Cheat-Sheets-Edexcel/Ch.10 Numerical Methods.pdf', 'numerical-methods'),
  'maths-pure2-11': sheet('Maths/A-level/Pure/Integration-2/Cheat-Sheets-Edexcel/Ch.11 Integration.pdf', 'integration'),
  'maths-pure2-12': sheet('Maths/A-level/Pure/Vectors-2/Cheat-Sheets-Edexcel/Ch.12 Vectors.pdf', 'vectors'),
  'maths-stats-1': sheet('Maths/A-level/Statistics/Statistical-Sampling-1/Cheat-Sheets-Edexcel/Ch.1 Data Collection.pdf', 'sampling'),
  'maths-stats-2': sheet('Maths/A-level/Statistics/Data-Presentation-and-Interpretation-1/Cheat-Sheets-Edexcel/Ch.2 Measures of Location and Spread.pdf', 'data-presentation-and-interpretation'),
  'maths-stats-3': sheet('Maths/A-level/Statistics/Data-Presentation-and-Interpretation-1/Cheat-Sheets-Edexcel/Ch.3 Representations of Data.pdf', 'data-presentation-and-interpretation'),
  'maths-stats-4': sheet('Maths/A-level/Statistics/Data-Presentation-and-Interpretation-1/Cheat-Sheets-Edexcel/Ch.4 Correlation.pdf', 'data-presentation-and-interpretation'),
  'maths-stats-5': sheet('Maths/A-level/Statistics/Probability-1/Cheat-Sheets-Edexcel/Ch.5 Probability.pdf', 'probability'),
  'maths-stats-6': sheet('Maths/A-level/Statistics/Statistical-Distributions-1/Cheat-Sheets-Edexcel/Ch.6 Statistical Distributions.pdf', 'statistical-distributions'),
  'maths-stats-7': sheet('Maths/A-level/Statistics/Hypothesis-Testing-1/Cheat-Sheets-Edexcel/Ch.7 Hypothesis Testing.pdf', 'hypothesis-testing'),
  'maths-stats-8': sheet('Maths/A-level/Statistics/Hypothesis-Testing-2/Cheat-Sheets-Edexcel/Ch.1 Regression, Correlation and Hypothesis Testing.pdf', 'hypothesis-testing'),
  'maths-stats-9': sheet('Maths/A-level/Statistics/Probability-2/Cheat-Sheets-Edexcel/Ch.2 Conditional Probability.pdf', 'probability'),
  'maths-stats-10': sheet('Maths/A-level/Statistics/Statistical-Distributions-2/Cheat-Sheets-Edexcel/Ch.3 Normal Distribution.pdf', 'statistical-distributions'),
  'maths-mech-1': sheet('Maths/A-level/Mechanics/Quantities-and-Units-in-Mechanics-1/Cheat-Sheets-Edexcel/Ch.8 Modelling in Mechanics.pdf', 'quantities-and-units-in-mechanics'),
  'maths-mech-2': sheet('Maths/A-level/Mechanics/Kinematics-1/Cheat-Sheets-Edexcel/Ch.9 Constant Acceleration.pdf', 'kinematics'),
  'maths-mech-3': sheet('Maths/A-level/Mechanics/Forces-and-Newtons-Laws-1/Cheat-Sheets-Edexcel/Ch.10 Forces and Motion.pdf', 'forces-and-newtons-laws'),
  'maths-mech-4': sheet('Maths/A-level/Mechanics/Kinematics-1/Cheat-Sheets-Edexcel/Ch.11 Variable Acceleration.pdf', 'kinematics'),
  'maths-mech-5': sheet('Maths/A-level/Mechanics/Moments-2/Cheat-Sheets-Edexcel/Ch.4 Moments.pdf', 'moments'),
  'maths-mech-6': sheet('Maths/A-level/Mechanics/Forces-and-Newtons-Laws-2/Cheat-Sheets-Edexcel/Ch.5 Forces and Friction.pdf', 'forces-and-newtons-laws'),
  'maths-mech-7': sheet('Maths/A-level/Mechanics/Kinematics-2/Cheat-Sheets-Edexcel/Ch.6 Projectile Motion.pdf', 'kinematics'),
  'maths-mech-8': sheet('Maths/A-level/Mechanics/Forces-and-Newtons-Laws-2/Cheat-Sheets-Edexcel/Ch.7 Applications of Forces.pdf', 'forces-and-newtons-laws'),
  'maths-mech-9': sheet('Maths/A-level/Mechanics/Kinematics-2/Cheat-Sheets-Edexcel/Ch.8 Further Kinematics.pdf', 'kinematics')
}

export interface MathsSheet { topicId: string; doc: PmtDoc | null; site: string }
export function mathsSheet(topicId: string): MathsSheet | null {
  if (!(topicId in mathsSheets)) return null
  const s = mathsSheets[topicId]
  if (!s) return { topicId, doc: null, site: `${MS}exponentials-and-logarithms/` }
  const file = s[0].split('/').pop()!.replace(/\.pdf$/, '')
  return { topicId, doc: { id: `pmt-${topicId}`, kind: 'Cheat sheet', label: file, url: enc(s[0]) }, site: `${MS}${s[1]}/` }
}

/** PMT pages (with their notes PDFs) for a Physics or CS section. */
export function pmtPagesForSection(sectionId: string): PmtPage[] {
  const m = sectionPages[sectionId]
  return m ? m[1].map(slug => buildPage(slug, m[0])) : []
}

/** Every PMT notes PDF relevant to one topic, best first. */
export function pmtDocsForTopic(subject: SubjectId, sectionId: string, topicId: string): { docs: PmtDoc[]; site: string } {
  if (subject === 'maths') {
    const s = mathsSheet(topicId)
    return { docs: s?.doc ? [s.doc] : [], site: s?.site ?? `${MS}` }
  }
  const pages = pmtPagesForSection(sectionId)
  return { docs: pages.flatMap(p => p.docs), site: pages[0]?.site ?? SITE }
}
