import { Check, Sparkles, ArrowUpRight } from 'lucide-react'
import { getIcon } from '../../lib/icons'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { services } from '../../data/content'

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index={5}
          eyebrow="Services"
          title="How I Can Help"
          subtitle="From a single landing page to a full Web3 product, I cover the whole stack."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = getIcon(service.icon, Sparkles)
            return (
              <GlassCard
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group/svc flex flex-col"
              >
                {/* Watermark index */}
                <span className="pointer-events-none absolute right-4 top-3 font-display text-5xl font-bold leading-none text-white/[0.05]">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Neon icon tile */}
                <span className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent shadow-[inset_0_0_22px_rgb(var(--accent)/0.25)] transition-all duration-500 group-hover/svc:rotate-[360deg] group-hover/svc:shadow-glow">
                  <Icon className="h-7 w-7" />
                </span>

                <h3 className="font-display text-xl font-bold uppercase tracking-wide">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Footer: animated accent line + CTA */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="relative h-px flex-1">
                    <span className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_10px_rgb(var(--accent)/0.6)] transition-all duration-500 group-hover/svc:w-full" />
                  </div>
                  <ArrowUpRight className="ml-3 h-5 w-5 text-muted transition-all duration-300 group-hover/svc:-translate-y-0.5 group-hover/svc:translate-x-0.5 group-hover/svc:text-accent" />
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
