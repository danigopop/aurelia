import type { Lesson } from '../types'
import { diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, box, col, path, svg, text } from './svg'

// AQA 7517 section 4.13 (systematic approach to problem solving): analysis, design, implementation, testing,
// evaluation. Examples use a theatre seat-booking system, the same kind of project as an NEA, so each stage maps onto
// the coursework write-up.

const S1 = 'cs-sdlc-1', S2 = 'cs-sdlc-2', S3 = 'cs-sdlc-3', S4 = 'cs-sdlc-4', S5 = 'cs-sdlc-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const cyclePic = svg(660, 220, [
  box(250, 14, 160, 38, 'Analysis', { color: col.blue }),
  box(470, 80, 160, 38, 'Design', { color: col.purple }),
  box(390, 166, 160, 38, 'Implementation', { color: col.gold }),
  box(110, 166, 160, 38, 'Testing', { color: col.rose }),
  box(30, 80, 160, 38, 'Evaluation', { color: col.green }),
  arrow(410, 40, 500, 78, { color: col.faint }), arrow(540, 118, 500, 164, { color: col.faint }), arrow(390, 185, 272, 185, { color: col.faint }),
  arrow(150, 164, 120, 120, { color: col.faint }), arrow(130, 78, 248, 40, { color: col.faint }),
  lbl(330, 110, 'Iterative: evaluation and testing', undefined, 'middle', 10.5), lbl(330, 128, 'feed back into new analysis', undefined, 'middle', 10.5)
].join(''))

const prototypePic = svg(660, 150, [
  box(20, 50, 120, 44, 'Build prototype', { color: col.gold, size: 11 }), arrow(140, 72, 180, 72, { color: col.faint }),
  box(180, 50, 120, 44, 'User feedback', { color: col.blue, size: 11 }), arrow(300, 72, 340, 72, { color: col.faint }),
  box(340, 50, 120, 44, 'Refine', { color: col.purple, size: 11 }), arrow(460, 72, 500, 72, { color: col.faint }),
  box(500, 50, 140, 44, 'Final system', { color: col.green, size: 11 }),
  path('M 400 50 Q 250 0 80 50', { color: col.faint, dash: '4 3' }), lbl(240, 22, 'repeat until the user is satisfied', undefined, 'middle', 10),
  lbl(330, 130, 'Prototyping and agile development: requirements are clarified through working versions.', undefined, 'middle', 10)
].join(''))

export const csSdlcLessons: Lesson[] = [
  {
    id: 'l-cs-analysis', topicId: S1, subject: 'cs', title: 'Analysis: requirements, data and modelling', minutes: 30, mode: 'learn',
    intro: 'Analysis is where you find out exactly what the problem is before solving it. This lesson covers how requirements are gathered, how they are written so they can be tested, data modelling, and how prototyping and agile methods fit in. It also maps directly onto the Analysis section of the NEA.',
    blocks: [
      spec('Know that before a problem can be solved, it must be defined, the requirements of the system that solves the problem must be established and a data model created (4.13.1.1)', 'Know that requirements of system must be established by interaction with the intended users of the system', 'Know that the process of clarifying requirements may involve prototyping/agile approach', 'Know about data modelling and the use of entity relationship diagrams (or other data models)'),
      keyterms([['Requirement', 'Something the system must do (functional) or a quality it must have (non-functional).'], ['Stakeholder', 'Anyone with an interest in the system: users, client, staff.'], ['Data model', 'A description of the data the system stores and how it is related, e.g. an E-R diagram.'], ['Prototype', 'An early, partial version built to clarify requirements.']]),
      prior(['What does an E-R diagram show?', 'Entities and the relationships between them'], ['Give one way to find out what users want', 'Interview / questionnaire / observation']),
      diagram(cyclePic, 'The stages of a systematic approach. In practice it is a cycle.'),
      h('Gathering requirements'),
      table(['Method', 'Strength', 'Weakness'], [['Interview', 'Detailed, can follow up answers', 'Time-consuming, few people'], ['Questionnaire', 'Reaches many users quickly; easy to analyse', 'No follow-up; low response; shallow answers'], ['Observation of the current system', 'Shows what really happens, including workarounds', 'People may act differently when watched'], ['Examining documents', 'Shows exact data currently stored and used', 'May be out of date']]),
      p('**Why interaction with users matters:** developers think in terms of code; users know the real problem. A booking system that works perfectly but does not let box office staff mark wheelchair spaces has failed. Requirements must come from the people who will use the system, and be confirmed with them.'),
      h('Writing requirements'),
      p('Good requirements are **specific and measurable**, so testing can later prove each one is met. "The system should be fast" cannot be tested; "the seating plan loads in under 2 seconds with 500 seats" can. Number each requirement so it can be referred to in design, testing and evaluation.'),
      ex('Example 1', 'Rewrite "users can book seats easily" as testable requirements for a theatre booking system.', ['Identify the actions: choose a performance, select seats, pay, receive confirmation', 'Make each measurable'], '1. A customer can select up to 8 seats on an interactive seating plan. 2. Seats already sold are shown as unavailable and cannot be selected. 3. A confirmation email with a booking reference is sent within 1 minute of payment.'),
      tryIt(mcq('lpanal-1', S1, 1, 'Which requirement is testable?', ['The login page rejects a password shorter than 8 characters', 'The system is user-friendly', 'The system is secure', 'Pages load quickly'], 'Specific and measurable.')),
      h('Data modelling and prototyping'),
      p('The data model (often an E-R diagram leading to normalised tables) is created in analysis because almost every requirement depends on what data exists. For a booking system: Customer, Performance, Seat, Booking, with a Booking linking one Customer to one Performance and many Seats.'),
      diagram(prototypePic, 'Prototypes let users react to something concrete.'),
      p('**Why prototype:** users often cannot describe what they want until they see it. A quick mock-up of the seating plan screen may reveal requirements nobody mentioned (showing seat prices, restricted views). In an **agile** approach the system is built in short iterations, each delivering working features and getting feedback, so requirements can change during development.'),
      watch('In the NEA, the Analysis section earns most marks for a thorough, numbered list of specific objectives that came from real research with an identified user, plus a data model.'),
      exercise('Exercise A · Analysis', [
        q('Give two methods of gathering requirements and one advantage of each.', 'e.g. interview (detail, follow-up); questionnaire (many users, quick)'),
        q('Why must requirements be measurable?', 'So testing and evaluation can show objectively whether each one has been met'),
        q('Explain the purpose of a data model in analysis.', 'Defines what data is stored and how it is related, so the system can be designed around it'),
        q('Explain how prototyping helps clarify requirements.', 'Users see and try an early version, giving feedback that reveals missing or misunderstood requirements', undefined, 'P'),
        q('Distinguish functional from non-functional requirements with an example of each.', 'Functional: what it does (books seats). Non-functional: qualities (loads in under 2 s; accessible)', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Explain why it is important to involve the intended users when establishing the requirements of a system. [2]', 2, ['Users know the problem / what the system needs to do (B1)', 'Reduces risk of building a system that does not meet their needs / costly changes later (B1)']),
      link('PMT\'s AQA CS 4.13 notes on the systematic approach are on the Notes tab.')
    ],
    summary: ['Define the problem; establish requirements with users', 'Interviews, questionnaires, observation, documents', 'Requirements must be specific and measurable', 'Data model (E-R diagram) created in analysis', 'Prototyping / agile clarifies requirements'],
    checks: [mcq('lc-panal-1', S1, 1, 'Requirements should be established by…', ['interaction with the intended users', 'the programmer alone', 'copying another system', 'testing'], 'Spec wording.')],
    quiz: [
      mcq('lq-panal-1', S1, 1, 'An E-R diagram is an example of…', ['a data model', 'a test plan', 'a prototype', 'an evaluation'], 'Data modelling.'),
      mcq('lq-panal-2', S1, 2, 'An advantage of a questionnaire is that it…', ['reaches many users quickly', 'allows follow-up questions', 'shows what users really do', 'always gets detailed answers'], 'Breadth.'),
      short('lq-panal-3', S1, 2, 'Explain what is meant by an agile approach.', ['System developed in short iterations, each producing working software (B1)', 'User feedback after each lets requirements change (B1)'], 'Agile.', 2)
    ]
  },
  {
    id: 'l-cs-design', topicId: S2, subject: 'cs', title: 'Design: algorithms, data structures and interfaces', minutes: 30, mode: 'learn',
    intro: 'Design decides how the solution will work before any code is written. This lesson covers what a design should contain (data structures, algorithms, modular structure, interface and file or database design) and why designing first saves time.',
    blocks: [
      spec('Know that the design of a solution to a problem may involve: data structures, algorithms, modular structure, the human user interface (4.13.1.2)', 'Know that the design should be iterative, that is, it may be modified in the light of prototyping'),
      keyterms([['Modular design', 'Breaking the system into separate, self-contained components with clear interfaces.'], ['Hierarchy chart', 'A diagram showing how a problem is decomposed into modules.'], ['Pseudocode', 'Language-independent description of an algorithm.'], ['Wireframe', 'A sketch of a screen layout showing elements, without final styling.']]),
      prior(['What is decomposition?', 'Breaking a problem into smaller sub-problems'], ['Give an advantage of subroutines', 'Reuse, easier testing, team working']),
      h('What a design contains'),
      table(['Element', 'What it shows', 'Booking system example'], [['Data structures', 'How data is held in memory and stored', 'Seats as a 2D array of rows × columns; database tables from the normalised E-R model'], ['Algorithms', 'Key processing in pseudocode or flowcharts', 'Find the best block of n adjacent free seats'], ['Modular structure', 'Decomposition into modules and how they communicate', 'Hierarchy chart: Accounts, Booking, Payment, Reports'], ['User interface', 'Screen layouts, navigation, validation rules', 'Wireframes of seat picker and checkout']]),
      p('**Why design before coding:** finding a flaw on paper costs minutes; finding it after a thousand lines of code costs days. A clear modular design also lets several people work in parallel, and each module can be tested on its own.'),
      ex('Example 1', 'Write pseudocode to find the first block of n adjacent free seats in a row.', ['Scan the row keeping a count of consecutive free seats', 'Reset the count when a sold seat is met', 'Return the start position when the count reaches n'], 'count ← 0; FOR i ← 0 TO len(row) − 1: IF row[i] = FREE THEN count ← count + 1 ELSE count ← 0 ENDIF; IF count = n THEN RETURN i − n + 1 ENDIF ENDFOR; RETURN −1'),
      tryIt(mcq('lpdes-1', S2, 1, 'A hierarchy chart is mainly used to show…', ['modular structure', 'test data', 'screen colours', 'requirements'], 'Decomposition.')),
      p('**Iterative design:** the spec stresses that design is not done once. Feedback from prototypes changes it, and the final write-up should show how and why it changed.'),
      mistake('Design is not just screen mock-ups. Examiners and the NEA mark scheme expect algorithms and data structures for the complex parts, not only interface drawings.'),
      exercise('Exercise B · Design', [
        q('List four things a design may include.', 'Data structures, algorithms, modular structure, user interface'),
        q('Give two advantages of modular design.', 'Modules can be developed/tested independently; reuse; team working; easier maintenance'),
        q('Why is it cheaper to fix errors at the design stage?', 'Less work to change a plan than rewrite and retest code'),
        q('Suggest a suitable data structure for a theatre seating plan and justify it.', '2D array (rows × seats): direct indexed access to any seat; matches the physical layout', undefined, 'P')
      ]),
      h('Exam question'),
      exam('State three aspects of a solution that should be considered during the design stage. [3]', 3, ['Any three: data structures; algorithms; modular structure; user interface; file/database design (B1 each)']),
      link('PMT\'s AQA CS 4.13 notes on the systematic approach are on the Notes tab.')
    ],
    summary: ['Design covers data structures, algorithms, modules, interface', 'Hierarchy charts show decomposition', 'Pseudocode/flowcharts for key algorithms', 'Design first: cheaper to fix on paper', 'Iterative: modified by prototype feedback'],
    checks: [mcq('lc-pdes-1', S2, 2, 'Design is described by the spec as iterative because…', ['it may be modified in the light of prototyping', 'it is done after testing only', 'it never changes', 'it repeats the code'], 'Spec wording.')],
    quiz: [
      mcq('lq-pdes-1', S2, 1, 'Which is NOT normally part of the design stage?', ['Running the final acceptance test', 'Choosing data structures', 'Writing pseudocode', 'Drawing interface wireframes'], 'Testing comes later.'),
      mcq('lq-pdes-2', S2, 2, 'A benefit of designing algorithms in pseudocode is that…', ['it is independent of any programming language', 'it runs faster', 'it needs no testing', 'it replaces analysis'], 'Language-independent.'),
      short('lq-pdes-3', S2, 2, 'Explain one advantage of a modular structure for a large project.', ['Modules can be written/tested separately (B1)', 'by different programmers in parallel / reused / easier to maintain (B1)'], 'Modularity.', 2)
    ]
  },
  {
    id: 'l-cs-implementation', topicId: S3, subject: 'cs', title: 'Implementation: turning the design into code', minutes: 25, mode: 'learn',
    intro: 'Implementation is writing the code from the design. This short lesson covers what good implementation looks like (modular, readable, robust), how it relates to iteration, and what the NEA technical solution section rewards.',
    blocks: [
      spec('Know that the models and algorithms need to be implemented in the form of data structures and code (instructions) that a computer can understand (4.13.1.3)'),
      keyterms([['Implementation', 'Coding the data structures and algorithms from the design.'], ['Defensive programming', 'Writing code that anticipates invalid input and failures.'], ['Version control', 'Tracking changes to code over time (e.g. git).']]),
      prior(['Give an example of validation', 'Range check, type check, presence check, format check']),
      p('**What good implementation looks like.** Code follows the modular design with meaningful identifiers, uses subroutines with parameters and local variables rather than globals, validates input, handles exceptions (e.g. a payment service not responding), and is commented where the reasoning is not obvious. It is built and tested incrementally rather than all at once.'),
      table(['Practice', 'Why it helps'], [['Meaningful names', 'Code explains itself; easier to maintain'], ['Subroutines with parameters', 'Each part testable on its own; reusable'], ['Input validation', 'Bad data rejected before it causes errors'], ['Exception handling', 'The program fails gracefully instead of crashing'], ['Incremental building with version control', 'Each step can be tested; mistakes can be rolled back']]),
      ex('Example 1', 'A booking function crashes if two customers try to book the last seat at the same moment. Suggest how implementation should prevent this.', ['Problem: both read the seat as free, then both write a booking', 'Use a database transaction / lock, or a unique constraint on (performance, seat)'], 'The second booking fails cleanly and the customer is told the seat has just been taken'),
      tryIt(mcq('lpimp-1', S3, 1, 'Which practice makes code most maintainable?', ['Meaningful identifier names', 'Single-letter variable names', 'Using global variables everywhere', 'Removing all comments'], 'Readable.')),
      watch('In the NEA technical solution, marks depend on the complexity of the techniques used and on code quality (modularity, naming, exception handling, defensive design). Explain in comments why complex parts work.'),
      exercise('Exercise C · Implementation', [
        q('Give three features of well-written code.', 'Meaningful names; modular subroutines; comments; validation; exception handling'),
        q('Why is code built incrementally?', 'Each part can be tested as it is added, so errors are found early and located easily'),
        q('Explain why local variables are preferred to global variables.', 'Reduce side effects and unexpected interactions; subroutines independent and reusable', undefined, 'P')
      ]),
      h('Exam question'),
      exam('Describe two programming practices that make a program easier to maintain. [4]', 4, ['Practice, e.g. meaningful identifiers (B1) with reason: code easier to understand (B1)', 'Practice, e.g. modular subroutines / comments / indentation (B1) with reason (B1)']),
      link('PMT\'s AQA CS 4.13 notes on the systematic approach are on the Notes tab.')
    ],
    summary: ['Implement the design as data structures and code', 'Modular, readable, meaningful names', 'Validation and exception handling', 'Build and test incrementally', 'Version control to track and roll back'],
    checks: [mcq('lc-pimp-1', S3, 1, 'Exception handling allows a program to…', ['fail gracefully instead of crashing', 'run faster', 'skip testing', 'avoid compiling'], 'Robustness.')],
    quiz: [
      mcq('lq-pimp-1', S3, 2, 'Why use a unique constraint on (performance, seat) in a booking database?', ['To stop the same seat being booked twice', 'To speed up loading', 'To store prices', 'To hash passwords'], 'Integrity.'),
      short('lq-pimp-2', S3, 2, 'Explain why a program should validate user input.', ['Prevents invalid/unexpected data being processed (B1)', 'Avoids errors/crashes or incorrect results (B1)'], 'Validation.', 2)
    ]
  },
  {
    id: 'l-cs-testing', topicId: S4, subject: 'cs', title: 'Testing: test data, test plans and acceptance testing', minutes: 35, mode: 'learn',
    intro: 'Testing shows that the system works and meets its requirements. This lesson covers normal, boundary and erroneous test data, writing a test plan, the different levels of testing (unit, integration, system), and acceptance testing with the user.',
    blocks: [
      spec('Be aware that the implementation must be tested for the presence of errors, using selected test data covering normal (typical), boundary (extreme) and erroneous data (4.13.1.4)', 'Know that acceptance testing is testing by the intended user(s) of the system'),
      keyterms([['Normal data', 'Typical, valid data the system should accept.'], ['Boundary data', 'Values at the edge of the valid range (and just either side).'], ['Erroneous data', 'Invalid data the system should reject.'], ['Acceptance testing', 'Testing by the intended users to confirm the system meets their requirements.']]),
      prior(['A field accepts 1 to 8 tickets: give a boundary value', '1 or 8 (and 0, 9 just outside)']),
      h('Choosing test data'),
      table(['Type', 'Tickets field (valid 1 to 8)', 'Expected result'], [['Normal', '3', 'Accepted'], ['Boundary (valid edge)', '1 and 8', 'Accepted'], ['Boundary (just invalid)', '0 and 9', 'Rejected with message'], ['Erroneous', '"three", −2, blank', 'Rejected with message']]),
      p('**Why boundaries matter so much:** off-by-one errors (using < instead of ≤) are among the most common bugs, and they only show at the edges. A test with 3 tickets passes whether the check is `n < 8` or `n <= 8`; only testing 8 reveals the difference.'),
      tryIt(mcq('lptest-1', S4, 1, 'For an age field accepting 16 to 19, which is boundary data?', ['19', '17', '"seventeen"', '−5'], 'Edge of the valid range.')),
      h('A test plan'),
      table(['Test', 'Purpose (requirement)', 'Data', 'Expected', 'Actual'], [['1', 'Req 1: select up to 8 seats', 'Select 8 seats', '8 seats held', '(filled in when run)'], ['2', 'Req 1', 'Try to select a 9th seat', 'Message "maximum 8 seats"', ''], ['3', 'Req 2: sold seats unavailable', 'Click a sold seat', 'No change; seat greyed', '']]),
      p('Each test is linked to a numbered requirement, so every requirement is tested. The actual result column, with screenshots or a video as evidence, shows whether it passed; a failure leads to a fix and a retest.'),
      h('Levels of testing'),
      table(['Level', 'What is tested'], [['Unit', 'Individual subroutines/modules in isolation'], ['Integration', 'Modules working together, e.g. booking and payment'], ['System', 'The whole system against the requirements'], ['Acceptance', 'By the intended users, in realistic conditions, to confirm it meets their needs']]),
      ex('Example 1', 'Why might a system pass all of the developer\'s tests but fail acceptance testing?', ['Developer tests check the code does what the developer understood', 'Users may need something different, or find the interface confusing'], 'Acceptance testing checks the requirements are the right ones and are met from the user\'s point of view'),
      mistake('"Extreme" data does not mean very large silly values. In AQA terms, extreme = boundary: the largest and smallest valid values.'),
      exercise('Exercise D · Testing', [
        q('A password must be 8 to 20 characters. Give boundary test data.', '8 and 20 characters (accepted); 7 and 21 (rejected)'),
        q('Give an example of erroneous data for a date-of-birth field.', '"31/02/2007", "hello", a future date'),
        q('Who carries out acceptance testing?', 'The intended users of the system'),
        q('Explain why each test in a test plan should reference a requirement.', 'Shows every requirement has been tested; makes evaluation against objectives possible', undefined, 'P')
      ]),
      h('Exam question'),
      exam('A program accepts an integer mark from 0 to 100. Give one example each of normal, boundary and erroneous test data, with the expected outcome. [3]', 3, ['Normal, e.g. 56, accepted (B1)', 'Boundary, e.g. 0 or 100 accepted (or −1/101 rejected) (B1)', 'Erroneous, e.g. "abc" or 150, rejected with error (B1)']),
      link('PMT\'s AQA CS 4.13 notes on the systematic approach are on the Notes tab.')
    ],
    summary: ['Normal, boundary (extreme) and erroneous data', 'Test both sides of each boundary', 'Test plan: test, purpose/requirement, data, expected, actual', 'Unit, integration, system, acceptance', 'Acceptance testing: by the intended users'],
    checks: [mcq('lc-ptest-1', S4, 2, 'Acceptance testing is carried out by…', ['the intended users', 'the compiler', 'the programmer only', 'an automated unit test'], 'Spec definition.')],
    quiz: [
      mcq('lq-ptest-1', S4, 1, 'Entering "abc" in a numeric field is…', ['erroneous data', 'normal data', 'boundary data', 'acceptance data'], 'Invalid type.'),
      mcq('lq-ptest-2', S4, 2, 'Which test data is most likely to reveal an off-by-one error?', ['Boundary data', 'Normal data', 'Random text', 'No data'], 'Edges.'),
      short('lq-ptest-3', S4, 2, 'Distinguish between system testing and acceptance testing.', ['System testing: whole system tested against requirements, usually by developers (B1)', 'Acceptance testing: by the intended users to confirm it meets their needs (B1)'], 'Levels.', 2)
    ]
  },
  {
    id: 'l-cs-evaluation', topicId: S5, subject: 'cs', title: 'Evaluation: judging the solution against its requirements', minutes: 25, mode: 'learn',
    intro: 'Evaluation judges how well the finished system solves the original problem. This lesson covers the criteria to evaluate against, using user feedback, and how to write realistic improvements, the skills needed for the final section of the NEA.',
    blocks: [
      spec('Know the criteria for evaluating a computer system (4.13.1.5)', 'Evaluation: measure the solution against the requirements; effectiveness, usability, maintainability, efficiency'),
      keyterms([['Effectiveness', 'How well the system meets its requirements and solves the problem.'], ['Usability', 'How easy it is for the intended users to use.'], ['Maintainability', 'How easily it can be corrected, adapted and extended.'], ['Independent feedback', 'Comments from the real user, not the developer.']]),
      prior(['Why were requirements written to be measurable?', 'So they can be checked objectively in evaluation']),
      table(['Criterion', 'Question to answer', 'Evidence'], [['Meets requirements', 'Was each numbered objective fully, partly or not met?', 'Test results, screenshots'], ['Effectiveness', 'Does it actually solve the user\'s problem?', 'User feedback, comparison with old system'], ['Usability', 'Can the intended users use it easily?', 'Observation, feedback, accessibility checks'], ['Maintainability', 'Could another developer modify it?', 'Code structure, comments, documentation'], ['Efficiency/robustness', 'Is it fast and reliable enough?', 'Timings, behaviour with invalid input']]),
      p('**Why evaluate against the original requirements:** "it works well" is opinion; "objective 4 (confirmation within 1 minute) was met in all 20 test bookings, average 8 s" is evidence. The requirements written in analysis are the yardstick.'),
      ex('Example 1', 'Objective: "seating plan loads in under 2 s with 500 seats". Testing measured 3.1 s. Write the evaluation point.', ['State the result honestly with evidence', 'Explain the cause', 'Give a specific improvement'], 'Partly met: average 3.1 s. The plan is drawn seat by seat from 500 separate queries; fetching all seats in one query and caching the plan would reduce this.'),
      tryIt(mcq('lpeval-1', S5, 1, 'The strongest evidence that a system meets its user\'s needs is…', ['feedback from the intended user', 'the developer\'s opinion', 'the number of lines of code', 'the programming language used'], 'Independent feedback.')),
      mistake('Hiding unmet objectives. Honest, explained shortfalls with sensible improvements earn more credit than claiming everything is perfect.'),
      watch('NEA evaluation: discuss every objective, include and respond to genuine user feedback, and suggest realistic improvements explained with how you would implement them.'),
      exercise('Exercise E · Evaluation', [
        q('State four criteria for evaluating a system.', 'Meets requirements; effectiveness; usability; maintainability (also efficiency, robustness)'),
        q('Why is independent user feedback important?', 'The developer is biased and knows how the system is meant to be used; users reveal real problems'),
        q('A user says the checkout is confusing. Write an evaluation point with an improvement.', 'Usability not fully met: user unsure which step they were on; add a progress indicator and clearer button labels, then retest with the user', undefined, 'P')
      ]),
      h('Exam question'),
      exam('Explain why a system should be evaluated against the requirements established during analysis. [2]', 2, ['Requirements are measurable criteria agreed with the user (B1)', 'Gives an objective judgement of whether the problem has been solved (B1)']),
      stretch('Maintainability in practice', [p('A system that works today but that nobody else can understand is a liability. Clear modular structure, consistent naming, comments explaining why rather than what, automated tests and a short technical guide all make it cheaper to fix bugs and add features later, which is where most of the lifetime cost of software lies.')]),
      link('PMT\'s AQA CS 4.13 notes on the systematic approach are on the Notes tab.')
    ],
    summary: ['Evaluate against the numbered requirements', 'Effectiveness, usability, maintainability, efficiency', 'Use evidence: tests, timings, user feedback', 'Be honest about partly met objectives', 'Specific, realistic improvements'],
    checks: [mcq('lc-peval-1', S5, 2, 'Maintainability describes how easily a system can be…', ['corrected and extended', 'used by a beginner', 'run on old hardware', 'sold'], 'Changes later.')],
    quiz: [
      mcq('lq-peval-1', S5, 1, 'Usability is about…', ['how easy the system is for its users', 'how fast the code runs', 'how much it costs', 'how many modules it has'], 'Ease of use.'),
      short('lq-peval-2', S5, 2, 'Give two sources of evidence for an evaluation.', ['Test results / timings (B1)', 'Feedback from the intended users (B1)'], 'Evidence.', 2)
    ]
  }
]
