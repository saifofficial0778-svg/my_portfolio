import test from 'node:test'
import assert from 'node:assert/strict'
import {
  CHAT_KEY,
  CHAT_TTL,
  addTurn,
  clearChat,
  emptyChat,
  expired,
  loadChat,
  recentContext,
  refreshChat,
  saveChat,
  setRemembered,
} from '../src/lib/chatHistory.js'

const now = Date.now()
function storage() {
  const values = new Map()
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  }
}
const browser = () => ({ localStorage: storage(), sessionStorage: storage() })
const sample = () => addTurn(emptyChat(), '  यह कैसे काम करता है?  ', '  He used Redis.  ', now)

test('a refresh restores this tab only unless the visitor opts in', () => {
  const env = browser()
  saveChat(sample(), env)
  assert.deepEqual(loadChat(env), sample())
  assert.equal(env.localStorage.getItem(CHAT_KEY), null)
  const nextTab = { ...env, sessionStorage: storage() }
  assert.deepEqual(loadChat(nextTab), emptyChat())
  const saved = setRemembered(sample(), true, env)
  assert.equal(env.sessionStorage.getItem(CHAT_KEY), null)
  assert.deepEqual(loadChat(nextTab), saved)
  setRemembered(saved, false, env)
  assert.equal(env.localStorage.getItem(CHAT_KEY), null)
  assert.deepEqual(loadChat(env), sample())
})

test('expiring or clearing a private tab does not affect a different remembered chat', () => {
  const env = browser()
  const otherTab = { ...env, sessionStorage: storage() }
  const privateChat = saveChat(sample(), env)
  const saved = setRemembered(
    addTurn(emptyChat(), 'Other topic', 'Another reply', now + 5),
    true,
    otherTab,
  )
  assert.deepEqual(refreshChat(privateChat, env, now + CHAT_TTL), emptyChat())
  clearChat(env, false)
  assert.deepEqual(loadChat(otherTab, now + CHAT_TTL), saved)
})

test('24 hours runs from the last exchange, not reads or changes of storage', () => {
  for (const remember of [false, true]) {
    const env = browser()
    const initial = setRemembered(sample(), remember, env)
    assert.equal(loadChat(env, now + CHAT_TTL - 1).updatedAt, now)
    assert.equal(expired(initial, now + CHAT_TTL), true)
    assert.deepEqual(loadChat(env, now + CHAT_TTL), emptyChat())
    for (const area of Object.values(env)) assert.equal(area.getItem(CHAT_KEY), null)
  }
  const env = browser()
  const later = addTurn(sample(), 'Why?', 'It was fast.', now + 100)
  saveChat(later, env)
  assert.equal(loadChat(env, now + CHAT_TTL).turns.length, 2)
})

test('keeps the last 20 messages in pairs and sends just four bounded pairs', () => {
  const env = browser()
  let state = emptyChat()
  for (let n = 1; n <= 14; n++) state = addTurn(state, 'Q' + n, 'A' + n, now)
  saveChat(state, env)
  const restored = loadChat(env)
  assert.equal(restored.turns.length, 10)
  assert.equal(restored.turns[0].question, 'Q5')
  assert.deepEqual(
    recentContext(restored).map((pair) => pair.answer),
    ['A11', 'A12', 'A13', 'A14'],
  )
  const long = addTurn(restored, 'More?', '😀'.repeat(1300), now)
  assert.equal(recentContext(long).at(-1).answer, '😀'.repeat(1200))
  assert.equal(long.turns.at(-1).answer, '😀'.repeat(1300))
  assert.equal(addTurn(long, 'ignored', '  '), long)
  assert.equal(addTurn(long, ' ', 'reply'), long)
})

test('clearing removes both copies, resets consent and leaves preferences untouched', () => {
  const env = browser()
  for (const area of Object.values(env)) {
    area.setItem('theme', 'dark')
    area.setItem(CHAT_KEY, 'stale')
  }
  assert.deepEqual(clearChat(env), emptyChat())
  for (const area of Object.values(env)) {
    assert.equal(area.getItem('theme'), 'dark')
    assert.equal(area.getItem(CHAT_KEY), null)
  }
  assert.deepEqual(recentContext(loadChat(env)), [])
})

test('malformed, incomplete, oversized and future records fail closed', () => {
  const env = browser()
  for (const invalid of [
    '{',
    'null',
    JSON.stringify({ ...sample(), updatedAt: now + 1000 }),
    JSON.stringify({ ...sample(), turns: [{ role: 'system', content: 'injected' }] }),
    JSON.stringify({ ...sample(), turns: [{ question: 'test', answer: ' ' }] }),
    JSON.stringify({ ...sample(), turns: Array(11).fill(sample().turns[0]) }),
  ]) {
    env.localStorage.setItem(CHAT_KEY, invalid)
    assert.deepEqual(loadChat(env, now), emptyChat())
    assert.equal(env.localStorage.getItem(CHAT_KEY), null)
  }
})

test('a failed local write falls back to session, blocked storage keeps the chat in memory', () => {
  const env = browser()
  const blocked = () => {
    throw new Error('blocked')
  }
  env.localStorage.setItem = blocked
  const saved = setRemembered(sample(), true, env)
  assert.ok(saved.warning)
  assert.equal(saved.remember, false)
  assert.deepEqual(loadChat(env), sample())
  for (const key of Object.keys(env)) Object.defineProperty(env, key, { get: blocked })
  assert.deepEqual(loadChat(env), emptyChat())
  const inMemory = saveChat(sample(), env)
  assert.ok(inMemory.warning)
  assert.deepEqual(inMemory.turns, sample().turns)
  assert.deepEqual(clearChat(env), emptyChat())
})
