import { findTodayLesson } from '../data/lessons'

export default function AlertToday() {
  const today = findTodayLesson()
  if (!today) return null

  return (
    <div className="bg-rose-600 text-white">
      <div className="max-w-6xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-lg">🔴</span>
          <div>
            <span className="font-semibold mr-2">DZIŚ 19:00 CEST</span>
            {today.sessionLabel && (
              <span className="opacity-80 mr-2">[{today.sessionLabel}]</span>
            )}
            <span className="opacity-90">{today.name}</span>
          </div>
        </div>
        {today.zoomUrl && (
          <a
            href={today.zoomUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-white text-rose-700 font-semibold px-4 py-1.5 rounded-md text-sm hover:bg-rose-50 transition-colors"
          >
            Dołącz na Zoom →
          </a>
        )}
      </div>
    </div>
  )
}
