import LessonTimeline from '../LessonTimeline'
import { getLessons } from '../../data/lessons'
import { useProgress } from '../../hooks/useProgress'

export default function SessionsTab() {
  const lessons = getLessons()
  const { isDone } = useProgress()
  const done = lessons.filter(l => isDone(l.id)).length
  const today = lessons.filter(l => l.today).length
  const upcoming = lessons.length - done - today

  return (
    <section>
      <div className="flex flex-wrap gap-2 items-baseline mb-1">
        <h2 className="text-lg font-semibold text-gray-900">Harmonogram sesji LIVE</h2>
        <span className="text-sm text-gray-500">
          ✓ {done} done · 🔴 {today} dziś · ○ {upcoming} przed nami
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-6">
        Materiały i questy każdej sesji są przypięte tuż pod nią — klikalna lista.
      </p>
      <LessonTimeline />
    </section>
  )
}
