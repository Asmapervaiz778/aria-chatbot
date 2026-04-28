export interface ChatMessage {
  id?: number
  role: 'user' | 'assistant' | 'system'
  content: string
  user_email?: string | null
  created_at?: string
}
