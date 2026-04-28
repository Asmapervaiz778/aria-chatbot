import { useChatMessages } from '../hooks/useChatMessages'
import { useSendMessage } from '../hooks/useSendMessage'
import { MessageList } from './MessageList'
import { ChatInput } from './ChatInput'
import '../styles/App.css'

function ChatWindow() {
  const { messages, setMessages, status, setStatus } = useChatMessages()
  const { input, setInput, loading, handleSend } = useSendMessage(
    messages,
    setMessages,
    setStatus
  )

  return (
    <div className="app-shell">
      <div className="chat-window">
        <header className="chat-header">
          <div className="chat-header-left">
            <div className="chat-avatar">🤖</div>
            <div>
              <h1>Aria</h1>
              <p>Your friendly shopping assistant ✨</p>
            </div>
          </div>
          <div className={`status ${loading ? 'loading' : ''}`}>
            {status || (loading ? 'Thinking...' : 'Ready to chat')}
          </div>
        </header>

        <MessageList messages={messages} />

        <ChatInput
          input={input}
          loading={loading}
          setInput={setInput}
          handleSend={handleSend}
        />
      </div>
    </div>
  )
}

export default ChatWindow