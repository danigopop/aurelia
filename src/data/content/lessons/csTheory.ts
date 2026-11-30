import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7517 section 4.4 (theory of computation): abstraction and automation, finite state machines, sets and regular
// expressions, BNF and syntax diagrams, the limits of computation, Turing machines. Big-O is l-cs-bigo.
// Every FSM, regex and Turing machine trace shown was produced by running a simulation in Python.

const T1 = 'cs-theory-1', T2 = 'cs-theory-2', T3 = 'cs-theory-3', T4 = 'cs-theory-4', T6 = 'cs-theory-6', T7 = 'cs-theory-7'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const state = (x: number, y: number, s: string, accept = false, c: string = col.blue) =>
  `<circle cx="${x}" cy="${y}" r="24" style="fill:var(--panel)" stroke="${c}" stroke-width="1.6"/>` + (accept ? `<circle cx="${x}" cy="${y}" r="19" fill="none" stroke="${c}" stroke-width="1.3"/>` : '') + text(x, y + 4, s, { size: 12, weight: 600 })
const loop = (x: number, y: number, label: string, up = true) => {
  const s = up ? -1 : 1
  return path(`M ${x - 10} ${y + s * 22} C ${x - 30} ${y + s * 70} ${x + 30} ${y + s * 70} ${x + 10} ${y + s * 22}`, { color: col.faint }) +
    `<polygon points="${x + 10},${y + s * 22} ${x + 18},${y + s * 32} ${x + 6},${y + s * 34}" fill="currentColor"/>` + lbl(x, y + s * 64 + (up ? 0 : 8), label, col.gold, 'middle', 10.5)
}
const curved = (x1: number, x2: number, y: number, bend: number, label: string) => {
  const mx = (x1 + x2) / 2, d = `M ${x1} ${y + (bend < 0 ? -10 : 10)} Q ${mx} ${y + bend * 2} ${x2} ${y + (bend < 0 ? -10 : 10)}`
  const dir = Math.sign(x2 - x1), tx = x2, ty = y + (bend < 0 ? -10 : 10)
  return path(d, { color: col.faint }) + `<polygon points="${tx},${ty} ${tx - dir * 10},${ty + (bend < 0 ? -6 : 6) - 2} ${tx - dir * 4},${ty + (bend < 0 ? -10 : 10)}" fill="currentColor"/>` + lbl(mx, bend < 0 ? y + bend - 16 : y + bend + 20, label, col.gold, 'middle', 10.5)
}

const abstractionPic = svg(660, 200, [
  box(20, 30, 190, 150, '', { color: col.blue }), lbl(115, 52, 'Real problem', col.blue, 'middle', 12),
  lbl(36, 80, 'London Underground: real', undefined, 'start', 10), lbl(36, 96, 'distances, curves, depths,', undefined, 'start', 10), lbl(36, 112, 'street layout, tunnels', undefined, 'start', 10),
  arrow(214, 105, 268, 105, { color: col.gold }), lbl(241, 96, 'remove', col.gold, 'middle', 9.5), lbl(241, 124, 'detail', col.gold, 'middle', 9.5),
  box(272, 30, 170, 150, '', { color: col.purple }), lbl(357, 52, 'Abstraction', col.purple, 'middle', 12),
  lbl(288, 80, 'Tube map: only stations', undefined, 'start', 10), lbl(288, 96, 'and connections kept', undefined, 'start', 10), lbl(288, 112, '(a graph)', undefined, 'start', 10),
  arrow(446, 105, 500, 105, { color: col.gold }), lbl(473, 96, 'automate', col.gold, 'middle', 9.5),
  box(504, 30, 140, 150, '', { color: col.green }), lbl(574, 52, 'Automation', col.green, 'middle', 12),
  lbl(518, 80, 'Route planner runs', undefined, 'start', 10), lbl(518, 96, 'Dijkstra on the graph', undefined, 'start', 10), lbl(518, 112, 'to find a journey', undefined, 'start', 10)
].join(''))

const parityFSM = svg(660, 190, [
  arrow(40, 95, 106, 95), lbl(44, 86, 'start', undefined, 'start', 10),
  state(130, 95, 'S0', true), state(330, 95, 'S1'),
  curved(152, 308, 85, -30, '1'), curved(308, 152, 105, 30, '1'),
  loop(130, 95, '0', true), loop(330, 95, '0', true),
  lbl(420, 50, 'Accepts binary strings with an', undefined, 'start', 11), lbl(420, 66, 'even number of 1s', col.gold, 'start', 11),
  lbl(420, 98, 'Double ring = accepting state', undefined, 'start', 10),
  lbl(420, 122, '1101: S0→S1→S0→S0→S1  reject', col.rose, 'start', 10.5),
  lbl(420, 142, '1001: S0→S1→S1→S1→S0  accept', col.green, 'start', 10.5)
].join(''))

const mealyFSM = svg(660, 190, [
  arrow(40, 95, 106, 95), lbl(44, 86, 'start', undefined, 'start', 10),
  state(130, 95, 'A'), state(330, 95, 'B'),
  curved(152, 308, 85, -30, '1 / 0'), curved(308, 152, 105, 30, '0 / 0'),
  loop(130, 95, '0 / 0', true), loop(330, 95, '1 / 1', true),
  lbl(420, 50, 'Mealy machine: outputs 1 when', undefined, 'start', 11), lbl(420, 66, 'it reads a 1 straight after a 1', col.gold, 'start', 11),
  lbl(420, 98, 'Label input / output on each arrow', undefined, 'start', 10),
  lbl(420, 126, 'In:  0 1 1 0 1 1 1', undefined, 'start', 10.5), lbl(420, 146, 'Out: 0 0 1 0 0 1 1', col.green, 'start', 10.5)
].join(''))

const venn = svg(660, 190, [
  `<circle cx="150" cy="100" r="70" fill="${col.blue}" fill-opacity=".14" stroke="${col.blue}" stroke-width="1.5"/>`,
  `<circle cx="240" cy="100" r="70" fill="${col.purple}" fill-opacity=".14" stroke="${col.purple}" stroke-width="1.5"/>`,
  lbl(110, 28, 'A', col.blue, 'middle', 13), lbl(280, 28, 'B', col.purple, 'middle', 13),
  lbl(120, 96, '1', undefined, 'middle', 12), lbl(120, 118, '2', undefined, 'middle', 12),
  lbl(195, 96, '3', undefined, 'middle', 12), lbl(195, 118, '4', undefined, 'middle', 12), lbl(270, 106, '5', undefined, 'middle', 12),
  lbl(360, 40, 'A = {1, 2, 3, 4},  B = {3, 4, 5}', undefined, 'start', 11),
  lbl(360, 70, 'A ∪ B = {1, 2, 3, 4, 5}   union', col.gold, 'start', 10.5),
  lbl(360, 92, 'A ∩ B = {3, 4}   intersection', col.gold, 'start', 10.5),
  lbl(360, 114, 'A \\ B = {1, 2}   difference', col.gold, 'start', 10.5),
  lbl(360, 136, '|A × B| = 4 × 3 = 12 ordered pairs', col.gold, 'start', 10.5),
  lbl(360, 160, '{3, 4} ⊂ A   proper subset', col.gold, 'start', 10.5)
].join(''))

const syntaxPic = svg(660, 240, [
  lbl(20, 24, 'Syntax diagrams for <integer> and <identifier>', col.gold, 'start', 11.5),
  lbl(20, 66, 'integer', undefined, 'start', 10.5), line(80, 62, 120, 62), arrow(120, 62, 150, 62),
  box(150, 48, 70, 28, 'digit', { color: col.blue, size: 10.5 }), line(220, 62, 300, 62), arrow(300, 62, 330, 62),
  path('M 250 62 Q 250 92 230 92 L 140 92 Q 120 92 120 62', { color: col.faint }), arrow(170, 92, 160, 92),
  lbl(185, 108, 'repeat', undefined, 'middle', 9.5),
  lbl(20, 156, 'identifier', undefined, 'start', 10.5), line(86, 152, 110, 152), arrow(110, 152, 130, 152),
  box(130, 138, 64, 28, 'letter', { color: col.purple, size: 10.5 }), line(194, 152, 400, 152), arrow(400, 152, 430, 152),
  path('M 370 152 Q 370 184 350 184 L 330 184', { color: col.faint }), path('M 270 184 L 250 184 Q 230 184 230 152', { color: col.faint }),
  path('M 370 152 Q 370 216 350 216 L 330 216', { color: col.faint }), path('M 270 216 L 250 216 Q 230 216 230 152', { color: col.faint }),
  box(270, 172, 60, 24, 'letter', { color: col.purple, size: 10 }), box(270, 204, 60, 24, 'digit', { color: col.blue, size: 10 }),
  arrow(350, 184, 334, 184), arrow(350, 216, 334, 216),
  lbl(300, 144, 'loop back for more letters or digits', undefined, 'middle', 9.5),
  lbl(450, 62, '<integer> ::= <digit> | <digit><integer>', undefined, 'start', 10),
  lbl(450, 140, '<identifier> ::= <letter>', undefined, 'start', 10), lbl(450, 156, '  | <identifier><letter>', undefined, 'start', 10), lbl(450, 172, '  | <identifier><digit>', undefined, 'start', 10)
].join(''))

const haltingPic = svg(660, 200, [
  box(30, 60, 160, 80, '', { color: col.blue }), lbl(110, 90, 'H(P, I)', col.blue, 'middle', 12), lbl(110, 110, 'claims to decide:', undefined, 'middle', 10), lbl(110, 124, 'does P halt on I?', undefined, 'middle', 10),
  arrow(194, 100, 250, 100),
  box(250, 40, 200, 120, '', { color: col.rose }), lbl(350, 62, 'Q(P)', col.rose, 'middle', 12),
  lbl(262, 88, 'if H(P, P) says "halts":', undefined, 'start', 10), lbl(276, 104, 'loop forever', col.rose, 'start', 10),
  lbl(262, 126, 'else:', undefined, 'start', 10), lbl(276, 142, 'halt', col.green, 'start', 10),
  lbl(480, 60, 'Now run Q(Q):', col.gold, 'start', 11),
  lbl(480, 86, 'If Q(Q) halts, H said', undefined, 'start', 10), lbl(480, 100, '"halts", so Q loops. ✗', undefined, 'start', 10),
  lbl(480, 126, 'If Q(Q) loops, H said', undefined, 'start', 10), lbl(480, 140, '"loops", so Q halts. ✗', undefined, 'start', 10),
  lbl(480, 172, 'So H cannot exist.', col.gold, 'start', 11)
].join(''))

const tmPic = (() => {
  const cells = ['□', '1', '0', '1', '1', '□', '□']
  const out: string[] = [lbl(330, 20, 'Turing machine adding 1 to binary 1011', col.gold, 'middle', 11.5)]
  cells.forEach((c, i) => out.push(`<rect x="${150 + i * 50}" y="40" width="50" height="40" style="fill:var(--panel)" stroke="currentColor" stroke-opacity=".6"/>` + text(175 + i * 50, 66, c, { size: 14, weight: 600 })))
  out.push(lbl(145, 66, '…', undefined, 'end', 14), lbl(505, 66, '…', undefined, 'start', 14))
  out.push(arrow(225, 120, 225, 86, { color: col.rose }), lbl(225, 138, 'read/write head', col.rose, 'middle', 10), lbl(225, 154, 'state S0', col.rose, 'middle', 10))
  out.push(lbl(330, 186, 'Infinite tape, a head that reads, writes and moves one cell, and a finite set of states.', undefined, 'middle', 10.5))
  out.push(lbl(430, 116, 'S0: move right to the end', undefined, 'start', 10), lbl(430, 132, 'S1: carry back leftwards', undefined, 'start', 10), lbl(430, 148, 'SH: halt', undefined, 'start', 10))
  return svg(660, 196, out.join(''))
})()

export const csTheoryLessons: Lesson[] = [
  {
    id: 'l-cs-abstraction', topicId: T1, subject: 'cs', title: 'Abstraction, decomposition and automation', minutes: 35, mode: 'revise',
    intro: 'Computational thinking starts with stripping a problem down to what matters (abstraction), breaking it into parts (decomposition), and then turning the model into an algorithm that a computer carries out (automation). This lesson defines every type of abstraction AQA names, with an example of each.',
    blocks: [
      spec('Be able to develop solutions to simple logic problems; be able to check solutions to simple logic problems (4.4.1.1)', 'Understand the term algorithm; be able to express the solution to a simple problem as an algorithm using pseudo-code, with the standard constructs: sequence, assignment, selection, iteration (4.4.1.2, 4.4.1.3)', 'Be familiar with the concept of abstraction: representational abstraction, abstraction by generalisation or categorisation, information hiding, procedural abstraction, functional abstraction, data abstraction, problem abstraction/reduction, decomposition, composition, automation (4.4.1.4 to 4.4.1.13)'),
      keyterms([['Algorithm', 'A sequence of steps that can be followed to complete a task and that always terminates.'], ['Abstraction', 'Removing unnecessary detail to focus on what matters for the problem.'], ['Decomposition', 'Breaking a problem into a number of sub-problems, each of which accomplishes an identifiable task.'], ['Composition', 'Combining procedures or data objects to build a compound solution.'], ['Automation', 'Putting models (abstractions of real-world objects) into action to solve problems: creating algorithms, implementing them in code, and executing them.']]),
      prior(['Three programming constructs', 'Sequence, selection, iteration'], ['What is a subroutine?', 'A named block of code that performs a task'], ['What does a graph represent in a map?', 'Locations (vertices) and connections (edges)']),
      h('Skill 1: algorithms'),
      p('An algorithm must be precise (no ambiguity), finite (it always terminates) and effective (each step can actually be done). Sequence, assignment, selection and iteration are enough to express any algorithm. Checking a solution means tracing it on test cases, including edge cases, to show it gives the right result.'),
      h('Skill 2: the types of abstraction'),
      diagram(abstractionPic, 'Abstraction keeps only what the problem needs; automation puts the model to work.'),
      table(['Type', 'Meaning', 'Example'], [
        ['Representational abstraction', 'A representation arrived at by removing unnecessary details', 'A tube map: only stations and connections, not distances or geography'],
        ['Generalisation / categorisation', 'Grouping by common characteristics into a hierarchy ("is a kind of")', 'Cat and dog are both mammals; in OOP, a Dog class inherits from Animal'],
        ['Information hiding', 'Hiding all details of an object that do not contribute to its essential characteristics', 'A class exposes public methods; its attributes are private'],
        ['Procedural abstraction', 'Using a procedure to carry out a sequence of steps for a computational pattern, ignoring the actual values', 'A procedure to calculate the area of any rectangle from length and width'],
        ['Functional abstraction', 'Going further: the particular computation method is hidden too; only input and output matter', 'Calling sorted(list) without knowing which sort algorithm it uses'],
        ['Data abstraction', 'Details of how data is represented are hidden; new types are built from existing ones', 'A stack ADT used through push/pop, whether it is an array or a linked list underneath'],
        ['Problem abstraction / reduction', 'Removing details until the problem is one that has already been solved', 'Seating guests so enemies are apart becomes graph colouring']
      ]),
      p('**Why procedural vs functional abstraction is a common exam question:** procedural abstraction hides the values (it works for any length and width) but you still know the steps. Functional abstraction hides the steps too: you only know what goes in and what comes out. Each is a further level of hiding.'),
      tryIt(mcq('lpabs-1', T1, 2, 'A stack used via push and pop, without knowing whether it is stored in an array, is an example of…', ['data abstraction', 'decomposition', 'representational abstraction', 'composition'], 'The representation of the data is hidden.')),
      h('Skill 3: decomposition, composition and automation'),
      p('**Decomposition** breaks a large problem into smaller sub-problems until each is simple enough to solve directly (a structure chart shows this top-down). **Composition** works the other way: combining procedures into compound procedures, or combining data objects into compound structures such as records or trees. **Automation** means building algorithms from the model, implementing them as code with suitable data structures, and running them.'),
      ex('Example 3.1', 'A theatre booking system is decomposed for its NEA. Give three sub-problems and one composition.',
        ['Sub-problems: display available seats; take a booking and payment details; email a confirmation', 'Each could be decomposed further: "take a booking" → validate seat, reserve seat, record customer', 'Composition: a Booking record built from a Customer, a list of Seat objects and a Performance'],
        'Decompose top-down; compose bottom-up'),
      tip('In exam answers, give a concrete example every time you name a type of abstraction. A definition alone usually earns only half the marks.'),
      exercise('Exercise A · Abstraction', [
        q('Explain how a satnav uses representational abstraction.', 'It models roads as a graph of junctions and roads with weights (distance/time), ignoring buildings and scenery'),
        q('Give an example of abstraction by generalisation.', 'E.g. Car, Bus and Lorry grouped as types of Vehicle (an inheritance hierarchy)'),
        q('Distinguish between procedural and functional abstraction.', 'Procedural hides the actual values used; functional also hides the method of computation, so only input and output are known', undefined, 'P'),
        q('Describe how problem reduction could be used to schedule exams so no student has two at once.', 'Model subjects as vertices and join two if a student takes both; schedule = graph colouring, where colours are time slots; use an existing colouring algorithm', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain what is meant by information hiding, with an example. [2]', 2,
        ['Hiding details of an object that do not contribute to its essential characteristics / are not needed to use it (B1)', 'Example, e.g. private attributes accessed only through public methods (B1)']),
      exam('Explain the difference between decomposition and composition. [2]', 2,
        ['Decomposition: breaking a problem into sub-problems that each accomplish an identifiable task (B1)', 'Composition: combining procedures / data objects to form a compound solution or structure (B1)']),
      stretch('Abstraction layers in computers', [p('Your Python code is an abstraction over bytecode, which is an abstraction over machine code, which hides the logic gates, which hide the transistors. Each layer lets programmers ignore the detail below. Pick one layer and describe what detail it hides and what would go wrong if the layer leaked (for example floating-point rounding errors showing through in Python).')]),
      link('PMT\'s AQA CS 4.4 notes on abstraction and automation are on the Notes tab.')
    ],
    summary: ['Algorithm: precise, finite steps that always terminate', 'Representational, generalisation, information hiding, procedural, functional, data, problem reduction', 'Decomposition: break down; composition: build up', 'Automation: model → algorithm → code → execute'],
    checks: [mcq('lc-pabs-1', T1, 1, 'A tube map is an example of…', ['representational abstraction', 'functional abstraction', 'composition', 'automation'], 'Unnecessary detail removed.')],
    quiz: [
      mcq('lq-pabs-1', T1, 1, 'Breaking a problem into smaller sub-problems is…', ['decomposition', 'composition', 'abstraction', 'automation'], 'Top-down design.'),
      mcq('lq-pabs-2', T1, 2, 'Calling a library sort without knowing its algorithm is…', ['functional abstraction', 'procedural abstraction', 'information hiding only', 'problem reduction'], 'Only input/output known.'),
      mcq('lq-pabs-3', T1, 2, 'Reducing a scheduling problem to graph colouring is…', ['problem abstraction / reduction', 'decomposition', 'data abstraction', 'generalisation'], 'Reduce to a solved problem.'),
      mcq('lq-pabs-4', T1, 2, 'Grouping classes in an inheritance hierarchy is abstraction by…', ['generalisation', 'information hiding', 'composition', 'automation'], '"Is a kind of".'),
      short('lq-pabs-5', T1, 2, 'Define automation.', ['Putting models into action to solve problems', 'Creating algorithms, implementing them in code and executing them'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-fsm', topicId: T2, subject: 'cs', title: 'Finite state machines, with and without output', minutes: 35, mode: 'revise',
    intro: 'A finite state machine has a fixed set of states and moves between them on each input symbol. FSMs without output decide whether a string is accepted; Mealy machines produce an output on each transition. You need to draw and read state transition diagrams and tables and trace inputs.',
    blocks: [
      spec('Be able to draw and interpret simple state transition diagrams and state transition tables for FSMs with no output and with output (Mealy machines only) (4.4.2.1)'),
      keyterms([['State', 'A condition the machine can be in; it "remembers" only which state it is in.'], ['Transition', 'A move from one state to another, triggered by an input symbol.'], ['Start state', 'Shown by an arrow from nowhere.'], ['Accepting (goal) state', 'Shown by a double circle; the string is accepted if the machine ends here.'], ['Mealy machine', 'An FSM whose output is determined by the current state and the input, written input / output on each transition.']]),
      prior(['What does a regular expression describe?', 'A set of strings (a language)'], ['Binary 1101 has how many 1s?', '3'], ['What is a table with rows of state and input?', 'A state transition table']),
      h('Skill 1: FSMs without output'),
      diagram(parityFSM, 'An FSM that accepts binary strings containing an even number of 1s.'),
      p('Start in the start state, follow one arrow per input symbol, and look at where you end. If that state is accepting, the string is accepted; otherwise it is rejected. The machine has no memory except its current state, which is why S0 here means "even so far" and S1 means "odd so far".'),
      table(['Current state', 'Input 0', 'Input 1'], [['S0 (accepting)', 'S0', 'S1'], ['S1', 'S1', 'S0']]),
      ex('Example 1.1', 'Trace 1101 and 1001 through the parity FSM.',
        ['1101: S0 -1→ S1 -1→ S0 -0→ S0 -1→ S1. Ends in S1: rejected (three 1s)', '1001: S0 -1→ S1 -0→ S1 -0→ S1 -1→ S0. Ends in S0: accepted (two 1s)'],
        '1101 rejected, 1001 accepted'),
      mistake('Acceptance depends only on the final state, not on whether you passed through an accepting state along the way.'),
      tryIt(mcq('lpfsm-1', T2, 1, 'Using the parity FSM, which string is accepted?', ['0110', '0111', '1', '1011'], 'Two 1s.')),
      h('Skill 2: Mealy machines'),
      diagram(mealyFSM, 'Each arrow is labelled input / output.'),
      p('A Mealy machine has no accepting states. Instead each transition produces an output symbol, so an input string is translated into an output string of the same length. Uses include traffic-light controllers, vending machines, and the logic of sequential circuits.'),
      table(['Current state', 'Input', 'Next state', 'Output'], [['A', '0', 'A', '0'], ['A', '1', 'B', '0'], ['B', '0', 'A', '0'], ['B', '1', 'B', '1']]),
      ex('Example 2.1', 'Trace the input 0110111 through the Mealy machine.',
        ['A -0/0→ A -1/0→ B -1/1→ B -0/0→ A -1/0→ B -1/1→ B -1/1→ B', 'Read off the outputs in order'],
        'Output 0010011'),
      p('**Why this works:** state B means "the last symbol was 1". A 1 arriving while in B means two 1s in a row, so the output is 1. The state stores exactly the one piece of history the task needs.'),
      h('Skill 3: designing an FSM'),
      ex('Example 3.1', 'Design an FSM over {a, b} that accepts strings ending in "ab".',
        ['States: S0 (no progress), S1 (just read a), S2 (just read ab, accepting)', 'S0: a → S1, b → S0', 'S1: a → S1 (still ends in a), b → S2', 'S2: a → S1, b → S0'],
        'Three states, S2 accepting'),
      tip('Design by asking: "what is the least I need to remember about the input so far?" Each distinct answer is a state. Then fill in every input from every state; a complete FSM has exactly one arrow per symbol out of each state.'),
      exercise('Exercise B · FSMs', [
        q('Trace 0011 through the parity FSM and state whether it is accepted.', 'S0 S0 S0 S1 S0: accepted'),
        q('Trace 1110 through the Mealy machine.', 'Output 0110'),
        q('Draw the state transition table for the "ends in ab" FSM.', 'S0: a→S1, b→S0; S1: a→S1, b→S2; S2: a→S1, b→S0', undefined, 'P'),
        q('Design an FSM over {0, 1} accepting strings whose length is a multiple of 3.', 'Three states counting length mod 3; both 0 and 1 move S0→S1→S2→S0; S0 accepting (start)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how a finite state machine determines whether an input string is accepted. [2]', 2,
        ['Starting in the start state, each input symbol causes a transition to the next state (B1)', 'The string is accepted if the machine is in an accepting state after the last symbol (B1)']),
      exam('State one difference between an FSM with output (Mealy machine) and an FSM without output. [1]', 1,
        ['Mealy machine produces an output on each transition / has no accepting states; FSM without output just accepts or rejects (B1)']),
      stretch('What FSMs cannot do', [p('No FSM can accept exactly the strings aⁿbⁿ (n a\'s followed by the same number of b\'s), for every n. With k states, after reading k + 1 a\'s the machine must have revisited a state (pigeonhole principle), so it cannot tell two different counts apart. This is why we need context-free grammars (BNF) and, ultimately, Turing machines.')]),
      link('PMT\'s AQA CS 4.4 notes on finite state machines are on the Notes tab.')
    ],
    summary: ['States, transitions, start arrow, double circle = accepting', 'Accepted if the final state is accepting', 'Mealy: input / output on each arrow; output depends on state and input', 'State transition tables list next state (and output) for each state and input'],
    checks: [mcq('lc-pfsm-1', T2, 1, 'An accepting state is drawn as…', ['a double circle', 'a square', 'a dashed circle', 'an arrow from nowhere'], 'Double ring.')],
    quiz: [
      mcq('lq-pfsm-1', T2, 2, 'The parity FSM on input 1101 ends in…', ['S1 (reject)', 'S0 (accept)', 'S2', 'no state'], 'Three 1s.'),
      mcq('lq-pfsm-2', T2, 2, 'The Mealy machine output for 0110111 is…', ['0010011', '0110111', '0011011', '1001100'], 'Output 1 on a 1 after a 1.'),
      mcq('lq-pfsm-3', T2, 1, 'In a Mealy machine, the output depends on…', ['the current state and the input', 'the state only', 'the input only', 'the previous output'], 'Label input / output.'),
      mcq('lq-pfsm-4', T2, 2, 'A string is accepted by an FSM if…', ['the machine ends in an accepting state', 'it passes through an accepting state', 'it is shorter than the number of states', 'it contains no 0s'], 'Only the final state counts.'),
      short('lq-pfsm-5', T2, 2, 'Give two uses of finite state machines.', ['E.g. traffic lights / vending machines / lexical analysis in a compiler', 'Validating input / regular expression matching / network protocols'], 'Two uses.', 2)
    ]
  },

  {
    id: 'l-cs-sets-regex', topicId: T3, subject: 'cs', title: 'Sets, regular expressions and regular languages', minutes: 40, mode: 'revise',
    intro: 'Sets are unordered collections of distinct values. This lesson covers set notation and comprehension, finite, infinite and countable sets, cardinality, Cartesian products, subsets and set operations; then regular expressions with the metacharacters * + ? | ( ), and how regular expressions, FSMs and regular languages describe exactly the same languages.',
    blocks: [
      spec('Be familiar with the concept of a set and the notations for specifying a set, including set comprehension; know that the empty set {} is the set with no elements; be familiar with compact representation of a set; finite and infinite sets, countably infinite sets, cardinality, Cartesian product; subset, proper subset, countable set; membership, union, intersection, difference (4.4.2.2)', 'Know that a regular expression is a way of describing a set and that regular expressions allow particular types of languages to be described in a convenient shorthand notation; be able to form and use simple regular expressions for string manipulation and matching; be able to describe the relationship between regular expressions and FSMs (4.4.2.3)', 'A language is called regular if it can be represented by a regular expression; be able to describe the relationship between regular expressions and FSMs (4.4.2.4)'),
      keyterms([['Set', 'An unordered collection of values in which each value occurs at most once.'], ['Cardinality |A|', 'The number of elements in a finite set.'], ['Countably infinite', 'An infinite set whose elements can be counted off against the natural numbers.'], ['Cartesian product A × B', 'The set of all ordered pairs (a, b) with a ∈ A and b ∈ B.'], ['Regular language', 'A language that can be described by a regular expression (equivalently, accepted by an FSM).']]),
      prior(['Does {1, 2, 2} have 3 elements?', 'No: sets have no duplicates, so it is {1, 2}'], ['ℕ in AQA includes 0?', 'Yes: ℕ = {0, 1, 2, …}'], ['What does an FSM accept?', 'A set of strings']),
      h('Skill 1: set notation and operations'),
      diagram(venn, 'A Venn diagram for two sets and the main operations.'),
      table(['Notation', 'Meaning', 'Example'], [
        ['x ∈ A', 'x is a member of A', '3 ∈ {1, 2, 3}'], ['A ∪ B', 'Union: in A or B (or both)', '{1, 2} ∪ {2, 3} = {1, 2, 3}'],
        ['A ∩ B', 'Intersection: in both', '{1, 2} ∩ {2, 3} = {2}'], ['A \\ B (or A − B)', 'Difference: in A but not B', '{1, 2} \\ {2, 3} = {1}'],
        ['A ⊆ B', 'Subset: every element of A is in B (A may equal B)', '{1, 2} ⊆ {1, 2}'], ['A ⊂ B', 'Proper subset: subset and A ≠ B', '{1} ⊂ {1, 2}'],
        ['{}  or  ∅', 'The empty set', '{} ⊆ every set']
      ]),
      h('Skill 2: set comprehension'),
      p('Set comprehension describes a set by a rule: { x | x ∈ ℕ ∧ x < 5 } reads "the set of x such that x is a natural number and x is less than 5", which is {0, 1, 2, 3, 4}. The part before | is the form of each element; after | are the conditions.'),
      ex('Example 2.1', 'List the elements of { 2x | x ∈ ℕ ∧ x ≤ 4 }.',
        ['x takes the values 0, 1, 2, 3, 4', 'Each element is 2x'],
        '{0, 2, 4, 6, 8}'),
      p('Compact representation: { 0ⁿ1ⁿ | n ≥ 1 } means {01, 0011, 000111, …}, strings of n zeros followed by n ones.'),
      h('Skill 3: sizes of sets'),
      table(['Kind', 'Meaning', 'Example'], [
        ['Finite', 'Has a natural-number cardinality', '{a, b, c}, |A| = 3'],
        ['Countably infinite', 'Infinite, but can be listed 1st, 2nd, 3rd, … to match ℕ', 'ℕ, ℤ, ℚ'],
        ['Uncountable (not countable)', 'Infinite and cannot be listed', 'ℝ, the real numbers']
      ]),
      p('**Why ℤ is countable even though it goes both ways:** list it as 0, 1, −1, 2, −2, 3, −3, … Every integer appears at a definite position, so it can be matched with ℕ. Countable means "can be listed", not "finite". ℝ cannot be listed in this way: any list misses some real number (Cantor\'s diagonal argument).'),
      ex('Example 3.1: Cartesian product', 'A = {1, 2, 3, 4}, B = {3, 4, 5}. Find |A × B| and list the pairs whose first element is 1.',
        ['|A × B| = |A| × |B| = 4 × 3 = 12', 'Pairs starting with 1: (1, 3), (1, 4), (1, 5)'],
        '12; (1, 3), (1, 4), (1, 5)'),
      tryIt(num('lpset-1', T3, 1, '|{a, b} × {x, y, z}| = ?', 6, 0, '2 × 3.')),
      h('Skill 4: regular expressions'),
      table(['Metacharacter', 'Meaning', 'Example', 'Matches'], [
        ['*', 'Zero or more of the preceding element', 'ab*', 'a, ab, abb, …'], ['+', 'One or more of the preceding element', 'ab+', 'ab, abb, … (not a)'],
        ['?', 'Zero or one of the preceding element', 'ab?', 'a, ab'], ['|', 'Alternation (or)', 'a|b', 'a, b'], ['( )', 'Groups elements', '(ab)+', 'ab, abab, …']
      ]),
      code(`import re
for s in ["ad", "abd", "acbd", "abbbd", "abc", "bd"]:
    print(s, bool(re.fullmatch("a(b|c)*d", s)))
# ad True, abd True, acbd True, abbbd True, abc False, bd False`, 'Testing a regular expression in Python'),
      ex('Example 4.1', 'Which of 11, 101, 10001, 1, 0110 match 10*1?',
        ['1, then any number of 0s (including none), then 1', '11 ✓ (no zeros), 101 ✓, 10001 ✓', '1 ✗ (needs a second 1), 0110 ✗ (starts with 0)'],
        '11, 101, 10001'),
      ex('Example 4.2: writing a regex', 'Write a regular expression for binary strings that start with 1 and end with 0.',
        ['Start with 1, then anything (0|1)*, then 0'],
        '1(0|1)*0'),
      mistake('* and + apply only to the single element just before them unless you use brackets. ab* is a then any number of b; (ab)* is any number of ab pairs.'),
      h('Skill 5: regular languages and FSMs'),
      p('Every regular expression can be converted into an FSM that accepts exactly the same strings, and every FSM can be converted into a regular expression. So "describable by a regex", "accepted by an FSM" and "regular language" all mean the same thing. For example, a(b|c)*d is an FSM: S0 -a→ S1; S1 loops on b and c; S1 -d→ S2 (accepting).'),
      p('**Why some languages are not regular:** an FSM can only remember which of its finitely many states it is in. Languages like {0ⁿ1ⁿ} or balanced brackets need an unbounded count, so no regex or FSM can describe them. They need a context-free grammar.'),
      exercise('Exercise C · Sets and regular expressions', [
        q('A = {2, 4, 6, 8}, B = {4, 8, 12}. Find A ∩ B, A ∪ B, B \\ A.', '{4, 8}; {2, 4, 6, 8, 12}; {12}'),
        q('Which strings match (ab)+c? : ab, abab, ababc, abc, c, aab?', 'ab, abab, ababc, abc'),
        q('Write a regular expression for strings of a\'s and b\'s containing exactly one b.', 'a*ba*', undefined, 'P'),
        q('Draw an FSM equivalent to 10*1.', 'S0 -1→ S1; S1 loops on 0; S1 -1→ S2 (accepting); any other input goes to a reject state', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why the set of integers ℤ is countably infinite but the set of real numbers is not countable. [2]', 2,
        ['ℤ can be listed / put into one-to-one correspondence with ℕ (e.g. 0, 1, −1, 2, −2, …) (B1)', 'The reals cannot be listed: any list misses some real number (B1)']),
      exam('Describe the set of strings matched by the regular expression a(b|c)*d. [2]', 2,
        ['Strings starting with a and ending with d (B1)', 'With any number (including zero) of b\'s and c\'s in any order in between (B1)']),
      stretch('Closure of regular languages', [p('If L₁ and L₂ are regular, so are L₁ ∪ L₂, L₁L₂ (concatenation) and L₁* (that is exactly what |, juxtaposition and * build). Less obviously, the complement and the intersection are also regular: swap accepting and non-accepting states in a complete FSM to get the complement. Use this to build an FSM for binary strings that do not contain 11.')]),
      link('PMT\'s AQA CS 4.4 notes on sets and regular expressions are on the Notes tab.')
    ],
    summary: ['Sets: unordered, no duplicates; ∈, ∪, ∩, \\, ⊆, ⊂', 'Comprehension: { form | conditions }', 'Countable = can be listed (ℕ, ℤ, ℚ); ℝ is not', '|A × B| = |A| × |B|', 'Regex * + ? | ( ); regular languages = regex = FSM'],
    checks: [mcq('lc-pset-1', T3, 2, 'Which matches ab+ ?', ['abb', 'a', 'b', 'ba'], 'a then one or more b.')],
    quiz: [
      mcq('lq-pset-1', T3, 1, '{1, 2, 3, 4} ∩ {3, 4, 5} =', ['{3, 4}', '{1, 2, 3, 4, 5}', '{1, 2}', '{5}'], 'In both.'),
      num('lq-pset-2', T3, 2, '|{1, 2, 3, 4} × {3, 4, 5}| = ?', 12, 0, '4 × 3.'),
      mcq('lq-pset-3', T3, 2, '10*1 matches…', ['10001', '1', '0110', '1010'], '1, any 0s, 1.'),
      mcq('lq-pset-4', T3, 2, 'A language is regular if…', ['it can be described by a regular expression', 'it is finite', 'it uses only 0 and 1', 'a Turing machine accepts it'], 'Equivalently, an FSM accepts it.'),
      short('lq-pset-5', T3, 3, 'Explain why {0ⁿ1ⁿ | n ≥ 1} is not a regular language.', ['Recognising it needs counting an unbounded number of 0s', 'An FSM has finitely many states so cannot remember arbitrarily large counts'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-bnf', topicId: T4, subject: 'cs', title: 'Context-free languages: BNF and syntax diagrams', minutes: 35, mode: 'revise',
    intro: 'Backus-Naur Form and syntax diagrams define the syntax of programming languages precisely. This lesson covers BNF notation including recursion, checking whether a string is valid, drawing equivalent syntax diagrams, and why BNF can describe languages that regular expressions cannot.',
    blocks: [
      spec('Be able to check language syntax by referring to BNF or syntax diagrams and formulate simple production rules; be able to explain why BNF can represent some languages that cannot be represented using regular expressions (4.4.2.5)'),
      keyterms([['BNF (Backus-Naur Form)', 'A notation of production rules that defines the syntax of a language.'], ['Production rule', 'Defines a non-terminal in terms of terminals and other non-terminals: <a> ::= …'], ['Terminal', 'An actual symbol of the language that cannot be broken down, e.g. 7 or +.'], ['Non-terminal', 'A named syntactic category in angle brackets, e.g. <digit>.'], ['Context-free language', 'A language that can be described by BNF (a context-free grammar).']]),
      prior(['Regular expression for one or more digits', '(0|1|…|9)+'], ['What does recursion mean?', 'Defined in terms of itself'], ['Is aⁿbⁿ regular?', 'No']),
      h('Skill 1: reading BNF'),
      code(`<digit>      ::= 0|1|2|3|4|5|6|7|8|9
<integer>    ::= <digit> | <digit><integer>
<signed>     ::= <integer> | +<integer> | -<integer>
<letter>     ::= a|b|c| ... |z
<identifier> ::= <letter> | <identifier><letter> | <identifier><digit>`),
      p('::= means "is defined as", | means "or", angle brackets mark non-terminals, and anything else is a terminal. **Why recursion is needed:** BNF has no repetition symbol like * in a regex. To allow an integer of any length, the rule refers to itself: an integer is a digit, or a digit followed by another integer.'),
      ex('Example 1.1', 'Using the rules above, is "x2y" a valid identifier? Is "2xy"?',
        ['"x2y": x is a <letter>, so an <identifier>; x2 is <identifier><digit>; x2y is <identifier><letter> ✓', '"2xy": every identifier rule ultimately starts with a <letter>; 2 is a digit, so it cannot start an identifier ✗'],
        'x2y valid; 2xy invalid'),
      ex('Example 1.2', 'Is −047 a valid <signed>? Show the derivation.',
        ['−<integer> with <integer> = 047', '047: <digit>(0) <integer>(47); 47: <digit>(4) <integer>(7); 7: <digit>'],
        'Valid'),
      tryIt(mcq('lpbnf-1', T4, 1, 'Using the rules above, which is a valid <identifier>?', ['ab12', '1ab', 'a_b', 'A1'], 'Only lower-case letters and digits, starting with a letter.')),
      h('Skill 2: syntax diagrams'),
      diagram(syntaxPic, 'Syntax diagrams show the same rules as paths you can follow.'),
      p('A syntax diagram is a railway track: follow any path from left to right, and the boxes you pass through spell out a valid string. Rectangles (or boxes with names) are non-terminals; rounded boxes or circles are terminals; loops back show repetition, replacing BNF recursion.'),
      h('Skill 3: writing production rules'),
      ex('Example 3.1', 'Write BNF for a UK-style time such as 9:05 or 23:59 (hours 0 to 23 with optional leading digit, minutes always two digits).',
        ['<time> ::= <hours>:<minutes>', '<hours> ::= <digit> | <d01><digit> | 2<d03>', '<d01> ::= 0|1    <d03> ::= 0|1|2|3', '<minutes> ::= <d05><digit>    <d05> ::= 0|1|2|3|4|5'],
        'Four rules plus helper digit sets'),
      tip('Build from the smallest pieces up: define single characters first, then combine them. Test your rules with a valid example and with something that should fail.'),
      h('Skill 4: why BNF is more powerful than regular expressions'),
      p('Some languages need to match up an unbounded number of things, like opening and closing brackets. The language {aⁿbⁿ | n ≥ 1} (ab, aabb, aaabbb, …) cannot be written as a regular expression, because an FSM cannot count arbitrarily high. In BNF it is one recursive rule:'),
      code(`<S> ::= ab | a<S>b`),
      p('**Why recursion gives the extra power:** each time the rule is applied, it adds one a on the left and one b on the right at the same time, so the counts always match. A regex can repeat things (a*b*) but has no way to tie the number of a\'s to the number of b\'s. This matched nesting is exactly what programming languages need for brackets, BEGIN … END blocks and nested IFs.'),
      mistake('Do not write <integer> ::= <digit>+ in BNF. BNF has no + or * metacharacters (some extended versions do, but AQA expects the recursive form).'),
      exercise('Exercise D · BNF', [
        q('Using the identifier rule, explain why "total" is valid.', 't is <letter> so <identifier>; then each further letter applies <identifier><letter>'),
        q('Write BNF for a binary number: one or more 0s and 1s.', '<bit> ::= 0|1; <binary> ::= <bit> | <bit><binary>'),
        q('Write BNF for balanced bracket strings such as (), (()), ()().', '<B> ::= () | (<B>) | <B><B>', undefined, 'P'),
        q('Explain why {aⁿbⁿ} cannot be described by a regular expression but can be by BNF.', 'Regex/FSM cannot count unboundedly; BNF recursion <S> ::= ab | a<S>b adds one a and one b each time', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A language is defined by:\n<word> ::= <letter> | <letter><word>\n<letter> ::= A | B | C\nState whether each of these is a valid <word>: (a) ABBA (b) AD (c) the empty string. [3]', 3,
        ['(a) Valid: each letter is A, B or C, built by <letter><word> (B1)', '(b) Invalid: D is not a <letter> (B1)', '(c) Invalid: the shortest <word> is one <letter> (B1)']),
      exam('Explain why BNF can be used to define languages that cannot be defined using regular expressions. [2]', 2,
        ['BNF allows recursive rules / nesting (B1)', 'So it can describe languages needing unbounded matching (e.g. aⁿbⁿ, balanced brackets) which regular expressions / FSMs cannot (B1)']),
      stretch('Parse trees', [p('A compiler checks syntax by building a parse tree from the BNF: the root is the start symbol, each internal node is a non-terminal expanded by one rule, and the leaves spell out the string. Draw the parse tree for 47 using <integer> ::= <digit> | <digit><integer>. If a string has two different parse trees, the grammar is ambiguous, which is a problem for compilers (think about 2 − 3 − 4).')]),
      link('PMT\'s AQA CS 4.4 notes on BNF and syntax diagrams are on the Notes tab.')
    ],
    summary: ['::= defined as, | or, <> non-terminal, others terminals', 'Repetition by recursion: <integer> ::= <digit> | <digit><integer>', 'Syntax diagrams: follow any path left to right', 'BNF describes context-free languages, e.g. aⁿbⁿ, balanced brackets, which regex cannot'],
    checks: [mcq('lc-pbnf-1', T4, 1, 'In BNF, ::= means…', ['is defined as', 'or', 'equals in value', 'is followed by'], 'A production rule.')],
    quiz: [
      mcq('lq-pbnf-1', T4, 1, 'In BNF, a non-terminal is written…', ['in angle brackets', 'in quotes', 'in capital letters', 'with a star'], '<digit>.'),
      mcq('lq-pbnf-2', T4, 2, 'Using <identifier> rules from the lesson, "x2y" is…', ['valid', 'invalid: has a digit', 'invalid: too long', 'invalid: ends in a letter'], 'Starts with a letter.'),
      mcq('lq-pbnf-3', T4, 2, 'Which BNF rule generates aⁿbⁿ?', ['<S> ::= ab | a<S>b', '<S> ::= a<S> | b', '<S> ::= ab | <S>ab', '<S> ::= a*b*'], 'Adds a and b together.'),
      mcq('lq-pbnf-4', T4, 2, 'BNF achieves repetition using…', ['recursion', 'the * symbol', 'loops', 'brackets'], 'Rules refer to themselves.'),
      short('lq-pbnf-5', T4, 2, 'State the difference between a terminal and a non-terminal.', ['Terminal: an actual symbol of the language that cannot be broken down', 'Non-terminal: a named category defined by a production rule'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-limits', topicId: T6, subject: 'cs', title: 'Limits of computation: tractability, heuristics and the Halting problem', minutes: 35, mode: 'revise',
    intro: 'Some problems are solvable but take impossibly long; some cannot be solved by any algorithm at all. This lesson covers tractable and intractable problems, heuristic methods, the existence of unsolvable problems, and the Halting problem with a proof outline.',
    blocks: [
      spec('Be aware that algorithmic complexity and hardware impose limits on what can be computed (4.4.4.1)', 'Know that algorithms may be classified as being either: tractable (problems that have a polynomial (or less) time solution) or intractable (problems that have no polynomial (or less) time solution); heuristic methods are often used when tackling intractable problems (4.4.4.2)', 'Be aware that some problems cannot be solved algorithmically (4.4.4.3)', 'Describe the Halting problem (but not prove it), that is the unsolvable problem of determining whether any program will eventually stop if given particular input; understand the significance of the Halting problem for computation (4.4.4.4)'),
      keyterms([['Tractable', 'Has an algorithm that runs in polynomial time (or better), e.g. O(n²).'], ['Intractable', 'Solvable, but no polynomial-time algorithm is known; e.g. O(2ⁿ), O(n!).'], ['Heuristic', 'An approach that finds a good-enough solution quickly, without guaranteeing the best one.'], ['Unsolvable (non-computable)', 'No algorithm can ever be written that solves every instance.'], ['Halting problem', 'Deciding, for any program and input, whether the program will eventually stop.']]),
      prior(['Big-O of merge sort', 'O(n log n)'], ['Growth of 2ⁿ when n increases by 1', 'It doubles'], ['10! = ?', '3 628 800']),
      h('Skill 1: tractable and intractable'),
      table(['Complexity', 'n = 10', 'n = 50', 'Class'], [['O(n²)', '100', '2500', 'Tractable'], ['O(n³)', '1000', '125 000', 'Tractable'], ['O(2ⁿ)', '1024', '1.1 × 10¹⁵', 'Intractable'], ['O(n!)', '3.6 × 10⁶', '3.0 × 10⁶⁴', 'Intractable']]),
      p('**Why the line is drawn at polynomial time:** for polynomial algorithms, faster hardware or a bit more time lets you handle noticeably bigger inputs. For exponential algorithms, each extra item doubles (or worse) the work: at 10⁹ operations per second, 2⁵⁰ steps take about 13 days, and 2¹⁰⁰ steps take about 4 × 10¹³ years. No realistic improvement in hardware rescues that.'),
      ex('Example 1.1: travelling salesman', 'A brute-force solution checks every route through n cities that returns to the start. How many distinct routes are there for 10 cities and for 20 cities?',
        ['Fix the start; arrange the other n − 1 in order: (n − 1)! routes, halved because each route can be travelled either way', '10 cities: 9!/2 = 181 440', '20 cities: 19!/2 ≈ 6.1 × 10¹⁶'],
        '181 440; about 6.1 × 10¹⁶'),
      tryIt(mcq('lplim-1', T6, 2, 'An algorithm with time complexity O(2ⁿ) is…', ['intractable', 'tractable', 'unsolvable', 'constant time'], 'Exponential.')),
      h('Skill 2: heuristics'),
      p('When a problem is intractable but an answer is still needed (delivery routes, timetables, chip layouts), we use heuristics: rules of thumb that get a good solution in reasonable time. The price is that the answer may not be optimal, and we cannot always tell how far from optimal it is.'),
      table(['Heuristic', 'Problem', 'How it cuts work'], [['Nearest neighbour', 'Travelling salesman', 'Always visit the closest unvisited city: O(n²) instead of O(n!)'], ['Greedy colouring', 'Timetabling (graph colouring)', 'Give each vertex the lowest colour not used by a neighbour'], ['A* search', 'Route finding', 'Uses an estimate of remaining distance to explore promising routes first']]),
      h('Skill 3: unsolvable problems and the Halting problem'),
      p('Some problems are not just slow: no algorithm can solve them, however much time and memory you allow. The famous example is the Halting problem: write a program H that, given any program P and input I, correctly says whether P will eventually halt on I.'),
      diagram(haltingPic, 'If H existed, the program Q built from it would contradict itself.'),
      p('**The idea of Turing\'s proof (outline only is required):** suppose H exists. Build Q, which takes a program P, asks H whether P halts when given itself as input, and then does the opposite: loops forever if H says "halts", halts if H says "loops". Now run Q on itself. If Q(Q) halts, H must have said it loops, so it should not have halted. If Q(Q) loops, H must have said it halts, so it should have halted. Either way there is a contradiction, so H cannot exist.'),
      p('**Why it matters:** it proves there are well-defined problems that computers can never solve, however powerful. It means no tool can perfectly detect every infinite loop, every virus, or prove every program correct. Testing can show a program halts on some inputs, but no general algorithm can decide it for all.'),
      mistake('The Halting problem does not say we can never tell whether a particular program halts; often we easily can. It says no single algorithm can decide it correctly for every possible program and input.'),
      exercise('Exercise E · Limits of computation', [
        q('Classify O(n log n), O(n⁵) and O(3ⁿ) as tractable or intractable.', 'Tractable, tractable, intractable'),
        q('Explain why buying a computer 1000 times faster barely helps an O(2ⁿ) algorithm.', '2¹⁰ ≈ 1000, so in the same time it handles only about 10 more items'),
        q('Describe the nearest-neighbour heuristic for the travelling salesman problem and one drawback.', 'From the current city always go to the closest unvisited one; fast, but the final route may be much longer than optimal', undefined, 'P'),
        q('Explain the significance of the Halting problem.', 'It proves some problems cannot be solved by any algorithm, regardless of time or hardware; e.g. no perfect infinite-loop detector can exist', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain the difference between a tractable and an intractable problem. [2]', 2,
        ['Tractable: has a polynomial (or less) time solution (B1)', 'Intractable: no polynomial time solution exists / known; e.g. exponential (B1)']),
      exam('Describe the Halting problem and explain its significance. [3]', 3,
        ['Determining whether any program will halt (stop) for a given input (B1)', 'It has been proved that no algorithm can solve it for all programs and inputs (B1)', 'Significance: shows some problems cannot be solved algorithmically / there are limits to computation (B1)']),
      stretch('P vs NP', [p('Many intractable problems (like the decision version of the travelling salesman) have a curious property: checking a proposed answer is fast, even though finding one seems slow. These form the class NP. Whether every problem that can be checked quickly can also be solved quickly (P = NP) is one of the biggest open questions in mathematics, with a million-dollar prize. Most of modern cryptography assumes that P ≠ NP.')]),
      link('PMT\'s AQA CS 4.4 notes on the limits of computation are on the Notes tab.')
    ],
    summary: ['Tractable: polynomial time or better; intractable: worse (e.g. 2ⁿ, n!)', 'Heuristics: good-enough answers quickly, not guaranteed optimal', 'Some problems are unsolvable by any algorithm', 'Halting problem: no algorithm can decide halting for all programs and inputs', 'Significance: fundamental limits to computation'],
    checks: [mcq('lc-plim-1', T6, 1, 'The Halting problem is…', ['unsolvable', 'intractable but solvable', 'tractable', 'solved by heuristics'], 'No algorithm can exist.')],
    quiz: [
      mcq('lq-plim-1', T6, 1, 'A problem with an O(n³) solution is…', ['tractable', 'intractable', 'unsolvable', 'heuristic'], 'Polynomial.'),
      num('lq-plim-2', T6, 2, 'Number of distinct round trips through 10 cities (brute force)?', 181440, 0, '9!/2.'),
      mcq('lq-plim-3', T6, 2, 'A heuristic method…', ['finds a good solution quickly but not necessarily the best', 'always finds the optimal solution', 'proves a problem is unsolvable', 'only works on tractable problems'], 'Rule of thumb.'),
      mcq('lq-plim-4', T6, 2, 'The Halting problem shows that…', ['some problems cannot be solved algorithmically', 'all programs halt', 'computers are too slow', 'infinite loops are impossible'], 'Limits of computation.'),
      short('lq-plim-5', T6, 3, 'Outline why a program that solves the Halting problem cannot exist.', ['Assume H exists and build Q that does the opposite of what H predicts for a program run on itself', 'Running Q on itself gives a contradiction either way, so H cannot exist'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-turing', topicId: T7, subject: 'cs', title: 'Turing machines and the universal Turing machine', minutes: 40, mode: 'revise',
    intro: 'A Turing machine is the simplest model of a computer: an infinite tape, a head that reads and writes one cell at a time, and a finite set of states with rules. This lesson covers the components, transition functions and state transition diagrams, tracing a machine, and the universal Turing machine and why it matters.',
    blocks: [
      spec('Be familiar with the structure of and use Turing machines that perform simple computations; know that a Turing machine can be viewed as a computer with a single fixed program, expressed using: a finite set of states in a state transition diagram, a finite alphabet of symbols, an infinite tape with marked-off squares, a sensing read-write head that can travel along the tape, one square at a time (4.4.5.1)', 'One of the states is called a start state and states that have no outgoing transitions are called halting states; understand the equivalence between a transition function and a state transition diagram; be able to represent transition rules using a transition function and a state transition diagram, and hand-trace simple Turing machines', 'Explain the importance of Turing machines and the Universal Turing machine to the subject of computation'),
      keyterms([['Tape', 'Infinite in at least one direction, divided into cells, each holding one symbol (□ = blank).'], ['Read/write head', 'Reads the current cell, writes a symbol, then moves one cell left or right.'], ['Transition function δ', 'δ(current state, symbol read) = (new state, symbol written, move).'], ['Halting state', 'A state with no outgoing transitions; the machine stops.'], ['Universal Turing machine (UTM)', 'A Turing machine that can simulate any other Turing machine, given its description on the tape.']]),
      prior(['What is an FSM?', 'A machine with finite states and transitions on input'], ['Binary 1011 + 1', '1100'], ['What is the Halting problem?', 'Deciding whether any program halts on given input']),
      h('Skill 1: the components'),
      diagram(tmPic, 'A Turing machine ready to add 1 to the binary number on its tape.'),
      p('**Why a Turing machine is more powerful than an FSM:** an FSM can only read its input once, left to right, and has no memory beyond its state. A Turing machine can move both ways, overwrite the tape and reuse it as unlimited memory. That extra memory is what lets it count, match brackets and, in fact, compute anything any computer can.'),
      h('Skill 2: transition functions'),
      code(`δ(S0, 0) = (S0, 0, R)    scan right over the number
δ(S0, 1) = (S0, 1, R)
δ(S0, □) = (S1, □, L)    reached the end: step back onto the last digit
δ(S1, 1) = (S1, 0, L)    1 + carry = 0, carry continues left
δ(S1, 0) = (SH, 1, L)    0 + carry = 1, done
δ(S1, □) = (SH, 1, L)    carry past the front: write a new leading 1`, 'A binary increment machine. SH is the halting state.'),
      p('Read δ(S1, 1) = (S1, 0, L) as: "in state S1, reading 1: stay in S1, write 0, move left". A state transition diagram shows the same rules as arrows labelled read | write, move.'),
      h('Skill 3: tracing'),
      table(['Step', 'State', 'Head at', 'Read', 'Write', 'Move', 'Tape after'], [
        ['1', 'S0', '0', '1', '1', 'R', '1011'], ['2', 'S0', '1', '0', '0', 'R', '1011'], ['3', 'S0', '2', '1', '1', 'R', '1011'], ['4', 'S0', '3', '1', '1', 'R', '1011'],
        ['5', 'S0', '4', '□', '□', 'L', '1011'], ['6', 'S1', '3', '1', '0', 'L', '1010'], ['7', 'S1', '2', '1', '0', 'L', '1000'], ['8', 'S1', '1', '0', '1', 'L', '1100 → halt (SH)']
      ]),
      ex('Example 3.1', 'Trace the same machine on 111.',
        ['S0 scans right over 1, 1, 1 to the blank, then S1 steps back', 'S1 turns each 1 into 0 moving left: 000', 'S1 reads the blank in front of the number: writes 1 and halts'],
        '1000 (7 + 1 = 8), in 8 steps'),
      tip('In a trace table, record the state and head position before each step, then what is written and the move. Keep the whole tape visible so you can see changes build up.'),
      tryIt(mcq('lptm-1', T7, 2, 'The machine above is started on 1001. What is on the tape when it halts?', ['1010', '1000', '1011', '0110'], '9 + 1 = 10.')),
      h('Skill 4: why Turing machines matter'),
      p('**Turing machines as a model:** anything a modern computer can compute, a Turing machine can compute too (given enough time and tape). This is the Church-Turing thesis. So Turing machines let us reason about what is computable at all, independent of any hardware. The Halting problem was proved unsolvable using exactly this model.'),
      p('**The universal Turing machine:** Turing showed one machine can read a description of any other Turing machine (its transition rules) plus that machine\'s input from its tape, and then simulate it. This is the idea of the stored-program computer: the program is just data in memory, and one general-purpose machine runs any program. Every computer you use is a practical (finite) universal machine. A UTM is also an interpreter: it executes a program supplied as data.'),
      mistake('A real computer has finite memory, so strictly it is less powerful than a Turing machine with an infinite tape. In practice memory is large enough that this rarely matters, but it is a valid point in evaluation questions.'),
      exercise('Exercise F · Turing machines', [
        q('State the four components of a Turing machine.', 'Finite set of states (with start and halting states), finite alphabet, infinite tape, read/write head'),
        q('Write δ(S2, 1) = (S3, □, R) in words.', 'In state S2 reading 1: write a blank, move right, go to state S3'),
        q('Design transition rules for a machine that inverts every bit of a binary string and halts at the first blank.', 'δ(S0, 0) = (S0, 1, R); δ(S0, 1) = (S0, 0, R); δ(S0, □) = (SH, □, L)', undefined, 'P'),
        q('Explain the relationship between the universal Turing machine and the stored-program concept.', 'The UTM reads another machine\'s description (program) from its tape as data and executes it, just as a stored-program computer holds programs in memory with data and runs any of them', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain what is meant by a halting state in a Turing machine. [1]', 1, ['A state with no outgoing transitions, so the machine stops when it enters it (B1)']),
      exam('Explain why the universal Turing machine is important in computer science. [3]', 3,
        ['A UTM can simulate any other Turing machine (B1)', 'It reads the other machine\'s description / program from the tape as data (B1)', 'This is the basis of the stored-program computer / general-purpose computing / interpreters (B1)']),
      stretch('Busy beavers', [p('Among all Turing machines with n states (and alphabet {0, 1}) that eventually halt on a blank tape, which writes the most 1s? This "busy beaver" number grows faster than any computable function: for 2 states it is 4, for 4 states 13, and the 5-state value (4098) was only confirmed in 2024. Finding it in general would solve the Halting problem, so it is non-computable.')]),
      link('PMT\'s AQA CS 4.4 notes on Turing machines are on the Notes tab.')
    ],
    summary: ['Components: finite states, finite alphabet, infinite tape, read/write head', 'δ(state, read) = (new state, write, move)', 'Halting state: no outgoing transitions', 'Turing machines model all computation (Church-Turing thesis)', 'UTM simulates any TM from its description: basis of stored-program computers'],
    checks: [mcq('lc-ptm-1', T7, 1, 'δ(S1, 1) = (S1, 0, L) means: in S1 reading 1…', ['write 0, move left, stay in S1', 'write 1, move left, go to S0', 'move right and halt', 'write 0 and halt'], 'New state, write, move.')],
    quiz: [
      mcq('lq-ptm-1', T7, 1, 'The tape of a Turing machine is…', ['infinite', 'limited to 64 cells', 'read-only', 'circular'], 'Unlimited memory.'),
      mcq('lq-ptm-2', T7, 2, 'The increment machine on 1011 halts with…', ['1100', '1010', '10110', '0100'], '11 + 1 = 12.'),
      num('lq-ptm-3', T7, 2, 'How many steps does the increment machine take on 1011 (including the final write)?', 8, 0, '5 scanning right, 3 carrying left.'),
      mcq('lq-ptm-4', T7, 2, 'A universal Turing machine…', ['can simulate any other Turing machine', 'has no states', 'can solve the Halting problem', 'uses a finite tape'], 'Reads a description as data.'),
      short('lq-ptm-5', T7, 3, 'Explain why a Turing machine can recognise aⁿbⁿ but a finite state machine cannot.', ['A Turing machine can write to and re-read its unlimited tape, so it can match/cross off each a with a b', 'An FSM has only a fixed number of states and cannot count arbitrarily many a\'s'], 'Two points.', 2)
    ]
  }
]
