import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7517 section 4.6 (fundamentals of computer systems): hardware and software, classification of programming
// languages, program translators, logic gates (including adders and the D-type flip-flop), Boolean algebra.
// Every Boolean identity and truth table here was checked exhaustively in Python.

const Y1 = 'cs-systems-1', Y2 = 'cs-systems-2', Y3 = 'cs-systems-3', Y4 = 'cs-systems-4', Y5 = 'cs-systems-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const panel = 'style="fill:var(--panel)"'
const bub = (x: number, y: number, c: string) => `<circle cx="${x}" cy="${y}" r="4" ${panel} stroke="${c}" stroke-width="1.6"/>`
const AND = (x: number, y: number, c: string = col.blue, nand = false) => `<path d="M ${x} ${y} h 22 a 20 20 0 0 1 0 40 h -22 z" ${panel} stroke="${c}" stroke-width="1.6"/>` + (nand ? bub(x + 46, y + 20, c) : '')
const OR = (x: number, y: number, c: string = col.blue, nor = false, xor = false) =>
  (xor ? path(`M ${x - 7} ${y} q 14 20 0 40`, { color: c }) : '') + `<path d="M ${x} ${y} q 14 20 0 40 q 28 0 44 -20 q -16 -20 -44 -20 z" ${panel} stroke="${c}" stroke-width="1.6"/>` + (nor ? bub(x + 48, y + 20, c) : '')
const NOT = (x: number, y: number, c: string = col.blue) => `<path d="M ${x} ${y} L ${x} ${y + 30} L ${x + 28} ${y + 15} z" ${panel} stroke="${c}" stroke-width="1.6"/>` + bub(x + 32, y + 15, c)
const W = (pts: [number, number][]) => pts.slice(1).map((pt, i) => line(pts[i][0], pts[i][1], pt[0], pt[1])).join('')
const node = (x: number, y: number) => circle(x, y, 3, { fill: 'currentColor' })

const layersPic = svg(660, 220, [
  box(40, 20, 300, 34, 'User', { color: col.faint }),
  box(40, 62, 300, 34, 'Application software (e.g. browser, games)', { color: col.green }),
  box(40, 104, 300, 34, 'Operating system', { color: col.purple }),
  box(40, 146, 300, 34, 'Hardware (CPU, memory, I/O devices)', { color: col.gold }),
  box(360, 104, 280, 76, '', { color: col.purple }), lbl(372, 124, 'System software', col.purple, 'start', 11),
  lbl(372, 144, 'operating system · utility programs', undefined, 'start', 10), lbl(372, 160, 'libraries · translators', undefined, 'start', 10),
  lbl(40, 206, 'Each layer hides the complexity of the one below: a virtual machine for the layer above', undefined, 'start', 10.5)
].join(''))

const langPic = svg(660, 200, [
  box(20, 30, 190, 120, '', { color: col.gold }), lbl(115, 50, 'Machine code', col.gold, 'middle', 11),
  lbl(36, 78, '10110000 01100001', undefined, 'start', 10.5), lbl(36, 96, '00000100 00000001', undefined, 'start', 10.5), lbl(36, 128, 'binary opcode + operand', undefined, 'start', 9.5),
  box(235, 30, 190, 120, '', { color: col.purple }), lbl(330, 50, 'Assembly language', col.purple, 'middle', 11),
  lbl(251, 78, 'LDR R0, 100', undefined, 'start', 10.5), lbl(251, 96, 'ADD R0, R0, #1', undefined, 'start', 10.5), lbl(251, 114, 'STR R0, 100', undefined, 'start', 10.5), lbl(251, 136, 'mnemonics, 1 : 1 with machine code', undefined, 'start', 9.5),
  box(450, 30, 190, 120, '', { color: col.blue }), lbl(545, 50, 'High-level (imperative)', col.blue, 'middle', 11),
  lbl(466, 78, 'count = count + 1', undefined, 'start', 10.5), lbl(466, 128, 'one statement → many', undefined, 'start', 9.5), lbl(466, 142, 'machine instructions', undefined, 'start', 9.5),
  arrow(30, 176, 630, 176, { color: col.faint }), lbl(30, 194, 'Low level: close to hardware', undefined, 'start', 10), lbl(630, 194, 'High level: close to the problem', undefined, 'end', 10)
].join(''))

const translatePic = svg(660, 220, [
  box(20, 20, 110, 36, 'Source code', { color: col.blue }), arrow(132, 38, 182, 38, { color: col.faint }), box(184, 20, 110, 36, 'Compiler', { color: col.gold }), arrow(296, 38, 346, 38, { color: col.faint }), box(348, 20, 130, 36, 'Object code (.exe)', { color: col.green }), arrow(480, 38, 530, 38, { color: col.faint }), box(532, 20, 110, 36, 'Run (any time)', { color: col.faint }),
  box(20, 92, 110, 36, 'Source code', { color: col.blue }), arrow(132, 110, 182, 110, { color: col.faint }), box(184, 92, 110, 36, 'Interpreter', { color: col.rose }), arrow(296, 110, 346, 110, { color: col.faint }), lbl(352, 106, 'each statement analysed and', undefined, 'start', 10), lbl(352, 122, 'executed in turn; no object code', undefined, 'start', 10),
  box(20, 164, 110, 36, 'Source code', { color: col.blue }), arrow(132, 182, 182, 182, { color: col.faint }), box(184, 164, 110, 36, 'Compiler', { color: col.gold }), arrow(296, 182, 346, 182, { color: col.faint }), box(348, 164, 110, 36, 'Bytecode', { color: col.purple }), arrow(460, 182, 510, 182, { color: col.faint }), box(512, 164, 130, 36, 'Virtual machine', { color: col.rose })
].join(''))

const gatesPic = (() => {
  const out: string[] = []
  const g: [string, string, (x: number, y: number) => string, number][] = [
    ['NOT', 'Q = Ā', (x, y) => NOT(x, y + 5), 36], ['AND', 'Q = A · B', (x, y) => AND(x, y), 42], ['OR', 'Q = A + B', (x, y) => OR(x, y), 44],
    ['XOR', 'Q = A ⊕ B', (x, y) => OR(x, y, col.blue, false, true), 44], ['NAND', 'Q = ¬(A · B)', (x, y) => AND(x, y, col.blue, true), 50], ['NOR', 'Q = ¬(A + B)', (x, y) => OR(x, y, col.blue, true), 52]]
  g.forEach(([name, expr, draw, outX], i) => {
    const x = 50 + (i % 3) * 210, y = 24 + Math.floor(i / 3) * 100
    if (name === 'NOT') out.push(line(x - 24, y + 20, x, y + 20))
    else out.push(line(x - 24, y + 10, x + 6, y + 10), line(x - 24, y + 30, x + 6, y + 30))
    out.push(draw(x, y), line(x + outX, y + 20, x + outX + 20, y + 20), lbl(x + 100, y + 18, name, col.gold, 'start', 11.5), lbl(x + 100, y + 36, expr, undefined, 'start', 10.5))
  })
  return svg(660, 220, out.join(''))
})()

const halfAdderPic = svg(660, 190, [
  lbl(28, 44, 'A', col.gold, 'end', 12), lbl(28, 144, 'B', col.gold, 'end', 12),
  W([[34, 40], [226, 40]]), W([[110, 40], [110, 120], [222, 120]]), node(110, 40),
  W([[34, 140], [222, 140]]), W([[150, 140], [150, 60], [226, 60]]), node(150, 140),
  OR(222, 30, col.blue, false, true), AND(222, 110, col.purple),
  W([[266, 50], [320, 50]]), W([[264, 130], [320, 130]]), lbl(326, 54, 'S (sum) = A ⊕ B', col.blue, 'start', 11), lbl(326, 134, 'C (carry) = A · B', col.purple, 'start', 11),
  lbl(500, 30, 'A B | C S', undefined, 'start', 11), lbl(500, 52, '0 0 | 0 0', undefined, 'start', 11), lbl(500, 72, '0 1 | 0 1', undefined, 'start', 11), lbl(500, 92, '1 0 | 0 1', undefined, 'start', 11), lbl(500, 112, '1 1 | 1 0', undefined, 'start', 11),
  lbl(500, 140, '1 + 1 = 10₂:', col.green, 'start', 10), lbl(500, 156, 'sum 0, carry 1', col.green, 'start', 10)
].join(''))

const fullAdderPic = svg(660, 170, [
  box(120, 30, 110, 60, 'Half adder', { color: col.blue }), box(300, 70, 110, 60, 'Half adder', { color: col.blue }), OR(470, 104, col.purple),
  lbl(60, 50, 'A', col.gold, 'end', 12), lbl(60, 80, 'B', col.gold, 'end', 12), lbl(60, 126, 'Cᵢₙ', col.gold, 'end', 12),
  W([[66, 46], [120, 46]]), W([[66, 76], [120, 76]]), W([[66, 122], [300, 122]]),
  W([[230, 46], [262, 46], [262, 86], [300, 86]]), lbl(246, 40, 's₁', undefined, 'middle', 9.5),
  W([[230, 76], [250, 76], [250, 150], [440, 150], [440, 134], [474, 134]]), lbl(240, 70, 'c₁', undefined, 'middle', 9.5),
  W([[410, 86], [560, 86]]), lbl(566, 90, 'S = A ⊕ B ⊕ Cᵢₙ', col.blue, 'start', 10.5),
  W([[410, 114], [474, 114]]), W([[514, 124], [560, 124]]), lbl(566, 128, 'Cₒᵤₜ', col.purple, 'start', 10.5),
  lbl(20, 20, 'Full adder: two half adders and an OR gate. Chain n full adders to add n-bit numbers.', undefined, 'start', 10.5)
].join(''))

const flipflopPic = (() => {
  const out: string[] = []
  out.push(box(30, 40, 110, 110, '', { color: col.purple }), lbl(85, 30, 'D-type flip-flop', col.purple, 'middle', 10.5))
  out.push(line(10, 70, 30, 70), lbl(38, 74, 'D', undefined, 'start', 11), line(10, 120, 30, 120), path('M 30 112 L 40 120 L 30 128', { color: col.faint }), lbl(46, 124, 'clk', undefined, 'start', 10))
  out.push(line(140, 70, 160, 70), lbl(132, 74, 'Q', undefined, 'end', 11), line(140, 120, 160, 120), lbl(132, 124, 'Q̄', undefined, 'end', 11))
  const x0 = 230, rows: [string, number[][]][] = [
    ['Clock', [[0, 0], [30, 0], [30, 1], [60, 1], [60, 0], [90, 0], [90, 1], [120, 1], [120, 0], [150, 0], [150, 1], [180, 1], [180, 0], [210, 0], [210, 1], [240, 1], [240, 0], [270, 0], [270, 1], [300, 1], [300, 0], [330, 0], [330, 1], [360, 1], [360, 0], [400, 0]]],
    ['D', [[0, 0], [10, 0], [10, 1], [120, 1], [120, 0], [230, 0], [230, 1], [400, 1]]],
    ['Q', [[0, 0], [30, 0], [30, 1], [150, 1], [150, 0], [270, 0], [270, 1], [400, 1]]]]
  rows.forEach(([name, pts], r) => {
    const yb = 60 + r * 50
    out.push(lbl(x0 - 8, yb - 6, name, r === 2 ? col.gold : undefined, 'end', 10.5))
    out.push(`<polyline points="${pts.map(([t, v]) => `${x0 + t},${yb - v * 24}`).join(' ')}" fill="none" stroke="${r === 0 ? col.blue : r === 1 ? col.rose : col.gold}" stroke-width="1.8"/>`)
  })
  ;[30, 90, 150, 210, 270, 330].forEach(t => out.push(line(x0 + t, 30, x0 + t, 166, { dash: '2 4', opacity: 0.4, width: 1 })))
  out.push(lbl(x0, 186, 'Q copies D only at each rising clock edge (dotted lines), then holds it: one bit of memory', undefined, 'start', 10))
  return svg(660, 196, out.join(''))
})()

const deMorganPic = svg(660, 130, [
  line(30, 40, 66, 40), line(30, 60, 66, 60), AND(60, 30, col.blue, true), line(110, 50, 140, 50), lbl(20, 44, 'A', col.gold, 'end', 11), lbl(20, 64, 'B', col.gold, 'end', 11),
  lbl(180, 56, '=', undefined, 'middle', 18),
  line(220, 40, 252, 40), line(220, 60, 252, 60), bub(256, 40, col.blue), bub(256, 60, col.blue), OR(260, 30, col.blue), line(304, 50, 334, 50), lbl(212, 44, 'A', col.gold, 'end', 11), lbl(212, 64, 'B', col.gold, 'end', 11),
  lbl(40, 104, '¬(A · B) = Ā + B̄', col.gold, 'start', 12), lbl(380, 40, 'De Morgan: break the bar,', undefined, 'start', 10.5), lbl(380, 58, 'change the operator', undefined, 'start', 10.5), lbl(380, 104, '¬(A + B) = Ā · B̄', col.gold, 'start', 12)
].join(''))

export const csSystemsLessons: Lesson[] = [
  {
    id: 'l-cs-hwsw', topicId: Y1, subject: 'cs', title: 'Hardware, software and the operating system', minutes: 30, mode: 'learn',
    intro: 'Every computer is hardware running layers of software. This lesson covers the definitions, the classification of software into system and application software, the types of system software, and the role of the operating system as a resource manager that hides complexity.',
    blocks: [
      spec('Define the terms hardware and software and understand the relationship between them (4.6.1.1)', 'Explain what is meant by system software and application software; understand the need for, and attributes of, different types of software (4.6.1.2)', 'Understand the need for, and functions of, operating systems, utility programs, libraries and translators (compiler, assembler, interpreter) (4.6.1.3)', 'Understand that a role of the operating system is to hide the complexities of the hardware; know that the OS handles resource management, managing hardware to allocate processors, memories and I/O devices among competing processes (4.6.1.4)'),
      keyterms([['Hardware', 'The physical components of a computer system.'], ['Software', 'The programs (sequences of instructions) that run on the hardware.'], ['System software', 'Software that manages and operates the computer: OS, utilities, libraries, translators.'], ['Application software', 'Software that performs tasks for the user: word processors, browsers, games.'], ['Utility program', 'System software for maintenance tasks: backup, compression, disk defragmentation, antivirus.'], ['Library', 'Pre-written, tested routines that programs can call.']]),
      prior(['Is a keyboard hardware or software?', 'Hardware'], ['Name an operating system', 'Windows, macOS, Linux, iOS, Android'], ['What does a compiler do?', 'Translates high-level code into machine code']),
      h('Skill 1: hardware, software and their relationship'),
      p('Hardware is useless without software to tell it what to do, and software needs hardware to run on. **Software** is a set of instructions stored in memory; the processor fetches and executes them. One piece of hardware can run very different software, which is what makes a computer general purpose.'),
      h('Skill 2: types of software'),
      diagram(layersPic, 'Software sits in layers between the user and the hardware.'),
      table(['Type', 'Purpose', 'Examples'], [['Operating system', 'Manages hardware and provides a platform for other software', 'Windows, Linux, Android'], ['Utility programs', 'Maintain and optimise the system', 'Backup, file compression, antivirus, disk defragmenter'], ['Libraries', 'Ready-made, tested routines for programmers', 'Maths functions, GUI toolkits, DLLs'], ['Translators', 'Convert program code into machine code', 'Compiler, interpreter, assembler'], ['Application software', 'Lets users carry out tasks', 'Spreadsheets, browsers, games']]),
      tryIt(mcq('lpsys-1', Y1, 1, 'Disk defragmentation software is an example of…', ['a utility program', 'application software', 'a library', 'a translator'], 'Maintenance task.')),
      h('Skill 3: the role of the operating system'),
      p('**Hiding complexity:** the OS provides a simple interface (files, windows, a print command) so that users and programmers do not need to know how each disk, printer or network card works. It acts as a **virtual machine**: programs talk to the OS, and the OS talks to the hardware.'),
      p('**Resource management:** many processes compete for limited resources. The OS **schedules processor time** between processes (so several programs appear to run at once), **allocates memory** to each process and stops them overwriting each other, and **manages I/O devices** through drivers and queues so that, for example, two programs printing at once do not mix their output. It also manages files and security (user accounts, permissions).'),
      mistake('The OS is not an application. Exam answers often lose marks by saying the OS "lets you use Word"; say instead that it manages resources and provides a platform on which applications run.'),
      exercise('Exercise A · Hardware and software', [
        q('Classify: compiler, web browser, antivirus, printer driver, spreadsheet.', 'System (translator), application, system (utility), system (OS / driver), application'),
        q('State two resources managed by the operating system.', 'Processor time, memory, I/O devices (and files)'),
        q('Explain what is meant by "the OS hides the complexity of the hardware".', 'Provides a simple interface so users and programs need not deal directly with hardware details; drivers and OS calls do it for them', undefined, 'P'),
        q('Explain why the OS must manage memory when several programs run at once.', 'Allocate each process its own memory; prevent processes overwriting each other; free memory when a process ends; use virtual memory if RAM is full', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain the difference between system software and application software. [2]', 2, ['System software manages / runs the computer system itself (e.g. OS) (B1)', 'Application software performs a task for the user (e.g. word processor) (B1)']),
      exam('Describe two ways in which an operating system manages resources. [4]', 4, ['Processor scheduling: decides which process uses the CPU and for how long (B1 + B1 for detail)', 'Memory management: allocates memory to processes / prevents overlap / virtual memory (B1 + B1)', 'Or I/O management: drivers / queues for devices (B1 + B1)']),
      stretch('Kernel and user mode', [p('Modern processors have privilege levels. The OS kernel runs in kernel mode with full access to hardware; applications run in user mode and must ask the kernel (a system call) to do anything risky, such as reading a disk. This separation is how one crashing program cannot bring down the whole system.')]),
      link('PMT\'s AQA CS 4.6 notes on hardware and software are on the Notes tab.')
    ],
    summary: ['Hardware: physical; software: instructions', 'System software: OS, utilities, libraries, translators', 'Application software: user tasks', 'OS hides hardware complexity (virtual machine)', 'OS manages processor, memory and I/O among competing processes'],
    checks: [mcq('lc-psys-1', Y1, 1, 'Which is application software?', ['A web browser', 'An operating system', 'A compiler', 'A device driver'], 'User task.')],
    quiz: [
      mcq('lq-psys-1', Y1, 1, 'A compiler is…', ['system software (translator)', 'application software', 'hardware', 'a utility only'], 'Translator.'),
      mcq('lq-psys-2', Y1, 2, 'Which is NOT a role of the OS?', ['Editing photographs', 'Scheduling processes', 'Allocating memory', 'Managing I/O devices'], 'That is an application.'),
      mcq('lq-psys-3', Y1, 1, 'A library is…', ['a collection of pre-written routines', 'a type of hardware', 'a backup utility', 'an application'], 'Reusable code.'),
      mcq('lq-psys-4', Y1, 2, 'The OS acts as a virtual machine by…', ['hiding hardware details behind a simpler interface', 'emulating another computer', 'running only one program', 'compiling programs'], 'Abstraction.'),
      short('lq-psys-5', Y1, 2, 'Give two examples of utility programs.', ['e.g. backup software', 'e.g. antivirus / compression / defragmenter'], 'Two examples.', 2)
    ]
  },

  {
    id: 'l-cs-languages', topicId: Y2, subject: 'cs', title: 'Classification of programming languages', minutes: 30, mode: 'learn',
    intro: 'Programming languages range from raw binary to languages that read almost like English. This lesson covers machine code, assembly language, high-level imperative languages, and the advantages and disadvantages of low- and high-level languages.',
    blocks: [
      spec('Show awareness of the development of types of programming languages and their classification into low- and high-level languages (4.6.2.1)', 'Know that low-level languages are considered to be machine code and assembly language', 'Know that high-level languages include imperative high-level languages', 'Describe machine-code language and assembly language; understand the advantages and disadvantages of machine-code and assembly language programming compared with programming using a high-level language', 'Describe an imperative high-level language; describe the advantages and disadvantages of using high-level languages compared with machine code and assembly language'),
      keyterms([['Machine code', 'Binary instructions executed directly by the processor; specific to a processor family.'], ['Assembly language', 'Uses mnemonics (LDR, ADD) for machine-code instructions; one assembly instruction = one machine instruction.'], ['Low-level language', 'Machine code and assembly: closely tied to the hardware.'], ['High-level language', 'Uses English-like statements; one statement translates to many machine instructions; portable.'], ['Imperative', 'Programs are sequences of commands that change the program state (Python, C, Java).']]),
      prior(['What is an opcode?', 'The part of an instruction that says what operation to do'], ['Name a high-level language', 'Python, C#, Java'], ['Does a CPU understand Python directly?', 'No']),
      h('Skill 1: the three levels'),
      diagram(langPic, 'The same idea, increasing a stored count, at three levels.'),
      p('**Machine code** was the first way to program: binary opcodes and operands typed in directly. **Assembly language** replaced the binary with mnemonics and labels, making programs readable, but each instruction still matches one machine instruction, so it is still specific to one processor. **High-level languages** let one statement such as count = count + 1 stand for several machine instructions, use variables, loops and procedures, and can be compiled for different processors.'),
      h('Skill 2: advantages and disadvantages'),
      table(['', 'Low-level (machine code / assembly)', 'High-level'], [['Ease of writing and reading', 'Hard; easy to make mistakes; hard to debug', 'Easier: English-like, structured, built-in functions'], ['Portability', 'Specific to one processor architecture', 'Portable: recompile for a different processor'], ['Control and efficiency', 'Direct control of hardware and registers; can be faster and use less memory', 'Less direct control; translated code may be less efficient'], ['Translation', 'Machine code: none; assembly: assembler', 'Compiler or interpreter needed'], ['Typical uses', 'Device drivers, embedded systems, performance-critical routines', 'Almost all application software']]),
      tryIt(mcq('lplang-1', Y2, 2, 'Why might a programmer use assembly language for an embedded system?', ['Direct hardware control and efficient use of limited memory', 'It is portable to all processors', 'It is easier to read than Python', 'It needs no translation'], 'Efficiency and control.')),
      mistake('Assembly language is not machine code. It must be translated by an assembler, but the translation is one-to-one, unlike compiling a high-level language.'),
      p('**Imperative high-level languages** describe how to solve a problem as a sequence of instructions that change variables (state). They support selection, iteration, subroutines and structured data. This contrasts with declarative or functional languages, which describe what the result should be.'),
      exercise('Exercise B · Languages', [
        q('Give two features of machine code.', 'Binary; executed directly by the CPU; processor-specific'),
        q('Explain why assembly language is considered low level.', 'One-to-one with machine code; uses the processor\'s registers and instructions directly; not portable'),
        q('Give two reasons why most software is written in high-level languages.', 'Easier/faster to write and debug; portable; built-in libraries; easier to maintain', undefined, 'P'),
        q('A game studio writes most of a game in C++ but one graphics routine in assembly. Justify this.', 'High-level for productivity and portability; assembly for the routine where speed and direct hardware control matter most', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe two advantages of writing a program in a high-level language rather than assembly language. [2]', 2, ['Easier to write / read / debug / maintain (B1)', 'Portable / not tied to a particular processor / built-in functions (B1)']),
      exam('Explain why a program written in machine code for one processor may not run on a different processor. [2]', 2, ['Machine code / instruction set is specific to a processor (family) (B1)', 'Different processors have different instruction sets / opcodes / registers (B1)']),
      stretch('Generations of languages', [p('Languages are sometimes grouped into generations: 1GL machine code, 2GL assembly, 3GL imperative high-level (C, Python), 4GL problem-specific languages such as SQL, where you state what you want and the system decides how. Each generation moves further from the hardware towards the problem.')]),
      link('PMT\'s AQA CS 4.6 notes on programming languages are on the Notes tab.')
    ],
    summary: ['Low level: machine code (binary) and assembly (mnemonics, 1:1)', 'High level: English-like; one statement → many instructions', 'Low level: control, efficiency; but hard and processor-specific', 'High level: easy, portable; but less direct control', 'Imperative: sequences of commands changing state'],
    checks: [mcq('lc-plang-1', Y2, 1, 'Assembly language instructions correspond to machine code…', ['one-to-one', 'one-to-many', 'many-to-one', 'not at all'], 'Each mnemonic is one instruction.')],
    quiz: [
      mcq('lq-plang-1', Y2, 1, 'Which is a low-level language?', ['Assembly language', 'Python', 'Java', 'SQL'], 'Low level = machine code and assembly.'),
      mcq('lq-plang-2', Y2, 2, 'A main advantage of high-level languages is…', ['portability between processors', 'direct register access', 'no translation needed', 'smaller executables always'], 'Portable.'),
      mcq('lq-plang-3', Y2, 1, 'Machine code is…', ['binary instructions executed directly by the processor', 'English-like statements', 'mnemonics', 'bytecode'], 'Binary.'),
      mcq('lq-plang-4', Y2, 2, 'An imperative language…', ['describes a sequence of commands that change state', 'describes only the result wanted', 'has no variables', 'cannot use loops'], 'How, not what.'),
      short('lq-plang-5', Y2, 2, 'Give one advantage and one disadvantage of assembly language.', ['Advantage: direct control / efficient / fast', 'Disadvantage: hard to write and debug / not portable'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-translators', topicId: Y3, subject: 'cs', title: 'Program translators: assemblers, compilers and interpreters', minutes: 30, mode: 'learn',
    intro: 'Processors only execute machine code, so everything else must be translated. This lesson covers assemblers, compilers and interpreters, how they differ, when each is used, bytecode and virtual machines, and the terms source code and object code.',
    blocks: [
      spec('Understand the role of each of the following: assembler, compiler, interpreter (4.6.3.1)', 'Explain the differences between compilation and interpretation; describe situations in which each would be appropriate', 'Explain why an intermediate language such as bytecode is produced as the final output by some compilers and how it is subsequently used', 'Understand the difference between source and object (executable) code'),
      keyterms([['Source code', 'The program as written by the programmer, in a high-level or assembly language.'], ['Object code', 'The translated machine code (executable) produced by a compiler or assembler.'], ['Assembler', 'Translates assembly language into machine code (one-to-one).'], ['Compiler', 'Translates the whole high-level program into object code before it runs.'], ['Interpreter', 'Analyses and executes a high-level program one statement at a time, without producing object code.'], ['Bytecode', 'An intermediate, platform-independent instruction set run by a virtual machine.']]),
      prior(['What does a CPU execute?', 'Machine code'], ['Assembly to machine code is…', 'one-to-one'], ['Is Python usually compiled or interpreted?', 'Interpreted (via bytecode)']),
      h('Skill 1: the three translators'),
      diagram(translatePic, 'Compiling, interpreting, and compiling to bytecode for a virtual machine.'),
      table(['', 'Compiler', 'Interpreter'], [['When translation happens', 'Once, before running', 'Every time the program runs, statement by statement'], ['Output', 'Object code (executable)', 'No object code; executes directly'], ['Speed of execution', 'Fast: already machine code', 'Slower: each line analysed every time it runs (including inside loops)'], ['Errors', 'Reports all errors after analysing the whole program', 'Stops at the first error it reaches'], ['Distribution', 'Executable can be shared without source code (protects intellectual property)', 'Source code and interpreter needed on every machine'], ['Best for', 'Finished products, performance-critical software', 'Development and testing, scripting, teaching']]),
      p('**Why interpreted code is slower:** a compiler translates a loop body once; an interpreter re-analyses it on every iteration. **Why interpreters help during development:** you can run code immediately and test small parts without waiting for a full compile, and execution stops exactly where an error happens.'),
      tryIt(mcq('lptran-1', Y3, 2, 'A company wants to sell software without revealing its source code. Which translator should it use?', ['A compiler', 'An interpreter', 'An assembler only', 'No translator'], 'Distribute the executable only.')),
      h('Skill 2: bytecode and virtual machines'),
      p('Some compilers (Java, C#, Python) produce **bytecode** rather than machine code. Bytecode is a compact set of instructions for an imaginary processor. Each real platform has a **virtual machine** that interprets the bytecode (or compiles it just in time) into its own machine code. **Why:** the same bytecode runs on any device with the virtual machine ("write once, run anywhere"), and it is faster to interpret than raw source code because parsing has already been done. The virtual machine can also check the code for safety before running it.'),
      mistake('A compiler does not run the program, and an interpreter does not create an executable file. Keep "translates" and "executes" separate in your answers.'),
      exercise('Exercise C · Translators', [
        q('State what an assembler does.', 'Translates assembly language (mnemonics) into machine code'),
        q('Give two advantages of compiling over interpreting.', 'Faster execution; object code can be distributed without source; no translator needed to run'),
        q('Explain why a programmer might use an interpreter while developing a program.', 'Can run and test immediately/partially; stops at the error line, making debugging easier', undefined, 'P'),
        q('Explain how bytecode allows the same program to run on different processors.', 'Compiled once to platform-independent bytecode; each platform\'s virtual machine translates/executes it for its own processor', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain the difference between a compiler and an interpreter. [3]', 3, ['Compiler translates the whole program before execution (B1)', 'Compiler produces object code / executable; interpreter does not (B1)', 'Interpreter translates and executes one statement at a time (each time the program runs) (B1)']),
      exam('Explain why some compilers produce bytecode rather than machine code. [2]', 2, ['Bytecode is platform independent / can run on any computer with a virtual machine (B1)', 'Virtual machine interprets / translates bytecode for the specific processor (B1)']),
      stretch('Just-in-time compilation', [p('Modern virtual machines (Java\'s HotSpot, JavaScript engines in browsers) start by interpreting bytecode, watch which parts run most often, and then compile those "hot" parts to machine code while the program runs. This combines the portability of bytecode with speed close to compiled code.')]),
      link('PMT\'s AQA CS 4.6 notes on translators are on the Notes tab.')
    ],
    summary: ['Source code → (translator) → object code', 'Assembler: assembly → machine code (1:1)', 'Compiler: whole program, once; fast executable; source hidden', 'Interpreter: line by line each run; good for development; slower', 'Bytecode + virtual machine: portable intermediate code'],
    checks: [mcq('lc-ptran-1', Y3, 1, 'Which translator produces no object code?', ['Interpreter', 'Compiler', 'Assembler', 'All produce object code'], 'Executes directly.')],
    quiz: [
      mcq('lq-ptran-1', Y3, 1, 'An assembler translates…', ['assembly language into machine code', 'high-level code into bytecode', 'machine code into assembly', 'bytecode into source'], 'Mnemonics → binary.'),
      mcq('lq-ptran-2', Y3, 2, 'Interpreted programs run more slowly because…', ['each statement is analysed every time it is executed', 'they produce more object code', 'they use more memory for executables', 'they cannot use loops'], 'Repeated translation.'),
      mcq('lq-ptran-3', Y3, 2, 'Bytecode is run by…', ['a virtual machine', 'an assembler', 'a linker only', 'the BIOS'], 'VM.'),
      mcq('lq-ptran-4', Y3, 1, 'Source code is…', ['the program as written by the programmer', 'the machine code', 'the bytecode', 'the executable'], 'Human-written.'),
      short('lq-ptran-5', Y3, 2, 'Describe one situation where an interpreter is more appropriate than a compiler.', ['During development / testing / debugging', 'Because code can be run immediately and stops at errors'], 'Situation and reason.', 2)
    ]
  },

  {
    id: 'l-cs-gates', topicId: Y4, subject: 'cs', title: 'Logic gates, adders and the D-type flip-flop', minutes: 50, mode: 'learn',
    intro: 'Every operation in a processor is built from logic gates. This lesson covers the six gates and their truth tables, drawing and analysing logic circuits, the half adder and full adder, and the edge-triggered D-type flip-flop as a memory unit.',
    blocks: [
      spec('Construct truth tables for the following logic gates: NOT, AND, OR, XOR, NAND, NOR (4.6.4.1)', 'Be familiar with drawing and interpreting logic gate circuit diagrams involving one or more of the above gates', 'Complete a truth table for a given logic gate circuit; write a Boolean expression for a given logic gate circuit; draw an equivalent logic gate circuit for a given Boolean expression', 'Recognise and trace the logic of the circuits of a half-adder and a full-adder; construct the circuit for a half-adder; be familiar with the use of the edge-triggered D-type flip-flop as a memory unit'),
      keyterms([['Logic gate', 'An electronic component that performs a Boolean operation on one or more inputs.'], ['Truth table', 'Lists the output for every combination of inputs (2ⁿ rows for n inputs).'], ['Half adder', 'Adds two bits, giving a sum and a carry.'], ['Full adder', 'Adds two bits and a carry-in, giving a sum and a carry-out.'], ['D-type flip-flop', 'Stores one bit; its output Q takes the value of D at each rising clock edge.']]),
      prior(['1 + 1 in binary', '10'], ['How many rows in a truth table with 3 inputs?', '8'], ['Is "A or B or both" OR or XOR?', 'OR']),
      h('Skill 1: the six gates'),
      diagram(gatesPic, 'Gate symbols with their Boolean expressions. A bubble means NOT.'),
      table(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], [['0', '0', '0', '0', '0', '1', '1'], ['0', '1', '0', '1', '1', '1', '0'], ['1', '0', '0', '1', '1', '1', '0'], ['1', '1', '1', '1', '0', '0', '0']]),
      p('**Memory hooks:** AND is 1 only if all inputs are 1; OR is 1 if any input is 1; XOR is 1 if the inputs differ; NAND and NOR are AND and OR followed by NOT. NAND alone (or NOR alone) can build every other gate, which is why chips are often made mostly of NAND gates.'),
      tryIt(mcq('lpgate-1', Y4, 1, 'Which gate outputs 1 only when its inputs are different?', ['XOR', 'OR', 'NAND', 'AND'], 'Exclusive OR.')),
      h('Skill 2: analysing circuits'),
      p('**Method:** label every intermediate wire, write a column for each in the truth table, and work from the inputs to the output. To write an expression, work from the inputs forward, writing each gate\'s output in terms of its inputs, using brackets to show the order. For Q = (A · B) + ¬C: an AND gate on A and B, a NOT on C, then an OR combining them.'),
      ex('Example 2.1', 'Complete the truth table for Q = ¬(A + B) · C when A = 0, B = 1, C = 1 and when A = 0, B = 0, C = 1.', ['First row: A + B = 1, NOT gives 0, 0 · 1 = 0', 'Second row: A + B = 0, NOT gives 1, 1 · 1 = 1'], 'Q = 0, then Q = 1'),
      h('Skill 3: half and full adders'),
      diagram(halfAdderPic, 'A half adder: XOR gives the sum bit, AND gives the carry.'),
      p('**Why XOR and AND:** adding two bits gives 0 + 0 = 00, 0 + 1 = 01, 1 + 0 = 01, 1 + 1 = 10. The sum column is 1 when the inputs differ (XOR); the carry column is 1 only when both are 1 (AND). A half adder cannot accept a carry from a previous column, so for multi-bit addition we need a full adder.'),
      diagram(fullAdderPic, 'A full adder adds A, B and a carry in.'),
      table(['A', 'B', 'Cᵢₙ', 'S', 'Cₒᵤₜ'], [['0', '0', '0', '0', '0'], ['0', '0', '1', '1', '0'], ['0', '1', '0', '1', '0'], ['0', '1', '1', '0', '1'], ['1', '0', '0', '1', '0'], ['1', '0', '1', '0', '1'], ['1', '1', '0', '0', '1'], ['1', '1', '1', '1', '1']]),
      mistake('A half adder has two inputs; a full adder has three (A, B and carry-in). The sum of a full adder is A ⊕ B ⊕ Cᵢₙ and the carry-out is A · B + Cᵢₙ · (A ⊕ B).'),
      h('Skill 4: the D-type flip-flop'),
      diagram(flipflopPic, 'The output Q only changes on a rising clock edge, copying D at that instant.'),
      p('A D-type flip-flop has a data input D, a clock input and output Q. **On each rising edge of the clock, Q takes the value of D, and holds it until the next rising edge**, however D changes in between. This makes it a 1-bit memory unit. Groups of flip-flops form registers, and because every flip-flop updates on the same clock edge, the whole processor stays synchronised.'),
      watch('In a timing diagram, ignore changes in D between clock edges. Only the value of D at the moment of each rising edge matters.'),
      exercise('Exercise D · Logic gates', [
        q('Write the truth table for NOR.', '00→1, 01→0, 10→0, 11→0'),
        q('Write a Boolean expression for a circuit where A and B go into a NAND gate whose output is ORed with C.', 'Q = ¬(A · B) + C'),
        q('Draw (describe) a circuit for Q = (A ⊕ B) · ¬C.', 'XOR on A, B; NOT on C; AND combining the two'),
        q('Use the full adder truth table to find S and Cₒᵤₜ for 1 + 1 + 1.', 'S = 1, Cₒᵤₜ = 1 (1 + 1 + 1 = 11₂)', undefined, 'P'),
        q('Explain why a D-type flip-flop can be used as a memory unit.', 'Stores the value of D at a clock edge and holds it until the next edge, regardless of changes to D', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Draw the logic circuit for a half adder and complete its truth table. [3]', 3, ['XOR gate for sum (B1)', 'AND gate for carry, inputs shared correctly (B1)', 'Correct truth table (B1)']),
      exam('Describe the operation of an edge-triggered D-type flip-flop. [2]', 2, ['Output Q takes the value of the D input when the clock changes (rising edge) (B1)', 'Q holds / remembers this value until the next clock edge (B1)']),
      stretch('Ripple-carry adders', [p('Chaining n full adders, each passing its carry-out to the next one\'s carry-in, adds two n-bit numbers. The weakness is speed: the top bit cannot settle until the carry has rippled through every stage. Real processors use carry-lookahead adders that compute carries in parallel with extra logic, trading more gates for much less delay.')]),
      link('PMT\'s AQA CS 4.6 notes on logic gates are on the Notes tab.')
    ],
    summary: ['NOT, AND, OR, XOR, NAND, NOR: know symbols and truth tables', 'n inputs → 2ⁿ rows; label intermediate wires', 'Half adder: S = A ⊕ B, C = A · B', 'Full adder: S = A ⊕ B ⊕ Cᵢₙ; Cₒᵤₜ = AB + Cᵢₙ(A ⊕ B)', 'D-type flip-flop: Q copies D on rising clock edge; 1-bit memory'],
    checks: [mcq('lc-pgate-1', Y4, 2, 'The carry output of a half adder comes from…', ['an AND gate', 'an XOR gate', 'an OR gate', 'a NOT gate'], 'Carry only when both are 1.')],
    quiz: [
      mcq('lq-pgate-1', Y4, 1, 'NAND with inputs 1, 1 gives…', ['0', '1', 'either', 'undefined'], 'NOT(1 AND 1).'),
      mcq('lq-pgate-2', Y4, 2, 'The sum output of a half adder is…', ['A XOR B', 'A AND B', 'A OR B', 'NOT A'], 'Inputs differ.'),
      mcq('lq-pgate-3', Y4, 2, 'A full adder has how many inputs?', ['3', '2', '4', '1'], 'A, B, carry in.'),
      mcq('lq-pgate-4', Y4, 2, 'A D-type flip-flop output changes…', ['on the rising clock edge', 'whenever D changes', 'on every falling edge only', 'never'], 'Edge-triggered.'),
      short('lq-pgate-5', Y4, 2, 'Write the Boolean expression for the carry-out of a full adder.', ['Cₒᵤₜ = A · B + Cᵢₙ · (A ⊕ B)', '(or equivalent, e.g. AB + ACᵢₙ + BCᵢₙ)'], 'Expression.', 1)
    ]
  },

  {
    id: 'l-cs-boolean', topicId: Y5, subject: 'cs', title: 'Boolean algebra and De Morgan\'s laws', minutes: 45, mode: 'learn',
    intro: 'Simpler Boolean expressions mean fewer gates, which means cheaper, faster, cooler chips. This lesson covers the Boolean identities, De Morgan\'s laws, and step-by-step simplification of expressions, checked with truth tables.',
    blocks: [
      spec('Be familiar with the use of Boolean identities and De Morgan\'s laws to manipulate and simplify Boolean expressions (4.6.5.1)'),
      keyterms([['Identity', 'A rule that is true for all values, e.g. A · 1 = A.'], ['De Morgan\'s laws', '¬(A · B) = Ā + B̄ and ¬(A + B) = Ā · B̄.'], ['Absorption', 'A + A · B = A and A · (A + B) = A.'], ['Distributive law', 'A · (B + C) = A · B + A · C; also A + B · C = (A + B) · (A + C).']]),
      prior(['A AND 0 = ?', '0'], ['A OR 1 = ?', '1'], ['NOT NOT A = ?', 'A']),
      h('Skill 1: the identities'),
      table(['Rule', 'AND form', 'OR form'], [['Identity', 'A · 1 = A', 'A + 0 = A'], ['Null (annulment)', 'A · 0 = 0', 'A + 1 = 1'], ['Idempotent', 'A · A = A', 'A + A = A'], ['Complement', 'A · Ā = 0', 'A + Ā = 1'], ['Double negation', '¬¬A = A', ''], ['Commutative', 'A · B = B · A', 'A + B = B + A'], ['Associative', '(A · B) · C = A · (B · C)', '(A + B) + C = A + (B + C)'], ['Distributive', 'A · (B + C) = AB + AC', 'A + BC = (A + B)(A + C)'], ['Absorption', 'A · (A + B) = A', 'A + AB = A']]),
      p('**Why absorption works:** in A + AB, if A = 1 the whole thing is 1; if A = 0 both terms are 0. So the result always equals A, and the AB term adds nothing. Thinking through "what if A = 1, what if A = 0" is a quick way to check any identity.'),
      h('Skill 2: De Morgan\'s laws'),
      diagram(deMorganPic, 'A NAND gate is equivalent to an OR gate with inverted inputs.'),
      p('**Rule:** break the bar over a group, change the operator under it (· ↔ +), and put a bar over each part. ¬(A · B) = Ā + B̄; ¬(A + B) = Ā · B̄. **Why it is true:** "not (both)" means at least one is false; "not (either)" means both are false.'),
      ex('Example 2.1', 'Simplify ¬(Ā + B).', ['De Morgan: ¬(Ā + B) = ¬Ā · B̄', 'Double negation: ¬Ā = A'], 'A · B̄'),
      tryIt(mcq('lpbool-1', Y5, 2, '¬(A + B) is equivalent to…', ['Ā · B̄', 'Ā + B̄', 'A · B', '¬A + B'], 'De Morgan.')),
      h('Skill 3: simplifying'),
      ex('Example 3.1', 'Simplify A · B + A · B̄.', ['Factorise: A · (B + B̄)', 'Complement: B + B̄ = 1', 'Identity: A · 1 = A'], 'A'),
      ex('Example 3.2', 'Simplify A · B · C + A · B · C̄ + A · B̄ · C.', ['First two terms: A · B · (C + C̄) = A · B', 'Expression: A · B + A · B̄ · C = A · (B + B̄ · C)', 'B + B̄C = (B + B̄)(B + C) = B + C (distributive OR form)', 'So A · (B + C)'], 'A · B + A · C'),
      ex('Example 3.3', 'Simplify (A + B) · (A + B̄).', ['Distributive OR form backwards: (A + B)(A + B̄) = A + B · B̄', 'B · B̄ = 0', 'A + 0 = A'], 'A'),
      code(`A B C | ABC + ABC̄ + AB̄C | AB + AC
0 x x |        0          |    0
1 0 0 |        0          |    0
1 0 1 |        1          |    1
1 1 0 |        1          |    1
1 1 1 |        1          |    1`, 'Checking Example 3.2 with a truth table (x = any value).'),
      mistake('Do not "cancel" like ordinary algebra. A + A = A, not 2A, and A · A = A, not A². Boolean variables are only ever 0 or 1.'),
      tip('Show one rule per line and name it. Marks are given for each correct, justified step, and it is much easier to spot your own errors.'),
      exercise('Exercise E · Boolean algebra', [
        q('Simplify A + A · B.', 'A (absorption)'),
        q('Simplify A · (Ā + B).', 'AĀ + AB = 0 + AB = A · B'),
        q('Use De Morgan to write ¬(A · B̄) without a bar over a group.', 'Ā + B'),
        q('Simplify ¬(A · B) · (Ā + B).', '(Ā + B̄)(Ā + B) = Ā + B̄B = Ā', undefined, 'P'),
        q('Show that a NOR gate with both inputs connected to A acts as a NOT gate.', '¬(A + A) = ¬A (idempotent)', undefined, 'P'),
        q('Simplify (A + B) · (Ā + C) · (B + C) and verify with a truth table.', '(A + B)(Ā + C): consensus term (B + C) is redundant, so (A + B) · (Ā + C)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Simplify the expression A · B + A · B̄ + Ā · B. Show your working. [3]', 3, ['A(B + B̄) + ĀB (M1)', '= A + ĀB (A1)', '= A + B (distributive / absorption) (A1)']),
      exam('Use De Morgan\'s laws to show that ¬(Ā · B̄) = A + B. [2]', 2, ['¬(Ā · B̄) = ¬Ā + ¬B̄ (M1)', '= A + B by double negation (A1)']),
      stretch('Karnaugh maps', [p('For expressions with 3 or 4 variables, a Karnaugh map arranges the truth table in a grid where neighbouring cells differ by one bit. Grouping adjacent 1s in blocks of 1, 2, 4 or 8 reads off the simplest sum-of-products directly. It is not on the AQA spec, but it is a reliable way to check an algebraic simplification.')]),
      link('PMT\'s AQA CS 4.6 notes on Boolean algebra are on the Notes tab.')
    ],
    summary: ['Learn the identities: identity, null, idempotent, complement, double negation', 'Distributive (both forms) and absorption', 'De Morgan: break the bar, change the operator', 'Simplify one named rule per line', 'Check with a truth table'],
    checks: [mcq('lc-pbool-1', Y5, 2, 'A + A · B simplifies to…', ['A', 'B', 'A · B', 'A + B'], 'Absorption.')],
    quiz: [
      mcq('lq-pbool-1', Y5, 1, 'A · Ā =', ['0', '1', 'A', 'Ā'], 'Complement.'),
      mcq('lq-pbool-2', Y5, 2, '¬(A · B) =', ['Ā + B̄', 'Ā · B̄', 'A + B', 'A · B'], 'De Morgan.'),
      mcq('lq-pbool-3', Y5, 2, 'A · B + A · B̄ =', ['A', 'B', '1', '0'], 'A(B + B̄).'),
      mcq('lq-pbool-4', Y5, 3, 'A · B + A · B̄ + Ā · B =', ['A + B', 'A · B', 'A', '1'], 'A + ĀB = A + B.'),
      short('lq-pbool-5', Y5, 3, 'Simplify ¬(Ā + B), naming the rules used.', ['De Morgan: ¬Ā · B̄', 'Double negation: A · B̄'], 'Two steps.', 2)
    ]
  }
]
