import { motion } from 'framer-motion'
import { Code2, Boxes, MapPin, Sparkles, Zap } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import CountUp from '../ui/CountUp'
import { about, profile } from '../../data/content'

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

export default function About() {
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index={1}
          eyebrow="About Me"
          title="Turning ideas into reliable software"
          subtitle="A bit about who I am and what I bring to the table."
        />

        {/* Bento grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {/* Intro — large tile */}
          <GlassCard
            {...fade}
            transition={{ duration: 0.5 }}
            className="col-span-2 lg:col-span-2 lg:row-span-2"
          >
            <div className="flex h-full flex-col">
              <span className="tech-label mb-3 text-[10px]">// whoami</span>
              <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                {about.intro.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
                  <Code2 className="h-3.5 w-3.5 text-accent" /> Full Stack
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
                  <Boxes className="h-3.5 w-3.5 text-accent-2" /> Web3
                </span>
              </div>
            </div>
          </GlassCard>

          {/* Avatar tile */}
          <GlassCard
            {...fade}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="col-span-2 flex items-center justify-center lg:col-span-2"
          >
            <div className="relative flex h-full min-h-[10rem] w-full items-center justify-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/15 to-accent-2/15 shadow-[inset_0_0_30px_rgb(var(--accent)/0.2)]">
                <span className="font-display text-4xl font-bold text-gradient">
                  {initials}
                </span>
              </div>
              <Sparkles className="absolute right-6 top-4 h-5 w-5 animate-float text-accent/60" />
              <Boxes className="absolute bottom-4 left-6 h-6 w-6 animate-float-slow text-accent-2/60" />
            </div>
          </GlassCard>

          {/* Stat tiles with count-up */}
          {about.highlights.map((h, i) => (
            <GlassCard
              key={h.label}
              {...fade}
              hud={false}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              className="text-center"
            >
              <CountUp
                value={h.value}
                className="font-display text-3xl font-bold text-gradient sm:text-4xl"
              />
              <div className="mt-1 text-xs text-muted">{h.label}</div>
            </GlassCard>
          ))}

          {/* Currently / focus tile */}
          <GlassCard
            {...fade}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="col-span-2 lg:col-span-2"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                <Zap className="h-5 w-5" />
              </span>
              <div>
                <span className="tech-label text-[10px]">// currently</span>
                <p className="mt-1 text-sm text-muted">
                  Building secure smart contracts and Web3 products, and shipping
                  full-stack apps from idea to production.
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Location tile */}
          <GlassCard
            {...fade}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-2 flex items-center gap-3 lg:col-span-2"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <span className="tech-label text-[10px]">// based</span>
              <p className="mt-1 font-medium">{profile.location}</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
