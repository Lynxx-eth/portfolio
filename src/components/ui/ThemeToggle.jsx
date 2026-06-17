import { motion } from 'framer-motion'
import { Moon, Sun, Palette } from 'lucide-react'

/**
 * Two small controls: a dark/light toggle and an accent-color cycler.
 * State + persistence live in the useTheme hook (lifted to App).
 */
export default function ThemeToggle({ mode, accent, toggleMode, cycleAccent }) {
  const accentDot = {
    cyan: 'bg-cyan-400',
    violet: 'bg-violet-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
  }[accent]

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={cycleAccent}
        aria-label="Change accent color"
        title="Change accent color"
        className="group relative flex h-9 w-9 items-center justify-center rounded-full glass transition hover:shadow-glow"
      >
        <Palette className="h-4 w-4 text-muted transition group-hover:text-accent" />
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-bg ${accentDot}`}
        />
      </button>

      <button
        onClick={toggleMode}
        aria-label="Toggle dark / light mode"
        title="Toggle dark / light mode"
        className="relative flex h-9 w-9 items-center justify-center rounded-full glass transition hover:shadow-glow"
      >
        <motion.span
          key={mode}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-accent"
        >
          {mode === 'dark' ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </motion.span>
      </button>
    </div>
  )
}
