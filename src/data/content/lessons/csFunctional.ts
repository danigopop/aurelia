import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// AQA 7517 sections 4.8 (consequences of uses of computing), 4.11 (Big Data) and 4.12 (functional programming, in
// Haskell syntax). Every Haskell result here (map, filter, foldl/foldr, composition, list operations) was checked by
// evaluating the equivalent in Python.

const C1 = 'cs-consequences-1', B1 = 'cs-bigdata-1', F1 = 'cs-fp-1', F2 = 'cs-fp-2', F3 = 'cs-fp-3', F4 = 'cs-fp-4'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const cell = (x: number, y: number, s: string, c: string) => `<rect x="${x}" y="${y}" width="40" height="30" ${panel} stroke="${c}" stroke-width="1.5"/>` + lbl(x + 20, y + 20, s, c, 'middle', 11)

const stakePic = svg(660, 220, [
  circle(330, 110, 46, { color: col.gold }), lbl(330, 106, 'A computing', col.gold, 'middle', 10.5), lbl(330, 122, 'system', col.gold, 'middle', 10.5),
  box(30, 20, 170, 40, 'Developers', { color: col.blue, size: 11 }), box(460, 20, 170, 40, 'Users', { color: col.green, size: 11 }),
  box(30, 160, 170, 40, 'Organisations', { color: col.purple, size: 11 }), box(460, 160, 170, 40, 'Wider society', { color: col.rose, size: 11 }),
  line(200, 50, 290, 85, { opacity: 0.5 }), line(460, 50, 370, 85, { opacity: 0.5 }), line(200, 170, 290, 135, { opacity: 0.5 }), line(460, 170, 370, 135, { opacity: 0.5 }),
  lbl(330, 30, 'Ethical: is it right?', undefined, 'middle', 10), lbl(330, 196, 'Legal: is it allowed?', undefined, 'middle', 10), lbl(330, 212, 'Cultural: how does it change how we live?', undefined, 'middle', 10)
].join(''))

const graphPic = svg(660, 200, [
  circle(90, 60, 30, { color: col.blue }), lbl(90, 64, 'Dani', col.blue, 'middle', 11),
  circle(300, 60, 30, { color: col.green }), lbl(300, 64, 'Physics', col.green, 'middle', 11),
  circle(90, 160, 30, { color: col.purple }), lbl(90, 164, 'Alex', col.purple, 'middle', 11),
  circle(300, 160, 30, { color: col.gold }), lbl(300, 164, 'Lesson 12', col.gold, 'middle', 10),
  arrow(120, 60, 268, 60, { color: col.faint }), lbl(194, 52, 'STUDIES', undefined, 'middle', 9.5),
  arrow(90, 90, 90, 128, { color: col.faint }), lbl(98, 112, 'FRIENDS_WITH', undefined, 'start', 9.5),
  arrow(300, 90, 300, 128, { color: col.faint }), lbl(308, 112, 'CONTAINS', undefined, 'start', 9.5),
  arrow(120, 160, 268, 160, { color: col.faint }), lbl(194, 152, 'COMPLETED', undefined, 'middle', 9.5), lbl(194, 180, '{date: 30 Nov}', undefined, 'middle', 9),
  lbl(380, 50, 'Graph schema:', col.gold, 'start', 11), lbl(380, 72, 'nodes = entities (with properties)', undefined, 'start', 10.5),
  lbl(380, 92, 'edges = relationships (with properties)', undefined, 'start', 10.5), lbl(380, 124, 'Flexible: new kinds of node or', undefined, 'start', 10.5), lbl(380, 142, 'edge need no table redesign.', undefined, 'start', 10.5)
].join(''))

const mapPic = svg(660, 190, [
  ...[1, 2, 3, 4].map((n, i) => cell(40 + i * 46, 30, String(n), col.blue)), lbl(40, 22, 'xs', col.blue, 'start', 10),
  ...[1, 2, 3, 4].map((n, i) => arrow(60 + i * 46, 62, 60 + i * 46, 112, { color: col.faint })), lbl(240, 92, '(*2) applied to each', col.purple, 'start', 10.5),
  ...[2, 4, 6, 8].map((n, i) => cell(40 + i * 46, 114, String(n), col.green)), lbl(40, 162, 'map (*2) xs', col.green, 'start', 10.5),
  ...[1, 2, 3, 4].map((n, i) => cell(400 + (i % 4) * 46, 30, String(n), col.blue)),
  arrow(466, 62, 422, 112, { color: col.faint }), arrow(558, 62, 470, 112, { color: col.faint }),
  cell(400, 114, '2', col.green), cell(446, 114, '4', col.green), lbl(400, 162, 'filter even xs', col.green, 'start', 10.5),
  lbl(570, 92, 'keep where', col.purple, 'start', 10), lbl(570, 106, 'even x', col.purple, 'start', 10)
].join(''))

const foldPic = svg(660, 220, [
  lbl(20, 22, 'foldr (+) 0 [1,2,3,4]', col.blue, 'start', 11),
  lbl(20, 50, '= 1 + (2 + (3 + (4 + 0)))', undefined, 'start', 10.5), lbl(20, 72, '= 10', col.green, 'start', 10.5),
  lbl(20, 110, 'foldl (−) 10 [1,2,3]', col.rose, 'start', 11), lbl(20, 138, '= ((10 − 1) − 2) − 3 = 4', undefined, 'start', 10.5),
  lbl(20, 176, 'foldr (−) 10 [1,2,3]', col.purple, 'start', 11), lbl(20, 204, '= 1 − (2 − (3 − 10)) = −8', undefined, 'start', 10.5),
  circle(470, 30, 14, { color: col.blue }), lbl(470, 34, '+', col.blue, 'middle', 12),
  lbl(420, 72, '1', undefined, 'middle', 11), line(462, 40, 424, 62), line(478, 40, 510, 62),
  circle(520, 76, 14, { color: col.blue }), lbl(520, 80, '+', col.blue, 'middle', 12), lbl(480, 118, '2', undefined, 'middle', 11), line(512, 86, 484, 108), line(528, 86, 560, 108),
  circle(570, 122, 14, { color: col.blue }), lbl(570, 126, '+', col.blue, 'middle', 12), lbl(530, 164, '3', undefined, 'middle', 11), line(562, 132, 534, 154), line(578, 132, 606, 154),
  circle(616, 168, 14, { color: col.blue }), lbl(616, 172, '+', col.blue, 'middle', 12), lbl(586, 208, '4', undefined, 'middle', 11), line(608, 178, 590, 198), line(624, 178, 640, 198), lbl(644, 212, '0', col.gold, 'middle', 11)
].join(''))

const composePic = svg(660, 160, [
  box(30, 55, 60, 40, '3', { color: col.faint }), arrow(90, 75, 150, 75, { color: col.faint }),
  box(150, 50, 110, 50, 'g: x × 2', { color: col.blue, size: 11 }), arrow(260, 75, 320, 75, { color: col.faint }), lbl(290, 66, '6', undefined, 'middle', 11),
  box(320, 50, 110, 50, 'f: x + 1', { color: col.green, size: 11 }), arrow(430, 75, 490, 75, { color: col.faint }),
  box(490, 55, 60, 40, '7', { color: col.gold }),
  `<rect x="140" y="36" width="300" height="78" rx="12" fill="none" stroke="${col.purple}" stroke-dasharray="5 4"/>`, lbl(290, 30, 'f . g  (apply g first, then f)', col.purple, 'middle', 11),
  lbl(290, 140, '(f . g) 3 = f (g 3) = f 6 = 7, but (g . f) 3 = g (f 3) = g 4 = 8', undefined, 'middle', 10.5)
].join(''))

const listPic = svg(660, 150, [
  ...[4, 3, 2, 1].map((n, i) => cell(60 + i * 46, 40, String(n), i === 0 ? col.gold : col.blue)),
  `<rect x="54" y="34" width="52" height="42" rx="6" fill="none" stroke="${col.gold}" stroke-dasharray="4 3"/>`, lbl(80, 26, 'head = 4', col.gold, 'middle', 10.5),
  `<rect x="100" y="34" width="150" height="42" rx="6" fill="none" stroke="${col.green}" stroke-dasharray="4 3"/>`, lbl(176, 96, 'tail = [3,2,1]', col.green, 'middle', 10.5),
  lbl(320, 40, 'A list is either empty [ ], or a head', undefined, 'start', 10.5), lbl(320, 58, '(one element) followed by a tail (a list).', undefined, 'start', 10.5),
  lbl(320, 90, '4 : [3,2,1] = [4,3,2,1]   (prepend)', col.purple, 'start', 10.5), lbl(320, 110, '[4,3] ++ [2,1] = [4,3,2,1]   (append)', col.purple, 'start', 10.5),
  lbl(320, 136, 'null [ ] = True    length [4,3,2,1] = 4', undefined, 'start', 10.5)
].join(''))

export const csFunctionalLessons: Lesson[] = [
  {
    id: 'l-cs-consequences', topicId: C1, subject: 'cs', title: 'Moral, ethical, legal and cultural issues', minutes: 45, mode: 'learn',
    intro: 'Section 4.8 is examined through extended-response questions where you weigh up a scenario. This lesson gives you the four laws to know, a structure for discussing ethical and cultural issues, and how to write a balanced 9- or 12-mark answer.',
    blocks: [
      spec('Show awareness of current individual (moral), social (ethical), legal and cultural opportunities and risks of computing (4.8.1)', 'Understand that developments in computer science and the digital technologies have dramatically altered the shape of communications and information flows in societies, enabling massive transformations in the capacity to monitor behaviour, amass and analyse personal information, and distribute, publish, communicate and disseminate personal information', 'Understand that computer scientists and software engineers therefore have power, as well as the responsibilities that go with it, in the algorithms that they devise and the code that they deploy', 'Understand that software and their algorithms embed moral and cultural values; that the issue of scale, for software the whole world over, creates potential for individual computer scientists and software engineers to produce great good, but with it comes the ability to cause great harm', 'Be able to discuss the challenges facing legislators in the digital age'),
      keyterms([['Moral', 'An individual\'s own sense of right and wrong.'], ['Ethical', 'Principles of right and wrong agreed by a society or profession.'], ['Legal', 'What the law of a country permits or forbids.'], ['Cultural', 'How technology changes the way groups of people live, communicate and behave.']]),
      prior(['What does GDPR stand for?', 'General Data Protection Regulation'], ['Name a way personal data is collected online', 'Cookies, tracking, social media posts, loyalty cards']),
      h('Skill 1: the framework'),
      diagram(stakePic, 'Every scenario has stakeholders; each issue can be viewed from several of them.'),
      p('**Why examiners love this topic:** a single developer\'s code can reach billions of people, so small choices (what data to collect, how a recommendation algorithm ranks content, who a facial recognition system misidentifies) have consequences at an enormous scale. The spec stresses that this gives computer scientists **power and responsibility**, and that algorithms are not neutral: they embed the values and biases of the people and data that made them.'),
      h('Skill 2: the laws'),
      table(['Law', 'What it covers', 'Example'], [
        ['Computer Misuse Act 1990', 'Unauthorised access to computer material; access with intent to commit further offences; unauthorised modification (including malware)', 'Guessing a teacher\'s password to change marks'],
        ['Data Protection Act 2018 (UK GDPR)', 'Personal data must be processed lawfully, fairly, transparently; collected for specified purposes; minimised; accurate; kept no longer than needed; secure. Rights of access and erasure', 'A shop selling its customer list without consent'],
        ['Copyright, Designs and Patents Act 1988', 'Protects original works, including software, from copying and distribution without permission', 'Sharing a paid game\'s files online'],
        ['Regulation of Investigatory Powers Act 2000', 'Allows specified public bodies to intercept communications and access data for national security and crime, with authorisation', 'Police requesting an ISP\'s records in a criminal case']]),
      tryIt(mcq('lpethics-1', C1, 1, 'Writing and spreading a virus is an offence under the…', ['Computer Misuse Act', 'Copyright, Designs and Patents Act', 'Regulation of Investigatory Powers Act', 'Data Protection Act'], 'Unauthorised modification.')),
      h('Skill 3: the big issues'),
      table(['Issue', 'Opportunities', 'Risks'], [
        ['Monitoring and surveillance', 'Catching criminals; public safety; workplace security', 'Loss of privacy; chilling effect on free speech; data misuse'],
        ['Collecting and analysing personal data', 'Personalised services; medical research; fraud detection', 'Profiling; data breaches; selling data; consent hidden in terms'],
        ['Publishing and spreading information', 'Free flow of knowledge; citizen journalism; connecting people', 'Misinformation; cyberbullying; content can never truly be deleted'],
        ['Algorithms and AI', 'Faster, consistent decisions; automation of dull work', 'Bias from training data; lack of transparency; job losses; who is accountable?'],
        ['Cultural change', 'Global communities; access to education', 'Digital divide; screen dependence; loss of local cultures']]),
      p('**Challenges for legislators:** technology changes faster than laws can be written; the internet crosses borders, so a site may be legal where it is hosted but illegal where it is viewed; encryption protects privacy but hides crime; and lawmakers may not understand the technology. Laws risk being out of date as soon as they pass.'),
      h('Skill 4: writing the extended answer'),
      p('**Structure:** identify the stakeholders; for each main issue give a point, explain the consequence, and link back to the scenario; give both sides; finish with a justified conclusion. Name a specific law where it applies. Marks are given for depth and balance, not for listing many issues briefly.'),
      watch('Generic answers ("privacy is bad") score low. Tie every point to the scenario: "because the app records location every 5 minutes, a data breach would reveal where users live and work".'),
      mistake('Confusing ethical and legal. Something can be legal but unethical (selling anonymised data that can be re-identified), or illegal but arguably ethical (a whistleblower leaking evidence of wrongdoing).'),
      exercise('Exercise A · Consequences', [
        q('State the law broken by someone who accesses a friend\'s email account without permission.', 'Computer Misuse Act 1990 (unauthorised access)'),
        q('Give two principles of the Data Protection Act.', 'Any two: lawful/fair/transparent; specific purpose; minimised; accurate; not kept longer than needed; secure'),
        q('Explain why algorithms can embed bias.', 'They are designed by people and trained on historical data, which may reflect existing prejudices'),
        q('Explain one challenge legislators face with the internet.', 'Crosses jurisdictions / technology changes faster than laws / encryption hides crime', undefined, 'P'),
        q('A school wants to install facial recognition to take attendance. Give one argument for and one against.', 'For: fast, accurate, saves staff time. Against: biometric data privacy, consent, risk of breach, misidentification', undefined, 'E')
      ]),
      h('Exam question'),
      exam('A city council plans to use cameras with automatic number plate recognition and facial recognition across the city centre. Discuss the moral, ethical, legal and cultural issues. [9]', 9, ['Level 3 (7–9): detailed, balanced discussion of several issues linked to the scenario, with a justified conclusion', 'Points could include: crime prevention and public safety; privacy and consent; data storage and security (DPA); accuracy and bias of recognition; who has access (RIPA); chilling effect on behaviour; normalisation of surveillance', 'Level 2 (4–6): some issues explained, partly linked; Level 1 (1–3): issues listed with little explanation']),
      stretch('Who is responsible when an algorithm causes harm?', [p('If a self-driving car or a loan-approval system causes harm, responsibility could lie with the programmers, the company, the people who chose the training data, or the user. Professional codes such as the BCS Code of Conduct ask members to act in the public interest and within their competence, but there is still no settled answer, which is exactly why this is a good discussion topic.')]),
      link('PMT\'s AQA CS 4.8 notes on consequences of computing are on the Notes tab.')
    ],
    summary: ['Moral: individual; ethical: society; legal: law; cultural: way of life', 'Computer Misuse Act; Data Protection Act; CDPA; RIPA', 'Scale gives developers power and responsibility', 'Algorithms embed values and biases', 'Answer: stakeholders, both sides, linked to scenario, conclusion'],
    checks: [mcq('lc-pethics-1', C1, 2, 'Which law allows authorised interception of communications?', ['Regulation of Investigatory Powers Act 2000', 'Computer Misuse Act 1990', 'Copyright, Designs and Patents Act 1988', 'Data Protection Act 2018'], 'RIPA.')],
    quiz: [
      mcq('lq-pethics-1', C1, 1, 'Copying software without a licence breaks the…', ['Copyright, Designs and Patents Act', 'Computer Misuse Act', 'RIPA', 'Data Protection Act'], 'Copyright.'),
      mcq('lq-pethics-2', C1, 2, 'Keeping customer data longer than necessary breaks the…', ['Data Protection Act', 'Computer Misuse Act', 'Copyright Act', 'RIPA'], 'A DPA principle.'),
      mcq('lq-pethics-3', C1, 2, 'An action that is legal but many would think wrong is…', ['an ethical issue', 'a legal issue', 'a hardware issue', 'never possible'], 'Legal ≠ ethical.'),
      short('lq-pethics-4', C1, 3, 'Explain why the scale of software gives developers great responsibility.', ['Software can be used by millions/billions worldwide (B1)', 'So a design decision or bug can cause harm (or good) on a huge scale (B1)'], 'Scale.', 2)
    ]
  },
  {
    id: 'l-cs-bigdata', topicId: B1, subject: 'cs', title: 'Big Data', minutes: 35, mode: 'learn',
    intro: 'Big Data is data too large, too fast or too varied for a traditional relational database on one machine. This lesson covers the three Vs, why processing must be spread across many machines, why functional programming suits that, and the fact-based model and graph schema for representing it.',
    blocks: [
      spec('Know that Big Data is a catch-all term for data that won\'t fit the usual containers; Big Data can be described in terms of volume, velocity and variety (4.11.1)', 'Know that when data sizes are so big as not to fit on to a single server, the processing must be distributed across more than one machine; functional programming is a solution because it makes it easier to write correct and efficient distributed code', 'Know what features of functional programming make it easier to write: immutable data structures, statelessness, higher-order functions', 'Be familiar with the fact-based model for representing data; graph schema for capturing the structure of the dataset; nodes, edges and properties in graph schema'),
      keyterms([['Volume', 'Too much data to fit on one server.'], ['Velocity', 'Data arrives (and must be processed) very fast, often in real time.'], ['Variety', 'Data in many forms, much of it unstructured (text, images, video, sensor data).'], ['Fact-based model', 'Each piece of data is stored as an immutable, timestamped fact that is never overwritten.'], ['Graph schema', 'Nodes (entities), edges (relationships) and properties describing the data\'s structure.']]),
      prior(['What does a relational database store data in?', 'Tables with fixed fields'], ['What is a side effect?', 'A change to state outside a function, e.g. altering a global variable']),
      h('Skill 1: the three Vs'),
      table(['V', 'Meaning', 'Example', 'Problem for a relational database'], [
        ['Volume', 'Huge quantities, terabytes to petabytes', 'All searches on a search engine', 'Will not fit on one server'],
        ['Velocity', 'Generated and needing processing very fast', 'Stock trades; sensor readings every millisecond', 'Writes and analysis cannot keep up'],
        ['Variety', 'Structured, semi-structured and unstructured', 'Social media posts with images and video', 'Does not fit fixed rows and columns']]),
      p('**Why "unstructured" is the real difficulty:** a relational database needs a fixed schema decided in advance. Big Data is often messy, with records that differ in shape, so it is hard to find patterns in using SQL alone. Machine learning techniques are used to extract useful information from it.'),
      tryIt(mcq('lpbig-1', B1, 1, 'Live data from millions of IoT sensors every second is mainly an example of…', ['velocity', 'variety', 'volume only', 'veracity'], 'Speed of arrival.')),
      h('Skill 2: distributed processing and functional programming'),
      p('When data will not fit on one server, the work is split across many machines that each process part of the data in parallel, and the partial results are combined (as in MapReduce: **map** a function over each chunk, then **reduce**/fold the results). The hard part of parallel code is shared, changing state: two machines updating the same value at once give unpredictable results.'),
      table(['Functional feature', 'Why it helps distributed processing'], [
        ['Immutable data structures', 'Data never changes once created, so machines can share it safely without locks or race conditions'],
        ['Statelessness (no side effects)', 'A function\'s output depends only on its inputs, so it can run on any machine, in any order, and be re-run safely if a machine fails'],
        ['Higher-order functions', 'map, filter and fold express "do this to every item" in a way that is easy to split across machines automatically']]),
      h('Skill 3: the fact-based model and graph schema'),
      p('**Fact-based model:** instead of updating a record (losing the old value), each piece of information is stored as a separate fact with a timestamp, e.g. "Dani lives in Leeds, 2025-09-01" and later "Dani lives in York, 2026-06-10". Facts are **immutable** and never deleted, so the full history is kept, mistakes can be corrected by adding facts, and the data fits naturally with functional, parallel processing.'),
      diagram(graphPic, 'A small graph schema: nodes are entities, edges are relationships, and both can carry properties.'),
      p('**Graph schema:** entities are drawn as **nodes** (circles), relationships as **edges** (arrows), and **properties** (attributes such as a date) are attached to either. It captures structure without fixed tables, so new types of node or relationship can be added without redesigning the database.'),
      watch('When asked to draw a graph schema, label every edge with the relationship and show properties in a box or braces next to the node or edge. Unlabelled lines score nothing.'),
      exercise('Exercise B · Big Data', [
        q('State the three Vs of Big Data.', 'Volume, velocity, variety'),
        q('Why can\'t Big Data usually be stored in a single relational database?', 'Too big for one server; data is unstructured/varied so does not fit a fixed schema; arrives too fast'),
        q('Explain why immutable data helps when processing across many machines.', 'No machine can change data another is using, so no conflicts/race conditions'),
        q('Describe the fact-based model.', 'Data stored as immutable, timestamped facts that are never overwritten, keeping full history', undefined, 'P'),
        q('Draw (describe) a graph schema for customers who buy products.', 'Nodes: Customer (name), Product (price); edge BOUGHT from Customer to Product with property date', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Explain why functional programming is often used to process Big Data. [3]', 3, ['Processing distributed across many machines/servers (B1)', 'Immutable data / no side effects so no conflicts between machines (B1)', 'Higher-order functions (map, reduce) easily split work into parallel tasks (B1)']),
      stretch('Why keep every fact?', [p('Storing raw, immutable facts means any view of the data (current address, number of purchases) can be recomputed at any time by a function over all facts. If a bug corrupts a computed view, it can be rebuilt from the facts; a database that overwrote values would have lost the original information for good.')]),
      link('PMT\'s AQA CS 4.11 notes on Big Data are on the Notes tab.')
    ],
    summary: ['Volume, velocity, variety', 'Too big for one server: distribute processing', 'FP helps: immutability, statelessness, higher-order functions', 'Fact-based model: immutable timestamped facts', 'Graph schema: nodes, edges, properties'],
    checks: [mcq('lc-pbig-1', B1, 2, 'In a graph schema, relationships are shown as…', ['edges', 'nodes', 'tables', 'properties only'], 'Arrows between nodes.')],
    quiz: [
      mcq('lq-pbig-1', B1, 1, 'Data in many different forms, such as text, images and video, is…', ['variety', 'velocity', 'volume', 'validity'], 'Variety.'),
      mcq('lq-pbig-2', B1, 2, 'In the fact-based model, facts are…', ['immutable and timestamped', 'overwritten when they change', 'stored in one table', 'deleted after use'], 'Never changed.'),
      mcq('lq-pbig-3', B1, 2, 'Which feature makes functions safe to run on any machine in any order?', ['Statelessness / no side effects', 'Global variables', 'Mutable arrays', 'GOTO statements'], 'Output depends only on inputs.'),
      short('lq-pbig-4', B1, 2, 'Explain why Big Data processing must often be distributed.', ['Data too large to fit/process on a single server (B1)', 'So split across many machines working in parallel (B1)'], 'Volume.', 2)
    ]
  },
  {
    id: 'l-cs-fpbasics', topicId: F1, subject: 'cs', title: 'Functional programming: function types, first-class objects and application', minutes: 40, mode: 'learn',
    intro: 'Functional programming treats a program as the evaluation of mathematical functions. This lesson covers the mathematical idea of a function (domain and co-domain), function types such as Integer → Integer, functions as first-class objects, and function application, using Haskell as AQA does.',
    blocks: [
      spec('Know that a function, f, has a function type f: A → B (where the type is A → B, A is the argument type, and B is the result type); know that A is called the domain and B is called the co-domain; know that the domain and co-domain are always subsets of objects in some data type (4.12.1.1)', 'Know that a function is a first-class object in functional programming languages and in imperative programming languages that support such objects; this means that it can be an argument to another function as well as the result of a function call; first-class objects may appear in expressions, be assigned to a variable, be assigned as arguments, be returned in function calls (4.12.1.2)', 'Know that function application means a function applied to its arguments (4.12.1.3)'),
      keyterms([['Domain', 'The set of values a function can take as input (argument type).'], ['Co-domain', 'The set of values the output is drawn from (result type).'], ['First-class object', 'Can be assigned to a variable, passed as an argument and returned from a function.'], ['Function application', 'Applying a function to its arguments to get a result.'], ['Higher-order function', 'A function that takes a function as an argument or returns one.']]),
      prior(['f(x) = 2x + 1: f(3)', '7'], ['Is every value in the co-domain necessarily an output?', 'No: the actual outputs (range) may be a subset']),
      h('Skill 1: function types'),
      p('A function maps each element of its **domain** to exactly one element of its **co-domain**. We write f: A → B. For example, double: ℤ → ℤ maps each integer to an integer, and isEven: ℤ → {True, False}. The co-domain is the type of possible outputs; the actual outputs (here only even integers for double) may be fewer.'),
      code('double :: Integer -> Integer\ndouble x = 2 * x\n\nisEven :: Integer -> Bool\nisEven n = n `mod` 2 == 0', 'Haskell type signatures: the domain is on the left of ->, the co-domain on the right.'),
      p('**Why types matter:** the type tells you exactly what a function can be given and what it returns, so the compiler can reject `double True` before the program ever runs. In functional programming the type is often the best documentation.'),
      tryIt(mcq('lpfp1-1', F1, 1, 'For f: ℤ → Bool, the co-domain is…', ['Bool', 'ℤ', 'ℤ → Bool', 'the set of outputs actually produced'], 'Right of the arrow.')),
      h('Skill 2: first-class functions'),
      p('In functional languages functions are values like any other: they can be stored in a variable, put in a list, passed to another function and returned from one. Functions that take or return functions are **higher-order functions**.'),
      code('twice :: (Integer -> Integer) -> Integer -> Integer\ntwice f x = f (f x)\n\ntwice double 3   -- double (double 3) = 12', 'twice takes a function as its first argument.'),
      p('**Why this is useful:** instead of writing a separate loop for "double every item", "square every item" and so on, one higher-order function (map) takes the operation as an argument. Python and JavaScript also treat functions as first-class objects, which is why `sorted(xs, key=len)` works.'),
      h('Skill 3: function application'),
      p('**Function application** is applying a function to its arguments: in Haskell `double 5` applies double to 5, giving 10. There are no brackets around arguments; application binds more tightly than operators, so `double 5 + 1` is (double 5) + 1 = 11, not double 6.'),
      ex('Example 3.1', 'Given add :: Integer -> Integer -> Integer, add x y = x + y, evaluate add 3 (double 4).', ['Brackets first: double 4 = 8', 'add 3 8 = 11'], '11'),
      mistake('`double -3` does not parse as double of −3. Write `double (-3)`. Function application is greedy and takes the next single item.'),
      exercise('Exercise C · Functions', [
        q('State the domain and co-domain of length :: [Char] -> Int.', 'Domain: lists of characters (strings); co-domain: integers'),
        q('Evaluate twice (+3) 10.', '16'),
        q('Give three things you can do with a first-class object.', 'Assign to a variable, pass as an argument, return from a function (also: store in data structures, use in expressions)'),
        q('Evaluate double 4 + double 2 * 3 with double x = 2 * x.', '8 + 4 × 3 = 20', undefined, 'P'),
        q('Explain the difference between co-domain and range.', 'Co-domain: the set outputs are taken from; range: the outputs actually produced, which may be a subset', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Explain what is meant by a function being a first-class object. [2]', 2, ['It can be passed as an argument to / returned by another function (B1)', 'It can be assigned to a variable / appear in expressions (B1)']),
      stretch('Lambda expressions', [p('An anonymous function can be written inline: `\\x -> x * x` is the squaring function with no name. `map (\\x -> x * x + 1) [1,2,3]` gives [2,5,10]. Lambdas are handy when a function is only needed once, as an argument to a higher-order function.')]),
      link('PMT\'s AQA CS 4.12 notes on functional programming are on the Notes tab.')
    ],
    summary: ['f: A → B; A domain, B co-domain', 'Haskell: name :: Type -> Type', 'Functions are first-class: assign, pass, return', 'Higher-order: takes/returns a function', 'Application: f x; binds tighter than operators'],
    checks: [mcq('lc-pfp1-1', F1, 2, 'twice double 3, where twice f x = f (f x), gives…', ['12', '6', '9', '18'], 'double 6 = 12.')],
    quiz: [
      mcq('lq-pfp1-1', F1, 1, 'In f: A → B, A is the…', ['domain', 'co-domain', 'range', 'result'], 'Input type.'),
      mcq('lq-pfp1-2', F1, 2, 'A function that takes another function as an argument is…', ['higher-order', 'recursive', 'impure', 'partial'], 'Definition.'),
      mcq('lq-pfp1-3', F1, 2, 'With double x = 2 * x, double 5 + 1 evaluates to…', ['11', '12', '10', 'an error'], 'Application first.'),
      short('lq-pfp1-4', F1, 2, 'State what is meant by function application.', ['Applying a function to its argument(s) (B1)', 'to produce a result (B1)'], 'Definition.', 2)
    ]
  },
  {
    id: 'l-cs-partial', topicId: F2, subject: 'cs', title: 'Partial application and function composition', minutes: 35, mode: 'learn',
    intro: 'In Haskell every function really takes one argument. This lesson explains how a type like Integer → Integer → Integer should be read, how partial application creates new functions, and how composition joins functions into a pipeline.',
    blocks: [
      spec('Know what is meant by partial function application for one, two and three argument functions and be able to use the notations shown: add: integer → (integer → integer); add 4 returns a function (integer → integer) (4.12.1.4)', 'Know that function composition means combining two functions to get a new function; given functions f: A → B and g: B → C, g ∘ f is the composition: apply f first, then g (4.12.1.5)'),
      keyterms([['Partial application', 'Supplying fewer arguments than a function takes, giving a new function that waits for the rest.'], ['Currying', 'Treating a multi-argument function as a chain of one-argument functions.'], ['Composition', 'g ∘ f: apply f, then apply g to the result.']]),
      prior(['add x y = x + y: add 3 4', '7'], ['f(x) = x + 1, g(x) = 2x: f(g(3))', '7']),
      h('Skill 1: reading arrow types'),
      code('add :: Integer -> Integer -> Integer\n-- read as\nadd :: Integer -> (Integer -> Integer)\nadd x y = x + y', 'The arrow associates to the right.'),
      p('**Why:** `add` takes one Integer and **returns a function** Integer → Integer. Applying that to a second Integer gives the answer. So `add 4 5` is really `(add 4) 5`. A three-argument function a → b → c → d is a → (b → (c → d)).'),
      h('Skill 2: partial application'),
      code('add4 :: Integer -> Integer\nadd4 = add 4\n\nadd4 10        -- 14\nmap (add 4) [1,2,3]   -- [5,6,7]', 'add 4 is a new function that adds 4.'),
      ex('Example 2.1', 'vol :: Integer -> Integer -> Integer -> Integer, vol l w h = l * w * h. What are the types of vol 2 and vol 2 3, and what is vol 2 3 4?', ['vol 2 :: Integer -> Integer -> Integer (needs two more)', 'vol 2 3 :: Integer -> Integer (needs one more)', 'vol 2 3 4 = 24'], 'Each argument supplied removes one arrow from the front of the type'),
      tryIt(mcq('lpfp2-1', F2, 2, 'If add :: Integer -> Integer -> Integer, the type of add 7 is…', ['Integer -> Integer', 'Integer', 'Integer -> Integer -> Integer', 'Bool'], 'One argument supplied.')),
      p('**Why it is useful:** partial application makes specialised functions from general ones without writing new definitions, which fits perfectly with higher-order functions: `filter (> 10) xs` partially applies `>` to make "is greater than 10".'),
      h('Skill 3: composition'),
      diagram(composePic, 'Composition is a pipeline. Order matters.'),
      p('Mathematically, for f: A → B and g: B → C, **g ∘ f** (read "g after f") applies f first then g, and has type A → C. Haskell writes it `g . f`. The output type of the first function must match the input type of the second, or the composition is not defined.'),
      ex('Example 3.1', 'f x = x + 1 and g x = 2 * x. Evaluate (f . g) 3 and (g . f) 3.', ['(f . g) 3 = f (g 3) = f 6 = 7', '(g . f) 3 = g (f 3) = g 4 = 8'], '7 and 8: composition is not commutative'),
      mistake('In g ∘ f the function on the **right** is applied first. Reading left to right gives the wrong order.'),
      exercise('Exercise D · Partial application and composition', [
        q('mult x y = x * y. What is the type of mult 3, and what is map (mult 3) [1,2,3]?', 'Integer -> Integer; [3,6,9]'),
        q('With f x = x + 1 and g x = 2 * x, evaluate (f . f . g) 5.', 'g 5 = 10, f 10 = 11, f 11 = 12'),
        q('Rewrite the type a -> b -> c -> d with all brackets shown.', 'a -> (b -> (c -> d))'),
        q('f: ℤ → Bool and g: Bool → String. Which composition is valid, g ∘ f or f ∘ g? Give its type.', 'g ∘ f: ℤ → String', undefined, 'P'),
        q('Explain why every Haskell function can be thought of as taking exactly one argument.', 'Multi-argument functions are curried: applying one argument returns a function waiting for the next', undefined, 'E')
      ]),
      h('Exam question'),
      exam('The function add has type integer → integer → integer. Explain what is meant by partial application, using add 6 as an example. [2]', 2, ['Applying a function to fewer arguments than it takes, returning a new function (B1)', 'add 6 returns a function integer → integer that adds 6 to its argument (B1)']),
      stretch('Point-free style', [p('Composition lets you define functions without naming the argument: `sumSquaresOfEvens = sum . map (^2) . filter even`. Read right to left: keep evens, square them, add up. Writing in this "point-free" style emphasises the pipeline of transformations rather than the data.')]),
      link('PMT\'s AQA CS 4.12 notes on functional programming are on the Notes tab.')
    ],
    summary: ['a → b → c means a → (b → c)', 'Partial application: fewer arguments → a new function', 'add 4 :: Integer → Integer', 'g ∘ f (Haskell g . f): f first, then g', 'Types must match; composition is not commutative'],
    checks: [mcq('lc-pfp2-1', F2, 2, 'In g ∘ f, which function is applied first?', ['f', 'g', 'both at once', 'whichever is shorter'], 'Right to left.')],
    quiz: [
      mcq('lq-pfp2-1', F2, 2, 'vol l w h = l * w * h. vol 2 3 has type…', ['Integer -> Integer', 'Integer', 'Integer -> Integer -> Integer', 'Bool'], 'One more argument.'),
      mcq('lq-pfp2-2', F2, 2, 'f x = x + 1, g x = 2 * x. (g . f) 3 =', ['8', '7', '6', '9'], 'g (f 3) = g 4.'),
      mcq('lq-pfp2-3', F2, 2, 'map (add 4) [1,2,3] gives…', ['[5,6,7]', '[4,8,12]', '[1,2,3,4]', 'an error'], 'Partial application.'),
      short('lq-pfp2-4', F2, 2, 'State the condition for g ∘ f to be defined.', ['The co-domain/output type of f (B1)', 'must match the domain/input type of g (B1)'], 'Types.', 2)
    ]
  },
  {
    id: 'l-cs-mapfold', topicId: F3, subject: 'cs', title: 'Writing functional programs: map, filter and fold', minutes: 40, mode: 'learn',
    intro: 'Map, filter and fold (reduce) replace most loops in functional programs. This lesson shows exactly what each does, the difference between foldl and foldr, and how to combine them into short programs that are easy to reason about.',
    blocks: [
      spec('Show experience of constructing simple programs in a functional programming language; higher-order functions: map, filter, reduce (fold) (4.12.2.1)', 'map: a higher-order function that applies a given function to each element of a list, returning a list of results', 'filter: a higher-order function that processes a data structure, typically a list, in some order to produce a new data structure containing exactly those elements of the original data structure that match a given condition', 'reduce or fold: a higher-order function which reduces a list of values to a single value by repeatedly applying a combining function to the list values'),
      keyterms([['map', 'Apply a function to every element; the output list has the same length.'], ['filter', 'Keep only elements for which a predicate is True.'], ['fold (reduce)', 'Combine all elements into one value using a function and a starting value.'], ['Predicate', 'A function returning a Bool.']]),
      prior(['even 6', 'True'], ['(*2) 5', '10 (an operator section)'], ['1 + 2 + 3 + 4', '10']),
      h('Skill 1: map and filter'),
      diagram(mapPic, 'map transforms every element; filter keeps some.'),
      code('map (*2) [1,2,3,4]        -- [2,4,6,8]\nfilter even [1,2,3,4]      -- [2,4]\nmap length ["hi","there"]   -- [2,5]\nfilter (> 2) [5,1,3,2]     -- [5,3]', 'Results checked.'),
      p('**Why no loop is needed:** map and filter describe *what* to do to each element, not *how* to step through the list with a counter. There is no index variable to get wrong and no mutable list, so the code is shorter, and the same call could be split across many processors.'),
      tryIt(mcq('lpfp3-1', F3, 1, 'map (+1) [3,5,7] gives…', ['[4,6,8]', '[3,5,7,1]', '16', '[4]'], 'Each element plus 1.')),
      h('Skill 2: fold'),
      diagram(foldPic, 'foldr brackets from the right, foldl from the left. With + they agree; with − they do not.'),
      p('A fold takes a combining function, a starting value and a list. **foldr** f z [a, b, c] = f a (f b (f c z)): it combines from the right. **foldl** f z [a, b, c] = f (f (f z a) b) c: it combines from the left. For associative operations like + and * the answers are the same; for − or / they differ.'),
      ex('Example 2.1', 'Evaluate foldl (-) 10 [1,2,3] and foldr (-) 10 [1,2,3].', ['foldl: ((10 − 1) − 2) − 3 = 4', 'foldr: 1 − (2 − (3 − 10)) = 1 − (2 − (−7)) = 1 − 9 = −8'], '4 and −8'),
      mistake('The starting value in foldr goes at the **right-hand end**; in foldl it goes at the **left-hand end**. Write out the brackets before evaluating.'),
      h('Skill 3: combining them'),
      ex('Example 3.1', 'Find the sum of the squares of the odd numbers from 1 to 10.', ['filter odd [1..10] = [1,3,5,7,9]', 'map (^2) gives [1,9,25,49,81]', 'foldr (+) 0 gives 165'], 'foldr (+) 0 (map (^2) (filter odd [1..10])) = 165'),
      watch('In trace questions, show the intermediate list after each function. Examiners award marks for the steps, and it catches mistakes like squaring before filtering.'),
      exercise('Exercise E · map, filter, fold', [
        q('Evaluate filter (/= 3) [3,1,3,2].', '[1,2]'),
        q('Evaluate foldr (*) 1 [2,3,4].', '24'),
        q('Write an expression for the number of even numbers in a list xs using filter.', 'length (filter even xs)'),
        q('Evaluate foldl (-) 0 [5,3,1] and foldr (-) 0 [5,3,1].', 'foldl: ((0−5)−3)−1 = −9; foldr: 5−(3−(1−0)) = 3', undefined, 'P'),
        q('Explain why map is naturally suited to parallel processing.', 'Each element is processed independently with no shared state, so elements can be handled on different processors', undefined, 'E')
      ]),
      h('Exam question'),
      exam('A list scores = [45, 82, 67, 91, 38]. Write a functional expression that returns the total of all scores above 50, and state the result. [3]', 3, ['filter (> 50) scores (B1)', 'fold/sum with + and 0 (B1)', '240 (B1)']),
      stretch('Defining map with recursion', [p('map can be written from scratch: `map f [] = []` and `map f (x:xs) = f x : map f xs`. The first line is the base case (empty list); the second applies f to the head and recurses on the tail. filter and fold have similar two-line definitions, showing that recursion replaces loops in functional programming.')]),
      link('PMT\'s AQA CS 4.12 notes on functional programming are on the Notes tab.')
    ],
    summary: ['map f xs: apply f to every element', 'filter p xs: keep elements where p is True', 'fold: combine into one value with function + start', 'foldr from the right, foldl from the left', 'Chain them: fold (map (filter …))'],
    checks: [mcq('lc-pfp3-1', F3, 2, 'foldl (-) 10 [1,2,3] = ', ['4', '−8', '16', '6'], '((10−1)−2)−3.')],
    quiz: [
      mcq('lq-pfp3-1', F3, 1, 'filter even [1,2,3,4,5,6] =', ['[2,4,6]', '[1,3,5]', '12', '[True, False]'], 'Keep evens.'),
      mcq('lq-pfp3-2', F3, 2, 'foldr (-) 10 [1,2,3] =', ['−8', '4', '16', '6'], '1 − (2 − (3 − 10)).'),
      mcq('lq-pfp3-3', F3, 2, 'Which always returns a list the same length as its input?', ['map', 'filter', 'fold', 'none'], 'One output per input.'),
      short('lq-pfp3-4', F3, 2, 'Evaluate foldr (+) 0 (map (^2) (filter odd [1..10])) and show the intermediate lists.', ['[1,3,5,7,9] then [1,9,25,49,81] (B1)', '165 (B1)'], 'Trace.', 2)
    ]
  },
  {
    id: 'l-cs-fplists', topicId: F4, subject: 'cs', title: 'Lists in functional programming', minutes: 30, mode: 'learn',
    intro: 'Lists are the main data structure in functional programming. This lesson covers the head-and-tail view of a list and the operations AQA lists: head, tail, prepend, append, empty test and length, with recursion on lists.',
    blocks: [
      spec('Be familiar with representing a list as a concatenation of a head and a tail; know that the head is an element of a list and the tail is a list; know that a list can be empty (4.12.3)', 'Describe and apply the following operations: return head of list, return tail of list, test for empty list, return length of list, construct an empty list, prepend an item to a list, append an item to a list'),
      keyterms([['Head', 'The first element of a list.'], ['Tail', 'The list of everything after the head (itself a list).'], ['Prepend (:)', 'Add an element to the front.'], ['Append (++)', 'Join two lists end to end.'], ['Empty list []', 'A list with no elements.']]),
      prior(['First element of [4,3,2,1]', '4'], ['What type is the tail of a list?', 'A list']),
      diagram(listPic, 'A list is a head followed by a tail.'),
      table(['Operation', 'Haskell', 'Result'], [['Head', 'head [4,3,2,1]', '4'], ['Tail', 'tail [4,3,2,1]', '[3,2,1]'], ['Test for empty', 'null []', 'True'], ['Length', 'length [4,3,2,1]', '4'], ['Empty list', '[]', '[]'], ['Prepend', '4 : [3,2,1]', '[4,3,2,1]'], ['Append', '[4,3] ++ [2,1]  or  [4,3,2] ++ [1]', '[4,3,2,1]']]),
      p('**Why head/tail matters:** every non-empty list is exactly one head and one tail, so functions on lists can be defined by recursion: deal with the head, then call the function again on the tail, stopping at the empty list. Because lists are immutable, `4 : xs` makes a new list and leaves xs unchanged.'),
      mistake('head [] and tail [] are errors: an empty list has no head. Always handle the empty case first. Also, `:` adds a single element; to add an element at the end use `++ [x]`, putting the element in a list.'),
      code('len :: [a] -> Int\nlen []     = 0\nlen (x:xs) = 1 + len xs\n\nlen [7,8,9]   -- 1 + (1 + (1 + 0)) = 3', 'Recursion on the structure of a list.'),
      tryIt(mcq('lpfp4-1', F4, 1, 'tail [9,8,7] =', ['[8,7]', '9', '7', '[9,8]'], 'Everything after the head.')),
      exercise('Exercise F · Lists', [
        q('Evaluate head (tail [5,6,7]).', '6'),
        q('Evaluate 0 : [1,2] ++ [3].', '[0,1,2,3]'),
        q('Evaluate null (tail [1]).', 'True'),
        q('Write a recursive function that sums a list.', 'total [] = 0; total (x:xs) = x + total xs', undefined, 'P'),
        q('Explain why prepending is described as not changing the original list.', 'Lists are immutable: x : xs builds a new list whose tail is xs; xs itself is unchanged', undefined, 'E')
      ]),
      h('Exam question'),
      exam('A list L = [12, 3, 7]. Give the result of: (a) head L, (b) tail L, (c) length (tail L), (d) 5 : L. [4]', 4, ['(a) 12 (B1)', '(b) [3,7] (B1)', '(c) 2 (B1)', '(d) [5,12,3,7] (B1)']),
      stretch('Lists in other languages', [p('Python lists are arrays underneath: adding to the end is cheap but adding to the front means shifting everything. Haskell lists are linked lists: prepending with : is instant, while appending with ++ must walk the whole first list. This is why functional code builds lists from the front and reverses at the end if needed.')]),
      link('PMT\'s AQA CS 4.12 notes on functional programming are on the Notes tab.')
    ],
    summary: ['List = head (element) + tail (list), or []', 'head, tail, null, length', ': prepends an element; ++ appends lists', 'Recursion: base case [], then (x:xs)', 'Lists are immutable'],
    checks: [mcq('lc-pfp4-1', F4, 1, 'The head of a non-empty list is…', ['an element', 'a list', 'the last element', 'always []'], 'First element.')],
    quiz: [
      mcq('lq-pfp4-1', F4, 1, 'length [3,1,4,1,5] =', ['5', '4', '14', '[5]'], 'Five elements.'),
      mcq('lq-pfp4-2', F4, 2, 'Which adds 9 to the end of xs?', ['xs ++ [9]', '9 : xs', 'xs : 9', 'head 9 xs'], 'Append a one-element list.'),
      mcq('lq-pfp4-3', F4, 2, 'null [] evaluates to…', ['True', 'False', '0', 'an error'], 'Empty test.'),
      short('lq-pfp4-4', F4, 2, 'Evaluate tail (tail [4,3,2,1]) and head (tail [4,3,2,1]).', ['[2,1] (B1)', '3 (B1)'], 'Lists.', 2)
    ]
  }
]
