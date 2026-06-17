import { motion } from 'framer-motion'

/**
 * Consistent animated heading for each section: a small mono eyebrow label
 * and a large gradient-accented title.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-14 flex flex-col gap-3 ${alignment}`}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          {`// ${eyebrow}`}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  )
}
