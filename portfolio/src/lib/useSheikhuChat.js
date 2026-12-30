import { useEffect, useMemo, useRef, useState } from 'react'
import { sendChatMessage } from './chatApi'
import {
  CHAT_KEY,
  CHAT_TTL,
  addTurn,
  clearChat,
  expired,
  loadChat,
  recentContext,
  refreshChat,
  saveChat,
  setRemembered,
} from './chatHistory'

const greeting = {
  role: 'assistant',
  content: 'Hello! I’m Sheikhu, Saif’s AI assistant. What would you like to know about his work?',
}

export default function useSheikhuChat(speak, resetComposer) {
  const [chat, setChat] = useState(() => loadChat())
  // Keep the partial reply and transient service errors out of storage and context.
  const [pending, setPending] = useState(null)
  const request = useRef(null)
  const busy = !!pending && !pending.error
  const messages = useMemo(() => {
    const items = [greeting]
    for (const { question, answer } of chat.turns) {
      items.push({ role: 'user', content: question }, { role: 'assistant', content: answer })
    }
    if (pending) {
      items.push(
        { role: 'user', content: pending.question },
        {
          role: pending.error ? 'error' : 'assistant',
          content: pending.answer,
          retryAt: pending.retryAt,
        },
      )
    }
    return items
  }, [chat, pending])

  function reset(next) {
    request.current?.abort()
    request.current = null
    setPending(null)
    setChat(next)
    resetComposer()
  }

  useEffect(() => () => request.current?.abort(), [])

  useEffect(() => {
    if (!chat.updatedAt) return
    function checkExpiry(event) {
      if (expired(chat) || (chat.remember && event?.persisted)) {
        reset(refreshChat(chat))
      }
    }
    function sync(event) {
      // Never opt a private tab into sharing its messages from another tab.
      if (chat.remember && (event.key === CHAT_KEY || event.key === null)) {
        reset(refreshChat(chat))
      }
    }
    const timer = setTimeout(checkExpiry, Math.max(0, chat.updatedAt + CHAT_TTL - Date.now()))
    window.addEventListener('pageshow', checkExpiry)
    document.addEventListener('visibilitychange', checkExpiry)
    window.addEventListener('storage', sync)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('pageshow', checkExpiry)
      document.removeEventListener('visibilitychange', checkExpiry)
      window.removeEventListener('storage', sync)
    }
  }, [chat, resetComposer])

  async function sendQuestion(question) {
    if (!question || request.current) return
    const base = expired(chat) ? refreshChat(chat) : chat
    if (base !== chat) setChat(base)
    const controller = new AbortController()
    request.current = controller
    const { signal } = controller
    let answer = ''
    setPending({ question, answer })
    try {
      await sendChatMessage(question, recentContext(base), signal, (chunk) => {
        if (!chunk || signal.aborted) return
        answer += chunk
        speak(Math.min(3600, Math.max(540, chunk.length * 48)))
        setPending({ question, answer })
      })
      if (signal.aborted) return
      if (!answer.trim() || /^Sorry, (the chatbot|something|I couldn't)/i.test(answer.trim())) {
        setPending({
          question,
          answer: answer.trim() || 'I missed that one. Could you try again?',
          error: true,
        })
        return
      }
      setChat(saveChat(addTurn(base, question, answer)))
      setPending(null)
    } catch (err) {
      if (signal.aborted) return
      const limited = err.message === 'CHAT_RATE_LIMITED'
      const seconds = err.retryAfterSeconds > 0 ? err.retryAfterSeconds : 86400
      setPending({
        question,
        answer: limited
          ? 'Error 429'
          : 'I can’t reach the chat service right now. Please try again in a moment.',
        error: true,
        retryAt: limited ? Date.now() + seconds * 1000 : null,
      })
    } finally {
      if (request.current === controller) request.current = null
    }
  }

  return {
    messages,
    busy,
    sendQuestion,
    remember: chat.remember,
    warning: chat.warning,
    toggleRemember: () => setChat(setRemembered(chat, !chat.remember)),
    clear: () => reset(clearChat(globalThis, chat.remember)),
  }
}
