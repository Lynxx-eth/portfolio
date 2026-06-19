import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Github, ExternalLink, Check, Target, Layers } from 'lucide-react'
import { caseStudies, profile } from '../data/content'

const fade = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const study = caseStudies[slug]

  // Always start at the top when opening a case study.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!study) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="font-display text-3xl font-bold uppercase">Project not found</h1>
        <p className="text-muted">No case study exists for “{slug}”.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold transition hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    )
  }

  return (
    <article className="relative mx-auto max-w-4xl px-6 pb-28 pt-32 sm:px-10">
      <Helmet>
        <title>
          {study.title} — Case Study | {profile.name}
        </title>
        <meta name="description" content={study.tagline} />
      </Helmet>

      <Link
        to="/"
        onClick={() => setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 60)}
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      {/* Header */}
      <motion.header {...fade} transition={{ duration: 0.5 }}>
        <div
          className="mb-8 h-40 w-full rounded-3xl"
          style={{
            background: `linear-gradient(135deg, ${study.cover}33, transparent), radial-gradient(circle at 30% 30%, ${study.cover}55, transparent 60%)`,
            border: `1px solid ${study.cover}44`,
          }}
        />
        <span className="tech-label text-[11px]">
          // case study · {study.year}
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{study.tagline}</p>
        <p className="mt-2 font-mono text-sm text-accent">{study.role}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {study.github && (
            <a
              href={study.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-surface/40 px-5 py-2.5 text-sm font-semibold transition hover:text-accent hover:shadow-glow"
            >
              <Github className="h-4 w-4" /> View Code
            </a>
          )}
          {study.demo && (
            <a
              href={study.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-bg shadow-glow transition hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
        </div>
      </motion.header>

      {/* Results metrics */}
      {study.results?.length > 0 && (
        <motion.div
          {...fade}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12 grid grid-cols-3 gap-4"
        >
          {study.results.map((r) => (
            <div key={r.label} className="hud panel-3d p-5 text-center">
              <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                {r.metric}
              </div>
              <div className="mt-1 text-xs text-muted">{r.label}</div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Problem */}
      <Section icon={Target} title="The Problem">
        <p className="text-muted">{study.problem}</p>
      </Section>

      {/* Approach */}
      <Section icon={Check} title="The Approach">
        <ul className="space-y-3">
          {study.approach.map((a) => (
            <li key={a} className="flex items-start gap-3 text-muted">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Architecture */}
      <Section icon={Layers} title="Architecture">
        <ul className="space-y-3">
          {study.architecture.map((a) => (
            <li key={a} className="flex items-start gap-3 text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Tech stack */}
      <div className="mt-10 flex flex-wrap gap-2">
        {study.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <motion.section
      {...fade}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mt-12"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="font-display text-xl font-bold uppercase tracking-wide">
          {title}
        </h2>
      </div>
      <div className="leading-relaxed">{children}</div>
    </motion.section>
  )
}
