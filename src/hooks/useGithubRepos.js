import { useEffect, useState } from 'react'
import { github, projects as fallbackProjects } from '../data/content'

const CACHE_KEY = 'gh-repos-cache-v2'
const CACHE_TTL = 1000 * 60 * 30 // 30 minutes

/** "monstajam-music-hub" -> "Monstajam Music Hub" */
function titleize(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()
}

/** Map a raw GitHub repo object into the shape the UI expects. */
function normalize(repo) {
  return {
    title: titleize(repo.name),
    name: repo.name,
    language: repo.language || null,
    description: repo.description || 'A project I built — open the repo for details.',
    tech: [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 6),
    github: repo.html_url,
    demo: repo.homepage || '',
    stars: repo.stargazers_count ?? 0,
    pushedAt: repo.pushed_at,
    fork: repo.fork,
    featured: github.pinned.includes(repo.name) || Boolean(repo.homepage),
  }
}

function process(rawList) {
  const pinnedRank = (name) => {
    const i = github.pinned.indexOf(name)
    return i === -1 ? Infinity : i
  }

  return rawList
    .filter((r) => !github.exclude.includes(r.name))
    .filter((r) => github.includeForks || !r.fork)
    .map(normalize)
    .sort((a, b) => {
      // Pinned repos first (in pinned order)...
      const pr = pinnedRank(a.name) - pinnedRank(b.name)
      if (pr !== 0) return pr
      // ...then by stars, then by most recently pushed.
      if (b.stars !== a.stars) return b.stars - a.stars
      return new Date(b.pushedAt) - new Date(a.pushedAt)
    })
}

/**
 * Fetches the user's public repos. Returns { repos, status }:
 *   status: 'loading' | 'ready' | 'error'
 * On error (e.g. API rate limit), falls back to the static projects list.
 */
export function useGithubRepos() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    // Serve from sessionStorage cache if it's fresh.
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
      if (cached && Date.now() - cached.time < CACHE_TTL) {
        setRepos(cached.repos)
        setStatus('ready')
        return
      }
    } catch {
      /* ignore malformed cache */
    }

    const url = `https://api.github.com/users/${github.username}/repos?per_page=100&sort=updated`

    fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        const processed = process(data)
        setRepos(processed)
        setStatus('ready')
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ time: Date.now(), repos: processed }),
          )
        } catch {
          /* storage may be full or unavailable */
        }
      })
      .catch(() => {
        if (cancelled) return
        // Graceful fallback to whatever is in content.js.
        setRepos(fallbackProjects)
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { repos, status }
}
