import type { TabKey } from '../types'

const TABS: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'links',    label: 'Linki & Drive',  icon: '📁' },
  { key: 'quests',   label: 'QuestLog',       icon: '🎮' },
  { key: 'sessions', label: 'Sesje LIVE',     icon: '🎥' },
  { key: 'tools',    label: 'Narzędzia',      icon: '🛠️' },
  { key: 'cert',     label: 'Certyfikat',     icon: '🏆' },
]

interface Props {
  active: TabKey
  onChange: (k: TabKey) => void
}

export default function TabNav({ active, onChange }: Props) {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 flex gap-1 overflow-x-auto">
        {TABS.map(t => {
          const isActive = t.key === active
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className={`text-sm px-4 py-3 transition-colors whitespace-nowrap border-b-2 ${
                isActive
                  ? 'border-emerald-600 text-emerald-700 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="mr-1.5">{t.icon}</span>
              {t.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
