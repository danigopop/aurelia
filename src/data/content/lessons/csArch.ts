import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, path, svg, text } from './svg'

// AQA 7517 section 4.7 (computer organisation and architecture): internal components and buses, the stored program
// concept, the processor and the fetch-execute cycle, instruction sets, addressing modes and AQA assembly language,
// interrupts and performance factors, input/output devices and secondary storage.
// Every number (2^n address spaces, the assembly traces, bit masks, rotational latency) was checked in Python.

const A1 = 'cs-arch-1', A2 = 'cs-arch-2', A3 = 'cs-arch-3', A4 = 'cs-arch-4', A5 = 'cs-arch-5', A6 = 'cs-arch-6'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })

const busPic = svg(660, 250, [
  box(30, 20, 140, 70, 'Processor', { color: col.gold }),
  box(260, 20, 140, 70, 'Main memory', { color: col.green }),
  box(490, 20, 140, 70, 'I/O controllers', { color: col.purple }),
  line(20, 140, 640, 140, { color: col.blue, width: 3 }), lbl(378, 132, 'Address bus (one way)', col.blue, 'start', 10),
  line(20, 175, 640, 175, { color: col.rose, width: 3 }), lbl(378, 167, 'Data bus (both ways)', col.rose, 'start', 10),
  line(20, 210, 640, 210, { color: col.gold, width: 3 }), lbl(378, 202, 'Control bus (both ways)', col.gold, 'start', 10),
  line(70, 90, 70, 140, { color: col.blue }), line(100, 90, 100, 175, { color: col.rose }), line(130, 90, 130, 210, { color: col.gold }),
  line(300, 90, 300, 140, { color: col.blue }), line(330, 90, 330, 175, { color: col.rose }), line(360, 90, 360, 210, { color: col.gold }),
  line(530, 90, 530, 140, { color: col.blue }), line(560, 90, 560, 175, { color: col.rose }), line(590, 90, 590, 210, { color: col.gold }),
  lbl(20, 238, 'Every component shares the same three buses. Only one transfer can use a bus at a time.', undefined, 'start', 10)
].join(''))

const harvardPic = svg(660, 200, [
  lbl(150, 18, 'Von Neumann', col.blue, 'middle', 12),
  box(90, 30, 120, 44, 'Processor', { color: col.gold }),
  box(70, 120, 160, 50, '', { color: col.green }), lbl(150, 140, 'One memory', col.green, 'middle', 11), lbl(150, 158, 'instructions + data', undefined, 'middle', 10),
  line(150, 74, 150, 120, { width: 3 }), lbl(158, 102, 'one set of buses', undefined, 'start', 9.5),
  lbl(480, 18, 'Harvard', col.rose, 'middle', 12),
  box(420, 30, 120, 44, 'Processor', { color: col.gold }),
  box(340, 120, 130, 50, '', { color: col.purple }), lbl(405, 140, 'Instruction', col.purple, 'middle', 11), lbl(405, 158, 'memory', undefined, 'middle', 10),
  box(500, 120, 130, 50, '', { color: col.green }), lbl(565, 140, 'Data', col.green, 'middle', 11), lbl(565, 158, 'memory', undefined, 'middle', 10),
  line(445, 74, 405, 120, { width: 3, color: col.purple }), line(515, 74, 565, 120, { width: 3, color: col.green }),
  lbl(480, 192, 'separate buses: fetch an instruction and data at the same time', undefined, 'middle', 9.5),
  lbl(150, 192, 'instructions and data take turns on the bus', undefined, 'middle', 9.5)
].join(''))

const storedPic = (() => {
  const rows: [string, string, string][] = [['0', 'LDR R0, 6', 'instruction'], ['1', 'LDR R1, 7', 'instruction'], ['2', 'ADD R2, R0, R1', 'instruction'], ['3', 'STR R2, 8', 'instruction'], ['4', 'HALT', 'instruction'], ['5', '…', ''], ['6', '25', 'data'], ['7', '17', 'data'], ['8', '42 (after running)', 'data']]
  const out: string[] = [lbl(40, 18, 'Address', undefined, 'start', 10), lbl(120, 18, 'Contents (all stored as binary)', undefined, 'start', 10)]
  rows.forEach(([a, c, k], i) => {
    const y = 26 + i * 22
    out.push(`<rect x="100" y="${y}" width="230" height="22" fill="${k === 'data' ? col.green : k ? col.purple : 'none'}" fill-opacity=".14" stroke="currentColor" stroke-opacity=".5"/>`, lbl(60, y + 15, a, undefined, 'middle', 10.5), lbl(112, y + 15, c, k === 'data' ? col.green : k ? col.purple : undefined, 'start', 10.5))
  })
  out.push(lbl(360, 70, 'Instructions and data sit in the', undefined, 'start', 10.5), lbl(360, 88, 'same memory, in the same format.', undefined, 'start', 10.5),
    lbl(360, 120, 'The processor fetches them one', undefined, 'start', 10.5), lbl(360, 138, 'at a time and executes them in order.', undefined, 'start', 10.5),
    lbl(360, 170, 'Only context tells 00000110 apart:', col.gold, 'start', 10.5), lbl(360, 188, 'fetched by the PC, it is an instruction.', col.gold, 'start', 10.5))
  return svg(660, 230, out.join(''))
})()

const cpuPic = svg(660, 250, [
  `<rect x="20" y="16" width="620" height="220" rx="12" fill="none" stroke="${col.gold}" stroke-width="1.6"/>`, lbl(32, 34, 'Processor', col.gold, 'start', 11.5),
  box(40, 50, 150, 54, 'Control unit', { color: col.purple }), box(40, 120, 150, 54, 'ALU', { color: col.rose }), box(40, 190, 150, 34, 'Clock', { color: col.faint }),
  box(220, 50, 120, 34, 'PC', { color: col.blue }), box(220, 92, 120, 34, 'CIR', { color: col.blue }), box(220, 134, 120, 34, 'MAR', { color: col.blue }), box(220, 176, 120, 34, 'MBR', { color: col.blue }),
  box(360, 50, 120, 34, 'Status register', { color: col.green, size: 11 }), box(360, 92, 120, 76, '', { color: col.green }), lbl(420, 120, 'General-purpose', col.green, 'middle', 10.5), lbl(420, 138, 'registers', col.green, 'middle', 10.5), lbl(420, 156, 'R0 … R12', undefined, 'middle', 10),
  lbl(500, 64, 'PC: address of next instruction', undefined, 'start', 9.5), lbl(500, 98, 'CIR: instruction being decoded', undefined, 'start', 9.5), lbl(500, 112, 'and executed', undefined, 'start', 9.5),
  lbl(500, 146, 'MAR: address to read/write', undefined, 'start', 9.5), lbl(500, 188, 'MBR: data or instruction just', undefined, 'start', 9.5), lbl(500, 202, 'read, or about to be written', undefined, 'start', 9.5),
  lbl(360, 196, 'SR: flags (zero, negative,', undefined, 'start', 9.5), lbl(360, 210, 'carry, overflow)', undefined, 'start', 9.5)
].join(''))

const fdePic = svg(660, 240, [
  box(20, 20, 190, 36, 'MAR ← [PC]', { color: col.blue }), lbl(230, 34, 'address sent along the address bus', undefined, 'start', 10),
  box(20, 66, 190, 36, 'PC ← [PC] + 1', { color: col.blue }), lbl(230, 80, 'ready for the next instruction', undefined, 'start', 10),
  box(20, 112, 190, 36, 'MBR ← [Memory]addressed', { color: col.blue, size: 11 }), lbl(230, 126, 'read signal on control bus; contents travel on data bus', undefined, 'start', 10),
  box(20, 158, 190, 36, 'CIR ← [MBR]', { color: col.blue }), lbl(230, 172, 'instruction copied into the CIR', undefined, 'start', 10),
  arrow(115, 56, 115, 66, { color: col.faint }), arrow(115, 102, 115, 112, { color: col.faint }), arrow(115, 148, 115, 158, { color: col.faint }),
  lbl(20, 214, 'Decode: control unit decodes the opcode in the CIR.', col.purple, 'start', 10.5),
  lbl(20, 232, 'Execute: carry it out (ALU, memory transfer, or change the PC for a branch). Then check for interrupts.', col.rose, 'start', 10.5),
  `<rect x="10" y="12" width="206" height="190" rx="10" fill="none" stroke="${col.blue}" stroke-dasharray="4 3" stroke-opacity=".6"/>`, lbl(14, 8, 'FETCH', col.blue, 'start', 9)
].join(''))

const instrPic = svg(660, 170, [
  ...Array.from({ length: 16 }, (_, i) => `<rect x="${40 + i * 36}" y="40" width="36" height="36" fill="${i < 5 ? col.purple : i < 6 ? col.gold : col.green}" fill-opacity=".16" stroke="currentColor" stroke-opacity=".5"/>`),
  ...'0010110000101010'.split('').map((b, i) => lbl(58 + i * 36, 63, b, undefined, 'middle', 12)),
  lbl(130, 30, 'Basic operation (5 bits)', col.purple, 'middle', 10.5), lbl(238, 100, 'Mode', col.gold, 'middle', 10.5), lbl(436, 30, 'Operand (10 bits)', col.green, 'middle', 10.5),
  lbl(130, 100, '2⁵ = 32 operations', undefined, 'middle', 10), lbl(238, 116, '0 direct', undefined, 'middle', 10), lbl(238, 130, '1 immediate', undefined, 'middle', 10), lbl(436, 100, 'value 0 to 1023, or an address', undefined, 'middle', 10),
  `<rect x="40" y="40" width="216" height="36" fill="none" stroke="${col.gold}" stroke-width="1.5"/>`, lbl(148, 152, 'Opcode = operation + addressing mode', col.gold, 'middle', 10.5)
].join(''))

const interruptPic = svg(660, 230, [
  box(20, 20, 150, 40, 'Execute instruction', { color: col.blue, size: 11 }),
  box(20, 90, 150, 40, 'Interrupt waiting?', { color: col.gold, size: 11 }),
  box(20, 160, 150, 40, 'Fetch next instruction', { color: col.blue, size: 11 }),
  arrow(95, 60, 95, 90, { color: col.faint }), arrow(95, 130, 95, 160, { color: col.faint }), lbl(102, 150, 'no', undefined, 'start', 10),
  path('M 20 180 Q -2 100 20 40', { color: col.faint }),
  arrow(170, 110, 230, 110, { color: col.rose }), lbl(176, 102, 'yes', col.rose, 'start', 10),
  box(232, 20, 190, 40, 'Save PC + registers on stack', { color: col.rose, size: 10.5 }),
  box(232, 90, 190, 40, 'Load ISR address into PC', { color: col.rose, size: 10.5 }),
  box(232, 160, 190, 40, 'Run the ISR', { color: col.rose, size: 11 }),
  line(326, 60, 326, 66), arrow(326, 60, 326, 90, { color: col.faint }), arrow(326, 130, 326, 160, { color: col.faint }),
  box(450, 160, 190, 40, 'Restore PC + registers', { color: col.green, size: 11 }), arrow(422, 180, 450, 180, { color: col.faint }),
  path('M 545 160 L 545 8 L 95 8', { color: col.green, dash: '4 3' }), arrow(95, 8, 95, 20, { color: col.green }), lbl(552, 100, 'carry on where it', col.green, 'start', 10), lbl(552, 114, 'left off', col.green, 'start', 10),
  lbl(232, 222, 'The saved state is called the volatile environment.', undefined, 'start', 10)
].join(''))

const hddPic = (() => {
  const out: string[] = []
  for (const r of [30, 52, 74, 96]) out.push(circle(130, 120, r, { opacity: 0.6 }))
  out.push(circle(130, 120, 8, { fill: 'currentColor' }))
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; out.push(line(130 + 30 * Math.cos(a), 120 + 30 * Math.sin(a), 130 + 96 * Math.cos(a), 120 + 96 * Math.sin(a), { opacity: 0.35 })) }
  out.push(`<path d="M ${130 + 74 * Math.cos(-0.785)} ${120 + 74 * Math.sin(-0.785)} A 74 74 0 0 1 ${130 + 74} 120 L ${130 + 52} 120 A 52 52 0 0 0 ${130 + 52 * Math.cos(-0.785)} ${120 + 52 * Math.sin(-0.785)} z" fill="${col.gold}" fill-opacity=".35" stroke="${col.gold}"/>`)
  out.push(line(290, 210, 200, 110, { color: col.purple, width: 4 }), circle(290, 210, 9, { color: col.purple }), circle(198, 108, 4, { fill: col.purple, color: col.purple }))
  out.push(path('M 40 24 A 120 120 0 0 1 120 10', { color: col.faint }), arrow(110, 11, 122, 10, { color: col.faint }), lbl(130, 14, 'spins at 7200 rpm', undefined, 'start', 10))
  out.push(lbl(320, 50, 'Track: one ring of the platter', undefined, 'start', 10.5), lbl(320, 70, 'Sector: a slice of a track (gold)', col.gold, 'start', 10.5),
    lbl(320, 100, 'Read/write head on an actuator arm', col.purple, 'start', 10.5), lbl(320, 118, 'floats nanometres above the surface', undefined, 'start', 10.5),
    lbl(320, 150, 'Access time = seek time (move the arm)', undefined, 'start', 10.5), lbl(320, 168, '+ rotational latency (wait for the sector)', undefined, 'start', 10.5),
    lbl(320, 200, 'Data: direction of magnetisation of tiny regions', undefined, 'start', 10.5))
  return svg(660, 240, out.join(''))
})()

const rfidPic = svg(660, 190, [
  box(30, 50, 150, 80, '', { color: col.blue }), lbl(105, 84, 'RFID reader', col.blue, 'middle', 11.5), lbl(105, 102, '+ antenna', undefined, 'middle', 10),
  path('M 196 70 q 12 20 0 40', { color: col.blue }), path('M 212 60 q 18 30 0 60', { color: col.blue }), path('M 228 50 q 24 40 0 80', { color: col.blue }),
  lbl(320, 40, '1. radio waves carry energy to the tag', col.blue, 'middle', 10),
  box(420, 55, 200, 70, '', { color: col.green }), lbl(520, 82, 'Passive tag', col.green, 'middle', 11.5), lbl(520, 100, 'microchip + coil antenna', undefined, 'middle', 10),
  path('M 404 80 q -12 10 0 20', { color: col.green }), path('M 388 72 q -18 18 0 36', { color: col.green }),
  lbl(320, 150, '2. induced current powers the chip', col.green, 'middle', 10), lbl(320, 168, '3. the tag sends its data back by radio', col.green, 'middle', 10)
].join(''))

export const csArchLessons: Lesson[] = [
  {
    id: 'l-cs-components', topicId: A1, subject: 'cs', title: 'Internal hardware components and buses', minutes: 40, mode: 'learn',
    intro: 'A computer is a processor, main memory and I/O controllers, joined by three buses. This lesson explains what each part does, why the address bus width fixes how much memory can be addressed, and how the Harvard and von Neumann architectures differ.',
    blocks: [
      spec('Have an understanding and knowledge of the basic internal components of a computer system (4.7.1.1)', 'Understand the role of the following components and how they relate to each other: processor, main memory, address bus, data bus, control bus, I/O controllers', 'Be able to explain the difference between von Neumann and Harvard architectures and describe where each is typically used', 'Understand the concept of addressable memory'),
      keyterms([['Processor', 'Fetches and executes instructions; contains the control unit, ALU, clock and registers.'], ['Main memory', 'Holds the instructions and data currently in use; directly accessible by the processor.'], ['Bus', 'A set of parallel wires connecting components, used to transfer signals.'], ['I/O controller', 'An interface between the processor and a peripheral device, translating signals and handling timing.'], ['Addressable memory', 'Each memory location has a unique address; the address bus width limits how many there can be.']]),
      prior(['How many patterns can 8 bits make?', '2⁸ = 256'], ['How many bytes in 1 KiB?', '1024'], ['What does RAM lose when power is removed?', 'Its contents (it is volatile)']),
      p('Think of the computer as a small town. The **processor** is the workshop, **main memory** is the warehouse where every shelf has a numbered address, and the **I/O controllers** are the loading bays where goods arrive from or leave to the outside world. The **buses** are the roads between them.'),
      h('Skill 1: the three buses'),
      diagram(busPic, 'The system bus is three buses shared by every component.'),
      table(['Bus', 'Carries', 'Direction', 'Why that direction'], [
        ['Address bus', 'The address of the memory location or I/O port to use', 'One way: processor → memory / I/O', 'Only the processor decides which location to access'],
        ['Data bus', 'Data and instructions being transferred', 'Both ways', 'Data is read into the processor and written out of it'],
        ['Control bus', 'Control signals: memory read, memory write, clock, interrupt request, bus request/grant, reset', 'Both ways', 'The processor sends commands; devices send back interrupts and acknowledgements']]),
      p('**A memory read, step by step:** the processor puts the address on the address bus, sends a *memory read* signal along the control bus, and the memory puts the contents of that location on the data bus for the processor to collect. A write is the same, but the processor puts the data on the data bus and sends *memory write*.'),
      tryIt(mcq('lpcomp-1', A1, 1, 'Which bus is unidirectional?', ['Address bus', 'Data bus', 'Control bus', 'All three'], 'Addresses only ever come from the processor.')),
      h('Skill 2: addressable memory and bus widths'),
      p('Each wire of the address bus carries one bit, so an address bus **n bits wide can carry 2ⁿ different addresses**. That is the maximum number of memory locations the processor can address. The data bus width is how many bits move in one transfer, so a wider data bus moves more data per cycle.'),
      ex('Example 2.1', 'A processor has a 16-bit address bus and each address holds one byte. What is the maximum addressable memory?', ['Number of addresses = 2¹⁶ = 65 536', 'Each holds 1 byte, so 65 536 bytes', '65 536 ÷ 1024 = 64'], '64 KiB'),
      ex('Example 2.2', 'Why can a 32-bit address bus address 4 GiB but no more?', ['2³² = 4 294 967 296 addresses', '4 294 967 296 bytes ÷ 1024³ = 4 GiB', 'Any further location would need a 33rd address bit, and there is no wire for it'], 'There are only 2³² distinct addresses'),
      mistake('Adding one wire to the address bus **doubles** the addressable memory; it does not add one location. 2ⁿ⁺¹ = 2 × 2ⁿ.'),
      h('Skill 3: I/O controllers'),
      p('Peripherals (keyboards, drives, printers) work at different speeds and use different voltages and signals from the processor. An **I/O controller** sits between them: it has its own small processor and memory, converts signals, buffers data, and connects to the system buses through an I/O port. Without it the processor would need to understand every device\'s electronics directly.'),
      h('Skill 4: von Neumann and Harvard'),
      diagram(harvardPic, 'Von Neumann shares one memory and bus; Harvard separates instructions and data.'),
      table(['', 'Von Neumann', 'Harvard'], [['Memory', 'One memory for instructions and data', 'Separate instruction and data memories'], ['Buses', 'One set, shared', 'Separate sets'], ['Speed', 'Instructions and data compete for the bus (the von Neumann bottleneck)', 'Fetch an instruction and read data at the same time'], ['Flexibility', 'Memory freely shared between code and data', 'Memories can differ in size and word length, e.g. read-only instruction memory'], ['Typical use', 'General-purpose PCs, laptops, servers', 'Embedded systems and digital signal processors, e.g. washing machine controllers, audio processors']]),
      p('**Why embedded systems like Harvard:** their program never changes, so it can live in fast read-only memory with its own bus, while a small RAM holds data. Parallel access gives predictable, fast performance. Modern PCs are actually hybrids: von Neumann for main memory, but with separate instruction and data caches inside the processor.'),
      watch('"Describe where each is typically used" needs a named example. "Embedded systems such as a microwave controller, or DSPs" earns the mark; "small computers" does not.'),
      exercise('Exercise A · Components and buses', [
        q('State the purpose of the control bus.', 'Carries control signals (e.g. memory read/write, clock, interrupts) to coordinate components'),
        q('A processor has a 24-bit address bus with byte-addressable memory. Find the maximum memory in MiB.', '2²⁴ = 16 777 216 bytes = 16 MiB'),
        q('Explain why the address bus is one-way.', 'Only the processor selects locations; memory and I/O never need to send an address to the processor'),
        q('Give one advantage of Harvard architecture and one typical use.', 'Instructions and data fetched simultaneously, so faster; used in embedded systems / DSPs', undefined, 'P'),
        q('Explain the role of an I/O controller.', 'Interface between processor and device: converts signals, handles speed differences, buffers data', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how increasing the width of the address bus affects a computer system. [2]', 2, ['More memory locations can be addressed (B1)', 'Each extra line doubles the number of addressable locations / 2ⁿ (B1)']),
      exam('Compare the von Neumann and Harvard architectures. [4]', 4, ['Von Neumann: single memory for instructions and data (B1)', 'Harvard: separate memories / buses for instructions and data (B1)', 'Harvard can fetch instruction and data simultaneously so faster (B1)', 'Von Neumann used in general-purpose computers; Harvard in embedded systems / DSPs (B1)']),
      stretch('Memory-mapped I/O', [p('Some systems give I/O devices addresses within the same address space as memory, so the same LDR and STR instructions talk to devices. This simplifies the instruction set but takes addresses away from memory. The alternative, port-mapped I/O, uses separate instructions and a separate address space.')]),
      link('PMT\'s AQA CS 4.7 notes on internal hardware components are on the Notes tab.')
    ],
    summary: ['Processor, main memory and I/O controllers joined by buses', 'Address bus: one-way; n lines → 2ⁿ addresses', 'Data bus: two-way; wider moves more per transfer', 'Control bus: two-way; read/write, clock, interrupts', 'Von Neumann: shared memory/bus (PCs); Harvard: separate (embedded, DSP)'],
    checks: [mcq('lc-pcomp-1', A1, 1, 'Adding one line to the address bus…', ['doubles the addressable memory', 'adds one address', 'widens the data bus', 'has no effect'], '2ⁿ⁺¹ = 2 × 2ⁿ.')],
    quiz: [
      mcq('lq-pcomp-1', A1, 1, 'The data bus carries…', ['data and instructions, both ways', 'addresses, one way', 'only control signals', 'power'], 'Two-way data transfer.'),
      num('lq-pcomp-2', A1, 2, 'How many addresses can a 20-bit address bus carry?', 1048576, 0, '2²⁰ = 1 048 576.'),
      mcq('lq-pcomp-3', A1, 2, 'Which is a control bus signal?', ['Memory write', 'An address', 'An instruction', 'A data value'], 'Control signal.'),
      mcq('lq-pcomp-4', A1, 2, 'Harvard architecture is typically used in…', ['embedded systems and DSPs', 'general-purpose desktop PCs only', 'web servers only', 'no real systems'], 'Fixed programs, fast parallel access.'),
      short('lq-pcomp-5', A1, 3, 'Explain what is meant by the von Neumann bottleneck.', ['Instructions and data share one bus/memory (B1)', 'So they cannot be transferred at the same time, limiting speed (B1)'], 'Shared bus.', 2)
    ]
  },
  {
    id: 'l-cs-storedprogram', topicId: A2, subject: 'cs', title: 'The stored program concept', minutes: 25, mode: 'learn',
    intro: 'Before stored programs, changing what a computer did meant rewiring it. This short lesson states the stored program concept exactly as AQA wants it and explains why it made general-purpose computers possible.',
    blocks: [
      spec('Be able to describe the stored program concept: machine code instructions stored in main memory are fetched and executed serially by a processor that performs arithmetic and logical operations (4.7.2)'),
      keyterms([['Stored program concept', 'Machine code instructions stored in main memory are fetched and executed serially by a processor that performs arithmetic and logical operations.'], ['Serially', 'One after another, in sequence.'], ['Machine code', 'Binary instructions the processor can execute directly.']]),
      prior(['Where is a running program held?', 'Main memory (RAM)'], ['What is machine code made of?', 'Binary instructions']),
      h('The definition, word by word'),
      diagram(storedPic, 'A five-instruction program and its data in the same memory.'),
      table(['Phrase', 'What it means'], [['Machine code instructions', 'The program is binary that the processor executes directly'], ['stored in main memory', 'The program is held in memory alongside its data, not in wiring'], ['fetched and executed', 'Each instruction is brought into the processor, then carried out'], ['serially', 'One at a time, in order (unless a branch changes the order)'], ['by a processor that performs arithmetic and logical operations', 'The ALU does the actual computation']]),
      p('**Why it mattered:** if the program is just data in memory, a new program can be loaded in seconds, so the same machine can be a word processor one minute and a game the next. It also means programs can load, translate or even generate other programs, which is exactly what compilers and operating systems do.'),
      p('**Consequence:** because instructions and data are stored the same way, the processor cannot tell them apart by looking. A byte is treated as an instruction only because the program counter pointed at it. A bug that makes the PC jump into data makes the processor execute nonsense.'),
      watch('Learn the AQA wording exactly. Answers that leave out "main memory", "fetched and executed" or "serially" regularly lose marks.'),
      tryIt(mcq('lpspc-1', A2, 1, 'In the stored program concept, instructions are held in…', ['main memory, with the data', 'the ALU', 'separate wiring', 'secondary storage only'], 'Main memory.')),
      exercise('Exercise B · Stored programs', [
        q('State the stored program concept.', 'Machine code instructions stored in main memory are fetched and executed serially by a processor that performs arithmetic and logical operations'),
        q('Explain one advantage of storing programs in memory rather than in hardware.', 'Programs can be changed simply by loading new instructions; the same hardware runs many programs', undefined, 'P'),
        q('How does the processor know whether a memory location holds an instruction or data?', 'It cannot tell from the contents; it is an instruction if it is fetched via the PC', undefined, 'E')
      ]),
      h('Exam question'),
      exam('Describe the stored program concept. [2]', 2, ['Machine code instructions / program stored in main memory (B1)', 'Instructions fetched and executed serially / one at a time by the processor (B1)']),
      stretch('Self-modifying code', [p('Because instructions are data, a program can overwrite its own instructions while running. Early programmers used this to save memory; today it is avoided because it is hard to debug and defeats caching, and many systems mark code memory as read-only to stop malware doing it.')]),
      link('PMT\'s AQA CS 4.7 notes on the stored program concept are on the Notes tab.')
    ],
    summary: ['Instructions stored in main memory with data', 'Fetched and executed serially', 'Processor performs arithmetic and logical operations', 'New program = load new instructions', 'Instruction vs data decided only by how it is used'],
    checks: [mcq('lc-pspc-1', A2, 1, '"Serially" means instructions are executed…', ['one after another', 'all at once', 'in random order', 'only once each'], 'In sequence.')],
    quiz: [
      mcq('lq-pspc-1', A2, 1, 'Which is part of the stored program concept?', ['Instructions are fetched and executed serially', 'Programs are stored in the ALU', 'Data and instructions use separate memories', 'Programs run directly from the hard disk'], 'Definition.'),
      mcq('lq-pspc-2', A2, 2, 'A key benefit of the stored program concept is…', ['the same hardware can run different programs', 'no memory is needed', 'programs run without a processor', 'instructions never change'], 'Flexibility.'),
      short('lq-pspc-3', A2, 2, 'State the stored program concept.', ['Machine code instructions stored in main memory (B1)', 'fetched and executed serially by a processor that performs arithmetic and logical operations (B1)'], 'Definition.', 2)
    ]
  },
  {
    id: 'l-cs-fde', topicId: A3, subject: 'cs', title: 'The processor, its registers and the fetch-execute cycle', minutes: 45, mode: 'learn',
    intro: 'This lesson opens up the processor: the control unit, ALU, clock and the dedicated registers. Then it follows one instruction through the fetch-decode-execute cycle, using register transfer notation, so you can describe every step as the mark scheme wants.',
    blocks: [
      spec('Explain the role and operation of a processor and its major components: arithmetic logic unit, control unit, clock, general-purpose registers, dedicated registers (program counter, current instruction register, memory address register, memory buffer register, status register) (4.7.3.1)', 'Explain how the fetch-execute cycle is used to execute machine code programs including the stages in the cycle (fetch, decode, execute) and details of registers used (4.7.3.2)'),
      keyterms([['ALU', 'Arithmetic logic unit: performs arithmetic (add, subtract) and logical (AND, OR, shifts, comparisons) operations.'], ['Control unit', 'Decodes instructions and sends control signals to coordinate the processor and other components.'], ['Clock', 'Generates a regular pulse; every operation is synchronised to it.'], ['Register', 'A very fast storage location inside the processor.'], ['Register transfer notation', 'MAR ← [PC] means "copy the contents of the PC into the MAR".']]),
      prior(['Which bus is one-way?', 'The address bus'], ['What is the stored program concept?', 'Instructions in memory fetched and executed serially']),
      h('Skill 1: the components'),
      diagram(cpuPic, 'The main components inside the processor.'),
      table(['Component', 'Role'], [
        ['Control unit', 'Decodes the instruction in the CIR and sends control signals (e.g. to the ALU, memory read/write) in the right order'],
        ['ALU', 'Carries out arithmetic and logical operations, and comparisons that set the status flags'],
        ['Clock', 'Sends regular pulses; each step of the cycle happens on a pulse. 3.2 GHz = 3.2 × 10⁹ pulses per second'],
        ['General-purpose registers', 'Hold data being worked on, so the processor does not keep going back to memory'],
        ['Program counter (PC)', 'Holds the address of the next instruction to be fetched'],
        ['Current instruction register (CIR)', 'Holds the instruction currently being decoded and executed'],
        ['Memory address register (MAR)', 'Holds the address of the memory location about to be read from or written to'],
        ['Memory buffer register (MBR)', 'Holds data just read from memory, or about to be written to it'],
        ['Status register (SR)', 'Holds flags set by the last operation: zero, negative, carry, overflow; also interrupt state']]),
      p('**Why have the MAR and MBR at all?** The address bus is connected to the MAR and the data bus to the MBR. Every memory transfer has to pass through them, which keeps the connection between processor and buses in one place and lets the rest of the processor carry on while a transfer completes.'),
      tryIt(mcq('lpfde-1', A3, 1, 'Which register holds the address of the next instruction?', ['PC', 'CIR', 'MBR', 'SR'], 'Program counter.')),
      h('Skill 2: the fetch-execute cycle'),
      diagram(fdePic, 'The fetch stage in register transfer notation, then decode and execute.'),
      p('**Fetch.** The address in the PC is copied to the MAR and sent along the address bus. The control unit sends a memory read signal along the control bus. The contents of that address come back along the data bus into the MBR. The PC is incremented so it points at the next instruction. The instruction is copied from the MBR into the CIR.'),
      p('**Decode.** The control unit splits the instruction in the CIR into opcode and operand, and works out what has to happen.'),
      p('**Execute.** The instruction is carried out. For LDR R0, 100: MAR ← 100, memory read, MBR ← [100], R0 ← [MBR]. For ADD: the ALU adds two registers. For a branch: the PC is overwritten with a new address, so the next fetch comes from there. At the end of the cycle the processor checks for interrupts.'),
      ex('Example 2.1', 'The PC holds 200. Memory location 200 holds the instruction LDR R1, 350, and location 350 holds 17. Give the contents of PC, MAR, MBR, CIR and R1 after the instruction has been executed.', ['Fetch: MAR ← 200; MBR ← LDR R1, 350; PC ← 201; CIR ← LDR R1, 350', 'Execute: MAR ← 350; MBR ← 17; R1 ← 17'], 'PC = 201, MAR = 350, MBR = 17, CIR = LDR R1, 350, R1 = 17'),
      mistake('The PC is incremented during the **fetch** stage, before execution. That is why a branch instruction can simply overwrite it, and why the PC always points one instruction ahead of the one running.'),
      watch('Use register names in full the first time ("memory address register (MAR)") and say which bus is used. "The address goes to memory" scores less than "the contents of the PC are copied to the MAR and sent along the address bus".'),
      exercise('Exercise C · Fetch-execute', [
        q('State the role of the status register.', 'Holds flags about the result of the last operation, e.g. zero, negative, carry, overflow'),
        q('Describe the fetch stage using register transfer notation.', 'MAR ← [PC]; PC ← [PC] + 1; MBR ← [Memory]addressed; CIR ← [MBR]'),
        q('Which register is connected to the data bus?', 'The MBR'),
        q('PC = 50, location 50 holds STR R2, 90, R2 = 8. Give PC, MAR, MBR after execution.', 'PC = 51, MAR = 90, MBR = 8 (and location 90 now holds 8)', undefined, 'P'),
        q('Explain why the PC is incremented before the instruction is executed.', 'So it already points to the next instruction; a branch can then simply overwrite it', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe the fetch stage of the fetch-execute cycle. [4]', 4, ['Contents of PC copied to MAR (B1)', 'Address sent along address bus and read signal along control bus (B1)', 'Contents of addressed location sent along data bus to MBR (B1)', 'PC incremented AND contents of MBR copied to CIR (B1)']),
      exam('Explain the role of the control unit. [2]', 2, ['Decodes instructions (B1)', 'Sends control signals to coordinate / synchronise components (B1)']),
      stretch('Pipelining', [p('While one instruction executes, the next can be decoded and the one after fetched. This pipelining keeps every part of the processor busy, ideally finishing one instruction per clock cycle. A branch wrecks it: the instructions already fetched behind the branch are wrong and must be thrown away, which is why processors include branch predictors.')]),
      link('PMT\'s AQA CS 4.7 notes on the processor and fetch-execute cycle are on the Notes tab.')
    ],
    summary: ['CU decodes and coordinates; ALU computes; clock synchronises', 'PC: next address; CIR: current instruction; MAR: address; MBR: data; SR: flags', 'Fetch: MAR ← [PC], PC ← [PC]+1, MBR ← [Memory], CIR ← [MBR]', 'Decode: CU splits opcode/operand', 'Execute, then check for interrupts'],
    checks: [mcq('lc-pfde-1', A3, 2, 'Data read from memory first arrives in the…', ['MBR', 'MAR', 'PC', 'CIR'], 'Connected to the data bus.')],
    quiz: [
      mcq('lq-pfde-1', A3, 1, 'Which component performs comparisons?', ['ALU', 'Clock', 'MAR', 'Address bus'], 'Arithmetic and logic.'),
      mcq('lq-pfde-2', A3, 2, 'The first step of fetch is…', ['MAR ← [PC]', 'CIR ← [MBR]', 'PC ← [PC] + 1', 'MBR ← [MAR]'], 'Copy the address.'),
      mcq('lq-pfde-3', A3, 2, 'The CIR holds…', ['the instruction being decoded and executed', 'the next address', 'flags', 'the clock speed'], 'Current instruction.'),
      mcq('lq-pfde-4', A3, 2, 'A branch instruction changes the…', ['PC', 'MBR only', 'clock', 'address bus width'], 'Next fetch address.'),
      short('lq-pfde-5', A3, 3, 'Explain the role of the MAR and MBR.', ['MAR holds the address to be read from / written to (B1)', 'MBR holds data read from memory or to be written to memory (B1)'], 'Registers.', 2)
    ]
  },
  {
    id: 'l-cs-assembly', topicId: A4, subject: 'cs', title: 'Instruction sets, addressing modes and assembly language', minutes: 55, mode: 'learn',
    intro: 'Paper 2 can ask you to read, trace and write assembly code using the AQA instruction set given in the exam. This lesson covers instruction formats, immediate and direct addressing, every operation in the AQA set (including the logical and shift operations), and how to write loops and selection with branches.',
    blocks: [
      spec('Understand the term "processor instruction set" and know that an instruction set is processor specific; know that instructions consist of an opcode and one or more operands (value, memory address or register) (4.7.3.3)', 'Understand and apply immediate and direct addressing modes (4.7.3.4)', 'Understand and apply the basic machine-code operations of load, add, subtract, store, branching (conditional and unconditional), compare, logical bitwise operators (AND, OR, NOT, XOR), logical shift right, shift left, halt; use the basic machine-code operations above when machine-code instructions are expressed in mnemonic form, assembly language, using immediate and direct addressing (4.7.3.5)'),
      keyterms([['Instruction set', 'All the instructions a particular processor can execute; processor specific.'], ['Opcode', 'The part of an instruction giving the operation (and addressing mode).'], ['Operand', 'The part giving the data, register or memory address the operation uses.'], ['Immediate addressing', 'The operand is the actual value to use (written #n).'], ['Direct addressing', 'The operand is the memory address holding the value.']]),
      prior(['10110110 AND 00001111', '00000110'], ['Shift 00000101 left by 1', '00001010 (×2)'], ['2¹⁰', '1024']),
      h('Skill 1: instruction format'),
      diagram(instrPic, 'An example 16-bit instruction format. Real formats vary between processors.'),
      p('Every instruction is an **opcode** followed by one or more **operands**. The opcode encodes the basic operation and often the addressing mode. With 5 bits for the operation there can be 2⁵ = 32 different operations; with 10 operand bits, an immediate value can be 0 to 1023, or a direct address can reach 2¹⁰ = 1024 locations. Instruction sets are **processor specific**: machine code for one processor family will not run on another, because the opcodes mean different things.'),
      h('Skill 2: immediate and direct addressing'),
      table(['Instruction', 'Mode', 'Meaning'], [['MOV R0, #25', 'Immediate', 'Put the value 25 into R0'], ['LDR R0, 25', 'Direct', 'Load the value stored at memory address 25 into R0'], ['ADD R1, R1, #3', 'Immediate', 'R1 ← R1 + 3'], ['CMP R2, #0', 'Immediate', 'Compare R2 with the number 0']]),
      p('**Why both exist:** immediate is fastest (no memory access during execute) but the value is fixed in the program and limited by the operand size. Direct lets the program work on data that changes, stored in memory, at the cost of an extra memory read.'),
      mistake('In the AQA set, `<operand2>` is either `#n` (immediate) or a register `Rm`. LDR and STR always take a memory address (direct). `LDR R0, #5` is not valid AQA syntax: use `MOV R0, #5`.'),
      tryIt(mcq('lpasm-1', A4, 1, 'In ADD R1, R2, #7, the #7 uses…', ['immediate addressing', 'direct addressing', 'indexed addressing', 'indirect addressing'], '# means the value itself.')),
      h('Skill 3: the AQA instruction set'),
      table(['Mnemonic', 'Effect'], [
        ['LDR Rd, <memory ref>', 'Load the value at the memory address into register d'], ['STR Rd, <memory ref>', 'Store the value in register d at the memory address'],
        ['ADD Rd, Rn, <operand2>', 'Rd ← Rn + operand2'], ['SUB Rd, Rn, <operand2>', 'Rd ← Rn − operand2'], ['MOV Rd, <operand2>', 'Copy operand2 into Rd'],
        ['CMP Rn, <operand2>', 'Compare Rn with operand2 (sets flags for the next branch)'],
        ['B <label>', 'Always branch to label'], ['B<condition> <label>', 'Branch if the last comparison was EQ, NE, GT or LT'],
        ['AND / ORR / EOR Rd, Rn, <operand2>', 'Bitwise AND / OR / XOR'], ['MVN Rd, <operand2>', 'Bitwise NOT of operand2 into Rd'],
        ['LSL / LSR Rd, Rn, <operand2>', 'Logical shift Rn left / right by operand2 places'], ['HALT', 'Stop execution']]),
      p('The exam paper gives you this table, so the skill being tested is using it. Labels mark a line so branches can jump to it, written `loop:` at the line and `BNE loop` in the branch.'),
      h('Skill 4: sequence, selection and iteration'),
      code('LDR R0, 100\nLDR R1, 101\nADD R2, R0, R1\nSTR R2, 102\nHALT', 'Sequence: add the numbers at addresses 100 and 101 and store the total at 102.'),
      code('      LDR R0, 100\n      CMP R0, #50\n      BGT big\n      MOV R1, #0\n      B done\nbig:  MOV R1, #1\ndone: STR R1, 101\n      HALT', 'Selection: store 1 at address 101 if the value at 100 is more than 50, otherwise store 0.'),
      p('**Why the `B done`:** without it, after setting R1 to 0 the program would fall straight through into `big:` and overwrite R1 with 1. Every IF-ELSE in assembly needs an unconditional branch to skip the other branch.'),
      code('      MOV R0, #0      ; total\n      MOV R1, #1      ; counter\nloop: ADD R0, R0, R1\n      ADD R1, R1, #1\n      CMP R1, #11\n      BNE loop\n      STR R0, 200\n      HALT', 'Iteration: add 1 + 2 + … + 10 and store the total (55) at address 200.'),
      ex('Example 4.1 (trace)', 'Trace the program: MOV R0, #6 / MOV R1, #0 / loop: ADD R1, R1, R0 / SUB R0, R0, #2 / CMP R0, #0 / BGT loop / HALT. Give R0 and R1 at the end.', ['Start: R0 = 6, R1 = 0', 'Pass 1: R1 = 6, R0 = 4; 4 > 0 so loop', 'Pass 2: R1 = 10, R0 = 2; 2 > 0 so loop', 'Pass 3: R1 = 12, R0 = 0; 0 is not > 0 so stop'], 'R0 = 0, R1 = 12'),
      h('Skill 5: bitwise operations and shifts'),
      table(['Operation', 'Example', 'Use'], [['AND (mask)', '10110110 AND 00001111 = 00000110', 'Keep chosen bits, clear the rest (e.g. read the low 4 bits)'], ['ORR', '10110110 OR 00000001 = 10110111', 'Set chosen bits to 1'], ['EOR', '10110110 XOR 11111111 = 01001001', 'Flip chosen bits'], ['MVN', 'NOT 00001111 = 11110000 (8-bit)', 'Invert every bit'], ['LSL #3', '00000101 → 00101000', 'Multiply by 2³ = 8 (5 → 40)'], ['LSR #1', '00101000 → 00010100', 'Integer divide by 2 (40 → 20)']]),
      p('**Why shifts multiply:** moving every bit one place left moves it into a column worth twice as much, so the value doubles. Logical shifts fill the empty end with 0s, and any bit shifted off the end is lost (into the carry flag), which is how overflow can occur.'),
      watch('A trace table needs a new row every time a value changes. Examiners award marks per correct row, so do not skip passes of a loop.'),
      exercise('Exercise D · Assembly language', [
        q('Explain the difference between MOV R1, #40 and LDR R1, 40.', 'MOV with # puts the value 40 into R1 (immediate); LDR loads the value stored at address 40 (direct)'),
        q('Write assembly to store the larger of the values at addresses 20 and 21 at address 22.', 'LDR R0, 20 / LDR R1, 21 / CMP R0, R1 / BGT first / STR R1, 22 / B end / first: STR R0, 22 / end: HALT'),
        q('What does AND R0, R0, #1 leave in R0, and why is that useful?', 'Just the least significant bit: 1 if R0 was odd, 0 if even'),
        q('R2 = 13. What is in R3 after LSL R3, R2, #2?', '52 (13 × 4)', undefined, 'P'),
        q('Write a loop that multiplies the value at address 50 by 3 using only ADD, and stores it at 51.', 'LDR R0, 50 / MOV R1, #0 / MOV R2, #0 / loop: ADD R1, R1, R0 / ADD R2, R2, #1 / CMP R2, #3 / BNE loop / STR R1, 51 / HALT', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain why an instruction set is processor specific. [2]', 2, ['Each processor family has its own set of opcodes / binary codes for operations (B1)', 'So machine code written for one will not run (correctly) on another (B1)']),
      exam('Write an assembly language program that reads values from addresses 100 and 101, subtracts the second from the first, and stores the result at 102 only if it is not zero. [4]', 4, ['LDR both values into registers (B1)', 'SUB in the correct order (B1)', 'CMP with #0 and a correct conditional branch (BEQ to skip) (B1)', 'STR to 102 and HALT (B1)']),
      stretch('Indexed and indirect addressing', [p('Other processors offer more modes. **Indirect**: the operand is an address that holds another address where the data is, useful for pointers. **Indexed**: the address is operand + the value in an index register, which steps through an array in a loop by incrementing the index register. These are not required by AQA but explain how high-level arrays become machine code.')]),
      link('PMT\'s AQA CS 4.7 notes on assembly language and addressing modes are on the Notes tab.')
    ],
    summary: ['Instruction = opcode (operation + mode) + operand(s)', 'Instruction sets are processor specific', 'Immediate #n: the value; direct: the address of the value', 'IF-ELSE needs CMP, a conditional branch and an unconditional B', 'AND masks, ORR sets, EOR flips; LSL ×2ⁿ, LSR ÷2ⁿ'],
    checks: [mcq('lc-pasm-1', A4, 2, 'LSL R0, R0, #1 has the effect of…', ['doubling R0', 'halving R0', 'clearing R0', 'inverting R0'], 'Shift left = ×2.')],
    quiz: [
      mcq('lq-pasm-1', A4, 1, 'LDR R0, 75 uses which addressing mode?', ['Direct', 'Immediate', 'Indexed', 'Indirect'], 'The operand is an address.'),
      num('lq-pasm-2', A4, 2, 'An instruction has an 8-bit operand used for direct addressing. How many memory locations can it address?', 256, 0, '2⁸ = 256.'),
      mcq('lq-pasm-3', A4, 2, 'Which instruction branches only if the last comparison found the values equal?', ['BEQ', 'BNE', 'B', 'BGT'], 'Equal.'),
      num('lq-pasm-4', A4, 2, 'R1 = 40. What is in R2 after LSR R2, R1, #2?', 10, 0, '40 ÷ 4 = 10.'),
      short('lq-pasm-5', A4, 3, 'Explain why EOR R0, R0, #255 inverts the lower 8 bits of R0.', ['XOR with 1 flips a bit (B1)', '255 = 11111111, so each of the lower 8 bits is XORed with 1 (B1)'], 'XOR mask.', 2)
    ]
  },
  {
    id: 'l-cs-interrupts', topicId: A5, subject: 'cs', title: 'Interrupts and factors affecting processor performance', minutes: 40, mode: 'learn',
    intro: 'Devices need the processor\'s attention at unpredictable moments. This lesson explains how interrupts and interrupt service routines work, why the processor state is saved, and then the six factors AQA lists that affect processor performance, each with the reason why.',
    blocks: [
      spec('Describe the role of interrupts and interrupt service routines (ISRs); their effect on the fetch-decode-execute cycle; and the need to save the volatile environment while the interrupt is being serviced (4.7.3.6)', 'Explain the effect on processor performance of: multiple cores, cache memory, clock speed, word length, address bus width, data bus width (4.7.3.7)'),
      keyterms([['Interrupt', 'A signal to the processor that a device or program needs attention.'], ['ISR', 'Interrupt service routine: the code that handles a particular interrupt.'], ['Volatile environment', 'The processor state (PC, registers, status register) that must be saved so the interrupted program can resume.'], ['Cache', 'Small, very fast memory inside or near the processor holding recently or frequently used instructions and data.'], ['Word length', 'The number of bits the processor handles as one unit.']]),
      prior(['Which register points to the next instruction?', 'PC'], ['What does the status register hold?', 'Flags from the last operation'], ['What does 3 GHz mean?', '3 × 10⁹ clock pulses per second']),
      h('Skill 1: interrupts'),
      p('Interrupts come from hardware (a key pressed, a printer out of paper, a disk transfer finished), from timers (the OS switching tasks) and from software errors (division by zero). Instead of the processor constantly checking every device (polling), the device sends an interrupt along the control bus and the processor responds when ready.'),
      diagram(interruptPic, 'At the end of each cycle the processor checks for an interrupt.'),
      p('**The sequence.** At the end of each fetch-execute cycle the processor checks for interrupts. If there is one, and its priority is higher than the current task, the processor saves the volatile environment (PC, status register and other registers) on the stack, loads the address of the right ISR into the PC, and runs the ISR. When the ISR finishes, the saved values are restored and the original program carries on exactly where it stopped.'),
      p('**Why save the volatile environment?** The ISR uses the same registers. Without saving them, the interrupted program would return with wrong values in its registers and the wrong PC, and would crash or give wrong results. Using a stack means interrupts can themselves be interrupted by higher-priority ones and still unwind in the right order.'),
      mistake('An interrupt is not handled instantly mid-instruction. The current instruction finishes first; the check happens at the end of the cycle.'),
      tryIt(mcq('lpirq-1', A5, 1, 'When an interrupt is accepted, the PC is loaded with…', ['the address of the ISR', 'zero', 'the interrupt priority', 'the value in the MBR'], 'Jump to the handler.')),
      h('Skill 2: processor performance'),
      table(['Factor', 'Effect', 'Why, and the limit'], [
        ['Multiple cores', 'Several instructions can run at once', 'Only helps if the software is written to split into parallel tasks; some tasks depend on previous results and cannot be split; overhead coordinating cores'],
        ['Cache memory', 'Bigger cache, fewer slow trips to main memory', 'Cache is much faster than RAM; more cache means a higher chance the data is already there. But larger caches are slightly slower to search and more expensive'],
        ['Clock speed', 'More cycles per second, more instructions per second', 'Each step happens on a pulse. Limited by heat; and if the processor waits for memory, a faster clock does not help'],
        ['Word length', 'Longer words process more bits per instruction', 'A 64-bit processor adds two 64-bit numbers in one operation; a 32-bit one needs several'],
        ['Address bus width', 'More addressable memory', 'n lines → 2ⁿ addresses; more RAM means less use of slow virtual memory'],
        ['Data bus width', 'More bits transferred per fetch', 'A 64-bit data bus moves twice as much per transfer as a 32-bit one, so fewer transfers are needed']]),
      ex('Example 2.1', 'A processor runs at 3.2 GHz. How long is one clock cycle?', ['Period = 1 ÷ frequency', '= 1 ÷ (3.2 × 10⁹)', '= 3.125 × 10⁻¹⁰ s'], '0.3125 ns'),
      p('**Doubling cores rarely doubles speed.** If 40% of a program must run in sequence, then even with infinitely many cores the run time can only fall to 40% of the original. This is Amdahl\'s law, and it is why "it has twice as many cores" earns only half the marks unless you add "if the task can be run in parallel".'),
      watch('"Explain the effect" questions want the effect AND the reason. "More cache makes it faster" is one mark; "because frequently used data can be fetched from cache instead of slower main memory" is the second.'),
      exercise('Exercise E · Interrupts and performance', [
        q('Give two examples of events that cause interrupts.', 'Any two: key press / mouse move, printer out of paper, data transfer complete, timer, error such as division by zero'),
        q('Explain why interrupts are checked at the end of the fetch-execute cycle.', 'So the current instruction completes and the state is consistent before switching'),
        q('Explain why the volatile environment is saved on a stack.', 'So it can be restored in reverse order, allowing interrupts to be interrupted by higher-priority ones'),
        q('Explain why a quad-core processor may not run a program four times faster than a single-core one.', 'Program may not be parallelisable / parts depend on previous results; overhead of coordinating cores; shared memory/bus limits', undefined, 'P'),
        q('A processor is upgraded from 2.5 GHz to 4.0 GHz but a memory-heavy program barely speeds up. Explain.', 'Processor spends time waiting for main memory; clock speed does not reduce memory access time (bottleneck elsewhere)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe how a processor handles an interrupt. [4]', 4, ['Checks for interrupts at end of each FDE cycle (B1)', 'Saves volatile environment / PC and registers on stack (B1)', 'Loads address of ISR into PC and executes ISR (B1)', 'Restores saved values and resumes original program (B1)']),
      exam('Explain how cache memory improves processor performance. [2]', 2, ['Stores frequently/recently used instructions/data (B1)', 'Faster to access than main memory, so fewer slow memory accesses (B1)']),
      stretch('Cache levels', [p('Processors use a hierarchy: a tiny L1 cache per core (a few cycles to access), a larger L2, and a big shared L3. Programs that reuse data they touched recently, or walk through memory in order, run far faster because their data stays in cache. This is why the order you loop through a 2D array can change run time several-fold.')]),
      link('PMT\'s AQA CS 4.7 notes on interrupts and processor performance are on the Notes tab.')
    ],
    summary: ['Interrupt: signal that a device/program needs attention', 'Checked at end of each FDE cycle', 'Save volatile environment on stack → load ISR address into PC → run ISR → restore', 'Performance: cores (if parallelisable), cache, clock speed', 'Word length, address bus width, data bus width'],
    checks: [mcq('lc-pirq-1', A5, 2, 'More cores help most when…', ['the task can be split into parallel parts', 'the task is strictly sequential', 'the clock is slow', 'the cache is empty'], 'Parallelism.')],
    quiz: [
      mcq('lq-pirq-1', A5, 1, 'The code run in response to an interrupt is the…', ['ISR', 'CIR', 'ALU', 'MBR'], 'Interrupt service routine.'),
      mcq('lq-pirq-2', A5, 2, 'Why is the volatile environment saved?', ['So the interrupted program can resume correctly', 'To speed up the clock', 'To clear the cache', 'To increase word length'], 'Registers will be overwritten.'),
      num('lq-pirq-3', A5, 2, 'A processor runs at 2.5 GHz. How many nanoseconds is one clock cycle?', 0.4, 0.001, '1 ÷ 2.5 × 10⁹ = 4 × 10⁻¹⁰ s.', 'ns'),
      mcq('lq-pirq-4', A5, 2, 'Increasing the data bus width…', ['transfers more bits per operation', 'adds more addresses', 'raises the clock speed', 'adds cores'], 'Wider transfers.'),
      short('lq-pirq-5', A5, 3, 'Explain how word length affects processor performance.', ['Longer word length means more bits processed in one operation (B1)', 'So large numbers / more data handled in fewer instructions (B1)'], 'Word length.', 2)
    ]
  },
  {
    id: 'l-cs-iostorage', topicId: A6, subject: 'cs', title: 'Input, output and secondary storage devices', minutes: 45, mode: 'learn',
    intro: 'AQA names four I/O devices whose principles of operation you must explain (barcode reader, digital camera, laser printer, RFID) and three kinds of secondary storage (hard disk, optical disk, solid-state). This lesson explains how each works physically and how to choose storage for a scenario.',
    blocks: [
      spec('Know the main characteristics, purposes and suitability of the devices and understand their principles of operation: barcode reader, digital camera, laser printer, RFID (4.7.4.1)', 'Explain the need for secondary storage within a computer system; know the main characteristics, purposes, suitability and understand the principles of operation of the following devices: hard disk, optical disk, solid-state disk (SSD); compare the capacity and speed of access of various media and make a judgement about their suitability for different applications (4.7.4.2)'),
      keyterms([['Photodiode', 'A sensor that converts light intensity into an electrical signal.'], ['CCD / CMOS sensor', 'A grid of light-sensitive photosites in a digital camera.'], ['Passive RFID tag', 'Has no battery; powered by the reader\'s radio field.'], ['Secondary storage', 'Non-volatile storage that keeps data when power is off.'], ['NAND flash', 'Solid-state memory storing bits as trapped charge in floating-gate transistors.']]),
      prior(['Is RAM volatile?', 'Yes'], ['What is a bitmap image made of?', 'Pixels, each a binary colour value'], ['What does an ADC do?', 'Converts an analogue signal to digital values']),
      h('Skill 1: barcode readers and digital cameras'),
      p('**Barcode reader.** A light source (laser or LEDs) shines on the barcode. Black bars absorb light; white spaces reflect it. A photodiode (or a row of CCD sensors) measures the reflected light, giving high and low signals as the beam crosses the code. The pattern of bar widths is converted into binary and then into the digits the code represents, which are looked up in a database. A check digit catches misreads. Laser scanners work at a distance and through a rotating mirror can read from many angles; CCD readers must be close.'),
      p('**Digital camera.** The lens focuses light onto a sensor (CCD or CMOS): a grid of millions of photosites, one per pixel. Each photosite builds up charge in proportion to the light falling on it. A colour filter over each photosite (red, green or blue, in a Bayer pattern) means each measures one colour; the missing colours are estimated from neighbours. An ADC converts each charge to a binary number, and the processor stores the result as a bitmap, often compressed as JPEG.'),
      h('Skill 2: laser printers and RFID'),
      p('**Laser printer.** A rotating drum is given an electrostatic charge. A laser, steered by a rotating mirror, scans across the drum and discharges the points where the image should be printed. Charged toner powder sticks only to those discharged areas. Paper, given a charge that attracts the toner more strongly, passes the drum and picks up the toner. Heated fuser rollers melt the toner onto the paper. The drum is then discharged and cleaned for the next page. Good for fast, high-volume, sharp text.'),
      diagram(rfidPic, 'A passive tag is powered by the reader\'s radio waves.'),
      p('**RFID.** A tag contains a microchip and a coil antenna. The reader sends radio waves; in a passive tag these induce a current in the coil, which powers the chip, and the chip sends its stored data back by radio. Passive tags work over centimetres to a few metres and are cheap (contactless cards, library books, stock). Active tags carry a battery and transmit over tens of metres (vehicle tolls, tracking containers). Unlike a barcode, RFID needs no line of sight, and many tags can be read at once.'),
      tryIt(mcq('lpio-1', A6, 1, 'Which is an advantage of RFID over barcodes?', ['No line of sight is needed', 'It needs no reader', 'Tags are always cheaper than printed barcodes', 'It works only by touch'], 'Radio passes through packaging.')),
      h('Skill 3: secondary storage'),
      p('**Why secondary storage is needed:** main memory is volatile and relatively small and expensive. Programs and files must survive power-off and be far larger than RAM, so they live on non-volatile secondary storage and are loaded into memory when needed.'),
      diagram(hddPic, 'A hard disk platter with its read/write head.'),
      p('**Hard disk drive.** Rigid platters coated in magnetic material spin at high speed (e.g. 7200 rpm). Data is stored as the direction of magnetisation of tiny regions, arranged in concentric **tracks** divided into **sectors**. A read/write head on an actuator arm moves across the platter and floats just above it. Access time is the **seek time** (moving the arm to the right track) plus the **rotational latency** (waiting for the sector to come round).'),
      ex('Example 3.1', 'A disk spins at 7200 rpm. Find the average rotational latency.', ['One rotation takes 60 ÷ 7200 = 0.00833 s', 'On average the sector is half a rotation away', '0.00833 ÷ 2 = 0.00417 s'], '4.17 ms'),
      p('**Optical disk.** Data is stored as **pits and lands** along a single spiral track. A laser shines on the track; lands reflect light back to a sensor while pits scatter it, and a change between pit and land represents a 1. Writeable discs (CD-R) use a dye layer the laser burns to change reflectivity; rewritable discs use a phase-change alloy that can switch back. Cheap and portable but slow and low capacity (CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB per layer).'),
      p('**Solid-state drive.** Uses NAND flash memory: each cell is a floating-gate transistor that traps charge to store a bit, keeping it without power. There are no moving parts, so access is very fast and almost equal for any location. Data is written in pages but erased only in whole blocks, so a controller manages where data goes and spreads writes evenly (**wear levelling**), because each cell survives a limited number of write cycles.'),
      table(['', 'HDD', 'Optical', 'SSD'], [['Typical capacity', 'Up to ~20 TB', '0.7–100 GB', 'Up to several TB'], ['Access speed', 'Milliseconds (moving parts)', 'Slowest', 'Fastest (microseconds)'], ['Cost per GB', 'Low', 'Very low per disc', 'Higher'], ['Robustness', 'Damaged by shocks', 'Scratches', 'No moving parts; tough'], ['Good for', 'Large cheap storage, backup servers', 'Distributing media, archives', 'Laptops, OS drives, phones']]),
      watch('Suitability questions want a judgement linked to the scenario: "an SSD for a laptop because it has no moving parts so survives being dropped, and uses less power, extending battery life".'),
      exercise('Exercise F · I/O and storage', [
        q('Explain how a barcode reader distinguishes bars from spaces.', 'Black bars absorb light, white spaces reflect it; a photodiode measures reflected light intensity'),
        q('Describe the role of the laser in a laser printer.', 'Discharges areas of the charged drum where the image is to be printed, so toner sticks there'),
        q('Explain why a passive RFID tag does not need a battery.', 'Radio waves from the reader induce a current in its antenna coil, powering the chip'),
        q('A disk spins at 5400 rpm. Find the average rotational latency.', '60 ÷ 5400 ÷ 2 = 0.00556 s = 5.56 ms', undefined, 'P'),
        q('Recommend a storage medium for nightly backups of 50 TB of company data and justify it.', 'HDDs (or tape): low cost per GB, large capacity; speed less important for backups', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Describe the principles of operation of a digital camera. [4]', 4, ['Lens focuses light onto a sensor / CCD / CMOS (B1)', 'Sensor is a grid of photosites, one per pixel, measuring light intensity (B1)', 'Colour filters so each photosite measures red, green or blue (B1)', 'ADC converts to binary; stored as a bitmap file (B1)']),
      exam('Explain why an SSD would be more suitable than a hard disk for a tablet computer. [3]', 3, ['No moving parts, so more robust if dropped (B1)', 'Faster access time / faster boot and loading (B1)', 'Lower power use / lighter / smaller (B1)']),
      stretch('Why SSDs slow down when nearly full', [p('Because blocks must be erased before being rewritten, the controller needs spare empty blocks. When the drive is almost full, writing a page may mean copying the valid pages from a block elsewhere, erasing the block and then writing: write amplification. The TRIM command lets the OS tell the SSD which pages are no longer in use, so it can clean blocks in advance.')]),
      link('PMT\'s AQA CS 4.7 notes on input/output devices and secondary storage are on the Notes tab.')
    ],
    summary: ['Barcode: light reflected by spaces, absorbed by bars; photodiode reads pattern', 'Camera: lens → CCD/CMOS photosites + colour filters → ADC → bitmap', 'Laser printer: charged drum, laser discharges image, toner sticks, fuser melts', 'RFID: reader\'s radio powers passive tag; no line of sight', 'HDD magnetic (seek + latency); optical pits/lands; SSD flash, fast, wear levelling'],
    checks: [mcq('lc-pio-1', A6, 2, 'Rotational latency on a hard disk is the time…', ['for the sector to rotate under the head', 'to move the arm', 'to erase a block', 'for the laser to warm up'], 'Waiting for rotation.')],
    quiz: [
      mcq('lq-pio-1', A6, 1, 'Data on an optical disk is stored as…', ['pits and lands', 'magnetised regions', 'trapped charge', 'punched holes'], 'Reflectivity.'),
      mcq('lq-pio-2', A6, 2, 'Wear levelling is needed in…', ['SSDs', 'hard disks', 'barcode readers', 'laser printers'], 'Limited write cycles.'),
      num('lq-pio-3', A6, 2, 'Average rotational latency (ms) of a 10 000 rpm disk?', 3, 0.01, '60 ÷ 10 000 ÷ 2 = 0.003 s.', 'ms'),
      mcq('lq-pio-4', A6, 2, 'In a laser printer, toner is fixed to the paper by…', ['heated fuser rollers', 'the laser', 'magnets', 'ink jets'], 'Melted on.'),
      short('lq-pio-5', A6, 3, 'Explain the need for secondary storage.', ['Main memory is volatile, so data would be lost when power is off (B1)', 'Secondary storage is non-volatile and has much larger capacity for programs/files (B1)'], 'Non-volatile, large.', 2)
    ]
  }
]
