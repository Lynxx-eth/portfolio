import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

import { useTheme } from './hooks/useTheme'
import { profile } from './data/content'

import LoadingScreen from './components/ui/LoadingScreen'
import CustomCursor from './components/ui/CustomCursor'
import CursorSpotlight from './components/ui/CursorSpotlight'
import ScrollProgress from './components/ui/ScrollProgress'
import ParticlesBackground from './components/ui/ParticlesBackground'
import Background3D from './components/ui/Background3D'
import CommandPalette from './components/ui/CommandPalette'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import GithubStats from './components/sections/GithubStats'
import Experience from './components/sections/Experience'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'

import ProjectDetail from './pages/ProjectDetail'

/** The single-page portfolio (all sections). */
function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GithubStats />
      <Experience />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  )
}

export default function App() {
  const theme = useTheme()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Keep the loader up briefly so the intro animation can play, then
    // wait for the window load event (fonts, etc.) — whichever is later.
    const minDelay = new Promise((res) => setTimeout(res, 1800))
    const windowLoad = new Promise((res) => {
      if (document.readyState === 'complete') res()
      else window.addEventListener('load', res, { once: true })
    })
    Promise.all([minDelay, windowLoad]).then(() => setLoading(false))
  }, [])

  // Lock scroll while the loader is visible.
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <>
      <Helmet>
        <title>{profile.name} — Full Stack & Blockchain Developer</title>
        <meta name="description" content={profile.tagline} />
      </Helmet>

      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {/* Decorative + utility layers */}
      <Background3D />
      <ParticlesBackground />
      <CursorSpotlight />
      <CustomCursor />
      <ScrollProgress />
      <CommandPalette theme={theme} />

      <Navbar theme={theme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>

      <Footer />
    </>
  )
}
