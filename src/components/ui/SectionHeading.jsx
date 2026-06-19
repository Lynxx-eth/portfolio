import { motion } from 'framer-motion'
import ScrambleText from './ScrambleText'

/**
 * Bold, futuristic section heading: a bracketed mono eyebrow, a large layered
 * 3D display title with neon glow, an animated underline, and an optional
 * subtitle. Consistent alignment across every section.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  index,
  align = 'center',
}) {
  const centered = align === 'center'
  const alignment = centered ? 'items-center text-center' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-16 flex flex-col gap-4 ${alignment}`}
    >
      {eyebrow && (
        <span className="tech-label flex items-center gap-2">
          <span className="text-accent/50">[</span>
          {index != null && <span className="text-accent-2">{String(index).padStart(2, '0')}</span>}
          <span>// {eyebrow}</span>
          <span className="text-accent/50">]</span>
        </span>
      )}

      <ScrambleText
        as="h2"
        text={title}
        className="text-3d font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl md:text-6xl"
      />

      {/* Animated underline */}
      <div className={`flex ${centered ? 'justify-center' : 'justify-start'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '7rem' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glow-divider"
        />
      </div>

      {subtitle && (
        <p className="max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  )
}
