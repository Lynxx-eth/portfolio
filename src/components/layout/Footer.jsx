import { ArrowUp } from 'lucide-react'
import * as Icons from 'lucide-react'
import { profile, socials, navLinks } from '../../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-surface/30 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Brand + blurb */}
          <div className="max-w-sm text-center md:text-left">
            <button
              onClick={() =>
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="font-mono text-xl font-extrabold"
            >
              <span className="text-gradient">{'<'}</span>
              {profile.name}
              <span className="text-gradient">{' />'}</span>
            </button>
            <p className="mt-3 text-sm text-muted">{profile.tagline}</p>
          </div>

          {/* Quick links */}
          <nav className="flex flex-col items-center gap-2 md:items-start">
            <h3 className="mb-1 font-semibold">Navigate</h3>
            {navLinks.slice(0, 5).map((l) => (
              <button
                key={l.id}
                onClick={() =>
                  document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <h3 className="font-semibold">Connect</h3>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = Icons[s.icon] ?? Icons.Link
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl glass transition hover:-translate-y-1 hover:text-accent hover:shadow-glow"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 rounded-full glass px-4 py-2 text-sm transition hover:text-accent hover:shadow-glow"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
