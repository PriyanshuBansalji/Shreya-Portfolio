import { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from './context/ThemeContext.jsx'
import { TIMING } from './constants/config.js'
import { addJsonLd, PORTFOLIO_STRUCTURED_DATA } from './utils/seo.js'
import Navbar from './components/common/Navbar'
import Hero from './components/sections/Hero'

// Lazy load section components for better performance
const About = lazy(() => import('./components/sections/About'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Experience = lazy(() => import('./components/sections/Experience'))
const Achievements = lazy(() => import('./components/sections/Achievements'))
const Certifications = lazy(() => import('./components/sections/Certifications'))
const Contact = lazy(() => import('./components/sections/Contact'))
const Footer = lazy(() => import('./components/common/Footer'))
import ParticleBackground from './components/common/ParticleBackground'
import CursorFollower from './components/common/CursorFollower'
import PageLoader from './components/common/PageLoader'
import ScrollProgress from './components/common/ScrollProgress'
import ErrorBoundary from './components/common/ErrorBoundary'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const { isDarkMode } = useTheme()

  useEffect(() => {
    // Add structured data for SEO
    addJsonLd(PORTFOLIO_STRUCTURED_DATA)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, TIMING.loaderDuration)
    return () => clearTimeout(timer)
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-white transition-colors duration-500">
        <AnimatePresence mode="wait">
          {isLoading && <PageLoader key="loader" />}
        </AnimatePresence>

        {!isLoading && (
          <>
            <ParticleBackground />
            <CursorFollower />
            <ScrollProgress />

            <Navbar />

          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Hero />
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <About />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Skills />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Projects />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Experience />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Achievements />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Certifications />
            </Suspense>
            
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center" />}>
              <Contact />
            </Suspense>
          </motion.main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </>
      )}
      </div>
    </ErrorBoundary>
  )
}

export default App
