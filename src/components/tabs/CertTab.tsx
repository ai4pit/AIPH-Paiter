import { useDaysLeft } from '../../hooks/useDaysLeft'

interface Requirement {
  name: string
  desc: string
  scope: 'oba' | 'wyróżnienie'
}

const REQUIREMENTS: Requirement[] = [
  { name: 'Target User',
    desc: 'Segment / persona / JTBD — kogo dokładnie obsługujesz',
    scope: 'oba' },
  { name: 'Problem',
    desc: 'Jaki konkretny ból rozwiązujesz, jak go zwalidowano',
    scope: 'oba' },
  { name: 'Discovery — Opportunity Landscape',
    desc: '3–5 opcji rozwiązań z analizą trade-offów',
    scope: 'oba' },
  { name: 'Decyzja — Solution Space',
    desc: 'Obvious / AI-native / Contrarian 10x — wybór i uzasadnienie',
    scope: 'oba' },
  { name: 'Metryka sukcesu',
    desc: 'North Star Metric + leading indicators',
    scope: 'oba' },
  { name: 'Walidacja — 3 eksperymenty RAT',
    desc: 'Ryzyko-Assumption Test, każdy z hipotezą i wynikiem',
    scope: 'oba' },
  { name: 'Walidacja — prototyp',
    desc: 'Działający prototyp w Lovable / Bolt / v0',
    scope: 'oba' },
  { name: 'Reflection',
    desc: 'Czego się nauczyłeś, co byś zrobił inaczej',
    scope: 'oba' },
  { name: 'Wszystkie questy + side questy',
    desc: 'Komplet zadań z QuestLog (wymagane TYLKO do certyfikatu z wyróżnieniem)',
    scope: 'wyróżnienie' },
]

export default function CertTab() {
  const { certWithHonors, certStandard } = useDaysLeft()

  return (
    <section>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <div className="text-xs font-bold text-amber-800 uppercase tracking-wide mb-1">
            I termin · z WYRÓŻNIENIEM
          </div>
          <div className="text-3xl font-bold text-amber-900">07.06.2026</div>
          <div className="text-sm text-amber-700 mt-2">
            <span className="font-semibold">{certWithHonors} dni</span> do deadline EOD
          </div>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
          <div className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
            II termin · standard
          </div>
          <div className="text-3xl font-bold text-gray-900">12.07.2026</div>
          <div className="text-sm text-gray-600 mt-2">
            <span className="font-semibold">{certStandard} dni</span> do deadline EOD
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-sm text-blue-900">
        💡 <span className="font-semibold">Info:</span> Template Pitch Decka pojawi się do{' '}
        <span className="font-semibold">08.05.2026</span> w Artefaktach Programu na Circle.
      </div>

      <h3 className="font-semibold text-gray-900 mb-3">Wymagania Pitch Decka</h3>
      <ul className="space-y-2">
        {REQUIREMENTS.map((r, i) => (
          <li
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3"
          >
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center flex-shrink-0">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-900">{r.name}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    r.scope === 'wyróżnienie'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {r.scope === 'wyróżnienie' ? 'Z WYRÓŻNIENIEM' : 'Oba certyfikaty'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{r.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
