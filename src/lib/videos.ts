import { videoLibrary, playlistInfo, type Video } from '../data/videoLibrary'
import { subjectById, topicById, type SubjectId } from '../data/subjects'

export const playlistById = Object.fromEntries(playlistInfo.map(p => [p.id, p]))
export const creatorNames: Record<string, string> = { zz: 'Zeeshan Zamurred', scienceshorts: 'Science Shorts', zphysics: 'ZPhysics', craigndave: "Craig'n'Dave", bicen: 'Bicen Maths' }
export const kindLabels: Record<Video['kind'], string> = { lesson: 'Lesson', 'exam-question': 'Exam question', practice: 'Practice', practical: 'Required practical', overview: 'Overview' }

export const youtubeUrl = (v: Video) => `https://www.youtube.com/watch?v=${v.id}&list=${v.playlists[0]}`
export const thumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`

// Videos for a topic: direct matches first, then videos covering the whole section, then whole-course overviews.
export function videosForTopic(topicId: string, includeOther = false) {
  const lookup = topicById[topicId]
  if (!lookup) return { direct: [] as Video[], section: [] as Video[], course: [] as Video[] }
  const ok = (v: Video) => includeOther || !v.otherOption
  return {
    direct: videoLibrary.filter(v => ok(v) && v.topics.includes(topicId)),
    section: videoLibrary.filter(v => ok(v) && v.subject === lookup.subject.id && !v.topics.includes(topicId) && v.sections?.includes(lookup.section.id)),
    course: videoLibrary.filter(v => ok(v) && v.subject === lookup.subject.id && v.wholeCourse)
  }
}

export function videoCount(subject?: SubjectId) {
  return videoLibrary.filter(v => !v.otherOption && (!subject || v.subject === subject)).length
}

export function videoPlace(v: Video): string {
  const s = subjectById[v.subject]
  if (v.otherOption) return `${v.otherOption} (not your option)`
  if (v.wholeCourse) return `Whole ${s.short} course`
  const t = v.topics[0] ? topicById[v.topics[0]] : undefined
  if (t) return `${t.section.title} · ${t.topic.title}${v.topics.length > 1 ? ` +${v.topics.length - 1}` : ''}`
  const sec = v.sections?.[0] ? s.sections.find(x => x.id === v.sections![0]) : undefined
  return sec ? `${sec.title} (whole section)` : 'General'
}
