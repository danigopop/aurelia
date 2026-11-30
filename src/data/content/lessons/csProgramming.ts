import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, keyterms, link, mcq, mistake, num, p, prior, q, short, spec, stretch, table, tip, tryIt, watch } from './helpers'
import { arrow, box, col, line, svg, text } from './svg'

// AQA 7517 section 4.1.1 (programming): data types, programming concepts, operators, constants/variables/strings,
// random numbers and exception handling. Python (the Skeleton Program language) plus AQA-style pseudocode.
// Every output shown was produced by running the code.

const T1 = 'cs-prog-1', T2 = 'cs-prog-2', T3 = 'cs-prog-3', T4 = 'cs-prog-4', T5 = 'cs-prog-5'
const lbl = (x: number, y: number, s: string, c?: string, anchor: 'start' | 'middle' | 'end' = 'start', size = 10.5) => text(x, y, s, { size, color: c, anchor })
const cell = (x: number, y: number, w: number, s: string, c: string = col.faint, hgt = 28) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" style="fill:var(--panel)" stroke="${c}" stroke-opacity=".8"/>` + text(x + w / 2, y + hgt / 2 + 4, s, { size: 11 })

const typeStorage = svg(640, 300, [
  lbl(10, 24, 'Integer 13 (8 bits shown)', col.blue, 'start', 11),
  ...'00001101'.split('').map((b, i) => cell(200 + i * 30, 8, 30, b, col.blue)),
  lbl(10, 66, 'Char \'A\' (code 65)', col.purple, 'start', 11),
  ...'01000001'.split('').map((b, i) => cell(200 + i * 30, 50, 30, b, col.purple)),
  lbl(450, 66, 'same bits, different meaning', undefined, 'start', 10),
  lbl(10, 108, 'Boolean True', col.green, 'start', 11), cell(200, 92, 30, '1', col.green), lbl(240, 110, 'needs 1 bit, usually stored in a byte', undefined, 'start', 10),
  lbl(10, 150, 'Real 6.5 (floating point)', col.gold, 'start', 11),
  cell(200, 134, 120, 'mantissa', col.gold), cell(320, 134, 80, 'exponent', col.gold), lbl(410, 152, '0.1101 × 2³ = 6.5', undefined, 'start', 10.5),
  lbl(10, 192, 'String "CAT"', col.rose, 'start', 11),
  cell(200, 176, 40, 'C', col.rose), cell(240, 176, 40, 'A', col.rose), cell(280, 176, 40, 'T', col.rose), lbl(330, 194, 'a sequence of chars, with a length', undefined, 'start', 10),
  lbl(10, 244, 'Pointer / reference', col.blue, 'start', 11),
  cell(200, 228, 70, '0x3F2A', col.blue), arrow(272, 242, 380, 242, { color: col.blue }), cell(382, 228, 120, 'the actual data', col.faint),
  lbl(320, 286, 'The data type tells the computer how to interpret the bits and which operations are allowed.', undefined, 'middle', 10.5)
].join(''))

const loopsPic = svg(660, 270, [
  lbl(105, 18, 'WHILE (condition at start)', col.blue, 'middle', 11),
  box(40, 30, 130, 34, 'condition true?', { color: col.blue }), arrow(105, 64, 105, 92), lbl(112, 82, 'yes', undefined, 'start', 9.5),
  box(40, 94, 130, 34, 'loop body', { color: col.faint }), line(40, 111, 22, 111, { opacity: 0.7 }), line(22, 111, 22, 47), arrow(22, 47, 40, 47),
  arrow(170, 47, 196, 47), lbl(176, 40, 'no', undefined, 'start', 9.5), lbl(200, 51, 'exit', undefined, 'start', 10),
  lbl(105, 160, 'May run 0 times', col.blue, 'middle', 10.5),

  lbl(330, 18, 'REPEAT … UNTIL (condition at end)', col.purple, 'middle', 11),
  box(265, 30, 130, 34, 'loop body', { color: col.faint }), arrow(330, 64, 330, 92),
  box(265, 94, 130, 34, 'condition true?', { color: col.purple }), line(265, 111, 247, 111, { opacity: 0.7 }), line(247, 111, 247, 47), arrow(247, 47, 265, 47), lbl(232, 90, 'no', undefined, 'end', 9.5),
  arrow(395, 111, 421, 111), lbl(399, 104, 'yes', undefined, 'start', 9.5), lbl(425, 115, 'exit', undefined, 'start', 10),
  lbl(330, 160, 'Always runs at least once', col.purple, 'middle', 10.5),

  lbl(560, 18, 'FOR (count-controlled)', col.gold, 'middle', 11),
  box(495, 30, 130, 34, 'i ← 1 TO 5', { color: col.gold }), arrow(560, 64, 560, 92),
  box(495, 94, 130, 34, 'loop body', { color: col.faint }),
  lbl(560, 160, 'Runs a known number of times', col.gold, 'middle', 10.5),

  lbl(330, 200, 'Definite iteration: the number of repeats is known before the loop starts (FOR).', undefined, 'middle', 11),
  lbl(330, 222, 'Indefinite iteration: it repeats until a condition changes (WHILE, REPEAT UNTIL).', undefined, 'middle', 11),
  lbl(330, 250, 'Input validation uses REPEAT … UNTIL valid, because you must ask at least once.', col.gold, 'middle', 10.5)
].join(''))

const divMod = (() => {
  const dots: string[] = []
  for (let g = 0; g < 3; g++) for (let i = 0; i < 5; i++) dots.push(`<circle cx="${60 + g * 110 + i * 18}" cy="60" r="6" fill="${col.blue}"/>`)
  for (let g = 0; g < 3; g++) dots.push(`<rect x="${48 + g * 110}" y="46" width="96" height="28" rx="8" fill="none" stroke="${col.blue}" stroke-opacity=".6"/>`)
  for (let i = 0; i < 2; i++) dots.push(`<circle cx="${390 + i * 18}" cy="60" r="6" fill="${col.rose}"/>`)
  return svg(620, 150, [
    ...dots,
    lbl(220, 104, '17 DIV 5 = 3 (whole groups of 5)', col.blue, 'middle', 12), lbl(400, 104, '17 MOD 5 = 2 (left over)', col.rose, 'start', 12),
    lbl(310, 24, '17 = 5 × 3 + 2', undefined, 'middle', 13),
    lbl(310, 136, 'Last digit of n: n MOD 10.  Remove the last digit: n DIV 10.  Even test: n MOD 2 = 0.', undefined, 'middle', 10.5)
  ].join(''))
})()

const stringIndex = svg(620, 160, [
  ...'COMPUTER'.split('').map((c, i) => cell(110 + i * 50, 40, 50, c, i >= 2 && i < 5 ? col.gold : col.faint, 36)),
  ...'COMPUTER'.split('').map((_, i) => lbl(135 + i * 50, 32, String(i), col.blue, 'middle', 10)),
  ...'COMPUTER'.split('').map((_, i) => lbl(135 + i * 50, 96, String(i - 8), col.purple, 'middle', 10)),
  lbl(100, 32, 'index', col.blue, 'end', 10), lbl(100, 96, 'negative', col.purple, 'end', 10),
  lbl(310, 126, 's[2:5] = "MPU": from index 2 up to but NOT including 5', col.gold, 'middle', 11.5),
  lbl(310, 148, 'len(s) = 8, so valid indexes are 0 to 7; s[8] raises an IndexError', undefined, 'middle', 10.5)
].join(''))

const tryFlow = svg(620, 230, [
  box(220, 10, 180, 36, 'try: risky code', { color: col.blue }),
  arrow(310, 46, 310, 80), lbl(318, 68, 'no error', undefined, 'start', 10),
  box(220, 82, 180, 36, 'else: (optional)', { color: col.green }),
  arrow(400, 28, 470, 28), lbl(404, 20, 'error raised', col.rose, 'start', 10),
  box(472, 10, 140, 36, 'except ValueError:', { color: col.rose }), lbl(542, 62, 'jump straight here;', undefined, 'middle', 10), lbl(542, 76, 'rest of try is skipped', undefined, 'middle', 10),
  arrow(310, 118, 310, 150), line(542, 82, 542, 168, { opacity: 0.7 }), arrow(542, 168, 400, 168),
  box(220, 152, 180, 36, 'finally: always runs', { color: col.gold }),
  lbl(310, 214, 'An exception not matched by any except clause still crashes the program (after finally runs).', undefined, 'middle', 10.5)
].join(''))

export const csProgrammingLessons: Lesson[] = [
  {
    id: 'l-cs-datatypes', topicId: T1, subject: 'cs', title: 'Data types: what they are, how they are stored, and choosing one', minutes: 50, mode: 'revise',
    intro: 'Every AQA data type (integer, real/float, Boolean, character, string, date/time, pointer/reference, records and arrays) and user-defined types: what each one stores, how it is held in memory, which operations it allows, and how to pick the right one in an exam answer.',
    blocks: [
      spec(
        'Understand the concept of a data type: integer, real/float, Boolean, character, string, date/time, pointer/reference, records (or equivalent) and arrays (or equivalent) (4.1.1.1)',
        'Define and use user-defined data types based on language-defined (built-in) data types (4.1.1.1)'
      ),
      keyterms([
        ['Data type', 'Determines what values a variable can hold, how the bits are interpreted, and which operations are allowed.'],
        ['Primitive (built-in) type', 'Provided by the language: integer, real, Boolean, char.'],
        ['Composite type', 'Made from other types: string, array, record.'],
        ['User-defined type', 'A type the programmer builds from built-in types, e.g. a record or class.']
      ]),
      prior(['How many values can 8 bits store?', '2⁸ = 256'], ['What is 65 in binary?', '01000001'], ['Give an example of a real number', '3.75 (has a fractional part)']),

      h('Skill 1: the types and what they are for'),
      table(['Type', 'Stores', 'Example', 'Python'], [
        ['Integer', 'Whole numbers, positive or negative', 'age = 17', 'int'],
        ['Real / float', 'Numbers with a fractional part', 'price = 3.99', 'float'],
        ['Boolean', 'True or False only', 'gameOver = False', 'bool'],
        ['Character', 'One symbol', 'grade = \'A\'', 'str of length 1 (Python has no char type)'],
        ['String', 'A sequence of characters', 'name = "Dani"', 'str'],
        ['Date/time', 'A date and/or time', '2027-05-21', 'datetime'],
        ['Pointer/reference', 'The memory address of some data', 'a variable that refers to an object', 'every Python variable is a reference'],
        ['Record', 'Related fields of different types under one name', 'student (name, age, target)', 'class or dataclass'],
        ['Array', 'A fixed number of items of the same type, accessed by index', 'scores[0..9]', 'list (dynamic, so not a true array)']
      ]),
      diagram(typeStorage, 'Memory holds only bits. The data type decides whether 01000001 means 65 or \'A\'.'),
      p('**Why types matter:** the same bit pattern means different things depending on its type. The type also decides which operations make sense: you can divide two integers, but not two Booleans. A strongly typed language like C# checks this when compiling; Python checks it while running, so "5" + 3 raises a TypeError.'),

      h('Skill 2: choosing a type in an exam answer'),
      ex('Example 2.1', 'Choose the most suitable data type for: (a) the number of tickets sold (b) a phone number (c) whether a seat is booked (d) the average rating of a show (e) a seat letter.',
        ['(a) Integer: always a whole number, and you need to add to it', '(b) String: it can start with 0 and contain spaces or "+", and you never do arithmetic on it', '(c) Boolean: only two possible states', '(d) Real: an average can have a fractional part', '(e) Character: exactly one symbol'],
        'Integer; String; Boolean; Real; Character'),
      mistake('Phone numbers, postcodes and student IDs with leading zeros are strings. Storing 07700 900123 as an integer loses the leading 0, and arithmetic on it is meaningless. Exam answers that justify with "it has a leading zero" or "no calculations are done on it" get the mark.'),

      h('Skill 3: user-defined types'),
      p('A record groups related data of different types. In Python the usual equivalent is a class (or a dataclass). An array of records is how a file of structured data is usually held in memory.'),
      code(`from dataclasses import dataclass

@dataclass
class Booking:          # user-defined type built from built-in types
    seat: str           # e.g. "C7"
    paid: bool
    price: float

shows = [Booking("C7", True, 12.5), Booking("C8", False, 12.5)]
print(shows[0].seat, shows[1].paid)   # C7 False`, 'A record type in Python'),
      code(`TYPE Booking = RECORD
    Seat : STRING
    Paid : BOOLEAN
    Price : REAL
ENDRECORD`, 'The same record in AQA-style pseudocode'),
      tip('Type conversion (casting): int("42") gives 42, str(7) gives "7", float("3.5") gives 3.5. Input from the keyboard is always a string, so it must be cast before arithmetic: int(input()) + 1.'),
      tryIt(mcq('lcdt-1', T1, 1, 'Best type for a UK postcode?', ['String', 'Integer', 'Real', 'Character'], 'Letters, digits and a space: a string.')),
      exercise('Exercise A · Data types', [
        q('State the most suitable data type for (a) the temperature to 1 d.p. (b) a user\'s password (c) the number of lives left (d) whether sound is on.', ['Real', 'String', 'Integer', 'Boolean']),
        q('Explain why a variable holding someone\'s year group (e.g. 12) should be an integer rather than a string.', 'You may compare or do arithmetic on it (e.g. year + 1); integers use less memory and comparisons are numeric, so 9 < 12 is True (as strings, "9" < "12" is False)', undefined, 'P'),
        q('What does print("5" + "3") output in Python, and why?', '"53": + on two strings concatenates them'),
        q('Define a record type for a theatre show with a title, date, number of seats and ticket price, giving each field a suitable type.', 'Title: String; Date: Date; Seats: Integer; Price: Real', undefined, 'P'),
        q('Explain what a pointer is and give one use.', 'A variable holding a memory address of other data; used to build dynamic structures (linked lists, trees) or pass large objects by reference', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A program stores details of each seat in a theatre: its row letter, seat number, price, and whether it has been sold.\n(a) Suggest a suitable data type for each of the four items. [4]\n(b) Explain why it is useful to define a record type for a seat. [2]', 6,
        ['Row letter: Character (B1)', 'Seat number: Integer (B1)', 'Price: Real/Float (B1)', 'Sold: Boolean (B1)', 'Groups related data of different types under one identifier (B1)', 'An array of seat records can then be processed with one loop / passed to a subroutine as one item (B1)'],
        'For "explain" give a reason, not just a restatement. "It keeps the data together so the whole seat can be passed to a subroutine or stored in one array" is the kind of answer that scores.'),
      stretch('Why Python lists are not true arrays', [
        p('An array is a fixed-size block of memory where every element has the same type and size, so element i is at address base + i × size, which makes access O(1). A Python list can grow, and its items can be different types because the list actually stores references to objects elsewhere in memory. AQA questions about arrays assume the fixed-size, single-type version.')
      ]),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['A data type decides what values are allowed, how the bits are interpreted and which operations work', 'Integer, real, Boolean, char, string, date/time, pointer, record, array', 'Phone numbers and IDs are strings (leading zeros, no arithmetic)', 'Records group fields of different types; arrays hold many items of one type', 'Input is a string: cast with int() or float() before arithmetic'],
    checks: [mcq('lc-cdt-1', T1, 1, 'Which type stores only two possible values?', ['Boolean', 'Character', 'Integer', 'String'], 'True or False.')],
    quiz: [
      mcq('lq-cdt-1', T1, 1, 'Best type for the price of a ticket in pounds?', ['Real', 'Integer', 'Boolean', 'Character'], 'It has pence: a fractional part.'),
      mcq('lq-cdt-2', T1, 2, 'Which is a composite data type?', ['Record', 'Boolean', 'Integer', 'Character'], 'Built from other types.'),
      mcq('lq-cdt-3', T1, 2, 'What does int("7") + 1 give in Python?', ['8', '"71"', 'An error', '7.0 + 1'], 'The cast makes 7, then adds 1.'),
      mcq('lq-cdt-4', T1, 2, 'A variable that stores a memory address is a…', ['pointer/reference', 'record', 'real', 'constant'], 'It points to the data.'),
      short('lq-cdt-5', T1, 2, 'Give two reasons a mobile phone number should be stored as a string.', ['It may start with 0, which an integer would lose', 'It may contain + or spaces', 'No arithmetic is done on it'], 'Any two.', 2)
    ]
  },

  {
    id: 'l-cs-progconcepts', topicId: T2, subject: 'cs', title: 'Programming concepts: sequence, selection, iteration and trace tables', minutes: 60, mode: 'revise',
    intro: 'Variable declaration, constants and assignment, then the three building blocks of every program: sequence, selection and iteration (definite and indefinite, condition at the start or end), nesting, and meaningful identifiers. Includes how to complete a trace table, which is in almost every Paper 1.',
    blocks: [
      spec(
        'Use, understand and know how the following statement types can be combined in programs: variable declaration, constant declaration, assignment, iteration, selection, subroutine (procedure/function) (4.1.1.2)',
        'Use definite and indefinite iteration, including indefinite iteration with the condition(s) at the start or the end of the iterative structure (4.1.1.2)',
        'Use nested selection and nested iteration structures; use meaningful identifier names and know why it is important to use them (4.1.1.2)'
      ),
      keyterms([
        ['Sequence', 'Instructions run one after another in order.'],
        ['Selection', 'Choosing a path based on a condition (IF, ELSE IF, CASE/match).'],
        ['Iteration', 'Repeating instructions (FOR, WHILE, REPEAT UNTIL).'],
        ['Definite iteration', 'The number of repeats is known before the loop starts.'],
        ['Indefinite iteration', 'Repeats until a condition is met; the number of repeats is not known in advance.']
      ]),
      prior(['What does x ← x + 1 do?', 'Adds 1 to x (assignment: right side evaluated first)'], ['Is 7 MOD 2 = 1 True or False?', 'True'], ['What is a variable?', 'A named memory location whose value can change']),

      h('Skill 1: declaration and assignment'),
      p('**Declaration** tells the computer to reserve memory for a named variable (and, in typed languages, its type). **Assignment** puts a value into it. In x ← x + 1 the right-hand side is worked out first using the old value of x, then the result is stored back in x. This is why x = x + 1 is not a contradiction.'),
      code(`MAX_SEATS = 120          # constant (Python only by convention: capitals)
seatsSold = 0            # declaration + assignment
seatsSold = seatsSold + 4
print(MAX_SEATS - seatsSold)   # 116`, 'Declaration, constants and assignment'),

      h('Skill 2: selection'),
      code(`mark = int(input("Mark: "))
if mark >= 70:
    grade = "A"
elif mark >= 60:        # only checked if the first test was False
    grade = "B"
else:
    grade = "U"`, 'IF / ELIF / ELSE: the first true branch runs, the rest are skipped'),
      mistake('Order matters. If you tested mark >= 60 before mark >= 70, a mark of 85 would get a B, because the first true branch runs and the rest are skipped.'),

      h('Skill 3: iteration'),
      diagram(loopsPic, 'Where the condition is checked decides whether the loop can run zero times.'),
      code(`# Definite: FOR
for i in range(1, 6):        # 1, 2, 3, 4, 5 (stops BEFORE 6)
    print(i * i)

# Indefinite, condition at the start: WHILE
balance = 100
while balance > 0:
    balance = balance - 30   # runs 4 times: 70, 40, 10, -20

# Indefinite, condition at the end: Python has no REPEAT UNTIL, so emulate it
while True:
    choice = input("Y or N? ")
    if choice in ("Y", "N"):
        break`, 'The three loop types in Python'),
      code(`REPEAT
    OUTPUT "Y or N?"
    Choice ← USERINPUT
UNTIL Choice = "Y" OR Choice = "N"`, 'REPEAT UNTIL in pseudocode: the body always runs at least once'),
      watch('range(1, 6) gives 1 to 5. In AQA pseudocode FOR i ← 1 TO 5 includes 5. Read which convention the question uses before tracing.'),

      h('Skill 4: trace tables'),
      p('A trace table records the value of every variable each time it changes. **Method:** one column per variable plus output; a new row every time a value changes; work through the code line by line without skipping, and never guess the pattern.'),
      code(`total ← 0
FOR i ← 1 TO 4
    IF i MOD 2 = 0 THEN
        total ← total + i * i
    ELSE
        total ← total - i
    ENDIF
ENDFOR
OUTPUT total`, 'Trace this'),
      table(['i', 'i MOD 2', 'total', 'Output'], [['–', '–', '0', ''], ['1', '1', '−1', ''], ['2', '0', '3', ''], ['3', '1', '0', ''], ['4', '0', '16', ''], ['', '', '', '16']]),
      ex('Example 4.1: nested iteration', 'How many times does the inner line run, and what is the final count?\ncount ← 0\nFOR i ← 1 TO 3\n    FOR j ← i TO 3\n        count ← count + 1\n    ENDFOR\nENDFOR',
        ['i = 1: j = 1, 2, 3 (3 times)', 'i = 2: j = 2, 3 (2 times)', 'i = 3: j = 3 (1 time)', 'Why it shrinks: the inner loop starts at i, so it gets shorter each outer pass'],
        '6 times; count = 6'),
      tip('Meaningful identifiers (seatsSold, not s) make code self-documenting, easier to debug and easier for a team to maintain. Questions asking "why use meaningful names" want that idea plus "reduces errors".'),
      tryIt(mcq('lcpc-1', T2, 2, 'Which loop always executes its body at least once?', ['REPEAT … UNTIL', 'WHILE … ENDWHILE', 'FOR … ENDFOR', 'None of them'], 'The condition is checked at the end.')),
      exercise('Exercise A · Programming concepts', [
        q('State the output of: x ← 3; WHILE x < 20: x ← x * 2; ENDWHILE; OUTPUT x.', '24 (3 → 6 → 12 → 24)'),
        q('Explain the difference between definite and indefinite iteration, with an example of each.', 'Definite: number of repeats known before starting (FOR i ← 1 TO 10). Indefinite: repeats until a condition is met (WHILE password is wrong)'),
        q('Write a validation loop that keeps asking for an age until it is between 11 and 19 inclusive.', 'REPEAT age ← USERINPUT UNTIL age >= 11 AND age <= 19', undefined, 'P'),
        q('Trace: n ← 4728, s ← 0; WHILE n > 0: s ← s + n MOD 10; n ← n DIV 10; ENDWHILE. Final s?', 's = 8, 10, 17, 21; n = 472, 47, 4, 0; final s = 21', undefined, 'P'),
        q('A WHILE loop never ends. Give two possible causes.', 'The condition variable is never changed inside the loop; the update moves it the wrong way; the condition can never become false (e.g. using OR instead of AND)', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('n ← 4728\nr ← 0\nWHILE n > 0\n    d ← n MOD 10\n    r ← r * 10 + d\n    n ← n DIV 10\nENDWHILE\nOUTPUT r\n(a) Complete a trace table for the algorithm. [4]\n(b) State the purpose of the algorithm. [1]\n(c) Explain why a WHILE loop is used rather than a FOR loop. [1]', 6,
        ['d column 8, 2, 7, 4 (B1)', 'r column 8, 82, 827, 8274 (B1)', 'n column 472, 47, 4, 0 (B1)', 'Output 8274 (B1)', 'Reverses the digits of the number (B1)', 'The number of digits (repeats) is not known in advance (B1)'],
        'In trace tables a new row each time a value changes is safest. Leaving a cell blank when the value has not changed is fine.',
        ['d = 8, r = 8, n = 472', 'd = 2, r = 82, n = 47', 'd = 7, r = 827, n = 4', 'd = 4, r = 8274, n = 0', 'Loop ends; output 8274']),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Assignment evaluates the right side first, then stores it', 'Selection: the first true branch runs; order your conditions from most specific', 'FOR: definite; WHILE: condition at start (0+ times); REPEAT UNTIL: at end (1+ times)', 'Trace tables: one column per variable, a row per change, never skip lines', 'Meaningful identifiers make code readable and maintainable'],
    checks: [mcq('lc-cpc-1', T2, 1, 'How many times does FOR i ← 2 TO 6 run (AQA pseudocode)?', ['5', '4', '6', '3'], '2, 3, 4, 5, 6.')],
    quiz: [
      mcq('lq-cpc-1', T2, 1, 'Python: how many numbers does range(1, 6) give?', ['5', '6', '4', '7'], '1 to 5.'),
      mcq('lq-cpc-2', T2, 2, 'Input validation is best done with…', ['REPEAT … UNTIL valid', 'FOR i ← 1 TO 3', 'a single IF', 'sequence only'], 'You must ask at least once, then repeat until valid.'),
      num('lq-cpc-3', T2, 2, 'x ← 3. WHILE x < 20: x ← x × 2. Final x?', 24, 0, '3, 6, 12, 24.'),
      num('lq-cpc-4', T2, 3, 'count ← 0; FOR i ← 1 TO 4: FOR j ← i TO 4: count ← count + 1. Final count?', 10, 0, '4 + 3 + 2 + 1.'),
      short('lq-cpc-5', T2, 2, 'Explain why meaningful identifier names should be used.', ['Code is easier to read/understand', 'Easier to debug and maintain, especially for other programmers'], 'Two points.', 2)
    ]
  },

  {
    id: 'l-cs-operators', topicId: T3, subject: 'cs', title: 'Arithmetic, relational and Boolean operations', minutes: 50, mode: 'revise',
    intro: 'All the operators AQA lists: +, −, ×, real division, integer division (DIV), remainder (MOD), exponentiation, rounding and truncation; the six relational operators; and NOT, AND, OR, XOR. Covers precedence, why DIV and MOD are so useful, and how negative numbers behave.',
    blocks: [
      spec(
        'Be familiar with and be able to use addition, subtraction, multiplication, real/float division, integer division (including remainders), exponentiation, rounding and truncation (4.1.1.3)',
        'Be familiar with and be able to use relational operations: equal to, not equal to, less than, greater than, less than or equal to, greater than or equal to (4.1.1.4)',
        'Be familiar with and be able to use Boolean operations: NOT, AND, OR, XOR (4.1.1.5)'
      ),
      keyterms([
        ['Integer division (DIV)', 'Division that gives only the whole-number part: 17 DIV 5 = 3. Python: //.'],
        ['Modulus (MOD)', 'The remainder after integer division: 17 MOD 5 = 2. Python: %.'],
        ['Truncation', 'Chopping off the fractional part: 3.7 → 3, −3.7 → −3.'],
        ['Rounding', 'Going to the nearest value: 3.7 → 4.'],
        ['XOR', 'True when exactly one input is True.']
      ]),
      prior(['17 ÷ 5 as a mixed number', '3 remainder 2'], ['Which is done first in 3 + 4 × 2?', 'The multiplication'], ['How many rows in a truth table with 2 inputs?', '4']),

      h('Skill 1: arithmetic operators'),
      table(['Operation', 'Pseudocode', 'Python', 'Example', 'Result'], [
        ['Real division', '/', '/', '7 / 2', '3.5'],
        ['Integer division', 'DIV', '//', '17 DIV 5', '3'],
        ['Remainder', 'MOD', '%', '17 MOD 5', '2'],
        ['Exponentiation', '^', '**', '2 ^ 10', '1024'],
        ['Truncation', 'TRUNC', 'int()', 'int(3.7)', '3'],
        ['Rounding', 'ROUND', 'round()', 'round(3.7)', '4']
      ]),
      diagram(divMod, '17 DIV 5 counts the whole groups; 17 MOD 5 is what is left.'),
      p('**Why DIV and MOD are everywhere:** they split numbers apart. n MOD 10 is the last digit and n DIV 10 removes it (used for digit sums and reversing). n MOD 2 = 0 tests for even. Converting seconds: 3725 DIV 60 = 62 minutes, 3725 MOD 60 = 5 seconds. Wrapping round a circular structure: (index + 1) MOD size, as in a circular queue or the Skeleton\'s (WhoseTurn + 1) % len(Players).'),
      watch('Python rounds halves to the nearest even number: round(2.5) = 2 and round(3.5) = 4 (banker\'s rounding). Python\'s // and % also round towards minus infinity: −17 // 5 = −4 and −17 % 5 = 3. Exam pseudocode with positive numbers avoids these issues, but they can appear in Skeleton questions.'),
      p('**Precedence:** brackets, then exponent, then × / DIV MOD, then + −, left to right within a level. So 3 + 4 × 2 ^ 2 = 3 + 16 = 19 and 10 − 4 − 3 = 3 (left to right).'),

      h('Skill 2: relational operators'),
      table(['Meaning', 'Pseudocode', 'Python'], [['equal to', '=', '=='], ['not equal to', '≠ or <>', '!='], ['less than', '<', '<'], ['greater than', '>', '>'], ['less than or equal to', '≤', '<='], ['greater than or equal to', '≥', '>=']]),
      mistake('In Python, = assigns and == compares. Writing if x = 5: is a syntax error. In AQA pseudocode, ← assigns and = compares.'),
      p('**Comparing strings:** strings compare character by character using their character codes. "apple" < "banana" is True, but "Zebra" < "apple" is also True because capital letters have smaller codes (Z = 90, a = 97).'),

      h('Skill 3: Boolean operators'),
      table(['A', 'B', 'NOT A', 'A AND B', 'A OR B', 'A XOR B'], [['F', 'F', 'T', 'F', 'F', 'F'], ['F', 'T', 'T', 'F', 'T', 'T'], ['T', 'F', 'F', 'F', 'T', 'T'], ['T', 'T', 'F', 'T', 'T', 'F']]),
      ex('Example 3.1', 'age = 17, member = False. Evaluate (a) age >= 16 AND member (b) age >= 16 OR member (c) NOT member AND age < 18 (d) age > 16 XOR member.',
        ['(a) True AND False = False', '(b) True OR False = True', '(c) NOT is applied first: True AND True = True', '(d) True XOR False = True (exactly one is True)'],
        'False; True; True; True'),
      tip('NOT binds tighter than AND, which binds tighter than OR. When in doubt, add brackets: they cost nothing and examiners like clear code.'),
      tryIt(mcq('lcop-1', T3, 2, '3725 seconds is how many whole minutes?', ['3725 DIV 60 = 62', '3725 MOD 60 = 5', '3725 / 60 = 62.08', '60 DIV 3725 = 0'], 'DIV gives the whole part.')),
      exercise('Exercise A · Operators', [
        q('Evaluate (a) 23 DIV 4 (b) 23 MOD 4 (c) 2 ^ 5 (d) 17 MOD 4 × 3.', ['5', '3', '32', '3 (MOD then × left to right: 1 × 3)']),
        q('Write an expression that is True when the integer n is a multiple of 3 but not of 5.', 'n MOD 3 = 0 AND n MOD 5 ≠ 0'),
        q('Write an expression to convert a total number of minutes m into hours and remaining minutes.', 'hours ← m DIV 60; mins ← m MOD 60'),
        q('A circular queue has 8 slots (0–7). Write the expression that moves the rear pointer on by one.', 'rear ← (rear + 1) MOD 8', undefined, 'P'),
        q('Explain the difference between truncating and rounding 6.8, and between truncating and rounding −2.6.', '6.8: truncate 6, round 7. −2.6: truncate −2, round −3', undefined, 'P'),
        q('Show that A XOR B is the same as (A OR B) AND NOT (A AND B) by completing a truth table.', 'Both columns read F, T, T, F', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A program stores a time as the number of seconds since midnight, s.\n(a) Write expressions, using DIV and MOD, to find the hours h, minutes m and seconds sec for the 24-hour clock time. [3]\n(b) State the values of h, m and sec when s = 45 296. [1]', 4,
        ['h ← s DIV 3600 (B1)', 'm ← (s MOD 3600) DIV 60 (B1)', 'sec ← s MOD 60 (B1)', 'h = 12, m = 34, sec = 56 (B1)'],
        undefined,
        ['45296 DIV 3600 = 12 (12 × 3600 = 43200)', '45296 MOD 3600 = 2096; 2096 DIV 60 = 34', '45296 MOD 60 = 56']),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['/ real division; DIV whole part; MOD remainder; ^ exponent', 'n MOD 10 last digit; n DIV 10 removes it; n MOD 2 = 0 even; (i + 1) MOD n wraps round', 'Truncation chops; rounding goes to nearest (Python rounds halves to even)', 'Relational: = ≠ < > ≤ ≥ (Python == and !=); strings compare by character code', 'NOT, AND, OR, XOR (exactly one True)'],
    checks: [mcq('lc-cop-1', T3, 1, '17 MOD 5 = ?', ['2', '3', '3.4', '5'], 'Remainder after 3 fives.')],
    quiz: [
      mcq('lq-cop-1', T3, 1, '7 / 2 in Python 3 gives…', ['3.5', '3', '4', '1'], '/ is real division.'),
      mcq('lq-cop-2', T3, 2, 'True XOR True = ?', ['False', 'True', 'Error', 'Depends'], 'XOR needs exactly one True.'),
      num('lq-cop-3', T3, 2, 'Evaluate 3 + 4 × 2 ^ 2.', 19, 0, 'Exponent, then multiply, then add.'),
      num('lq-cop-4', T3, 2, '45296 MOD 60 = ?', 56, 0, '45296 = 754 × 60 + 56.'),
      short('lq-cop-5', T3, 2, 'Write a Boolean expression that is True if year y is a leap year (divisible by 4, except centuries unless divisible by 400).', ['y MOD 4 = 0 AND y MOD 100 ≠ 0', 'OR y MOD 400 = 0'], 'Two parts joined by OR.', 2)
    ]
  },

  {
    id: 'l-cs-strings', topicId: T4, subject: 'cs', title: 'Constants, variables and string handling', minutes: 50, mode: 'revise',
    intro: 'Why named constants are better than literal values, then every string operation AQA lists: length, position, substring, concatenation, character ↔ character code, and string ↔ integer/float/date conversions. Includes a Caesar cipher built from these pieces.',
    blocks: [
      spec(
        'Be able to explain the differences between a variable and a constant, and the advantages of using named constants (4.1.1.6)',
        'Be familiar with and be able to use: length, position, substring, concatenation, character → character code, character code → character, string conversion operations (4.1.1.7)'
      ),
      keyterms([
        ['Constant', 'A named value that cannot change while the program runs.'],
        ['Concatenation', 'Joining strings end to end: "Stage" + "Seat" = "StageSeat".'],
        ['Substring', 'Part of a string, e.g. "MPU" in "COMPUTER".'],
        ['Character code', 'The number that represents a character, e.g. ASCII/Unicode \'A\' = 65.']
      ]),
      prior(['What is the ASCII code of \'A\'?', '65'], ['What does len("cat") give?', '3'], ['What type is the result of input()?', 'A string']),

      h('Skill 1: constants vs variables'),
      table(['Advantage of a named constant', 'Why'], [
        ['Easier to read', 'VAT_RATE says what 0.2 means'],
        ['Easier to change', 'Update one line instead of hunting for every 0.2'],
        ['Fewer errors', 'Cannot be overwritten by accident, and avoids typos in repeated literals'],
        ['Can be optimised', 'The compiler can substitute the value directly']
      ]),
      code(`FILE_EXTENSION = ".txt"     # from the Skeleton Program
FileName = input("Enter filename: ") + FILE_EXTENSION
if FileName != FILE_EXTENSION:   # user typed something
    ...`, 'A named constant in the Skeleton: written once, used in two places'),

      h('Skill 2: string operations'),
      diagram(stringIndex, 'Python strings are indexed from 0. A slice s[a:b] stops just before b.'),
      table(['Operation', 'Python', 'Result for s = "COMPUTER"'], [
        ['Length', 'len(s)', '8'],
        ['Position of a character', 's.find("P")', '3 (−1 if not found)'],
        ['Substring', 's[2:5]', '"MPU"'],
        ['Concatenation', 's + "S"', '"COMPUTERS"'],
        ['Char → code', 'ord("A")', '65'],
        ['Code → char', 'chr(97)', '"a"'],
        ['String → integer / float', 'int("42"), float("3.5")', '42, 3.5'],
        ['Integer → string', 'str(7)', '"7"'],
        ['String → date', 'datetime.strptime("21/05/2027", "%d/%m/%Y")', 'a date object']
      ]),
      p('**Why character codes are consecutive:** in ASCII and Unicode, A–Z are 65–90 and a–z are 97–122, in order. So ord(c) − 65 gives a letter\'s position in the alphabet, and the gap between a capital and its lower case is always 32. This is what makes ciphers and case conversion simple arithmetic.'),
      ex('Example 2.1: a Caesar cipher', 'Write a function that shifts each capital letter of a word along the alphabet by 3, wrapping Z round to C.',
        ['Turn the letter into its position 0–25: ord(c) − 65', 'Add the shift and wrap with MOD 26: (ord(c) − 65 + 3) MOD 26', 'Turn back into a letter: chr(… + 65)', 'Concatenate the letters into a new string', '"ZEBRA" → Z: (25 + 3) MOD 26 = 2 → C; E → H; B → E; R → U; A → D'],
        '"ZEBRA" becomes "CHEUD"'),
      code(`def caesar(word, shift):
    result = ""
    for c in word:
        result = result + chr((ord(c) - 65 + shift) % 26 + 65)
    return result

print(caesar("ZEBRA", 3))   # CHEUD`, 'Caesar cipher using ord, chr, MOD and concatenation'),
      mistake('Strings in Python are immutable: s[0] = "X" raises a TypeError. Build a new string with concatenation or slicing instead: s = "X" + s[1:].'),
      tryIt(mcq('lcst-1', T4, 2, 's = "THEATRE". What is s[1:4]?', ['"HEA"', '"THE"', '"HEAT"', '"EAT"'], 'Indexes 1, 2, 3.')),
      exercise('Exercise A · Constants and strings', [
        q('Give two advantages of using a named constant for the maximum number of seats.', 'Only one place to change; meaningful name improves readability; cannot be changed accidentally'),
        q('s = "StageSeat". State (a) len(s) (b) s[5:] (c) s.find("S") (d) s[-1].', ['9', '"Seat"', '0', '"t"']),
        q('Write code that outputs the initials of a full name like "Dani Smith".', 'parts = name.split(); print(parts[0][0] + parts[1][0])', undefined, 'P'),
        q('Write a function that converts a lower-case letter to upper case using character codes only.', 'chr(ord(c) − 32)', undefined, 'P'),
        q('Write a function that returns True if a string is a palindrome, ignoring case.', 's = s.lower(); return s == s[::-1] (or compare s[i] with s[len(s) − 1 − i])', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A ticket reference is a 7-character string: 2 letters for the show, then a 3-digit seat number, then 2 letters for the date code, e.g. "HM042DE".\n(a) Write code to extract the seat number as an integer. [2]\n(b) Write code to check that the first two characters are capital letters, using character codes. [3]', 5,
        ['(a) Substring of characters 3–5: ref[2:5] (M1)', '(a) Converted with int(): int(ref[2:5]) (A1)', '(b) Use ord on ref[0] and ref[1] (M1)', '(b) Check each is ≥ 65 AND ≤ 90 (M1)', '(b) Combine both tests with AND, return/output result (A1)'],
        'Python slicing is 0-based and excludes the end index. If you use pseudocode, state your convention, e.g. SUBSTRING(3, 5, ref) with positions counted from 1.',
        ['seat = int(ref[2:5]) gives 42', 'ok = 65 <= ord(ref[0]) <= 90 and 65 <= ord(ref[1]) <= 90']),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['Constants: readable, change in one place, cannot be overwritten', 'len, find/position, slicing for substring, + for concatenation', 'ord(char) → code; chr(code) → char; A = 65, a = 97, gap 32', 'int(), float(), str() convert between strings and numbers', 'Strings are immutable in Python: build new ones'],
    checks: [mcq('lc-cst-1', T4, 1, 'chr(66) = ?', ['"B"', '"A"', '"b"', '66'], '65 is A, so 66 is B.')],
    quiz: [
      mcq('lq-cst-1', T4, 1, 'Joining two strings is called…', ['concatenation', 'casting', 'slicing', 'iteration'], 'End to end.'),
      mcq('lq-cst-2', T4, 2, '"COMPUTER".find("Z") returns…', ['−1', '0', 'an error', 'None'], 'find returns −1 when not found.'),
      num('lq-cst-3', T4, 1, 'ord("a") − ord("A") = ?', 32, 0, '97 − 65.'),
      mcq('lq-cst-4', T4, 2, 'Caesar shift of "Y" by 3 (wrapping) gives…', ['"B"', '"A"', '"Z"', '"C"'], '(24 + 3) MOD 26 = 1 → B.'),
      short('lq-cst-5', T4, 2, 'Explain the difference between a variable and a constant.', ['A variable\'s value can change while the program runs', 'A constant\'s value is fixed once set'], 'Both halves.', 2)
    ]
  },

  {
    id: 'l-cs-random', topicId: T5, subject: 'cs', title: 'Random number generation and exception handling', minutes: 40, mode: 'revise',
    intro: 'How programs generate random numbers (and why they are really pseudo-random), generating values in a range, then exception handling: what an exception is, try/except/else/finally, which exceptions to catch, and where the Skeleton Program gets this right and wrong.',
    blocks: [
      spec(
        'Be familiar with, and be able to use, random number generation (4.1.1.8)',
        'Be familiar with the concept of exception handling; know how to use exception handling in a programming language (4.1.1.9)'
      ),
      keyterms([
        ['Pseudo-random', 'Numbers produced by an algorithm that look random but are fully determined by a starting value (the seed).'],
        ['Seed', 'The starting value; the same seed gives the same sequence.'],
        ['Exception', 'An error that occurs while a program is running, e.g. dividing by zero or converting "abc" to an integer.'],
        ['Exception handling', 'Code that catches an exception and responds, so the program does not crash.']
      ]),
      prior(['What does int("abc") do in Python?', 'Raises a ValueError'], ['What is 5 / 0?', 'An error (ZeroDivisionError)'], ['What is a runtime error?', 'An error that only appears when the program runs']),

      h('Skill 1: random numbers'),
      code(`import random
roll = random.randint(1, 6)       # 1 to 6 INCLUDING both ends
r = random.random()                # 0.0 ≤ r < 1.0
card = random.choice(["A", "K", "Q", "J"])

random.seed(42)
print([random.randint(1, 6) for _ in range(5)])   # [6, 1, 1, 6, 3]
random.seed(42)
print([random.randint(1, 6) for _ in range(5)])   # [6, 1, 1, 6, 3] again`, 'Random numbers in Python (outputs from actually running it)'),
      p('**Why "pseudo":** a computer follows instructions exactly, so it cannot produce true randomness by calculation alone. A pseudo-random generator applies a formula to its previous value, starting from a seed. The output passes statistical tests for randomness, but the same seed always repeats the sequence. That is useful for testing (you can reproduce a bug) and is why the seed is normally taken from the clock.'),
      tip('To get a random integer from a to b using only random() (0 ≤ r < 1): int(random() × (b − a + 1)) + a. The + 1 is needed because int() truncates, so without it b could never appear.'),

      h('Skill 2: exception handling'),
      diagram(tryFlow, 'try/except: when an exception is raised, the rest of the try block is skipped and control jumps to the matching except.'),
      code(`def get_seat_count():
    while True:
        try:
            n = int(input("Number of seats: "))   # may raise ValueError
            seats_each = 120 / n                   # may raise ZeroDivisionError
        except ValueError:
            print("Please type a whole number.")
        except ZeroDivisionError:
            print("Must be at least 1.")
        else:
            return n                               # only runs if no exception
        finally:
            print("(checked)")                     # always runs`, 'Catching specific exceptions'),
      watch('Catch specific exceptions. A bare except: catches everything, including mistakes you did not expect, which hides bugs. The Skeleton\'s LoadGame uses a bare except, so any problem at all prints "File not loaded", and lists it already filled are still returned.'),
      ex('Example 2.1: spotting unhandled exceptions', 'In the Skeleton Program, __ChoosePile does x = int(input("Enter x coordinate: ")). Describe what happens if the user types "b", and how to fix it.',
        ['int("b") raises a ValueError', 'Nothing catches it, so the program crashes', 'Fix: wrap it in try/except ValueError inside a loop, re-prompting until a valid integer is entered', 'Also validate the range (1 to GridSize), because a valid integer like 9 could still give a wrong index'],
        'Crash with ValueError; fix with try/except in a loop plus range validation'),
      tryIt(mcq('lcre-1', T5, 2, 'Which line generates an integer from 1 to 10 inclusive in Python?', ['random.randint(1, 10)', 'random.randint(1, 11)', 'random.random() * 10', 'random.randint(0, 10)'], 'randint includes both ends.')),
      exercise('Exercise A · Random numbers and exceptions', [
        q('Write a line that simulates rolling two dice and adding them.', 'total = random.randint(1, 6) + random.randint(1, 6)'),
        q('Explain why random.randint(2, 12) is not a fair simulation of two dice.', 'It makes every total 2–12 equally likely, but with two dice 7 is six times as likely as 2', undefined, 'P'),
        q('Name the exception raised by (a) int("3.5") (b) [1, 2, 3][5] (c) open("missing.txt").', ['ValueError', 'IndexError', 'FileNotFoundError']),
        q('Explain why a programmer might set a fixed seed while testing.', 'The same "random" sequence happens every run, so results and bugs are reproducible', undefined, 'P'),
        q('Rewrite an average function so it returns None for an empty list instead of crashing.', 'try: return sum(xs)/len(xs) except ZeroDivisionError: return None', undefined, 'E')
      ]),
      h('Exam questions'),
      exam('A program asks the user for the number of tickets to buy (1 to 8) and divides the total cost between them.\n(a) Explain what is meant by an exception, giving an example that could occur in this program. [2]\n(b) Describe how exception handling could be used to stop the program crashing. [3]', 5,
        ['(a) An error/unexpected event that occurs during execution (runtime) (B1)', '(a) e.g. user types a letter, so converting to an integer fails / dividing by 0 if 0 tickets (B1)', '(b) Put the risky code (input conversion/division) in a try block (B1)', '(b) If an exception is raised, control passes to an except block/handler (B1)', '(b) Handler displays an error message and asks again (loop) instead of crashing (B1)'],
        '"Describe" needs the sequence: risky code in try → exception thrown → handler runs → program continues. Naming the specific exception (ValueError) is good practice.'),
      link('PMT\'s AQA CS 4.1 notes are on the Notes tab for this topic.')
    ],
    summary: ['randint(a, b) includes both ends; random() gives 0 ≤ r < 1', 'Computer random numbers are pseudo-random: a formula from a seed; same seed, same sequence', 'An exception is a runtime error; try/except catches it, else runs on success, finally always runs', 'Catch specific exceptions (ValueError, ZeroDivisionError); a bare except hides bugs', 'Validation and exception handling together stop bad input crashing a program'],
    checks: [mcq('lc-cre-1', T5, 1, 'Which block always runs, whether or not an exception occurred?', ['finally', 'else', 'except', 'try'], 'finally is for clean-up.')],
    quiz: [
      mcq('lq-cre-1', T5, 1, 'int("abc") raises…', ['ValueError', 'TypeError', 'IndexError', 'ZeroDivisionError'], 'The value cannot be converted.'),
      mcq('lq-cre-2', T5, 2, 'Using the same seed twice gives…', ['the same sequence', 'a different sequence', 'an error', 'only zeros'], 'Pseudo-random generators are deterministic.'),
      mcq('lq-cre-3', T5, 2, 'If an exception happens on line 2 of a 4-line try block, lines 3 and 4…', ['are skipped', 'run afterwards', 'run before the except', 'cause a second error'], 'Control jumps straight to the handler.'),
      mcq('lq-cre-4', T5, 2, 'Why is a bare except: discouraged?', ['It hides unexpected bugs', 'It is slower', 'It is a syntax error', 'It only catches ValueError'], 'It catches everything.'),
      short('lq-cre-5', T5, 2, 'Explain why computer-generated random numbers are called pseudo-random.', ['They are produced by a deterministic algorithm', 'From a seed, so the sequence can be repeated'], 'Two points.', 2)
    ]
  }
]
