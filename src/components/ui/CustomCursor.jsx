import { useEffect, useRef, useState } from 'react'

/**
 * A two-part custom cursor: a small solid dot that tracks instantly and a
 * larger ring that trails with a spring. Grows when hovering interactive
 * elements. Automatically disabled on touch / coarse-pointer devices.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    document.body.classList.add('custom-cursor-active')

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let raf

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      }
    }

    // Ring follows with easing for a smooth trailing effect.
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      raf = requestAnimationFrame(animate)
    }

    const onOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, select, .cursor-grow')) {
        setHovering(true)
      }
    }
    const onOut = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, select, .cursor-grow')) {
        setHovering(false)
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent mix-blend-difference"
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[90] rounded-full border border-accent/70 transition-[width,height,margin,opacity] duration-200 ${
          hovering ? '-ml-6 -mt-6 h-12 w-12 opacity-100' : '-ml-4 -mt-4 h-8 w-8 opacity-60'
        }`}
      />
    </>
  )
}
