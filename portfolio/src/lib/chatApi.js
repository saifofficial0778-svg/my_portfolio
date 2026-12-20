

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL

export async function sendChatMessage(question, onChunk) {
  if (!CHAT_API_URL) {
    throw new Error('CHAT_API_NOT_CONFIGURED')
  }

  const response = await fetch(CHAT_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  })

  if (!response.ok) {
    // Rate limit (429) toota hua backend nahi hai — visitor ko bas
    // thoda wait karna hai. Retry-After header se wait time milta hai.
    if (response.status === 429) {
      const retryAfter = Number(response.headers.get('Retry-After'))
      const error = new Error('CHAT_RATE_LIMITED')
      error.retryAfterSeconds = Number.isFinite(retryAfter) ? retryAfter : null
      throw error
    }
    throw new Error(`Chat request failed with status ${response.status}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    onChunk(decoder.decode(value, { stream: true }))
  }
}
