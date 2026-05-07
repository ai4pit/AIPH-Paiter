export type ChatRole = 'user' | 'assistant'

export interface ChatMessageData {
  role: ChatRole
  content: string
}

export type TabKey = 'links' | 'quests' | 'sessions' | 'tools' | 'cert'
