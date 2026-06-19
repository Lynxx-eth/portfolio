import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Command } from 'lucide-react'
import { navLinks, profile } from '../../data/content'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import ThemeToggle from '../ui/ThemeToggle'

export default function Navbar({ theme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(navLinks.map((l) => l.id))
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    setOpen(false)
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    // If we're on a sub-page (e.g. a case study), go home first, then scroll.
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scroll, 90)
    } else {
      scroll()
    }
  }

  // Fire the same shortcut the command palette listens for.
  const openCommand = () =>
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }),
    )

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled ? 'glass-strong shadow-glass' : 'bg-transparent'
        } mx-4 sm:mx-6 lg:mx-auto`}
      >
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 font-mono text-lg font-extrabold tracking-tight"
        >
          <span className="text-gradient">{'<'}</span>
          <span>{profile.name.split(' ')[0]}</span>
          <span className="text-gradient">{'/>'}</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNav(link.id)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent to-accent-2"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={openCommand}
            aria-label="Open command palette"
            title="Command palette (Ctrl/⌘ + K)"
            className="hidden items-center gap-2 rounded-xl glass px-3 py-2 text-xs text-muted transition hover:text-accent sm:flex"
          >
            <Command className="h-3.5 w-3.5" />
            <kbd className="font-mono">⌘K</kbd>
          </button>
          <ThemeToggle {...theme} />
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              handleNav('contact')
            }}
            className="hidden rounded-xl bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-bg shadow-glow transition hover:opacity-90 sm:inline-block"
          >
            Hire Me
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full glass lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl glass-strong p-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className={`block w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      active === link.id
                        ? 'bg-accent/10 text-accent'
                        : 'text-muted hover:bg-white/5 hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
