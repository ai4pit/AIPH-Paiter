# AIPH2 Dashboard

## Cel projektu

Osobisty dashboard dla uczestnika kursu **AI Product Heroes 2** (edycja kwiecień–maj 2026).
Zastępuje rozproszone materiały z trzech platform (Circle.so, QuestLog, CalGet) w jeden spójny panel.

## Stack

- **Vite + React 19** + **TypeScript**
- **Tailwind CSS v3** (utility-first)
- **Asystent kursu:** claude.ai Project (zewnętrzny) — używa `course-context.md` jako Knowledge
- **Deploy:** GitHub Pages (gh-pages) lub Vercel — `vite.config.ts` ma `base` warunkowy
- **State:** `localStorage` (brak backendu, brak auth, brak API key)

## Struktura

```
AIPH-Paiter/
├── CLAUDE.md
├── course-context.md      ← knowledge dla claude.ai Project (MUSI być sync z src/data/)
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data/
    │   ├── quests.ts      ← lekcje + questy + side questy + ankiety; jedno źródło prawdy
    │   ├── links.ts       ← płaska lista linków z lessonId / general
    │   ├── lessons.ts     ← helpery: getLessons(), getLessonMaterials(), getLessonQuests()
    │   └── tools.ts       ← narzędzia z wykładów
    ├── components/
    │   ├── Layout.tsx
    │   ├── Header.tsx
    │   ├── AlertToday.tsx
    │   ├── TabNav.tsx
    │   ├── LessonTimeline.tsx  ← timeline z gałęziami (używany w Linki + Sesje)
    │   └── tabs/
    │       ├── LinksTab.tsx
    │       ├── QuestsTab.tsx
    │       ├── SessionsTab.tsx
    │       ├── ToolsTab.tsx
    │       └── CertTab.tsx
    ├── hooks/
    │   ├── useProgress.ts ← localStorage progress (klucz: aiph2-progress-v1)
    │   └── useDaysLeft.ts
    └── types/index.ts
```

## Model danych — kluczowa zasada

`quests.ts` to jedyne źródło prawdy. Każdy element typu `LEKCJA` lub `AIPH EXTRA` JEST lekcją (id = lessonId). Inne typy (`QUEST`, `SIDE QUEST`, `ANKIETA`) wskazują parent lekcję przez pole `lessonId`. Linki w `links.ts` analogicznie — `lessonId` lub flaga `general: true`.

Sesje LIVE są derived z lekcji (filter LEKCJA + AIPH EXTRA, kolejność = kolejność w array). Brak osobnego `sessions.ts`.

## Deploy

```bash
# GitHub Pages
npm run deploy

# Vercel (CLI)
vercel --prod
```

**Vite base path:** automatyczny — `/` na Vercelu (env `VERCEL=1`), `/AIPH-Paiter/` lokalnie i na GH Pages.

## Aktualizacja `course-context.md`

Po każdej zmianie w `src/data/*.ts` zregeneruj `course-context.md` (ręcznie lub przez Claude w sesji). Plik jest Knowledge'm w claude.ai Project — bez aktualnych danych asystent się myli.
