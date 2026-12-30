import { useEffect, useState } from 'react'
import { Clock3 } from 'lucide-react'
import { retryClock } from '../lib/retryClock'

export default function ChatLimit({ retryAt }) {
  const [time, setTime] = useState(() => retryClock(retryAt))

  useEffect(() => {
    function update() {
      const remaining = retryClock(retryAt)
      setTime(remaining)
      if (!remaining) clearInterval(timer)
    }
    const timer = setInterval(update, 1000)
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [retryAt])

  if (!time) return <strong>You can ask another question now.</strong>

  return (
    <div className="chat-limit">
      <strong>Error 429 · Question limit reached</strong>
      <p>This IP address has used all 20 questions in the last 24 hours.</p>
      <p>You can ask again 24 hours after the first of those questions.</p>
      <div>
        <Clock3 size={16} aria-hidden="true" />
        Try again in
        <span role="timer" aria-live="off">
          {time}
        </span>
      </div>
    </div>
  )
}
