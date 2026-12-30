import test from 'node:test'
import assert from 'node:assert/strict'
import { replyBlocks, replyInlines } from '../src/lib/chatFormat.js'

test('groups bullets and numbered lists into semantic blocks', () => {
  const blocks = replyBlocks(
    '### Skills\r\n\r\n* **Node.js**\n- Redis\n• Python\n\nMore work\n2. SOC\n3) ERP',
  )
  assert.deepEqual(
    blocks.map((b) => b.tag),
    ['heading', 'ul', 'p', 'ol'],
  )
  assert.equal(blocks[0].text, 'Skills')
  assert.deepEqual(blocks[1].lines, ['**Node.js**', 'Redis', 'Python'])
  assert.equal(blocks[3].start, 2)
  assert.deepEqual(blocks[3].lines, ['SOC', 'ERP'])
})

test('shows emphasis and code without visible Markdown', () => {
  const result = replyInlines('**Redis** and *Python* with `Node.js`.')
  assert.deepEqual(
    result.map((p) => p.tag),
    ['strong', 'text', 'em', 'text', 'code', 'text'],
  )
  assert.equal(result.map((p) => p.text).join(''), 'Redis and Python with Node.js.')
  assert.equal(replyInlines('2 * 3 and C++')[0].text, '2 * 3 and C++')
  assert.equal(replyInlines('`SELECT * FROM projects`')[0].text, 'SELECT * FROM projects')
})

test('partial streamed emphasis never exposes asterisks', () => {
  const line = 'He built **Saqafi Academy**.'
  for (let n = 1; n <= line.length; n++)
    assert.ok(replyInlines(line.slice(0, n)).every((part) => !part.text.includes('*')))
  assert.deepEqual(replyBlocks('**\n*\n---'), [])
})

test('plain project lists highlight the name without asking for Markdown', () => {
  const line = 'School ERP System — manages fees and payments.'
  assert.deepEqual(replyInlines(line, true)[0], { tag: 'strong', text: 'School ERP System' })
  assert.equal(replyInlines(line)[0].tag, 'text')
  assert.equal(replyInlines('https://example.com', true)[0].tag, 'a')
})

test('links to web and email addresses without activating unsafe markup', () => {
  const text =
    '[Code](https://github.com/saif/test_app), https://example.org/about. Contact me@example.org.'
  assert.deepEqual(
    replyInlines(text)
      .filter((p) => p.href)
      .map((p) => p.href),
    ['https://github.com/saif/test_app', 'https://example.org/about', 'mailto:me@example.org'],
  )
  for (const url of [
    'javascript:alert(1)',
    'data:text/html,test',
    '//other.co',
    'https://user:pass@example.org',
  ])
    assert.ok(replyInlines('[profile](' + url + ')').every((p) => !p.href))
  assert.equal(replyInlines('<b>ignored</b>')[0].tag, 'text')
})
