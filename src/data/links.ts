export type LinkTag =
  | 'DRIVE'
  | 'DOCS'
  | 'NAGRANIE'
  | 'APP'
  | 'GITHUB'
  | 'TOOL'
  | 'MIRO'
  | 'LOVABLE'
  | 'CIRCLE'
  | 'CALENDAR'
  | 'ZOOM'

export interface CourseLink {
  name: string
  desc: string
  url: string
  tag: LinkTag
  /** id LEKCJA/AIPH EXTRA do której link należy */
  lessonId?: string
  /** zasób ogólny — nie powiązany z żadną konkretną lekcją */
  general?: boolean
  /** wyróżnienie wizualne — kluczowy zasób */
  starred?: boolean
}

export const LINKS: CourseLink[] = [
  // ── Zasoby ogólne ─────────────────────────────────────────────────────────
  { name:'🎮 QuestLog — tracker zadań',        desc:'Loguj się tym samym emailem co Circle! Najpierw stwórz awatar.', url:'https://questlog.aiproductheroes.pl/',                                                                          tag:'APP',      general:true },
  { name:'👗 FashionHero — aplikacja case study', desc:'Główna aplikacja na której wykonujesz wszystkie zadania',     url:'https://fashionhero.aiproductheroes.pl/',                                                                       tag:'APP',      general:true },
  { name:'🐱 GitHub FashionHero',                  desc:'Kod źródłowy projektu FashionHero',                            url:'https://github.com/strzalex/fashionhero',                                                                       tag:'GITHUB',   general:true },
  { name:'📅 Kalendarz sesji LIVE',                desc:'Wszystkie daty — dodaj do kalendarza Google',                  url:'https://calget.com/c/bkcxnu6k',                                                                                  tag:'CALENDAR', general:true },
  { name:'📋 Artefakty Programu — wszystkie zasoby', desc:'Centrum materiałów, skill, instrukcji i linków',             url:'https://bravecourses.circle.so/c/artefakty-programu-aiph2/',                                                     tag:'CIRCLE',   general:true },
  { name:'🚀 AI Prototypes Arena',                 desc:'Wgraj prototyp i zbieraj feedback od uczestników + trenerów',  url:'https://bravecourses.circle.so/c/ai-prototypes-arena-aiph2/',                                                    tag:'CIRCLE',   general:true },
  { name:'🏆 Zasady certyfikacji',                 desc:'Pełne wymagania Pitch Decka — I termin z wyróżnieniem 07.06.2026', url:'https://bravecourses.circle.so/c/twoj-ai-product-heroes-prototype-aiph2/',                                  tag:'CIRCLE',   general:true },
  { name:'🎬 Wszystkie nagrania sesji LIVE',       desc:'11 nagrań, 19h 5min łącznie — 2/11 obejrzane',                  url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', general:true },
  { name:'🎬 Nagranie — jak poruszać się po Circle (6min)', desc:'Orientacja na platformie kursu',                       url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', general:true },

  // ── L1.1 Kickoff (w1l1) ────────────────────────────────────────────────────
  { name:'📁 Folder setup przestrzeni Claude',    desc:'Pliki konfiguracyjne — pobierz i wgraj do Claude',             url:'https://drive.google.com/drive/folders/1NcRs_7ld0AMNPld0gNcykzHJzhjX4aBR?usp=sharing',                          tag:'DRIVE', lessonId:'w1l1', starred:true },
  { name:'📄 Instrukcja konfiguracji środowiska Claude', desc:'Krok po kroku jak skonfigurować przestrzeń pracy',     url:'https://docs.google.com/document/d/1BNwaxrH2GcNQ5gWDQTs17oTWP7BOWrnhTuvxlQTwgyo/edit',                          tag:'DOCS',  lessonId:'w1l1' },
  { name:'📄 Dodatkowy doc startowy (Setup)',     desc:'Drugi dokument konfiguracyjny przestrzeni',                    url:'https://docs.google.com/document/d/1oCouchAIcT15CYwCCykb9M21IYUxYVcWSz1pkSfl9Iw/edit?usp=sharing',              tag:'DOCS',  lessonId:'w1l1' },
  { name:'🎬 Nagranie L1.1 — Kick Off (2h 16min)', desc:'Tydzień 1 [L1.1] — Kick off i dlaczego tak trudno budować produkty', url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                            tag:'NAGRANIE', lessonId:'w1l1' },
  { name:'🎬 Nagranie Case + Setup przestrzeni (43min)', desc:'Jak skonfigurować swoją przestrzeń pracy',             url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w1l1' },

  // ── L1.2 Superhero Formula (w1l2) ─────────────────────────────────────────
  { name:'🎬 Nagranie L1.2 — Superhero Formula (2h 20min)', desc:'Tydzień 1 [L1.2] — Fundamenty / Superhero Formula',  url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w1l2' },

  // ── EXTRA Bartek Pucek (w1e) ──────────────────────────────────────────────
  { name:'🎬 Nagranie EXTRA — Bartek Pucek (2h 15min)', desc:'Budowanie zespołów produktowych w erze AI',              url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w1e' },

  // ── L2.1 Identify (w2l1) ──────────────────────────────────────────────────
  { name:'🎬 Nagranie L2.1 — Identify (2h 24min)', desc:'Tydzień 2 [L2.1] — Rozpoznanie terenu',                       url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w2l1' },
  { name:'📁 Second Brain — folder setup (Drive)', desc:'Pliki do konfiguracji Second Brain w Claude',                 url:'https://drive.google.com/drive/u/0/folders/1zjJmnTXAFOMsc9VEcVX6EfKS1MEMlwN4',                                  tag:'DRIVE',    lessonId:'w2l1', starred:true },
  { name:'📄 Prompt — Syntetyczny Użytkownik (ChatGPT)', desc:'Stwórz własnego Syntetycznego Usera do testowania hipotez', url:'https://docs.google.com/document/d/1fn9g8EnT47JcP-53FIQL-Bid3jVmcDSUBJ6xsZ423mA/edit?usp=drive_link',     tag:'DOCS',     lessonId:'w2l1' },

  // ── EXTRA Design Practice (w2e) ───────────────────────────────────────────
  { name:'🎬 Nagranie EXTRA — Design Practice (1h 39min)', desc:'Minimum Lovable Product — Abramek & Naplocha',         url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w2e' },

  // ── L2.2 Decide / Triangulacja (w2l2) ─────────────────────────────────────
  { name:'🎬 Nagranie L2.2 — Decide (2h 25min)',  desc:'Tydzień 2 [L2.2] — Wybór bitwy',                                url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w2l2' },
  { name:'📁 Skill L2.2 (Decide) + instrukcje',   desc:'Skill do Tygodnia 2 — pobierz i zainstaluj w Claude',           url:'https://drive.google.com/drive/folders/1Slc84NUJ_RQZstC0OFVEPQoWCgSTtuYw?usp=sharing',                          tag:'DRIVE',    lessonId:'w2l2', starred:true },
  { name:'🔧 Konwerter Skill → OpenCode',          desc:'Konwertuj skille Claude do formatu OpenCode',                  url:'https://opencode-skill-converter.lovable.app/',                                                                  tag:'TOOL',     lessonId:'w2l2' },
  { name:'🗺️ Opportunity Solution Tree (Miro)',   desc:"Przykład z Live'a — użyj jako template do swojego projektu",   url:'https://miro.com/app/board/uXjVGG2XtKc=/?share_link_id=813437188088',                                          tag:'MIRO',     lessonId:'w2l2' },

  // ── L3.1 Prototypowanie (w3l1) ────────────────────────────────────────────
  { name:'🎬 Nagranie L3.1 — Prototype (2h 33min)', desc:'Tydzień 3 [L3.1] — Budowanie prototypów z AI',                url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                                  tag:'NAGRANIE', lessonId:'w3l1' },
  { name:'📁 Skill L3.1 (Prototype) + instrukcje', desc:'Skill do Tygodnia 3 — pobierz i zainstaluj w Claude',          url:'https://drive.google.com/drive/u/0/folders/1-fQAWB6cJQ8L80xYJkFx3-N21tevMkzK',                                  tag:'DRIVE',    lessonId:'w3l1', starred:true },
  { name:'📄 Prompty Piotra — Live #4 Prototype',  desc:'Gotowe prompty do budowania prototypów — kluczowy zasób!',     url:'https://docs.google.com/document/d/1YjywJWdp4mn-FhZcV48yav1PJsIKA15-fOwLsssskhA/edit?usp=sharing',              tag:'DOCS',     lessonId:'w3l1', starred:true },
  { name:'📁 Dysk z materiałami — Live #4 Prototype', desc:'Wszystkie materiały z sesji Prototype',                     url:'https://drive.google.com/drive/u/0/folders/1eHi3Y0KpEAqKcaqEbXIxmKSvzeOLa2O1',                                  tag:'DRIVE',    lessonId:'w3l1' },
  { name:'🎨 FashionHero Design System (Lovable)', desc:'Remix Design System do swojego prototypu',                     url:'https://fashionhero-design-system.lovable.app/',                                                                tag:'LOVABLE',  lessonId:'w3l1' },

  // ── EXTRA Igor Pielas (w3e) ───────────────────────────────────────────────
  { name:'🎬 Nagranie EXTRA — Igor Pielas Activy (2h 20min)', desc:'Budowanie aplikacji z AI na żywo + AI system operacyjny firmy', url:'https://bravecourses.circle.so/c/nagrania-sesji-live-aiph-2/',                                       tag:'NAGRANIE', lessonId:'w3e' },

  // ── L3.2 Claude Code Masterclass (w3l2) — DZIŚ ────────────────────────────
  { name:'🔴 Zoom — Claude Code Masterclass (DZIŚ 19:00)', desc:'Przemek Smyredek & Marcin Czerkawski (10xDevs)',        url:'https://us06web.zoom.us/j/84428508773?pwd=eqQy1iWwbgxzE3bJae1ivf2CuSs86n.1',                                  tag:'ZOOM',     lessonId:'w3l2', starred:true },
]
