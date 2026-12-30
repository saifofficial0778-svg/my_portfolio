import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUp, ArrowUpRight, GripHorizontal, X } from 'lucide-react'
import { sendChatMessage, wakeChatBackend } from '../lib/chatApi'
import { suggestQuestions } from '../lib/chatSuggestions'
import ChatReply from './ChatReply'
import Teddy from './Teddy'
import Mark from './Mark'

const greeting =
  'Hello! I’m Sheikhu, Saif’s AI assistant. What would you like to know about his work?'
const starters = ['Show me Saif’s projects', 'What’s his tech stack?', 'Tell me about his internship']

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [waving, setWaving] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: greeting }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [talking, setTalking] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const quiet = reduced || paused
  const drag = useDragControls()
  const dragX = useMotionValue(0),
    dragY = useMotionValue(0)
  const field = useRef(null),
    history = useRef(null),
    latest = useRef(null),
    bounds = useRef(null),
    trigger = useRef(null)
  const focusTimer = useRef(),
    waveTimer = useRef(),
    speechTimer = useRef(),
    follow = useRef(true),
    lastScroll = useRef(0)
  const pose = useRef({ waveUntil: 0, talkUntil: 0, walking: false, facing: 1 })
  const questions = useMemo(() => {
    if (busy) return []
    return messages.length === 1 ? starters : suggestQuestions(messages)
  }, [messages, busy])
  const waiting = busy && !messages.at(-1).content

  useEffect(() => {
    wakeChatBackend()
    return () => {
      clearTimeout(waveTimer.current)
      clearTimeout(speechTimer.current)
      clearTimeout(focusTimer.current)
    }
  }, [])
  useEffect(() => {
    Object.assign(pose.current, { reduce: quiet, open, typing: input.length > 0, waiting })
  }, [quiet, open, input, waiting])

  function speak(ms) {
    pose.current.talkUntil = performance.now() + ms
    setTalking(true)
    clearTimeout(speechTimer.current)
    speechTimer.current = setTimeout(() => setTalking(false), ms)
  }
  function sayHello() {
    if (waving) return
    setWaving(true)
    pose.current.waveUntil = performance.now() + 1550
    speak(750)
    waveTimer.current = setTimeout(
      () => {
        setWaving(false)
        if (!open) {
          setOpen(true)
          focusTimer.current = setTimeout(() => field.current?.focus({ preventScroll: true }), 380)
          if (messages.length === 1) speak(2400)
        }
      },
      quiet ? 0 : 650,
    )
  }
  function close() {
    clearTimeout(waveTimer.current)
    clearTimeout(focusTimer.current)
    setWaving(false)
    setOpen(false)
    dragX.set(0)
    dragY.set(0)
    trigger.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!open && !waving) return
    const key = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) close()
    }
    const fit = () => {
      dragX.set(0)
      dragY.set(0)
    }
    document.addEventListener('keydown', key)
    window.addEventListener('resize', fit)
    return () => {
      document.removeEventListener('keydown', key)
      window.removeEventListener('resize', fit)
    }
  }, [open, waving])
  useLayoutEffect(() => {
    const log = history.current
    if (!log || !follow.current) return
    // For long replies keep the first line in view instead of jumping to the suggestions.
    const answer = latest.current
    log.scrollTop = answer ? Math.max(0, answer.offsetTop - 16) : log.scrollHeight
    lastScroll.current = log.scrollTop
  }, [messages, open, busy])
  useEffect(() => {
    if (!field.current) return
    field.current.style.height = 'auto'
    field.current.style.height = field.current.scrollHeight + 'px'
  }, [input, open])

  async function send(e) {
    e.preventDefault()
    const question = input.trim()
    if (!question || busy) return
    follow.current = true
    setInput('')
    setBusy(true)
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: question },
      { role: 'assistant', content: '' },
    ])
    try {
      await sendChatMessage(question, (chunk) => {
        if (!chunk) return
        speak(Math.min(3600, Math.max(540, chunk.length * 48)))
        setMessages((prev) => [
          ...prev.slice(0, -1),
          { role: 'assistant', content: prev.at(-1).content + chunk },
        ])
      })
      setMessages((prev) =>
        prev.at(-1).content.trim()
          ? prev
          : [
              ...prev.slice(0, -1),
              { role: 'error', content: 'I missed that one. Could you try again?' },
            ],
      )
    } catch (err) {
      const limited = err.message === 'CHAT_RATE_LIMITED'
      const minutes = err.retryAfterSeconds ? Math.max(1, Math.ceil(err.retryAfterSeconds / 60)) : 0
      const wait = minutes ? `about ${minutes} minute${minutes === 1 ? '' : 's'}` : 'a bit'
      const content = limited
        ? `You’ve asked a lot of questions in a short time. Please wait ${wait} and try again.`
        : 'I can’t reach the chat service right now. Please try again in a moment.'
      setMessages((prev) => [...prev.slice(0, -1), { role: 'error', content }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <div className="sheikhu-bounds" aria-hidden="true" ref={bounds} />
      <motion.div
        className={'sheikhu-dock' + (open ? ' opened' : '')}
        style={{ x: dragX, y: dragY }}
        drag={open}
        dragListener={false}
        dragControls={drag}
        dragMomentum={false}
        dragElastic={0.035}
        dragConstraints={bounds}
      >
        <Teddy
          trigger={trigger}
          open={open}
          greeting={waving}
          onOpen={sayHello}
          reduce={quiet}
          pose={pose}
          talking={talking}
        />
        <AnimatePresence>
          {open && (
            <motion.aside
              id="chat-panel"
              role="dialog"
              aria-label="Chat with Sheikhu"
              initial={quiet ? false : { opacity: 0, scale: 0.58, y: 50, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{
                opacity: 0,
                scale: quiet ? 1 : 0.87,
                y: quiet ? 0 : 22,
                transition: { duration: 0.2 },
              }}
              transition={{ type: 'spring', stiffness: 265, damping: 23 }}
            >
              <div className="sheikhu-banner">
                <div className="chat-grip" title="Drag to move" onPointerDown={(e) => drag.start(e)}>
                  <GripHorizontal size={18} />
                  <strong>
                    Sheikhu
                    <Mark />
                  </strong>
                  <span>Replies in English</span>
                </div>
                <button onClick={close} aria-label="Close chat">
                  <X size={20} />
                </button>
              </div>
              <div
                className="sheikhu-log"
                ref={history}
                role="log"
                aria-live="polite"
                aria-busy={busy}
                onScroll={(e) => {
                  const el = e.currentTarget
                  if (el.scrollTop < lastScroll.current - 1) follow.current = false
                  else if (el.scrollHeight - el.scrollTop - el.clientHeight < 32)
                    follow.current = true
                  lastScroll.current = el.scrollTop
                }}
              >
                {messages.map(({ content, role }, i) => (
                  <div
                    className={'bubble ' + role}
                    key={i}
                    ref={i === messages.length - 1 ? latest : null}
                    lang={role === 'user' ? undefined : 'en'}
                  >
                    {role !== 'assistant' ? (
                      content
                    ) : content.trim() ? (
                      <ChatReply text={content} />
                    ) : (
                      <span className="dots" aria-label="Sheikhu is thinking">
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                  </div>
                ))}
                {questions.length > 0 && (
                  <motion.div
                    key={messages.length}
                    className="suggestions"
                    lang="en"
                    role="group"
                    aria-label={messages.length === 1 ? 'Conversation starters' : 'Related questions'}
                    initial={quiet ? false : { opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    {questions.map((text) => (
                      <button
                        type="button"
                        key={text}
                        onClick={() => {
                          setInput(text)
                          field.current?.focus({ preventScroll: true })
                        }}
                      >
                        {text}
                        <ArrowUpRight size={15} />
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
              <form onSubmit={send}>
                <div className="composer">
                  <textarea
                    ref={field}
                    maxLength={500}
                    rows="1"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Saif…"
                    aria-label="Message Sheikhu"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e)
                    }}
                  />
                  <button disabled={!input.trim() || busy} aria-label="Send message">
                    <ArrowUp size={20} />
                  </button>
                </div>
                {!reduced && (
                  <button type="button" className="pause-sheikhu" onClick={() => setPaused(!paused)}>
                    {paused ? 'Resume Sheikhu’s movement' : 'Pause Sheikhu’s movement'}
                  </button>
                )}
              </form>
            </motion.aside>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
