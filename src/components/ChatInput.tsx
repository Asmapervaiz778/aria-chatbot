interface Props {
  input: string
  loading: boolean
  setInput: (value: string) => void
  handleSend: () => void
}

export function ChatInput({ input, loading, setInput, handleSend }: Props) {
  return (
    <footer className="chat-input-row">
      <textarea
        rows={2}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message... 💬"
        disabled={loading}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
          }
        }}
      />
      <button onClick={handleSend} disabled={loading || !input.trim()}>
        {loading ? '⏳' : '💜 Send'}
      </button>
    </footer>
  )
}