import { useEffect, useRef, useState } from 'react'

/**
 * A soft accent-colored glow that follows the cursor across the whole page.
 * Pure visual sheen (pointer-events-none, low alpha). Disabled on touch.
 */
export default function CursorSpotlight() {
  const ref = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)

    const onMove = (e) => {
      if (ref.current) {
        ref.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgb(var(--accent) / 0.07), transparent 40%)`
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  if (!enabled) return null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] transition-[background] duration-200"
    />
  )
}
