export type QuestType = 'QUEST' | 'LEKCJA' | 'SIDE QUEST' | 'ANKIETA' | 'AIPH EXTRA'

export interface Quest {
  id: string
  week: 'start' | 'w1' | 'w2' | 'w3' | 'w4' | 'w5'
  type: QuestType
  name: string
  date?: string
  xp: number
  defaultDone: boolean
  active?: boolean
  today?: boolean
  locked?: boolean
  /** id LEKCJA/AIPH EXTRA do której ten quest się przypina (puste dla samych lekcji) */
  lessonId?: string
  /** dla LEKCJA/AIPH EXTRA — etykieta sesji LIVE (np. "Live #5a", "EXTRA", "Finał") */
  sessionLabel?: string
  /** dla LEKCJA/AIPH EXTRA — link Zoom jeśli sesja jeszcze przed nami */
  zoomUrl?: string
}

export const QUESTS: Quest[] = [
  // START — przypięte do L1.1 Kickoff
  { id:'q0',   week:'start', type:'QUEST',      name:'First Steps — Onboarding',                                          xp:50,  defaultDone:true,  lessonId:'w1l1' },
  { id:'q0s',  week:'start', type:'SIDE QUEST', name:'Podziel się w socialach, że dołączyłeś do AI Product Heroes',       xp:20,  defaultDone:false, lessonId:'w1l1' },

  // TYDZIEŃ 1 — AI Product Sprint
  { id:'w1a',  week:'w1', type:'ANKIETA',    name:'Ankieta startowa',                                      date:'Pn · 20 kwi',         xp:10,  defaultDone:true,  lessonId:'w1l1' },
  { id:'w1l1', week:'w1', type:'LEKCJA',     name:'Kickoff + Dlaczego tak trudno budować dobre produkty',  date:'Pn · 20 kwi · 19:00', xp:20,  defaultDone:true,  sessionLabel:'Live #1' },
  { id:'w1q1', week:'w1', type:'QUEST',      name:'Digital Twin',                                          date:'Pn · 20 kwi',         xp:50,  defaultDone:true,  lessonId:'w1l1' },
  { id:'w1q2', week:'w1', type:'QUEST',      name:'12 Shots in the Dark',                                  date:'Pn · 20 kwi',         xp:100, defaultDone:true,  lessonId:'w1l1' },
  { id:'w1l2', week:'w1', type:'LEKCJA',     name:'Superhero Formula',                                     date:'Śr · 22 kwi · 19:00', xp:20,  defaultDone:true,  sessionLabel:'Live #2' },
  { id:'w1q3', week:'w1', type:'QUEST',      name:'From Zero to Demo',                                     date:'Śr · 22 kwi',         xp:100, defaultDone:true,  lessonId:'w1l2' },
  { id:'w1s1', week:'w1', type:'SIDE QUEST', name:'Margin Hunters',                                        date:'Śr · 22 kwi',         xp:30,  defaultDone:true,  lessonId:'w1l2' },
  { id:'w1s2', week:'w1', type:'SIDE QUEST', name:'The Road Not Taken',                                    date:'Śr · 22 kwi',         xp:30,  defaultDone:true,  lessonId:'w1l2' },
  { id:'w1e',  week:'w1', type:'AIPH EXTRA', name:'EXTRA Live: Bartek Pucek — Budowanie zespołów w erze AI', date:'Czw · 23 kwi · 19:00', xp:30, defaultDone:true,  sessionLabel:'EXTRA' },
  { id:'w1r',  week:'w1', type:'ANKIETA',    name:'Tydzień 1 — retro',                                     date:'Czw · 23 kwi',        xp:50,  defaultDone:true,  lessonId:'w1e' },

  // TYDZIEŃ 2 — Dane
  { id:'w2l1', week:'w2', type:'LEKCJA',     name:'Analiza ilościowa i jakościowa z AI',              date:'Pn · 27 kwi · 19:00', xp:20,  defaultDone:true,  sessionLabel:'Live #3' },
  { id:'w2q1', week:'w2', type:'QUEST',      name:'Activate Your Super Brain',                        date:'Pn · 27 kwi',         xp:50,  defaultDone:true,  lessonId:'w2l1' },
  { id:'w2q2', week:'w2', type:'QUEST',      name:'Follow the Money',                                 date:'Pn · 27 kwi',         xp:100, defaultDone:true,  lessonId:'w2l1' },
  { id:'w2q3', week:'w2', type:'QUEST',      name:'Listen Between the Lines',                         date:'Pn · 27 kwi',         xp:150, defaultDone:false, active:true,        lessonId:'w2l1' },
  { id:'w2s1', week:'w2', type:'SIDE QUEST', name:'Dovetail Expert',                                  date:'Pn · 27 kwi',         xp:30,  defaultDone:false, lessonId:'w2l1' },
  { id:'w2s2', week:'w2', type:'SIDE QUEST', name:'Training Room',                                    date:'Pn · 27 kwi',         xp:30,  defaultDone:false, lessonId:'w2l1' },
  { id:'w2e',  week:'w2', type:'AIPH EXTRA', name:'EXTRA Live: Design Practice — Abramek & Naplocha', date:'Śr · 29 kwi · 19:00', xp:30,  defaultDone:true,  sessionLabel:'EXTRA' },
  { id:'w2l2', week:'w2', type:'LEKCJA',     name:'Triangulacja i Opportunity Solution Tree',         date:'Czw · 30 kwi · 19:00', xp:20, defaultDone:false, sessionLabel:'Live #4' },
  { id:'w2q4', week:'w2', type:'QUEST',      name:'Recon Mission',                                    date:'Czw · 30 kwi',         xp:100, defaultDone:false, lessonId:'w2l2' },
  { id:'w2q5', week:'w2', type:'QUEST',      name:'Map the Territory',                                date:'Czw · 30 kwi',         xp:150, defaultDone:false, lessonId:'w2l2' },
  { id:'w2a',  week:'w2', type:'ANKIETA',    name:'Ankieta kończąca tydzień 2',                       date:'Czw · 30 kwi',         xp:10,  defaultDone:false, lessonId:'w2l2' },

  // TYDZIEŃ 3 — Prototyp + Build
  { id:'w3l1', week:'w3', type:'LEKCJA',     name:'Prototypowanie z AI',                                           date:'Pn · 4 maj · 19:00',  xp:20,  defaultDone:false, sessionLabel:'Live #5a' },
  { id:'w3q1', week:'w3', type:'QUEST',      name:'Spec Forge',                                                    date:'Pn · 4 maj',           xp:100, defaultDone:false, lessonId:'w3l1' },
  { id:'w3q2', week:'w3', type:'QUEST',      name:'Smoke & Mirrors',                                               date:'Pn · 4 maj',           xp:150, defaultDone:false, lessonId:'w3l1' },
  { id:'w3s1', week:'w3', type:'SIDE QUEST', name:'Feedback Master',                                               date:'Pn · 4 maj',           xp:50,  defaultDone:false, lessonId:'w3l1' },
  { id:'w3s2', week:'w3', type:'SIDE QUEST', name:'Style Heist',                                                   date:'Pn · 4 maj',           xp:100, defaultDone:false, lessonId:'w3l1' },
  { id:'w3e',  week:'w3', type:'AIPH EXTRA', name:'EXTRA Live: Igor Pielas (Activy) — Aplikacje z AI na żywo',     date:'Wt · 5 maj · 19:00',  xp:30,  defaultDone:false, sessionLabel:'EXTRA' },
  { id:'w3l2', week:'w3', type:'LEKCJA',     name:'Claude Code Masterclass z 10xDevs',                            date:'Czw · 7 maj · 19:00', xp:20,  defaultDone:false, today:true, sessionLabel:'Live #5b', zoomUrl:'https://us06web.zoom.us/j/84428508773?pwd=eqQy1iWwbgxzE3bJae1ivf2CuSs86n.1' },
  { id:'w3s3', week:'w3', type:'SIDE QUEST', name:"Dragon's Lair (+200 XP!)",                                      date:'Czw · 7 maj',          xp:200, defaultDone:false, lessonId:'w3l2' },
  { id:'w3r',  week:'w3', type:'ANKIETA',    name:'Tydzień 3 — retro',                                            date:'Czw · 7 maj',          xp:50,  defaultDone:false, locked:true, lessonId:'w3l2' },

  // TYDZIEŃ 4 — Launch + Learn
  { id:'w4l1', week:'w4', type:'LEKCJA',     name:'Data-Driven organizacje i North Star Metric',                     date:'Pn · 11 maj · 19:00', xp:20,  defaultDone:false, locked:true, sessionLabel:'Live #6' },
  { id:'w4q1', week:'w4', type:'QUEST',      name:'Prove It',                                                       date:'Pn · 11 maj',         xp:100, defaultDone:false, locked:true, lessonId:'w4l1' },
  { id:'w4s1', week:'w4', type:'SIDE QUEST', name:'Pre-mortem',                                                     date:'Pn · 11 maj',         xp:30,  defaultDone:false, locked:true, lessonId:'w4l1' },
  { id:'w4s2', week:'w4', type:'SIDE QUEST', name:'Total Addressable Revenue',                                       date:'Pn · 11 maj',         xp:30,  defaultDone:false, locked:true, lessonId:'w4l1' },
  { id:'w4e',  week:'w4', type:'AIPH EXTRA', name:'EXTRA: Paweł Huryn — System z Claude od researchu po publikację', date:'Śr · 13 maj · 19:00', xp:30,  defaultDone:false, locked:true, sessionLabel:'EXTRA' },
  { id:'w4l2', week:'w4', type:'LEKCJA',     name:'A/B Testy i PostHog',                                           date:'Czw · 14 maj · 19:00', xp:20, defaultDone:false, locked:true, sessionLabel:'Live #7' },
  { id:'w4q2', week:'w4', type:'QUEST',      name:'The Full Picture',                                               date:'Czw · 14 maj',         xp:150, defaultDone:false, locked:true, lessonId:'w4l2' },
  { id:'w4r',  week:'w4', type:'ANKIETA',    name:'Tydzień 4 — retro',                                             date:'Czw · 14 maj',         xp:50,  defaultDone:false, locked:true, lessonId:'w4l2' },

  // TYDZIEŃ 5 — Strategize + Roadmap
  { id:'w5l1', week:'w5', type:'LEKCJA',     name:'Budowanie strategii produktowej w dobie AI',            date:'Pn · 18 maj · 19:00', xp:20,  defaultDone:false, locked:true, sessionLabel:'Live #8' },
  { id:'w5q1', week:'w5', type:'QUEST',      name:'Two Fronts, One War',                                   date:'Pn · 18 maj',         xp:100, defaultDone:false, locked:true, lessonId:'w5l1' },
  { id:'w5s1', week:'w5', type:'SIDE QUEST', name:'Pitch do inwestora',                                     date:'Pn · 18 maj',         xp:30,  defaultDone:false, locked:true, lessonId:'w5l1' },
  { id:'w5e1', week:'w5', type:'AIPH EXTRA', name:'EXTRA: Alex Lebedev — PostHog for Product Builders',     date:'Śr · 20 maj · 19:00', xp:30,  defaultDone:false, locked:true, sessionLabel:'EXTRA' },
  { id:'w5l2', week:'w5', type:'LEKCJA',     name:'Roadmapowanie',                                         date:'Czw · 21 maj · 19:00', xp:20, defaultDone:false, locked:true, sessionLabel:'Live #9' },
  { id:'w5q2', week:'w5', type:'QUEST',      name:'Your Pitch',                                             date:'Czw · 21 maj',         xp:200, defaultDone:false, locked:true, lessonId:'w5l2' },
  { id:'w5r',  week:'w5', type:'ANKIETA',    name:'Tydzień 5 — retro (final)',                              date:'Czw · 21 maj',         xp:100, defaultDone:false, locked:true, lessonId:'w5l2' },
  { id:'w5e2', week:'w5', type:'AIPH EXTRA', name:'EXTRA: Mateusz Chrobok — Security w produktach AI',      date:'Pn · 25 maj · 19:00', xp:30,  defaultDone:false, locked:true, sessionLabel:'EXTRA' },
  { id:'w5cl', week:'w5', type:'LEKCJA',     name:'Celebration LIVE — Sesja zamykająca',                    date:'Śr · 27 maj · 19:00', xp:20,  defaultDone:false, locked:true, sessionLabel:'Finał' },
]

export const WEEK_META = {
  start: { label: 'Start',      color: '#5F5E5A', bg: '#F1EFE8', theme: 'Onboarding' },
  w1:    { label: 'Tydzień 1',  color: '#3C3489', bg: '#EEEDFE', theme: 'AI Product Sprint — Kick Off + Superhero Formula' },
  w2:    { label: 'Tydzień 2',  color: '#0C447C', bg: '#E6F1FB', theme: 'Dane — Identify + Decide' },
  w3:    { label: 'Tydzień 3',  color: '#085041', bg: '#E1F5EE', theme: 'Prototyp + Build — Claude Code' },
  w4:    { label: 'Tydzień 4',  color: '#633806', bg: '#FAEEDA', theme: 'Launch + Learn — Testowanie' },
  w5:    { label: 'Tydzień 5',  color: '#712B13', bg: '#FAECE7', theme: 'Strategize + Roadmap' },
} as const

export type WeekKey = keyof typeof WEEK_META
