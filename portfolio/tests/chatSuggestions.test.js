import test from 'node:test'
import assert from 'node:assert/strict'
import { suggestQuestions } from '../src/lib/chatSuggestions.js'

const turn = (question, answer) => [
  { role: 'user', content: question },
  { role: 'assistant', content: answer },
]

test('uses the streamed answer as well as the question', () => {
  const result = suggestQuestions(
    turn('Show me Saif’s projects', 'Saif built a rate limiter with Node.js and Redis.'),
  )
  assert.equal(new Set(result).size, 3)
  assert.ok(result.every((q) => q.includes('rate limiter')))
})

test('an overview gives a choice of different projects', () => {
  const result = suggestQuestions(
    turn(
      'Show me Saif’s projects',
      'SOC Triage Console, Saqafi Academy and Distributed Rate Limiter',
    ),
  )
  for (const topic of ['SOC', 'Saqafi', 'Redis']) assert.ok(result.some((q) => q.includes(topic)))
})

test('avoids the selected question, including when the visitor changes language', () => {
  const messages = turn('What is the rate limiter?', 'It uses Redis.')
  const picked = suggestQuestions(messages)[1]
  const next = suggestQuestions([...messages, ...turn(picked, 'Saif wrote 25 automated tests.')])
  assert.ok(!next.includes(picked))
  assert.ok(next.some((q) => q.includes('algorithms')))
  const hindi = suggestQuestions([
    ...messages,
    ...turn(picked, '25 tests.'),
    ...turn('रेट लिमिटर बताओ', 'Redis'),
  ])
  assert.ok(!hindi.includes(picked))
  assert.equal(hindi.length, 3)
  assert.ok(hindi.every((q) => !/[\u0900-\u097f]/.test(q)))
  assert.ok(hindi.some((q) => q.includes('race conditions')))
})

test('covers skills, internship, open source, and Hinglish questions', () => {
  for (const [q, a, pattern] of [
    ['What’s his tech stack?', 'Node.js and Redis.', /LangGraph/],
    ['Tell me about his internship', 'At SRMS Connect.', /SRMS Connect/],
    ['What about open source?', 'Five merged PRs.', /api-shadow/],
    ['Saqafi mein kya banaya?', 'Android library.', /How does Saqafi protect books/],
  ])
    assert.ok(suggestQuestions(turn(q, a)).some((text) => pattern.test(text)))
})

test('Hindi and Hinglish input get the same English suggestions as English input', () => {
  const result = (q) => suggestQuestions(turn(q, 'Saif worked on SRMS Connect.'))
  const english = result('Tell me about his internship')
  assert.deepEqual(result('इंटर्नशिप बताओ'), english)
  assert.deepEqual(result('Internship mein kya banaya?'), english)
  const history = [
    ...turn('SRMS Connect का लॉगिन कैसे बनाया?', 'He used JWT.'),
    ...turn('Internship ke baare mein batao', 'Saif worked on SRMS Connect.'),
  ]
  assert.ok(!suggestQuestions(history).some((q) => q.includes('login')))
})

test('handles unknown topics, interrupted streams and unavailable chat', () => {
  assert.equal(suggestQuestions(turn('Hello', 'Hi there!')).length, 3)
  assert.deepEqual(suggestQuestions(turn('Hello', '')), [])
  assert.deepEqual(suggestQuestions(turn('Hello', 'Sorry, something went wrong.')), [])
  assert.deepEqual(suggestQuestions([{ role: 'error', content: 'offline' }]), [])
})
