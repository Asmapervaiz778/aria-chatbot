import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { ChatMessage } from '../types/chat'

export function useChatMessages() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    loadChatHistory()
  }, [])

  async function loadChatHistory() {
    setStatus('Loading chat history...')

    const { data, error } = await supabase
      .from('chat_messages')
      .select('id, role, content, user_email, created_at')
      .order('created_at', { ascending: true })

    if (error) {
      console.error(error)
      setStatus('Unable to load chat history.')
      return
    }

    setMessages(data ?? [])
    setStatus('')
  }

  return { messages, setMessages, status, setStatus }
}