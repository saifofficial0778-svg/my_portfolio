import test from 'node:test'
import assert from 'node:assert/strict'
import { retryClock } from '../src/lib/retryClock.js'

test('retry clock uses the actual deadline and rounds up until the slot opens', () => {
  const deadline = 86400000
  assert.equal(retryClock(deadline, 0), '24:00:00')
  assert.equal(retryClock(deadline, 1000), '23:59:59')
  assert.equal(retryClock(deadline, deadline - 39000), '00:00:39')
  assert.equal(retryClock(deadline, deadline - 1), '00:00:01')
  assert.equal(retryClock(deadline, deadline), null)
  assert.equal(retryClock(deadline, deadline + 5000), null)
})
