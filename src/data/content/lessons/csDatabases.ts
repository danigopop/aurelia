import type { Lesson } from '../types'
import { code, diagram, ex, exam, exercise, h, mcq, mistake, notation, num, p, prior, problem, q, recap, short, stretch, table, tip, tryIt, watch } from './helpers'
import { erTheatre, joinPic, keysLink, lockPic, mmResolve, nfFlow } from './csDatabaseDiagrams'

// AQA 7517 section 4.10 Fundamentals of databases. Taught from scratch, building up to exam-style questions.

const T1 = 'cs-db-1', T2 = 'cs-db-2', T3 = 'cs-db-3', T4 = 'cs-db-4', T5 = 'cs-db-5'

export const csDatabaseLessons: Lesson[] = [
  {
    id: 'l-cs-er', topicId: T1, subject: 'cs', title: 'Entity relationship modelling', minutes: 60, mode: 'learn',
    intro: 'Before anyone writes a line of SQL, they model the data: what things the system stores, what it knows about each one, and how they connect. This lesson builds that skill from nothing up to the ER questions on Paper 2.',
    blocks: [
      prior(
        ['What is a database?', 'An organised, persistent collection of related data, usually managed by a database management system (DBMS).'],
        ['In a spreadsheet of tickets, why is typing the customer\'s email on every row a problem?', 'It\'s redundant: changing the email means changing every copy, and copies that are missed make the data inconsistent.'],
        ['Name three "things" a school system would store data about.', 'For example Student, Teacher, Class, Subject, Room.']
      ),
      h('Why model data first?'),
      p('Imagine building a theatre booking system by putting everything in one big spreadsheet: customer name, email, show, date, seat, price, all on one row per ticket. A customer who books 10 tickets has their email typed 10 times. Change their email and you must find all 10 rows. Miss one and the data now contradicts itself.\nA **data model** avoids this by working out the separate *things* the system cares about and how they relate, before any tables are built. AQA calls this **conceptual data modelling**, and the tool is the **entity relationship (ER) model**.'),
      h('Entities and attributes'),
      p('An **entity** is a category of object, person, event or thing of interest to the system, about which data is recorded. In a theatre: *Customer*, *Production*, *Performance*, *Seat*, *Booking*.\nAn **attribute** is a property or characteristic of an entity: a Customer has a CustomerID, FirstName, Surname, Email.\nOne particular customer (say, customer 1042, Ava Patel) is an **instance** of the Customer entity. In a table, each instance becomes one row.'),
      tip('Entities are nouns, and singular: *Customer*, not *Customers*. If you find yourself naming something like "BookingDetailsInfo", you have probably merged two entities.'),
      p('Each entity needs an attribute (or combination of attributes) that is unique for every instance. That is its **entity identifier**, which becomes the **primary key** once it is a table.'),
      h('Entity descriptions'),
      p('AQA uses a compact text notation called an **entity description**. Write the entity name, then its attributes in brackets, and underline the identifier. On screen we mark the key with an underscore-style label instead:'),
      code(`Customer (CustomerID, FirstName, Surname, Email)
Production (ProductionID, Title, Genre, RunningTime)
Performance (PerformanceID, ProductionID, PerfDate, StartTime)`, 'Entity descriptions · key attribute first (underline it on paper)'),
      notation('On paper, **underline** the entity identifier. Some textbooks also mark foreign keys with an asterisk or italics. AQA accepts any clear method, so say which you are using (for example, "keys underlined, foreign keys marked *").'),
      p('Notice that Performance contains **ProductionID**. That attribute is how a performance "points to" the production it belongs to. It is a **foreign key**, which you will meet properly in the next lesson.'),
      tryIt(mcq('ldb-er-1', T1, 1, 'Which of these is the best choice of entity identifier for a Student entity?', ['StudentID', 'Surname', 'DateOfBirth', 'FormGroup'], 'Only an ID is guaranteed unique. Two students can share a surname, a birthday or a form group.')),
      h('Relationships and their degree'),
      p('A **relationship** is an association between two entities. The **degree** of a relationship says how many instances of one entity can be linked to instances of the other. There are three:'),
      table(['Degree', 'Meaning', 'Example'], [
        ['One-to-one (1:1)', 'Each A is linked to at most one B, and each B to at most one A', 'Each Country has one CapitalCity'],
        ['One-to-many (1:M)', 'One A can be linked to many B, but each B to only one A', 'One Production has many Performances'],
        ['Many-to-many (M:M)', 'One A can be linked to many B, and one B to many A', 'A Student studies many Subjects; a Subject has many Students']
      ]),
      p('To decide the degree, ask the question **both ways round**. "Can one production have many performances?" Yes. "Can one performance belong to many productions?" No. So it is one-to-many, with the *many* end at Performance.'),
      h('Drawing ER diagrams'),
      p('An **ER diagram** shows each entity as a rectangle and each relationship as a line. The *many* end is shown with a **crow\'s foot** (the line splits into three prongs). AQA accepts either crow\'s feet or simple arrows, as long as it is clear.'),
      code(`┌────────────┐          ┌─────────────┐
│ Production │──────────<│ Performance │
└────────────┘          └─────────────┘
     one                       many`, 'One production has many performances (the < is the crow\'s foot)'),
      diagram(erTheatre, 'The full theatre ER diagram. Every line is one-to-many; the crow\'s foot always touches the entity there are many of. Booking sits between Customer, Seat and Performance because it is the event that links them.'),
      ex('Worked example 1: reading a scenario',
        'A gym records members and the classes they attend. Each class is run by exactly one instructor; an instructor can run many classes. A member can attend many classes and each class has many members. Identify the entities and the degree of each relationship.',
        ['Underline the nouns that the system stores data about: **Member**, **Class**, **Instructor**.',
          'Instructor and Class: one instructor runs many classes, and each class has one instructor. That is **one-to-many** (Instructor 1 : M Class).',
          'Member and Class: a member attends many classes, and a class has many members. Ask both ways round: both answers are "many", so it is **many-to-many**.',
          'Note that a many-to-many relationship cannot be built directly as tables. We will fix that next.'],
        'Entities: Member, Class, Instructor. Instructor–Class is 1:M. Member–Class is M:M.'),
      tryIt(mcq('ldb-er-2', T1, 2, 'In a hospital, each Patient is assigned to one Ward, and each Ward holds many Patients. What is the degree of the Ward–Patient relationship?', ['One-to-many', 'Many-to-many', 'One-to-one', 'Many-to-one from Ward to Patient'], 'One ward, many patients; each patient in exactly one ward. The many end is Patient.')),
      exercise('Exercise A · Entities and degrees', [
        q('State the degree of each relationship, and say which entity is at the "many" end where there is one.', ['Many-to-many', 'One-to-one', 'One-to-many; Employee is the many end', 'One-to-many; Player is the many end', 'Many-to-many'],
          ['Author and Book (a book can have several authors)', 'Person and current Passport', 'Department and Employee (each employee works in one department)', 'Team and Player (a player is in one team at a time)', 'Doctor and Patient, where any patient can see any doctor']),
        q('A vet surgery records owners (name, phone number), their pets (name, species, date of birth) and each visit a pet makes (date, reason, cost).', ['Owner, Pet, Visit', 'Owner 1:M Pet; Pet 1:M Visit', 'Owner (OwnerID, Name, Phone) · Pet (PetID, Name, Species, DOB, OwnerID) · Visit (VisitID, PetID, VisitDate, Reason, Cost)'],
          ['Identify the entities.', 'State the degree of each relationship.', 'Write entity descriptions, choosing a suitable identifier for each and including the attributes needed to link them.']),
        q('Explain why Surname would be a poor entity identifier for a Customer entity.', 'It is not unique (many customers share a surname), and it can change, for example on marriage.'),
        q('Using the theatre ER diagram above, state which entity holds the foreign key for each relationship.', 'Performance holds ProductionID; Booking holds CustomerID, SeatID and PerformanceID. The foreign key is always at the many end.', undefined, 'P')
      ]),

      h('Resolving many-to-many relationships'),
      p('A relational database cannot store a many-to-many relationship directly. Where would you put it? A Member row can\'t hold a list of class IDs (that breaks first normal form, see lesson 3), and the Class row can\'t hold a list of members.\nThe fix is a **link entity** (also called a junction or associative entity). It sits between the two, turning one M:M into **two 1:M relationships**. The link entity usually has a **composite key** made from the keys of both sides.'),
      code(`Member (MemberID, FirstName, Surname)
Class (ClassID, ClassName, Day, InstructorID)
Attendance (MemberID, ClassID, DateAttended)

Member ──────< Attendance >────── Class`, 'Attendance resolves the many-to-many'),
      diagram(mmResolve, 'Resolving a many-to-many relationship. The link entity Attendance holds a foreign key to each side, and each side now has a one-to-many relationship with it.'),
      p('Each Attendance row says "this member attended this class". One member has many attendance rows; one class has many attendance rows. The link entity is often a real thing with its own attributes, like DateAttended here, or Price on a Booking.'),
      ex('Worked example 2: a theatre booking',
        'In StageSeat-style theatre booking, a Customer can book many Seats at a Performance, and each Seat at a Performance can be booked by different customers on different nights. Produce entity descriptions that remove every many-to-many relationship.',
        ['Identify entities: Customer, Performance, Seat. A seat exists in the theatre layout independent of any performance.',
          'Customer to Seat looks many-to-many: a customer books many seats; a seat is booked by many customers over the run.',
          'The real-world event linking them is a **Booking** (or Ticket). Make it the link entity.',
          'A ticket is for one seat at one performance, bought by one customer. So Booking holds foreign keys to all three.',
          'Choose a key. A seat can only be sold once per performance, so (PerformanceID, SeatID) together are unique. You could use that composite key, or a surrogate BookingID.'],
        'Customer (CustomerID, Name, Email) · Performance (PerformanceID, ProductionID, PerfDate) · Seat (SeatID, Row, Number, Zone) · Booking (PerformanceID, SeatID, CustomerID, PricePaid)'),
      tip('Exam questions often say "the relationship between X and Y is many-to-many; explain how this would be implemented". The marks are for: a new (link) entity, its key being a composite of both foreign keys, and the two new one-to-many relationships.'),
      tryIt(short('ldb-er-3', T1, 2, 'Students can borrow many library Books over time, and each Book can be borrowed by many Students. Write entity descriptions that implement this, identifying the key of each entity.', ['Student entity with StudentID as key', 'Book entity with BookID / ISBN-copy ID as key', 'A link entity (e.g. Loan) is introduced', 'Loan contains StudentID and BookID as foreign keys', 'Loan key is composite (e.g. StudentID, BookID, DateOut) or a LoanID'], 'Student (StudentID, Name), Book (BookID, Title), Loan (StudentID, BookID, DateOut, DateDue). A student may borrow the same book twice, so DateOut is part of the key, or use a LoanID.')),
      exercise('Exercise B · Resolving many-to-many relationships', [
        q('For each many-to-many relationship, name a suitable link entity and write its entity description.', ['Enrolment (StudentID, CourseID, DateEnrolled)', 'Casting (ActorID, ProductionID, RoleName)', 'RecipeIngredient (RecipeID, IngredientID, Quantity)', 'OrderLine (OrderID, ProductID, Quantity)'],
          ['Student and Course', 'Actor and Production', 'Recipe and Ingredient', 'Order and Product']),
        q('Students may retake a course. Explain why Enrolment (StudentID, CourseID) no longer works, and fix it.', 'The same (StudentID, CourseID) pair would appear twice, so it is not unique. Add the year or start date to the key, e.g. Enrolment (StudentID, CourseID, StartDate), or use a surrogate EnrolmentID.', undefined, 'P'),
        q('An airline stores passengers and flights. Each flight uses one aircraft, and an aircraft operates many flights. A passenger can book many flights, and a booking records the seat number and travel class.\nProduce an ER model showing entities, identifiers and the degree of every relationship.', ['Passenger (PassengerID, Name, PassportNo)', 'Flight (FlightID, FlightDate, Origin, Destination, AircraftID)', 'Aircraft (AircraftID, Model, Capacity)', 'Booking (PassengerID, FlightID, SeatNo, TravelClass)', 'Aircraft 1:M Flight; Passenger 1:M Booking; Flight 1:M Booking (Booking resolves the Passenger–Flight many-to-many)'], undefined, 'E')
      ]),
      recap('Recap: the vocabulary in one place', [
        table(['Term', 'Meaning'], [
          ['Entity', 'A thing about which data is stored (becomes a table)'],
          ['Attribute', 'A property of an entity (becomes a field / column)'],
          ['Entity identifier', 'Attribute(s) unique to each instance (becomes the primary key)'],
          ['Relationship', 'An association between two entities'],
          ['Degree', '1:1, 1:M or M:M']
        ])
      ]),
      stretch('Optional participation and why it matters', [
        p('Some exam boards and textbooks also show whether participation is **mandatory** or **optional**: must every Production have at least one Performance? While it is being planned, perhaps not. AQA does not require this notation, but stating such assumptions clearly earns credit in extended answers and in your NEA design section.'),
        p('In your own NEA write-up, an ER diagram plus entity descriptions with keys is exactly what examiners look for in the **Design** section. Include a sentence justifying each relationship\'s degree.')
      ]),
      mistake('Drawing the crow\'s foot at the wrong end. The crow\'s foot goes next to the entity there are **many** of. One Production, many Performances: the foot touches Performance.'),
      exam('A cinema chain wants a database. Each **Cinema** has several **Screens**. **Films** are shown in many screens, and each screen shows many films across the week. Each showing has a date and start time.\nDraw (or describe) an ER model for this scenario, showing entities, keys and the degree of every relationship.', 5, [
        'Cinema 1:M Screen identified',
        'Film–Screen recognised as many-to-many',
        'A link entity such as Showing introduced',
        'Showing has foreign keys ScreenID and FilmID (plus date/time)',
        'Sensible primary key for each entity (e.g. CinemaID, ScreenID, FilmID, ShowingID or composite)'
      ], 'Always check every relationship both ways round, and say what you are assuming.')
    ],
    summary: ['An **entity** is a thing of interest; **attributes** describe it', 'Entity descriptions: Entity (Key, Attr, Attr…) with the key underlined', 'Degree is 1:1, 1:M or M:M: ask both ways round', 'Resolve M:M with a **link entity** whose key is usually composite', 'The crow\'s foot sits at the **many** end'],
    checks: [
      mcq('lc-er-1', T1, 1, 'An attribute is…', ['a property of an entity', 'a row of a table', 'a relationship between entities', 'a unique identifier only'], 'Attributes describe entities, e.g. Surname describes a Customer.'),
      mcq('lc-er-2', T1, 2, 'How is a many-to-many relationship implemented in a relational database?', ['Add a link entity, giving two one-to-many relationships', 'Store a list of keys in one field', 'Merge the two entities into one', 'Use a one-to-one relationship instead'], 'A link entity with foreign keys to both sides turns M:M into two 1:M relationships.'),
      mcq('lc-er-3', T1, 2, 'Each Car has exactly one Registration plate and each plate belongs to one car. The degree is…', ['One-to-one', 'One-to-many', 'Many-to-many', 'Many-to-one'], 'One to one, both ways round.')
    ],
    quiz: [
      mcq('lq-er-1', T1, 1, 'Ava Patel\'s row in the Customer table is…', ['an instance of the Customer entity', 'an attribute', 'a relationship', 'an entity description'], 'Each row is one instance (occurrence) of the entity.'),
      mcq('lq-er-2', T1, 1, 'A conceptual data model describes…', ['the data and its relationships, independent of how it will be implemented', 'the SQL that creates the tables', 'the hardware the database runs on', 'the users who are allowed access'], 'It is the design before any implementation decisions.'),
      mcq('lq-er-3', T1, 2, 'Which pair is most likely many-to-many?', ['Students and extra-curricular clubs', 'A car and its chassis number', 'A country and its capital city', 'An order and the customer who placed it'], 'A student joins many clubs and a club has many students.'),
      mcq('lq-er-4', T1, 2, 'Hotel guests make reservations for rooms; a guest can reserve many rooms over time and a room is reserved by many guests. The link entity is…', ['Reservation', 'Hotel', 'Guest', 'RoomType'], 'Reservation holds GuestID and RoomID and turns the M:M into two 1:M relationships.'),
      short('lq-er-5', T1, 2, 'Explain how to decide the degree of a relationship between two entities A and B.', ['Ask how many B one A can be linked to', 'Ask how many A one B can be linked to', 'Combine the answers: one/one = 1:1, one/many = 1:M, many/many = M:M'], 'Always ask the question both ways round.')
    ]
  },

  {
    id: 'l-cs-relational', topicId: T2, subject: 'cs', title: 'Relational databases and keys', minutes: 50, mode: 'learn',
    intro: 'Here the ER model turns into real tables. You will learn exactly what AQA means by relation, primary key, composite key and foreign key, and how keys hold a database together.',
    blocks: [
      prior(
        ['What is an entity identifier?', 'An attribute (or set of attributes) whose value is unique for every instance of an entity.'],
        ['What is the degree of the Customer–Booking relationship?', 'One-to-many: one customer, many bookings.'],
        ['How is a many-to-many relationship implemented?', 'With a link entity holding the keys of both sides, giving two one-to-many relationships.']
      ),
      h('From entity to relation'),
      p('A **relational database** stores data in **relations**, which you can picture as tables. Each entity in the ER model becomes a relation:\n• Each **row** (a **tuple** or **record**) is one instance of the entity.\n• Each **column** (a **field** or attribute) is one attribute.\nThe relations are linked to each other by shared values, which is where the word "relational" comes from.'),
      table(['CustomerID', 'FirstName', 'Surname', 'Email'], [
        ['C001', 'Ava', 'Patel', 'ava@mail.com'],
        ['C002', 'Leo', 'Brown', 'leo@mail.com'],
        ['C003', 'Ava', 'Smith', 'avas@mail.com']
      ]),
      p('This is the Customer relation. Two customers are called Ava, so FirstName cannot identify a row. CustomerID can.'),
      notation('Relation = table. Tuple = row = record. Attribute = column = field. AQA uses all of these words, often in the same question, so be comfortable swapping between them.'),
      h('Primary keys'),
      p('A **primary key** is an attribute that **uniquely identifies every tuple** in a relation. Its value must be unique and must never be empty (null). Good primary keys are usually meaningless codes, because real-world values (names, emails, phone numbers) can repeat or change.'),
      tryIt(mcq('ldb-rel-1', T2, 1, 'Why is Email a risky choice of primary key for Customer, even though emails are usually unique?', ['People can change their email address, and the key would then have to change everywhere it is used', 'Emails are too long to store', 'Emails cannot be searched', 'SQL does not allow text keys'], 'Keys should be stable. If the key changes, every foreign key referring to it must change too.')),
      h('Composite keys'),
      p('Sometimes no single attribute is unique, but a **combination** is. A **composite key** is a primary key made of two or more attributes. In the theatre Booking relation, a seat can be sold once per performance, so (PerformanceID, SeatID) together are unique:'),
      table(['PerformanceID', 'SeatID', 'CustomerID', 'PricePaid'], [
        ['P10', 'A1', 'C001', '£32.00'],
        ['P10', 'A2', 'C001', '£32.00'],
        ['P11', 'A1', 'C003', '£28.50']
      ]),
      p('Seat A1 appears twice and P10 appears twice, but the *pair* (P10, A1) appears only once.'),
      h('Foreign keys'),
      p('A **foreign key** is an attribute in one relation that is the **primary key of another relation**. It creates the link. In Booking, CustomerID is a foreign key referring to Customer. To find who bought seat A1 for P10, read CustomerID = C001, then look up C001 in Customer.'),
      tip('A foreign key always lives at the **many** end of a one-to-many relationship. One Customer, many Bookings: CustomerID goes into Booking, never a list of BookingIDs into Customer.'),
      diagram(keysLink, 'Each CustomerID in Booking (a foreign key) points at exactly one row of Customer, where CustomerID is the primary key. C001 appears twice in Booking because Ava bought two seats: foreign keys can repeat.'),
      ex('Worked example 1: spotting the keys',
        'Given: Lesson (LessonID, Room, TeacherID, SubjectCode) and Teacher (TeacherID, Name, Department). Identify primary and foreign keys and the relationship they create.',
        ['Teacher: TeacherID identifies each teacher, so it is Teacher\'s **primary key**.',
          'Lesson: LessonID is Lesson\'s **primary key**.',
          'TeacherID also appears in Lesson. It is the primary key of another relation, so in Lesson it is a **foreign key**.',
          'The foreign key is at the Lesson end, so one teacher teaches many lessons: Teacher 1:M Lesson.',
          'SubjectCode is probably a foreign key too, pointing at a Subject relation not shown.'],
        'PKs: Teacher.TeacherID, Lesson.LessonID. FK: Lesson.TeacherID (→ Teacher). Teacher 1:M Lesson.'),
      h('Referential integrity'),
      p('**Referential integrity** means every foreign key value must match an existing primary key value in the relation it refers to (or be null, if that is allowed). A Booking for customer C999 when there is no C999 in Customer would break referential integrity: an "orphan" record.\nA DBMS enforces it by refusing such inserts, and by controlling what happens when a referenced row is deleted: block the delete, or **cascade** it (delete the dependent bookings too).'),
      tryIt(mcq('ldb-rel-2', T2, 2, 'Customer C002 is deleted while Booking still holds rows with CustomerID C002. Which property has been violated?', ['Referential integrity', 'Normalisation', 'Atomicity of attributes', 'Entity identification'], 'The bookings now refer to a customer that doesn\'t exist.')),
      ex('Worked example 2: is it a valid key?',
        'A relation Result (StudentID, PaperCode, Mark, Grade). A student sits many papers, and a paper is sat by many students. Each student sits each paper once. What is the primary key?',
        ['Try StudentID alone: a student has several results, so it repeats. Not unique.',
          'Try PaperCode alone: many students sit the same paper. Not unique.',
          'Try the pair: each student sits each paper once, so (StudentID, PaperCode) never repeats.',
          'Each part is also a foreign key (to Student and to Paper). Result is a link relation.'],
        'Composite key (StudentID, PaperCode); both parts are also foreign keys.'),
      watch('A primary key can never be **null** (empty), because a missing value can\'t identify anything. For a composite key, *every* part must be present.'),
      exercise('Exercise A · Keys', [
        q('For each relation, identify the primary key and any foreign keys.', ['PK ISBN; FK PublisherID', 'PK (MemberID, CopyID, DateOut), composite; FKs MemberID and CopyID', 'PK (FlightNo, FlightDate), composite, because the same flight number runs every day; FK AircraftID', 'PK StudentID; FK TutorID'],
          ['Book (ISBN, Title, PublisherID, Year)', 'Loan (MemberID, CopyID, DateOut, DateReturned): a member can borrow the same copy again later', 'Flight (FlightNo, FlightDate, AircraftID, Gate)', 'Student (StudentID, Name, TutorID)']),
        q('Explain why each would make a poor primary key for Student.', ['Names are not unique', 'Many students share a date of birth', 'Emails can change, and some students may not have one, so it could be null'], ['Name', 'DateOfBirth', 'Email']),
        q('In the Booking table in the diagram, explain why (CustomerID, PerformanceID) could not be used as the primary key.', 'A customer can buy several seats for the same performance (C001 bought A1 and A2 for P10), so that pair repeats.', undefined, 'P'),
        q('A database enforces referential integrity between Booking and Customer.', ['Every CustomerID in Booking must match a CustomerID that exists in Customer (or be null if allowed)', 'Block (restrict) the delete while bookings refer to the customer; or cascade the delete, removing the customer\'s bookings too'], ['Explain what this means.', 'Describe two ways the DBMS could respond when someone tries to delete a customer who has bookings.'], 'E')
      ]),
      stretch('Candidate keys and surrogate keys', [
        p('A **candidate key** is any attribute (or minimal set) that could serve as the primary key. Student might have StudentID and also ExamCandidateNumber; both are candidates, and one is chosen as primary.\nA **surrogate key** is an artificial key added purely to be unique, like an auto-increment BookingID. It avoids long composite keys but loses the built-in rule that "a seat can only be sold once per performance", so that would need a separate UNIQUE constraint. In Django, every model gets an automatic `id` surrogate key unless you say otherwise, which is why your StageSeat models have one.')
      ]),
      mistake('Saying a foreign key "must be unique". It mustn\'t be, in general: many bookings share the same CustomerID. Only primary keys must be unique.'),
      exam('A relation is defined as Booking (BookingID, CustomerID, PerformanceID, SeatID, PricePaid).\n(a) Explain what is meant by a foreign key, using an example from Booking. [2]\n(b) Explain why the database should enforce referential integrity for this relation. [2]', 4, [
        '(a) An attribute in one table that is the primary key of another table',
        '(a) e.g. CustomerID in Booking refers to the primary key of Customer',
        '(b) Every CustomerID / PerformanceID / SeatID in Booking must exist in its own table',
        '(b) Prevents orphaned bookings / inconsistent data, e.g. a booking for a customer who doesn\'t exist'
      ], 'Always give a concrete example from the given relation when asked to "use an example".')
    ],
    summary: ['Relation = table; tuple = row; attribute = column', '**Primary key**: unique, never null', '**Composite key**: two or more attributes that are unique together', '**Foreign key**: the primary key of another relation, placed at the many end', '**Referential integrity**: every foreign key value must exist where it points'],
    checks: [
      mcq('lc-rel-1', T2, 1, 'A primary key made of more than one attribute is a…', ['composite key', 'foreign key', 'secondary key', 'candidate tuple'], 'Composite = made of parts.'),
      mcq('lc-rel-2', T2, 2, 'In Order (OrderID, CustomerID, OrderDate), CustomerID is most likely…', ['a foreign key', 'the primary key', 'a composite key', 'a repeating group'], 'It is the primary key of Customer, placed in Order to link them.'),
      mcq('lc-rel-3', T2, 2, 'Which of these breaks referential integrity?', ['An order whose CustomerID matches no customer', 'Two orders with the same CustomerID', 'A customer with no orders', 'An order with a composite key'], 'Foreign key values must point at real rows.')
    ],
    quiz: [
      mcq('lq-rel-1', T2, 1, 'Which value can a primary key never hold?', ['null', 'a number', 'text', 'a date'], 'A key must always be present to identify the row.'),
      mcq('lq-rel-2', T2, 2, 'A candidate key is…', ['any attribute or minimal set of attributes that could uniquely identify each tuple', 'a foreign key that might become a primary key', 'a key made from every attribute', 'the first column of a table'], 'One candidate is chosen as the primary key.'),
      num('lq-rel-3', T2, 1, 'A relation has 4 attributes and 50 tuples. How many records does it hold?', 50, 0, 'Tuples are records (rows). Attributes are columns.'),
      mcq('lq-rel-4', T2, 2, 'Why can a foreign key value appear many times in a table?', ['Many rows at the many end can refer to the same row at the one end', 'Foreign keys are not checked by the DBMS', 'Because it is a composite key', 'It can\'t: foreign keys must be unique'], 'Many bookings can belong to one customer.'),
      short('lq-rel-5', T2, 2, 'Define a composite key and give an example.', ['A primary key made of two or more attributes', 'that are unique together but not individually', 'e.g. (PerformanceID, SeatID) in Booking'], 'Any correct example from a link relation works.')
    ]
  },

  {
    id: 'l-cs-normalisation', topicId: T3, subject: 'cs', title: 'Normalisation to third normal form', minutes: 70, mode: 'learn',
    intro: 'Normalisation is a step-by-step method for splitting badly designed tables into well designed ones. Examiners love it because it can be tested on any scenario. By the end you will be able to take any flat table to 3NF and justify each step.',
    blocks: [
      prior(
        ['What is a composite key?', 'A primary key made of two or more attributes.'],
        ['In a one-to-many relationship, which table holds the foreign key?', 'The table at the many end.'],
        ['Why is storing the same fact in two places a problem?', 'If one copy is updated and the other isn\'t, the data contradicts itself.']
      ),
      diagram(nfFlow, 'Normalisation is a pipeline. Each step removes one kind of problem, and each normal form includes the rules of the ones before it.'),
      h('The problem normalisation solves'),
      p('Here is a single flat table a box office might start with:'),
      table(['BookingRef', 'CustName', 'CustEmail', 'Show', 'PerfDate', 'Seats'], [
        ['B1', 'Ava Patel', 'ava@mail.com', 'Hamlet', '12/12', 'A1, A2'],
        ['B2', 'Leo Brown', 'leo@mail.com', 'Hamlet', '12/12', 'C4'],
        ['B3', 'Ava Patel', 'ava@mail.com', 'Annie', '14/12', 'D7, D8, D9']
      ]),
      p('It looks fine, but it causes three kinds of **anomaly**:\n• **Update anomaly**: Ava changes her email. It is stored twice; update one row and miss the other and the data is inconsistent.\n• **Insertion anomaly**: you can\'t record a new show until someone books it, because every row needs a BookingRef.\n• **Deletion anomaly**: delete booking B2 and you lose the only record that Leo Brown exists.\nThe cause is **redundancy**: the same fact stored more than once. Normalisation removes it.'),
      h('Functional dependency: the key idea'),
      p('Attribute B is **functionally dependent** on A if knowing A tells you exactly one value of B. Write it A → B.\n• CustEmail → CustName (one email, one name)\n• BookingRef → CustEmail (each booking has one customer)\nNormalisation is really about making every non-key attribute depend on **the key, the whole key, and nothing but the key**. Each normal form fixes one part of that phrase.'),
      h('First normal form (1NF)'),
      p('A relation is in **1NF** if it has a primary key, **every attribute holds a single (atomic) value**, and there are **no repeating groups** of attributes (no Seat1, Seat2, Seat3 columns).\nOur Seats column holds lists like "A1, A2". That breaks 1NF. Fix it by giving each seat its own row, and work out the new key:'),
      table(['BookingRef', 'SeatID', 'CustName', 'CustEmail', 'Show', 'PerfDate'], [
        ['B1', 'A1', 'Ava Patel', 'ava@mail.com', 'Hamlet', '12/12'],
        ['B1', 'A2', 'Ava Patel', 'ava@mail.com', 'Hamlet', '12/12'],
        ['B2', 'C4', 'Leo Brown', 'leo@mail.com', 'Hamlet', '12/12']
      ]),
      p('BookingRef now repeats, so it can\'t be the key alone. The key becomes the composite **(BookingRef, SeatID)**.'),
      tryIt(mcq('ldb-nf-1', T3, 1, 'A Student table has columns Phone1, Phone2, Phone3. Which normal form does this break?', ['First normal form', 'Second normal form', 'Third normal form', 'None: it is fine'], 'Phone1/2/3 is a repeating group. 1NF forbids repeating groups and non-atomic values.')),
      exercise('Exercise A · Anomalies, dependencies and 1NF', [
        q('A college stores: Course (CourseID, CourseName, TeacherName, TeacherRoom, Students), where Students holds a list such as "Ali, Ben, Cara".', ['Students is not atomic: one cell holds a list (a repeating group)', 'If a teacher moves room, every row for that teacher\'s courses must be changed; missing one leaves inconsistent data', 'A new teacher\'s room can\'t be recorded until they teach a course', 'Deleting the only course a teacher teaches also deletes the record of their room'],
          ['Explain why this is not in 1NF.', 'Give an example of an update anomaly.', 'Give an example of an insertion anomaly.', 'Give an example of a deletion anomaly.']),
        q('Student (StudentID, Name, TutorGroup, TutorName). Each tutor group has one tutor. List the functional dependencies.', 'StudentID → Name; StudentID → TutorGroup; TutorGroup → TutorName (so StudentID → TutorName is transitive)'),
        q('Convert to 1NF and state the new key: Order (OrderNo, OrderDate, Item1, Qty1, Item2, Qty2, Item3, Qty3).', 'Give each item its own row: Order (OrderNo, OrderDate, ItemCode, Qty) with composite key (OrderNo, ItemCode).')
      ]),

      h('Second normal form (2NF)'),
      p('A relation is in **2NF** if it is in 1NF **and has no partial dependencies**: no non-key attribute depends on only *part* of a composite key.\nTest each non-key attribute against each part of the key (BookingRef, SeatID):\n• CustName, CustEmail, Show, PerfDate depend on **BookingRef alone**. The seat makes no difference. These are partial dependencies.\n• Nothing depends on the whole pair (if PricePaid varied per seat, it would).\nFix: move the partially dependent attributes into a new relation keyed by the part they depend on.'),
      code(`BookingSeat (BookingRef, SeatID)
Booking (BookingRef, CustName, CustEmail, Show, PerfDate)`, '2NF'),
      tip('If a relation in 1NF has a **single-attribute** primary key, it is automatically in 2NF. There is no "part" of the key to depend on. Say this in the exam to earn the mark quickly.'),
      h('Third normal form (3NF)'),
      p('A relation is in **3NF** if it is in 2NF **and has no transitive (non-key) dependencies**: no non-key attribute depends on another non-key attribute.\nLook at Booking (BookingRef, CustName, CustEmail, Show, PerfDate):\n• CustName depends on CustEmail (a customer\'s details), which depends on BookingRef. That is BookingRef → CustEmail → CustName: **transitive**.\n• Similarly, the show and date describe a performance, not a booking.\nFix: move each group into its own relation, give it a key, and leave a foreign key behind.'),
      code(`Customer (CustomerID, CustName, CustEmail)
Performance (PerformanceID, Show, PerfDate)
Booking (BookingRef, CustomerID, PerformanceID)
BookingSeat (BookingRef, SeatID)`, '3NF: every non-key attribute depends on the key, the whole key and nothing but the key'),
      p('Check the anomalies again. Ava\'s email is now stored once (update fixed). A new performance can be inserted before any booking (insert fixed). Deleting B2 leaves Leo in Customer (delete fixed).'),
      ex('Worked example: a full normalisation',
        'Normalise to 3NF: Order (OrderNo, OrderDate, CustNo, CustName, CustTown, ItemCode, Description, Qty, UnitPrice) where one order can contain several items.',
        ['**UNF to 1NF.** Items repeat within an order, so give each item line its own row. Key becomes (OrderNo, ItemCode).',
          '**Partial dependencies.** OrderDate, CustNo, CustName, CustTown depend on OrderNo only. Description and UnitPrice depend on ItemCode only. Only Qty depends on both.',
          '**2NF.** Split: Order (OrderNo, OrderDate, CustNo, CustName, CustTown) · Item (ItemCode, Description, UnitPrice) · OrderLine (OrderNo, ItemCode, Qty).',
          '**Transitive dependencies.** In Order, CustName and CustTown depend on CustNo, a non-key attribute.',
          '**3NF.** Split again: Customer (CustNo, CustName, CustTown) and Order (OrderNo, OrderDate, CustNo).'],
        'Customer (CustNo, CustName, CustTown) · Order (OrderNo, OrderDate, CustNo) · Item (ItemCode, Description, UnitPrice) · OrderLine (OrderNo, ItemCode, Qty)'),
      tryIt(mcq('ldb-nf-2', T3, 2, 'Relation Enrolment (StudentID, CourseID, StudentName, Grade). Which attribute causes a partial dependency?', ['StudentName', 'Grade', 'CourseID', 'StudentID'], 'StudentName depends on StudentID alone, part of the composite key. Grade depends on both.')),
      tryIt(mcq('ldb-nf-3', T3, 2, 'Relation Employee (EmpID, Name, DeptNo, DeptName). Which normal form is broken and why?', ['3NF: DeptName depends on DeptNo, a non-key attribute', '2NF: DeptName depends on part of the key', '1NF: DeptName is not atomic', 'None'], 'The key is a single attribute so 2NF holds. DeptNo → DeptName is transitive, which breaks 3NF.')),
      exercise('Exercise B · 2NF and 3NF', [
        q('State the highest normal form each relation is in, and justify your answer.', ['3NF: single key, and OrderDate and CustomerID depend only on OrderID', '1NF only: ProductName depends on ProductID alone, part of the composite key (partial dependency)', '2NF only: single key, but OfficeCity depends on OfficeID, a non-key attribute (transitive)', '3NF: Mark depends on the whole key (StudentID, PaperCode)'],
          ['Order (OrderID, CustomerID, OrderDate)', 'OrderLine (OrderID, ProductID, Qty, ProductName)', 'Employee (EmpID, Name, OfficeID, OfficeCity)', 'Result (StudentID, PaperCode, Mark)']),
        q('Normalise to 3NF: Rental (RentalID, MemberID, MemberName, FilmID, FilmTitle, Certificate, DateHired), where each rental is for one film.', 'Member (MemberID, MemberName) · Film (FilmID, FilmTitle, Certificate) · Rental (RentalID, MemberID, FilmID, DateHired). The key is a single attribute so 2NF holds already; the splits remove transitive dependencies.'),
        q('Explain why a fully normalised database can make some queries slower.', 'Data is spread over more tables, so queries need more joins, which take more processing on large tables.', undefined, 'P'),
        q('A promoter stores Gig (GigID, GigDate, VenueID, VenueName, VenueTown, BandID, BandName, Genre). A gig has several bands, and a band plays many gigs. Normalise to 3NF, identifying primary and foreign keys.', ['Key of the flat relation: (GigID, BandID)', 'Gig (GigID, GigDate, VenueID*)', 'Venue (VenueID, VenueName, VenueTown)', 'Band (BandID, BandName, Genre)', 'GigBand (GigID*, BandID*) — composite key, both parts foreign keys'], undefined, 'E')
      ]),
      recap('Recap: the three tests in one table', [
        table(['Normal form', 'Rule', 'Quick test'], [
          ['1NF', 'Atomic values, no repeating groups, has a key', 'Any lists in a cell, or Item1/Item2 columns?'],
          ['2NF', '1NF + no partial dependencies', 'Composite key? Does any attribute need only part of it?'],
          ['3NF', '2NF + no transitive dependencies', 'Does any non-key attribute depend on another non-key attribute?']
        ])
      ]),
      stretch('When designers deliberately break 3NF', [
        p('Fully normalised designs need more **joins** to answer queries, and joins cost time on huge tables. Data warehouses and some web apps **denormalise** on purpose: for example, storing a booking\'s total price even though it could be calculated from the seats. This trades redundancy (and the risk of anomalies) for faster reads. A strong 9-mark answer on database design acknowledges this trade-off.'),
        p('In StageSeat, storing the price paid on each ticket at checkout is a good example. It looks redundant (the price could be recalculated) but it is a historical fact: dynamic pricing means today\'s price may differ. That is a design decision worth explaining in your NEA.')
      ]),
      mistake('Removing a partial dependency but forgetting to leave the key behind. When you split, the attribute you split on must stay in the original relation as a foreign key, or the tables can\'t be joined again.'),
      exam('A club stores data in one relation:\nMembership (MemberID, MemberName, ActivityID, ActivityName, InstructorID, InstructorName, StartDate)\nA member can do many activities; each activity has one instructor.\nNormalise this relation to third normal form. Show the relations you produce, identifying primary and foreign keys.', 6, [
        'Identifies composite key (MemberID, ActivityID) for the original relation',
        'Member (MemberID, MemberName)',
        'Activity (ActivityID, ActivityName, InstructorID)',
        'Instructor (InstructorID, InstructorName) removing the transitive dependency',
        'Link relation e.g. Enrolment (MemberID, ActivityID, StartDate)',
        'Foreign keys correctly identified (InstructorID in Activity; MemberID and ActivityID in Enrolment)'
      ], 'Show your relations in entity description form, mark the keys clearly, and you can earn full marks without explaining each step, unless the question asks you to.')
    ],
    summary: ['Redundancy causes **update, insertion and deletion anomalies**', '**1NF**: atomic values, no repeating groups', '**2NF**: no partial dependencies on part of a composite key', '**3NF**: no transitive dependencies between non-key attributes', '"The key, the whole key, and nothing but the key"'],
    checks: [
      mcq('lc-nf-1', T3, 1, 'Which anomaly happens when deleting one record loses other, unrelated facts?', ['Deletion anomaly', 'Update anomaly', 'Insertion anomaly', 'Referential anomaly'], 'Deleting B2 also deleted the only record of Leo Brown.'),
      mcq('lc-nf-2', T3, 2, 'A relation in 1NF with a single-attribute primary key is…', ['automatically in 2NF', 'automatically in 3NF', 'not in 1NF', 'never in 2NF'], 'Partial dependencies need a composite key to exist.'),
      mcq('lc-nf-3', T3, 3, 'Which phrase describes 3NF?', ['Every non-key attribute depends on the key, the whole key and nothing but the key', 'Every attribute is a key', 'There are no foreign keys', 'Every attribute is atomic'], 'The famous summary of 3NF.')
    ],
    quiz: [
      mcq('lq-nf-1', T3, 1, 'You can\'t record a new show until someone books it. This is…', ['an insertion anomaly', 'an update anomaly', 'a deletion anomaly', 'a partial dependency'], 'Data about one thing can\'t be inserted without data about another.'),
      mcq('lq-nf-2', T3, 2, 'A → B means…', ['each value of A determines exactly one value of B', 'A and B are both keys', 'B determines A', 'A is a foreign key to B'], 'Functional dependency.'),
      mcq('lq-nf-3', T3, 2, 'Which relation is NOT in 2NF?', ['Enrolment (StudentID, CourseID, StudentName)', 'Student (StudentID, StudentName)', 'Course (CourseID, Title)', 'Enrolment (StudentID, CourseID, Grade)'], 'StudentName depends only on StudentID, part of the key.'),
      mcq('lq-nf-4', T3, 2, 'Removing a transitive dependency moves you from…', ['2NF to 3NF', '1NF to 2NF', 'UNF to 1NF', '3NF to 4NF'], 'Transitive = depends on a non-key attribute.'),
      short('lq-nf-5', T3, 3, 'Give two reasons for normalising a database.', ['Removes redundancy, so less storage is wasted', 'Prevents update, insertion and deletion anomalies / keeps data consistent', 'Each fact is stored once, so updates happen in one place'], 'Any two.')
    ]
  },

  {
    id: 'l-cs-sql-deep', topicId: T4, subject: 'cs', title: 'SQL from first query to multi-table joins', minutes: 85, mode: 'learn',
    intro: 'SQL is how you ask a relational database questions and change its data. This lesson builds up one clause at a time on a theatre database, the same shape as your StageSeat data, until you can write the multi-table queries AQA sets on Paper 2.',
    blocks: [
      prior(
        ['What does a foreign key refer to?', 'The primary key of another table.'],
        ['In Booking (BookingID, CustomerID, PerformanceID, SeatID, PricePaid), which attributes are foreign keys?', 'CustomerID and PerformanceID (and SeatID if there is a Seat table).'],
        ['How many tables are needed to find the names of customers who booked "Hamlet"?', 'Four: Customer, Booking, Performance and Production.']
      ),
      h('The database we will query'),
      p('Every example uses these four tables. Keep them in mind as you read.'),
      code(`Customer (CustomerID, FirstName, Surname, Email, Town)
Production (ProductionID, Title, Genre, RunningMins)
Performance (PerformanceID, ProductionID, PerfDate, StartTime)
Booking (BookingID, CustomerID, PerformanceID, SeatID, PricePaid)`, 'Theatre schema'),
      h('Step 1: SELECT and FROM'),
      p('Every query starts by saying **which columns** you want and **which table** they come from.'),
      code(`SELECT Title, Genre
FROM Production;`, 'Two columns from one table'),
      p('`SELECT *` returns every column. It\'s handy for exploring, but in the exam name the columns asked for: "list the title and genre" means exactly those two.'),
      h('Step 2: filtering rows with WHERE'),
      p('WHERE keeps only rows that satisfy a condition. Text values go in quotes; numbers don\'t. Dates are usually written in quotes or with # depending on the system; AQA accepts either if consistent.'),
      code(`SELECT Title
FROM Production
WHERE Genre = 'Musical' AND RunningMins < 150;`, 'Two conditions joined with AND'),
      table(['Operator', 'Meaning', 'Example'], [
        ['=, <>', 'equal, not equal', "Town <> 'Leeds'"],
        ['<, >, <=, >=', 'comparisons', 'PricePaid >= 30'],
        ['AND, OR, NOT', 'combine conditions', "Genre = 'Drama' OR Genre = 'Comedy'"],
        ['BETWEEN … AND …', 'inclusive range', 'PricePaid BETWEEN 20 AND 40'],
        ['LIKE', 'pattern: % = any characters, _ = one character', "Surname LIKE 'Mc%'"],
        ['IN (…)', 'matches any in a list', "Town IN ('York', 'Hull')"]
      ]),
      tryIt(mcq('ldb-sql-1', T4, 1, 'Which query lists the emails of customers who live in York?', ["SELECT Email FROM Customer WHERE Town = 'York';", "SELECT Email WHERE Town = 'York' FROM Customer;", "SELECT * FROM Email WHERE Customer = 'York';", "SELECT Email FROM Customer HAVING Town = York;"], 'Clause order is SELECT, FROM, WHERE, and text values need quotes.')),
      watch('Text and dates go in single quotes: `Genre = \'Musical\'`. Numbers don\'t: `RunningMins < 150`. Missing quotes is the most common lost mark in SQL questions.'),
      h('Step 3: sorting with ORDER BY'),
      code(`SELECT Title, RunningMins
FROM Production
WHERE Genre = 'Drama'
ORDER BY RunningMins DESC, Title ASC;`, 'Longest first; ties broken alphabetically'),
      p('ASC (ascending) is the default. ORDER BY always comes **last** in a SELECT statement.'),
      h('Step 4: querying across tables (joins)'),
      p('Real questions need data from several tables: "list the titles of productions on 12 December" needs Production (title) and Performance (date). You link tables by matching the **foreign key** to the **primary key**.\nThere are two accepted styles. Both give the same answer:'),
      code(`SELECT Production.Title, Performance.StartTime
FROM Production, Performance
WHERE Production.ProductionID = Performance.ProductionID
  AND Performance.PerfDate = '2026-12-12';`, 'Style 1: join condition in WHERE'),
      code(`SELECT Production.Title, Performance.StartTime
FROM Production
INNER JOIN Performance ON Production.ProductionID = Performance.ProductionID
WHERE Performance.PerfDate = '2026-12-12';`, 'Style 2: INNER JOIN … ON'),
      diagram(joinPic, 'A join matches each row of one table with the rows of the other whose foreign key equals its primary key. Rows with no match (Medea) are left out of an inner join.'),
      tip('Prefix columns with the table name (Production.Title) whenever two tables are involved. If a column name appears in both tables (like ProductionID), you **must** prefix it, or the query is ambiguous.'),
      ex('Worked example 1: three tables',
        'Write a query to list the first name and surname of every customer who has a booking for any performance of "Hamlet", in surname order.',
        ['Which tables hold the data? Names are in **Customer**, the title is in **Production**. Neither links directly, so we need to go through **Booking** and **Performance**.',
          'Trace the path of keys: Customer.CustomerID = Booking.CustomerID; Booking.PerformanceID = Performance.PerformanceID; Performance.ProductionID = Production.ProductionID.',
          'Add the filter: Production.Title = \'Hamlet\'.',
          'A customer with 3 tickets would appear 3 times, so use SELECT DISTINCT.',
          'Finish with ORDER BY Customer.Surname.'],
        "SELECT DISTINCT Customer.FirstName, Customer.Surname FROM Customer, Booking, Performance, Production WHERE Customer.CustomerID = Booking.CustomerID AND Booking.PerformanceID = Performance.PerformanceID AND Performance.ProductionID = Production.ProductionID AND Production.Title = 'Hamlet' ORDER BY Customer.Surname;"),
      tryIt(mcq('ldb-sql-2', T4, 2, 'Joining 4 tables in the WHERE style needs at least how many join conditions?', ['3', '4', '2', '1'], 'Each join links two tables; n tables need n − 1 join conditions.')),
      exercise('Exercise A · Single-table queries and joins', [
        q('Using the theatre schema, write SQL to list:', ["SELECT Title FROM Production WHERE Genre = 'Comedy';", "SELECT FirstName, Surname FROM Customer WHERE Town = 'Leeds' OR Town = 'York' ORDER BY Surname;", 'SELECT * FROM Production WHERE RunningMins BETWEEN 90 AND 120;', "SELECT Email FROM Customer WHERE Email LIKE '%@school.org';"],
          ['the titles of all comedies', 'the first name and surname of customers in Leeds or York, in surname order', 'all details of productions lasting from 90 to 120 minutes inclusive', 'the emails ending in @school.org']),
        q("Find and correct the error: SELECT Title FROM Production WHERE Genre = Musical ORDER BY Title DESC;", "Musical is text, so it needs quotes: WHERE Genre = 'Musical'."),
        q('Write a query to list the title and date of every performance that starts at 19:30.', "SELECT Production.Title, Performance.PerfDate FROM Production, Performance WHERE Production.ProductionID = Performance.ProductionID AND Performance.StartTime = '19:30';"),
        q('Write a query to list, without repeats, the surname of every customer who has booked seat A1 for any performance.', "SELECT DISTINCT Customer.Surname FROM Customer, Booking WHERE Customer.CustomerID = Booking.CustomerID AND Booking.SeatID = 'A1';", undefined, 'P')
      ]),

      h('Step 5: changing data'),
      p('Four statements change a database. Learn their exact shapes; examiners mark the keywords.'),
      code(`INSERT INTO Customer (CustomerID, FirstName, Surname, Email, Town)
VALUES ('C104', 'Maya', 'Khan', 'maya@mail.com', 'Leeds');`, 'INSERT a new row'),
      code(`UPDATE Booking
SET PricePaid = PricePaid * 0.9
WHERE PerformanceID = 'P12';`, 'UPDATE: 10% off every ticket for one performance'),
      code(`DELETE FROM Booking
WHERE BookingID = 'B5501';`, 'DELETE specific rows'),
      mistake('Forgetting the WHERE on UPDATE or DELETE. `DELETE FROM Booking;` deletes **every** booking. In an exam, an UPDATE without WHERE when the question says "for performance P12" loses the marks.'),
      h('Step 6: defining a table'),
      p('AQA expects you to write CREATE TABLE with data types and a primary key. Foreign keys can be declared too.'),
      code(`CREATE TABLE Booking (
  BookingID     VARCHAR(8)   NOT NULL,
  CustomerID    VARCHAR(6)   NOT NULL,
  PerformanceID VARCHAR(6)   NOT NULL,
  SeatID        VARCHAR(4)   NOT NULL,
  PricePaid     DECIMAL(6,2),
  PRIMARY KEY (BookingID),
  FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID),
  FOREIGN KEY (PerformanceID) REFERENCES Performance(PerformanceID)
);`, 'CREATE TABLE with keys'),
      table(['Type', 'Use for'], [
        ['INT / INTEGER', 'whole numbers'],
        ['DECIMAL(p,s) / FLOAT / REAL', 'numbers with fractional parts (money: DECIMAL)'],
        ['CHAR(n)', 'fixed-length text, e.g. postcodes'],
        ['VARCHAR(n)', 'variable-length text up to n characters'],
        ['DATE, TIME, DATETIME', 'dates and times'],
        ['BOOLEAN', 'true/false']
      ]),
      tryIt(short('ldb-sql-3', T4, 2, 'Write an SQL statement to change the email of customer C002 to leo.b@mail.com.', ['UPDATE Customer', "SET Email = 'leo.b@mail.com'", "WHERE CustomerID = 'C002'"], "UPDATE Customer SET Email = 'leo.b@mail.com' WHERE CustomerID = 'C002';")),
      exercise('Exercise B · Changing and defining data', [
        q('Write a single SQL statement for each task.', ["INSERT INTO Production (ProductionID, Title, Genre, RunningMins) VALUES ('P20', 'Macbeth', 'Drama', 140);", "UPDATE Production SET RunningMins = RunningMins + 10 WHERE Genre = 'Musical';", 'DELETE FROM Booking WHERE PricePaid < 5;'],
          ['Add production P20, "Macbeth", a 140-minute drama.', 'Add 10 minutes to the running time of every musical.', 'Delete every booking that cost less than £5.']),
        q('Write a CREATE TABLE statement for Performance (PerformanceID, ProductionID, PerfDate, StartTime) with suitable data types, the primary key and the foreign key.', 'CREATE TABLE Performance ( PerformanceID VARCHAR(6) NOT NULL, ProductionID VARCHAR(6) NOT NULL, PerfDate DATE, StartTime TIME, PRIMARY KEY (PerformanceID), FOREIGN KEY (ProductionID) REFERENCES Production(ProductionID) );', undefined, 'E'),
        q('Explain the difference between DELETE FROM Booking; and DROP TABLE Booking;', 'DELETE FROM removes every row but keeps the table and its structure; DROP TABLE removes the table itself.', undefined, 'P'),
        q('(Stretch) Write a query to find the total revenue from all bookings for production P10.', "SELECT SUM(Booking.PricePaid) FROM Booking, Performance WHERE Booking.PerformanceID = Performance.PerformanceID AND Performance.ProductionID = 'P10';", undefined, 'P')
      ]),
      stretch('Aggregate functions and GROUP BY', [
        p('AQA papers sometimes ask for totals or counts. Aggregate functions work over groups of rows: COUNT, SUM, AVG, MIN, MAX. GROUP BY says how to group; HAVING filters groups (WHERE filters rows before grouping).'),
        code(`SELECT Production.Title, COUNT(*) AS TicketsSold, SUM(Booking.PricePaid) AS Revenue
FROM Production, Performance, Booking
WHERE Production.ProductionID = Performance.ProductionID
  AND Performance.PerformanceID = Booking.PerformanceID
GROUP BY Production.Title
HAVING COUNT(*) > 100
ORDER BY Revenue DESC;`, 'Revenue per production, only those selling over 100 tickets'),
        p('This is exactly the kind of query behind an owner dashboard like StageSeat\'s. In Django you would write it with `.annotate(Count(...), Sum(...))`, and the ORM generates this SQL for you.')
      ]),
      exam('Using the theatre schema above, write an SQL query to list the SeatID and PricePaid of every booking for performances on 2026-12-12, with the most expensive first.', 4, [
        'SELECT Booking.SeatID, Booking.PricePaid',
        'FROM Booking, Performance (or INNER JOIN)',
        'Join condition Booking.PerformanceID = Performance.PerformanceID',
        "WHERE Performance.PerfDate = '2026-12-12' … ORDER BY PricePaid DESC"
      ], 'Marks are usually one per clause. A correct join with a wrong ORDER BY still earns most of the marks, so always attempt every clause.')
    ],
    summary: ['SELECT columns FROM tables WHERE conditions ORDER BY columns', 'Join tables by matching **foreign key = primary key** (n tables need n − 1 conditions)', 'INSERT INTO … VALUES; UPDATE … SET … WHERE; DELETE FROM … WHERE', 'CREATE TABLE with data types, PRIMARY KEY and FOREIGN KEY … REFERENCES', 'Never forget WHERE on UPDATE and DELETE'],
    checks: [
      mcq('lc-sql2-1', T4, 1, 'Which clause sorts the results?', ['ORDER BY', 'SORT BY', 'GROUP BY', 'ARRANGE'], 'ORDER BY, with ASC or DESC.'),
      mcq('lc-sql2-2', T4, 2, 'What does DELETE FROM Customer; do?', ['Deletes every row in Customer', 'Deletes the Customer table structure', 'Nothing without WHERE', 'Deletes the first row'], 'With no WHERE every row goes (the table structure stays; DROP TABLE removes the table).'),
      mcq('lc-sql2-3', T4, 2, "Which finds surnames starting with 'Mac'?", ["WHERE Surname LIKE 'Mac%'", "WHERE Surname = 'Mac*'", "WHERE Surname LIKE '%Mac'", "WHERE Surname IN 'Mac'"], '% matches any characters after Mac.'),
      num('lc-sql2-4', T4, 2, 'A query joins Customer, Booking, Performance, Production and Venue in WHERE style. How many join conditions are needed?', 4, 0, 'Five tables, so 5 − 1 = 4 join conditions.')
    ],
    quiz: [
      mcq('lq-sql-1', T4, 1, 'What is the correct clause order?', ['SELECT, FROM, WHERE, ORDER BY', 'SELECT, WHERE, FROM, ORDER BY', 'FROM, SELECT, WHERE, ORDER BY', 'SELECT, FROM, ORDER BY, WHERE'], 'ORDER BY always comes last.'),
      mcq('lq-sql-2', T4, 2, "Which condition matches prices from £20 to £40 inclusive?", ['PricePaid BETWEEN 20 AND 40', 'PricePaid IN (20, 40)', "PricePaid LIKE '20%40'", 'PricePaid > 20 AND PricePaid < 40'], 'BETWEEN is inclusive at both ends; the last option excludes 20 and 40.'),
      mcq('lq-sql-3', T4, 2, 'Why must ProductionID be written as Production.ProductionID in a join?', ['It appears in both tables, so the name is ambiguous', 'SQL requires every column to be prefixed', 'It is a primary key', 'It makes the query faster'], 'Prefix when the same column name exists in more than one table.'),
      mcq('lq-sql-4', T4, 1, 'Which statement adds a new row?', ['INSERT INTO', 'UPDATE', 'ADD ROW', 'CREATE'], 'INSERT INTO table (columns) VALUES (values).'),
      short('lq-sql-5', T4, 2, 'Write SQL to set the genre of production P12 to Comedy.', ['UPDATE Production', "SET Genre = 'Comedy'", "WHERE ProductionID = 'P12'"], "UPDATE Production SET Genre = 'Comedy' WHERE ProductionID = 'P12';")
    ]
  },

  {
    id: 'l-cs-clientserver', topicId: T5, subject: 'cs', title: 'Client–server databases and concurrent access', minutes: 45, mode: 'learn',
    intro: 'When many users hit one database at once, as with 200 people buying tickets the moment a show goes on sale, updates can collide. This lesson explains the lost update problem and the four techniques AQA names for preventing it.',
    blocks: [
      prior(
        ['What is a server?', 'A computer (or program) that provides a service or resource to other computers, the clients, over a network.'],
        ['What does a DBMS do?', 'It manages the database: stores and retrieves data, enforces rules like keys and integrity, controls access and handles backup and recovery.']
      ),
      h('Client–server databases'),
      p('In a **client–server database**, the data lives on one central **server** running a database management system (DBMS). Many **clients** (apps, websites, tills) send requests and the server processes them. Benefits: one consistent copy of the data, central security and backup, and the server does the heavy processing.\nThe catch: many clients may try to change **the same record at the same moment**. This is **concurrent access**.'),
      h('The lost update problem'),
      p('Two box office staff both sell the last two seats in Row A for the same performance. The record holds SeatsLeft = 2.'),
      table(['Time', 'Client 1', 'Client 2', 'SeatsLeft in database'], [
        ['t1', 'Reads SeatsLeft (2)', '', '2'],
        ['t2', '', 'Reads SeatsLeft (2)', '2'],
        ['t3', 'Sells 2, writes 0', '', '0'],
        ['t4', '', 'Sells 1, writes 1', '1  ✗']
      ]),
      p('Client 2 worked from a stale value and **overwrote** Client 1\'s update. Three seats have been sold from two, and the database says one is left. Client 1\'s update has been **lost**.'),
      tryIt(mcq('ldb-cs-1', T5, 1, 'What causes a lost update?', ['Two transactions read the same value, then both write, so the second overwrites the first', 'A network failure during a write', 'A record being deleted by mistake', 'A query without a WHERE clause'], 'Each transaction uses a value the other is about to change.')),
      h('Technique 1: record locks'),
      diagram(lockPic, 'While Client 1 is updating seat A1, the record is locked. Client 2 has to wait for that one record; Client 3, working on other records, is not held up.'),
      p('When a client starts to change a record, the DBMS **locks** it. Other clients can\'t change it (and may not even read it) until the lock is released. Client 2 would wait at t2, then read the correct value 0 and be told the seats are gone.\nDownside: **deadlock**. Client 1 locks record X and waits for Y; Client 2 locks Y and waits for X. Neither can continue. The DBMS must detect this and abort one transaction.'),
      h('Technique 2: serialisation'),
      p('**Serialisation** ensures that transactions do not overlap in time: the effect is as if they had run one after another (serially). Locks are one way to achieve it; timestamp ordering is another.'),
      h('Technique 3: timestamp ordering'),
      p('Every transaction gets a **timestamp** when it starts, and every record stores the timestamps of the last transaction to **read** it and to **write** it. Before a transaction acts on a record, the DBMS compares timestamps. If a younger transaction has already read or written the record in a conflicting way, the older transaction is aborted and restarted, so conflicting operations always happen in timestamp order.'),
      h('Technique 4: commitment ordering'),
      p('**Commitment ordering** is a serialisation technique that orders transactions by **when they commit**, based on their dependencies on each other. A transaction that depends on another can\'t commit before it. It avoids deadlock by blocking or aborting transactions so that the commit order is safe.'),
      ex('Worked example: which technique?',
        'StageSeat holds a seat for 15 minutes while a customer pays, and no one else can book it during that time. Which concurrency technique does this most resemble, and what problem could it still cause?',
        ['A hold stops other users from changing the seat record while one user completes a transaction. That is the idea of a **record lock**.',
          'Unlike a database lock, it is time-limited, so a customer who abandons checkout doesn\'t block the seat forever.',
          'Problems: if two holds each need a seat the other holds (e.g. a group booking split across two sessions) you get a deadlock-like stall, and seats can look unavailable when nobody is actually buying.'],
        'Like a record lock with a timeout; can cause blocking or deadlock-style waits.'),
      tryIt(mcq('ldb-cs-2', T5, 2, 'Which technique gives each transaction a start time and aborts transactions that would act out of that order?', ['Timestamp ordering', 'Record locking', 'Commitment ordering', 'Normalisation'], 'Timestamps decide the order in which conflicting operations may happen.')),
      exercise('Exercise · Concurrent access', [
        q('A joint bank account holds £100. Two people withdraw £30 and £50 at the same moment from different cash machines.', ['Both transactions read £100. One writes £70 and the other writes £50, so the final balance is £70 or £50 instead of £20: one withdrawal has been lost', 'The first transaction locks the account record; the second must wait until the first has written £70 and released the lock, then reads £70 and writes £20'],
          ['Explain how a lost update could leave the wrong balance.', 'Explain how record locking prevents this.']),
        q('Describe the difference between timestamp ordering and commitment ordering.', 'Timestamp ordering gives each transaction a start timestamp and only lets conflicting operations on a record happen in timestamp order, aborting a transaction that would break it. Commitment ordering controls the order in which transactions commit, based on their dependencies, so a transaction can\'t commit before one it depends on.'),
        q('Explain why a DBMS that uses record locks needs to detect deadlock, and what it does when it finds one.', 'Deadlocked transactions would wait forever. The DBMS picks one transaction, aborts it (rolls back its changes and releases its locks) so the other can continue, and restarts the aborted one later.', undefined, 'P'),
        q('A ticketing website expects thousands of people to try to buy seats when a tour goes on sale. Discuss the techniques it could use to manage concurrent access to its database. [6]', ['Concurrent updates can cause lost updates, e.g. one seat sold twice', 'Record locks: lock the seat record while one customer buys it; others wait or see it as unavailable', 'Locks risk deadlock; the DBMS must detect it and abort a transaction', 'Serialisation: transactions behave as if run one at a time', 'Timestamp ordering: older/younger transactions are ordered by timestamp, and conflicting ones are aborted and restarted', 'Commitment ordering: commits happen in an order consistent with dependencies, avoiding deadlock'], undefined, 'E')
      ]),
      stretch('Transactions and ACID', [
        p('These techniques exist to guarantee the **ACID** properties of transactions: **Atomicity** (all or nothing), **Consistency** (rules always hold), **Isolation** (concurrent transactions don\'t see each other\'s half-finished work) and **Durability** (committed data survives a crash). Concurrency control is mainly about **Isolation**. Django wraps a block in a transaction with `transaction.atomic()` and can lock rows with `select_for_update()`, which is the real-world version of a record lock.')
      ]),
      mistake('Confusing serialisation (making concurrent transactions behave as if run one at a time) with **serialisation of objects** in programming (converting data to a byte stream). In a databases question, it always means the first.'),
      exam('A concert venue uses a client–server database. Many agents can book seats at the same time.\nExplain how the use of record locks would prevent a seat being sold twice, and describe one problem record locking can cause.', 4, [
        'When an agent begins to book a seat, that seat\'s record is locked',
        'Other agents cannot update (or read) the record until the lock is released',
        'So the second agent sees the updated status (sold) and cannot sell it again',
        'Problem: deadlock, where two transactions each wait for a record the other has locked'
      ], 'Describe the sequence in order: lock, update, release. Then name the problem and say what it means.')
    ],
    summary: ['Client–server: one central DBMS, many clients', '**Lost update**: two transactions read then write, and the second overwrites the first', '**Record locks** stop others changing a record (risk: **deadlock**)', '**Serialisation** makes transactions behave as if run one after another', '**Timestamp ordering** and **commitment ordering** are serialisation techniques'],
    checks: [
      mcq('lc-csv-1', T5, 1, 'What is deadlock?', ['Two transactions each waiting for a record the other has locked', 'A server crashing mid-transaction', 'A locked record being deleted', 'A slow query'], 'Neither can proceed, so the DBMS must abort one.'),
      mcq('lc-csv-2', T5, 2, 'Commitment ordering decides the order in which transactions…', ['commit, based on their dependencies', 'start', 'read records', 'are typed in'], 'Dependent transactions commit after the transactions they depend on.'),
      mcq('lc-csv-3', T5, 1, 'One advantage of a client–server database is…', ['a single consistent copy of the data with central backup and security', 'no network is needed', 'clients never have to wait', 'it cannot suffer lost updates'], 'Central control is the big benefit; concurrency still has to be managed.')
    ],
    quiz: [
      mcq('lq-csv-1', T5, 1, 'Concurrent access means…', ['several clients accessing the same data at the same time', 'one client running two programs', 'a database stored on two servers', 'backing up while users are logged out'], 'It is when lost updates become possible.'),
      mcq('lq-csv-2', T5, 2, 'With timestamp ordering, what happens to a transaction that would act on a record out of timestamp order?', ['It is aborted and restarted', 'It waits for a lock', 'It is committed immediately', 'Its timestamp is changed'], 'Conflicting operations must follow timestamp order.'),
      mcq('lq-csv-3', T5, 2, 'Which problem can record locking cause?', ['Deadlock', 'Lost updates', 'Redundancy', 'Partial dependencies'], 'Locks prevent lost updates but can cause deadlock.'),
      short('lq-csv-4', T5, 2, 'Explain what serialisation means in the context of a database.', ['Concurrent transactions are managed so they do not overlap / interfere', 'The result is the same as if they had run one after another'], 'Locks, timestamp ordering and commitment ordering are ways to achieve it.')
    ]
  }
]
