import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  ExternalLink,
  Star,
  Loader2,
  AlertTriangle,
  ArrowUpRight,
  X,
  FileText,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { useGithubRepos } from '../../hooks/useGithubRepos'
import { caseStudies } from '../../data/content'

const FILTERS = ['All', 'Featured', 'Web', 'Blockchain']

function matchesFilter(project, filter) {
  if (filter === 'All') return true
  if (filter === 'Featured') return project.featured
  const tech = project.tech.join(' ').toLowerCase()
  if (filter === 'Blockchain')
    return /solidity|rust|web3|ethers|wagmi|solana|graph|ipfs|hardhat|foundry|smart.?contract|defi|nft|token|crypto|bot/.test(
      tech,
    )
  if (filter === 'Web')
    return /react|next|node|fastapi|go|php|postgres|redis|typescript|javascript|vue|html|css|tailwind/.test(
      tech,
    )
  return true
}

function TechBadges({ tech }) {
  if (!tech?.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span
          key={t}
          className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-muted"
        >
          {t}
        </span>
      ))}
    </div>
  )
}

function CardLinks({ p, large = false }) {
  const hasStudy = Boolean(caseStudies[p.name])
  return (
    <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4">
      {hasStudy && (
        <Link
          to={`/projects/${p.name}`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-accent-2"
        >
          <FileText className="h-4 w-4" /> Case Study
        </Link>
      )}
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
      >
        <Github className="h-4 w-4" /> Code
      </a>
      {p.demo && (
        <a
          href={p.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
        >
          <ExternalLink className="h-4 w-4" /> Demo
        </a>
      )}
      {large && <ArrowUpRight className="ml-auto h-5 w-5 text-muted" />}
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl glass p-6">
      <div className="mb-4 h-12 w-12 rounded-xl bg-white/10" />
      <div className="mb-3 h-5 w-2/3 rounded bg-white/10" />
      <div className="mb-2 h-3 w-full rounded bg-white/5" />
      <div className="mb-4 h-3 w-4/5 rounded bg-white/5" />
      <div className="flex gap-2">
        <div className="h-6 w-16 rounded bg-white/5" />
        <div className="h-6 w-16 rounded bg-white/5" />
      </div>
    </div>
  )
}

export default function Projects() {
  const { repos, status } = useGithubRepos()
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(
    () => repos.filter((p) => matchesFilter(p, filter)),
    [repos, filter],
  )
  const featured = visible[0]
  const rest = visible.slice(1)

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index={3}
          eyebrow="Projects"
          title="Things I've Built"
          subtitle="Pulled live from my GitHub — every repository I publish shows up here automatically. Click a project for details."
        />

        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f
                  ? 'bg-gradient-to-r from-accent to-accent-2 text-bg shadow-glow'
                  : 'glass text-muted hover:text-ink'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {status === 'loading' && (
          <>
            <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin" /> Fetching repositories from
              GitHub…
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </>
        )}

        {status === 'error' && (
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-amber-400">
            <AlertTriangle className="h-4 w-4" /> Couldn’t reach GitHub right now —
            showing a saved selection.
          </div>
        )}

        {status !== 'loading' && (
          <div className="grid auto-rows-auto gap-5 lg:grid-cols-3">
            {/* Featured (spans 2×2 on desktop) */}
            {featured && (
              <GlassCard
                onClick={() => setSelected(featured)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="scanlines col-span-1 flex cursor-pointer flex-col lg:col-span-2 lg:row-span-2"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                    <Star className="h-3 w-3" /> Featured Project
                  </span>
                  {featured.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <Star className="h-3.5 w-3.5" /> {featured.stars}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-xl flex-1 text-sm leading-relaxed text-muted sm:text-base">
                  {featured.description}
                </p>
                <div className="mt-5">
                  <TechBadges tech={featured.tech} />
                </div>
                <CardLinks p={featured} large />
              </GlassCard>
            )}

            {/* Rest */}
            <AnimatePresence mode="popLayout">
              {rest.map((p) => (
                <GlassCard
                  key={p.github || p.title}
                  onClick={() => setSelected(p)}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="flex cursor-pointer flex-col"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 font-mono text-lg font-bold text-accent">
                      {p.title[0]}
                    </div>
                    {p.stars > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[11px] text-muted">
                        <Star className="h-3 w-3" /> {p.stars}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <div className="mt-4">
                    <TechBadges tech={p.tech.slice(0, 4)} />
                  </div>
                  <CardLinks p={p} />
                </GlassCard>
              ))}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Lynxx-eth?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold transition hover:text-accent hover:shadow-glow"
          >
            <Github className="h-4 w-4" /> View all repositories on GitHub
          </a>
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl panel-3d p-7"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-muted transition hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="tech-label text-[10px]">// project</span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {selected.description}
              </p>
              <div className="mt-5">
                <TechBadges tech={selected.tech} />
              </div>
              <CardLinks p={selected} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
