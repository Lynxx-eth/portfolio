import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { experience } from '../../data/content'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-grid-fade">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index={4}
          eyebrow="Experience"
          title="My Journey So Far"
          subtitle="Roles and milestones that shaped how I build."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-full w-0.5 bg-gradient-to-b from-accent via-accent-2 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((exp, i) => {
              const left = i % 2 === 0
              return (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col sm:flex-row sm:items-center ${
                    left ? '' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <span className="absolute left-4 top-2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent shadow-glow sm:left-1/2">
                    <Briefcase className="h-4 w-4" />
                  </span>

                  {/* Card */}
                  <div
                    className={`ml-12 w-full sm:ml-0 sm:w-1/2 ${
                      left ? 'sm:pr-12' : 'sm:pl-12'
                    }`}
                  >
                    <div className="hud panel-3d p-6 transition hover:shadow-extrude-hover">
                      <span className="font-mono text-xs uppercase tracking-widest text-accent">
                        {exp.period}
                      </span>
                      <h3 className="mt-2 text-lg font-bold">{exp.role}</h3>
                      <p className="text-sm font-medium text-accent-2">{exp.company}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {exp.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Spacer for the empty side on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
