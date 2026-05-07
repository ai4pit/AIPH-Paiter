import LessonTimeline from '../LessonTimeline'
import { getGeneralLinks } from '../../data/lessons'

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

export default function LinksTab() {
  const general = getGeneralLinks()

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Zasoby ogólne</h2>
        <p className="text-sm text-gray-500 mb-4">
          Niezależne od konkretnej lekcji — używasz cały czas.
        </p>
        <div className="grid sm:grid-cols-2 gap-2">
          {general.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 hover:border-emerald-300 hover:shadow-sm transition-all"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-gray-900">{link.name}</span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${TAG_STYLES[link.tag] ?? 'bg-gray-100 text-gray-700'}`}
                  >
                    {link.tag}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{link.desc}</p>
              </div>
              <span className="text-gray-400 group-hover:text-emerald-600 transition-colors text-sm">
                →
              </span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Materiały po lekcjach</h2>
        <p className="text-sm text-gray-500 mb-6">
          Każda lekcja ma swoje pliki i powiązane questy. Linia czasu chronologicznie od kickoff'u.
        </p>
        <LessonTimeline />
      </div>
    </section>
  )
}
