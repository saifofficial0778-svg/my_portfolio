import { memo, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, List } from 'lucide-react'
import ProjectCard from './ProjectCard'
import ProjectArt from './ProjectArt'
import { projects } from '../data/resume'

const count = projects.length
const clamp = (n, max = 1) => Math.min(max, Math.max(0, n))
const number = (n) => String(n).padStart(2, '0')
// Each quarter turn contains a cover flanked by two narrower pairs of detail views.
// The extra turns at both ends keep the spiral visible at the first and last stop.
const panels = Array.from({ length: count + 6 }, (_, i) => i - 3)
const Wheel = memo(function Wheel({ reduced, choose }) {
  return (
    <div className="camera" aria-hidden="true">
      <div className="helix">
        {(reduced ? projects.map((_, i) => i) : panels).map((n) => {
          const index = (n + count) % count
          const project = projects[index]
          return (reduced ? [0] : [-1, 0, 1]).map((side) => {
            const pos = n + (side * 33.5) / 90
            return (
              <div
                key={n + '-' + side}
                className={'facet' + (side ? ' flank' : '')}
                style={{ '--angle': pos * 90 + 'deg', '--lift': pos * 30 + '%', '--stop': n }}
                onClick={() => choose(index)}
              >
                <ProjectArt index={index} project={project} side={side} />
              </div>
            )
          })
        })}
      </div>
    </div>
  )
})

export default function Projects() {
  const reduced = useReducedMotion()
  const gallery = useRef(null),
    stage = useRef(null),
    dragged = useRef(false),
    touch = useRef(null)
  const [active, setActive] = useState(0)
  const [selected, select] = useState(null)
  const end = count + 0.35
  const overview = active === count
  const project = projects[active]

  useLayoutEffect(() => {
    if (reduced) return
    const host = gallery.current,
      pin = stage.current
    let frame = 0,
      current = -1,
      previous = -1
    const draw = () => {
      frame = 0
      const rect = host.getBoundingClientRect()
      if (host.classList.contains('outside')) return
      const offset = parseFloat(getComputedStyle(pin).top)
      const total = rect.height - pin.offsetHeight
      const target = total > 0 ? clamp((offset - rect.top) / total) * end : 0
      if (
        current < 0 ||
        Math.abs(current - target) < 0.002 ||
        rect.bottom < 0 ||
        rect.top > innerHeight
      )
        current = target
      else current += (target - current) * 0.235

      const zoom = clamp((current - count + 0.9) / 1.07)
      const ease = zoom * zoom * (3 - 2 * zoom)
      const turn = clamp(current, count - 1) + ease * 1.56
      const coordinates = {
        '--spin': -90 * turn + 'deg',
        '--pull': -30 * clamp(current, count - 1) + ease * 40 + '%',
        '--scale': 1 - ease * 0.66,
        '--tilt': -2 - 8 * ease + 'deg',
      }
      for (const [name, value] of Object.entries(coordinates)) pin.style.setProperty(name, value)
      const next = zoom > 0.5 ? count : Math.min(count - 1, Math.round(current))
      if (next !== previous) {
        setActive(next)
        previous = next
      }
      if (current !== target) frame = requestAnimationFrame(draw)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const visibility = new IntersectionObserver(
      ([entry]) => {
        host.classList.toggle('outside', !entry.isIntersecting)
        if (entry.isIntersecting) queue()
      },
      { rootMargin: '250px' },
    )
    visibility.observe(host)
    const observer = new ResizeObserver(queue)
    observer.observe(host)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [reduced, end])

  const choose = useCallback((i) => {
    if (!dragged.current) select(i)
  }, [])
  function go(index) {
    const next = clamp(index, reduced ? count - 1 : count)
    if (reduced) {
      setActive(next)
      return
    }
    const host = gallery.current,
      pin = stage.current
    const start =
      window.scrollY + host.getBoundingClientRect().top - parseFloat(getComputedStyle(pin).top)
    const destination = next === count ? end : next
    window.scrollTo({
      top: start + (destination / end) * (host.offsetHeight - pin.offsetHeight),
      behavior: 'smooth',
    })
  }
  function swipe(e) {
    if (!touch.current) return
    const dx = e.clientX - touch.current.x,
      dy = e.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
      dragged.current = true
      go(active + (dx < 0 ? 1 : -1))
    }
  }
  return (
    <section
      ref={gallery}
      id="projects"
      className={reduced ? 'reduced' : ''}
      style={{ '--steps': end }}
      aria-label="Selected projects"
      onKeyDown={(e) => {
        if (selected !== null) return
        if (e.key === 'ArrowRight') go(active + 1)
        if (e.key === 'ArrowLeft') go(active - 1)
      }}
    >
      <div className="pin" ref={stage} style={{ '--active': active }}>
        <div className="shell wheel-head">
          <h2>
            Selected work<span> ({number(count)})</span>
          </h2>
          <div className="wheel-controls">
            <button className="all-link" onClick={() => select('all')}>
              <List size={17} /> All projects
            </button>
            <button
              aria-label="Previous project"
              disabled={active === 0}
              className="round"
              onClick={() => go(active - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next project"
              disabled={active === (reduced ? count - 1 : count)}
              className="round"
              onClick={() => go(active + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="theatre"
          onPointerDown={(e) => {
            dragged.current = false
            touch.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerUp={swipe}
          onPointerCancel={() => {
            touch.current = null
          }}
        >
          <Wheel reduced={reduced} choose={choose} />
        </div>
        <div className="shell wheel-info">
          <div className="step-dots">
            {projects.map((item, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={'Go to ' + item.title}
                aria-current={active === i ? 'step' : undefined}
              >
                {number(i + 1)}
              </button>
            ))}
            <a href="#open-source">
              Skip tour <ArrowDown size={14} />
            </a>
          </div>
          <div className="caption" aria-live="polite" key={active}>
            <span className="mono">{project?.context || 'Project index'}</span>
            <h3>{project?.title || 'All projects'}</h3>
            <p>
              {project
                ? project.stack.slice(0, 4).join('  ·  ')
                : 'Backend, mobile and generative AI'}
            </p>
          </div>
          <button className="action dark" onClick={() => select(overview ? 'all' : active)}>
            {overview ? 'Browse all' : 'View project'} <ArrowUpRight />
          </button>
        </div>
      </div>
      {selected !== null && (
        <ProjectCard selected={selected} choose={select} close={() => select(null)} />
      )}
    </section>
  )
}
