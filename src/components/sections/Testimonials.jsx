import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Marquee from '../ui/Marquee'
import { testimonials } from '../../data/content'

// "Founder, Web3 Labs" -> "Web3 Labs"
const companies = [
  ...new Set(testimonials.map((t) => t.title.split(', ')[1] || t.title)),
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = testimonials.length

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])

  // Auto-advance, paused by the cleanup whenever index changes.
  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const active = testimonials[index]

  return (
    <section id="testimonials" className="section-padding bg-grid-fade">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          index={6}
          eyebrow="Testimonials"
          title="What People Say"
          subtitle="A few kind words from people I've worked with."
        />

        <div className="relative">
          <div className="hud scanlines relative overflow-hidden rounded-3xl panel-3d p-8 sm:p-12">
            <Quote className="absolute -right-2 -top-2 h-24 w-24 text-accent/10" />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <p className="text-lg leading-relaxed text-ink sm:text-xl">
                  “{active.quote}”
                </p>
                <footer className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-bold text-bg">
                    {active.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <div className="font-semibold">{active.name}</div>
                    <div className="text-sm text-muted">{active.title}</div>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full glass transition hover:text-accent hover:shadow-glow"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-accent' : 'w-2 bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full glass transition hover:text-accent hover:shadow-glow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Trusted-by logo marquee */}
        <div className="mt-16">
          <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted">
            Trusted by teams at
          </p>
          <Marquee
            items={companies}
            speed={28}
            renderItem={(c) => (
              <span className="font-display text-xl font-bold uppercase tracking-wide text-muted/50 transition-colors hover:text-accent">
                {c}
              </span>
            )}
          />
        </div>
      </div>
    </section>
  )
}
