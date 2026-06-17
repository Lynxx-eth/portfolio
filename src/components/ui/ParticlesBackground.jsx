import { useEffect, useRef } from 'react'

/**
 * Lightweight animated particle field on a single <canvas>. Particles drift,
 * connect with lines when near each other, and gently react to the cursor.
 * No external dependency — keeps the bundle small and fast.
 */
export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let particles = []
    const mouse = { x: -9999, y: -9999 }

    // Read the themed accent color from CSS variables so particles match
    // whatever accent the user has selected.
    const accent = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim()
      return v || '34 211 238'
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const density = Math.min(window.innerWidth, 1600) / 14
      const count = Math.floor(density)
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
      }))
    }

    const draw = () => {
      const rgb = accent()
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        // Wrap around edges.
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        // Subtle attraction toward the cursor.
        const dxm = mouse.x - p.x
        const dym = mouse.y - p.y
        const distM = Math.hypot(dxm, dym)
        if (distM < 160) {
          p.x += dxm * 0.004
          p.y += dym * 0.004
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgb(${rgb})`
        ctx.globalAlpha = 0.7
        ctx.fill()
        ctx.globalAlpha = 1

        // Connecting lines.
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgb(${rgb})`
            ctx.globalAlpha = (1 - dist / 120) * 0.25
            ctx.lineWidth = 0.6
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const onMouse = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseout', onLeave)

    if (!prefersReduced) {
      draw()
    } else {
      // Render a single static frame for reduced-motion users.
      draw()
      cancelAnimationFrame(raf)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-60"
    />
  )
}
