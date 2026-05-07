import { useMemo, useState } from 'react'
import { QUESTS, WEEK_META, type WeekKey } from '../../data/quests'
import { useProgress } from '../../hooks/useProgress'

const WEEK_ORDER: WeekKey[] = ['start', 'w1', 'w2', 'w3', 'w4', 'w5']

const TYPE_BADGES: Record<string, string> = {
  QUEST:        'bg-emerald-100 text-emerald-800',
  LEKCJA:       'bg-blue-100 text-blue-800',
  'SIDE QUEST': 'bg-purple-100 text-purple-800',
  ANKIETA:      'bg-gray-100 text-gray-700',
  'AIPH EXTRA': 'bg-amber-100 text-amber-800',
}

export default function QuestsTab() {
  const [active, setActive] = useState<WeekKey>('w3')
  const { isDone, toggle } = useProgress()

  const questsByWeek = useMemo(() => {
    return WEEK_ORDER.reduce<Record<WeekKey, typeof QUESTS>>((acc, w) => {
      acc[w] = QUESTS.filter(q => q.week === w)
      return acc
    }, {} as Record<WeekKey, typeof QUESTS>)
  }, [])

  const visible = questsByWeek[active]
  const weekDone = visible.filter(q => isDone(q.id)).length
  const weekTotal = visible.length
  const weekProgress = weekTotal === 0 ? 0 : Math.round((weekDone / weekTotal) * 100)
  const meta = WEEK_META[active]

  return (
    <section>
      <div className="flex flex-wrap gap-2 mb-6">
        {WEEK_ORDER.map(w => {
          const list = questsByWeek[w]
          const done = list.filter(q => isDone(q.id)).length
          const isActive = w === active
          return (
            <button
              key={w}
              onClick={() => setActive(w)}
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors border ${
                isActive
                  ? 'bg-emerald-600 border-emerald-600 text-white font-semibold'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {WEEK_META[w].label}{' '}
              <span className={`text-xs ${isActive ? 'opacity-80' : 'text-gray-400'}`}>
                {done}/{list.length}
              </span>
            </button>
          )
        })}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="font-semibold text-gray-900">
            {meta.label}{' '}
            <span className="text-gray-400 font-normal">— {meta.theme}</span>
          </h3>
          <span className="text-sm text-gray-500">
            {weekDone} / {weekTotal} ({weekProgress}%)
          </span>
        </div>
        <div className="h-2 bg-gray-100 rounded overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: `${weekProgress}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2">
        {visible.map(q => {
          const done = isDone(q.id)
          const locked = !!q.locked
          return (
            <li
              key={q.id}
              className={`bg-white border rounded-xl p-3 flex items-start gap-3 transition-all ${
                locked
                  ? 'border-gray-100 opacity-50'
                  : q.active
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-gray-200'
              }`}
            >
              <button
                onClick={() => !locked && toggle(q.id)}
                disabled={locked}
                aria-label={done ? 'Oznacz jako niezrobione' : 'Oznacz jako zrobione'}
                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  locked
                    ? 'border-gray-300 cursor-not-allowed'
                    : done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-gray-300 hover:border-emerald-400 cursor-pointer'
                }`}
              >
                {locked ? (
                  <span className="text-[10px]">🔒</span>
                ) : done ? (
                  <span className="text-xs leading-none">✓</span>
                ) : null}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${TYPE_BADGES[q.type] ?? 'bg-gray-100 text-gray-700'}`}
                  >
                    {q.type}
                  </span>
                  <span
                    className={`font-medium ${done ? 'text-gray-400 line-through' : 'text-gray-900'}`}
                  >
                    {q.name}
                  </span>
                  {q.active && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-200 text-emerald-900">
                      W TRAKCIE
                    </span>
                  )}
                  {q.today && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-200 text-rose-900">
                      DZIŚ
                    </span>
                  )}
                </div>
                {q.date && <div className="text-xs text-gray-500 mt-0.5">{q.date}</div>}
              </div>
              <div className="text-sm font-semibold text-emerald-700 flex-shrink-0">
                +{q.xp} XP
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
