import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Layout,
  Server,
  ShieldCheck,
  BrainCircuit,
  Wrench,
  Network,
  BookOpen,
} from 'lucide-react'
import Section from './ui/Section'
import Mark from './Mark'
import { skills } from '../data/resume'

const pages = [
  ['Backend', Server, skills.Backend, 'APIs & services'],
  ['Generative AI', BrainCircuit, skills['AI / Generative AI'], 'Agents & retrieval'],
  ['Databases', Database, skills.Databases, 'Data storage'],
  ['Languages', Code2, skills.Languages, 'Programming'],
  ['Security', ShieldCheck, skills['Authentication & Security'], 'Authentication & access'],
  ['Architecture', Network, skills.Architecture, 'System design'],
  ['Tools', Wrench, skills.Tools, 'Development tools'],
  ['Core CS', BookOpen, skills['Core CS'], 'Fundamentals'],
  ['Frontend', Layout, skills.Frontend, 'Supporting skills'],
]

const flip = {
  start: (dir) => ({ rotateX: dir === 1 ? -65 : 35, opacity: 0, y: dir === 1 ? -28 : 12 }),
  show: {
    rotateX: 0,
    opacity: 1,
    y: 0,
    transition: { duration: 0.53, ease: [0.18, 0.87, 0.21, 1.05] },
  },
  end: (dir) => ({
    rotateX: dir === 1 ? 100 : -65,
    opacity: 0,
    transition: { duration: 0.38, ease: [0.5, 0, 0.65, 1] },
  }),
}

export default function Skills() {
  const reduce = useReducedMotion()
  const [[index, dir], setPage] = useState([0, 1])
  const swipe = useRef(null),
    tabs = useRef(null)
  const [title, Icon, items, subtitle] = pages[index]
  const change = (n) => setPage([(n + pages.length) % pages.length, n > index ? 1 : -1])
  function key(e) {
    const next = {
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      Home: 0,
      End: pages.length - 1,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    change(next)
    tabs.current.children[(next + pages.length) % pages.length].focus({ preventScroll: true })
  }
  return (
    <Section id="skills">
      <div className="toolkit">
        <div>
          <p className="chapter-mark">
            <Mark /> Skills
          </p>
          <h2 className="title">My toolkit</h2>
          <div
            className="page-tabs"
            role="tablist"
            aria-label="Skill categories"
            ref={tabs}
            onKeyDown={key}
          >
            {pages.map(([label], i) => (
              <button
                key={label}
                role="tab"
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                id={'tab-' + i}
                aria-controls="skill-page"
                onClick={() => change(i)}
              >
                <small>0{i + 1}</small>
                {label}
                {i === index && <ArrowUpRight size={17} />}
              </button>
            ))}
          </div>
        </div>
        <div
          className="notebook-area"
          onPointerDown={(e) => {
            swipe.current = [e.clientX, e.clientY]
          }}
          onPointerUp={(e) => {
            if (!swipe.current) return
            const dx = e.clientX - swipe.current[0]
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - swipe.current[1]))
              change(index + (dx < 0 ? 1 : -1))
            swipe.current = null
          }}
          onPointerCancel={() => {
            swipe.current = null
          }}
        >
          <motion.div
            className="journal"
            initial={reduce ? false : { rotate: 6, y: 46, opacity: 0 }}
            whileInView={{ rotate: 0, y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.65, ease: [0.2, 0.75, 0.26, 1] }}
          >
            <div className="rings" aria-hidden="true">
              {Array.from({ length: 13 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <div
              role="tabpanel"
              id="skill-page"
              tabIndex={0}
              aria-labelledby={'tab-' + index}
              aria-live="polite"
            >
              <AnimatePresence custom={dir} initial={false}>
                <motion.div
                  className="leaf"
                  key={index}
                  custom={dir}
                  variants={reduce ? {} : flip}
                  initial="start"
                  animate="show"
                  exit="end"
                >
                  <span className="folio mono">
                    0{index + 1} / 0{pages.length}
                  </span>
                  <span className="note-sub">{subtitle}</span>
                  <h3>{title}</h3>
                  <div className="sticker">
                    <Icon size={40} strokeWidth={1.85} />
                  </div>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={19} strokeWidth={3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="page-arrows">
              <button
                className="round"
                aria-label="Previous skill page"
                onClick={() => change(index - 1)}
              >
                <ArrowLeft />
              </button>
              <span>Turn the page</span>
              <button
                className="round"
                aria-label="Next skill page"
                onClick={() => change(index + 1)}
              >
                <ArrowRight />
              </button>
            </div>
            {!reduce && (
              <motion.div
                className="book-cover"
                aria-hidden="true"
                initial={{ rotateX: 0 }}
                whileInView={{ rotateX: 115, opacity: 0 }}
                viewport={{ once: true, amount: 0.33 }}
                transition={{ delay: 0.26, duration: 0.9, ease: [0.43, 0, 0.3, 1] }}
              >
                <Mark />
                <strong>Field notes</strong>
                <span>Mohd Saif</span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
