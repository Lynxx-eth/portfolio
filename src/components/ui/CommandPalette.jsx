import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  CornerDownLeft,
  Moon,
  Sun,
  Palette,
  Download,
  ArrowRight,
} from 'lucide-react'
import { navLinks, socials, profile } from '../../data/content'
import { getIcon } from '../../lib/icons'

/**
 * ⌘K / Ctrl+K command palette. Jump to sections, toggle theme, cycle accent,
 * open socials. Fully keyboard-navigable.
 */
export default function CommandPalette({ theme }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const goSection = (id) => {
    setOpen(false)
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scroll, 90)
    } else {
      scroll()
    }
  }

  const actions = useMemo(() => {
    const nav = navLinks.map((l) => ({
      group: 'Navigate',
      label: l.label,
      keywords: `go ${l.label} section`,
      icon: ArrowRight,
      run: () => goSection(l.id),
    }))
    const themeActions = [
      {
        group: 'Theme',
        label: theme.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        keywords: 'theme dark light toggle',
        icon: theme.mode === 'dark' ? Sun : Moon,
        run: () => {
          theme.toggleMode()
          setOpen(false)
        },
      },
      {
        group: 'Theme',
        label: 'Cycle accent color',
        keywords: 'accent color cyan violet emerald amber',
        icon: Palette,
        run: () => theme.cycleAccent(),
      },
    ]
    const links = [
      {
        group: 'Links',
        label: 'Download CV',
        keywords: 'resume cv download',
        icon: Download,
        run: () => window.open(profile.resumeUrl, '_blank'),
      },
      ...socials.map((s) => ({
        group: 'Links',
        label: s.label,
        keywords: `social ${s.label}`,
        icon: getIcon(s.icon),
        run: () => window.open(s.url, '_blank'),
      })),
    ]
    return [...nav, ...themeActions, ...links]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.mode, location.pathname])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter((a) =>
      `${a.label} ${a.keywords}`.toLowerCase().includes(q),
    )
  }, [query, actions])

  // Global open/close shortcut.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Reset + focus when opened; lock scroll.
  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 40)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  const onListKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[active]?.run()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl panel-3d"
            onKeyDown={onListKey}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-5 w-5 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted/60"
              />
              <kbd className="hidden rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  No results for “{query}”.
                </p>
              )}
              {filtered.map((a, i) => {
                const Icon = a.icon
                return (
                  <button
                    key={`${a.group}-${a.label}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => a.run()}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      i === active ? 'bg-accent/15 text-accent' : 'text-ink hover:bg-white/5'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{a.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      {a.group}
                    </span>
                    {i === active && <CornerDownLeft className="h-3.5 w-3.5" />}
                  </button>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
