import { motion } from 'framer-motion'
import { profile } from '../../data/content'

/**
 * Full-screen intro loader. Parent (App) controls how long it stays up and
 * unmounts it via AnimatePresence for a smooth fade-out.
 */
export default function LoadingScreen() {
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.div
        className="relative flex h-28 w-28 items-center justify-center rounded-2xl glass shadow-glow"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Rotating ring */}
        <motion.span
          className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-accent border-r-accent-2"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
        <span className="text-3xl font-extrabold text-gradient font-mono">
          {initials}
        </span>
      </motion.div>

      <motion.p
        className="mt-8 font-mono text-sm tracking-[0.3em] text-muted uppercase"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Loading
      </motion.p>

      {/* Progress bar */}
      <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
