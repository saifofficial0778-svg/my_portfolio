// Parse just the formatting Sheikhu uses. All text stays in React text nodes.
export function replyBlocks(text) {
  const blocks = []
  for (const line of text.split(/\r?\n/)) {
    const value = line.trim()
    if (!value || /^(?:\*+|---+|~~~+|```\w*)$/.test(value)) continue

    const item = value.match(/^(?:[-*+•]|\d{1,3}[.)])\s+(.+)/)
    if (item) {
      const ordered = /^\d/.test(value)
      const tag = ordered ? 'ol' : 'ul'
      const last = blocks.at(-1)
      if (last?.tag === tag) last.lines.push(item[1])
      else blocks.push({ tag, start: ordered ? parseInt(value, 10) : undefined, lines: [item[1]] })
    } else {
      const heading = value.match(/^#{1,6}\s+(.+)/)
      blocks.push({ tag: heading ? 'heading' : 'p', text: heading?.[1] || value })
    }
  }
  return blocks
}

// Only link explicit web addresses and email addresses. Render other link
// labels as plain text. An unfinished emphasis span can arrive mid-stream.
const inline =
  /`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\n]*)\)|https?:\/\/[^\s<>*`]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?<!\w)(\*{1,3}|__)(?=\S)([^*\n]+?)(?:\4|$)/gi

function webLink(value) {
  if (!/^https?:\/\//i.test(value)) return null
  try {
    const url = new URL(value)
    if (!url.username && !url.password) return url.href
  } catch {
    // An incomplete URL should stay readable until the rest arrives.
  }
  return null
}

export function replyInlines(text, listItem = false) {
  const parts = []
  // The agent uses plain "Project name — purpose" lines.
  const title = listItem && text.match(/^([^*`\[\]\n]{2,46}?)(?:\s+[—–-]\s+|:\s+)(?=\S)/)
  if (title) {
    parts.push({ tag: 'strong', text: title[1] })
    text = text.slice(title[1].length)
  }
  let offset = 0
  const plain = (value) => {
    const clean = value.replace(/\*{2,}/g, '').replace(/(?:^|\s)\*$/, '')
    if (clean) parts.push({ tag: 'text', text: clean })
  }
  for (const match of text.matchAll(inline)) {
    const [token, code, label, url, emphasis, body] = match
    plain(text.slice(offset, match.index))
    offset = match.index + token.length
    if (code) parts.push({ tag: 'code', text: code })
    else if (label) {
      const href = webLink(url)
      if (href) parts.push({ tag: 'a', href, text: label })
      else plain(label)
    } else if (emphasis) {
      parts.push({ tag: emphasis.length > 1 ? 'strong' : 'em', text: body })
    } else if (/^https?:/i.test(token)) {
      const value = token.replace(/[.,!?;:)\]]+$/, '')
      const href = webLink(value)
      if (href) parts.push({ tag: 'a', href, text: value })
      else plain(value)
      plain(token.slice(value.length))
    } else parts.push({ tag: 'a', href: 'mailto:' + token, text: token })
  }
  plain(text.slice(offset))
  return parts
}
