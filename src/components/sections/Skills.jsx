import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { skills } from '../../data/content'

function SkillBar({ name, level }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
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
          eyebrow="Skills"
          title="My Technical Toolkit"
          subtitle="A broad, battle-tested stack spanning the full product lifecycle — frontend, backend, data, cloud and blockchain."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = Icons[group.icon] ?? Icons.Code2
            return (
              <GlassCard
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold">{group.category}</h3>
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
      </div>
    </section>
  )
}
