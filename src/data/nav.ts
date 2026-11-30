import { BarChart3, BookOpen, Bookmark, Brain, CalendarDays, Drama, FileCode2, FileText, Home, Layers3, PlayCircle, Settings, Target, type LucideIcon } from 'lucide-react'

export interface NavItem { label: string; path: string; icon: LucideIcon }

export const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: Home },
  { label: 'My subjects', path: '/subjects', icon: Layers3 },
  { label: 'Lessons', path: '/lessons', icon: BookOpen },
  { label: 'Videos', path: '/videos', icon: PlayCircle },
  { label: 'AI tutors', path: '/tutors', icon: Brain },
  { label: 'Practice', path: '/practice', icon: Target },
  { label: 'Revision library', path: '/library', icon: Bookmark },
  { label: 'Exam centre', path: '/exams', icon: FileText },
  { label: 'Study planner', path: '/planner', icon: CalendarDays },
  { label: 'Progress', path: '/progress', icon: BarChart3 },
  { label: 'StageSeat NEA', path: '/nea', icon: Drama },
  { label: 'Skeleton program', path: '/skeleton', icon: FileCode2 }
]

export const settingsItem: NavItem = { label: 'Settings', path: '/settings', icon: Settings }
