import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 → target when it scrolls into view. Preserves any
 * non-numeric prefix/suffix (e.g. "50+", "<1s", "∞"). If there's no number,
 * it just renders the value as-is.
 */
export default function CountUp({ value, duration = 1600, className = '' }) {
  const match = String(value).match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/)
  const ref = useRef(null)
  const started = useRef(false)
  const [display, setDisplay] = useState(
    match ? `${match[1]}0${match[3]}` : value,
  )

  useEffect(() => {
    if (!match) {
      setDisplay(value)
      return
    }
    const el = ref.current
    if (!el) return

    const [, prefix, numStr, suffix] = match
    const target = parseFloat(numStr)
    const decimals = (numStr.split('.')[1] || '').length

    const animate = () => {
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`)
        if (p < 1) requestAnimationFrame(tick)
        else setDisplay(`${prefix}${target.toFixed(decimals)}${suffix}`)
      }
      requestAnimationFrame(tick)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true
            animate()
          }
        })
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, duration]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
