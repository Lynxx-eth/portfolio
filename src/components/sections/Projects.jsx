import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Star, Loader2, AlertTriangle } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { useGithubRepos } from '../../hooks/useGithubRepos'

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

/** Placeholder cards shown while repos are loading. */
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

  const visible = useMemo(
    () => repos.filter((p) => matchesFilter(p, filter)),
    [repos, filter],
  )

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've Built"
          subtitle="Pulled live from my GitHub — every repository I publish shows up here automatically."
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

        {/* Loading state */}
        {status === 'loading' && (
          <>
            <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin" /> Fetching repositories from
              GitHub…
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </>
        )}

        {/* Fallback notice if the API was unreachable */}
        {status === 'error' && (
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-amber-400">
            <AlertTriangle className="h-4 w-4" /> Couldn’t reach GitHub right now —
            showing a saved selection.
          </div>
        )}

        {status !== 'loading' && (
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <GlassCard
                  key={p.github || p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 font-mono text-lg font-bold text-accent">
                      {p.title[0]}
                    </div>
                    <div className="flex items-center gap-2">
                      {typeof p.stars === 'number' && p.stars > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[11px] text-muted">
                          <Star className="h-3 w-3" /> {p.stars}
                        </span>
                      )}
                      {p.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-1 text-[11px] font-medium text-accent">
                          <Star className="h-3 w-3" /> Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>

                  {p.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
                    >
                      <Github className="h-4 w-4" /> Code
                    </a>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
                      >
                        <ExternalLink className="h-4 w-4" /> Live Demo
                      </a>
                    )}
                  </div>
                </GlassCard>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* View-all link */}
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
    </section>
  )
}
