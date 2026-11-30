import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, col, line, path, svg, text } from './svg'

// AQA 7517 4.1.1.10–4.1.2.3: subroutines, parameters and return values, local/global variables and stack frames,
// recursion, programming paradigms and the procedural approach, object-oriented programming.
// Every output shown was produced by running the code.

const T6 = 'cs-prog-6', T7 = 'cs-prog-7', T8 = 'cs-prog-8', T9 = 'cs-prog-9', T10 = 'cs-prog-10'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const frameBox = (x: number, y: number, w: number, lines: string[], c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${18 + lines.length * 16}" rx="6" style="fill:var(--panel)" stroke="${c}"/>` +
  lines.map((s, i) => lbl(x + 10, y + 18 + i * 16, s, i === 0 ? c : undefined, 'start', 10.5)).join('')

const callFlow = svg(640, 230, [
  box(30, 20, 230, 190, '', { color: col.blue }), lbl(145, 42, 'main program', col.blue, 'middle', 11.5),
  ...['seats ← 120', 'sold ← 45', 'left ← Remaining(seats, sold)', 'OUTPUT left'].map((s, i) => lbl(48, 72 + i * 30, s, i === 2 ? col.gold : undefined, 'start', 11)),
  box(380, 40, 230, 120, '', { color: col.purple }), lbl(495, 62, 'FUNCTION Remaining(total, used)', col.purple, 'middle', 10.5),
  lbl(398, 92, 'RETURN total − used', undefined, 'start', 11), lbl(398, 122, 'ENDFUNCTION', undefined, 'start', 11),
  arrow(250, 128, 378, 80, { color: col.gold }), lbl(318, 64, '1. call: copy 120, 45', col.gold, 'middle', 10),
  arrow(378, 132, 250, 156, { color: col.green }), lbl(318, 166, '2. return 75 to the', col.green, 'middle', 10), lbl(318, 180, 'line after the call', col.green, 'middle', 10)
].join(''))

const stackPic = svg(640, 300, [
  lbl(160, 16, 'Call stack during fact(3)', undefined, 'middle', 11.5),
  frameBox(40, 216, 240, ['main', 'return address: OS', 'local: result'], col.blue),
  frameBox(40, 148, 240, ['fact(3)', 'return address: main line 4', 'parameter n = 3'], col.purple),
  frameBox(40, 80, 240, ['fact(2)', 'return address: fact line 4', 'parameter n = 2'], col.purple),
  frameBox(40, 26, 240, ['fact(1) ← top of stack', 'base case: returns 1'], col.gold),
  arrow(300, 275, 300, 40, { color: col.faint, opacity: 0.5 }), lbl(300, 292, 'each call pushes upwards', undefined, 'middle', 10),
  lbl(360, 70, 'Each call pushes a stack frame holding:', undefined, 'start', 11),
  lbl(370, 92, '• the return address', col.gold, 'start', 10.5), lbl(370, 110, '• the parameters', col.gold, 'start', 10.5), lbl(370, 128, '• the local variables', col.gold, 'start', 10.5),
  lbl(360, 160, 'On return the frame is popped and', undefined, 'start', 11), lbl(360, 176, 'control jumps to the return address.', undefined, 'start', 11),
  lbl(360, 208, 'fact(1) = 1 → fact(2) = 2 × 1 = 2', col.green, 'start', 10.5), lbl(360, 226, '→ fact(3) = 3 × 2 = 6', col.green, 'start', 10.5),
  lbl(360, 256, 'Too many frames: stack overflow.', col.rose, 'start', 10.5)
].join(''))

const fibTree = (() => {
  const nodes: [string, number, number][] = [['fib(4)', 320, 30], ['fib(3)', 190, 90], ['fib(2)', 450, 90], ['fib(2)', 120, 150], ['fib(1)', 260, 150], ['fib(1)', 400, 150], ['fib(0)', 500, 150], ['fib(1)', 80, 210], ['fib(0)', 160, 210]]
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8]]
  return svg(640, 250, [
    ...edges.map(([a, b]) => line(nodes[a][1], nodes[a][2] + 10, nodes[b][1], nodes[b][2] - 14, { opacity: 0.5 })),
    ...nodes.map(([s, x, y], i) => box(x - 34, y - 14, 68, 26, s, { color: i === 2 || i === 3 ? col.rose : s === 'fib(1)' || s === 'fib(0)' ? col.green : col.blue })),
    lbl(20, 30, 'green: base cases', col.green, 'start', 10.5), lbl(20, 50, 'red: fib(2) is worked out twice', col.rose, 'start', 10.5),
    lbl(320, 244, 'fib(10) makes 177 calls this way: the same values are recalculated again and again.', undefined, 'middle', 10.5)
  ].join(''))
})()

const hierarchy = svg(640, 210, [
  box(240, 10, 160, 34, 'Theatre booking', { color: col.gold }),
  ...[['Show menu', 40], ['Book seats', 240], ['Print tickets', 440]].map(([s, x]) => box(x as number, 80, 160, 34, s as string, { color: col.blue }) + line(320, 44, (x as number) + 80, 80, { opacity: 0.6 })),
  ...[['Choose show', 160], ['Pick seats', 280], ['Take payment', 400]].map(([s, x]) => box((x as number) - 50, 150, 110, 34, s as string, { color: col.purple }) + line(320, 114, (x as number) + 5, 150, { opacity: 0.6 })),
  lbl(320, 204, 'A hierarchy chart shows how a problem breaks down into subroutines (top-down design). It does not show order or loops.', undefined, 'middle', 10)
].join(''))

const classDiagram = svg(660, 330, [
  // Show
  `<rect x="230" y="10" width="200" height="110" rx="4" style="fill:var(--panel)" stroke="${col.blue}"/>`,
  lbl(330, 30, 'Show', col.blue, 'middle', 12), line(230, 38, 430, 38, { color: col.blue }),
  lbl(240, 56, '# title : String', undefined, 'start', 10.5), lbl(240, 72, '− seats : Integer', undefined, 'start', 10.5), line(230, 80, 430, 80, { color: col.blue }),
  lbl(240, 98, '+ GetSeats() : Integer', undefined, 'start', 10.5), lbl(240, 114, '+ Describe() : String', undefined, 'start', 10.5),
  // Musical
  `<rect x="230" y="200" width="200" height="96" rx="4" style="fill:var(--panel)" stroke="${col.purple}"/>`,
  lbl(330, 220, 'Musical', col.purple, 'middle', 12), line(230, 228, 430, 228, { color: col.purple }),
  lbl(240, 246, '# composer : String', undefined, 'start', 10.5), line(230, 254, 430, 254, { color: col.purple }),
  lbl(240, 272, '+ Describe() : String', undefined, 'start', 10.5), lbl(240, 288, '  (overrides)', col.purple, 'start', 9.5),
  line(330, 200, 330, 136, { color: col.purple }), path('M318 136 L342 136 L330 120 Z', { color: col.purple, fill: 'none' }), lbl(338, 170, 'inheritance', col.purple, 'start', 10),
  // Theatre
  `<rect x="10" y="30" width="140" height="70" rx="4" style="fill:var(--panel)" stroke="${col.gold}"/>`, lbl(80, 50, 'Theatre', col.gold, 'middle', 12), line(10, 58, 150, 58, { color: col.gold }), lbl(20, 78, '− name : String', undefined, 'start', 10.5),
  line(164, 65, 230, 65, { color: col.gold }), path('M150 65 L157 59 L164 65 L157 71 Z', { color: col.gold, fill: 'none' }), lbl(190, 56, '1  0..*', undefined, 'middle', 9.5), lbl(190, 84, 'aggregation', col.gold, 'middle', 9.5),
  // Seat
  `<rect x="10" y="200" width="140" height="70" rx="4" style="fill:var(--panel)" stroke="${col.green}"/>`, lbl(80, 220, 'Seat', col.green, 'middle', 12), line(10, 228, 150, 228, { color: col.green }), lbl(20, 248, '− row : Char', undefined, 'start', 10.5),
  line(80, 114, 80, 200, { color: col.green }), path(`M80 100 L86 107 L80 114 L74 107 Z`, { color: col.green, fill: col.green }), lbl(88, 160, 'composition', col.green, 'start', 9.5),
  lbl(460, 40, 'Access modifiers', undefined, 'start', 11), lbl(470, 60, '+ public', undefined, 'start', 10.5), lbl(470, 76, '− private', undefined, 'start', 10.5), lbl(470, 92, '# protected', undefined, 'start', 10.5),
  lbl(460, 130, 'Hollow triangle: "is a"', col.purple, 'start', 10.5), lbl(460, 150, 'Hollow diamond: "has a",', col.gold, 'start', 10.5), lbl(470, 166, 'parts can exist alone', col.gold, 'start', 10.5),
  lbl(460, 186, 'Filled diamond: "has a",', col.green, 'start', 10.5), lbl(470, 202, 'parts die with the whole', col.green, 'start', 10.5)
].join(''))

export const csProgramming2Lessons: Lesson[] = [
  {
    id: 'l-cs-subroutines', topicId: T6, subject: 'cs', title: 'Subroutines, parameters and return values', minutes: 45, mode: 'revise',
    intro: 'What subroutines are and why they are used, the difference between functions and procedures, parameters vs arguments, passing by value vs by reference (and what Python actually does), and returning values. Every exam-style "advantage of subroutines" point explained.',
    blocks: [
      spec(
        'Understand what a subroutine is; be able to explain the advantages of using subroutines in programs (4.1.1.10)',
        'Describe the use of parameters to pass data within programs; use subroutines that return values to the calling routine (4.1.1.11, 4.1.1.12)'
      ),
      keyterms([
        ['Subroutine', 'A named, self-contained block of code that performs a specific task and can be called from elsewhere.'],
        ['Function', 'A subroutine that returns a value.'],
        ['Procedure', 'A subroutine that does not return a value.'],
        ['Parameter', 'A variable in the subroutine definition that receives a value (total, used).'],
        ['Argument', 'The actual value passed in the call (120, 45).']
      ]),
      prior(['What does RETURN do?', 'Sends a value back and ends the subroutine'], ['What is a variable?', 'A named memory location'], ['Give a built-in Python function', 'len(), print(), int()']),

      h('Skill 1: calling and returning'),
      diagram(callFlow, 'A call copies the arguments into the parameters; the return value comes back to where the call was made.'),
      code(`def area(w, h):          # w and h are parameters
    return w * h

print(area(3, 4))        # 3 and 4 are arguments → 12`, 'A function in Python'),
      table(['Advantage', 'Why it helps'], [
        ['Reuse', 'Write once, call many times; less code to write and test'],
        ['Decomposition', 'A big problem becomes small, manageable tasks (top-down design)'],
        ['Easier testing and debugging', 'Each subroutine can be tested on its own (unit testing)'],
        ['Teamwork', 'Different programmers can write different subroutines'],
        ['Readability and maintenance', 'A meaningful name explains what a block does; a change happens in one place'],
        ['Libraries', 'Tested subroutines can be shared between programs']
      ]),

      h('Skill 2: passing parameters'),
      table(['', 'By value', 'By reference'], [
        ['What is passed', 'A copy of the value', 'The address of the original variable'],
        ['Changes inside the subroutine', 'Do not affect the original', 'Change the original'],
        ['Use when', 'The caller\'s data must be protected', 'Large data (no copying) or the subroutine must update it']
      ]),
      code(`def add_item(lst, item):
    lst.append(item)      # mutates the object: caller sees it

def reset(lst):
    lst = []              # rebinds the local name only: caller does NOT see it

a = [1, 2]
add_item(a, 3)
reset(a)
print(a)                  # [1, 2, 3]`, 'What Python does: it passes a reference to the object'),
      watch('Python is neither purely "by value" nor "by reference": it passes a reference to the object. Mutating a list affects the caller; reassigning the parameter does not. For integers and strings (immutable) it behaves like pass by value.'),
      ex('Example 2.1', 'A procedure Swap(a, b) is meant to exchange two integers. Explain why it fails if parameters are passed by value, and how to fix it.',
        ['By value, a and b are copies, so swapping them changes only the copies', 'The caller\'s variables are unchanged after the call', 'Fix 1: pass by reference (e.g. ByRef in VB, ref in C#)', 'Fix 2 (Python style): make it a function that returns both: x, y = swap(x, y)'],
        'Pass by reference, or return the swapped values'),
      mistake('Calling a function and ignoring the result. area(3, 4) on its own line computes 12 and throws it away. Store it (a = area(3, 4)) or use it (print(area(3, 4))).'),
      tryIt(mcq('lcsr-1', T6, 1, 'In def area(w, h): … area(3, 4), the values 3 and 4 are…', ['arguments', 'parameters', 'local variables', 'return values'], 'Arguments are the actual values passed.')),
      exercise('Exercise A · Subroutines', [
        q('State the difference between a function and a procedure.', 'A function returns a value; a procedure does not'),
        q('Give three advantages of using subroutines.', 'Reuse, easier testing, decomposition, teamwork, readability, maintenance (any three)'),
        q('Write a function IsEven(n) that returns True if n is even.', 'def is_even(n): return n % 2 == 0'),
        q('Write a function that takes a list of marks and returns the highest and lowest.', 'return max(marks), min(marks) (or a loop tracking both)', undefined, 'P'),
        q('Explain why passing a large array by reference can be more efficient than passing it by value.', 'By value copies every element (time and memory); by reference passes only an address', undefined, 'P')
      ]),
      h('Exam questions'),
      exam('A program uses a subroutine CalculateCost(Seats, Price) that returns the total cost.\n(a) State whether CalculateCost is a function or a procedure, with a reason. [1]\n(b) Explain the difference between a parameter and an argument, using CalculateCost as an example. [2]\n(c) Give two reasons why the programmer has used a subroutine rather than writing the calculation in the main program. [2]', 5,
        ['(a) Function, because it returns a value (B1)', '(b) Parameters (Seats, Price) are the variables named in the subroutine definition (B1)', '(b) Arguments are the actual values passed when it is called, e.g. CalculateCost(4, 12.50) (B1)', '(c) Can be called many times without repeating code (B1)', '(c) Can be tested independently / easier to maintain / readable name (B1)']),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Subroutine: named, self-contained block; function returns a value, procedure does not', 'Parameters are in the definition; arguments are the values passed', 'By value passes a copy; by reference passes the address so changes affect the original', 'Python passes object references: mutation is visible, reassignment is not', 'Advantages: reuse, decomposition, testing, teamwork, readability, maintenance'],
    checks: [mcq('lc-csr-1', T6, 1, 'A subroutine that returns a value is a…', ['function', 'procedure', 'parameter', 'module'], 'Functions return values.')],
    quiz: [
      mcq('lq-csr-1', T6, 1, 'Passing by value means…', ['a copy is passed', 'the address is passed', 'the subroutine cannot read it', 'the value is global'], 'Changes do not affect the original.'),
      mcq('lq-csr-2', T6, 2, 'After a = [1,2]; f(a) where f does lst.append(3), a is…', ['[1, 2, 3]', '[1, 2]', '[3]', 'an error'], 'Mutation through the reference.'),
      mcq('lq-csr-3', T6, 2, 'After a = [1,2]; g(a) where g does lst = [], a is…', ['[1, 2]', '[]', 'None', 'an error'], 'Reassignment only changes the local name.'),
      mcq('lq-csr-4', T6, 1, 'Which is NOT an advantage of subroutines?', ['They make every program run faster', 'Code reuse', 'Easier testing', 'Teamwork'], 'Calls actually add a small overhead.'),
      short('lq-csr-5', T6, 2, 'Explain one situation where passing by reference is better than by value.', ['When the subroutine must change the caller\'s variable', 'Or for large data structures, to avoid copying'], 'Either reason, explained.', 2)
    ]
  },

  {
    id: 'l-cs-stackframes', topicId: T7, subject: 'cs', title: 'Local and global variables, and stack frames', minutes: 40, mode: 'revise',
    intro: 'Scope: what local and global variables are, why local variables are good practice, and what happens to a variable with the same name in both. Then how subroutine calls actually work: the call stack, and the stack frame holding the return address, parameters and local variables.',
    blocks: [
      spec(
        'Be able to contrast local variables with global variables; explain the advantages of using local variables (4.1.1.13)',
        'Be able to explain how a stack frame is used with subroutine calls to store return addresses, parameters and local variables (4.1.1.14)'
      ),
      keyterms([
        ['Scope', 'The part of a program where a variable can be used.'],
        ['Local variable', 'Declared inside a subroutine; exists only while it runs and is only accessible there.'],
        ['Global variable', 'Declared outside all subroutines; accessible anywhere and exists for the whole run.'],
        ['Stack frame', 'The block of data pushed onto the call stack for each subroutine call.']
      ]),
      prior(['How does a stack add and remove items?', 'LIFO: push and pop at the top'], ['What is a parameter?', 'A variable in a subroutine definition that receives a value'], ['What does RETURN do?', 'Ends the subroutine and sends back a value']),

      h('Skill 1: local vs global'),
      code(`x = 5                 # global
def f():
    x = 10            # a NEW local x; the global is untouched
    return x
print(f(), x)         # 10 5

count = 0
def inc():
    global count      # explicitly use the global
    count += 1
inc(); inc()
print(count)          # 2`, 'Scope in Python (outputs from running it)'),
      table(['Advantage of local variables', 'Why'], [
        ['No unintended side effects', 'Another subroutine cannot accidentally change them'],
        ['Subroutines are self-contained', 'Easier to reuse, test and move to another program'],
        ['Same name reusable', 'Two subroutines can both use i or total safely'],
        ['Memory freed', 'Released when the subroutine ends']
      ]),
      watch('If a local variable has the same name as a global, the local one is used inside the subroutine (it "shadows" the global). This is a favourite exam question: trace the code and keep the two separate.'),
      mistake('"Global variables are always wrong" is too strong for an exam answer. Constants are often global and safe, because they cannot change. The problem is global variables that many subroutines can change.'),

      h('Skill 2: stack frames'),
      diagram(stackPic, 'Each call pushes a frame; each return pops one. The stack unwinds in reverse order of the calls.'),
      p('**Why a stack:** the most recent call must be the first to finish (a subroutine cannot return until everything it called has returned). That is exactly LIFO, so a stack is the natural structure.'),
      ex('Example 2.1', 'Main calls A, A calls B, and B calls C. Describe the call stack while C is running and what happens when C finishes.',
        ['Bottom to top: Main\'s frame, A\'s, B\'s, C\'s (C on top)', 'Each frame holds its return address, parameters and local variables', 'When C finishes, its frame is popped', 'Control jumps to the return address stored in it (the line in B after the call), and B\'s locals are available again'],
        'Stack: Main, A, B, C; C is popped and B resumes'),
      tryIt(mcq('lcsf-1', T7, 2, 'Which of these is NOT stored in a stack frame?', ['The source code of the subroutine', 'The return address', 'Parameters', 'Local variables'], 'Code is stored elsewhere; the frame holds data for one call.')),
      exercise('Exercise A · Scope and stack frames', [
        q('State two differences between local and global variables.', 'Scope: local only in its subroutine vs anywhere; lifetime: local while the subroutine runs vs whole program'),
        q('Give two advantages of using local variables.', 'No side effects; self-contained/reusable subroutines; same names reusable; memory freed'),
        q('A global variable total is set to 0. Procedure Add(n) declares its own local variable total ← 0, then does total ← total + n. The main program calls Add(5) twice, then outputs total. What is output?', '0: Add changes only its own local total', undefined, 'P'),
        q('Explain why the return address must be stored when a subroutine is called.', 'So the processor knows which instruction to continue from after the subroutine ends', undefined, 'P'),
        q('Explain what causes a stack overflow.', 'Too many nested calls (often recursion without a working base case) fill the memory allocated to the stack', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Explain how a stack frame is used when a subroutine is called and when it returns. [4]', 4,
        ['When a subroutine is called a stack frame is pushed onto the call stack (B1)', 'It stores the return address (B1)', 'It stores the parameters and local variables (B1)', 'On return the frame is popped and execution continues from the return address (B1)'],
        'Name all three contents (return address, parameters, local variables) and both actions (push on call, pop on return).'),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Local: inside a subroutine, exists only while it runs; global: everywhere, whole run', 'A local with the same name hides the global inside that subroutine', 'Locals avoid side effects and make subroutines reusable and testable', 'A call pushes a stack frame: return address, parameters, local variables', 'Return pops the frame and jumps to the return address; too many frames causes stack overflow'],
    checks: [mcq('lc-csf-1', T7, 1, 'A variable declared inside a subroutine is…', ['local', 'global', 'constant', 'static'], 'Its scope is that subroutine.')],
    quiz: [
      mcq('lq-csf-1', T7, 1, 'The call stack is which kind of structure?', ['LIFO', 'FIFO', 'Random access', 'Circular'], 'Last called, first to return.'),
      mcq('lq-csf-2', T7, 2, 'x = 5 globally; f sets x = 10 locally. After calling f, print(x) shows…', ['5', '10', 'an error', 'None'], 'The local x is separate.'),
      mcq('lq-csf-3', T7, 2, 'When a subroutine returns, its frame is…', ['popped', 'pushed', 'copied', 'saved to disk'], 'Removed from the top.'),
      mcq('lq-csf-4', T7, 2, 'Which is an advantage of local variables?', ['They cannot be changed by other subroutines', 'They last for the whole program', 'They use more memory', 'They can be used anywhere'], 'No side effects.'),
      short('lq-csf-5', T7, 3, 'State the three items stored in a stack frame.', ['Return address', 'Parameters', 'Local variables'], 'All three.', 3)
    ]
  },

  {
    id: 'l-cs-recursion', topicId: T8, subject: 'cs', title: 'Recursive techniques', minutes: 55, mode: 'revise',
    intro: 'What makes a subroutine recursive (a base case and a general case that moves towards it), tracing recursive calls with the stack, classic examples (factorial, Fibonacci, digit sum, binary search, Towers of Hanoi), recursion vs iteration, and the trace questions AQA loves.',
    blocks: [
      spec(
        'Be familiar with the use of recursive techniques in programming languages (general and base cases and the mechanism for implementation) (4.1.1.15)',
        'Be able to solve simple problems using recursion (4.1.1.15)'
      ),
      keyterms([
        ['Recursive subroutine', 'One that calls itself.'],
        ['Base case', 'A condition where the subroutine returns without calling itself, stopping the recursion.'],
        ['General case', 'The recursive call, which must move towards the base case.'],
        ['Stack overflow', 'Running out of stack memory because there are too many nested calls.']
      ]),
      prior(['5! = ?', '120'], ['What is stored in a stack frame?', 'Return address, parameters, local variables'], ['13 in binary', '1101']),

      h('Skill 1: the anatomy of recursion'),
      code(`def fact(n):
    if n <= 1:            # base case: stops the recursion
        return 1
    return n * fact(n - 1)  # general case: smaller problem

print(fact(5))            # 120`, 'Factorial, recursively'),
      p('**Why it works:** n! = n × (n − 1)!, so the problem is defined in terms of a smaller copy of itself. Each call waits (its frame stays on the stack) until the smaller call returns. When n reaches 1 the base case returns 1, and the waiting calls finish in reverse order: 2 × 1, then 3 × 2, then 4 × 6, then 5 × 24.'),
      table(['Call', 'Waits for', 'Returns'], [['fact(5)', 'fact(4)', '5 × 24 = 120'], ['fact(4)', 'fact(3)', '4 × 6 = 24'], ['fact(3)', 'fact(2)', '3 × 2 = 6'], ['fact(2)', 'fact(1)', '2 × 1 = 2'], ['fact(1)', '(base case)', '1']]),
      mistake('No base case, or a general case that does not move towards it (e.g. fact(n) calling fact(n)), recurses until the stack overflows. Python stops at about 1000 levels with a RecursionError.'),

      h('Skill 2: tracing recursion'),
      ex('Example 2.1', 'What does Mystery(13) return?\nFUNCTION Mystery(n)\n    IF n = 0 THEN RETURN ""\n    RETURN Mystery(n DIV 2) + STR(n MOD 2)\nENDFUNCTION',
        ['Mystery(13) = Mystery(6) + "1"', 'Mystery(6) = Mystery(3) + "0"', 'Mystery(3) = Mystery(1) + "1"', 'Mystery(1) = Mystery(0) + "1" = "" + "1" = "1"', 'Unwind: "1" + "1" = "11"; + "0" = "110"; + "1" = "1101"'],
        '"1101": it converts n to binary'),
      ex('Example 2.2: digit sum', 'Write a recursive function that returns the sum of the digits of a non-negative integer.',
        ['Base case: n = 0 returns 0', 'General case: last digit (n MOD 10) + digit sum of the rest (n DIV 10)', 'n DIV 10 is smaller, so it moves towards 0', 'DigitSum(4728) = 8 + DigitSum(472) = 8 + 2 + 7 + 4 + 0 = 21'],
        'def digsum(n): return 0 if n == 0 else n % 10 + digsum(n // 10)'),
      code(`def bsearch(a, t, lo, hi):
    if lo > hi:
        return -1                      # base case: not found
    mid = (lo + hi) // 2
    if a[mid] == t:
        return mid                     # base case: found
    if a[mid] < t:
        return bsearch(a, t, mid + 1, hi)
    return bsearch(a, t, lo, mid - 1)

print(bsearch([3, 8, 12, 19, 25, 31, 40], 25, 0, 6))   # 4`, 'Recursive binary search: two base cases'),
      tryIt(mcq('lcrc-1', T8, 2, 'Which line is the base case of fact?', ['if n <= 1: return 1', 'return n * fact(n - 1)', 'def fact(n):', 'print(fact(5))'], 'The case that does not call itself.')),

      h('Skill 3: recursion vs iteration'),
      diagram(fibTree, 'Naive recursive Fibonacci repeats work: the tree doubles in size with each level.'),
      table(['', 'Recursion', 'Iteration'], [
        ['Code', 'Often shorter and closer to the mathematical definition', 'Can be longer for naturally recursive problems'],
        ['Memory', 'A stack frame per call; risk of stack overflow', 'Constant extra memory for a simple loop'],
        ['Speed', 'Call overhead; may repeat work (Fibonacci)', 'Usually faster'],
        ['Best for', 'Trees, graphs (depth-first), divide and conquer, Hanoi', 'Simple repetition, counting']
      ]),
      p('**Towers of Hanoi:** to move n discs from A to C, move n − 1 discs to B, move the largest to C, then move n − 1 from B to C. The recursive solution is three lines; the number of moves is 2ⁿ − 1 (7 for 3 discs, checked by running it), which an iterative version struggles to express so clearly.'),
      exercise('Exercise A · Recursion', [
        q('State the two features every recursive subroutine must have.', 'A base case; a general case that calls itself with a value closer to the base case'),
        q('Write a recursive function Power(b, n) for n ≥ 0.', 'if n == 0: return 1; return b * power(b, n − 1)'),
        q('Trace digsum(305).', '5 + digsum(30) = 5 + 0 + digsum(3) = 5 + 0 + 3 + digsum(0) = 8'),
        q('Write a recursive function that reverses a string.', 'if s == "": return ""; return rev(s[1:]) + s[0]', undefined, 'P'),
        q('Explain why fib(30) computed with the naive recursive function is slow, and suggest a fix.', 'Each call makes two more, so values are recomputed exponentially many times; store results (memoisation) or use a loop', undefined, 'P'),
        q('How many moves does Towers of Hanoi need for 10 discs?', '2¹⁰ − 1 = 1023', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('FUNCTION F(n)\n    IF n = 1 THEN\n        RETURN 1\n    ELSE\n        RETURN n + F(n − 1)\n    ENDIF\nENDFUNCTION\n(a) Identify the base case. [1]\n(b) Trace F(4), showing each call and value returned. [3]\n(c) State what F calculates. [1]\n(d) Explain what happens if F is called with n = 0. [2]', 7,
        ['(a) IF n = 1 THEN RETURN 1 (B1)', '(b) F(4) calls F(3), F(2), F(1) (B1)', '(b) F(1) = 1, F(2) = 3, F(3) = 6 (B1)', '(b) F(4) = 10 (B1)', '(c) The sum of the integers from 1 to n (B1)', '(d) n never equals 1 (goes 0, −1, −2, …) so the base case is never reached (B1)', '(d) The stack fills up: stack overflow / program crashes (B1)'],
        'In traces, show the calls going down and the returns coming back up. Examiners award marks for both directions.'),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Recursive subroutines call themselves; they need a base case and a general case that moves towards it', 'Each call is a stack frame; frames unwind in reverse order when the base case returns', 'Missing or unreachable base case → stack overflow', 'Recursion: elegant for trees, divide and conquer, Hanoi; costs memory and call overhead', 'Naive Fibonacci repeats work (177 calls for fib(10)); iteration or memoisation fixes it'],
    checks: [mcq('lc-crc-1', T8, 1, 'A recursive subroutine with no base case will…', ['cause a stack overflow', 'return 0', 'run once', 'become iterative'], 'It never stops calling itself.')],
    quiz: [
      mcq('lq-crc-1', T8, 1, 'fact(4) returns…', ['24', '10', '16', '4'], '4 × 3 × 2 × 1.'),
      mcq('lq-crc-2', T8, 2, 'Mystery(n) = Mystery(n DIV 2) + STR(n MOD 2) converts n to…', ['binary', 'hexadecimal', 'its digit sum', 'reverse order'], 'Remainders when dividing by 2.'),
      num('lq-crc-3', T8, 2, 'digsum(4728) with the recursive digit sum?', 21, 0, '8 + 2 + 7 + 4.'),
      num('lq-crc-4', T8, 2, 'Moves for Towers of Hanoi with 3 discs?', 7, 0, '2³ − 1.'),
      short('lq-crc-5', T8, 2, 'Give one advantage and one disadvantage of recursion compared with iteration.', ['Advantage: shorter/clearer code for naturally recursive problems', 'Disadvantage: uses more memory (stack frames) / risk of stack overflow / slower'], 'One of each.', 2)
    ]
  },

  {
    id: 'l-cs-paradigms', topicId: T9, subject: 'cs', title: 'Programming paradigms and the procedural approach', minutes: 35, mode: 'revise',
    intro: 'What a programming paradigm is, the paradigms AQA names (procedural, object-oriented, functional, and declarative in outline), structured programming and its control structures, and hierarchy charts for top-down design.',
    blocks: [
      spec(
        'Understand the characteristics of the procedural- and object-oriented programming paradigms, and have experience of programming in each (4.1.2.1)',
        'Understand the structured approach to program design and construction; be able to construct and use hierarchy charts when designing programs; explain the advantages of the structured approach (4.1.2.2)'
      ),
      keyterms([
        ['Paradigm', 'A style or way of thinking about programming.'],
        ['Procedural', 'A program is a sequence of instructions grouped into procedures/functions that act on data.'],
        ['Structured programming', 'Using only sequence, selection and iteration, with modules (subroutines) designed top-down.'],
        ['Hierarchy chart', 'A diagram showing how a program is decomposed into subroutines.']
      ]),
      prior(['Name the three basic control structures', 'Sequence, selection, iteration'], ['What is a subroutine?', 'A named, self-contained block of code'], ['What is top-down design?', 'Breaking a problem into smaller and smaller sub-problems']),

      h('Skill 1: paradigms'),
      table(['Paradigm', 'Core idea', 'Example languages'], [
        ['Procedural', 'Step-by-step instructions in procedures; data and code kept separate', 'C, Pascal, Python (used this way)'],
        ['Object-oriented', 'Objects bundle data (attributes) and behaviour (methods)', 'Java, C#, Python'],
        ['Functional', 'Programs are built from pure functions without changing state', 'Haskell, F#'],
        ['Declarative / logic', 'Describe what you want, not how to get it', 'SQL, Prolog']
      ]),
      p('**Why have different paradigms:** each suits different problems. Procedural code is direct and efficient for simple, linear tasks. OOP models systems made of interacting things (a theatre with shows and seats). Functional code is easy to reason about and to run in parallel because nothing changes state. SQL is declarative: you say which rows you want and the database decides how to find them.'),

      h('Skill 2: the structured approach'),
      diagram(hierarchy, 'A hierarchy chart for a booking program. Each box becomes a subroutine.'),
      table(['Advantage of the structured approach', 'Why'], [
        ['Easier to understand', 'Each module does one job with a clear interface'],
        ['Easier to test and debug', 'Modules can be tested separately'],
        ['Teamwork', 'Modules can be shared out'],
        ['Maintainable', 'A change is confined to one module'],
        ['Reusable', 'Modules can be used in other programs']
      ]),
      mistake('A hierarchy chart is not a flowchart: it shows what is broken into what, not the order steps happen in or any loops and decisions.'),
      tryIt(mcq('lcpd-1', T9, 1, 'SQL is an example of which paradigm?', ['Declarative', 'Procedural', 'Object-oriented', 'Functional'], 'You state what you want, not how.')),
      exercise('Exercise A · Paradigms', [
        q('Describe the difference between procedural and object-oriented programming.', 'Procedural: separate data and procedures acting on it; OOP: data and methods combined in objects, with encapsulation and inheritance'),
        q('Draw a hierarchy chart for a program that reads exam marks from a file, calculates statistics and prints a report.', 'Top: Exam report; next level: Read file, Calculate statistics (mean, max, min), Print report', undefined, 'P'),
        q('State three advantages of the structured approach.', 'Readability, independent testing, teamwork, maintainability, reuse'),
        q('Explain why the functional paradigm makes programs easier to run on several processors at once.', 'Pure functions have no side effects or shared changing state, so calls can run in parallel safely', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A school is writing a program to manage clubs.\n(a) Describe the structured approach to program design. [2]\n(b) Explain two advantages of using the structured approach for this program. [2]', 4,
        ['(a) Top-down design: problem broken into smaller sub-problems/modules (B1)', '(a) Each module is a subroutine using sequence, selection and iteration, with clear interfaces (B1)', '(b) Modules can be written and tested independently, e.g. by different programmers (B1)', '(b) Easier to maintain: changing the club sign-up module does not affect the rest (B1)']),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Paradigm = style of programming: procedural, OOP, functional, declarative', 'Procedural keeps data and procedures separate; OOP bundles them into objects', 'Structured programming: sequence, selection, iteration and top-down modules', 'Hierarchy charts show decomposition, not order', 'Advantages: readable, testable, teamwork, maintainable, reusable'],
    checks: [mcq('lc-cpd-1', T9, 1, 'A hierarchy chart shows…', ['how a problem is broken into modules', 'the order of instructions', 'the data stored in a database', 'loops and decisions'], 'Decomposition only.')],
    quiz: [
      mcq('lq-cpd-1', T9, 1, 'Which paradigm bundles data and methods together?', ['Object-oriented', 'Procedural', 'Declarative', 'Assembly'], 'Objects.'),
      mcq('lq-cpd-2', T9, 1, 'Haskell is an example of a…', ['functional language', 'procedural language', 'markup language', 'query language'], 'Pure functions.'),
      mcq('lq-cpd-3', T9, 2, 'Structured programming uses only…', ['sequence, selection and iteration', 'GOTO statements', 'objects', 'recursion'], 'Plus subroutines.'),
      mcq('lq-cpd-4', T9, 2, 'Top-down design means…', ['breaking a problem into smaller sub-problems', 'writing code from the last line up', 'testing the top module only', 'using global variables'], 'Stepwise refinement.'),
      short('lq-cpd-5', T9, 2, 'Give two advantages of the structured approach.', ['Modules tested independently', 'Easier to maintain/understand / teamwork / reuse'], 'Any two.', 2)
    ]
  },

  {
    id: 'l-cs-oop', topicId: T10, subject: 'cs', title: 'Object-oriented programming: classes, inheritance, aggregation and polymorphism', minutes: 75, mode: 'revise',
    intro: 'Everything in AQA 4.1.2.3: classes, objects and instantiation, encapsulation and access modifiers, inheritance, aggregation vs composition, polymorphism and overriding, abstract and virtual methods, class diagrams, and the three design principles. Built around a theatre example and tied to the Skeleton Program.',
    blocks: [
      spec(
        'Be familiar with: class, object, instantiation, encapsulation, inheritance, aggregation, composition, polymorphism, overriding (4.1.2.3)',
        'Know why the object-oriented paradigm is used; be aware of the design principles: encapsulate what varies, favour composition over inheritance, program to interfaces not implementation (4.1.2.3)',
        'Be able to write object-oriented programs; be able to draw and interpret class diagrams; understand public, private and protected specifiers; abstract, virtual and static methods (4.1.2.3)'
      ),
      keyterms([
        ['Class', 'A blueprint defining the attributes and methods its objects will have.'],
        ['Object', 'An instance of a class, with its own attribute values.'],
        ['Instantiation', 'Creating an object from a class (calls the constructor).'],
        ['Encapsulation', 'Bundling data with the methods that act on it, and hiding the data so it can only be accessed through those methods.'],
        ['Inheritance', 'A subclass gets the attributes and methods of its superclass ("is a").'],
        ['Polymorphism', 'Objects of different classes respond to the same method call in their own way.']
      ]),
      prior(['What is a record?', 'A collection of related fields of different types'], ['What does a function return?', 'A value'], ['Python: what does self refer to?', 'The object the method was called on']),

      h('Skill 1: classes, objects and encapsulation'),
      code(`class Show:
    def __init__(self, title, seats):      # constructor
        self._title = title                # protected (convention)
        self.__seats = seats               # private (name-mangled)

    def get_seats(self):                   # accessor (getter)
        return self.__seats

    def describe(self):
        return f"{self._title} ({self.__seats} seats)"

hamlet = Show("Hamlet", 120)               # instantiation
print(hamlet.describe())                   # Hamlet (120 seats)
print(hamlet.__seats)                      # AttributeError`, 'A class with encapsulated attributes (outputs from running it)'),
      p('**Why encapsulate:** if other code can only change seats through methods, the class can check every change (no negative seats) and the internal representation can change later without breaking anything that uses the class. This is information hiding.'),
      table(['Specifier', 'Symbol', 'Accessible from', 'Python'], [['Public', '+', 'Anywhere', 'name'], ['Private', '−', 'Only inside the class', '__name (name-mangled to _Class__name)'], ['Protected', '#', 'The class and its subclasses', '_name (by convention only)']]),
      watch('The Skeleton Program\'s Game class uses double underscores (private), while Tile, Player and Pile use single underscores (protected). Expect a question on the difference.'),

      h('Skill 2: inheritance, overriding and polymorphism'),
      code(`class Musical(Show):                       # Musical inherits from Show
    def __init__(self, title, seats, composer):
        super().__init__(title, seats)         # reuse the parent constructor
        self._composer = composer

    def describe(self):                        # overrides Show.describe
        return super().describe() + f", music by {self._composer}"

shows = [Show("Hamlet", 120), Musical("Oliver!", 300, "Bart")]
for s in shows:
    print(s.describe())                        # polymorphism
# Hamlet (120 seats)
# Oliver! (300 seats), music by Bart`, 'Inheritance and overriding; one loop, two behaviours'),
      p('**Why polymorphism helps:** the loop does not need to know which kind of show each object is. Adding a new subclass (Opera) with its own describe needs no change to the loop. That is "program to interfaces, not implementation".'),
      table(['Method type', 'Meaning'], [
        ['Virtual', 'Can be overridden in a subclass (all Python methods are virtual)'],
        ['Abstract', 'Declared but not implemented; subclasses must override it; the class cannot be instantiated'],
        ['Static', 'Belongs to the class, not an object; called without an instance (no self)']
      ]),

      h('Skill 3: aggregation, composition and class diagrams'),
      diagram(classDiagram, 'Class diagram symbols: inheritance (hollow triangle), aggregation (hollow diamond), composition (filled diamond).'),
      table(['', 'Aggregation', 'Composition'], [
        ['Relationship', '"Has a"; the parts can exist independently', '"Has a"; the parts cannot exist without the whole'],
        ['Example', 'A Theatre has Shows (a show can tour elsewhere)', 'A Theatre has Seats (destroy the theatre and the seats go too)'],
        ['Symbol', 'Hollow diamond at the whole', 'Filled diamond at the whole'],
        ['Creation', 'Parts usually created outside and passed in', 'Parts created inside the whole\'s constructor']
      ]),
      ex('Example 3.1: from the Skeleton', 'Describe the relationship between the Game class and the Pile class in the Skeleton Program.',
        ['Game has an attribute __Board that is a list of Pile objects: a "has a" relationship', 'The Pile objects are created in Main or LoadGame, then passed into Game\'s constructor', 'So they exist independently of the Game object: aggregation (not composition)'],
        'Aggregation: Game has many Piles, which are created outside it'),
      table(['Design principle', 'Meaning'], [
        ['Encapsulate what varies', 'Put the parts likely to change behind a class or method so changes stay local'],
        ['Favour composition over inheritance', 'Build objects from parts rather than deep inheritance trees, which are rigid and fragile'],
        ['Program to interfaces, not implementation', 'Write code that depends on what an object can do (its methods), not on its exact class']
      ]),
      mistake('Using inheritance for "has a". A Theatre is not a kind of Seat, so Theatre should not inherit from Seat. Inheritance is only for "is a": a Musical is a Show.'),
      tryIt(mcq('lcoo-1', T10, 2, 'A Car has an Engine created in the Car\'s constructor; scrapping the car destroys the engine. This is…', ['composition', 'aggregation', 'inheritance', 'polymorphism'], 'The part cannot exist without the whole.')),
      exercise('Exercise A · OOP', [
        q('Define encapsulation and give one advantage.', 'Bundling data and methods, hiding data behind methods; protects data from invalid changes / allows internal changes without affecting other code'),
        q('Explain the difference between a class and an object.', 'A class is a blueprint/template; an object is an instance created from it with its own attribute values'),
        q('Write a Python class BankAccount with a private balance, a deposit method, and a withdraw method that refuses to go below 0.', 'self.__balance; deposit adds; withdraw checks amount <= balance before subtracting', undefined, 'P'),
        q('A Pile in the Skeleton has a list of Tiles. Is this aggregation or composition? Justify.', 'Aggregation: Tiles are created outside (in Main/LoadGame) and added, and they move to the discard list when removed, so they exist independently', undefined, 'P'),
        q('Explain what is meant by overriding, using Musical.describe as an example.', 'A subclass provides its own version of an inherited method with the same name/signature; Musical.describe replaces Show.describe for Musical objects', undefined, 'P'),
        q('Explain why "favour composition over inheritance" is a design principle.', 'Composition is more flexible (parts can be swapped at runtime) and avoids fragile, deep hierarchies where a change to a superclass breaks subclasses', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A theatre system has a class Show with private attributes Title and Seats, and public methods GetSeats and Describe. A class Musical inherits from Show and adds a protected attribute Composer and its own Describe method.\n(a) Draw a class diagram for Show and Musical. [4]\n(b) Explain why Title and Seats are private. [2]\n(c) Explain how polymorphism is shown in this design. [2]', 8,
        ['(a) Two boxes with name / attributes / methods sections (B1)', '(a) Show: − Title, − Seats, + GetSeats, + Describe (B1)', '(a) Musical: # Composer, + Describe (B1)', '(a) Inheritance arrow from Musical to Show with a hollow triangle at Show (B1)', '(b) So they can only be accessed/changed through the class\'s methods (encapsulation) (B1)', '(b) Prevents invalid changes, e.g. negative seats, from outside code (B1)', '(c) Describe is overridden in Musical (B1)', '(c) Calling Describe on a list of Show and Musical objects runs the correct version for each object (B1)'],
        'In class diagrams, the arrowhead (hollow triangle) points to the superclass. Inherited attributes are not repeated in the subclass box.'),
      exam('Explain the difference between aggregation and composition, giving an example of each from a school system. [4]', 4,
        ['Both are "has a" relationships (B1)', 'Aggregation: the contained object can exist independently of the container (B1)', 'e.g. a Club has Students; deleting the club does not delete the students (B1)', 'Composition: the contained object is destroyed with the container, e.g. a Timetable has Lessons/Periods that make no sense without it (B1)']),
      stretch('Static methods and Python decorators', [
        p('A static method belongs to the class itself and has no access to a particular object\'s attributes. In Python it is written with @staticmethod above the def and has no self parameter, e.g. Show.is_valid_title(t) can check a title before any Show exists. A class method (@classmethod) receives the class instead, which is often used for alternative constructors such as Show.from_line("Hamlet,120").')
      ]),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Class = blueprint; object = instance; instantiation calls the constructor', 'Encapsulation hides data behind methods: + public, − private, # protected', 'Inheritance is "is a"; overriding replaces an inherited method; polymorphism runs the right version per object', 'Aggregation (hollow diamond): parts exist independently; composition (filled): parts die with the whole', 'Principles: encapsulate what varies; favour composition over inheritance; program to interfaces'],
    checks: [mcq('lc-coo-1', T10, 1, 'Creating an object from a class is called…', ['instantiation', 'inheritance', 'encapsulation', 'overriding'], 'Making an instance.')],
    quiz: [
      mcq('lq-coo-1', T10, 1, 'In a class diagram, − before an attribute means…', ['private', 'public', 'protected', 'static'], '+ public, − private, # protected.'),
      mcq('lq-coo-2', T10, 2, 'A Musical is a Show. This relationship is…', ['inheritance', 'aggregation', 'composition', 'association only'], '"Is a".'),
      mcq('lq-coo-3', T10, 2, 'In the Skeleton, Game holds Piles created in Main. This is…', ['aggregation', 'composition', 'inheritance', 'polymorphism'], 'The parts exist independently.'),
      mcq('lq-coo-4', T10, 2, 'A method declared but not implemented, which subclasses must override, is…', ['abstract', 'static', 'private', 'protected'], 'The class cannot be instantiated.'),
      short('lq-coo-5', T10, 2, 'Explain one advantage of encapsulation.', ['Data can only be changed through methods, which can validate changes', 'Or: internal implementation can change without affecting code that uses the class'], 'Explain, don\'t just name.', 2)
    ]
  }
]
