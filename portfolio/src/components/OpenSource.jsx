import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, GitBranch, GitMerge, GitPullRequest } from 'lucide-react'
import { openSource } from '../data/resume'
import Section from './ui/Section'
import Mark from './Mark'

const step = 88
function Branch({ item, index, progress, direct, reduce, onPick }) {
  const x = 18 + step * index
  const y = index % 2 === 0 ? 29 : 141
  const path = `M${x} 85 C${x + 24} 85 ${x + 8} ${y} ${x + 44} ${y} S${x + 64} 85 ${x + 88} 85`
  const length = useTransform(
    progress,
    [index / openSource.length, (index + 1) / openSource.length],
    [0, 1],
  )
  const visible = useTransform(length, [0.8, 1], [0, 1])
  const point = useRef(null)
  const [position, setPosition] = useState(null)
  useMotionValueEvent(length, 'change', (n) => {
    const line = point.current
    if (!line || reduce || direct) return
    setPosition(n > 0 && n < 1 ? line.getPointAtLength(n * line.getTotalLength()) : null)
  })
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      aria-label={item.repo + ' ' + item.pr}
      onFocus={() => onPick(index)}
      onBlur={() => onPick(null)}
      onMouseEnter={() => onPick(index)}
      onMouseLeave={() => onPick(null)}
    >
      <path d={path} stroke="transparent" strokeWidth="25" fill="none" />
      <path d={path} stroke="var(--line)" strokeWidth="2" strokeDasharray="4 6" fill="none" />
      <motion.path
        ref={point}
        d={path}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
        strokeLinecap="round"
        style={{ pathLength: reduce || direct ? 1 : length }}
      />
      <motion.circle
        cx={x + 44}
        cy={y}
        r="7"
        fill="var(--paper)"
        stroke="var(--accent)"
        strokeWidth="3"
        animate={{ r: direct ? 10 : 7 }}
      />
      <text
        textAnchor="middle"
        x={x + 44}
        y={y + (y < 85 ? -16 : 25)}
        fill={direct ? 'var(--accent)' : 'var(--ink)'}
        fontSize="14"
      >
        {item.pr.slice(3)}
      </text>
      <circle cx={x + step} cy="85" r="8" stroke="var(--ink)" strokeWidth="3" fill="var(--paper)" />
      <motion.circle
        cx={x + step}
        cy="85"
        r="5"
        fill="var(--accent)"
        style={{ opacity: reduce || direct ? 1 : visible }}
      />
      {position && !direct && <circle fill="var(--accent)" cx={position.x} cy={position.y} r="6" />}
    </a>
  )
}

export default function OpenSource() {
  const graph = useRef(null)
  const [hover, setHover] = useState(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: graph, offset: ['start 95%', 'end 50%'] })
  const width = 36 + step * openSource.length
  return (
    <Section id="open-source">
      <div className="chapter-layout">
        <div className="git-intro">
          <p className="chapter-mark">
            <Mark /> Open source
          </p>
          <h2 className="title">
            Merged <br />
            contributions
          </h2>
          <p className="summary">
            {openSource.length} pull requests across {new Set(openSource.map((pr) => pr.repo)).size}{' '}
            repositories.
          </p>
          <div className="branch-map" ref={graph}>
            <div className="branch-caption">
              <span>
                <GitBranch size={16} /> main
              </span>
              <span>
                {hover === null ? 'Merged pull requests' : openSource[hover].pr + ' merged'}
              </span>
            </div>
            <svg
              viewBox={`0 -5 ${width} 180`}
              role="group"
              aria-label="Pull requests merged into main"
            >
              <path d={`M18 85H${width - 18}`} stroke="var(--ink)" strokeWidth="3" />
              <circle cx="18" cy="85" r="7" fill="var(--ink)" />
              {openSource.map((item, index) => (
                <Branch
                  key={item.url}
                  {...{ item, index, reduce }}
                  progress={scrollYProgress}
                  direct={index === hover}
                  onPick={setHover}
                />
              ))}
            </svg>
          </div>
        </div>
        <div className="pulls">
          {openSource.map((item, i) => (
            <motion.a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              initial={reduce ? false : { opacity: 0.35, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.17 }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              data-highlight={i === hover}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="pr-icon">
                <GitPullRequest />
                <GitMerge />
              </span>
              <div>
                <h3>
                  {item.repo.split('/').at(-1)} <span>{item.pr}</span>
                </h3>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight />
            </motion.a>
          ))}
        </div>
      </div>
    </Section>
  )
}
