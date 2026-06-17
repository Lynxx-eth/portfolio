import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin gradient bar fixed to the top of the viewport that fills as the user
 * scrolls through the page.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[80] h-1 w-full origin-left bg-gradient-to-r from-accent via-accent-2 to-accent"
    />
  )
}
