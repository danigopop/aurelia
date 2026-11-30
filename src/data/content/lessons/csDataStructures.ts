import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, circle, col, line, svg, text } from './svg'

// AQA 7517 section 4.2 (fundamentals of data structures), except stacks (l-cs-stacks in csCore.ts).
// Every trace and output shown was produced by running the code.

const T1 = 'cs-ds-1', T2 = 'cs-ds-2', T3 = 'cs-ds-3', T5 = 'cs-ds-5', T6 = 'cs-ds-6', T7 = 'cs-ds-7', T8 = 'cs-ds-8', T9 = 'cs-ds-9'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const cell = (x: number, y: number, w: number, s: string, c: string = col.faint, hgt = 28) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" style="fill:var(--panel)" stroke="${c}" stroke-opacity=".8"/>` + text(x + w / 2, y + hgt / 2 + 4, s, { size: 11 })
const node = (x: number, y: number, s: string, c: string = col.blue, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--panel)" stroke="${c}" stroke-width="1.5"/>` + text(x, y + 4, s, { size: 11.5, weight: 600 })

const array2d = svg(620, 200, [
  lbl(40, 30, 'scores[row][col]', col.gold, 'start', 11.5),
  ...[0, 1, 2].map(c => lbl(140 + c * 70, 52, `col ${c}`, col.blue, 'middle', 10)),
  ...[0, 1, 2].map(r => lbl(96, 80 + r * 34, `row ${r}`, col.purple, 'end', 10)),
  ...[[12, 15, 9], [18, 11, 14], [7, 20, 16]].flatMap((row, r) => row.map((v, c) => cell(105 + c * 70, 60 + r * 34, 70, String(v), r === 1 && c === 2 ? col.gold : col.faint, 34))),
  lbl(340, 80, 'scores[1][2] = 14', col.gold, 'start', 11.5),
  lbl(340, 106, 'A 2D array is a table: one index picks', undefined, 'start', 10.5), lbl(340, 122, 'the row, the other the column.', undefined, 'start', 10.5),
  lbl(340, 152, 'In memory it is stored as one long block', undefined, 'start', 10.5), lbl(340, 168, '(row by row), so index = row × 3 + col.', undefined, 'start', 10.5)
].join(''))

const staticDynamic = svg(640, 190, [
  lbl(150, 20, 'Static: fixed size, set at compile time', col.blue, 'middle', 11),
  ...[0, 1, 2, 3, 4, 5].map(i => cell(30 + i * 40, 34, 40, i < 3 ? ['7', '2', '9'][i] : '', col.blue)),
  lbl(150, 84, 'unused slots still take memory', undefined, 'middle', 10),
  lbl(480, 20, 'Dynamic: grows and shrinks at run time', col.purple, 'middle', 11),
  ...[0, 1, 2].map(i => cell(370 + i * 80, 34, 50, ['7', '2', '9'][i], col.purple) + (i < 2 ? arrow(370 + i * 80 + 50, 48, 370 + (i + 1) * 80, 48, { color: col.purple }) : '')),
  lbl(480, 84, 'nodes linked by pointers; uses heap memory', undefined, 'middle', 10),
  lbl(320, 130, 'Static: fast direct access by index, no overhead, but can overflow or waste space.', undefined, 'middle', 10.5),
  lbl(320, 152, 'Dynamic: only uses what it needs, never "full" until memory runs out, but pointers', undefined, 'middle', 10.5),
  lbl(320, 168, 'use extra memory and items cannot be reached directly by index.', undefined, 'middle', 10.5)
].join(''))

const circularQ = (() => {
  const cx = 160, cy = 110, R = 70
  const vals = ['F', 'G', 'C', 'D', 'E']
  const out: string[] = []
  vals.forEach((v, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a)
    out.push(node(x, y, v, i === 2 ? col.green : i === 1 ? col.rose : col.blue, 20), lbl(cx + (R + 34) * Math.cos(a), cy + (R + 34) * Math.sin(a) + 4, `[${i}]`, undefined, 'middle', 10))
  })
  return svg(640, 230, [
    circle(cx, cy, R, { color: col.faint, opacity: 0.25 }), ...out,
    lbl(400, 40, 'Size 5. After: enqueue A B C D,', undefined, 'start', 10.5), lbl(400, 56, 'dequeue twice, enqueue E F G', undefined, 'start', 10.5),
    lbl(400, 90, 'front = 2 (C)', col.green, 'start', 11), lbl(400, 110, 'rear = 1 (G)', col.rose, 'start', 11),
    lbl(400, 140, 'rear ← (rear + 1) MOD 5', col.gold, 'start', 11), lbl(400, 160, 'front ← (front + 1) MOD 5', col.gold, 'start', 11),
    lbl(400, 192, 'Freed slots at the start are reused,', undefined, 'start', 10.5), lbl(400, 208, 'unlike a linear queue.', undefined, 'start', 10.5)
  ].join(''))
})()

const graphPic = (() => {
  const P: Record<string, [number, number]> = { A: [60, 60], B: [200, 40], C: [110, 170], D: [240, 160] }
  const E: [string, string, number][] = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8]]
  return svg(660, 230, [
    ...E.map(([a, b, w]) => line(P[a][0], P[a][1], P[b][0], P[b][1], { opacity: 0.7 }) + lbl((P[a][0] + P[b][0]) / 2 + 6, (P[a][1] + P[b][1]) / 2 - 4, String(w), col.gold, 'start', 10.5)),
    ...Object.entries(P).map(([k, [x, y]]) => node(x, y, k)),
    lbl(400, 24, 'Adjacency matrix', col.blue, 'middle', 11),
    ...['', 'A', 'B', 'C', 'D'].map((s, i) => lbl(320 + i * 38, 46, s, col.blue, 'middle', 10.5)),
    ...[['A', '–', '4', '2', '–'], ['B', '4', '–', '1', '5'], ['C', '2', '1', '–', '8'], ['D', '–', '5', '8', '–']].flatMap((row, r) => row.map((s, i) => lbl(320 + i * 38, 70 + r * 22, s, i === 0 ? col.blue : undefined, 'middle', 10.5))),
    lbl(560, 24, 'Adjacency list', col.purple, 'middle', 11),
    ...['A: B(4), C(2)', 'B: A(4), C(1), D(5)', 'C: A(2), B(1), D(8)', 'D: B(5), C(8)'].map((s, i) => lbl(500, 50 + i * 22, s, undefined, 'start', 10.5)),
    lbl(330, 190, 'Undirected, so the matrix is symmetric about the diagonal.', undefined, 'start', 10.5),
    lbl(330, 210, 'Weighted: entries are weights, not just 1/0.', undefined, 'start', 10.5)
  ].join(''))
})()

const bstPic = (() => {
  const P: [string, number, number][] = [['50', 300, 30], ['30', 180, 85], ['70', 420, 85], ['20', 120, 140], ['40', 240, 140], ['60', 360, 140], ['80', 480, 140], ['35', 210, 195]]
  const E: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7]]
  return svg(620, 230, [
    ...E.map(([a, b]) => line(P[a][1], P[a][2] + 16, P[b][1], P[b][2] - 16, { opacity: 0.6 })),
    ...P.map(([s, x, y], i) => node(x, y, s, i === 0 ? col.gold : i === 7 ? col.green : col.blue)),
    lbl(20, 30, 'Insert order:', undefined, 'start', 10.5), lbl(20, 48, '50 30 70 20 40 60 80 35', col.gold, 'start', 10.5),
    lbl(20, 210, 'Smaller → left, larger → right', undefined, 'start', 10.5),
    lbl(520, 190, '35: less than 50, more than 30,', col.green, 'end', 10), lbl(520, 206, 'less than 40 → left child of 40', col.green, 'end', 10)
  ].join(''))
})()

const hashPic = svg(660, 170, [
  ...Array.from({ length: 11 }, (_, i) => cell(30 + i * 52, 60, 52, ['', '', '13', '', '', '27', '28', '18', '29', '39', ''][i], [7, 8].includes(i) ? col.rose : [6, 9].includes(i) ? col.purple : [2, 5].includes(i) ? col.blue : col.faint) + lbl(56 + i * 52, 54, String(i), undefined, 'middle', 10)),
  lbl(330, 24, 'hash(key) = key MOD 11, collisions resolved by linear probing (next free slot)', undefined, 'middle', 11),
  lbl(30, 116, '29 hashes to 7 (taken by 18) → stored at 8', col.rose, 'start', 10.5),
  lbl(30, 136, '39 hashes to 6 (taken by 28) → 7, 8 taken → stored at 9', col.purple, 'start', 10.5),
  lbl(30, 156, 'Insert order: 27, 18, 29, 28, 39, 13', undefined, 'start', 10.5)
].join(''))

const vecAdd = (() => {
  const s = 30, ox = 60, oy = 190
  const P = (x: number, y: number) => [ox + x * s, oy - y * s]
  const [ux, uy] = P(2, 3), [wx, wy] = P(6, 2), [vx, vy] = P(4, -1), [mx, my] = P(3, 1)
  return svg(620, 240, [
    line(ox - 10, oy, ox + 220, oy, { opacity: 0.4 }), line(ox, oy + 50, ox, oy - 120, { opacity: 0.4 }),
    arrow(ox, oy, ux, uy, { color: col.blue, width: 2 }), lbl(ux - 6, uy - 6, 'u = [2, 3]', col.blue, 'end', 10.5),
    arrow(ux, uy, wx, wy, { color: col.purple, width: 2, dash: '5 4' }), lbl((ux + wx) / 2, (uy + wy) / 2 - 8, 'v', col.purple, 'middle', 10.5),
    arrow(ox, oy, vx, vy, { color: col.purple, width: 2 }), lbl(vx + 4, vy + 14, 'v = [4, −1]', col.purple, 'start', 10.5),
    arrow(ox, oy, wx, wy, { color: col.gold, width: 2 }), lbl(wx + 6, wy, 'u + v = [6, 2]', col.gold, 'start', 10.5),
    circle(mx, my, 4, { fill: col.green, color: col.green }), lbl(mx + 6, my + 16, '½u + ½v = [3, 1]', col.green, 'start', 10),
    lbl(380, 50, 'Addition: add components', undefined, 'start', 11), lbl(380, 74, 'Scalar multiple: 3u = [6, 9]', undefined, 'start', 11),
    lbl(380, 98, 'Dot product: u · v = 2×4 + 3×(−1) = 5', col.gold, 'start', 11),
    lbl(380, 130, 'Convex combination αu + βv', col.green, 'start', 11), lbl(380, 148, '(α, β ≥ 0, α + β = 1) lies on the', undefined, 'start', 10.5), lbl(380, 164, 'line segment between u and v', undefined, 'start', 10.5)
  ].join(''))
})()

export const csDataStructuresLessons: Lesson[] = [
  {
    id: 'l-cs-arrays', topicId: T1, subject: 'cs', title: 'Arrays, records, fields and files', minutes: 40, mode: 'revise',
    intro: 'One- and two-dimensional arrays (and n-dimensional), how they map onto memory, records and fields, and reading and writing text and binary files: the data structures that almost every Paper 1 program uses.',
    blocks: [
      spec('Be familiar with the concept of data structures; use arrays (or equivalent) in the design of solutions to simple problems; a one-dimensional array is a useful way of representing a vector; a two-dimensional array is a useful way of representing a matrix; n-dimensional arrays (4.2.1.1, 4.2.1.2)', 'Be able to read/write from/to a text file; be able to read/write data from/to a binary file (4.2.1.3)'),
      keyterms([['Array', 'A fixed-size, indexed collection of elements of the same data type.'], ['Record', 'A collection of related fields, possibly of different types.'], ['Field', 'One item of data in a record, e.g. Name.'], ['Text file', 'Stores data as human-readable characters.'], ['Binary file', 'Stores data in its raw binary form, not readable as text.']]),
      prior(['Index of the first item in a Python list', '0'], ['What is a record?', 'Related fields grouped under one name'], ['Data type for a whole number', 'Integer']),
      h('Skill 1: arrays'),
      diagram(array2d, 'A 2D array as a table of rows and columns.'),
      code(`scores = [[12, 15, 9],
          [18, 11, 14],
          [7, 20, 16]]
print(scores[1][2])          # 14 (row 1, column 2)

total = 0
for row in scores:           # nested loops visit every element
    for value in row:
        total += value
print(total)                 # 122`, '2D array in Python (a list of lists)'),
      p('**Why arrays are fast:** elements are stored next to each other and are all the same size, so the address of element i is base + i × size. The computer can jump straight to any element in one step (O(1)), without searching.'),
      h('Skill 2: records and files'),
      code(`with open("shows.txt", "w") as f:           # write a text file
    f.write("Hamlet,120\\n")
    f.write("Oliver!,300\\n")

shows = []
with open("shows.txt") as f:                  # read it back, line by line
    for line in f:
        title, seats = line.strip().split(",")
        shows.append((title, int(seats)))      # cast: text files hold strings
print(shows)   # [('Hamlet', 120), ('Oliver!', 300)]`, 'Writing and reading a CSV-style text file'),
      table(['', 'Text file', 'Binary file'], [['Contents', 'Characters (e.g. ASCII/UTF-8)', 'Raw bytes (e.g. an integer as 4 bytes)'], ['Readable in a text editor', 'Yes', 'No'], ['Size', 'Usually larger', 'Usually smaller'], ['Reading numbers', 'Must convert from strings', 'Read directly in their stored format'], ['Python', 'open(name, "r"/"w")', 'open(name, "rb"/"wb")']]),
      watch('Everything read from a text file is a string. The Skeleton\'s LoadGame does int(LineFromFile) for this reason, and a non-numeric line raises a ValueError.'),
      tryIt(mcq('lcar-1', T1, 1, 'grid = [[1,2,3],[4,5,6]]. What is grid[1][0]?', ['4', '2', '1', '5'], 'Row 1, column 0.')),
      exercise('Exercise A · Arrays and files', [
        q('Write code that finds the largest value in a 1D array without using max().', 'biggest = a[0]; for x in a: if x > biggest: biggest = x'),
        q('Write code to total each row of a 2D array.', 'for row in grid: print(sum(row))'),
        q('Give one advantage of a binary file over a text file.', 'Smaller / faster to read numbers / not human-editable'),
        q('A 2D array has 4 rows and 6 columns stored row by row, starting at index 0. What single index is element [2][3]?', '2 × 6 + 3 = 15', undefined, 'P'),
        q('Write code that reads a text file of names (one per line) and writes them in reverse order to another file.', 'lines = open(a).read().splitlines(); open(b, "w").write("\\n".join(reversed(lines)))', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A theatre stores the number of tickets sold for each of 3 shows on each of 7 days in a 2D array Sales[0..2][0..6].\n(a) State the number of elements in the array. [1]\n(b) Write an algorithm to output the total tickets sold for each show. [4]', 5,
        ['(a) 21 (B1)', '(b) Outer loop over shows 0 to 2 (B1)', '(b) Total reset to 0 for each show (B1)', '(b) Inner loop over days 0 to 6 adding Sales[show][day] (B1)', '(b) Output total after the inner loop (B1)'],
        'Resetting the total inside the outer loop is the step most often missed.'),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Array: fixed size, same type, indexed; O(1) access because elements are contiguous', '2D arrays represent tables/matrices; nested loops visit every element', 'Records group fields of different types', 'Text files store characters (cast when reading numbers); binary files store raw bytes'],
    checks: [mcq('lc-car-1', T1, 1, 'A record is…', ['a group of related fields', 'a list of the same type', 'a binary file', 'a single variable'], 'Fields of possibly different types.')],
    quiz: [
      mcq('lq-car-1', T1, 1, 'Data read from a text file in Python is…', ['a string', 'an integer', 'binary', 'a record'], 'Cast it before arithmetic.'),
      num('lq-car-2', T1, 1, 'How many elements in a 4 × 6 2D array?', 24, 0, '4 × 6.'),
      mcq('lq-car-3', T1, 2, 'Why is array access O(1)?', ['Address = base + index × size', 'Arrays are sorted', 'Arrays are small', 'Python caches them'], 'Direct calculation.'),
      mcq('lq-car-4', T1, 2, 'A binary file is…', ['not human-readable', 'always larger than text', 'only for images', 'the same as CSV'], 'Raw bytes.'),
      short('lq-car-5', T1, 2, 'Explain one difference between an array and a record.', ['Array elements are all the same type; record fields can differ', 'Array accessed by index; record fields by name'], 'One explained difference.', 2)
    ]
  },

  {
    id: 'l-cs-adt', topicId: T2, subject: 'cs', title: 'Abstract data types: static and dynamic structures', minutes: 30, mode: 'revise',
    intro: 'What an abstract data type is (a description of behaviour, not of storage), the ADTs AQA covers, and the difference between static and dynamic data structures with the trade-offs examiners ask about.',
    blocks: [
      spec('Be familiar with the concept and uses of a queue, stack, graph, tree, hash table, dictionary and vector; be able to use these to design solutions; be able to distinguish between static and dynamic structures and compare their uses, as well as explaining the advantages and disadvantages of each (4.2.1.4)'),
      keyterms([['Abstract data type (ADT)', 'A data type defined by the operations on it and how they behave, not by how it is stored.'], ['Static data structure', 'Fixed maximum size, set when the program is written/compiled.'], ['Dynamic data structure', 'Can change size while the program runs, using memory from the heap.'], ['Heap', 'A pool of memory that dynamic structures allocate from and return to.']]),
      prior(['What does LIFO mean?', 'Last in, first out'], ['What is a pointer?', 'A variable holding a memory address'], ['Is a Python list fixed-size?', 'No, it can grow']),
      h('Skill 1: abstraction'),
      p('**Why ADTs:** a programmer using a queue only needs to know enqueue, dequeue, isEmpty and isFull. Whether it is built on an array or a linked list is hidden. That is abstraction: the implementation can change (say, to make it faster) without changing any code that uses the queue.'),
      table(['ADT', 'Key operations', 'Typical use'], [['Queue', 'enqueue, dequeue, isEmpty, isFull', 'Print jobs, keyboard buffer, BFS'], ['Stack', 'push, pop, peek', 'Undo, call stack, DFS, RPN'], ['Graph', 'add vertex/edge, neighbours', 'Maps, networks'], ['Tree', 'insert, search, traverse', 'File systems, BSTs, parse trees'], ['Hash table', 'insert, lookup, delete by key', 'Fast lookup, caches'], ['Dictionary', 'add, look up, remove key–value pairs', 'Word counts, configuration'], ['Vector', 'add, scale, dot product', 'Graphics, physics']]),
      h('Skill 2: static vs dynamic'),
      diagram(staticDynamic, 'A static array reserves all its slots up front; a dynamic linked structure grows one node at a time.'),
      ex('Example 2.1', 'A program stores the names of people in a queue for a ride. Discuss whether a static or dynamic structure is better.',
        ['If the maximum queue length is known (e.g. ride capacity 40), a static array is simple, fast and cannot leak memory', 'If the length is unpredictable, a static array may overflow or waste space', 'A dynamic structure only uses the memory it needs and grows as people join', 'But each node needs extra memory for a pointer, and items cannot be accessed directly by index'],
        'Static if the maximum is known and small; dynamic if it is unpredictable'),
      mistake('Saying "dynamic structures are always better". They use extra memory for pointers, can fragment the heap, and lose the O(1) indexed access of an array.'),
      tryIt(mcq('lcad-1', T2, 2, 'An advantage of a static data structure is…', ['direct access by index with no pointer overhead', 'it can grow at run time', 'it never wastes memory', 'it cannot overflow'], 'Fixed, contiguous storage.')),
      exercise('Exercise A · ADTs', [
        q('Define an abstract data type.', 'A data type described by its operations and behaviour, independent of how it is implemented'),
        q('Give two advantages of dynamic data structures.', 'Only use memory needed; can grow while running; no fixed limit'),
        q('Give two disadvantages of dynamic data structures.', 'Extra memory for pointers; no direct indexed access; possible heap overflow/fragmentation'),
        q('Explain why a Python list is described as dynamic.', 'It resizes automatically as items are appended or removed', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('Compare static and dynamic data structures. [4]', 4,
        ['Static has a fixed size decided in advance; dynamic can change size at run time (B1)', 'Static may waste memory if not full / overflow if too small (B1)', 'Dynamic uses heap memory only as needed but needs extra memory for pointers (B1)', 'Static allows direct (indexed) access; dynamic items often accessed by following pointers (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['ADT = behaviour (operations) without implementation: abstraction', 'Queue, stack, graph, tree, hash table, dictionary, vector', 'Static: fixed size, fast indexed access, may waste space or overflow', 'Dynamic: grows/shrinks from the heap, pointer overhead, no direct indexing'],
    checks: [mcq('lc-cad-1', T2, 1, 'A dynamic data structure…', ['can change size at run time', 'has a fixed size', 'cannot use pointers', 'is always an array'], 'Heap allocation.')],
    quiz: [
      mcq('lq-cad-1', T2, 1, 'Which describes an ADT?', ['Defined by its operations, not its storage', 'A data type with no operations', 'A primitive type', 'A file format'], 'Abstraction.'),
      mcq('lq-cad-2', T2, 2, 'Dynamic structures allocate memory from the…', ['heap', 'stack frame', 'registers', 'cache'], 'The heap.'),
      mcq('lq-cad-3', T2, 2, 'A disadvantage of a static array is…', ['it may waste memory or overflow', 'slow indexed access', 'pointer overhead', 'it cannot store integers'], 'Fixed size.'),
      mcq('lq-cad-4', T2, 2, 'An undo feature is best implemented with a…', ['stack', 'queue', 'graph', 'vector'], 'Last action undone first.'),
      short('lq-cad-5', T2, 2, 'Give one advantage and one disadvantage of a dynamic data structure.', ['Advantage: only uses memory needed / can grow', 'Disadvantage: pointer memory overhead / no direct access'], 'One of each.', 2)
    ]
  },

  {
    id: 'l-cs-queues', topicId: T3, subject: 'cs', title: 'Queues: linear, circular and priority', minutes: 45, mode: 'revise',
    intro: 'The queue ADT and its operations, implementing a linear queue, why a circular queue reuses space (with the MOD trick traced step by step), priority queues, and the uses of each.',
    blocks: [
      spec('Be able to describe and apply the following to linear queues, circular queues and priority queues: add an item, remove an item, test for an empty queue, test for a full queue (4.2.2.1)'),
      keyterms([['Queue', 'A FIFO (first in, first out) structure: items join at the rear and leave from the front.'], ['Circular queue', 'A fixed-size queue where the rear wraps round to reuse freed slots at the start.'], ['Priority queue', 'Items leave in order of priority, not arrival (ties broken by arrival).']]),
      prior(['7 MOD 5', '2'], ['What does FIFO mean?', 'First in, first out'], ['Give a real-life queue', 'A checkout line']),
      h('Skill 1: linear queues'),
      p('A linear queue uses an array with front and rear pointers. Enqueue increments rear; dequeue increments front. **The problem:** front keeps moving right, so slots at the start can never be reused. The queue can report "full" when it contains only one item. Fixing this by shifting every item left on each dequeue is O(n).'),
      h('Skill 2: circular queues'),
      diagram(circularQ, 'A circular queue of size 5 after wrapping. The rear has gone past the end and continued at index 0.'),
      code(`class CircularQueue:
    def __init__(self, n):
        self.q = [None] * n
        self.n, self.front, self.rear, self.size = n, 0, -1, 0

    def enqueue(self, x):
        if self.size == self.n:            # full
            return False
        self.rear = (self.rear + 1) % self.n
        self.q[self.rear] = x
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:                 # empty
            return None
        x = self.q[self.front]
        self.front = (self.front + 1) % self.n
        self.size -= 1
        return x`, 'Circular queue in Python'),
      table(['Operation', 'front', 'rear', 'Array'], [['enqueue A, B, C, D', '0', '3', 'A B C D –'], ['dequeue (A), dequeue (B)', '2', '3', '– – C D –'], ['enqueue E', '2', '4', '– – C D E'], ['enqueue F (wraps)', '2', '0', 'F – C D E'], ['enqueue G', '2', '1', 'F G C D E'], ['enqueue H', '–', '–', 'refused: full']]),
      watch('Keeping a size counter is the simplest way to tell full from empty. Without it, front and rear look the same in both cases, which is why some implementations leave one slot unused.'),
      h('Skill 3: priority queues'),
      p('Each item has a priority. Dequeue removes the highest-priority item; equal priorities leave in arrival order. **Implementations:** insert into the correct position so the array stays sorted (enqueue O(n), dequeue O(1)), or search for the highest priority when dequeuing. Used for scheduling processes and in Dijkstra\'s algorithm.'),
      tryIt(mcq('lcqu-1', T3, 2, 'In a circular queue of size 8, rear = 7. After one enqueue, rear = ?', ['0', '8', '7', '1'], '(7 + 1) MOD 8.')),
      exercise('Exercise A · Queues', [
        q('Explain the problem with a linear queue that a circular queue solves.', 'Freed slots at the front are never reused, so it can be "full" while nearly empty'),
        q('Write pseudocode for testing whether a circular queue is empty (using a size counter).', 'IF size = 0 THEN RETURN True'),
        q('A circular queue of size 6 has front = 4 and rear = 1. How many items does it hold?', 'Indexes 4, 5, 0, 1: 4 items', undefined, 'P'),
        q('Give two uses of queues in computing.', 'Print spooling, keyboard buffer, process scheduling, BFS'),
        q('Describe how a priority queue could be implemented with a linear array.', 'On enqueue, shift lower-priority items back and insert in order; dequeue from the front', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A circular queue is held in an array of 5 elements with pointers Front and Rear and a variable Size.\n(a) Write an algorithm to add an item to the queue. [4]\n(b) Explain why a circular queue is more efficient than a linear queue implemented by shuffling items forward. [2]', 6,
        ['(a) Check if Size = 5 (full) and report an error (B1)', '(a) Rear ← (Rear + 1) MOD 5 (B1)', '(a) Queue[Rear] ← item (B1)', '(a) Size ← Size + 1 (B1)', '(b) Dequeue just moves Front instead of shifting all items (B1)', '(b) So dequeue is O(1) rather than O(n) (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Queue: FIFO; enqueue at rear, dequeue at front', 'Linear queue wastes freed front slots', 'Circular queue: pointer ← (pointer + 1) MOD size; use a size counter for full/empty', 'Priority queue: highest priority leaves first; ties by arrival'],
    checks: [mcq('lc-cqu-1', T3, 1, 'A queue is…', ['FIFO', 'LIFO', 'random access', 'sorted'], 'First in, first out.')],
    quiz: [
      mcq('lq-cqu-1', T3, 1, 'Items leave a queue from the…', ['front', 'rear', 'middle', 'top'], 'Join at rear.'),
      num('lq-cqu-2', T3, 2, 'Size 5, rear = 4. After enqueue, rear = ?', 0, 0, '(4 + 1) MOD 5.'),
      num('lq-cqu-3', T3, 3, 'Size 6, front = 4, rear = 1. Number of items?', 4, 0, '4, 5, 0, 1.'),
      mcq('lq-cqu-4', T3, 2, 'Dijkstra\'s algorithm uses a…', ['priority queue', 'stack', 'linear queue', 'hash table only'], 'Next closest vertex first.'),
      short('lq-cqu-5', T3, 2, 'Explain how a circular queue reuses space.', ['When rear reaches the end of the array it wraps to index 0', 'Using (rear + 1) MOD size, so freed slots are reused'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-graphs', topicId: T5, subject: 'cs', title: 'Graphs: terminology, adjacency matrices and adjacency lists', minutes: 40, mode: 'revise',
    intro: 'Graph vocabulary (vertex, edge, weighted, directed, undirected), the two ways of storing a graph, when each is better, and what graphs are used to model.',
    blocks: [
      spec('Be aware of a graph as a data structure used to represent more complex relationships; be familiar with typical uses; explain the terms graph, weighted graph, vertex/node, edge/arc, undirected graph, directed graph; know how an adjacency matrix and an adjacency list may be used to represent a graph; compare the use of adjacency matrices and adjacency lists (4.2.3.1)'),
      keyterms([['Vertex (node)', 'A point in the graph.'], ['Edge (arc)', 'A connection between two vertices.'], ['Weighted graph', 'Edges have values, e.g. distances or costs.'], ['Directed graph', 'Edges have a direction (one-way).'], ['Adjacency', 'Two vertices are adjacent if an edge joins them.']]),
      prior(['What is a 2D array?', 'A table of rows and columns'], ['What is a dictionary?', 'Key–value pairs'], ['Give a real network', 'Roads between towns, friends on social media']),
      h('Skill 1: representing a graph'),
      diagram(graphPic, 'The same weighted, undirected graph as a matrix and as a list.'),
      table(['', 'Adjacency matrix', 'Adjacency list'], [['Storage', 'n × n grid: always n² entries', 'Only the edges that exist'], ['Best for', 'Dense graphs (many edges)', 'Sparse graphs (few edges)'], ['Is there an edge A–B?', 'O(1): look at one cell', 'Search A\'s list'], ['List all neighbours of A', 'Scan a whole row (n cells)', 'Read A\'s list directly'], ['Adding a vertex', 'Need a new row and column', 'Add a new entry']]),
      p('**Why the choice matters:** a road map of the UK has thousands of junctions, each connected to only a few others. A matrix would be almost entirely empty (wasting n² memory), so a list is better. A small, dense graph (like a complete table of distances between 10 cities) suits a matrix.'),
      ex('Example 1.1', 'A directed graph has edges A→B, B→C, C→A and A→C. Write its adjacency matrix (rows = from).',
        ['Row A: B and C are reachable: 0 1 1', 'Row B: only C: 0 0 1', 'Row C: only A: 1 0 0', 'Not symmetric, because the graph is directed'],
        '[[0,1,1],[0,0,1],[1,0,0]]'),
      mistake('For an undirected graph, every edge appears twice: in A\'s list and in B\'s list (and in both [A][B] and [B][A]). Forgetting one direction is a common error.'),
      tryIt(mcq('lcgr-1', T5, 2, 'A graph has 1000 vertices and 1500 edges. Better representation?', ['Adjacency list', 'Adjacency matrix', 'Either is the same', 'A stack'], 'Sparse: a matrix would need a million cells.')),
      exercise('Exercise A · Graphs', [
        q('Define a weighted graph and give an example.', 'Edges carry values; e.g. a road map with distances'),
        q('Give one advantage of an adjacency matrix over a list.', 'O(1) test for whether an edge exists; simple to implement'),
        q('Write the adjacency list for the graph with edges A–B, A–D, B–C, C–D (undirected).', 'A: B, D; B: A, C; C: B, D; D: A, C'),
        q('Explain why the adjacency matrix of an undirected graph is symmetric.', 'Each edge A–B means both [A][B] and [B][A] are set', undefined, 'P'),
        q('A complete undirected graph on 8 vertices: how many edges, and how many matrix entries?', '8 × 7 / 2 = 28 edges; 64 entries', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('(a) Explain the difference between a directed and an undirected graph. [1]\n(b) Explain the circumstances in which an adjacency list is more suitable than an adjacency matrix. [2]', 3,
        ['(a) Directed edges can only be followed one way; undirected edges both ways (B1)', '(b) When the graph is sparse (few edges compared with vertices) (B1)', '(b) The list only stores edges that exist, so it uses less memory (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Vertices joined by edges; weighted, directed or undirected', 'Matrix: n² cells, O(1) edge test, good for dense graphs', 'List: only existing edges, good for sparse graphs, fast neighbour listing', 'Undirected: symmetric matrix, each edge in two lists'],
    checks: [mcq('lc-cgr-1', T5, 1, 'In a weighted graph, the edges…', ['carry values', 'have directions', 'are all equal', 'cannot cross'], 'e.g. distances.')],
    quiz: [
      mcq('lq-cgr-1', T5, 1, 'Another name for a vertex is a…', ['node', 'arc', 'edge', 'weight'], 'Node.'),
      mcq('lq-cgr-2', T5, 2, 'An adjacency matrix is best for…', ['dense graphs', 'sparse graphs', 'trees only', 'queues'], 'Many edges.'),
      num('lq-cgr-3', T5, 2, 'Matrix entries for a graph with 8 vertices?', 64, 0, '8 × 8.'),
      mcq('lq-cgr-4', T5, 2, 'The matrix of an undirected graph is…', ['symmetric', 'always all zeros', 'triangular', 'directed'], '[A][B] = [B][A].'),
      short('lq-cgr-5', T5, 2, 'Give one advantage of an adjacency list over a matrix.', ['Uses less memory for sparse graphs', 'Neighbours of a vertex listed directly'], 'Explain.', 2)
    ]
  },

  {
    id: 'l-cs-trees', topicId: T6, subject: 'cs', title: 'Trees and binary search trees', minutes: 40, mode: 'revise',
    intro: 'What makes a graph a tree, rooted trees and their vocabulary, binary trees, building and searching a binary search tree, and why the shape of a BST matters for speed.',
    blocks: [
      spec('Know that a tree is a connected, undirected graph with no cycles; know that a rooted tree is a tree in which one vertex has been designated as the root; know that a binary tree is a rooted tree in which each node has at most two children; be familiar with typical uses for rooted trees (4.2.4.1)'),
      keyterms([['Tree', 'A connected, undirected graph with no cycles.'], ['Root', 'The designated top node of a rooted tree.'], ['Leaf', 'A node with no children.'], ['Binary tree', 'A rooted tree where each node has at most two children.'], ['Binary search tree (BST)', 'A binary tree where left subtree values < node < right subtree values.']]),
      prior(['What is a cycle in a graph?', 'A path that starts and ends at the same vertex'], ['Binary search halves the list each step. Its complexity?', 'O(log n)'], ['What is a parent node?', 'The node directly above in the tree']),
      h('Skill 1: tree vocabulary'),
      p('A tree with n nodes always has n − 1 edges, because adding any extra edge would create a cycle. **Uses:** file systems (folders), family trees, parse trees in compilers, decision trees, and BSTs for fast searching and sorting.'),
      h('Skill 2: binary search trees'),
      diagram(bstPic, 'Each value goes left if smaller, right if larger, starting from the root.'),
      ex('Example 2.1', 'Insert 50, 30, 70, 20, 40, 60, 80, 35 into an empty BST. Then describe how 35 is found.',
        ['50 is the root. 30 < 50: left. 70 > 50: right', '20: left of 50, left of 30. 40: left of 50, right of 30', '60: right of 50, left of 70. 80: right, right', '35: left of 50, right of 30, left of 40', 'Search 35: compare 50 (go left), 30 (go right), 40 (go left), found: 4 comparisons'],
        'Tree as shown; 35 found in 4 comparisons'),
      p('**Why shape matters:** a balanced BST halves the remaining nodes at each step, so search is O(log n). Inserting already-sorted data (10, 20, 30, 40, 50) gives a "tree" that is really a linked list of height 5, and search becomes O(n).'),
      code(`def insert(t, v):
    if t is None:
        return Node(v)
    if v < t.v:
        t.l = insert(t.l, v)
    else:
        t.r = insert(t.r, v)
    return t`, 'Recursive BST insertion'),
      tip('An in-order traversal (left, node, right) of a BST visits the values in sorted order: 20 30 35 40 50 60 70 80 here. Traversals are covered in the tree traversal lesson.'),
      tryIt(mcq('lctr-1', T6, 2, 'A tree has 12 nodes. How many edges?', ['11', '12', '13', '24'], 'n − 1.')),
      exercise('Exercise A · Trees', [
        q('Define a rooted tree.', 'A connected, undirected graph with no cycles, with one node designated the root'),
        q('Draw the BST from inserting 8, 3, 10, 1, 6, 14, 4.', '8 root; 3 left (1 left, 6 right with 4 left); 10 right (14 right)'),
        q('How many comparisons to find 4 in that tree?', '8, 3, 6, 4: 4 comparisons', undefined, 'P'),
        q('Explain why inserting sorted data into a BST is a problem.', 'Each node goes to the right, so the tree becomes a linear chain and search is O(n)', undefined, 'P'),
        q('Give two uses of trees.', 'File systems, BSTs, syntax/parse trees, decision trees')
      ]),
      h('Exam questions'),
      exam('(a) State two properties a graph must have to be a tree. [2]\n(b) Draw the binary search tree formed by inserting: Kim, Ana, Raj, Ben, Zoe, Lee (alphabetical order). [3]', 5,
        ['(a) Connected (B1)', '(a) No cycles (and undirected) (B1)', '(b) Kim at the root (B1)', '(b) Ana left of Kim with Ben as Ana\'s right child (B1)', '(b) Raj right of Kim with Lee left of Raj and Zoe right of Raj (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Tree: connected, undirected, no cycles; n nodes, n − 1 edges', 'Rooted tree: one node is the root; leaves have no children', 'Binary tree: at most two children per node', 'BST: smaller left, larger right; balanced search O(log n), skewed O(n)'],
    checks: [mcq('lc-ctr-1', T6, 1, 'A node with no children is a…', ['leaf', 'root', 'parent', 'edge'], 'Leaf.')],
    quiz: [
      mcq('lq-ctr-1', T6, 1, 'A tree cannot contain…', ['a cycle', 'a root', 'leaves', 'edges'], 'No cycles.'),
      mcq('lq-ctr-2', T6, 2, 'In a BST, values smaller than a node go…', ['to its left subtree', 'to its right subtree', 'to the root', 'anywhere'], 'Left is smaller.'),
      num('lq-ctr-3', T6, 2, 'Height of the BST from inserting 10, 20, 30, 40, 50 (count nodes on the longest path)?', 5, 0, 'A chain.'),
      num('lq-ctr-4', T6, 2, 'Comparisons to find 35 in the lesson\'s tree?', 4, 0, '50, 30, 40, 35.'),
      short('lq-ctr-5', T6, 2, 'Explain why a balanced BST gives fast searching.', ['Each comparison discards about half the remaining nodes', 'So search is O(log n)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-hashtables', topicId: T7, subject: 'cs', title: 'Hash tables, hashing and collisions', minutes: 40, mode: 'revise',
    intro: 'How a hash table gives near-instant lookup, what makes a good hashing algorithm, collisions and how to resolve them (linear probing and chaining), load factor and rehashing.',
    blocks: [
      spec('Be familiar with the concept of a hash table and its uses; be able to apply simple hashing algorithms; know what is meant by a collision and how collisions are handled using rehashing (4.2.6.1)'),
      keyterms([['Hash table', 'A structure that stores items at an index calculated from their key.'], ['Hash function', 'An algorithm that turns a key into an index.'], ['Collision', 'Two different keys hash to the same index.'], ['Rehashing', 'Finding another slot for a key after a collision (or rebuilding a larger table).'], ['Load factor', 'Items stored ÷ table size.']]),
      prior(['27 MOD 11', '5'], ['ASCII code of A', '65'], ['Time to search an unsorted list of n items', 'O(n)']),
      h('Skill 1: hashing'),
      p('**Why hash tables are fast:** instead of searching, you calculate where the item must be. Lookup is the same work whether the table holds 10 items or 10 million: O(1) on average. **A good hash function** is quick to compute, spreads keys evenly over the table, and always gives the same index for the same key.'),
      ex('Example 1.1: hashing strings', 'Use hash = (sum of ASCII codes) MOD 10 for "CAT" and "ACT". Comment.',
        ['CAT: 67 + 65 + 84 = 216, 216 MOD 10 = 6', 'ACT: same letters, same sum, so also 6', 'Any anagrams collide: this hash function ignores letter order, so it spreads keys poorly'],
        'Both hash to 6: a collision'),
      h('Skill 2: collisions'),
      diagram(hashPic, 'Linear probing: if the slot is taken, try the next one, wrapping round at the end.'),
      table(['Method', 'How', 'Drawback'], [['Linear probing (open addressing)', 'Put the item in the next free slot', 'Clustering: filled runs grow, slowing searches'], ['Chaining', 'Each slot holds a linked list of all items that hash there', 'Extra memory for pointers; long chains slow lookup'], ['Rehash with a larger table', 'When the load factor is high, build a bigger table and reinsert every item', 'Expensive while it happens']]),
      watch('Searching with linear probing: start at the hashed slot and move along until you find the key or reach an empty slot (then the key is not there). Deleting needs care: leave a "deleted" marker, or later searches stop too early.'),
      tryIt(mcq('lcht-1', T7, 2, 'hash(k) = k MOD 11. 18 is at index 7. Where does 29 go with linear probing?', ['8', '7', '9', '0'], '29 MOD 11 = 7, taken; next is 8.')),
      exercise('Exercise A · Hash tables', [
        q('State two properties of a good hashing algorithm.', 'Fast to compute; spreads keys evenly; deterministic'),
        q('Insert 15, 26, 37 into a table of size 11 with hash = key MOD 11 and linear probing.', 'All hash to 4: 15 → 4, 26 → 5, 37 → 6'),
        q('Explain what clustering is and why it slows a hash table.', 'Runs of filled slots form; new keys and searches must probe further along them', undefined, 'P'),
        q('Explain why the load factor of a hash table is usually kept below about 0.7.', 'As the table fills, collisions and probe lengths grow rapidly, so lookup is no longer close to O(1)', undefined, 'P'),
        q('Describe how chaining resolves collisions.', 'Each slot points to a list; colliding items are added to that slot\'s list, which is searched on lookup', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A hash table of size 11 uses hash(key) = key MOD 11 and linear probing.\n(a) Show where 27, 18, 29, 28, 39 and 13 are stored (in that order). [3]\n(b) Describe how the program would search for 39. [2]\n(c) Give one advantage of a hash table over a sorted array for looking up items. [1]', 6,
        ['(a) 27 → 5, 18 → 7, 28 → 6, 13 → 2 (B1)', '(a) 29 → 8 (7 taken) (B1)', '(a) 39 → 9 (6, 7, 8 taken) (B1)', '(b) Hash 39 to 6; compare with the item there (B1)', '(b) Move to the next slot until 39 is found (at 9) or an empty slot is reached (B1)', '(c) Average O(1) lookup vs O(log n) binary search / no need to keep sorted (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Hash table: index = hash(key); average O(1) insert and lookup', 'Good hash: fast, even spread, deterministic', 'Collision: two keys, same index; resolve by linear probing or chaining', 'High load factor → more collisions → rehash into a bigger table'],
    checks: [mcq('lc-cht-1', T7, 1, 'A collision happens when…', ['two keys hash to the same index', 'the table is empty', 'a key is deleted', 'the hash is negative'], 'Same index.')],
    quiz: [
      mcq('lq-cht-1', T7, 1, 'Average lookup time in a hash table is…', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 'Calculated, not searched.'),
      num('lq-cht-2', T7, 1, '216 MOD 10 = ?', 6, 0, 'Remainder.'),
      num('lq-cht-3', T7, 2, 'Size 11, key MOD 11, slots 6, 7, 8 full. Where does 39 go?', 9, 0, '39 MOD 11 = 6, then probe.'),
      mcq('lq-cht-4', T7, 2, 'Chaining stores colliding items…', ['in a linked list at that slot', 'in the next free slot', 'in a new table', 'nowhere'], 'One list per slot.'),
      short('lq-cht-5', T7, 2, 'Explain what is meant by rehashing.', ['Finding an alternative position after a collision', 'Or building a larger table and reinserting all items when it gets too full'], 'Either meaning, explained.', 2)
    ]
  },

  {
    id: 'l-cs-dictionaries', topicId: T8, subject: 'cs', title: 'Dictionaries', minutes: 25, mode: 'revise',
    intro: 'The dictionary ADT (key–value pairs), its operations, how it is usually built on a hash table, and typical uses, including counting words and the dictionary-based compression idea.',
    blocks: [
      spec('Be familiar with the concept of a dictionary; be familiar with simple applications of dictionaries, for example information retrieval, and have experience of using a dictionary data structure in a programming language (4.2.7.1)'),
      keyterms([['Dictionary', 'A collection of key–value pairs where each key is unique.'], ['Key', 'The unique identifier used to look up a value.'], ['Value', 'The data associated with a key.']]),
      prior(['What is a hash table?', 'A structure that stores items at an index calculated from the key'], ['Python: what does {} create?', 'An empty dictionary'], ['Average hash table lookup', 'O(1)']),
      h('Skill 1: using dictionaries'),
      code(`text = "the cat sat on the mat the end"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1     # add or update
print(counts)
# {'the': 3, 'cat': 1, 'sat': 1, 'on': 1, 'mat': 1, 'end': 1}

prices = {"stalls": 45, "circle": 30}
prices["balcony"] = 20                   # add
del prices["circle"]                     # remove
print("stalls" in prices)                # True (key lookup)`, 'Word counting and the main operations'),
      table(['Operation', 'Python', 'Average time'], [['Add/update', 'd[k] = v', 'O(1)'], ['Look up', 'd[k] or d.get(k)', 'O(1)'], ['Remove', 'del d[k]', 'O(1)'], ['Check key exists', 'k in d', 'O(1)']]),
      p('**Why dictionaries are fast:** they are usually implemented as hash tables, with the key hashed to find where its value is stored. This is why keys must be immutable (strings, numbers, tuples): if a key changed after being stored, its hash would change and it could never be found.'),
      p('**Uses:** information retrieval (look up a definition from a word), counting, caching results, configuration settings, and dictionary-based compression (LZW), where repeated strings are replaced by short codes stored in a dictionary.'),
      mistake('d[k] raises a KeyError if k is missing. Use d.get(k, default) or check k in d first.'),
      tryIt(mcq('lcdi-1', T8, 1, 'In a dictionary, keys must be…', ['unique', 'sorted', 'integers', 'consecutive'], 'One value per key.')),
      exercise('Exercise A · Dictionaries', [
        q('Write code that stores the number of seats in three theatres and prints the one with the most.', 'max(d, key=d.get)'),
        q('Explain why a list is a poor choice for looking up a student\'s grade by name.', 'You would have to search the list (O(n)); a dictionary looks up by key in O(1)'),
        q('Why can\'t a Python list be used as a dictionary key?', 'Lists are mutable, so their hash could change', undefined, 'P'),
        q('Write code that inverts a dictionary (values become keys), assuming values are unique.', '{v: k for k, v in d.items()}', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A program counts how many times each word appears in a book.\n(a) Explain why a dictionary is a suitable data structure. [2]\n(b) Describe the steps to update the count for a word. [2]', 4,
        ['(a) Each word (key) maps to one count (value) and keys are unique (B1)', '(a) Lookup/update by key is fast (O(1) average, hash-based) (B1)', '(b) If the word is already a key, add 1 to its value (B1)', '(b) Otherwise add the word as a new key with value 1 (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['Dictionary: unique keys mapped to values', 'Add, look up, remove, test membership: O(1) average (hash table underneath)', 'Keys must be immutable', 'Uses: retrieval, counting, caching, LZW compression'],
    checks: [mcq('lc-cdi-1', T8, 1, 'counts.get("dog", 0) when "dog" is not a key returns…', ['0', 'None', 'a KeyError', '"dog"'], 'The default.')],
    quiz: [
      mcq('lq-cdi-1', T8, 1, 'A dictionary stores…', ['key–value pairs', 'only values', 'a FIFO list', 'a tree'], 'Pairs.'),
      mcq('lq-cdi-2', T8, 2, 'Dictionaries are usually implemented with…', ['a hash table', 'a stack', 'a queue', 'a graph'], 'Hashing the key.'),
      num('lq-cdi-3', T8, 1, 'How many times does "the" appear in "the cat sat on the mat the end"?', 3, 0, 'Count it.'),
      mcq('lq-cdi-4', T8, 2, 'd["x"] when "x" is missing raises…', ['KeyError', 'IndexError', 'ValueError', 'nothing'], 'Missing key.'),
      short('lq-cdi-5', T8, 2, 'Give two uses of dictionaries.', ['Information retrieval / lookup', 'Counting / caching / compression'], 'Any two.', 2)
    ]
  },

  {
    id: 'l-cs-vectors', topicId: T9, subject: 'cs', title: 'Vectors in computer science', minutes: 35, mode: 'revise',
    intro: 'Vectors as lists, as functions and as dictionaries; vector addition, scalar multiplication, the dot product (and the angle it gives), and convex combinations, all as AQA phrases them.',
    blocks: [
      spec('Be familiar with the concept of a vector and the notations: list of numbers, function interpretation, geometric point/arrow; represent a vector as a list, a 1D array or a dictionary; vector addition and scalar-vector multiplication; convex combination of two vectors u and v is αu + βv where α, β ≥ 0 and α + β = 1; dot or scalar product u · v; applications of dot product, e.g. finding the angle between two vectors (4.2.8.1)'),
      keyterms([['Vector', 'An ordered list of numbers, e.g. [2, 3]; also an arrow in space.'], ['Dot product', 'u · v = u₁v₁ + u₂v₂ + …; a single number.'], ['Convex combination', 'αu + βv with α, β ≥ 0 and α + β = 1: a point on the segment between u and v.']]),
      prior(['Pythagoras: length of [3, 4]', '5'], ['cos 90°', '0'], ['What is a 1D array?', 'An indexed list of same-type values']),
      h('Skill 1: representations'),
      table(['Representation', 'Example for [2, 3]'], [['List / 1D array', '[2, 3]'], ['Function', 'f: {0, 1} → ℝ with f(0) = 2, f(1) = 3'], ['Dictionary', '{0: 2, 1: 3} (useful for sparse vectors)'], ['Geometric', 'An arrow from the origin to the point (2, 3)']]),
      p('A vector over ℝⁿ (an n-vector of reals) is written ℝⁿ: [2, 3] ∈ ℝ². The function view is why a dictionary works: each index (key) maps to a component (value).'),
      h('Skill 2: operations'),
      diagram(vecAdd, 'Adding vectors chains the arrows; a convex combination is a point between the two tips.'),
      code(`u, v = [2, 3], [4, -1]
add = [a + b for a, b in zip(u, v)]       # [6, 2]
scaled = [3 * a for a in u]               # [6, 9]
dot = sum(a * b for a, b in zip(u, v))    # 5`, 'Vector operations in Python (outputs from running it)'),
      ex('Example 2.1: the angle between two vectors', 'Find the angle between u = [2, 3] and v = [4, −1].',
        ['u · v = |u||v| cos θ, so cos θ = (u · v)/(|u||v|)', 'u · v = 8 − 3 = 5; |u| = √13, |v| = √17', 'cos θ = 5/√221 = 0.336', 'θ = cos⁻¹(0.336)'],
        '70.3°'),
      p('**Why the dot product is useful:** it is 0 exactly when vectors are perpendicular (cos 90° = 0), and positive when they point roughly the same way. In graphics it gives lighting (angle between a surface and the light) and in machine learning the similarity between data points. It is also the parity bit idea over GF(2): the dot product of a bit vector with [1, 1, …, 1] gives the parity.'),
      ex('Example 2.2: convex combination', 'Find the convex combination of u = [2, 3] and v = [4, −1] with α = 0.25.',
        ['β = 1 − α = 0.75', '0.25[2, 3] + 0.75[4, −1] = [0.5 + 3, 0.75 − 0.75]'],
        '[3.5, 0]: a quarter of the way from v back towards u'),
      tryIt(mcq('lcve-1', T9, 2, '[1, 2, 3] · [4, 0, −1] = ?', ['1', '7', '4', '0'], '4 + 0 − 3.')),
      exercise('Exercise A · Vectors', [
        q('Add [3, −1, 2] and [1, 4, 0], and find 2 × [3, −1, 2].', '[4, 3, 2]; [6, −2, 4]'),
        q('Show that [2, 3] and [3, −2] are perpendicular.', 'Dot product 6 − 6 = 0'),
        q('Write the vector [0, 0, 7, 0, 0, 2] as a dictionary.', '{2: 7, 5: 2}'),
        q('Is 0.6u + 0.6v a convex combination? Explain.', 'No: α + β = 1.2, not 1', undefined, 'P'),
        q('Write a function that returns the angle in degrees between two 2D vectors.', 'math.degrees(math.acos(dot/(|u||v|)))', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('u = [3, 4] and v = [5, 0].\n(a) Calculate u + v and 2u. [2]\n(b) Calculate u · v. [1]\n(c) Calculate the angle between u and v. [2]\n(d) State the vector given by the convex combination 0.5u + 0.5v. [1]', 6,
        ['(a) [8, 4] (B1)', '(a) [6, 8] (B1)', '(b) 15 (B1)', '(c) cos θ = 15/(5 × 5) = 0.6 (M1)', '(c) θ = 53.1° (A1)', '(d) [4, 2] (B1)']),
      link('PMT\'s AQA CS 4.2 notes are on the Notes tab for this topic.')
    ],
    summary: ['A vector is a list of numbers; also a function from indices to values, or an arrow', 'Store as a list, 1D array or dictionary (sparse vectors)', 'Add componentwise; scale every component', 'u · v = Σuᵢvᵢ = |u||v| cos θ; 0 means perpendicular', 'Convex combination αu + βv, α, β ≥ 0, α + β = 1'],
    checks: [mcq('lc-cve-1', T9, 1, '[2, 3] + [4, −1] = ?', ['[6, 2]', '[8, −3]', '[6, 4]', '5'], 'Add components.')],
    quiz: [
      mcq('lq-cve-1', T9, 1, 'The dot product of two vectors is a…', ['single number', 'vector', 'matrix', 'list of pairs'], 'Scalar product.'),
      num('lq-cve-2', T9, 2, '[2, 3] · [4, −1] = ?', 5, 0, '8 − 3.'),
      num('lq-cve-3', T9, 3, 'Angle between [3, 4] and [5, 0] in degrees (1 d.p.)?', 53.1, 0.1, 'cos θ = 0.6.'),
      mcq('lq-cve-4', T9, 2, 'Which is a convex combination?', ['0.3u + 0.7v', '0.5u + 0.6v', '−0.2u + 1.2v', '2u − v'], 'α, β ≥ 0 and sum to 1.'),
      short('lq-cve-5', T9, 2, 'Explain how the dot product can show two vectors are perpendicular.', ['u · v = |u||v| cos θ', 'If u · v = 0 (non-zero vectors) then cos θ = 0, so θ = 90°'], 'Two points.', 2)
    ]
  }
]
