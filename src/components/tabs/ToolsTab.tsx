import { useState } from 'react'
import { TOOLS, type ToolCategory } from '../../data/tools'

const CATEGORIES: Array<{ key: ToolCategory | 'all'; label: string }> = [
  { key: 'all',          label: 'Wszystkie' },
  { key: 'ai',           label: 'AI' },
  { key: 'prototyping',  label: 'Prototypy' },
  { key: 'code',         label: 'Code' },
  { key: 'analytics',    label: 'Analityka' },
  { key: 'research',     label: 'Research' },
  { key: 'productivity', label: 'Produktywność' },
]

const CATEGORY_BADGES: Record<ToolCategory, string> = {
  ai:           'bg-purple-100 text-purple-800',
  prototyping:  'bg-fuchsia-100 text-fuchsia-800',
  code:         'bg-blue-100 text-blue-800',
  analytics:    'bg-amber-100 text-amber-800',
  research:     'bg-teal-100 text-teal-800',
  productivity: 'bg-gray-100 text-gray-700',
}

export default function ToolsTab() {
  const [filter, setFilter] = useState<ToolCategory | 'all'>('all')
  const visible = filter === 'all' ? TOOLS : TOOLS.filter(t => t.category === filter)

  return (
    <section>
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map(c => {
          const isActive = c.key === filter
          return (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors border ${
                isActive
                  ? 'bg-emerald-600 border-emerald-600 text-white font-semibold'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visible.map(t => (
          <a
            key={t.name}
            href={t.url}
            target="_blank"
            rel="noreferrer"
            className="group bg-white border border-gray-200 rounded-xl p-4 hover:border-emerald-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                {t.name}
              </h3>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${CATEGORY_BADGES[t.category]}`}
              >
                {t.category}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2">{t.desc}</p>
            <div className="text-xs text-gray-400 mt-3">
              Używane w: {t.usedIn.map(w => w.toUpperCase()).join(', ')}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
