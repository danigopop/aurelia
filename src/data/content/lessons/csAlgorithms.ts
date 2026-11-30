import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, col, line, svg, text } from './svg'

// AQA 7517 section 4.3 (fundamentals of algorithms): graph traversal, tree traversal, reverse Polish notation,
// searching and sorting. Dijkstra is l-cs-dijkstra. Every trace and output shown was produced by running the code.

const T1 = 'cs-algo-1', T2 = 'cs-algo-2', T3 = 'cs-algo-3', T4 = 'cs-algo-4', T5 = 'cs-algo-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const cell = (x: number, y: number, w: number, s: string, c: string = col.faint, hgt = 28) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" style="fill:var(--panel)" stroke="${c}" stroke-opacity=".8"/>` + text(x + w / 2, y + hgt / 2 + 4, s, { size: 11 })
const node = (x: number, y: number, s: string, c: string = col.blue, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--panel)" stroke="${c}" stroke-width="1.5"/>` + text(x, y + 4, s, { size: 11.5, weight: 600 })
const tag = (x: number, y: number, s: string, c: string) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}" fill-opacity=".9"/>` + text(x, y + 3.5, s, { size: 9.5, weight: 700, color: '#1a1a22' })

const traversalPic = (() => {
  const P: Record<string, [number, number]> = { A: [60, 110], B: [150, 50], C: [150, 170], D: [250, 100], E: [250, 200], F: [340, 150] }
  const E = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'F'], ['E', 'F']]
  const bfs = 'ABCDEF', dfs = 'ABDCEF'
  return svg(660, 240, [
    ...E.map(([a, b]) => line(P[a][0], P[a][1], P[b][0], P[b][1], { opacity: 0.55 })),
    ...Object.entries(P).map(([k, [x, y]]) => node(x, y, k)),
    ...Object.entries(P).map(([k, [x, y]]) => tag(x - 18, y - 18, String(bfs.indexOf(k) + 1), col.gold) + tag(x + 18, y - 18, String(dfs.indexOf(k) + 1), col.purple)),
    lbl(400, 40, 'Order visited from A (neighbours alphabetical)', undefined, 'start', 11),
    tag(410, 66, '1', col.gold), lbl(424, 70, 'Breadth-first: A B C D E F', col.gold, 'start', 11),
    lbl(424, 86, 'queue: all neighbours, then theirs', undefined, 'start', 10),
    tag(410, 116, '1', col.purple), lbl(424, 120, 'Depth-first: A B D C E F', col.purple, 'start', 11),
    lbl(424, 136, 'stack / recursion: go deep, backtrack', undefined, 'start', 10),
    lbl(400, 176, 'BFS finds the fewest-edges path in', undefined, 'start', 10), lbl(400, 190, 'an unweighted graph; DFS suits mazes', undefined, 'start', 10), lbl(400, 204, 'and checking whether a path exists.', undefined, 'start', 10)
  ].join(''))
})()

const exprTree = (() => {
  const P: Record<string, [number, number, string]> = { r: [200, 40, '×'], a: [120, 110, '+'], b: [280, 110, '−'], c: [80, 180, '3'], d: [160, 180, '4'], e: [240, 180, '5'], f: [320, 180, '2'] }
  const E = [['r', 'a'], ['r', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f']]
  return svg(660, 220, [
    ...E.map(([a, b]) => line(P[a][0], P[a][1], P[b][0], P[b][1], { opacity: 0.55 })),
    ...Object.values(P).map(([x, y, s]) => node(x, y, s, ['×', '+', '−'].includes(s) ? col.gold : col.blue)),
    ...Object.values(P).map(([x, y]) => `<circle cx="${x - 20}" cy="${y}" r="3" fill="${col.green}"/><circle cx="${x}" cy="${y + 20}" r="3" fill="${col.rose}"/><circle cx="${x + 20}" cy="${y}" r="3" fill="${col.purple}"/>`),
    lbl(380, 40, 'Expression tree for (3 + 4) × (5 − 2)', undefined, 'start', 11),
    `<circle cx="386" cy="72" r="4" fill="${col.green}"/>`, lbl(396, 76, 'Pre-order (dot on the left): × + 3 4 − 5 2', col.green, 'start', 10.5),
    `<circle cx="386" cy="98" r="4" fill="${col.rose}"/>`, lbl(396, 102, 'In-order (dot underneath): 3 + 4 × 5 − 2', col.rose, 'start', 10.5),
    `<circle cx="386" cy="124" r="4" fill="${col.purple}"/>`, lbl(396, 128, 'Post-order (dot on the right): 3 4 + 5 2 − ×', col.purple, 'start', 10.5),
    lbl(380, 162, 'Trace an outline round the tree anticlockwise', undefined, 'start', 10), lbl(380, 176, 'from the root, starting on its left. Output each', undefined, 'start', 10), lbl(380, 190, 'node as you pass its dot.', undefined, 'start', 10)
  ].join(''))
})()

const rpnPic = (() => {
  const steps: [string, number[]][] = [['3', [3]], ['4', [3, 4]], ['+', [7]], ['5', [7, 5]], ['2', [7, 5, 2]], ['−', [7, 3]], ['×', [21]]]
  const out: string[] = [lbl(330, 18, 'Evaluating 3 4 + 5 2 − × with a stack', col.gold, 'middle', 11.5)]
  steps.forEach(([t, st], i) => {
    const x = 40 + i * 86
    out.push(lbl(x + 25, 44, `read ${t}`, '+−×'.includes(t) ? col.rose : col.blue, 'middle', 10.5))
    out.push(line(x, 60, x, 170, { opacity: 0.5 }), line(x + 50, 60, x + 50, 170, { opacity: 0.5 }), line(x, 170, x + 50, 170, { opacity: 0.5 }))
    st.forEach((v, j) => out.push(cell(x + 3, 140 - j * 30, 44, String(v), j === st.length - 1 ? col.gold : col.faint)))
  })
  out.push(lbl(330, 196, 'Number: push. Operator: pop two, apply (second-popped OP first-popped), push the result.', undefined, 'middle', 10.5))
  out.push(lbl(330, 214, 'At the end, the single value left is the answer: 21.', col.gold, 'middle', 10.5))
  return svg(660, 226, out.join(''))
})()

const binPic = (() => {
  const L = [3, 8, 12, 17, 23, 31, 42, 56, 64, 71]
  const rows: [number, number, number][] = [[0, 9, 4], [5, 9, 7], [5, 6, 5], [6, 6, 6]]
  const out: string[] = [lbl(330, 18, 'Binary search for 42', col.gold, 'middle', 11.5)]
  L.forEach((_, i) => out.push(lbl(120 + i * 46 + 21, 40, String(i), undefined, 'middle', 9.5)))
  rows.forEach(([lo, hi, m], r) => {
    const y = 48 + r * 40
    L.forEach((v, i) => out.push(cell(120 + i * 46, y, 42, String(v), i === m ? col.gold : i >= lo && i <= hi ? col.blue : col.faint) + (i < lo || i > hi ? `<rect x="${120 + i * 46}" y="${y}" width="42" height="28" fill="#000" fill-opacity=".45"/>` : '')))
    out.push(lbl(110, y + 18, `low ${lo}, high ${hi}, mid ${m}`, undefined, 'end', 9.5))
  })
  out.push(lbl(330, 222, '23 < 42 → go right · 56 > 42 → go left · 31 < 42 → go right · 42 found at index 6', undefined, 'middle', 10.5))
  return svg(660, 236, out.join(''))
})()

const mergePic = (() => {
  const out: string[] = [lbl(330, 16, 'Merge sort: split down to single items, then merge in order', col.gold, 'middle', 11.5)]
  const row = (y: number, groups: number[][], c: string) => {
    const total = groups.reduce((s, g) => s + g.length, 0), gap = 18, w = 34
    let x = 330 - (total * w + (groups.length - 1) * gap) / 2
    groups.forEach(g => { g.forEach(v => { out.push(cell(x, y, w - 2, String(v), c, 24)); x += w }); x += gap })
  }
  row(30, [[38, 27, 43, 3, 9, 82, 10]], col.faint)
  row(64, [[38, 27, 43], [3, 9, 82, 10]], col.blue)
  row(98, [[38], [27, 43], [3, 9], [82, 10]], col.blue)
  row(132, [[38], [27], [43], [3], [9], [82], [10]], col.purple)
  row(166, [[27, 38, 43], [3, 9, 10, 82]], col.green)
  row(200, [[3, 9, 10, 27, 38, 43, 82]], col.gold)
  out.push(lbl(40, 46, 'start', undefined, 'start', 9.5), lbl(40, 148, 'split', col.purple, 'start', 9.5), lbl(40, 182, 'merge', col.green, 'start', 9.5), lbl(40, 216, 'sorted', col.gold, 'start', 9.5))
  return svg(660, 234, out.join(''))
})()

const complexityPic = (() => {
  const X = (n: number) => 60 + n * 5, Y = (v: number) => 210 - v * 1.9
  const curve = (fn: (n: number) => number, c: string) => {
    let d = ''
    for (let n = 1; n <= 64; n++) { const v = fn(n); if (v > 100) break; d += `${d ? ' L' : 'M'}${X(n).toFixed(1)} ${Y(v).toFixed(1)}` }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`
  }
  return svg(660, 240, [
    arrow(60, 210, 400, 210, { width: 1.2, opacity: 0.6 }), arrow(60, 210, 60, 10, { width: 1.2, opacity: 0.6 }),
    lbl(400, 226, 'n (items)', undefined, 'end', 10), lbl(66, 18, 'steps', undefined, 'start', 10),
    curve(n => n * n, col.rose), curve(n => n * Math.log2(n), col.purple), curve(n => n, col.blue), curve(n => Math.log2(n), col.green),
    lbl(X(10) + 4, Y(100) + 12, 'O(n²)', col.rose, 'start', 11), lbl(X(26), Y(100) + 12, 'O(n log n)', col.purple, 'start', 11),
    lbl(X(48), Y(56) - 12, 'O(n)', col.blue, 'start', 11), lbl(X(52), Y(6) - 14, 'O(log n)', col.green, 'start', 11),
    lbl(430, 50, 'Linear search: O(n)', col.blue, 'start', 11), lbl(430, 72, 'Binary search: O(log n)', col.green, 'start', 11),
    lbl(430, 94, 'Binary tree search: O(log n)', col.green, 'start', 11), lbl(440, 108, '(O(n) if the tree is a chain)', undefined, 'start', 10),
    lbl(430, 132, 'Bubble sort: O(n²)', col.rose, 'start', 11), lbl(430, 154, 'Merge sort: O(n log n)', col.purple, 'start', 11),
    lbl(430, 190, 'For a million items, binary search', undefined, 'start', 10), lbl(430, 204, 'needs at most 20 comparisons.', undefined, 'start', 10)
  ].join(''))
})()

export const csAlgorithmsLessons: Lesson[] = [
  {
    id: 'l-cs-graphtrav', topicId: T1, subject: 'cs', title: 'Graph traversal: breadth-first and depth-first', minutes: 40, mode: 'revise',
    intro: 'Two systematic ways to visit every vertex of a graph. Breadth-first search uses a queue and spreads out level by level; depth-first search uses a stack (or recursion) and goes as deep as possible before backtracking. You need to trace both, code both, and know what each is used for.',
    blocks: [
      spec('Be able to trace breadth-first and depth-first search algorithms and describe typical applications of both. Breadth-first: shortest path for an unweighted graph. Depth-first: navigating a maze (4.3.1.1)'),
      keyterms([['Traversal', 'Visiting every vertex of a graph (or node of a tree) exactly once.'], ['Breadth-first search (BFS)', 'Visit all neighbours of the current vertex before moving further away; uses a queue.'], ['Depth-first search (DFS)', 'Follow one path as far as possible, then backtrack; uses a stack or recursion.'], ['Visited list', 'Record of vertices already discovered, so none is processed twice.']]),
      prior(['Which data structure is FIFO?', 'A queue'], ['Which is LIFO?', 'A stack'], ['What is an adjacency list?', 'For each vertex, a list of its neighbours']),
      h('Skill 1: the two orders'),
      diagram(traversalPic, 'The same graph traversed both ways from A. Gold numbers are BFS order, purple are DFS.'),
      p('**Why BFS uses a queue:** neighbours found first must be processed first, so the search spreads outward in rings of 1 edge, then 2 edges, and so on. **Why DFS uses a stack:** the most recently discovered vertex is explored next, so the search plunges down one path; when it hits a dead end, popping the stack takes it back to the last junction. Recursion does the same job, because the call stack is a stack.'),
      h('Skill 2: breadth-first search'),
      code(`from collections import deque

graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"],
         "D": ["B", "C", "F"], "E": ["C", "F"], "F": ["D", "E"]}

def bfs(start):
    visited = [start]
    queue = deque([start])
    while queue:                       # until no vertices are waiting
        v = queue.popleft()            # dequeue the oldest
        for n in graph[v]:
            if n not in visited:       # discover each new neighbour once
                visited.append(n)
                queue.append(n)
    return visited

print(bfs("A"))   # ['A', 'B', 'C', 'D', 'E', 'F']`),
      table(['Dequeued', 'Neighbours added', 'Queue afterwards', 'Visited so far'], [
        ['A', 'B, C', 'B, C', 'A B C'], ['B', 'D', 'C, D', 'A B C D'], ['C', 'E (D already seen)', 'D, E', 'A B C D E'],
        ['D', 'F', 'E, F', 'A B C D E F'], ['E', '(none new)', 'F', 'A B C D E F'], ['F', '(none new)', 'empty', 'A B C D E F']
      ]),
      p('**Why BFS gives shortest paths in an unweighted graph:** every vertex at distance 1 is dequeued before any at distance 2, and so on. So the first time a vertex is discovered, it has been reached by the fewest possible edges. Store each vertex\'s "predecessor" when you discover it, then follow predecessors back from the target to read off the route.'),
      mistake('Mark a vertex as visited when it is added to the queue, not when it is removed. Otherwise the same vertex can be queued several times (D would be added by both B and C).'),
      tryIt(mcq('lpgt-1', T1, 1, 'Breadth-first search uses a…', ['queue', 'stack', 'hash table', 'tree'], 'First discovered, first processed.')),
      h('Skill 3: depth-first search'),
      code(`def dfs(v, visited):
    visited.append(v)
    for n in graph[v]:
        if n not in visited:
            dfs(n, visited)            # go deeper before trying the next neighbour
    return visited

print(dfs("A", []))   # ['A', 'B', 'D', 'C', 'E', 'F']`),
      table(['Step', 'At', 'Action', 'Call stack (top on right)'], [
        ['1', 'A', 'visit A, first unvisited neighbour B', 'A'], ['2', 'B', 'visit B, next D', 'A B'], ['3', 'D', 'visit D, B seen, next C', 'A B D'],
        ['4', 'C', 'visit C, A and D seen, next E', 'A B D C'], ['5', 'E', 'visit E, C seen, next F', 'A B D C E'], ['6', 'F', 'visit F, all seen: backtrack all the way', 'A B D C E F → empty']
      ]),
      p('**Why DFS suits mazes:** a maze is a graph of junctions. DFS follows a corridor to its end, and backtracking to the last junction with an untried exit is exactly what the stack does. It also uses less memory than BFS on wide graphs, because it stores only the current path, not a whole frontier.'),
      tip('In the exam the order of neighbours is given (often alphabetical, or the order in an adjacency list). Follow it strictly; a different order gives a different but equally valid traversal, which will not match the mark scheme.'),
      table(['', 'Breadth-first', 'Depth-first'], [
        ['Structure', 'Queue', 'Stack / recursion'], ['Explores', 'Level by level', 'One branch to the end, then backtracks'],
        ['Application', 'Shortest path (fewest edges), web crawling nearby pages, social network "degrees"', 'Maze solving, detecting cycles, topological ordering'],
        ['Memory', 'Can be large (whole frontier)', 'Proportional to path depth']
      ]),
      watch('Search "BFS DFS trace A level computer science" for animated traces.'),
      exercise('Exercise A · Graph traversal', [
        q('Using the graph above, give the BFS order starting from F.', 'F D E B C A'),
        q('Give the DFS order starting from F (neighbours in alphabetical order).', 'F D B A C E'),
        q('Explain why the visited check is essential in a graph but often missing in tree traversal code.', 'Graphs can contain cycles, so without it the search would loop forever; a tree has no cycles', undefined, 'P'),
        q('Describe how BFS could find the route with fewest edges from A to F, and give it.', 'Record each vertex\'s predecessor on discovery (B←A, C←A, D←B, E←C, F←D) and follow back from F: A B D F', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the data structure used in a breadth-first traversal and explain why it is used. [2]', 2,
        ['Queue (B1)', 'Vertices are processed in the order they are discovered, so all vertices at one distance are visited before any further away (B1)']),
      exam('Give one typical application of depth-first search and one of breadth-first search. [2]', 2,
        ['DFS: navigating / solving a maze (B1)', 'BFS: finding the shortest path in an unweighted graph (B1)']),
      stretch('Iterative DFS', [p('DFS can be written without recursion using an explicit stack: push the start; repeatedly pop a vertex, and if unvisited, visit it and push its neighbours in reverse order (so the first neighbour is popped first). Write this version and check it gives A B D C E F on the graph above. Then explain why a very deep graph might crash the recursive version but not this one.')]),
      link('Ada Computer Science and PMT both cover graph traversal; PMT\'s AQA notes are on the Notes tab.')
    ],
    summary: ['BFS: queue, level by level; shortest path in unweighted graphs', 'DFS: stack or recursion, deep then backtrack; mazes', 'Mark visited on discovery to avoid repeats', 'Follow the given neighbour order exactly when tracing'],
    checks: [mcq('lc-pgt-1', T1, 1, 'A typical application of depth-first search is…', ['navigating a maze', 'shortest path in an unweighted graph', 'sorting a list', 'hashing'], 'Go deep, backtrack.')],
    quiz: [
      mcq('lq-pgt-1', T1, 1, 'Depth-first search can be implemented using…', ['recursion', 'a queue', 'a hash table', 'a priority queue only'], 'The call stack is a stack.'),
      mcq('lq-pgt-2', T1, 2, 'BFS from A on the lesson graph visits D…', ['4th', '2nd', '3rd', '6th'], 'A B C D.'),
      mcq('lq-pgt-3', T1, 2, 'DFS from A (alphabetical) gives…', ['A B D C E F', 'A B C D E F', 'A C E F D B', 'A B D F E C'], 'Go deep from B to D, then C.'),
      mcq('lq-pgt-4', T1, 2, 'BFS finds the shortest path when the graph is…', ['unweighted', 'weighted', 'directed only', 'a tree only'], 'Fewest edges = shortest only if every edge counts equally.'),
      short('lq-pgt-5', T1, 3, 'Explain why depth-first search uses a stack.', ['The most recently discovered vertex is explored next (LIFO)', 'Popping returns to the previous vertex, which is how it backtracks'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-treetrav', topicId: T2, subject: 'cs', title: 'Tree traversal: pre-order, in-order and post-order', minutes: 35, mode: 'revise',
    intro: 'Three ways to visit every node of a binary tree, which differ only in when the node itself is output: before, between or after its subtrees. You need to trace each one, know the outline-and-dot method, and know what each traversal is used for.',
    blocks: [
      spec('Be able to trace the tree-traversal algorithms: pre-order, post-order, in-order. Be able to describe uses of tree-traversal algorithms (4.3.2.1)', 'Pre-order: copying a tree. In-order: binary search tree, outputting the contents in ascending order. Post-order: infix to RPN conversions, producing a postfix expression from an expression tree, emptying a tree'),
      keyterms([['Pre-order', 'Node, then left subtree, then right subtree.'], ['In-order', 'Left subtree, then node, then right subtree.'], ['Post-order', 'Left subtree, then right subtree, then node.'], ['Expression tree', 'A binary tree with operators at internal nodes and operands at the leaves.']]),
      prior(['In a BST, where do smaller values go?', 'The left subtree'], ['What is a leaf?', 'A node with no children'], ['What is recursion?', 'A subroutine that calls itself']),
      h('Skill 1: the three algorithms'),
      code(`def pre_order(t):
    if t is not None:
        print(t.value)          # node FIRST
        pre_order(t.left)
        pre_order(t.right)

def in_order(t):
    if t is not None:
        in_order(t.left)
        print(t.value)          # node IN THE MIDDLE
        in_order(t.right)

def post_order(t):
    if t is not None:
        post_order(t.left)
        post_order(t.right)
        print(t.value)          # node LAST`),
      p('**Why recursion fits:** a tree is defined recursively (a node with two smaller trees below it), so "do the left tree, do the right tree" is the same problem on smaller input. The base case is an empty subtree, where nothing happens.'),
      h('Skill 2: the outline-and-dot method'),
      diagram(exprTree, 'Each node has three dots. Which dot you output at decides the traversal.'),
      p('Draw a line round the outside of the tree, starting to the left of the root and going anticlockwise (down the left side first). Every node is passed three times: on its left, underneath, and on its right. Output a node when you pass its left dot for pre-order, its bottom dot for in-order, and its right dot for post-order.'),
      ex('Example 2.1: the BST from the data structures lesson', 'A BST is built by inserting 50, 30, 70, 20, 40, 60, 80, 35. Give all three traversals.',
        ['Pre-order: 50 30 20 40 35 70 60 80', 'In-order: 20 30 35 40 50 60 70 80', 'Post-order: 20 35 40 30 60 80 70 50'],
        'In-order is sorted'),
      p('**Why in-order on a BST is sorted:** everything in a node\'s left subtree is smaller and everything in its right is larger. In-order outputs all of the left subtree, then the node, then all of the right subtree, so values come out smallest first at every level.'),
      tryIt(mcq('lptt-1', T2, 1, 'Which traversal outputs a binary search tree in ascending order?', ['in-order', 'pre-order', 'post-order', 'breadth-first'], 'Left, node, right.')),
      h('Skill 3: uses'),
      table(['Traversal', 'Use', 'Why it works'], [
        ['Pre-order', 'Copying a tree', 'Each node is created before its children, so there is always a parent to attach them to; inserting in pre-order into an empty BST rebuilds the same shape'],
        ['In-order', 'Output BST contents in order', 'Left (smaller), node, right (larger)'],
        ['Post-order', 'Produce RPN from an expression tree', 'Both operands are output before their operator'],
        ['Post-order', 'Emptying (deleting) a tree', 'Children are deleted before their parent, so no node is lost while still linked']
      ]),
      ex('Example 3.1', 'For the expression tree of (3 + 4) × (5 − 2), give the post-order traversal and evaluate it.',
        ['Post-order: 3 4 + 5 2 − ×', 'This is reverse Polish notation: 3 4 + = 7, 5 2 − = 3, 7 3 × = 21'],
        '3 4 + 5 2 − × = 21'),
      mistake('In-order on an expression tree loses the brackets: 3 + 4 × 5 − 2 means something different. That is exactly why compilers convert to RPN (post-order), which needs no brackets.'),
      exercise('Exercise B · Tree traversal', [
        q('Insert D, B, F, A, C, E, G into a BST. Give the pre-order traversal.', 'D B A C F E G'),
        q('Give the post-order traversal of the same tree.', 'A C B E G F D'),
        q('Draw the expression tree for a × (b + c) and give its pre-order and post-order traversals.', 'Root ×, left a, right + (b, c). Pre: × a + b c. Post: a b c + ×', undefined, 'P'),
        q('A tree\'s pre-order is 8 3 1 6 10 14 and it is a BST. Reconstruct it and give the in-order traversal.', 'Root 8; left 3 (children 1, 6); right 10 (right child 14). In-order 1 3 6 8 10 14', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the order in which the nodes of a binary tree are visited in a post-order traversal, and give one use of post-order traversal. [2]', 2,
        ['Left subtree, right subtree, then root (B1)', 'Any one: producing RPN from an expression tree / emptying a tree (B1)']),
      exam('Explain why an in-order traversal of a binary search tree outputs the data in ascending order. [2]', 2,
        ['All values in the left subtree are less than the node and all in the right are greater (B1)', 'In-order visits left subtree, node, right subtree, recursively at every node (B1)']),
      stretch('Breadth-first on a tree', [p('Trees can also be traversed level by level using a queue, exactly as BFS works on a graph. For the BST above that gives 50 30 70 20 40 60 80 35. Notice that the original insertion order was also a breadth-first order of the final tree. Is that always true? Try inserting 50, 30, 20, 70 and see.')]),
      link('PMT\'s AQA notes on tree traversal are on the Notes tab.')
    ],
    summary: ['Pre: node, left, right (copy a tree)', 'In: left, node, right (BST in order)', 'Post: left, right, node (RPN, empty a tree)', 'Outline method: left dot, bottom dot, right dot'],
    checks: [mcq('lc-ptt-1', T2, 2, 'The post-order traversal of the tree for (3 + 4) × (5 − 2) is…', ['3 4 + 5 2 − ×', '× + 3 4 − 5 2', '3 + 4 × 5 − 2', '3 4 5 2 + − ×'], 'Operands before operators.')],
    quiz: [
      mcq('lq-ptt-1', T2, 1, 'Pre-order traversal visits…', ['node, left, right', 'left, node, right', 'left, right, node', 'right, node, left'], 'Node first.'),
      mcq('lq-ptt-2', T2, 2, 'A use of pre-order traversal is…', ['copying a tree', 'emptying a tree', 'sorting a BST', 'producing RPN'], 'Parents before children.'),
      mcq('lq-ptt-3', T2, 2, 'Post-order of the BST from inserting 50, 30, 70 is…', ['30 70 50', '50 30 70', '30 50 70', '70 30 50'], 'Left, right, root.'),
      mcq('lq-ptt-4', T2, 2, 'Emptying a tree uses post-order because…', ['children are removed before their parent', 'it is fastest', 'it sorts the nodes', 'it visits the root first'], 'No node is lost while still linked.'),
      short('lq-ptt-5', T2, 3, 'Give the in-order traversal of the BST built by inserting 50, 30, 70, 20, 40 and explain the result.', ['20 30 40 50 70', 'It is in ascending order because in-order visits left (smaller), node, right (larger)'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-rpn', topicId: T3, subject: 'cs', title: 'Reverse Polish notation', minutes: 30, mode: 'revise',
    intro: 'Reverse Polish notation (postfix) puts operators after their operands, so expressions need no brackets and no precedence rules. This lesson covers converting between infix and RPN, evaluating RPN with a stack, and why interpreters and some calculators use it.',
    blocks: [
      spec('Be able to convert simple expressions in infix form to Reverse Polish notation (RPN) form and vice versa. Be aware of why and where it is used (4.3.3.1)', 'Eliminates need for brackets in sub-expressions; expressions in a form suitable for evaluation using a stack; used in interpreters based on a stack, for example Postscript and bytecode'),
      keyterms([['Infix', 'Operator between operands: 3 + 4.'], ['Reverse Polish (postfix)', 'Operator after operands: 3 4 +.'], ['Operand', 'A value the operator acts on.'], ['Stack', 'LIFO structure used to evaluate RPN.']]),
      prior(['Evaluate 3 + 4 × 2', '11 (multiplication first)'], ['Post-order of the expression tree for 3 + 4', '3 4 +'], ['Stack operations', 'Push, pop, peek']),
      h('Skill 1: evaluating RPN with a stack'),
      diagram(rpnPic, 'Each column is the stack after reading one token.'),
      code(`def evaluate(rpn):
    stack = []
    for token in rpn.split():
        if token in "+-*/^":
            b = stack.pop()            # right operand comes off FIRST
            a = stack.pop()
            stack.append({"+": a + b, "-": a - b, "*": a * b,
                          "/": a / b, "^": a ** b}[token])
        else:
            stack.append(int(token))
    return stack.pop()

print(evaluate("3 4 + 5 2 - *"))      # 21
print(evaluate("5 1 2 + 4 * + 3 -"))  # 14`),
      p('**Why order matters when popping:** the first value popped is the right-hand operand. For 5 2 −, 2 is popped first, then 5, and the result is 5 − 2 = 3, not 2 − 5. This is the most common slip in traces.'),
      ex('Example 1.1', 'Evaluate 5 1 2 + 4 × + 3 − showing the stack after each token.',
        ['5 → [5]; 1 → [5, 1]; 2 → [5, 1, 2]', '+ → pop 2 and 1, push 3: [5, 3]', '4 → [5, 3, 4]; × → pop 4 and 3, push 12: [5, 12]', '+ → pop 12 and 5, push 17: [17]', '3 → [17, 3]; − → 17 − 3: [14]'],
        '14'),
      tryIt(num('lprpn-1', T3, 2, 'Evaluate 6 2 3 × + 4 −.', 8, 0, '2 × 3 = 6, 6 + 6 = 12, 12 − 4 = 8.')),
      h('Skill 2: infix to RPN'),
      p('Method: fully bracket the expression according to precedence, then move each operator to just after its closing bracket and delete the brackets. Operands stay in the same left-to-right order; only operators move.'),
      ex('Example 2.1', 'Convert 3 + 4 × 2 to RPN.',
        ['Precedence: (3 + (4 × 2))', 'Move × after (4 2): 3 (4 2 ×) +', 'Remove brackets'],
        '3 4 2 × +'),
      ex('Example 2.2', 'Convert (a + b) × c − d / e to RPN.',
        ['Fully bracket: (((a + b) × c) − (d / e))', 'Innermost first: a b +, then (a b +) c ×, and d e /', 'Finally the −: a b + c × d e / −'],
        'a b + c × d e / −'),
      mistake('Operands never change order. If your RPN has b before a when the infix had a before b, something has gone wrong.'),
      h('Skill 3: RPN to infix'),
      p('Use the same stack method as evaluation, but push expressions instead of values. When you meet an operator, pop two expressions and push "(left OP right)".'),
      ex('Example 3.1', 'Convert 6 2 3 × + 4 − to infix.',
        ['6, 2, 3 pushed', '× → (2 × 3)', '+ → (6 + (2 × 3))', '4 pushed; − → ((6 + (2 × 3)) − 4)', 'Remove unnecessary brackets'],
        '6 + 2 × 3 − 4'),
      h('Skill 4: why and where RPN is used'),
      table(['Reason', 'Explanation'], [
        ['No brackets needed', 'The order of operations is fixed by the position of the operators, so (3 + 4) × 2 and 3 + 4 × 2 have different RPN forms: 3 4 + 2 × and 3 4 2 × +'],
        ['No precedence rules', 'The evaluator never needs to look ahead or compare operators'],
        ['Simple stack evaluation', 'One left-to-right pass, push and pop only: fast and easy to implement in hardware or a virtual machine'],
        ['Where', 'Stack-based interpreters: PostScript (printers), Java and Python bytecode; some calculators (HP)']
      ]),
      exercise('Exercise C · RPN', [
        q('Convert (5 + 3) × (6 − 2) to RPN and evaluate it.', '5 3 + 6 2 − × = 32'),
        q('Convert a × b + c × d to RPN.', 'a b × c d × +'),
        q('Convert 2 3 4 × + 5 − to infix and evaluate.', '2 + 3 × 4 − 5 = 9', undefined, 'P'),
        q('Explain why "3 +" followed by end of input causes an error when evaluated with a stack.', 'The + pops two values but only one is on the stack: stack underflow, so the expression is not valid RPN', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('Convert the infix expression (x − y) / (z + 2) into Reverse Polish notation. [2]', 2,
        ['x y − (B1)', 'z 2 + / in the correct place: x y − z 2 + / (B1)']),
      exam('State two advantages of Reverse Polish notation over infix notation for evaluating expressions by a computer. [2]', 2,
        ['No brackets are needed (B1)', 'Can be evaluated directly with a stack / no need for precedence rules / single left-to-right pass (B1)']),
      stretch('Shunting-yard algorithm', [p('Dijkstra\'s shunting-yard algorithm converts infix to RPN automatically using a stack for operators: output operands immediately; push operators, but first pop any operators of higher or equal precedence to the output; push "(" and on ")" pop until the matching "(". Trace it on 3 + 4 × 2 − 1 and check you get 3 4 2 × + 1 −.')]),
      link('PMT\'s AQA notes on Reverse Polish notation are on the Notes tab.')
    ],
    summary: ['RPN: operators after operands, no brackets', 'Evaluate: push numbers; on operator pop b then a, push a OP b', 'Infix → RPN: fully bracket, move each operator after its bracket', 'Used in stack-based interpreters (PostScript, bytecode)'],
    checks: [mcq('lc-prpn-1', T3, 1, '3 4 + 2 × in infix is…', ['(3 + 4) × 2', '3 + 4 × 2', '3 × 4 + 2', '3 + (4 × 2)'], 'The + happens first.')],
    quiz: [
      num('lq-prpn-1', T3, 2, 'Evaluate 3 4 + 5 2 − ×.', 21, 0, '7 × 3.'),
      mcq('lq-prpn-2', T3, 2, '3 + 4 × 2 in RPN is…', ['3 4 2 × +', '3 4 + 2 ×', '+ 3 × 4 2', '3 4 × 2 +'], 'Multiplication binds first.'),
      num('lq-prpn-3', T3, 2, 'Evaluate 5 1 2 + 4 × + 3 −.', 14, 0, '5 + 12 − 3.'),
      mcq('lq-prpn-4', T3, 1, 'RPN is evaluated using a…', ['stack', 'queue', 'binary tree', 'hash table'], 'Push and pop.'),
      short('lq-prpn-5', T3, 3, 'Explain why RPN needs no brackets.', ['Each operator applies to the two values immediately before it on the stack', 'So the order of evaluation is fixed by position alone, not precedence'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-searching', topicId: T4, subject: 'cs', title: 'Searching algorithms: linear, binary and binary tree search', minutes: 40, mode: 'revise',
    intro: 'Linear search checks every item; binary search halves a sorted list each step; binary tree search follows one branch of a BST. You need to trace and code each, and know their time complexities and when each is appropriate.',
    blocks: [
      spec('Linear search: know and be able to trace and analyse the complexity of the linear search algorithm for time complexity, O(n) (4.3.4.1)', 'Binary search: know and be able to trace and analyse the time complexity of the binary search algorithm, O(log n) (4.3.4.2)', 'Binary tree search: be able to trace and analyse the time complexity of the binary tree search algorithm, O(log n) (4.3.4.3)'),
      keyterms([['Linear search', 'Check each item in turn until found or the end is reached.'], ['Binary search', 'Repeatedly compare with the middle of a sorted list and discard half.'], ['Time complexity', 'How the number of steps grows with the input size n, written in Big-O.'], ['O(log n)', 'Steps grow by one each time n doubles.']]),
      prior(['log₂ 1024', '10'], ['What must be true of a list for binary search?', 'It must be sorted'], ['Integer division 9 // 2', '4']),
      h('Skill 1: linear search'),
      code(`def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i          # found: stop straight away
    return -1                 # checked everything: not there`),
      p('**Why it is O(n):** in the worst case (target last or missing) every one of the n items is compared. Doubling the list doubles the work. Its advantage is that the data does not need to be sorted, so for small or unsorted lists it can be the best choice.'),
      h('Skill 2: binary search'),
      diagram(binPic, 'Each comparison discards half of what remains. Shaded cells are no longer considered.'),
      code(`def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1      # target must be in the right half
        else:
            high = mid - 1     # target must be in the left half
    return -1

L = [3, 8, 12, 17, 23, 31, 42, 56, 64, 71]
print(binary_search(L, 42))    # 6
print(binary_search(L, 20))    # -1`),
      table(['Search for 20', 'low', 'high', 'mid', 'items[mid]', 'Decision'], [
        ['1', '0', '9', '4', '23', '20 < 23: high = 3'], ['2', '0', '3', '1', '8', '20 > 8: low = 2'],
        ['3', '2', '3', '2', '12', '20 > 12: low = 3'], ['4', '3', '3', '3', '17', '20 > 17: low = 4'], ['end', '4', '3', '', '', 'low > high: not found, return −1']
      ]),
      p('**Why it is O(log n):** each comparison halves the remaining range. Starting with n items, after k comparisons about n/2ᵏ remain, so it takes about log₂ n steps to get down to one. A million items needs at most 20 comparisons; doubling to two million adds just one more.'),
      mistake('Binary search only works on sorted data. Sorting first costs at least O(n log n), so for a single search on unsorted data a linear search is faster overall.'),
      tryIt(num('lpsr-1', T4, 2, 'Maximum number of comparisons binary search needs for 1 000 000 items?', 20, 0, '2²⁰ = 1 048 576 ≥ 1 000 000.')),
      h('Skill 3: binary tree search'),
      p('Start at the root. If the target equals the node, stop. If it is smaller, go left; if larger, go right. If you reach an empty subtree, the target is not there.'),
      code(`def tree_search(node, target):
    while node is not None:
        if target == node.value:
            return True
        node = node.left if target < node.value else node.right
    return False`),
      ex('Example 3.1', 'In the BST built from 50, 30, 70, 20, 40, 60, 80, 35, trace searches for 35 and 65.',
        ['35: 50 (go left) → 30 (go right) → 40 (go left) → 35 found, 4 comparisons', '65: 50 (go right) → 70 (go left) → 60 (go right) → empty: not found'],
        '35 found in 4 comparisons; 65 not present after 3'),
      p('**Why O(log n) and when it fails:** in a balanced tree each comparison discards about half the remaining nodes, like binary search. But if values are inserted already sorted, the tree becomes a chain (every node has only a right child), and the search degrades to O(n). Self-balancing trees fix this, but are beyond the spec.'),
      diagram(complexityPic, 'How the number of steps grows with n for each algorithm in this section.'),
      table(['Algorithm', 'Needs sorted data?', 'Time complexity', 'Best when'], [
        ['Linear search', 'No', 'O(n)', 'Small or unsorted lists, searched rarely'],
        ['Binary search', 'Yes (array)', 'O(log n)', 'Large sorted arrays searched often'],
        ['Binary tree search', 'Data in a BST', 'O(log n) balanced, O(n) worst', 'Data that changes often (inserting into a BST is cheaper than keeping an array sorted)']
      ]),
      exercise('Exercise D · Searching', [
        q('Trace binary search for 64 in [3, 8, 12, 17, 23, 31, 42, 56, 64, 71], giving each mid.', 'mid 4 (23), mid 7 (56), mid 8 (64) found'),
        q('How many comparisons does a linear search make to find that 99 is not in a list of 500 items?', '500'),
        q('Write a recursive version of binary search.', 'Base cases: low > high → −1; items[mid] == target → mid. Otherwise recurse on (low, mid − 1) or (mid + 1, high)', undefined, 'P'),
        q('Explain why inserting 10, 20, 30, 40, 50 into a BST makes searching inefficient.', 'Each value is larger than the last, so every node becomes a right child: a chain of height 5, and searching is O(n)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A sorted list contains 2000 items. State the maximum number of items a binary search would need to examine, and explain your answer. [2]', 2,
        ['11 (B1)', 'Each comparison halves the list; 2¹¹ = 2048 ≥ 2000 (B1)']),
      exam('Explain why binary search has a time complexity of O(log n). [2]', 2,
        ['Each comparison halves the number of items remaining (B1)', 'So the number of comparisons grows with log₂ n / doubling n adds one comparison (B1)']),
      stretch('Interpolation search', [p('If data is sorted and evenly spread (like a phone book), you can guess the position instead of always taking the middle: pos = low + (target − items[low]) × (high − low) / (items[high] − items[low]). On uniform data this averages O(log log n). Try it on [10, 20, …, 100] for 70 and count the comparisons.')]),
      link('PMT\'s AQA notes on searching algorithms are on the Notes tab.')
    ],
    summary: ['Linear: O(n), no sorting needed', 'Binary: O(log n), sorted array, halve each step', 'Binary tree search: O(log n) if balanced, O(n) if a chain', 'Trace low, high, mid; stop when low > high'],
    checks: [mcq('lc-psr-1', T4, 1, 'Binary search requires the data to be…', ['sorted', 'in a hash table', 'unique', 'numeric'], 'Otherwise halving is meaningless.')],
    quiz: [
      mcq('lq-psr-1', T4, 1, 'The time complexity of linear search is…', ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], 'Worst case checks all n.'),
      num('lq-psr-2', T4, 2, 'Binary search for 42 in the lesson list: how many comparisons?', 4, 0, 'Mid values 23, 56, 31, 42.'),
      mcq('lq-psr-3', T4, 2, 'Binary tree search becomes O(n) when…', ['the tree is unbalanced (a chain)', 'the tree is balanced', 'the data is unsorted', 'n is small'], 'One long branch.'),
      num('lq-psr-4', T4, 2, 'Maximum comparisons for binary search on 2000 items?', 11, 0, '2¹¹ = 2048.'),
      short('lq-psr-5', T4, 3, 'Give one advantage of linear search over binary search.', ['Works on unsorted data / no need to sort first', 'Simpler; for small lists or a single search it can be faster overall'], 'One point with reason.', 2)
    ]
  },

  {
    id: 'l-cs-sorting', topicId: T5, subject: 'cs', title: 'Sorting algorithms: bubble sort and merge sort', minutes: 45, mode: 'revise',
    intro: 'Bubble sort repeatedly swaps neighbours that are out of order; merge sort splits the list down to single items and merges them back in order. You need to trace and code both, know their time complexities O(n²) and O(n log n), and compare them.',
    blocks: [
      spec('Bubble sort: know and be able to trace and analyse the time complexity of the bubble sort algorithm, O(n²). Included as an example of an inefficient sorting algorithm (4.3.5.1)', 'Merge sort: be able to trace and analyse the time complexity of the merge sort algorithm, O(n log n). The "merge" sort is an example of a divide and conquer approach to problem solving (4.3.5.2)'),
      keyterms([['Pass', 'One sweep through the list comparing neighbours.'], ['Divide and conquer', 'Split a problem into smaller copies, solve each, then combine the results.'], ['Merge', 'Combine two sorted lists into one sorted list by repeatedly taking the smaller front item.'], ['O(n log n)', 'Grows slightly faster than linear; the best possible for comparison sorts.']]),
      prior(['Swap a and b in Python', 'a, b = b, a'], ['log₂ 8', '3'], ['What is recursion?', 'A subroutine calling itself on a smaller input']),
      h('Skill 1: bubble sort'),
      code(`def bubble_sort(items):
    n = len(items)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):          # the last i items are already in place
            if items[j] > items[j + 1]:
                items[j], items[j + 1] = items[j + 1], items[j]
                swapped = True
        if not swapped:                      # no swaps: already sorted, stop early
            break
    return items`),
      table(['After pass', '[6, 3, 8, 2, 5, 1]', 'Largest unsorted value has bubbled to'], [
        ['1', '3 6 2 5 1 8', 'position 5 (8)'], ['2', '3 2 5 1 6 8', 'position 4 (6)'], ['3', '2 3 1 5 6 8', 'position 3 (5)'],
        ['4', '2 1 3 5 6 8', 'position 2 (3)'], ['5', '1 2 3 5 6 8', 'sorted']
      ]),
      p('**Why each pass fixes one more item:** during a pass, the largest value not yet in place keeps winning every comparison, so it is swapped all the way to the end. That is why the inner loop can shrink by one each pass.'),
      p('**Why it is O(n²):** in the worst case (reverse order) there are n − 1 passes and up to n − 1 comparisons in each: about n²/2 comparisons. Doubling n quadruples the work. The "swapped" flag gives a best case of O(n) on already-sorted data (one pass, no swaps), but the worst and average cases are still O(n²).'),
      ex('Example 1.1', 'Trace bubble sort on [5, 1, 4, 2, 8] with the early-stop check.',
        ['Pass 1: 5>1 swap, 5>4 swap, 5>2 swap, 5<8 → [1, 4, 2, 5, 8]', 'Pass 2: 1<4, 4>2 swap, 4<5 → [1, 2, 4, 5, 8]', 'Pass 3: no swaps → stop'],
        '[1, 2, 4, 5, 8] after 3 passes'),
      mistake('A pass with no swaps means the list is sorted, but the algorithm only knows this after completing that pass. So [5, 1, 4, 2, 8] needs 3 passes, not 2.'),
      tryIt(mcq('lpso-1', T5, 1, 'After the first pass of bubble sort (ascending), the item in the last position is…', ['the largest', 'the smallest', 'unchanged', 'the median'], 'It bubbles to the end.')),
      h('Skill 2: merge sort'),
      diagram(mergePic, 'Split until every list has one item, then merge pairs back together in order.'),
      code(`def merge_sort(items):
    if len(items) <= 1:                 # base case: already sorted
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])      # divide
    right = merge_sort(items[mid:])
    merged, i, j = [], 0, 0             # conquer: merge two sorted lists
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]   # one side may have items left

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))   # [3, 9, 10, 27, 38, 43, 82]`),
      ex('Example 2.1: one merge in detail', 'Merge [27, 38, 43] with [3, 9, 10, 82].',
        ['Compare 27 and 3: take 3', 'Compare 27 and 9: take 9; compare 27 and 10: take 10', 'Compare 27 and 82: take 27; 38 and 82: take 38; 43 and 82: take 43', 'Left is empty: append the rest of the right, 82'],
        '[3, 9, 10, 27, 38, 43, 82]'),
      p('**Why merging works:** both lists are already sorted, so the smallest remaining item overall must be at the front of one of them. Taking the smaller front item each time builds the output in order, using at most (length of both) − 1 comparisons.'),
      p('**Why it is O(n log n):** halving n items down to single items takes log₂ n levels. At each level, merging touches every item once, which is O(n) work. log n levels × n work per level = O(n log n). For 1000 items that is about 10 000 steps compared with about 500 000 for bubble sort.'),
      diagram(complexityPic, 'n log n grows far more slowly than n².'),
      table(['', 'Bubble sort', 'Merge sort'], [
        ['Time complexity', 'O(n²) (best O(n) with early stop)', 'O(n log n) always'],
        ['Memory', 'Sorts in place: O(1) extra', 'Needs extra lists: O(n) extra'],
        ['Approach', 'Repeated neighbour swaps', 'Divide and conquer, recursive'],
        ['Good for', 'Tiny or nearly sorted lists; teaching', 'Large lists; linked lists; external sorting of files too big for memory']
      ]),
      watch('Search "merge sort visualisation" and "bubble sort dance" to see both in action.'),
      exercise('Exercise E · Sorting', [
        q('Show the list after each pass of bubble sort on [4, 3, 2, 1].', '3 2 1 4; 2 1 3 4; 1 2 3 4'),
        q('Show the merge sort split and merge stages for [5, 2, 4, 1].', 'Split [5, 2] [4, 1] → [5] [2] [4] [1]; merge [2, 5] [1, 4]; merge [1, 2, 4, 5]'),
        q('How many comparisons does bubble sort (no early stop) make on 10 items?', '9 + 8 + … + 1 = 45', undefined, 'P'),
        q('Explain why merge sort is described as divide and conquer.', 'It divides the list into halves recursively until each is trivially sorted, then conquers by merging the sorted halves into larger sorted lists', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('State the time complexity of bubble sort and of merge sort, and explain why merge sort is more efficient for large lists. [3]', 3,
        ['Bubble sort O(n²) (B1)', 'Merge sort O(n log n) (B1)', 'n log n grows much more slowly than n², so for large n merge sort makes far fewer comparisons (B1)']),
      exam('The list [7, 2, 9, 4] is sorted using merge sort. Show the contents of the sublists at each stage. [3]', 3,
        ['Split into [7, 2] and [9, 4], then [7] [2] [9] [4] (B1)', 'Merge into [2, 7] and [4, 9] (B1)', 'Merge into [2, 4, 7, 9] (B1)']),
      stretch('Why O(n log n) is the limit', [p('Any sort that works by comparing pairs must be able to produce every one of the n! possible orderings. Each comparison has two outcomes, so k comparisons can distinguish at most 2ᵏ cases. Needing 2ᵏ ≥ n! gives k ≥ log₂(n!), which is about n log₂ n. So no comparison sort can beat O(n log n) in the worst case; merge sort is optimal in this sense.')]),
      link('PMT\'s AQA notes on sorting algorithms are on the Notes tab.')
    ],
    summary: ['Bubble: swap neighbours, largest bubbles to the end each pass; O(n²)', 'Early stop when a pass has no swaps (best O(n))', 'Merge: split to single items, merge sorted halves; O(n log n)', 'Merge sort is divide and conquer and needs extra memory'],
    checks: [mcq('lc-pso-1', T5, 1, 'Merge sort is an example of…', ['divide and conquer', 'a greedy algorithm', 'linear search', 'brute force'], 'Split, solve, combine.')],
    quiz: [
      mcq('lq-pso-1', T5, 1, 'The time complexity of bubble sort is…', ['O(n²)', 'O(n log n)', 'O(log n)', 'O(n)'], 'Nested loops over n.'),
      mcq('lq-pso-2', T5, 2, 'After pass 1 of bubble sort, [5, 1, 4, 2, 8] becomes…', ['[1, 4, 2, 5, 8]', '[1, 2, 4, 5, 8]', '[1, 5, 4, 2, 8]', '[5, 1, 4, 2, 8]'], '5 moves right until it meets 8.'),
      num('lq-pso-3', T5, 2, 'Comparisons made by bubble sort without early stop on 6 items?', 15, 0, '5 + 4 + 3 + 2 + 1.'),
      mcq('lq-pso-4', T5, 2, 'A disadvantage of merge sort compared with bubble sort is…', ['it needs extra memory', 'it is slower for large lists', 'it only sorts numbers', 'it is not recursive'], 'It builds new lists.'),
      short('lq-pso-5', T5, 3, 'Explain why merge sort has time complexity O(n log n).', ['Halving repeatedly gives log₂ n levels', 'Merging at each level processes all n items', 'So total work is n × log n'], 'Three points.', 3)
    ]
  }
]
