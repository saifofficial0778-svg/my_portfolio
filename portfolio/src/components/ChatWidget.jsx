import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUp, ArrowUpRight, GripHorizontal, Pause, Play, Trash2, X } from 'lucide-react'
import { wakeChatBackend } from '../lib/chatApi'
import useSheikhuChat from '../lib/useSheikhuChat'
import { suggestQuestions } from '../lib/chatSuggestions'
import ChatReply from './ChatReply'
import Teddy from './Teddy'
import Mark from './Mark'

const starters = ['Show me Saif’s projects', 'What’s his tech stack?', 'Tell me about his internship']

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [waving, setWaving] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [input, setInput] = useState('')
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
  const resetComposer = useCallback(() => {
    setConfirmClear(false)
    setInput('')
    follow.current = true
    lastScroll.current = 0
    clearTimeout(speechTimer.current)
    pose.current.talkUntil = 0
    setTalking(false)
  }, [])
  const { messages, busy, sendQuestion, remember, toggleRemember, warning, clear } = useSheikhuChat(
    speak,
    resetComposer,
  )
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
          follow.current = true
          setOpen(true)
          focusTimer.current = setTimeout(() => field.current?.focus({ preventScroll: true }), 380)
          if (messages.length === 1) speak(2400)
        }
      },
      quiet ? 0 : 650,
    )
  }
  function close() {
    setConfirmClear(false)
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
      if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return
      if (confirmClear) dismissClear()
      else close()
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
  }, [open, waving, confirmClear])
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
  }, [input, open, confirmClear])

  function send(e) {
    e.preventDefault()
    const question = input.trim()
    if (!question || busy || confirmClear) return
    follow.current = true
    setInput('')
    sendQuestion(question)
  }

  function dismissClear() {
    setConfirmClear(false)
    requestAnimationFrame(() => field.current?.focus({ preventScroll: true }))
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
                <div className="chat-actions">
                  {(messages.length > 1 || input || remember) && (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      title="Clear chat"
                      aria-label="Clear chat"
                      aria-expanded={confirmClear}
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                  <button type="button" onClick={close} aria-label="Close chat">
                    <X size={20} />
                  </button>
                </div>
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
                {!confirmClear && questions.length > 0 && (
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
              {confirmClear ? (
                <div className="chat-clear" role="group" aria-labelledby="clear-question">
                  <strong id="clear-question">Clear this chat?</strong>
                  <p>
                    This removes the conversation from this browser and turns off 24-hour history.
                  </p>
                  <div>
                    <button type="button" autoFocus onClick={dismissClear}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        clear()
                        dismissClear()
                      }}
                    >
                      Clear and start over
                    </button>
                  </div>
                </div>
              ) : (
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
                  <div className="chat-preferences">
                    <label title="Save up to 20 messages on this browser for 24 hours after your last reply">
                      <input
                        type="checkbox"
                        role="switch"
                        checked={remember}
                        disabled={busy}
                        onChange={toggleRemember}
                        aria-label="Remember chat for 24 hours on this browser"
                      />
                      Remember for 24h
                    </label>
                    {!reduced && (
                      <button
                        type="button"
                        onClick={() => setPaused(!paused)}
                        aria-label={paused ? 'Resume Sheikhu’s movement' : 'Pause Sheikhu’s movement'}
                      >
                        {paused ? <Play size={12} /> : <Pause size={12} />}
                        {paused ? 'Resume motion' : 'Pause motion'}
                      </button>
                    )}
                  </div>
                  {warning && (
                    <p className="chat-warning" role="status">
                      {warning}
                    </p>
                  )}
                </form>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
