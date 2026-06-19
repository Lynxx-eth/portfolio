import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { getIcon } from '../../lib/icons'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import Marquee from '../ui/Marquee'
import { skills } from '../../data/content'

// Unique list of every technology for the marquee strip.
const allTech = [...new Set(skills.flatMap((g) => g.items.map((s) => s.name)))]

/** Map a 0–100 level to a short proficiency tier label. */
function tierFor(level) {
  if (level >= 90) return 'EXPERT'
  if (level >= 80) return 'ADVANCED'
  if (level >= 70) return 'PROFICIENT'
  return 'SKILLED'
}

/** A futuristic, segmented "meter" skill bar. */
function SkillBar({ name, level }) {
  return (
    <div className="group/skill">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium transition-colors group-hover/skill:text-accent">
          {name}
        </span>
        <span className="font-mono text-[11px]">
          <span className="text-muted">{tierFor(level)}</span>{' '}
          <span className="text-accent">{level}%</span>
        </span>
      </div>

      <div className="relative h-2.5 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
        {/* Animated neon fill */}
        <motion.div
          className="relative h-full rounded-full bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_14px_rgb(var(--accent)/0.7)]"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          {/* Moving shimmer sweep */}
          <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.55)_50%,transparent_70%)] bg-[length:200%_100%]" />
          {/* Bright leading edge */}
          <span className="absolute right-0 top-1/2 h-3 w-1 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgb(var(--accent))]" />
        </motion.div>

        {/* Segment ticks overlay — gives the digital-meter look */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent 0 7px, rgb(var(--bg)) 7px 9px)',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-grid-fade">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index={2}
          eyebrow="Skills"
          title="My Technical Toolkit"
          subtitle="A broad, battle-tested stack spanning the full product lifecycle — frontend, backend, data, cloud and blockchain."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = getIcon(group.icon, Code2)
            return (
              <GlassCard
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group/card"
              >
                {/* Header */}
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent shadow-[inset_0_0_18px_rgb(var(--accent)/0.25)] transition-transform duration-500 group-hover/card:rotate-[360deg]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                        {group.category}
                      </h3>
                      <span className="tech-label text-[10px]">
                        {group.items.length} modules
                      </span>
                    </div>
                  </div>
                  {/* Watermark index */}
                  <span className="font-display text-4xl font-bold leading-none text-white/[0.06]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="space-y-4">
                  {group.items.map((s) => (
                    <SkillBar key={s.name} {...s} />
                  ))}
                </div>
              </GlassCard>
            )
          })}
        </div>

        {/* Infinite tech marquee */}
        <div className="mt-14">
          <Marquee
            items={allTech}
            speed={45}
            renderItem={(t) => (
              <span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-accent">
                {t}
              </span>
            )}
          />
        </div>
      </div>
    </section>
  )
}
