import { arrow, box, col, grid, legend, line, rel, svg, text } from './svg'

// Theatre ER diagram with crow's feet.
export const erTheatre = svg(560, 300, [
  box(20, 40, 120, 40, 'Customer', { color: col.purple }),
  box(220, 40, 120, 40, 'Booking', { color: col.gold }),
  box(420, 40, 120, 40, 'Seat', { color: col.blue }),
  box(220, 150, 120, 40, 'Performance', { color: col.rose }),
  box(220, 250, 120, 40, 'Production', { color: col.green }),
  rel(140, 60, 220, 60), rel(420, 60, 340, 60), rel(280, 150, 280, 80), rel(280, 250, 280, 190),
  text(180, 52, '1', { size: 11 }), text(206, 52, 'M', { size: 11 }), text(400, 52, '1', { size: 11 }), text(354, 52, 'M', { size: 11 }),
  text(292, 140, '1', { size: 11, anchor: 'start' }), text(292, 96, 'M', { size: 11, anchor: 'start' }),
  text(292, 244, '1', { size: 11, anchor: 'start' }), text(292, 206, 'M', { size: 11, anchor: 'start' }),
  text(360, 160, 'Read each line both ways:', { anchor: 'start', size: 11, weight: 600 }),
  text(360, 178, 'one Production has many', { anchor: 'start', size: 11 }), text(360, 194, 'Performances, and each', { anchor: 'start', size: 11 }), text(360, 210, 'Performance belongs to', { anchor: 'start', size: 11 }), text(360, 226, 'one Production.', { anchor: 'start', size: 11 }),
  text(20, 130, 'The crow\'s foot touches', { anchor: 'start', size: 11 }), text(20, 146, 'the "many" entity.', { anchor: 'start', size: 11 })
].join(''))

// Many-to-many before and after resolving with a link entity.
export const mmResolve = svg(560, 200, [
  text(20, 22, 'Before: a many-to-many relationship (can\'t be built as tables)', { anchor: 'start', weight: 700, size: 11.5 }),
  box(40, 38, 120, 38, 'Member', { color: col.purple }), box(400, 38, 120, 38, 'Class', { color: col.blue }),
  rel(160, 57, 400, 57, true, true),
  text(20, 118, 'After: a link entity turns it into two one-to-many relationships', { anchor: 'start', weight: 700, size: 11.5 }),
  box(40, 134, 120, 38, 'Member', { color: col.purple }), box(220, 134, 120, 38, 'Attendance', { color: col.gold }), box(400, 134, 120, 38, 'Class', { color: col.blue }),
  rel(160, 153, 220, 153), rel(400, 153, 340, 153),
  text(280, 190, 'key: (MemberID, ClassID, DateAttended)', { size: 10.5, opacity: 0.8 })
].join(''))

// Primary key / foreign key link between two tables.
export const keysLink = svg(580, 190, [
  grid(20, 40, 'Customer', ['CustomerID', 'FirstName', 'Surname'], [['C001', 'Ava', 'Patel'], ['C002', 'Leo', 'Brown'], ['C003', 'Ava', 'Smith']], [80, 70, 70], { pk: [0] }),
  grid(310, 40, 'Booking', ['CustomerID', 'PerformanceID', 'SeatID', 'Paid'], [['C001', 'P10', 'A1', '32.00'], ['C001', 'P10', 'A2', '32.00'], ['C003', 'P11', 'A1', '28.50']], [80, 90, 50, 50], { pk: [1, 2], fk: [0] }),
  arrow(310, 73, 244, 73, { color: col.purple, width: 1.4 }), arrow(310, 95, 244, 75, { color: col.purple, width: 1.4 }), arrow(310, 117, 244, 117, { color: col.purple, width: 1.4 }),
  legend(20, 155, [[col.gold, 'Primary key (composite in Booking: PerformanceID + SeatID)'], [col.purple, 'Foreign key: points at the primary key of Customer']])
].join(''))

// Normalisation pipeline.
export const nfFlow = svg(600, 150, [
  ...[['UNF', 'flat table', col.rose], ['1NF', 'atomic, no repeats', col.gold], ['2NF', 'no partial deps', col.blue], ['3NF', 'no transitive deps', col.green]].map(([t, s, c], i) =>
    box(10 + i * 150, 30, 120, 56, '', { color: c }) + text(70 + i * 150, 55, t, { weight: 800, size: 15 }) + text(70 + i * 150, 74, s, { size: 10.5 })),
  ...[0, 1, 2].map(i => arrow(130 + i * 150, 58, 158 + i * 150, 58, { width: 1.6 })),
  text(145, 115, 'split repeating', { size: 10 }), text(145, 129, 'groups into rows', { size: 10 }),
  text(295, 115, 'move attributes that need', { size: 10 }), text(295, 129, 'only part of the key', { size: 10 }),
  text(445, 115, 'move attributes that depend', { size: 10 }), text(445, 129, 'on a non-key attribute', { size: 10 })
].join(''))

// How an inner join matches rows.
export const joinPic = svg(600, 270, [
  grid(20, 30, 'Production', ['ProductionID', 'Title'], [['PR1', 'Hamlet'], ['PR2', 'Annie'], ['PR3', 'Medea']], [90, 70], { pk: [0] }),
  grid(330, 30, 'Performance', ['PerformanceID', 'ProductionID', 'PerfDate'], [['P10', 'PR1', '12/12'], ['P11', 'PR2', '14/12'], ['P12', 'PR1', '15/12']], [95, 90, 65], { pk: [0], fk: [1] }),
  line(180, 63, 330, 63, { color: col.green, dash: '4 3' }), line(180, 63, 330, 107, { color: col.green, dash: '4 3' }), line(180, 85, 330, 85, { color: col.blue, dash: '4 3' }),
  text(20, 150, 'ON Production.ProductionID = Performance.ProductionID', { anchor: 'start', size: 11, weight: 600 }),
  grid(20, 175, 'Result', ['Title', 'PerfDate'], [['Hamlet', '12/12'], ['Annie', '14/12'], ['Hamlet', '15/12']], [80, 70]),
  text(200, 205, 'Each performance row is matched to its production.', { anchor: 'start', size: 10.5 }),
  text(200, 223, 'Medea has no performance, so an INNER JOIN leaves it out.', { anchor: 'start', size: 10.5 })
].join(''))

// Client-server with a record lock.
export const lockPic = svg(600, 230, [
  box(240, 20, 120, 46, 'DBMS server', { color: col.gold }),
  box(20, 150, 110, 36, 'Client 1', { color: col.blue }), box(245, 150, 110, 36, 'Client 2', { color: col.purple }), box(470, 150, 110, 36, 'Client 3', { color: col.blue }),
  line(75, 150, 270, 66, { opacity: 0.6 }), line(300, 150, 300, 66, { opacity: 0.6 }), line(525, 150, 330, 66, { opacity: 0.6 }),
  `<rect x="380" y="26" width="100" height="34" rx="6" fill="${col.rose}" fill-opacity=".16" stroke="${col.rose}"/>`, text(430, 41, 'Seat A1 record', { size: 10.5 }), text(430, 54, '🔒 locked by Client 1', { size: 9.5 }),
  text(75, 205, 'updating A1…', { size: 10.5 }), text(300, 205, 'must wait for the lock', { size: 10.5, color: col.rose }), text(525, 205, 'other records: no wait', { size: 10.5 })
].join(''))
