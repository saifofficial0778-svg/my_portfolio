import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import Mark from './Mark'

const links = ['Home', 'Projects', 'About', 'Skills', 'Experience', 'Education']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    function update() {
      const active = sections
        .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.36)
        .at(-1)
      setCurrent(active?.id === 'open-source' ? 'projects' : active?.id || 'home')
      setScrolled(window.scrollY > 24)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    const outside = (e) => {
      if (!e.target.closest('.top-bar')) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])

  return (
    <header className={`top-bar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell header-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label="Mohd Saif, home"
          onClick={() => setOpen(false)}
        >
          <Mark />
          Saif<span>.</span>
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="nav"
          ref={menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {links.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              onClick={() => setOpen(false)}
              aria-current={current === label.toLowerCase() ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a href="#contact" className="action dark" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  )
}
