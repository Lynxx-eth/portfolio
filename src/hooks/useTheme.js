import { useEffect, useState, useCallback } from 'react'

const ACCENTS = ['cyan', 'violet', 'emerald', 'amber']

/**
 * Manages dark/light mode + accent color, persisting both to localStorage
 * and reflecting them onto the <html> element so CSS variables update.
 */
export function useTheme() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme-mode') || 'dark'
  })
  const [accent, setAccent] = useState(() => {
    if (typeof window === 'undefined') return 'cyan'
    return localStorage.getItem('theme-accent') || 'cyan'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', mode === 'dark')
    root.classList.toggle('light', mode === 'light')
    localStorage.setItem('theme-mode', mode)
  }, [mode])

  useEffect(() => {
    const root = document.documentElement
    // 'cyan' is the default (no data-attribute needed).
    if (accent === 'cyan') root.removeAttribute('data-accent')
    else root.setAttribute('data-accent', accent)
    localStorage.setItem('theme-accent', accent)
  }, [accent])

  const toggleMode = useCallback(
    () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    [],
  )

  const cycleAccent = useCallback(() => {
    setAccent((a) => {
      const next = ACCENTS[(ACCENTS.indexOf(a) + 1) % ACCENTS.length]
      return next
    })
  }, [])

  return { mode, accent, toggleMode, cycleAccent, accents: ACCENTS, setAccent }
}
