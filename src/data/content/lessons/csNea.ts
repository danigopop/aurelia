import type { Lesson } from '../types'
import { diagram, ex, exercise, h, keyterms, link, mcq, mistake, p, q, short, spec, table, tip, tryIt, watch } from './helpers'
import { box, col, svg, text } from './svg'

// AQA 7517 section 4.14: guidance for each part of the NEA write-up, using StageSeat (Django theatre booking) as the
// worked context. These pages explain what earns marks; they do not write the project. The AQA specification and
// teacher guidance are always the final authority on marking.

const N1 = 'cs-nea-1', N2 = 'cs-nea-2', N3 = 'cs-nea-3', N4 = 'cs-nea-4', N5 = 'cs-nea-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const marksPic = (() => {
  const parts: [string, number, string][] = [['Analysis', 9, col.blue], ['Design', 12, col.purple], ['Technical solution', 42, col.gold], ['Testing', 8, col.rose], ['Evaluation', 4, col.green]]
  const out: string[] = []
  let x = 20
  for (const [name, m, c] of parts) {
    const w = (m / 75) * 620
    out.push(`<rect x="${x}" y="40" width="${w}" height="46" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="1.5"/>`)
    out.push(lbl(x + w / 2, 68, String(m), c, 'middle', 12))
    out.push(lbl(x + w / 2, m < 10 ? 106 + (name === 'Evaluation' ? 16 : 0) : 106, name, c, 'middle', 10))
    x += w
  }
  out.push(lbl(20, 26, 'NEA: 75 marks, 20% of the A level', undefined, 'start', 11))
  out.push(lbl(20, 150, 'The technical solution is over half the marks; completeness (15) + techniques and coding style (27).', undefined, 'start', 10))
  return svg(660, 170, out.join(''))
})()

const objPic = svg(660, 140, [
  box(20, 30, 180, 44, 'Objective 4', { color: col.blue, size: 11 }), lbl(110, 92, 'written in Analysis', col.blue, 'middle', 10),
  box(240, 30, 180, 44, 'Tests 12 to 15', { color: col.rose, size: 11 }), lbl(330, 92, 'Testing evidence', col.rose, 'middle', 10),
  box(460, 30, 180, 44, 'Met / partly met', { color: col.green, size: 11 }), lbl(550, 92, 'Evaluation', col.green, 'middle', 10),
  `<line x1="200" y1="52" x2="240" y2="52" stroke="currentColor" stroke-width="1.6"/>`, `<line x1="420" y1="52" x2="460" y2="52" stroke="currentColor" stroke-width="1.6"/>`,
  lbl(330, 128, 'One numbered objective is traced through the whole write-up.', undefined, 'middle', 10.5)
].join(''))

export const csNeaLessons: Lesson[] = [
  {
    id: 'l-cs-nea-analysis', topicId: N1, subject: 'cs', title: 'NEA Analysis: what earns the 9 marks', minutes: 25, mode: 'learn',
    intro: 'The Analysis section shows you understand the problem fully before solving it. This page explains what moderators look for, with StageSeat as the context, and gives a checklist to compare your write-up against.',
    blocks: [
      spec('Analysis (9 marks): problem identified and researched; third party / end user identified and consulted; specific, measurable objectives covering all required functionality; appropriate modelling of the problem (4.14.3.1)'),
      keyterms([['End user / third party', 'A real person the system is for, whose needs are researched and who gives feedback.'], ['SMART objectives', 'Specific, measurable, achievable, relevant objectives that testing can check.'], ['Modelling', 'Diagrams such as E-R diagrams, data flow diagrams or a model of the problem domain.']]),
      diagram(marksPic, 'How the 75 NEA marks are distributed.'),
      h('What the top band needs'),
      table(['Element', 'What good looks like for StageSeat'], [
        ['Problem statement', 'Why small theatre companies struggle with manual booking: double-bookings, tracking sales, custom seat layouts'],
        ['Research', 'Interview notes or questionnaire from a real company contact; look at existing systems and what they lack'],
        ['Objectives', 'A numbered list, grouped by area (accounts, productions, seating, booking, reports), each one testable'],
        ['Modelling', 'E-R diagram (Company, Production, Performance, Seat, Booking, Customer); maybe a data flow diagram of booking'],
        ['Scope and limitations', 'What is out of scope (real payments are simulated) and why']]),
      ex('Example: weak and strong objectives', 'Improve "the system should handle seating well".', ['Ask: what exactly, for whom, and how would I test it?', 'Split into several measurable objectives'], '"4.1 An admin can create a seating layout of up to 30 rows × 40 seats. 4.2 Sold seats appear unavailable and cannot be selected. 4.3 The system suggests the best block of n adjacent seats in one row."'),
      tryIt(mcq('lpnea1-1', N1, 1, 'Which is the best NEA objective?', ['A customer cannot book more than 10 tickets per performance', 'The site should be easy to use', 'The booking system should be good', 'The code should be efficient'], 'Specific and testable.')),
      diagram(objPic, 'Numbered objectives link Analysis, Testing and Evaluation.'),
      mistake('Objectives that are too vague or too few. Objectives define what "complete" means for the technical solution\'s completeness marks, so missing detail here costs marks later.'),
      watch('Keep evidence of real interaction with your end user (dated notes, emails, questionnaire results). Moderators reward genuine research over invented requirements.'),
      exercise('Self-check · Analysis', [
        q('Does every objective have a number and a way to test it?', 'If not, rewrite it so a test can show it is met'),
        q('Does the research come from a real third party?', 'Include their responses and how they shaped the objectives'),
        q('Is there a data model consistent with your later database design?', 'The E-R diagram should match the tables in Design')
      ]),
      link('The AQA specification section 4.14 and your teacher\'s guidance are the final authority. The Atlas tutor can review your draft objectives.')
    ],
    summary: ['9 marks: problem, research, objectives, modelling', 'Real end user consulted, with evidence', 'Numbered, specific, measurable objectives', 'E-R diagram / other models', 'Objectives drive testing and evaluation'],
    checks: [mcq('lc-pnea1-1', N1, 1, 'NEA objectives should be…', ['specific and measurable', 'short and general', 'written after testing', 'optional'], 'Testable.')],
    quiz: [
      mcq('lq-pnea1-1', N1, 1, 'How many marks is the Analysis worth?', ['9', '12', '42', '4'], 'Out of 75.'),
      short('lq-pnea1-2', N1, 2, 'Explain why objectives must be measurable.', ['So testing can show whether each is met (B1)', 'And the evaluation can judge the outcome objectively (B1)'], 'Traceability.', 2)
    ]
  },
  {
    id: 'l-cs-nea-design', topicId: N2, subject: 'cs', title: 'NEA Documented design: what earns the 12 marks', minutes: 25, mode: 'learn',
    intro: 'The Design section should let a competent programmer understand how the solution works. This page explains what to include and how to show the complex parts clearly, with StageSeat examples.',
    blocks: [
      spec('Documented design (12 marks): a high-level overview; algorithms for the complex parts; data structures and database design; HCI design; how the design addresses the objectives (4.14.3.2)'),
      keyterms([['High-level overview', 'How the system fits together: components, how they communicate (e.g. Django models, views, templates).'], ['Key algorithm', 'An algorithm that is complex or central, described in pseudocode or a flowchart.'], ['Database design', 'Normalised tables with keys, and the SQL/ORM queries that use them.']]),
      table(['Element', 'StageSeat example'], [
        ['System overview', 'Diagram of browser ↔ Django (URLs → views → models/templates) ↔ database'],
        ['Database design', 'Tables in 3NF with primary/foreign keys; explain the Booking–Seat link table'],
        ['Key algorithms', 'Finding n adjacent free seats; preventing double booking; revenue reports'],
        ['Class design', 'Model classes and their relationships; any inheritance used'],
        ['Interface design', 'Wireframes of the seat picker and checkout; navigation map'],
        ['Security and validation', 'Password hashing, access control per company, input validation rules']]),
      p('**Why algorithms matter most:** a moderator judges the complexity of your solution partly from the design. If the adjacent-seat search or a recursive layout builder is only visible in the code, its quality is harder to credit. Pseudocode with a short explanation of why it works shows the thinking.'),
      tryIt(mcq('lpnea2-1', N2, 1, 'Which belongs in the documented design?', ['Pseudocode for the adjacent-seat search', 'Test screenshots', 'User feedback on the final system', 'The final evaluation'], 'Design, not testing.')),
      tip('Design can evolve. If the implementation changed the design (it usually does), update the design or add a short note explaining the change: that shows iterative development.'),
      mistake('A design that is only screenshots of the finished interface. It must explain how the system works internally.'),
      exercise('Self-check · Design', [
        q('Could another programmer rebuild the key parts from your design alone?', 'If not, add algorithms and data structure detail'),
        q('Are your tables normalised, with keys shown?', 'Show 3NF and justify any denormalisation'),
        q('Does each major objective have a design element that addresses it?', 'Cross-reference objectives by number')
      ]),
      link('The AQA specification section 4.14 and your teacher\'s guidance are the final authority. The Atlas tutor can review design drafts.')
    ],
    summary: ['12 marks: overview, algorithms, data, HCI', 'Pseudocode for complex algorithms', 'Normalised database design with keys', 'Class/model design and relationships', 'Note how design changed during development'],
    checks: [mcq('lc-pnea2-1', N2, 1, 'How many marks is Documented design worth?', ['12', '9', '42', '8'], 'Out of 75.')],
    quiz: [
      short('lq-pnea2-1', N2, 2, 'Explain why key algorithms should be included in the design.', ['Shows how complex parts work / the thinking behind them (B1)', 'Helps the moderator credit complexity and a programmer understand the solution (B1)'], 'Algorithms.', 2)
    ]
  },
  {
    id: 'l-cs-nea-technical', topicId: N3, subject: 'cs', title: 'NEA Technical solution: completeness, techniques and coding style', minutes: 35, mode: 'learn',
    intro: 'The technical solution is 42 of the 75 marks. This page explains the two parts (completeness, and techniques with coding style), what makes a technique "complex" in AQA\'s terms, and how StageSeat\'s features can demonstrate them.',
    blocks: [
      spec('Technical solution (42 marks): completeness of solution (15) and techniques used / coding style (27). Higher marks need a complex solution showing techniques from AQA\'s highest group, with excellent coding style (4.14.3.3)'),
      keyterms([['Completeness', 'How fully the solution meets the objectives set in the Analysis.'], ['Technical skill groups', 'AQA lists example techniques by group A (most complex), B and C.'], ['Coding style', 'Modularity, naming, defensive programming, exception handling, self-documenting code.']]),
      h('Techniques'),
      table(['Group A examples (complex)', 'How StageSeat could show it'], [
        ['Complex data model: several interlinked tables', 'Company, Production, Performance, Seat, Booking with foreign keys'],
        ['Cross-table parameterised SQL / complex queries', 'Revenue per production across bookings and performances; available seats per performance'],
        ['Complex user-defined algorithms', 'Best adjacent seat block search; an optimisation over the layout'],
        ['Complex OOP: inheritance, polymorphism, composition', 'Custom model/view class hierarchies with overridden methods'],
        ['Server-side scripting handling requests and responses', 'Django views processing forms and returning pages/JSON'],
        ['Advanced data structures', 'Graphs/trees or hash tables used meaningfully, e.g. a seat graph for adjacency']]),
      p('**Why "you wrote it" matters:** frameworks do a lot for you. Credit goes to code you wrote and can explain. A Django model that the framework turns into SQL automatically shows less than a query you designed, or an algorithm you devised. Make your own complex parts easy to find and well commented.'),
      tryIt(mcq('lpnea3-1', N3, 2, 'Which is most likely to count as a complex technique?', ['A user-written algorithm to find the best block of adjacent free seats', 'Printing a welcome message', 'Using a framework\'s default login page', 'A single-table query with no parameters'], 'Your own complex algorithm.')),
      h('Coding style'),
      table(['Excellent style', 'Why'], [['Well-designed modules / classes with clear responsibilities', 'Low coupling, high cohesion: easy to test and change'], ['Meaningful identifiers and consistent style', 'Code explains itself'], ['Defensive programming and exception handling', 'Bad input and failures handled gracefully'], ['Parameters and return values, minimal globals', 'Subroutines independent and reusable'], ['Comments explaining why, not just what', 'Shows understanding of the complex parts'], ['Constants instead of magic numbers', 'Readability and safe changes']]),
      mistake('Leaving completeness to the end. Completeness is judged against your objectives, so an unfinished core feature (e.g. booking cannot complete) costs heavily. Get the core path working end to end first, then extend.'),
      watch('Include a short guide in the write-up pointing the moderator to where each complex technique lives in the code (file and function names).'),
      exercise('Self-check · Technical solution', [
        q('List the three techniques in your code you are proudest of and where they are.', 'Make these easy to find and comment why they work'),
        q('Which objectives are not yet met?', 'Prioritise the core features first'),
        q('Do you handle invalid input and failures everywhere a user can enter data?', 'Add validation and exception handling')
      ]),
      link('The AQA specification section 4.14 (including the technical skills table) and your teacher\'s guidance are the final authority. The Atlas tutor can review code with you.')
    ],
    summary: ['42 marks: completeness 15 + techniques and style 27', 'Complex (group A) techniques for top marks', 'Your own algorithms and queries count most', 'Excellent style: modular, named, defensive, commented', 'Finish the core path first'],
    checks: [mcq('lc-pnea3-1', N3, 1, 'Completeness is judged against…', ['the objectives set in the Analysis', 'the number of lines of code', 'the number of screens', 'the language used'], 'Objectives.')],
    quiz: [
      mcq('lq-pnea3-1', N3, 1, 'How many marks is the technical solution worth?', ['42', '12', '9', '75'], 'Over half.'),
      short('lq-pnea3-2', N3, 2, 'Give two features of excellent coding style.', ['Any two: modular with clear responsibilities; meaningful names (B1)', 'defensive programming / exception handling / minimal globals / useful comments (B1)'], 'Style.', 2)
    ]
  },
  {
    id: 'l-cs-nea-testing', topicId: N4, subject: 'cs', title: 'NEA Testing: evidence that earns the 8 marks', minutes: 20, mode: 'learn',
    intro: 'The Testing section must show clear evidence that the solution works, linked to your objectives. This page explains what to test, how to present evidence, and the most common reasons marks are lost.',
    blocks: [
      spec('Testing (8 marks): clear evidence, e.g. annotated screenshots or video, that the system has been thoroughly tested, covering normal, boundary and erroneous data, and that tests are cross-referenced to the objectives (4.14.3.5)'),
      keyterms([['Test plan', 'Table of tests: number, objective, description, data, expected, actual, evidence.'], ['Evidence', 'Annotated screenshots or a video with timestamps for each test.']]),
      table(['Test', 'Objective', 'Data', 'Expected', 'Evidence'], [['12', '4.2', 'Click a sold seat', 'Seat not selected; greyed', 'Screenshot 12, video 03:15'], ['13', '5.1', 'Book 10 tickets (limit 10)', 'Accepted (boundary)', 'Screenshot 13'], ['14', '5.1', 'Book 11 tickets', 'Rejected with message', 'Screenshot 14'], ['15', '5.3', 'Two users book the last seat at once', 'Second user told it is taken', 'Video 04:02']]),
      p('**Why cross-referencing matters:** it shows every objective was tested, so the moderator can see coverage at a glance. Boundary and erroneous tests show robustness, which is where many projects are thin.'),
      tryIt(mcq('lpnea4-1', N4, 1, 'Which is the strongest testing evidence?', ['An annotated screenshot linked to a numbered objective', 'A sentence saying "it worked"', 'The source code', 'A list of features'], 'Visible, cross-referenced.')),
      mistake('Only testing the happy path. Include boundary and erroneous data for every input, and failure cases (no seats left, invalid login).'),
      watch('A video is efficient for many tests: list each test with its timestamp in the table so the moderator can jump straight to it.'),
      exercise('Self-check · Testing', [
        q('Does every objective have at least one test?', 'Cross-reference by number'),
        q('Is there boundary and erroneous data for each validated input?', 'Add tests at and just beyond each limit'),
        q('Is each piece of evidence clearly annotated?', 'Label what the screenshot shows and the result')
      ]),
      link('The AQA specification section 4.14 and your teacher\'s guidance are the final authority.')
    ],
    summary: ['8 marks: thorough, evidenced, cross-referenced', 'Normal, boundary, erroneous data', 'Test plan linked to objective numbers', 'Annotated screenshots or timestamped video', 'Test failure cases, not just the happy path'],
    checks: [mcq('lc-pnea4-1', N4, 1, 'Tests should be cross-referenced to…', ['the objectives', 'the code line numbers only', 'the evaluation', 'other students\' projects'], 'Coverage.')],
    quiz: [
      short('lq-pnea4-1', N4, 2, 'Give two features of good NEA testing evidence.', ['Annotated screenshots / timestamped video (B1)', 'Cross-referenced to objectives and covering normal, boundary, erroneous data (B1)'], 'Evidence.', 2)
    ]
  },
  {
    id: 'l-cs-nea-evaluation', topicId: N5, subject: 'cs', title: 'NEA Evaluation: what earns the 4 marks', minutes: 15, mode: 'learn',
    intro: 'The Evaluation is short but easy to under-do. This page explains the three things it needs: a judgement on every objective, genuine end-user feedback, and realistic improvements.',
    blocks: [
      spec('Evaluation (4 marks): full consideration of how well the outcome meets all of its requirements; independent end-user feedback obtained and discussed; how the outcome could be improved if the problem were revisited (4.14.3.6)'),
      keyterms([['Independent feedback', 'Comments from your real end user, not from you.'], ['Improvement', 'A specific, realistic change, with how it would be done.']]),
      table(['Objective', 'Met?', 'Evidence', 'Comment'], [['4.3 Suggest best adjacent block', 'Fully', 'Tests 16 to 18', 'Works for any row length; could consider seats across an aisle'], ['6.2 Revenue report per production', 'Partly', 'Test 22', 'Totals correct; no date filter yet: add a date range form']]),
      p('**Why honesty scores:** "partly met, because…, and I would…" shows understanding. Claiming everything is perfect, when tests show otherwise, does not.'),
      tryIt(mcq('lpnea5-1', N5, 1, 'Which is required in the NEA evaluation?', ['Independent end-user feedback, discussed', 'A new set of objectives', 'The full source code', 'A comparison with other students'], 'Spec requirement.')),
      mistake('Pasting user feedback without responding to it. Discuss each point: agree or disagree, and say what you would change.'),
      exercise('Self-check · Evaluation', [
        q('Is every objective judged, with evidence?', 'Go through the full numbered list'),
        q('Is the user feedback genuine and discussed?', 'Quote it and respond to each point'),
        q('Are improvements specific and realistic?', 'Say what you would change and how')
      ]),
      link('The AQA specification section 4.14 and your teacher\'s guidance are the final authority.')
    ],
    summary: ['4 marks: every objective judged', 'Independent end-user feedback, discussed', 'Honest about partly met objectives', 'Specific, realistic improvements', 'Link back to testing evidence'],
    checks: [mcq('lc-pnea5-1', N5, 1, 'How many marks is the Evaluation worth?', ['4', '8', '9', '12'], 'Out of 75.')],
    quiz: [
      short('lq-pnea5-1', N5, 2, 'State the three things the NEA evaluation must include.', ['How well each requirement/objective was met (B1)', 'Independent end-user feedback discussed, and improvements if revisited (B1)'], 'Spec.', 2)
    ]
  }
]
