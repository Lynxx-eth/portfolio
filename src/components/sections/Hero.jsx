import { useEffect, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, ChevronDown, Terminal } from 'lucide-react'
import { getIcon } from '../../lib/icons'
import { profile, socials } from '../../data/content'
import Magnetic from '../ui/Magnetic'

// Heavy WebGL scene — lazy-loaded so it never blocks first paint.
const Hero3D = lazy(() => import('../ui/Hero3D'))

/** Simple typewriter that cycles through profile.titles. */
function useTypewriter(words, speed = 90, pause = 1600) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          )
        },
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, speed, pause])

  return text
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

/** Decorative HUD corner bracket. */
function Corner({ className }) {
  return (
    <span
      className={`absolute h-10 w-10 border-accent/50 ${className}`}
      aria-hidden="true"
    />
  )
}

export default function Hero() {
  const typed = useTypewriter(profile.titles)
  const stack = ['JavaScript', 'TypeScript', 'Solidity', 'Rust', 'Go', 'Python']

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 sm:px-10 lg:px-16"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px]" />

      {/* WebGL 3D crystal (lazy) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* HUD corner brackets framing the viewport */}
      <div className="pointer-events-none absolute inset-5 hidden md:block">
        <Corner className="left-0 top-0 border-l-2 border-t-2 animate-glow-pulse" />
        <Corner className="right-0 top-0 border-r-2 border-t-2 animate-glow-pulse" />
        <Corner className="bottom-0 left-0 border-b-2 border-l-2 animate-glow-pulse" />
        <Corner className="bottom-0 right-0 border-b-2 border-r-2 animate-glow-pulse" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Status strip */}
        <motion.div
          variants={item}
          className="mb-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted"
        >
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            System Online
          </span>
          <span className="text-white/20">//</span>
          <span>{profile.location}</span>
          {profile.availableForWork && (
            <>
              <span className="text-white/20">//</span>
              <span className="text-accent">Available for Work</span>
            </>
          )}
        </motion.div>

        <motion.p
          variants={item}
          className="mb-3 font-mono text-sm tracking-widest text-accent"
        >
          {'// Hi, my name is'}
        </motion.p>

        {/* Bold animated-gradient 3D name */}
        <motion.h1
          variants={item}
          className="animate-gradient-x bg-gradient-to-r from-accent via-white to-accent-2 bg-[length:200%_auto] bg-clip-text font-display text-6xl font-bold uppercase leading-[0.9] tracking-tight text-transparent [filter:drop-shadow(0_3px_12px_rgb(var(--accent)/0.45))] sm:text-7xl md:text-8xl"
        >
          {profile.name}
        </motion.h1>

        {/* Terminal-style role line */}
        <motion.div
          variants={item}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-surface/40 px-4 py-2.5 font-mono text-base backdrop-blur-md sm:text-lg"
        >
          <Terminal className="h-4 w-4 text-accent-2" />
          <span className="text-muted">~/lynxx</span>
          <span className="text-accent-2">$</span>
          <span className="font-semibold text-gradient">{typed}</span>
          <span className="inline-block h-5 w-[3px] animate-pulse bg-accent" />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-base text-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Magnetic>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-bg shadow-neon transition hover:scale-[1.03]"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-surface/40 px-8 py-4 font-display text-sm font-bold uppercase tracking-wider backdrop-blur-md transition hover:border-accent hover:text-accent hover:shadow-glow"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </Magnetic>
        </motion.div>

        {/* Socials */}
        <motion.div variants={item} className="mt-10 flex items-center gap-4">
          {socials.map((s) => {
            const Icon = getIcon(s.icon)
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted transition hover:-translate-y-1 hover:text-accent"
              >
                <Icon className="h-6 w-6" />
              </a>
            )
          })}
        </motion.div>

        {/* Tech stack strip */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70"
        >
          {stack.map((t, i) => (
            <span key={t} className="flex items-center gap-3">
              {i > 0 && <span className="text-accent/40">+</span>}
              <span className="transition-colors hover:text-accent">{t}</span>
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="flex flex-col items-center gap-1 text-muted"
        >
          <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
