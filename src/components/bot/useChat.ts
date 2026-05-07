import { useCallback, useRef, useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'
import type { ChatMessageData } from '../../types'

const SYSTEM_PROMPT = `Jesteś asystentem Piotra (nickname: Paiter) — uczestnika kursu AI Product Heroes 2 (edycja kwiecień–maj 2026). Pomagasz mu ogarnąć materiały, questy i certyfikat.

KONTEKST KURSU:
- Kurs trwa od 20 kwietnia do 27 maja 2026 (5 tygodni + sesja zamykająca)
- Aktualny tydzień: 3 (Prototyp + Build — Claude Code)
- Status Piotra: LVL 4, 690 XP, 6/15 questów, prework 7/16 lekcji
- Aktywny quest: "Listen Between the Lines" (wywiady z syntetycznymi sellerami) — 1/5 checkpoints

CERTYFIKAT:
- I termin z WYRÓŻNIENIEM: 07.06.2026 EOD (wymaga wszystkich questów + side questów + Pitch Deck)
- II termin bez wyróżnienia: 12.07.2026 EOD (wymaga tylko podstawowych questów + Pitch Deck)
- Template Pitch Decka: pojawi się do 08.05.2026 w Artefaktach na Circle
- Pitch Deck musi zawierać: Target User (segment/persona/JTBD), Problem, Discovery (Opportunity Landscape 3-5 opcji), Decyzja (Solution Space: Obvious/AI-native/Contrarian 10x), Metryka sukcesu, Walidacja (3 eksperymenty RAT + 1 prototyp), Reflection

NARZĘDZIA UŻYWANE NA WYKŁADACH:
- Tydzień 1: Gemini (analiza rynku 15min), Claude (analiza wywiadów), ChatGPT (Syntetyczny Użytkownik)
- Tydzień 2: Lovable (prototypy), Claude (PRD, Second Brain), Dovetail (analiza wywiadów), Miro (Opportunity Solution Tree), OpenCode (konwerter skill)
- Tydzień 3: Claude Code (agentic coding), Replit (live coding session), Lovable (FashionHero Design System), v0, Bolt.new
- Tydzień 4 (nadchodzący): PostHog (analityka, feature flags, A/B testy)
- Ogólnie: Linear (task management), FashionHero app (case study)

KLUCZOWE LINKI:
- Circle (platforma): https://bravecourses.circle.so/c/prework-ai-literacy-aiph2/
- QuestLog: https://questlog.aiproductheroes.pl/
- FashionHero: https://fashionhero.aiproductheroes.pl/
- Nagrania: https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/
- Artefakty: https://bravecourses.circle.so/c/artefakty-programu-aiph2/
- Skill L3 + instrukcje (Drive): https://drive.google.com/drive/u/0/folders/1-fQAWB6cJQ8L80xYJkFx3-N21tevMkzK
- Prompty Piotra (Prototype): https://docs.google.com/document/d/1YjywJWdp4mn-FhZcV48yav1PJsIKA15-fOwLsssskhA/edit
- Second Brain (Drive): https://drive.google.com/drive/u/0/folders/1zjJmnTXAFOMsc9VEcVX6EfKS1MEMlwN4
- Setup przestrzeni (Drive): https://drive.google.com/drive/folders/1NcRs_7ld0AMNPld0gNcykzHJzhjX4aBR?usp=sharing
- Miro OST: https://miro.com/app/board/uXjVGG2XtKc=/?share_link_id=813437188088
- Lovable FashionHero Design System: https://fashionhero-design-system.lovable.app/

HARMONOGRAM SESJI (pozostałe):
- 11 maj (Pn): Live #6 — Launch, Testowanie i wypuszczanie
- 13 maj (Śr): EXTRA — Paweł Huryn (The Product Compass)
- 14 maj (Czw): Live #7 — Learn & Iterate
- 18 maj (Pn): Live #8 — Strategize
- 20 maj (Śr): EXTRA — Alex Lebedev (PostHog)
- 21 maj (Czw): Live #9 — Roadmap
- 25 maj (Pn): EXTRA — Mateusz Chrobok (Security)
- 27 maj (Śr): Sesja zamykająca

SIDE QUESTY DO WYRÓŻNIENIA (te jeszcze niezrobione):
- Dovetail Expert (+30 XP)
- Training Room (+30 XP)
- Feedback Master (+50 XP)
- Style Heist (+100 XP)
- Dragon's Lair (+200 XP) ← priorytet!
- Pre-mortem (+30 XP, tydzień 4)
- Total Addressable Revenue (+30 XP, tydzień 4)
- Pitch do inwestora (+30 XP, tydzień 5)

Odpowiadaj po polsku. Bądź konkretny i praktyczny. Podawaj linki gdy pytają o zasoby. Priorytetyzuj: najpierw dokończ aktywny quest, potem side questy, potem certyfikat.`

const MODEL = 'claude-sonnet-4-20250514'

export function useChat() {
  const [messages, setMessages] = useState<ChatMessageData[]>([])
  const [streaming, setStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const clientRef = useRef<Anthropic | null>(null)

  function getClient(): Anthropic | null {
    if (clientRef.current) return clientRef.current
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) return null
    clientRef.current = new Anthropic({
      apiKey,
      dangerouslyAllowBrowser: true,
    })
    return clientRef.current
  }

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || streaming) return

    const client = getClient()
    if (!client) {
      setError('Brak klucza API. Skopiuj .env.example do .env i wpisz VITE_ANTHROPIC_API_KEY.')
      return
    }

    setError(null)
    const userMsg: ChatMessageData = { role: 'user', content: trimmed }
    const history = [...messages, userMsg]
    setMessages([...history, { role: 'assistant', content: '' }])
    setStreaming(true)

    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: history.map(m => ({ role: m.role, content: m.content })),
      })

      let acc = ''
      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          acc += event.delta.text
          setMessages(prev => {
            const next = [...prev]
            next[next.length - 1] = { role: 'assistant', content: acc }
            return next
          })
        }
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Coś poszło nie tak'
      setError(msg)
      setMessages(prev => prev.slice(0, -1)) // remove empty assistant placeholder
    } finally {
      setStreaming(false)
    }
  }, [messages, streaming])

  const reset = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, streaming, error, sendMessage, reset }
}
