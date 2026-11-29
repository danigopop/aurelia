import { Atom, Command, GraduationCap } from 'lucide-react'
import type { SubjectId } from '../data/subjects'

export function SubjectIcon({ id, size = 16 }: { id: SubjectId; size?: number }) {
  if (id === 'maths') return <GraduationCap size={size} />
  if (id === 'physics') return <Atom size={size} />
  return <Command size={size} />
}
