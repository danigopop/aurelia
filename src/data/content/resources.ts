import type { SubjectId } from '../subjects'

// Links to official and free resources. Aurelia links to the original sites and never copies or redistributes papers.
export interface ResourceLink { label: string; url: string; note: string }

export const officialLinks: Record<SubjectId, ResourceLink[]> = {
  maths: [
    { label: 'Pearson Edexcel 9MA0 qualification page', url: 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html', note: 'Specification, past papers, mark schemes and examiner reports (some need a teacher login).' },
    { label: 'Formula booklet (Mathematical Formulae and Statistical Tables)', url: 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.coursematerials.html', note: 'Find it under Course materials > Teaching and learning materials.' }
  ],
  physics: [
    { label: 'AQA 7408 assessment resources', url: 'https://www.aqa.org.uk/subjects/science/as-and-a-level/physics-7407-7408/assessment-resources', note: 'Official past papers, mark schemes and examiner reports.' },
    { label: 'AQA 7408 specification', url: 'https://www.aqa.org.uk/subjects/science/as-and-a-level/physics-7407-7408/specification-at-a-glance', note: 'Includes the data and formulae booklet.' }
  ],
  cs: [
    { label: 'AQA 7517 assessment resources', url: 'https://www.aqa.org.uk/subjects/computer-science-and-it/as-and-a-level/computer-science-7516-7517/assessment-resources', note: 'Past papers, mark schemes, examiner reports and Paper 1 preliminary material when released.' },
    { label: 'AQA 7517 specification', url: 'https://www.aqa.org.uk/subjects/computer-science-and-it/as-and-a-level/computer-science-7516-7517/specification-at-a-glance', note: 'Full subject content and NEA guidance.' }
  ]
}

export const pmtLinks: Record<SubjectId, ResourceLink[]> = {
  maths: [
    { label: 'PMT · Edexcel A-level Maths revision', url: 'https://www.physicsandmathstutor.com/maths-revision/a-level-edexcel/', note: 'Notes, topic questions and solution banks.' },
    { label: 'PMT · Edexcel A-level Maths papers', url: 'https://www.physicsandmathstutor.com/a-level-maths-papers/edexcel/', note: 'Past papers by paper and series.' }
  ],
  physics: [
    { label: 'PMT · AQA A-level Physics revision', url: 'https://www.physicsandmathstutor.com/physics-revision/a-level-aqa/', note: 'Notes, flashcards, topic questions and practical guides.' },
    { label: 'PMT · AQA A-level Physics papers', url: 'https://www.physicsandmathstutor.com/past-papers/a-level-physics/aqa-paper-1/', note: 'Past papers for Papers 1–3.' }
  ],
  cs: [
    { label: 'PMT · AQA A-level Computer Science revision', url: 'https://www.physicsandmathstutor.com/computer-science-revision/a-level-aqa/', note: 'Notes, definitions and topic questions.' },
    { label: 'PMT · AQA A-level Computer Science papers', url: 'https://www.physicsandmathstutor.com/past-papers/a-level-computer-science/aqa-paper-1/', note: 'Past papers and mark schemes.' }
  ]
}

export const otherLinks: ResourceLink[] = [
  { label: 'Isaac Physics', url: 'https://isaacphysics.org/', note: 'Free problem solving for Physics and Maths.' },
  { label: 'Isaac Computer Science', url: 'https://isaaccomputerscience.org/', note: 'Free AQA-aligned CS topics and questions.' },
  { label: 'Dr Frost Maths', url: 'https://www.drfrost.org/', note: 'Free maths practice with worked explanations.' },
  { label: 'Integral Maths', url: 'https://integralmaths.org/', note: 'MEI resources (school login).' },
  { label: 'Gizmo', url: 'https://gizmo.ai/', note: 'Your existing flashcard decks.' }
]
