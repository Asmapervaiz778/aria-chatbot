import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { sendMessageToGroq } from '../lib/groqClient'
import type { ChatMessage } from '../types/chat'

export function useSendMessage(
  messages: ChatMessage[],
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
  setStatus: (status: string) => void
) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSend() {
    const text = input.trim()
    if (!text) return

    setLoading(true)
    setInput('')

    const userMessage: ChatMessage = {
      role: 'user',
      content: text,
      user_email: 'guest',
      created_at: new Date().toISOString(),
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)

    const { error: insertError } = await supabase.from('chat_messages').insert([
      {
        role: userMessage.role,
        content: userMessage.content,
        user_email: userMessage.user_email,
      },
    ])

    if (insertError) {
      console.error(insertError)
      setStatus('Failed to save your message.')
    }

    try {
      const aiContent = await sendMessageToGroq(updatedMessages.slice(-10))

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: aiContent,
        user_email: 'assistant',
        created_at: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      const { error: insertAiError } = await supabase.from('chat_messages').insert([
        {
          role: assistantMessage.role,
          content: assistantMessage.content,
          user_email: assistantMessage.user_email,
        },
      ])

      if (insertAiError) {
        console.error(insertAiError)
        setStatus('Failed to save assistant response.')
      }

    } catch (error) {
      console.error('AI error:', error)
      setStatus('AI is not responding.')
    }

    setLoading(false)
    setStatus('')
  }

  return { input, setInput, loading, handleSend }
}