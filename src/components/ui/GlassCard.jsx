import { motion } from 'framer-motion'

/**
 * Reusable frosted-glass card with a gradient border, hover lift and an
 * optional accent glow. Wraps motion.div so callers can pass animation props.
 */
export default function GlassCard({ children, className = '', glow = true, ...rest }) {
  return (
    <motion.div
      className={`gradient-border group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 ${
        glow ? 'hover:shadow-glow' : ''
      } ${className}`}
      {...rest}
    >
      {/* Soft accent wash that brightens on hover. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {children}
    </motion.div>
  )
}
