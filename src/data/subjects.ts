// Specification content for Danielle's three A-levels.
// Sources: Pearson Edexcel A level Mathematics 9MA0 (Issue 4), AQA A-level Physics 7408 (v1.x),
// AQA A-level Computer Science 7517 (v1.x). References in `ref` point to the official spec sections.

export type SubjectId = 'maths' | 'physics' | 'cs'
export type Tone = 'purple' | 'blue' | 'rose'

export interface Topic {
  id: string
  ref: string
  title: string
  note?: string
}

export interface Section {
  id: string
  title: string
  ref?: string
  blurb?: string
  topics: Topic[]
}

export interface Subject {
  id: SubjectId
  name: string
  short: string
  board: string
  qualification: string
  code: string
  tone: Tone
  overview: string
  papers: string[]
  sections: Section[]
}

type RawTopic = [ref: string, title: string, note?: string]

const build = (subject: SubjectId, sectionId: string, raw: RawTopic[]): Topic[] =>
  raw.map(([ref, title, note], i) => ({
    id: `${subject}-${sectionId}-${i + 1}`,
    ref,
    title,
    note
  }))

const section = (subject: SubjectId, id: string, title: string, raw: RawTopic[], extra: Partial<Section> = {}): Section => ({
  id,
  title,
  topics: build(subject, id, raw),
  ...extra
})

const maths: Subject = {
  id: 'maths',
  name: 'Mathematics',
  short: 'Maths',
  board: 'Pearson Edexcel',
  qualification: 'A level',
  code: '9MA0',
  tone: 'purple',
  overview:
    'Three 2-hour papers. Papers 1 and 2 are both Pure and can assess any Pure content; Paper 3 is Statistics and Mechanics. Pure is split here into Year 1 and Year 2 content, matching the Pearson textbooks.',
  papers: ['Paper 1: Pure Mathematics 1 (2h, 100 marks)', 'Paper 2: Pure Mathematics 2 (2h, 100 marks)', 'Paper 3: Statistics and Mechanics (2h, 50 + 50 marks)'],
  sections: [
    section('maths', 'pure1', 'Pure Mathematics 1', [
      ['Pure 2', 'Algebraic expressions'],
      ['Pure 2', 'Quadratics'],
      ['Pure 2', 'Equations and inequalities'],
      ['Pure 2', 'Graphs and transformations'],
      ['Pure 3', 'Straight line graphs'],
      ['Pure 3', 'Circles'],
      ['Pure 1, 2', 'Algebraic methods and proof'],
      ['Pure 4', 'The binomial expansion'],
      ['Pure 5', 'Trigonometric ratios'],
      ['Pure 5', 'Trigonometric identities and equations'],
      ['Pure 10', 'Vectors in 2D'],
      ['Pure 7', 'Differentiation'],
      ['Pure 8', 'Integration'],
      ['Pure 6', 'Exponentials and logarithms']
    ], { blurb: 'Year 1 (AS) Pure content' }),
    section('maths', 'pure2', 'Pure Mathematics 2', [
      ['Pure 1, 2', 'Algebraic methods: proof by contradiction and partial fractions'],
      ['Pure 2', 'Functions and graphs'],
      ['Pure 4', 'Sequences and series'],
      ['Pure 4', 'Binomial expansion for any rational n'],
      ['Pure 5', 'Radians'],
      ['Pure 5', 'Trigonometric functions'],
      ['Pure 5', 'Trigonometry and modelling'],
      ['Pure 3', 'Parametric equations'],
      ['Pure 7', 'Differentiation'],
      ['Pure 9', 'Numerical methods'],
      ['Pure 8', 'Integration'],
      ['Pure 10', 'Vectors in 3D']
    ], { blurb: 'Year 2 (A level) Pure content' }),
    section('maths', 'stats', 'Statistics', [
      ['Stats 1', 'Data collection and sampling'],
      ['Stats 2', 'Measures of location and spread'],
      ['Stats 2', 'Representations of data'],
      ['Stats 2', 'Correlation'],
      ['Stats 3', 'Probability'],
      ['Stats 4', 'Statistical distributions (binomial)'],
      ['Stats 5', 'Hypothesis testing (binomial)'],
      ['Stats 2, 5', 'Regression, correlation and hypothesis testing'],
      ['Stats 3', 'Conditional probability'],
      ['Stats 4, 5', 'The normal distribution']
    ], { blurb: 'Paper 3, Section A' }),
    section('maths', 'mech', 'Mechanics', [
      ['Mech 6', 'Modelling in mechanics, quantities and units'],
      ['Mech 7', 'Constant acceleration (suvat)'],
      ['Mech 8', 'Forces and motion'],
      ['Mech 7', 'Variable acceleration'],
      ['Mech 9', 'Moments'],
      ['Mech 8', 'Forces and friction'],
      ['Mech 7', 'Projectiles'],
      ['Mech 8', 'Applications of forces'],
      ['Mech 7', 'Further kinematics (vectors and calculus)']
    ], { blurb: 'Paper 3, Section B' })
  ]
}

const physics: Subject = {
  id: 'physics',
  name: 'Physics',
  short: 'Physics',
  board: 'AQA',
  qualification: 'A-level',
  code: '7408',
  tone: 'blue',
  overview:
    'Three 2-hour papers. Paper 1 covers 3.1 to 3.5 and 3.6.1, Paper 2 covers 3.6.2 to 3.8 (with assumed knowledge from 3.1 to 3.6.1), and Paper 3 covers practical skills, data analysis and the Astrophysics option.',
  papers: ['Paper 1: sections 3.1–3.5 and 3.6.1 (2h, 85 marks)', 'Paper 2: sections 3.6.2–3.8 (2h, 85 marks)', 'Paper 3: practicals, data analysis and Astrophysics (2h, 80 marks)'],
  sections: [
    section('physics', 'measure', 'Measurements and errors', [
      ['3.1.1', 'Use of SI units and their prefixes'],
      ['3.1.2', 'Limitation of physical measurements'],
      ['3.1.3', 'Estimation of physical quantities']
    ], { ref: '3.1' }),
    section('physics', 'particles', 'Particles and radiation', [
      ['3.2.1.1', 'Constituents of the atom'],
      ['3.2.1.2', 'Stable and unstable nuclei'],
      ['3.2.1.3', 'Particles, antiparticles and photons'],
      ['3.2.1.4', 'Particle interactions'],
      ['3.2.1.5', 'Classification of particles'],
      ['3.2.1.6', 'Quarks and antiquarks'],
      ['3.2.1.7', 'Applications of conservation laws'],
      ['3.2.2.1', 'The photoelectric effect'],
      ['3.2.2.2', 'Collisions of electrons with atoms'],
      ['3.2.2.3', 'Energy levels and photon emission'],
      ['3.2.2.4', 'Wave-particle duality']
    ], { ref: '3.2' }),
    section('physics', 'waves', 'Waves', [
      ['3.3.1.1', 'Progressive waves'],
      ['3.3.1.2', 'Longitudinal and transverse waves'],
      ['3.3.1.3', 'Superposition and stationary waves'],
      ['3.3.2.1', 'Interference'],
      ['3.3.2.2', 'Diffraction'],
      ['3.3.2.3', 'Refraction at a plane surface']
    ], { ref: '3.3' }),
    section('physics', 'mechmat', 'Mechanics and materials', [
      ['3.4.1.1', 'Scalars and vectors'],
      ['3.4.1.2', 'Moments'],
      ['3.4.1.3', 'Motion along a straight line'],
      ['3.4.1.4', 'Projectile motion'],
      ['3.4.1.5', "Newton's laws of motion"],
      ['3.4.1.6', 'Momentum'],
      ['3.4.1.7', 'Work, energy and power'],
      ['3.4.1.8', 'Conservation of energy'],
      ['3.4.2.1', 'Bulk properties of solids'],
      ['3.4.2.2', 'The Young modulus']
    ], { ref: '3.4' }),
    section('physics', 'elec', 'Electricity', [
      ['3.5.1.1', 'Basics of electricity'],
      ['3.5.1.2', 'Current–voltage characteristics'],
      ['3.5.1.3', 'Resistivity'],
      ['3.5.1.4', 'Circuits'],
      ['3.5.1.5', 'Potential divider'],
      ['3.5.1.6', 'Electromotive force and internal resistance']
    ], { ref: '3.5' }),
    section('physics', 'further', 'Further mechanics and thermal physics', [
      ['3.6.1.1', 'Circular motion'],
      ['3.6.1.2', 'Simple harmonic motion'],
      ['3.6.1.3', 'Simple harmonic systems'],
      ['3.6.1.4', 'Forced vibrations and resonance'],
      ['3.6.2.1', 'Thermal energy transfer'],
      ['3.6.2.2', 'Ideal gases'],
      ['3.6.2.3', 'Molecular kinetic theory model']
    ], { ref: '3.6' }),
    section('physics', 'fields', 'Fields and their consequences', [
      ['3.7.1', 'Fields'],
      ['3.7.2.1', "Newton's law of gravitation"],
      ['3.7.2.2', 'Gravitational field strength'],
      ['3.7.2.3', 'Gravitational potential'],
      ['3.7.2.4', 'Orbits of planets and satellites'],
      ['3.7.3.1', "Coulomb's law"],
      ['3.7.3.2', 'Electric field strength'],
      ['3.7.3.3', 'Electric potential'],
      ['3.7.4.1', 'Capacitance'],
      ['3.7.4.2', 'Parallel plate capacitor'],
      ['3.7.4.3', 'Energy stored by a capacitor'],
      ['3.7.4.4', 'Capacitor charge and discharge'],
      ['3.7.5.1', 'Magnetic flux density'],
      ['3.7.5.2', 'Moving charges in a magnetic field'],
      ['3.7.5.3', 'Magnetic flux and flux linkage'],
      ['3.7.5.4', 'Electromagnetic induction'],
      ['3.7.5.5', 'Alternating currents'],
      ['3.7.5.6', 'The operation of a transformer']
    ], { ref: '3.7' }),
    section('physics', 'nuclear', 'Nuclear physics', [
      ['3.8.1.1', 'Rutherford scattering'],
      ['3.8.1.2', 'α, β and γ radiation'],
      ['3.8.1.3', 'Radioactive decay'],
      ['3.8.1.4', 'Nuclear instability'],
      ['3.8.1.5', 'Nuclear radius'],
      ['3.8.1.6', 'Mass and energy'],
      ['3.8.1.7', 'Induced fission'],
      ['3.8.1.8', 'Safety aspects']
    ], { ref: '3.8' }),
    section('physics', 'astro', 'Astrophysics option', [
      ['3.9.1.1', 'Astronomical refracting telescopes'],
      ['3.9.1.2', 'Reflecting telescopes'],
      ['3.9.1.3', 'Radio, I-R, U-V and X-ray telescopes'],
      ['3.9.1.4', 'Advantages of large diameter telescopes'],
      ['3.9.2.1', 'Classification by luminosity'],
      ['3.9.2.2', 'Absolute magnitude'],
      ['3.9.2.3', 'Classification by temperature, black-body radiation'],
      ['3.9.2.4', 'Stellar spectral classes'],
      ['3.9.2.5', 'The Hertzsprung–Russell diagram'],
      ['3.9.2.6', 'Supernovae, neutron stars and black holes'],
      ['3.9.3.1', 'Doppler effect'],
      ['3.9.3.2', "Hubble's law"],
      ['3.9.3.3', 'Quasars'],
      ['3.9.3.4', 'Detection of exoplanets']
    ], { ref: '3.9' }),
    section('physics', 'practicals', 'Required practicals', [
      ['RP 1', 'Stationary waves on a string'],
      ['RP 2', "Interference: Young's slits and diffraction grating"],
      ['RP 3', 'Determination of g by a freefall method'],
      ['RP 4', 'Determination of the Young modulus'],
      ['RP 5', 'Resistivity of a wire'],
      ['RP 6', 'EMF and internal resistance'],
      ['RP 7', 'Simple harmonic motion: mass–spring and pendulum'],
      ['RP 8', "Boyle's law and Charles's law"],
      ['RP 9', 'Charge and discharge of capacitors'],
      ['RP 10', 'Force on a current-carrying wire'],
      ['RP 11', 'Search coil and magnetic flux linkage'],
      ['RP 12', 'Inverse-square law for gamma radiation']
    ], { blurb: 'Assessed mainly in Paper 3' }),
    section('physics', 'maths-skills', 'Mathematical skills', [
      ['MS 0', 'Arithmetic and numerical computation'],
      ['MS 1', 'Handling data'],
      ['MS 2', 'Algebra'],
      ['MS 3', 'Graphs'],
      ['MS 4', 'Geometry and trigonometry']
    ], { blurb: 'Appendix: mathematical requirements' })
  ]
}

const cs: Subject = {
  id: 'cs',
  name: 'Computer Science',
  short: 'CS',
  board: 'AQA',
  qualification: 'A-level',
  code: '7517',
  tone: 'rose',
  overview:
    'Paper 1 is an on-screen exam (2h 30m, 40%) using preliminary material and skeleton code. Paper 2 is written (2h 30m, 40%). The NEA (StageSeat) is worth 20%.',
  papers: ['Paper 1: on-screen programming exam (2h 30m, 40%)', 'Paper 2: written theory exam (2h 30m, 40%)', 'NEA: StageSeat, the computing practical project (75 marks, 20%)'],
  sections: [
    section('cs', 'prog', 'Fundamentals of programming', [
      ['4.1.1.1', 'Data types'],
      ['4.1.1.2', 'Programming concepts'],
      ['4.1.1.3–5', 'Arithmetic, relational and Boolean operations'],
      ['4.1.1.6–7', 'Constants, variables and string handling'],
      ['4.1.1.8–9', 'Random numbers and exception handling'],
      ['4.1.1.10–12', 'Subroutines, parameters and return values'],
      ['4.1.1.13–15', 'Local and global variables, stack frames'],
      ['4.1.1.16', 'Recursive techniques'],
      ['4.1.2.1–2', 'Programming paradigms and procedural programming'],
      ['4.1.2.3', 'Object-oriented programming']
    ], { ref: '4.1' }),
    section('cs', 'ds', 'Data structures', [
      ['4.2.1.1–3', 'Arrays, fields, records and files'],
      ['4.2.1.4', 'Abstract data types'],
      ['4.2.2', 'Queues'],
      ['4.2.3', 'Stacks'],
      ['4.2.4', 'Graphs'],
      ['4.2.5', 'Trees (including binary trees)'],
      ['4.2.6', 'Hash tables'],
      ['4.2.7', 'Dictionaries'],
      ['4.2.8', 'Vectors']
    ], { ref: '4.2' }),
    section('cs', 'algo', 'Algorithms', [
      ['4.3.1', 'Graph traversal'],
      ['4.3.2', 'Tree traversal'],
      ['4.3.3', 'Reverse Polish notation'],
      ['4.3.4', 'Searching algorithms'],
      ['4.3.5', 'Sorting algorithms'],
      ['4.3.6', "Dijkstra's shortest path algorithm"]
    ], { ref: '4.3' }),
    section('cs', 'theory', 'Theory of computation', [
      ['4.4.1', 'Abstraction and automation'],
      ['4.4.2.1', 'Finite state machines'],
      ['4.4.2.2–4', 'Sets, regular expressions and regular languages'],
      ['4.4.3', 'Context-free languages: BNF and syntax diagrams'],
      ['4.4.4.1–3', 'Comparing algorithms and Big-O notation'],
      ['4.4.4.4–7', 'Limits of computation and the Halting problem'],
      ['4.4.5', 'Turing machines']
    ], { ref: '4.4' }),
    section('cs', 'datarep', 'Data representation', [
      ['4.5.1', 'Number systems'],
      ['4.5.2', 'Number bases'],
      ['4.5.3', 'Units of information'],
      ['4.5.4.1–3', "Unsigned binary and two's complement"],
      ['4.5.4.4, 7–9', 'Fixed and floating point'],
      ['4.5.4.5–6', 'Rounding, absolute and relative errors'],
      ['4.5.5', 'Character codes and error checking'],
      ['4.5.6.1–6', 'Analogue/digital, bitmap and vector graphics'],
      ['4.5.6.7–8', 'Digital sound and MIDI'],
      ['4.5.6.9', 'Data compression'],
      ['4.5.6.10', 'Encryption']
    ], { ref: '4.5' }),
    section('cs', 'systems', 'Computer systems', [
      ['4.6.1', 'Hardware, software and operating systems'],
      ['4.6.2', 'Classification of programming languages'],
      ['4.6.3', 'Types of program translator'],
      ['4.6.4', 'Logic gates'],
      ['4.6.5', 'Boolean algebra']
    ], { ref: '4.6' }),
    section('cs', 'arch', 'Computer organisation and architecture', [
      ['4.7.1', 'Internal hardware components'],
      ['4.7.2', 'The stored program concept'],
      ['4.7.3.1–2', 'The processor and the fetch-execute cycle'],
      ['4.7.3.3–5', 'Instruction sets, addressing modes and assembly'],
      ['4.7.3.6–7', 'Interrupts and processor performance'],
      ['4.7.4', 'Input, output and secondary storage']
    ], { ref: '4.7' }),
    section('cs', 'consequences', 'Consequences of computing', [
      ['4.8.1', 'Moral, ethical, legal and cultural issues']
    ], { ref: '4.8' }),
    section('cs', 'networks', 'Communication and networking', [
      ['4.9.1', 'Communication methods and basics'],
      ['4.9.2.1–2', 'Network topology and types of networking'],
      ['4.9.2.3', 'Wireless networking'],
      ['4.9.3.1', 'The Internet and how it works'],
      ['4.9.3.2', 'Internet security'],
      ['4.9.4.1–2', 'TCP/IP and application layer protocols'],
      ['4.9.4.3–9', 'IP addressing, subnets, DHCP, NAT and ports'],
      ['4.9.4.10–11', 'Client-server, thin and thick clients']
    ], { ref: '4.9' }),
    section('cs', 'db', 'Databases', [
      ['4.10.1', 'Entity relationship modelling'],
      ['4.10.2', 'Relational databases'],
      ['4.10.3', 'Database design and normalisation'],
      ['4.10.4', 'Structured Query Language (SQL)'],
      ['4.10.5', 'Client server databases']
    ], { ref: '4.10' }),
    section('cs', 'bigdata', 'Big Data', [
      ['4.11.1', 'Big Data']
    ], { ref: '4.11' }),
    section('cs', 'fp', 'Functional programming', [
      ['4.12.1.1–3', 'Function type, first-class objects and function application'],
      ['4.12.1.4–5', 'Partial application and composition'],
      ['4.12.2', 'Writing functional programs: map, filter and fold'],
      ['4.12.3', 'Lists in functional programming']
    ], { ref: '4.12' }),
    section('cs', 'sdlc', 'Systematic approach to problem solving', [
      ['4.13.1.1', 'Analysis'],
      ['4.13.1.2', 'Design'],
      ['4.13.1.3', 'Implementation'],
      ['4.13.1.4', 'Testing'],
      ['4.13.1.5', 'Evaluation']
    ], { ref: '4.13' }),
    section('cs', 'nea', 'Non-exam assessment (NEA)', [
      ['4.14.3.1', 'Analysis (9 marks)'],
      ['4.14.3.2', 'Documented design (12 marks)'],
      ['4.14.3.3', 'Technical solution (42 marks)', 'Implementation deadline: 17 December 2026'],
      ['4.14.3.5', 'Testing (8 marks)', 'Deadline: 14 January 2027'],
      ['4.14.3.6', 'Evaluation (4 marks)', 'Deadline: late January 2027']
    ], { ref: '4.14', blurb: 'StageSeat, your Django theatre booking project' })
  ]
}

export const subjects: Subject[] = [maths, physics, cs]
export const subjectById = Object.fromEntries(subjects.map(s => [s.id, s])) as Record<SubjectId, Subject>

export interface TopicLookup {
  subject: Subject
  section: Section
  topic: Topic
  index: number
}

export const allTopics: TopicLookup[] = subjects.flatMap(subject =>
  subject.sections.flatMap(section => section.topics.map((topic, index) => ({ subject, section, topic, index })))
)

export const topicById = Object.fromEntries(allTopics.map(t => [t.topic.id, t])) as Record<string, TopicLookup>

export const topicCount = (s: Subject) => s.sections.reduce((n, sec) => n + sec.topics.length, 0)
