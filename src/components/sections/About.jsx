import { motion } from 'framer-motion'
import { Code2, Boxes, Sparkles } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { about, profile } from '../../data/content'

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="Turning ideas into reliable software"
          subtitle="A bit about who I am and what I bring to the table."
        />

        <div className="grid items-center gap-10 lg:grid-cols-5">
          {/* Portrait / visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="gradient-border relative mx-auto aspect-square max-w-sm overflow-hidden rounded-3xl glass">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 to-accent-2/10">
                {/* Replace with a real photo: put it in /public and use <img/> */}
                <span className="font-mono text-7xl font-extrabold text-gradient">
                  {profile.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
              <div className="pointer-events-none absolute inset-0 animate-float">
                <Sparkles className="absolute right-6 top-6 h-6 w-6 text-accent/60" />
                <Boxes className="absolute bottom-8 left-6 h-7 w-7 text-accent-2/60" />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {about.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
                <Code2 className="h-4 w-4 text-accent" /> Full Stack
              </span>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
                <Boxes className="h-4 w-4 text-accent-2" /> Web3 &amp; Blockchain
              </span>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
                📍 {profile.location}
              </span>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {about.highlights.map((h, i) => (
                <GlassCard
                  key={h.label}
                  glow={false}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="!p-4 text-center"
                >
                  <div className="text-2xl font-extrabold text-gradient sm:text-3xl">
                    {h.value}
                  </div>
                  <div className="mt-1 text-xs text-muted">{h.label}</div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
