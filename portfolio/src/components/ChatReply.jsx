import { memo } from 'react'
import { replyBlocks, replyInlines } from '../lib/chatFormat'

function Inline({ text, listItem }) {
  return replyInlines(text, listItem).map(({ tag: Tag, text: content, href }, index) => {
    if (Tag === 'text') return content
    if (Tag === 'a')
      return (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      )
    return <Tag key={index}>{content}</Tag>
  })
}

export default memo(function ChatReply({ text }) {
  return replyBlocks(text).map(({ tag, lines, start, text: line }, index) => {
    if (!lines)
      return (
        <p key={index} className={tag === 'heading' ? 'reply-heading' : undefined}>
          <Inline text={line} />
        </p>
      )
    const List = tag
    return (
      <List key={index} start={start}>
        {lines.map((item, i) => (
          <li key={i}>
            <Inline text={item} listItem />
          </li>
        ))}
      </List>
    )
  })
})
