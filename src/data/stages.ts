// Study tools and where they live. (Formerly the development-stage map; every tool is now built.)
export interface FeatureStage { key: string; label: string; path: string; blurb: string }

export const featureStages: Record<string, FeatureStage> = {
  lessons: { key: 'lessons', label: 'Lessons', path: '/lessons', blurb: 'Written lessons with worked examples' },
  videos: { key: 'videos', label: 'Videos', path: '/videos', blurb: 'From your playlists, by spec topic' },
  tutor: { key: 'tutor', label: 'AI tutor', path: '/tutors', blurb: 'Teach, guide, test, mark' },
  notes: { key: 'notes', label: 'Revision library', path: '/library', blurb: 'Cheat sheets and PMT links' },
  flashcards: { key: 'flashcards', label: 'Flashcards', path: '/practice?tab=flashcards&', blurb: 'Spaced repetition' },
  practice: { key: 'practice', label: 'Practice questions', path: '/practice?tab=questions&', blurb: 'Instant marking' },
  diagnostic: { key: 'diagnostic', label: 'Diagnostic quiz', path: '/practice?tab=diagnostic&', blurb: 'Find your starting point' },
  papers: { key: 'papers', label: 'Exam centre', path: '/exams', blurb: 'Papers with Apple Pencil' },
  planner: { key: 'planner', label: 'Study planner', path: '/planner', blurb: 'Your 7-day plan' },
  progress: { key: 'progress', label: 'Progress', path: '/progress', blurb: 'Real results only' }
}
// Build a link that carries a query param whether or not the path already has one.
export const withParam = (path: string, param: string) => (path.endsWith('&') ? `${path}${param}` : `${path}?${param}`)
