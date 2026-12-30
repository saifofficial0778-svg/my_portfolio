export const CHAT_KEY = 'sheikhu.chat.v1'
export const CHAT_TTL = 24 * 60 * 60 * 1000
const MAX_TURNS = 10
const MAX_ANSWER = 8000

export function emptyChat() {
  return { turns: [], updatedAt: 0, remember: false }
}

export function expired(chat, now = Date.now()) {
  return chat.updatedAt !== 0 && (now - chat.updatedAt >= CHAT_TTL || chat.updatedAt > now)
}

function validTurn(turn) {
  return (
    typeof turn?.question === 'string' &&
    turn.question.trim() &&
    turn.question.length <= 500 &&
    typeof turn.answer === 'string' &&
    turn.answer.trim() &&
    turn.answer.length <= MAX_ANSWER
  )
}

function remove(env, storage) {
  try {
    env[storage].removeItem(CHAT_KEY)
  } catch {
    // Browser settings can block access to storage.
  }
}

function read(env, storage, now) {
  try {
    const raw = env[storage].getItem(CHAT_KEY)
    if (raw === null) return null
    const { turns, updatedAt } = JSON.parse(raw)
    if (
      Number.isSafeInteger(updatedAt) &&
      updatedAt > 0 &&
      !expired({ updatedAt }, now) &&
      Array.isArray(turns) &&
      turns.length <= MAX_TURNS &&
      turns.every(validTurn)
    ) {
      return {
        turns: turns.map(({ question, answer }) => ({ question, answer })),
        remember: storage === 'localStorage',
        updatedAt,
      }
    }
  } catch {
    // Corrupt entries are discarded without touching other site data.
  }
  remove(env, storage)
  return null
}

export function loadChat(env = globalThis, now = Date.now()) {
  const session = read(env, 'sessionStorage', now)
  const saved = read(env, 'localStorage', now)
  return session || saved || emptyChat()
}

// An expired private tab must not inherit a different tab's saved conversation.
export function refreshChat(chat, env = globalThis, now = Date.now()) {
  if (chat.remember) return read(env, 'localStorage', now) || emptyChat()
  if (!expired(chat, now)) return chat
  remove(env, 'sessionStorage')
  return emptyChat()
}

export function clearChat(env = globalThis, includeRemembered = true) {
  remove(env, 'sessionStorage')
  if (includeRemembered) remove(env, 'localStorage')
  return emptyChat()
}

// Only completed exchanges get written. Reopening the chat or switching
// storage never refreshes the timestamp of its last response.
export function saveChat(chat, env = globalThis) {
  const turns = chat.turns.slice(-MAX_TURNS)
  const updatedAt = chat.updatedAt || Date.now()
  const data = JSON.stringify({ updatedAt, turns })
  let warning = ''
  if (chat.remember) {
    try {
      env.localStorage.setItem(CHAT_KEY, data)
      remove(env, 'sessionStorage')
      return { turns, updatedAt, remember: true }
    } catch {
      remove(env, 'localStorage')
      warning = 'Browser storage is unavailable. This chat stays in this tab.'
    }
  }
  try {
    if (turns.length) env.sessionStorage.setItem(CHAT_KEY, data)
    else remove(env, 'sessionStorage')
  } catch {
    remove(env, 'sessionStorage')
    warning = 'Storage unavailable. Refreshing will clear this chat.'
  }
  return { turns, updatedAt, remember: false, warning }
}

export function setRemembered(chat, remember, env = globalThis) {
  if (!remember) remove(env, 'localStorage')
  return saveChat({ ...chat, remember }, env)
}

export function addTurn(chat, question, answer, now = Date.now()) {
  const turn = { question: question.trim(), answer: answer.trim().slice(0, MAX_ANSWER) }
  if (!validTurn(turn)) return chat
  return { ...chat, turns: [...chat.turns, turn].slice(-MAX_TURNS), updatedAt: now }
}

// Bound the context sent to the agent, even for longer saved conversations.
export function recentContext(chat) {
  return chat.turns.slice(-4).map(({ question, answer }) => ({
    question,
    answer: Array.from(answer).slice(0, 1200).join('').trimEnd(),
  }))
}
