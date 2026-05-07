# AIPH2 Dashboard — Claude Code Brief

## Cel projektu

Osobisty dashboard dla uczestnika kursu **AI Product Heroes 2** (edycja kwiecień–maj 2026).
Zastępuje rozproszone materiały z trzech platform (Circle.so, QuestLog, CalGet) w jeden spójny panel z wbudowanym AI asystentem.

## Stack

- **Vite + React 18** + **TypeScript**
- **Tailwind CSS v3** (utility-first, bez custom design system)
- **Claude API** (`claude-sonnet-4-20250514`) — wbudowany chatbot
- Deploy: **GitHub Pages** via `gh-pages` package
- State: `localStorage` (brak backendu, brak auth)

## Struktura projektu

```
aiph2-dashboard/
├── CLAUDE.md              ← ten plik
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.example           ← VITE_ANTHROPIC_API_KEY=
├── .gitignore
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   ├── quests.ts      ← wszystkie questy z QuestLog
    │   ├── sessions.ts    ← harmonogram sesji LIVE
    │   ├── links.ts       ← linki Drive/Docs per tydzień
    │   └── tools.ts       ← narzędzia wymienione na wykładach
    ├── components/
    │   ├── Layout.tsx
    │   ├── Header.tsx     ← stats bar: LVL, XP, dni do cert
    │   ├── AlertToday.tsx ← banner dzisiejszej sesji
    │   ├── TabNav.tsx
    │   ├── tabs/
    │   │   ├── LinksTab.tsx    ← linki Drive/Docs/Nagrania per tydzień
    │   │   ├── QuestsTab.tsx   ← QuestLog tracker z checkboxami
    │   │   ├── SessionsTab.tsx ← harmonogram wszystkich sesji LIVE
    │   │   ├── ToolsTab.tsx    ← narzędzia z wykładów
    │   │   └── CertTab.tsx     ← wymagania certyfikatu
    │   └── bot/
    │       ├── ChatBot.tsx     ← floating chat button + panel
    │       ├── ChatMessage.tsx
    │       └── useChat.ts      ← hook do Claude API
    ├── hooks/
    │   ├── useProgress.ts  ← localStorage progress state
    │   └── useDaysLeft.ts
    └── types/
        └── index.ts
```

## Deploy

```bash
npm run deploy
```

URL: `https://ai4pit.github.io/AIPH-Paiter/`

## API key

Skopiuj `.env.example` do `.env` i wklej `VITE_ANTHROPIC_API_KEY=sk-ant-...`.
Klucz NIGDY nie jest commitowany (w `.gitignore`).
