import { QUESTS, type Quest } from './quests'
import { LINKS, type CourseLink } from './links'

/** Lekcje = questy typu LEKCJA lub AIPH EXTRA, w kolejności jak w QUESTS (chronologicznie) */
export function getLessons(): Quest[] {
  return QUESTS.filter(q => q.type === 'LEKCJA' || q.type === 'AIPH EXTRA')
}

export function getLessonMaterials(lessonId: string): CourseLink[] {
  return LINKS.filter(l => l.lessonId === lessonId)
}

/** Questy / side questy / ankiety przypięte do danej lekcji (sama lekcja wykluczona) */
export function getLessonQuests(lessonId: string): Quest[] {
  return QUESTS.filter(q => q.lessonId === lessonId)
}

export function getGeneralLinks(): CourseLink[] {
  return LINKS.filter(l => l.general)
}

export function findTodayLesson(): Quest | undefined {
  return getLessons().find(l => l.today)
}
