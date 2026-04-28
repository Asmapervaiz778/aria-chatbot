import type { ChatMessage } from '../types/chat'

export async function sendMessageToGroq(messageHistory: ChatMessage[]): Promise<string> {
  try {
    const groqApiKey = import.meta.env.VITE_GROQ_API_KEY

    if (!groqApiKey) {
      return 'Groq API key not found!'
    }

    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqApiKey}`,
        },
        body: JSON.stringify({
         model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are Aria, a helpful e-commerce assistant for ShopEase. Always respond helpfully and friendly.',
            },
            ...messageHistory.map(msg => ({
              role: msg.role === 'assistant' ? 'assistant' : 'user',
              content: msg.content,
            })),
          ],
        }),
      }
    )

    const data = await response.json()

    if (data.error) {
      return `Error: ${data.error.message}`
    }

    return data?.choices?.[0]?.message?.content || 'No response from AI'

  } catch (error) {
    console.error('Groq API error:', error)
    return 'AI is not responding.'
  }
}