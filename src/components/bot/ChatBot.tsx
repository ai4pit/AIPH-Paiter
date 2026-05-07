import { useEffect, useRef, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useChat } from './useChat'

const SUGGESTED = [
  'Co mam zrobić w aktywnym queście „Listen Between the Lines"?',
  'Jaki jest deadline I terminu certyfikatu i ile mi do niego zostało?',
  'Pokaż mi side questy jakie jeszcze muszę zrobić do wyróżnienia.',
]

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, streaming, error, sendMessage, reset } = useChat()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  function handleSend(e?: React.FormEvent) {
    e?.preventDefault()
    if (!input.trim() || streaming) return
    void sendMessage(input)
    setInput('')
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 font-semibold transition-all hover:scale-105 z-50"
        >
          <span>💬</span>
          <span>Zapytaj asystenta</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-[380px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-3rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden">
          <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <div className="font-semibold">Asystent AIPH2</div>
              <div className="text-xs opacity-80">Powered by Claude Sonnet 4</div>
            </div>
            <div className="flex gap-2">
              {messages.length > 0 && (
                <button
                  onClick={reset}
                  className="text-xs bg-white/15 hover:bg-white/25 px-2 py-1 rounded transition-colors"
                  aria-label="Wyczyść"
                >
                  ↺
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                className="bg-white/15 hover:bg-white/25 w-7 h-7 rounded transition-colors"
                aria-label="Zamknij"
              >
                ✕
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm text-gray-500">
                  Cześć Paiter! Jestem Twoim asystentem AIPH2. Spróbuj:
                </p>
                {SUGGESTED.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => void sendMessage(q)}
                    className="text-left w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <ChatMessage
                key={i}
                message={m}
                streaming={streaming && i === messages.length - 1 && m.role === 'assistant'}
              />
            ))}

            {error && (
              <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2">
                {error}
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="border-t border-gray-200 p-2 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={streaming ? 'Generuję odpowiedź…' : 'Zadaj pytanie…'}
              disabled={streaming}
              className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 disabled:bg-gray-50"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white px-4 rounded-lg text-sm font-semibold transition-colors"
            >
              ↑
            </button>
          </form>
        </div>
      )}
    </>
  )
}
