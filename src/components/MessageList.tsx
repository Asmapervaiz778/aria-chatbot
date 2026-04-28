import type { ChatMessage } from '../types/chat'
import { MessageBubble } from './MessageBubble'

interface Props {
  messages: ChatMessage[]
}

export function MessageList({ messages }: Props) {
  return (
    <section className="message-list">
      {messages.length === 0 ? (
        <div className="empty-state">
          <h3>👋 Welcome to Aria</h3>
          <p>Start a conversation by sending your first message below.</p>
        </div>
      ) : (
        messages.map((message, index) => (
          <MessageBubble
            key={`${message.role}-${index}-${message.created_at ?? ''}`}
            message={message}
            index={index}
          />
        ))
      )}
    </section>
  )
}