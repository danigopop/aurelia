import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, notation, num, p, prior, problem, q, recap, short, spec, stretch, table, tip, watch } from './helpers'
import { bigOCurves, callStack, dijkstraGraph, stackOps, twosWheel } from './csCoreDiagrams'

// Upgraded CS lessons (v0.5 format): binary and two's complement, stacks, Dijkstra, Big-O. All numbers checked with Python.

export const csCoreLessons: Lesson[] = [
  {
    id: 'l-cs-twos', topicId: 'cs-datarep-4', subject: 'cs', title: 'Unsigned binary and two\'s complement', minutes: 60, mode: 'learn',
    intro: 'Computers store every whole number as a pattern of bits. This lesson covers unsigned binary, adding and multiplying in binary, and two\'s complement, the system used for negative numbers, up to the subtraction and overflow questions on Paper 2.',
    blocks: [
      spec('Know the difference between unsigned and signed binary (4.5.4.1)', 'Know the range of values for n bits unsigned: 0 to 2ⁿ − 1', 'Add two unsigned binary integers and multiply two unsigned binary integers (4.5.4.2)', 'Represent negative and positive integers in two\'s complement, and perform subtraction using two\'s complement (4.5.4.3)', 'Know the range of values for n bits two\'s complement: −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1'),
      prior(['What is 101101₂ in denary?', '32 + 8 + 4 + 1 = 45.'], ['How many different patterns can 8 bits make?', '2⁸ = 256.'], ['What is 1 + 1 in binary?', '10 (write 0, carry 1).']),
      h('Unsigned binary'),
      p('In **unsigned** binary every bit has a positive place value, doubling from the right: 1, 2, 4, 8, 16, 32, 64, 128 for 8 bits. With n bits there are 2ⁿ patterns, so the range is **0 to 2ⁿ − 1**. Eight bits give 0 to 255.'),
      table(['128', '64', '32', '16', '8', '4', '2', '1', 'Denary'], [['0', '1', '1', '0', '0', '1', '0', '0', '100'], ['1', '1', '1', '1', '1', '1', '1', '1', '255']]),
      h('Adding unsigned binary'),
      p('Add column by column from the right, exactly like denary, using four rules: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, and 1 + 1 + 1 = 1 carry 1.'),
      ex('Worked example 1', 'Add 01101101 and 00111011.', ['Column by column from the right, carrying where two or three 1s meet.', '  01101101\n+ 00111011\n= 10101000', 'Check: 109 + 59 = 168, and 10101000 = 128 + 32 + 8 = 168 ✓'], '10101000'),
      watch('If the answer needs a 9th bit in an 8-bit register, that bit is lost. In unsigned arithmetic this is **overflow**: the stored result is wrong.'),
      h('Multiplying unsigned binary'),
      p('Use long multiplication. For each 1 in the multiplier, write the multiplicand shifted left by that bit\'s position, then add the rows. Each shift left multiplies by 2.'),
      ex('Worked example 2', 'Multiply 1011 by 0110.', ['The multiplier 0110 has 1s in the 2s and 4s columns.', '1011 × 2 = 10110 (shift left 1)', '1011 × 4 = 101100 (shift left 2)', 'Add: 10110 + 101100 = 1000010', 'Check: 11 × 6 = 66 = 64 + 2 ✓'], '1000010'),
      h('Two\'s complement'),
      p('To store negative numbers, two\'s complement gives the **most significant bit (MSB) a negative place value**. In 8 bits the MSB is worth **−128** and the rest are worth 64 down to 1 as usual. So any number starting with 1 is negative, and the range is **−128 to +127**. In general, n bits give **−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1**.'),
      table(['−128', '64', '32', '16', '8', '4', '2', '1', 'Denary'], [['1', '1', '1', '1', '1', '0', '1', '0', '−128 + 122 = −6'], ['0', '0', '0', '0', '0', '1', '1', '0', '+6'], ['1', '0', '0', '0', '0', '0', '0', '0', '−128'], ['1', '1', '1', '1', '1', '1', '1', '1', '−1']]),
      diagram(twosWheel, 'The 16 patterns of 4-bit two\'s complement arranged in a circle. Adding 1 moves one step clockwise, which is why ordinary binary addition still works.'),
      h('Converting to and from two\'s complement'),
      p('**Binary to denary:** add the place values, remembering the MSB is negative. 10110100 = −128 + 32 + 16 + 4 = −76.\n**Denary to binary (negative number):** write the positive version, then **flip every bit and add 1**. Shortcut: from the right, copy every bit up to and including the first 1, then flip all the rest.'),
      ex('Worked example 3', 'Represent −77 in 8-bit two\'s complement.', ['+77 = 01001101', 'Flip every bit: 10110010', 'Add 1: 10110011', 'Check: −128 + 32 + 16 + 2 + 1 = −77 ✓'], '10110011'),
      notation('Exam questions say "8-bit two\'s complement" or similar. Always write all 8 bits, including leading 0s for positive numbers: +6 is 00000110, not 110.'),
      h('Subtraction'),
      p('There is no separate subtraction circuit. To work out A − B, find **−B** in two\'s complement and **add** it to A. Ignore any carry out of the MSB.'),
      ex('Worked example 4', 'Calculate 56 − 75 using 8-bit two\'s complement.', ['56 = 00111000', '75 = 01001011 → flip 10110100 → add 1 → −75 = 10110101', 'Add: 00111000 + 10110101 = 11101101', 'Check: −128 + 64 + 32 + 8 + 4 + 1 = −19 ✓ (56 − 75 = −19)'], '11101101 = −19'),
      h('Overflow in two\'s complement'),
      p('Overflow happens when the true answer is outside the range. You can spot it without converting: **adding two numbers with the same sign gives a result with the opposite sign**. Adding numbers with different signs can never overflow.'),
      ex('Worked example 5', 'Add 100 and 50 in 8-bit two\'s complement.', ['100 = 01100100, 50 = 00110010', 'Sum = 10010110', 'Both inputs are positive (MSB 0) but the result has MSB 1, so it reads as −106. Overflow: +150 is above +127.'], 'Overflow'),
      mistake('Saying "there was a carry out, so overflow happened". In two\'s complement a carry out of the MSB is normal and ignored: −19 + 25 is 11101101 + 00011001 = (1)00000110 = +6, which is correct despite the carry. Use the sign rule instead.'),
      exercise('Exercise A · Unsigned binary', [
        q('State the range of an unsigned 6-bit integer.', '0 to 63'),
        q('Add these 8-bit unsigned numbers.', ['01111011', '10000000'], ['00110101 + 01000110', '01111111 + 00000001']),
        q('Multiply 1101 by 101 in binary. Check in denary.', '1000001 (13 × 5 = 65)'),
        q('Adding 11001000 and 01000000 in an 8-bit unsigned register gives what stored result, and why is it wrong?', '00001000; the true answer 264 needs 9 bits, so the carry is lost (overflow).', undefined, 'P')
      ]),
      exercise('Exercise B · Two\'s complement', [
        q('Convert to denary (8-bit two\'s complement).', ['−127', '−52', '+127'], ['10000001', '11001100', '01111111']),
        q('Represent in 8-bit two\'s complement.', ['10011100', '11101101', '10110111'], ['−100', '−19', '−73']),
        q('State the range of a 12-bit two\'s complement integer.', '−2048 to +2047'),
        q('What is 1101 in 4-bit two\'s complement? And 111010 in 6-bit?', ['−3', '−6']),
        q('Calculate 57 − 100 using 8-bit two\'s complement, showing your working.', '00111001 + 10011100 = 11010101 = −43'),
        q('Calculate −90 + (−60) in 8-bit two\'s complement. What has gone wrong?', '10100110 + 11000100 = (1)01101010 → 01101010 = +106. Two negatives gave a positive: overflow, because −150 is below −128.', undefined, 'P')
      ]),
      exam('Show how the subtraction 25 − 47 is carried out using 8-bit two\'s complement binary. Give your answer in binary and denary.', 3, ['25 = 00011001 and 47 = 00101111', '−47 = 11010001 (flip and add 1)', '00011001 + 11010001 = 11101010 = −22'], 'Show the negation step: the method marks are for converting 47 and for adding, not just the answer.', ['25 = 00011001', '47 = 00101111 → flip 11010000 → add 1 → 11010001', '00011001 + 11010001 = 11101010', '−128 + 64 + 32 + 8 + 2 = −22 ✓']),
      keyterms([['Unsigned binary', 'Every bit has a positive place value; range 0 to 2ⁿ − 1.'], ['Two\'s complement', 'Signed representation in which the MSB has place value −2ⁿ⁻¹.'], ['Overflow', 'The result is too large (or small) to be represented in the available bits.'], ['MSB', 'Most significant bit: the leftmost bit, with the largest place value.']]),
      stretch('Why two\'s complement and not sign-and-magnitude?', [p('Sign-and-magnitude uses the MSB as a plain sign flag (1 = negative). It has two zeros (00000000 and 10000000) and ordinary addition gives wrong answers for mixed signs, so a CPU would need extra circuits. Two\'s complement has one zero and lets the same adder do both addition and subtraction, which is why every modern CPU uses it.')]),
      link('Fixed point and floating point build directly on this: the MSB of a two\'s complement mantissa is still negative.')
    ],
    summary: ['Unsigned n bits: 0 to 2ⁿ − 1', 'Two\'s complement n bits: −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1; MSB is negative', 'Negate: flip all bits and add 1', 'A − B = A + (−B); ignore the carry out', 'Overflow: same-sign inputs give an opposite-sign result'],
    checks: [
      num('lc-tc-1', 'cs-datarep-4', 1, 'What is 10000001 in 8-bit two\'s complement (denary)?', -127, 0, '−128 + 1 = −127.'),
      mcq('lc-tc-2', 'cs-datarep-4', 1, 'Which is −1 in 8-bit two\'s complement?', ['11111111', '10000001', '10000000', '01111111'], '−128 + 127 = −1.'),
      mcq('lc-tc-3', 'cs-datarep-4', 2, 'What is the range of a 6-bit two\'s complement integer?', ['−32 to 31', '−31 to 32', '−64 to 63', '0 to 63'], '−2⁵ to 2⁵ − 1.')
    ],
    quiz: [
      num('lq-tc-1', 'cs-datarep-4', 1, 'What is the largest value an unsigned 10-bit integer can hold?', 1023, 0, '2¹⁰ − 1 = 1023.'),
      mcq('lq-tc-2', 'cs-datarep-4', 2, '−45 in 8-bit two\'s complement is…', ['11010011', '10101101', '11010010', '00101101'], '+45 = 00101101 → flip 11010010 → add 1 → 11010011.'),
      num('lq-tc-3', 'cs-datarep-4', 2, '10110011 in 8-bit two\'s complement is what in denary?', -77, 0, '−128 + 32 + 16 + 2 + 1 = −77.'),
      mcq('lq-tc-4', 'cs-datarep-4', 2, 'Which 8-bit two\'s complement addition overflows?', ['01100100 + 00110010', '01100100 + 11001110', '11111111 + 00000001', '10000000 + 01111111'], '100 + 50 = 150 > 127: two positives give a negative.'),
      mcq('lq-tc-5', 'cs-datarep-4', 1, 'Multiplying an unsigned binary number by 4 is the same as…', ['shifting it left 2 places', 'shifting it right 2 places', 'adding 4 to it', 'flipping its bits'], 'Each shift left doubles the value.'),
      short('lq-tc-6', 'cs-datarep-4', 2, 'Explain how a computer can subtract using only an adder.', ['Find the two\'s complement of the number being subtracted (flip the bits and add 1)', 'Add it to the other number, ignoring any carry out of the MSB'], 'A − B = A + (−B).', 2)
    ]
  },
  {
    id: 'l-cs-stacks', topicId: 'cs-ds-4', subject: 'cs', title: 'Stacks', minutes: 50, mode: 'learn',
    intro: 'A stack is a last-in, first-out (LIFO) abstract data type. It is behind subroutine calls, recursion, undo, back buttons and evaluating Reverse Polish expressions, and there is one in your Skeleton Program.',
    blocks: [
      spec('Be able to describe and apply the operations push, pop, peek (top), test for empty stack and test for full stack (4.2.3.1)', 'Know that stacks are LIFO and can be implemented with a static array and a top pointer', 'Describe the use of a stack in subroutine calls: the call stack and stack frames (4.1.1.15 link)'),
      prior(['What does "abstract data type" mean?', 'A data type defined by its operations and behaviour, not by how it is stored.'], ['What is the difference between a static and a dynamic data structure?', 'Static has a fixed size set when it is created (e.g. an array); dynamic can grow and shrink while the program runs (e.g. a linked list).'], ['How does a queue behave?', 'First in, first out (FIFO): items leave in the order they arrived.']),
      h('LIFO'),
      p('Think of a stack of plates: you add to the top and take from the top. The last item pushed is the first popped. Only the top item can be accessed.'),
      table(['Operation', 'Effect'], [['push(item)', 'Add item to the top (error if full: **stack overflow**)'], ['pop()', 'Remove and return the top item (error if empty: **stack underflow**)'], ['peek() / top()', 'Return the top item without removing it'], ['isEmpty()', 'True if there are no items'], ['isFull()', 'True if no space is left (static implementations)']]),
      diagram(stackOps, 'The same stack after each operation. The top pointer holds the index of the top item; −1 means empty.'),
      h('Array implementation'),
      p('A static stack uses an array of fixed size plus a **top pointer**. Push increments top then stores the item; pop reads the item then decrements top. The old value is not deleted: it is simply ignored, because it is above the top.'),
      code(`class Stack:
    def __init__(self, size):
        self.items = [None] * size
        self.top = -1                     # empty

    def is_empty(self):
        return self.top == -1

    def is_full(self):
        return self.top == len(self.items) - 1

    def push(self, item):
        if self.is_full():
            raise OverflowError("stack full")
        self.top += 1
        self.items[self.top] = item

    def pop(self):
        if self.is_empty():
            raise IndexError("stack empty")
        item = self.items[self.top]
        self.top -= 1
        return item

    def peek(self):
        if self.is_empty():
            raise IndexError("stack empty")
        return self.items[self.top]`, 'Array-based stack in Python'),
      notation('AQA pseudocode questions often call the pointer TopPointer and number the array from 0 or 1. Read the question: with a 1-based array, empty is usually TopPointer = 0.'),
      link('Skeleton Program: each **Pile** is a stack. Add pushes with insert(0, T), Remove pops index 0, GetSymbolOfTopTile peeks, and Add silently ignores a push when the pile is full instead of reporting overflow.'),
      h('The call stack'),
      p('When a subroutine is called, a **stack frame** is pushed onto the call stack. It holds the **return address** (where to continue afterwards), the **parameters** and the **local variables**. When the subroutine finishes, its frame is popped and execution jumps to the return address. Recursion works because each call has its own frame. Recursion without a base case keeps pushing frames until memory runs out: a **stack overflow**.'),
      diagram(callStack, 'Calling fact(3) recursively. Frames are pushed on each call and popped as each call returns.'),
      h('Using a stack: Reverse Polish notation'),
      p('To evaluate an RPN (postfix) expression, read left to right. Push each number. On an operator, pop two values, apply the operator (second popped ○ first popped), and push the result. The final value on the stack is the answer.'),
      ex('Worked example', 'Evaluate 3 4 + 2 × using a stack.', ['Push 3, push 4 → [3, 4]', '+ : pop 4 and 3, push 7 → [7]', 'Push 2 → [7, 2]', '× : pop 2 and 7, push 14 → [14]'], '14'),
      mistake('Getting the order wrong for − and ÷. For 8 2 −, the first item popped is 2, the second is 8, and the result is 8 − 2 = 6.'),
      exercise('Exercise · Stacks', [
        q('Starting with an empty stack, show its contents after: push(4), push(9), pop(), push(1), push(6), pop(), push(2).', '[4, 1, 2] with 2 on top'),
        q('A stack is stored in an array of size 5 with top = 4. What happens if push is called?', 'The stack is full (top = size − 1), so push reports an overflow error and the item is not added.'),
        q('Evaluate these RPN expressions with a stack.', ['22', '6', '20'], ['5 6 × 8 −', '8 2 −', '2 3 + 4 ×']),
        q('Explain why popping an item does not need to erase it from the array.', 'Only positions up to the top pointer are part of the stack; the old value above the top is overwritten by the next push.'),
        q('Give two uses of stacks other than RPN.', 'For example: the call stack for subroutines, undo in an editor, a browser back button, depth-first search, checking balanced brackets.', undefined, 'P')
      ]),
      exam('A stack is implemented using an array Items of size 10 and a variable Top, which is −1 when the stack is empty.\nDescribe the steps needed to pop an item from the stack.', 3, ['Check whether the stack is empty (Top = −1) and report an error/underflow if so', 'Otherwise copy/return the item at Items[Top]', 'Decrement Top by 1'], 'Three steps, three marks: check, read, move the pointer. Order matters: read before decrementing.'),
      keyterms([['Stack', 'LIFO abstract data type: items are added and removed at the top only.'], ['Top pointer', 'Index of the top item; −1 (or 0 with 1-based arrays) when empty.'], ['Stack frame', 'Return address, parameters and local variables of one subroutine call.'], ['Overflow / underflow', 'Pushing onto a full stack / popping from an empty one.']])
    ],
    summary: ['LIFO: last in, first out', 'push, pop, peek, isEmpty, isFull', 'Array + top pointer; −1 = empty', 'Call stack frames: return address, parameters, locals', 'RPN: push numbers, operators pop two and push the result'],
    checks: [
      mcq('lc-st-1', 'cs-ds-4', 1, 'push(3), push(7), pop(), push(5), peek() returns…', ['5', '7', '3', '12'], 'Stack after operations: [3, 5]; top is 5.'),
      mcq('lc-st-2', 'cs-ds-4', 1, 'Which is a typical use of a stack?', ['Storing return addresses for subroutine calls', 'Print queue', 'Breadth-first search', 'Round-robin scheduling'], 'The call stack stores return addresses. The others use queues.'),
      short('lc-st-3', 'cs-ds-4', 2, 'Describe the steps to pop an item from an array-based stack.', ['Check whether the stack is empty (top = −1) and report an error if so', 'Copy the item at the top position', 'Decrement the top pointer'], 'Check, read, decrement.', 3)
    ],
    quiz: [
      num('lq-st-1', 'cs-ds-4', 2, 'Evaluate the RPN expression 9 3 ÷ 4 ×.', 12, 0, '9 ÷ 3 = 3, then 3 × 4 = 12.'),
      mcq('lq-st-2', 'cs-ds-4', 1, 'What does a stack frame NOT usually contain?', ['The whole program\'s source code', 'The return address', 'Parameters', 'Local variables'], 'Frames hold return address, parameters and locals.'),
      mcq('lq-st-3', 'cs-ds-4', 2, 'A static stack of size 8 has top = 7 (0-based). Which is true?', ['isFull() is true', 'isEmpty() is true', 'It holds 7 items', 'peek() fails'], 'top = size − 1 means full, with 8 items.'),
      mcq('lq-st-4', 'cs-ds-4', 2, 'Recursion with no base case eventually causes…', ['a stack overflow', 'a queue underflow', 'a syntax error', 'nothing: it runs forever safely'], 'Each call pushes a frame until memory runs out.')
    ]
  },
  {
    id: 'l-cs-dijkstra', topicId: 'cs-algo-6', subject: 'cs', title: 'Dijkstra\'s shortest path algorithm', minutes: 55, mode: 'learn',
    intro: 'Dijkstra\'s algorithm finds the shortest path from one start node to every other node in a weighted graph with no negative weights. Exam questions usually ask you to trace it in a table, so this lesson drills the trace.',
    blocks: [
      spec('Understand and be able to trace Dijkstra\'s shortest path algorithm (4.3.6.1)', 'Be aware of applications of shortest path algorithms', 'Code is not required, but you should be able to follow it'),
      prior(['What is a weighted graph?', 'A graph whose edges carry a value (weight), such as a distance, time or cost.'], ['What does a priority queue do?', 'Removes the item with the highest priority (here, the smallest distance) first, whatever order items arrived in.'], ['What is the difference between a directed and an undirected graph?', 'In a directed graph edges have a direction (arrows); in an undirected graph each edge can be travelled both ways.']),
      h('The idea'),
      p('Keep a best-known distance for every node. Repeatedly take the **unvisited node with the smallest distance**, mark it visited (its distance is now final), and **relax** each of its edges: if going through it gives a shorter route to a neighbour, update that neighbour\'s distance and remember where it came from. It is a **greedy** algorithm.'),
      code(`1. Set dist[start] = 0 and every other dist = ∞. Set prev of every node = none.
2. While there are unvisited nodes:
     current ← the unvisited node with the smallest dist
     mark current as visited
     for each unvisited neighbour n of current:
         if dist[current] + weight(current, n) < dist[n]:
             dist[n] ← dist[current] + weight(current, n)
             prev[n] ← current
3. To get the path to a node, follow prev back to the start and reverse it.`, 'Dijkstra\'s algorithm'),
      diagram(dijkstraGraph(), 'The graph used in the worked trace. Edges are undirected.'),
      h('Worked trace from A'),
      p('Each row shows the table after visiting a node. A value in brackets is the previous node. Bold = visited (final).'),
      table(['Visit', 'A', 'B', 'C', 'D', 'E', 'F'], [
        ['start', '0', '∞', '∞', '∞', '∞', '∞'],
        ['A', '**0**', '4 (A)', '2 (A)', '∞', '∞', '∞'],
        ['C', '**0**', '3 (C)', '**2**', '10 (C)', '12 (C)', '∞'],
        ['B', '**0**', '**3**', '**2**', '8 (B)', '12 (C)', '∞'],
        ['D', '**0**', '**3**', '**2**', '**8**', '10 (D)', '14 (D)'],
        ['E', '**0**', '**3**', '**2**', '**8**', '**10**', '12 (E)'],
        ['F', '**0**', '**3**', '**2**', '**8**', '**10**', '**12**']
      ]),
      p('Reading back from F: F ← E ← D ← B ← C ← A, so the shortest path is **A → C → B → D → E → F** with length **12**. Notice B was first given 4 (direct from A) but improved to 3 via C. That improvement step is the whole point of relaxation.'),
      diagram(dijkstraGraph(['A', 'C', 'B', 'D', 'E', 'F']), 'The shortest path from A to F, length 12.'),
      watch('Once a node is visited its distance never changes. If you find yourself updating a visited node, you have picked the wrong "smallest unvisited" node earlier.'),
      h('Code (for reading, not memorising)'),
      code(`import heapq

def dijkstra(graph, start):
    dist = {n: float("inf") for n in graph}
    prev = {n: None for n in graph}
    dist[start] = 0
    pq = [(0, start)]                       # priority queue of (distance, node)
    visited = set()
    while pq:
        d, node = heapq.heappop(pq)
        if node in visited:
            continue
        visited.add(node)
        for nbr, w in graph[node].items():
            if nbr not in visited and d + w < dist[nbr]:
                dist[nbr] = d + w
                prev[nbr] = node
                heapq.heappush(pq, (dist[nbr], nbr))
    return dist, prev`, 'Python with a priority queue (graph as a dictionary of dictionaries)'),
      h('Applications and limits'),
      p('Uses include satnav routing, network routing protocols (finding the lowest-cost route for packets, as in OSPF) and planning in games. It gives wrong answers if any edge has a **negative weight**, because a visited node\'s distance is assumed final.'),
      problem('Dijkstra finds shortest paths from one start to all nodes. If you only need one destination you can stop when that node is visited.'),
      exercise('Exercise · Tracing Dijkstra', [
        q('Using the graph above, trace Dijkstra\'s algorithm from D. Give the final distance to every node.', 'A 8, B 5, C 6, D 0, E 2, F 4'),
        q('In the same graph, what is the shortest path from A to E?', 'A → C → B → D → E, length 10'),
        q('Edges: P–Q 7, P–R 3, R–Q 2, Q–S 1, R–S 8. Find the shortest distance and path from P to S.', 'P → R → Q → S, length 6'),
        q('Explain why Dijkstra\'s algorithm can fail if an edge has a negative weight.', 'A node\'s distance is fixed when it is visited. A negative edge found later could give a shorter route to an already-visited node, which the algorithm never updates.', undefined, 'P')
      ]),
      exam('State two applications of Dijkstra\'s shortest path algorithm, and explain why a priority queue is useful when implementing it.', 3, ['Any two of: satnav / route planning; network packet routing (e.g. routing protocols); finding cheapest/fastest connections', 'The algorithm always needs the unvisited node with the smallest distance next', 'A priority queue returns that node directly/efficiently without searching every node'], 'For "explain", link the data structure to the step of the algorithm that uses it.'),
      keyterms([['Relaxation', 'Updating a node\'s distance when a shorter route through the current node is found.'], ['Greedy algorithm', 'Makes the locally best choice at each step (here, the closest unvisited node).'], ['Previous node', 'The node a node was reached from on its best route; used to rebuild the path.']])
    ],
    summary: ['Start: dist 0 at the start, ∞ elsewhere', 'Visit the closest unvisited node; its distance is now final', 'Relax its edges and record previous nodes', 'Rebuild the path backwards from the previous-node column', 'No negative weights; a priority queue makes it efficient'],
    checks: [
      mcq('lc-dj-1', 'cs-algo-6', 1, 'Which data structure makes Dijkstra efficient?', ['Priority queue', 'Stack', 'Hash table', 'Binary tree only'], 'A priority queue returns the closest unvisited node quickly.'),
      num('lc-dj-2', 'cs-algo-6', 2, 'Edges: A–B 4, A–C 1, C–B 2, B–D 1, C–D 6. Shortest distance from A to D?', 4, 0, 'A→C (1) → B (3) → D (4).'),
      mcq('lc-dj-3', 'cs-algo-6', 2, 'Dijkstra\'s algorithm may give wrong answers when…', ['some edges have negative weights', 'the graph is directed', 'the graph has cycles', 'weights are decimals'], 'Visited distances are assumed final, which negative weights break.')
    ],
    quiz: [
      num('lq-dj-1', 'cs-algo-6', 2, 'In the lesson\'s graph, what is the shortest distance from A to D?', 8, 0, 'A → C → B → D = 2 + 1 + 5 = 8.'),
      mcq('lq-dj-2', 'cs-algo-6', 2, 'In the lesson\'s trace, B\'s distance changes from 4 to 3 when which node is visited?', ['C', 'A', 'D', 'E'], 'Via C: 2 + 1 = 3 < 4.'),
      mcq('lq-dj-3', 'cs-algo-6', 1, 'Dijkstra\'s algorithm is described as…', ['greedy', 'divide and conquer', 'brute force', 'recursive backtracking'], 'It always takes the closest unvisited node.'),
      num('lq-dj-4', 'cs-algo-6', 2, 'Edges: P–Q 7, P–R 3, R–Q 2, Q–S 1, R–S 8. Shortest distance from P to S?', 6, 0, 'P → R (3) → Q (5) → S (6).')
    ]
  },
  {
    id: 'l-cs-bigo', topicId: 'cs-theory-5', subject: 'cs', title: 'Comparing algorithms with Big-O', minutes: 50, mode: 'learn',
    intro: 'Big-O notation describes how an algorithm\'s time (or memory) grows as its input grows. It lets you compare algorithms without timing them on a particular computer.',
    blocks: [
      spec('Understand that algorithms can be compared by expressing their complexity as a function of the input size (4.4.4.1)', 'Understand that some algorithms are more efficient time-wise and/or space-wise than others', 'Know linear, polynomial, exponential and logarithmic functions (4.4.4.2)', 'Be familiar with Big-O notation for constant, logarithmic, linear, polynomial and exponential time, and derive the time complexity of an algorithm (4.4.4.3)'),
      prior(['What is log₂ 1024?', '10, because 2¹⁰ = 1024.'], ['How many comparisons does a linear search make in the worst case on n items?', 'n.'], ['How does binary search work?', 'On a sorted list, compare with the middle item and discard the half that cannot contain the target, repeating until found or empty.']),
      h('Why not just time it?'),
      p('Timings depend on the computer, the language and the data. Big-O instead counts how the number of basic steps grows with the input size **n**, keeping only the **dominant term** and **dropping constants**. 3n² + 5n + 20 is O(n²): for large n the n² term swamps everything else.'),
      table(['Big-O', 'Name', 'Example', 'Doubling n…'], [['O(1)', 'Constant', 'Accessing an array element by index; push/pop on a stack', 'no change'], ['O(log n)', 'Logarithmic', 'Binary search', 'adds one step'], ['O(n)', 'Linear', 'Linear search; summing a list', 'doubles the time'], ['O(n log n)', 'Linearithmic', 'Merge sort', 'a bit more than doubles'], ['O(n²)', 'Polynomial (quadratic)', 'Bubble sort; comparing every pair', 'quadruples the time'], ['O(2ⁿ)', 'Exponential', 'Trying every subset; naive recursive Fibonacci', 'squares the time (each extra item doubles it)']]),
      diagram(bigOCurves, 'Growth of the common classes (capped at the top of the chart). Exponential overtakes everything very quickly.'),
      h('Deriving the complexity'),
      p('Look at how many times the innermost statement runs. One loop over n items: O(n). A loop inside a loop, both over n: O(n²). Halving the problem each step: O(log n). Statements that run a fixed number of times: O(1).'),
      code(`def has_duplicate(items):            # O(n²)
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):       # O(n) time, but O(n) extra space
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False`, 'Two ways to solve the same problem'),
      p('The second version is faster but uses extra memory for the set. This is a **time–space trade-off**: Big-O can describe space as well as time.'),
      ex('Worked example', 'An O(n²) algorithm takes 2 seconds for 1000 items. Estimate its time for 3000 items.', ['n is multiplied by 3', 'For O(n²) the time is multiplied by 3² = 9', '2 × 9 = 18 seconds'], 'About 18 s'),
      watch('Big-O usually describes the **worst case**. Linear search is O(n) even though it sometimes finds the item first time. Quote best and average cases only when asked.'),
      mistake('Writing O(2n) or O(n² + n). Drop constants and lower terms: O(n) and O(n²).'),
      exercise('Exercise · Big-O', [
        q('Give the time complexity of each.', ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], ['Finding the largest value in an unsorted list', 'A nested loop where both loops run n times', 'Binary search', 'Looking up an item in an array by its index']),
        q('Simplify: 4n³ + 2n² + 7, 10n + 500, 3 × 2ⁿ + n⁵.', ['O(n³)', 'O(n)', 'O(2ⁿ)']),
        q('About how many comparisons does binary search need, at most, for 1,000,000 sorted items?', '20 (2²⁰ ≈ 1,048,576)'),
        q('An O(n) algorithm takes 5 ms for 2000 items. Estimate the time for 8000 items. Repeat for an O(n²) algorithm with the same starting time.', ['20 ms', '80 ms']),
        q('Explain why an exponential-time algorithm is described as intractable for large n.', 'Its time doubles with each extra item, so even modest n (e.g. 100) would take longer than is practical; problems with no polynomial-time solution are called intractable.', undefined, 'P')
      ]),
      exam('A programmer has two algorithms for searching a sorted list of n items: linear search and binary search.\nState the time complexity of each and explain which is more suitable for a list of 10 million items.', 3, ['Linear search O(n)', 'Binary search O(log n)', 'Binary search is more suitable: about 24 comparisons at most versus up to 10 million, because it halves the list each step (and the list is sorted)'], 'Give a number to back up "faster": log₂(10 000 000) ≈ 23.3, so 24 comparisons.'),
      keyterms([['Big-O notation', 'Describes the order of growth of an algorithm\'s time or space as input size increases, usually in the worst case.'], ['Dominant term', 'The term that grows fastest; it decides the Big-O class.'], ['Intractable', 'Solvable in principle but not in a reasonable (polynomial) time.'], ['Time–space trade-off', 'Using more memory to save time, or the reverse.']]),
      link('Limits of computation (next topic) builds on this: tractable vs intractable problems, heuristics and the Halting problem.')
    ],
    summary: ['Big-O = growth rate with input size, usually worst case', 'Keep the dominant term, drop constants', 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)', 'Nested loops over n: O(n²); halving: O(log n)', 'Time–space trade-offs are common'],
    checks: [
      mcq('lc-bo-1', 'cs-theory-5', 1, 'What is the time complexity of binary search?', ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], 'It halves the search space each step.'),
      mcq('lc-bo-2', 'cs-theory-5', 2, 'Simplify O(3n² + 5n + 20).', ['O(n²)', 'O(3n²)', 'O(n² + n)', 'O(n)'], 'Keep the dominant term and drop constants.'),
      mcq('lc-bo-3', 'cs-theory-5', 2, 'Which grows fastest for large n?', ['O(2ⁿ)', 'O(n³)', 'O(n log n)', 'O(n²)'], 'Exponential beats any polynomial.')
    ],
    quiz: [
      num('lq-bo-1', 'cs-theory-5', 2, 'An O(n²) algorithm takes 3 s for 1000 items. Estimate the time in seconds for 4000 items.', 48, 0, '4² = 16; 3 × 16 = 48 s.'),
      mcq('lq-bo-2', 'cs-theory-5', 1, 'Bubble sort\'s worst-case time complexity is…', ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], 'Nested passes over the list.'),
      mcq('lq-bo-3', 'cs-theory-5', 2, 'Using a set to check for duplicates instead of a nested loop is an example of…', ['a time–space trade-off', 'an intractable problem', 'recursion', 'a heuristic'], 'Extra memory buys O(n) time.'),
      num('lq-bo-4', 'cs-theory-5', 2, 'At most how many comparisons does binary search need for 1024 sorted items?', 11, 0, 'log₂ 1024 = 10 halvings, plus the final comparison: 11 (accept 10 in some mark schemes).')
    ]
  }
]
