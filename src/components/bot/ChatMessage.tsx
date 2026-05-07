import type { ChatMessageData } from '../../types'

interface Props {
  message: ChatMessageData
  streaming?: boolean
}

export default function ChatMessage({ message, streaming }: Props) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${
          isUser
            ? 'bg-emerald-600 text-white rounded-br-sm'
            : 'bg-gray-100 text-gray-900 rounded-bl-sm'
        }`}
      >
        {message.content}
        {streaming && !isUser && (
          <span className="inline-block w-2 h-4 ml-1 bg-gray-400 animate-pulse align-middle" />
        )}
      </div>
    </div>
  )
}
