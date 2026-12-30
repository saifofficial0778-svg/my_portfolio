const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL

// Render ka free server 15 minute khaali rehne par so jata hai aur
// pehla sawal jagane ke chakkar me fail ho jata hai. Isliye site
// khulte hi peeche se /health ping bhej kar server jaga dete hain —
// visitor page padhega, tab tak chatbot taiyaar hoga.
let wakePingSent = false

export function wakeChatBackend() {
  if (!CHAT_API_URL || wakePingSent) return
  wakePingSent = true
  const healthUrl = CHAT_API_URL.replace(/\/chat\/?$/, '/health')
  // Jawab ka intezaar nahi karna, galti bhi chup-chaap nigal jani hai —
  // ye sirf server jagane ke liye hai, visitor ko kuch nahi dikhana.
  fetch(healthUrl).catch(() => {})
}

async function postQuestion(question, history, signal) {
  return fetch(CHAT_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, history }),
    signal,
  })
}

export async function sendChatMessage(question, history, signal, onChunk) {
  if (!CHAT_API_URL) {
    throw new Error('CHAT_API_NOT_CONFIGURED')
  }

  let response
  try {
    response = await postQuestion(question, history, signal)
  } catch {
    signal.throwIfAborted()
  }
  // Retry a cold start once. A cleared conversation must never be resent.
  if (!response || [502, 503, 504].includes(response.status)) {
    await new Promise((resolve) => setTimeout(resolve, 4000))
    signal.throwIfAborted()
    response = await postQuestion(question, history, signal)
  }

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
  onChunk(decoder.decode())
}
