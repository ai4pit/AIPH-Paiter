export type ToolCategory = 'prototyping' | 'analytics' | 'ai' | 'research' | 'productivity' | 'code'

export interface Tool {
  name: string
  category: ToolCategory
  usedIn: string[]
  url?: string
  desc: string
}

export const TOOLS: Tool[] = [
  { name:'Lovable',      category:'prototyping', usedIn:['w2','w3'], url:'https://lovable.dev',            desc:'Budowanie działających prototypów aplikacji z AI w godziny' },
  { name:'Claude',       category:'ai',          usedIn:['w1','w2','w3','w4','w5'], url:'https://claude.ai', desc:'Główny model AI — analiza wywiadów, PRD, prompty, skill, Second Brain' },
  { name:'Claude Code',  category:'code',        usedIn:['w3'],      url:'https://claude.ai/code',         desc:'Agentic coding — integracja z projektem, ocena długu technicznego' },
  { name:'Gemini',       category:'ai',          usedIn:['w1'],      url:'https://gemini.google.com',      desc:'Analiza rynku — 15 minut na kompletny landscape' },
  { name:'PostHog',      category:'analytics',   usedIn:['w4'],      url:'https://posthog.com',            desc:'Analityka produktowa, feature flags, A/B testy' },
  { name:'Miro',         category:'productivity',usedIn:['w2'],      url:'https://miro.com',               desc:'Opportunity Solution Tree, warsztaty, mapowanie' },
  { name:'Replit',       category:'code',        usedIn:['w3'],      url:'https://replit.com',             desc:'Budowanie aplikacji z AI na żywo (sesja Igor Pielas)' },
  { name:'v0',           category:'prototyping', usedIn:['w3'],      url:'https://v0.dev',                 desc:'Generowanie UI komponentów z opisu' },
  { name:'Linear',       category:'productivity',usedIn:['w3'],      url:'https://linear.app',             desc:'Task management — skill do codziennego digestu z PostHog + Linear' },
  { name:'Dovetail',     category:'research',    usedIn:['w2'],      url:'https://dovetailapp.com',        desc:'Analiza i tagowanie wywiadów z użytkownikami' },
  { name:'Bolt.new',     category:'prototyping', usedIn:['w3'],      url:'https://bolt.new',               desc:'Alternatywa do Lovable do szybkiego prototypowania' },
  { name:'ChatGPT',      category:'ai',          usedIn:['w1','w2'], url:'https://chat.openai.com',        desc:'Syntetyczny Użytkownik GPT — testowanie hipotez wywiadowych' },
  { name:'OpenCode',     category:'code',        usedIn:['w2','w3'], url:'https://opencode.ai',            desc:'Alternatywa do Claude Code dla skill pipeline' },
]
