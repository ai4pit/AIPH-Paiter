import { getLessons, getLessonMaterials, getLessonQuests } from '../data/lessons'
import { WEEK_META, type Quest } from '../data/quests'
import { useProgress } from '../hooks/useProgress'
import type { CourseLink } from '../data/links'

const TAG_STYLES: Record<string, string> = {
  DRIVE:    'bg-yellow-100 text-yellow-800',
  DOCS:     'bg-blue-100 text-blue-800',
  NAGRANIE: 'bg-purple-100 text-purple-800',
  APP:      'bg-emerald-100 text-emerald-800',
  GITHUB:   'bg-gray-200 text-gray-800',
  TOOL:     'bg-pink-100 text-pink-800',
  MIRO:     'bg-amber-100 text-amber-800',
  LOVABLE:  'bg-fuchsia-100 text-fuchsia-800',
  CIRCLE:   'bg-indigo-100 text-indigo-800',
  CALENDAR: 'bg-teal-100 text-teal-800',
  ZOOM:     'bg-rose-100 text-rose-800',
}

const TYPE_BADGES: Record<string, string> = {
  QUEST:        'bg-emerald-100 text-emerald-800',
  LEKCJA:       'bg-blue-100 text-blue-800',
  'SIDE QUEST': 'bg-purple-100 text-purple-800',
  ANKIETA:      'bg-gray-100 text-gray-700',
  'AIPH EXTRA': 'bg-amber-100 text-amber-800',
}

export default function LessonTimeline() {
  const lessons = getLessons()
  const { isDone, toggle } = useProgress()

  let currentWeek: string | null = null

  return (
    <ol className="space-y-0">
      {lessons.map(lesson => {
        const showWeekDivider = lesson.week !== currentWeek
        currentWeek = lesson.week
        const meta = WEEK_META[lesson.week as keyof typeof WEEK_META]
        const status = lesson.today
          ? 'today'
          : lesson.locked
            ? 'locked'
            : isDone(lesson.id)
              ? 'done'
              : 'upcoming'

        return (
          <li key={lesson.id}>
            {showWeekDivider && (
              <div
                className="text-xs font-bold uppercase tracking-wider mt-6 mb-2 px-3 py-1 rounded inline-block"
                style={{ background: meta.bg, color: meta.color }}
              >
                {meta.label} · {meta.theme}
              </div>
            )}
            <LessonNode
              lesson={lesson}
              status={status}
              materials={getLessonMaterials(lesson.id)}
              quests={getLessonQuests(lesson.id)}
              isDone={isDone}
              toggle={toggle}
            />
          </li>
        )
      })}
    </ol>
  )
}

interface LessonNodeProps {
  lesson: Quest
  status: 'today' | 'done' | 'upcoming' | 'locked'
  materials: CourseLink[]
  quests: Quest[]
  isDone: (id: string) => boolean
  toggle: (id: string) => void
}

function LessonNode({ lesson, status, materials, quests, isDone, toggle }: LessonNodeProps) {
  const dotClass =
    status === 'today'
      ? 'bg-rose-500 ring-4 ring-rose-100 animate-pulse'
      : status === 'done'
        ? 'bg-emerald-500'
        : status === 'locked'
          ? 'bg-gray-200'
          : 'bg-gray-300'

  const dotIcon = status === 'today' ? '🔴' : status === 'done' ? '✓' : status === 'locked' ? '🔒' : ''

  const lineClass =
    status === 'today'
      ? 'border-rose-300'
      : status === 'done'
        ? 'border-emerald-200'
        : 'border-gray-200'

  return (
    <div className="flex gap-4 group">
      {/* Pionowa oś + kropka */}
      <div className="flex flex-col items-center pt-2">
        <span
          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0 z-10 ${dotClass}`}
        >
          {dotIcon}
        </span>
        <span className={`flex-1 w-0.5 border-l-2 border-dashed ${lineClass} my-1 min-h-[1rem]`} />
      </div>

      {/* Treść lekcji */}
      <div className="flex-1 min-w-0 pb-6">
        {/* Header */}
        <div
          className={`bg-white border rounded-xl p-4 ${
            status === 'today'
              ? 'border-rose-300 bg-rose-50/50'
              : status === 'locked'
                ? 'border-gray-100 opacity-60'
                : 'border-gray-200'
          }`}
        >
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              {lesson.sessionLabel && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    lesson.type === 'AIPH EXTRA'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {lesson.sessionLabel}
                </span>
              )}
              {lesson.date && (
                <span className="text-xs font-mono text-gray-500">{lesson.date}</span>
              )}
              {status === 'today' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-200 text-rose-900">
                  DZIŚ
                </span>
              )}
            </div>
            <span className="text-sm font-semibold text-emerald-700 flex-shrink-0">
              +{lesson.xp} XP
            </span>
          </div>
          <h3
            className={`mt-1 font-semibold ${
              status === 'done' ? 'text-gray-500' : 'text-gray-900'
            }`}
          >
            {lesson.name}
          </h3>
          {lesson.zoomUrl && status === 'today' && (
            <a
              href={lesson.zoomUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
            >
              Dołącz na Zoom →
            </a>
          )}
        </div>

        {/* Gałęzie: materiały + questy */}
        {(materials.length > 0 || quests.length > 0) && (
          <div className="mt-2 ml-4 border-l-2 border-dashed border-gray-200 pl-4 space-y-3 pt-2">
            {materials.length > 0 && (
              <Branch title="📂 Materiały" count={materials.length}>
                {materials.map((m, i) => (
                  <a
                    key={i}
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link flex items-start gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 hover:border-emerald-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-gray-900">
                          {m.name}
                          {m.starred && <span className="ml-1 text-amber-500">⭐</span>}
                        </span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${TAG_STYLES[m.tag] ?? 'bg-gray-100 text-gray-700'}`}
                        >
                          {m.tag}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{m.desc}</p>
                    </div>
                    <span className="text-gray-400 group-hover/link:text-emerald-600 transition-colors text-sm">
                      →
                    </span>
                  </a>
                ))}
              </Branch>
            )}

            {quests.length > 0 && (
              <Branch title="🎮 Questy" count={quests.length}>
                {quests.map(q => {
                  const done = isDone(q.id)
                  const locked = !!q.locked
                  return (
                    <div
                      key={q.id}
                      className={`flex items-center gap-2 bg-white border rounded-lg px-3 py-2 ${
                        locked
                          ? 'border-gray-100 opacity-60'
                          : q.active
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : 'border-gray-200'
                      }`}
                    >
                      <button
                        onClick={() => !locked && toggle(q.id)}
                        disabled={locked}
                        aria-label={done ? 'Cofnij' : 'Oznacz jako zrobione'}
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          locked
                            ? 'border-gray-300 cursor-not-allowed'
                            : done
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-gray-300 hover:border-emerald-400 cursor-pointer'
                        }`}
                      >
                        {locked ? (
                          <span className="text-[8px]">🔒</span>
                        ) : done ? (
                          <span className="text-[10px] leading-none">✓</span>
                        ) : null}
                      </button>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${TYPE_BADGES[q.type] ?? 'bg-gray-100 text-gray-700'}`}
                      >
                        {q.type}
                      </span>
                      <span
                        className={`flex-1 text-sm ${
                          done ? 'text-gray-400 line-through' : 'text-gray-900'
                        }`}
                      >
                        {q.name}
                        {q.active && (
                          <span className="ml-2 text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900">
                            W TRAKCIE
                          </span>
                        )}
                      </span>
                      <span className="text-xs font-semibold text-emerald-700 flex-shrink-0">
                        +{q.xp} XP
                      </span>
                    </div>
                  )
                })}
              </Branch>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Branch({
  title,
  count,
  children,
}: {
  title: string
  count: number
  children: React.ReactNode
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
        {title} <span className="text-gray-400 font-normal">({count})</span>
      </h4>
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}
