import type { ChatMessage } from '../types/chat'

interface Props {
  message: ChatMessage
  index: number
}

export function MessageBubble({ message }: Props) {
  return (
    <div
      className={`message-row ${message.role}`}
    >
      <div className="message-avatar">
        {message.role === 'assistant' ? '🤖' : '👤'}
      </div>
      <div className={`message-bubble ${message.role}`}>
        <div className="message-meta">
          {message.role === 'assistant' ? 'Aria' : 'You'}
        </div>
        <p>{message.content}</p>
      </div>
    </div>
  )
}