import { useEffect, useRef, useState } from 'react'
import { motion, animate, useMotionValue } from 'framer-motion'

function FlatTeddy({ waving, talking }) {
  return (
    <svg
      className={'flat-bear' + (waving ? ' waving' : '') + (talking ? ' speaking' : '')}
      viewBox="0 0 108 112"
      fill="#db9451"
      stroke="#392115"
      strokeWidth="2.4"
    >
      <ellipse cx="43" cy="97" rx="10" ry="9" />
      <ellipse cx="65" cy="97" rx="10" ry="9" />
      <g className="paw">
        <path d="M39 69L22 80" stroke="#ed5d1b" strokeWidth="15" />
        <circle cx="21" cy="81" r="8" />
      </g>
      <circle cx="84" cy="79" r="8" />
      <rect x="28" y="55" width="53" height="38" rx="17" fill="#ed5d1b" />
      <circle cx="54" cy="80" r="4" stroke="none" fill="#ffdb30" />
      {[27, 81].map((x) => (
        <g key={x}>
          <circle cx={x} cy="24" r="14" />
          <circle cx={x} cy="24" r="8" stroke="none" fill="#a9653c" />
        </g>
      ))}
      <ellipse cx="54" cy="43" rx="38" ry="31" />
      <g stroke="none">
        <ellipse cx="54" cy="53" rx="16" ry="12" fill="#ffe1b3" />
        {[39, 69].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="42" rx="4.4" ry="5.2" fill="#2d1612" />
            <circle cx={x - 1} cy="40" r="1.5" fill="white" />
          </g>
        ))}
        <ellipse cx="54" cy="49" rx="5" ry="3.5" fill="#371810" />
        <ellipse className="lips" cx="54" cy="57" rx="5" ry="2" fill="#371810" />
      </g>
    </svg>
  )
}

export default function Teddy({ open, greeting, onOpen, reduce, pose, talking, trigger }) {
  const canvas = useRef(null)
  const [ready, setReady] = useState(false)
  const [hover, setHover] = useState(false)
  const [walking, setWalking] = useState(false)
  const x = useMotionValue(0)

  useEffect(() => {
    let cancelled = false,
      release
    const node = canvas.current
    if (!node) return
    const fallback = () => setReady(false)
    node.addEventListener('webglcontextlost', fallback)
    import('../lib/teddy')
      .then(({ mountTeddy }) => {
        if (cancelled) return
        release = mountTeddy(node, pose)
        setReady(Boolean(release))
      })
      .catch(fallback)
    return () => {
      cancelled = true
      release?.()
      node.removeEventListener('webglcontextlost', fallback)
    }
  }, [pose, reduce])

  useEffect(() => {
    const change = (v) => {
      const span = Math.max(
        1,
        document.documentElement.clientWidth - (trigger.current?.offsetWidth || 96) - 36,
      )
      pose.current.shadow = Math.max(-0.75, Math.min(0.75, -0.75 - (1.5 * v) / span))
    }
    change(x.get())
    return x.on('change', change)
  }, [x, pose, trigger])

  // Walk close to the bottom edge. Hold still as soon as a visitor points at Sheikhu.
  useEffect(() => {
    let timer, trip
    const walk = () => {
      if (document.hidden || document.activeElement?.matches('input, textarea')) {
        timer = setTimeout(walk, 3500)
        return
      }
      const distance = Math.max(
        0,
        document.documentElement.clientWidth - trigger.current.offsetWidth - 36,
      )
      const to = x.get() < -distance / 2 ? 0 : -distance
      pose.current.facing = Math.sign(to - x.get())
      pose.current.walking = true
      setWalking(true)
      trip = animate(x, to, {
        duration: Math.max(1.6, Math.abs(to - x.get()) / 155),
        ease: 'linear',
        onComplete() {
          setWalking(false)
          pose.current.walking = false
          timer = setTimeout(walk, 15500)
        },
      })
    }
    const fit = () => {
      trip?.stop()
      if (x.get() < 0)
        x.set(Math.min(0, 36 + trigger.current.offsetWidth - document.documentElement.clientWidth))
      setWalking(false)
      pose.current.walking = false
      clearTimeout(timer)
      if (!open && !greeting && !hover && !reduce) timer = setTimeout(walk, 13000)
    }
    if (open || reduce) {
      if (reduce) x.set(0)
      else trip = animate(x, 0, { duration: 0.5, ease: [0.25, 0.8, 0.3, 1] })
    } else if (!hover && !greeting) {
      timer = setTimeout(walk, 7600)
    }
    window.addEventListener('resize', fit)
    return () => {
      clearTimeout(timer)
      trip?.stop()
      pose.current.walking = false
      setWalking(false)
      window.removeEventListener('resize', fit)
    }
  }, [open, greeting, hover, reduce, pose, trigger, x])

  return (
    <motion.button
      type="button"
      ref={trigger}
      style={{ x }}
      className={'sheikhu' + (walking ? ' walking' : '')}
      aria-label={open ? 'Wave to Sheikhu' : 'Chat with Sheikhu, Saif’s AI assistant'}
      aria-expanded={open}
      aria-controls="chat-panel"
      onClick={onOpen}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHover(true)
      }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.currentTarget.matches(':focus-visible')) setHover(true)
      }}
      onBlur={() => setHover(false)}
    >
      {!open && (
        <span className={'hello-bubble' + (greeting ? ' hello' : '')} aria-live="polite">
          {greeting ? 'Hello!' : 'Ask Sheikhu'}
        </span>
      )}
      <canvas
        ref={canvas}
        className="teddy-view"
        aria-hidden="true"
        width="288"
        height="288"
        hidden={!ready}
      />
      {!ready && <FlatTeddy waving={greeting} talking={talking} />}
    </motion.button>
  )
}
