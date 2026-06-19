import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'

/**
 * 3D tilt card. Rotates toward the cursor (rotateX/rotateY), lifts a glare
 * highlight that tracks the pointer, and floats its content forward in Z.
 *
 * It is a SINGLE element (the grid item itself) and applies its own
 * perspective via `transformPerspective`, so callers can pass grid classes
 * like `col-span-2 lg:row-span-2` in `className` and they work as expected.
 * Entrance/layout props (initial, whileInView, layout, exit, onClick…) are
 * forwarded too. On touch devices onMouseMove never fires, so it stays flat.
 */
export default function GlassCard({
  children,
  className = '',
  glow = true,
  hud = true,
  intensity = 9,
  ...rest
}) {
  const ref = useRef(null)

  // Normalized pointer position within the card: -0.5 … 0.5
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 160, damping: 18 })
  const sy = useSpring(py, { stiffness: 160, damping: 18 })

  const rotateX = useTransform(sy, [-0.5, 0.5], [intensity, -intensity])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-intensity, intensity])
  const glareX = useTransform(sx, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(sy, [-0.5, 0.5], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(var(--accent) / 0.22), transparent 45%)`

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transformPerspective: 1000,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative overflow-hidden rounded-2xl panel-3d p-6 transition-shadow duration-300 ${
        hud ? 'hud' : ''
      } ${glow ? 'hover:shadow-extrude-hover' : ''} ${className}`}
      {...rest}
    >
      {/* Pointer-tracking glare */}
      <motion.div
        aria-hidden
        style={{ background: glare }}
        className="pointer-events-none absolute -inset-px z-[1] rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Top edge highlight for the "extruded" look */}
      <div className="pointer-events-none absolute inset-x-4 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      {/* Content floats forward in 3D space */}
      <div className="relative z-[2] [transform:translateZ(30px)]">{children}</div>
    </motion.div>
  )
}
