import { useProgress } from '../hooks/useProgress'
import { useDaysLeft } from '../hooks/useDaysLeft'

const LVL = 4
const XP_LEVEL_TARGET = 1000
const XP_BASE = 690
const PREWORK = '7/16'
const QUEST_LOG_CARDS = '6/20'

export default function Header() {
  const { totalDone, total, xpDone } = useProgress()
  const { certWithHonors } = useDaysLeft()

  const xp = Math.max(XP_BASE, xpDone)
  const xpPercent = Math.min(100, Math.round((xp / XP_LEVEL_TARGET) * 100))

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            AIPH2 Dashboard <span className="text-emerald-600">·</span>{' '}
            <span className="text-gray-500 font-medium">Paiter</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            AI Product Heroes 2 · edycja kwiecień–maj 2026
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Stat label="LVL" value={String(LVL)} accent="emerald" />
          <Stat label="XP" value={`${xp} / ${XP_LEVEL_TARGET}`} hint={`${xpPercent}%`} />
          <Stat label="Questy" value={`${totalDone} / ${total}`} />
          <Stat label="Prework" value={PREWORK} />
          <Stat label="QuestLog" value={QUEST_LOG_CARDS} />
          <Stat label="Cert (z wyróżn.)" value={`${certWithHonors} dni`} accent="amber" />
        </div>
      </div>
    </header>
  )
}

function Stat({
  label,
  value,
  hint,
  accent,
}: {
  label: string
  value: string
  hint?: string
  accent?: 'emerald' | 'amber'
}) {
  const accentClass =
    accent === 'emerald'
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : accent === 'amber'
        ? 'text-amber-700 bg-amber-50 border-amber-200'
        : 'text-gray-700 bg-gray-50 border-gray-200'
  return (
    <div className={`px-3 py-2 rounded-lg border text-sm ${accentClass}`}>
      <div className="text-[10px] uppercase tracking-wide font-semibold opacity-70">{label}</div>
      <div className="font-semibold leading-tight">
        {value}
        {hint && <span className="ml-1 text-[10px] opacity-60">{hint}</span>}
      </div>
    </div>
  )
}
