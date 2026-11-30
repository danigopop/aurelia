import { SkeletonPage } from './pages/Skeleton'
import { HashRouter, Navigate, Route, Routes, useSearchParams } from 'react-router-dom'
import { StoreProvider } from './state/store'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { MySubjects } from './pages/MySubjects'
import { SubjectPage } from './pages/SubjectPage'
import { TopicPage } from './pages/TopicPage'
import { SettingsPage } from './pages/Settings'
import { LessonsPage, LessonView } from './pages/Lessons'
import { VideosPage } from './pages/Videos'
import { TutorsPage } from './pages/Tutors'
import { PracticePage } from './pages/Practice'
import { LibraryPage } from './pages/Library'
import { ExamCentrePage } from './pages/ExamCentre'
import { PlannerPage } from './pages/Planner'
import { ProgressPage } from './pages/Progress'
import { NeaPage } from './pages/Nea'
import { NotFound } from './pages/NotFound'

function LearnRedirect() {
  const [p] = useSearchParams()
  return <Navigate replace to={`/lessons${p.get('subject') ? `?subject=${p.get('subject')}` : ''}`} />
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="subjects" element={<MySubjects />} />
            <Route path="subjects/:subjectId" element={<SubjectPage />} />
            <Route path="subjects/:subjectId/topic/:topicId" element={<TopicPage />} />
            <Route path="learn" element={<LearnRedirect />} />
            <Route path="lessons" element={<LessonsPage />} />
            <Route path="lessons/:lessonId" element={<LessonView />} />
            <Route path="videos" element={<VideosPage />} />
            <Route path="tutors" element={<TutorsPage />} />
            <Route path="practice" element={<PracticePage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="exams" element={<ExamCentrePage />} />
            <Route path="planner" element={<PlannerPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="nea" element={<NeaPage />} />
            <Route path="skeleton" element={<SkeletonPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </StoreProvider>
  )
}
