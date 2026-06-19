import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Github, Star, FolderGit2, Code2, Activity } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import CountUp from '../ui/CountUp'
import { useGithubRepos } from '../../hooks/useGithubRepos'
import { github } from '../../data/content'

// Brand-ish colors for common languages (falls back to accent gradient).
const LANG_COLOR = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Solidity: '#AA6746',
  Rust: '#dea584',
  Go: '#00ADD8',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  Shell: '#89e051',
}

export default function GithubStats() {
  const { repos, status } = useGithubRepos()

  const stats = useMemo(() => {
    const totalStars = repos.reduce((sum, r) => sum + (r.stars || 0), 0)
    const langCounts = {}
    repos.forEach((r) => {
      if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1
    })
    const languages = Object.entries(langCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
    const totalLang = languages.reduce((s, l) => s + l.count, 0) || 1
    return {
      repoCount: repos.length,
      totalStars,
      languages: languages.slice(0, 6).map((l) => ({
        ...l,
        pct: Math.round((l.count / totalLang) * 100),
      })),
      langTotal: languages.length,
      topLang: languages[0]?.name || '—',
    }
  }, [repos])

  const tiles = [
    { icon: FolderGit2, value: `${stats.repoCount}`, label: 'Public Repos' },
    { icon: Star, value: `${stats.totalStars}`, label: 'Total Stars' },
    { icon: Code2, value: `${stats.langTotal}`, label: 'Languages' },
    { icon: Activity, value: stats.topLang, label: 'Top Language' },
  ]

  return (
    <section id="stats" className="section-padding bg-grid-fade">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index={4}
          eyebrow="Activity"
          title="GitHub In Numbers"
          subtitle="A live snapshot of my open-source activity, pulled straight from the GitHub API."
        />

        {/* Stat tiles */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {tiles.map((t, i) => {
            const Icon = t.icon
            return (
              <GlassCard
                key={t.label}
                hud={false}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="text-center"
              >
                <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                {/^\d/.test(t.value) ? (
                  <CountUp
                    value={t.value}
                    className="font-display text-3xl font-bold text-gradient sm:text-4xl"
                  />
                ) : (
                  <div className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                    {t.value}
                  </div>
                )}
                <div className="mt-1 text-xs text-muted">{t.label}</div>
              </GlassCard>
            )
          })}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-5">
          {/* Language breakdown */}
          <GlassCard
            hud={false}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <span className="tech-label mb-4 block text-[10px]">// languages</span>
            {status === 'loading' && (
              <p className="text-sm text-muted">Loading languages…</p>
            )}
            <div className="space-y-3">
              {stats.languages.map((l) => (
                <div key={l.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: LANG_COLOR[l.name] || 'rgb(var(--accent))' }}
                      />
                      {l.name}
                    </span>
                    <span className="font-mono text-xs text-muted">{l.pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: LANG_COLOR[l.name] || 'rgb(var(--accent))' }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Contribution heatmap */}
          <GlassCard
            hud={false}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="tech-label text-[10px]">// contributions</span>
              <a
                href={`https://github.com/${github.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" /> @{github.username}
              </a>
            </div>
            <div className="overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/22d3ee/${github.username}`}
                alt={`${github.username} GitHub contribution chart`}
                loading="lazy"
                className="min-w-[640px] opacity-90"
              />
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
