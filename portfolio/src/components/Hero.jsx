import Resume from './Resume'
import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Pause, Play } from 'lucide-react'
import Socials from './Socials'
import Mark from './Mark'
import portrait from '../assets/saif.webp'
import photo from '../assets/portrait.webp'

const tools = [
  'Node.js',
  'Express.js',
  'Python',
  'Redis',
  'MySQL',
  'LangGraph',
  'Docker',
  'TypeScript',
  'Qdrant',
]

function Tape() {
  const [paused, pause] = useState(false)
  return (
    <div className={'tape' + (paused ? ' paused' : '')}>
      <div className="tape-track" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            {tools.map((tool) => (
              <span key={tool}>
                <Mark />
                {tool}
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label={paused ? 'Play skills ticker' : 'Pause skills ticker'}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  )
}

function Portrait() {
  const [real, setReal] = useState(false)
  const reduce = useReducedMotion()
  function track(e) {
    if (reduce || e.pointerType === 'touch') return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - box.left) / box.width) * 100 + '%')
    e.currentTarget.style.setProperty('--py', ((e.clientY - box.top) / box.height) * 100 + '%')
  }
  return (
    <div className={'portrait' + (real ? ' real' : '')}>
      <button
        type="button"
        onPointerMove={track}
        onClick={() => setReal(!real)}
        aria-label={real ? 'Show the illustration of Mohd Saif' : 'Reveal the photo of Mohd Saif'}
        aria-pressed={real}
      >
        <span className="art-pair">
          <span className="portrait-art">
            <img
              src={portrait}
              width="1353"
              height="1162"
              alt="Mohd Saif in a charcoal hoodie with orange headphones working at his laptop"
              fetchpriority="high"
            />
            <Mark className="laptop-logo" />
          </span>
          <span className="portrait-photo">
            <img src={photo} width="1254" height="1254" alt="" />
          </span>
        </span>
      </button>
      <span className="sketch-note" aria-hidden="true">
        <svg
          viewBox="0 0 112 61"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M106 44C81 64 45 52 52 25C57 6 76 15 64 30C49 48 25 36 6 15M6 15L12 35M6 15L29 14" />
        </svg>
        <em>{real ? 'Back to art!' : 'Click to flip!'}</em>
      </span>
    </div>
  )
}

export default function Hero() {
  const home = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: home, offset: ['start start', 'end start'] })
  const rise = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const spread = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  return (
    <section id="home" ref={home}>
      <div className="shell poster">
        <motion.h1 style={reduced ? undefined : { y: rise, scale: spread }}>
          <span className="sr-only">Mohd Saif</span>
          <svg viewBox="0 0 1200 255" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="silver-type" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fffef9" />
                <stop offset="100%" stopColor="#a9a9a6" />
              </linearGradient>
            </defs>
            <text x="-9" y="249" textLength="634" lengthAdjust="spacingAndGlyphs">
              MOHD
            </text>
            <text x="663" y="249" textLength="545" lengthAdjust="spacingAndGlyphs">
              SAIF
            </text>
          </svg>
        </motion.h1>
        <svg className="star-sketch" viewBox="0 0 110 112" aria-hidden="true">
          <path
            d="M61 7Q59 49 103 55Q64 58 49 105Q50 64 6 56Q48 52 61 7Z"
            stroke="#151515"
            strokeWidth="5"
            strokeLinejoin="round"
            fill="#ff933f"
          />
        </svg>
        <svg
          className="rays"
          viewBox="0 0 78 68"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 52l23 5M17 17l24 22M53 5l7 22" />
        </svg>
        <Portrait />
        <div className="intro">
          <div className="status mono">
            <i />
            Available for work
          </div>
          <h2>
            Backend &amp;
            <br />
            <span>
              GenAI
              <svg viewBox="0 0 148 19" fill="none" aria-hidden="true">
                <path
                  d="M3 14Q67 -2 143 6Q67 7 30 16"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>{' '}
            Developer
          </h2>
          <div className="hero-actions">
            <a href="#projects" className="action">
              View projects <ArrowDown />
            </a>
            <Resume>Résumé</Resume>
          </div>
        </div>
        <div className="intro-aside">
          <p>I build APIs, distributed systems and AI tools with Node.js, Redis and Python.</p>
          <Socials />
        </div>
      </div>
      <Tape />
    </section>
  )
}
