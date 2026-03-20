import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext.jsx'
import { Github, Linkedin, Mail, ArrowRight, Download, ChevronDown, Terminal, Sparkles, Code2, Cpu } from 'lucide-react'
import HeroCanvas from './components/HeroCanvas.jsx'
import profileImg from '../../assets/1.jpeg'

const roles = ['Full Stack Developer', 'MERN Stack Dev', 'Problem Solver', 'ML Enthusiast']

export default function Hero() {
  const { isDarkMode } = useTheme()
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIndex]
    const handleTyping = () => {
      if (!isDeleting) {
        if (displayedText.length < current.length) {
          setDisplayedText(current.slice(0, displayedText.length + 1))
        } else {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
          return
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(current.slice(0, displayedText.length - 1))
        } else {
          setIsDeleting(false)
          setRoleIndex((i) => (i + 1) % roles.length)
        }
      }
    }
    const delay = isDeleting ? 30 : 60
    timeoutRef.current = setTimeout(handleTyping, delay)
    return () => clearTimeout(timeoutRef.current)
  }, [displayedText, isDeleting, roleIndex])

  const socialLinks = [
    { label: 'GitHub',   icon: Github,   href: 'https://github.com/shreya-jain12', ariaLabel: 'Visit my GitHub profile', color: 'hover:text-white' },
    { label: 'LinkedIn', icon: Linkedin,  href: 'https://www.linkedin.com/in/shreya-jain-725745303/', ariaLabel: 'Visit my LinkedIn profile', color: 'hover:text-blue-400' },
    { label: 'Email',    icon: Mail,      href: 'mailto:shreyajain5903@gmail.com', ariaLabel: 'Send me an email', color: 'hover:text-pink-400' },
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* === 3D CANVAS BACKGROUND === */}
      <div className="absolute inset-0 -z-20">
        <HeroCanvas />
      </div>

      {/* === LAYERED BACKGROUND EFFECTS === */}
      {/* Grid */}
      <div
        className="absolute inset-0 -z-15"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full -z-10"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full -z-10"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] -z-10"
        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 -z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(11,11,15,0.9))' }} />

      {/* === CONTENT === */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ===== LEFT: TEXT ===== */}
          <motion.div
            className="text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="section-label">
                <Sparkles size={12} />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-7xl font-extrabold mb-3 tracking-tight"
              style={{ 
                color: isDarkMode ? '#FFFFFF' : '#0F172A',
                lineHeight: 1.05, 
                letterSpacing: '-0.04em' 
              }}
            >
              Shreya Jain
            </motion.h1>

            {/* Gradient title */}
            <motion.div variants={itemVariants} className="mb-6">
              <span
                className="text-4xl md:text-5xl font-extrabold tracking-tight"
                style={{
                  background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #22D3EE)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '-0.03em',
                }}
              >
                Software Engineer
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg mb-6 leading-relaxed max-w-lg"
              style={{ color: '#9CA3AF' }}
            >
              Computer Science &amp; Engineering student crafting elegant,
              performant solutions at the intersection of design and code.
            </motion.p>

            {/* Typing Animation */}
            <motion.div variants={itemVariants} className="mb-8 h-8 flex items-center">
              <Terminal size={16} className="mr-2 flex-shrink-0" style={{ color: '#6366F1' }} />
              <span className="font-mono text-sm" style={{ color: '#22D3EE' }}>
                {displayedText}
              </span>
              <span className="typing-cursor ml-0.5" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
              <motion.a
                href="#projects"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="/Shreya_Jain.pdf"
                download
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={16} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#6B7280' }}>Connect</span>
              <div className="h-px flex-1 max-w-8" style={{ background: 'rgba(255,255,255,0.1)' }} />
              <div className="flex items-center gap-3">
                {socialLinks.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.ariaLabel}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <s.icon size={17} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ===== RIGHT: PHOTO CARD ===== */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
          >
            <div className="relative w-full max-w-sm mx-auto">
              {/* Outer glow ring */}
              <div
                className="absolute -inset-4 rounded-[2.5rem] -z-10 opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #22D3EE)',
                  filter: 'blur(30px)',
                  animation: 'pulse-glow 4s ease-in-out infinite',
                }}
              />

              {/* Photo card */}
              <motion.div
                className="relative rounded-[2rem] overflow-hidden"
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(12px)',
                  aspectRatio: '4/5',
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={profileImg}
                  alt="Shreya Jain"
                  className="w-full h-full object-cover object-center"
                  style={{ transition: 'transform 0.7s ease' }}
                />
                {/* Photo overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(11,11,15,0.6) 0%, transparent 50%)' }}
                />
              </motion.div>

              {/* Floating Badge: Full Stack */}
              <motion.div
                className="absolute -left-12 top-16 glass-strong px-4 py-3 rounded-2xl flex items-center gap-3"
                style={{ minWidth: 160 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))', border: '1px solid rgba(99,102,241,0.3)' }}>
                  <Code2 size={18} style={{ color: '#818CF8' }} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">Full Stack</p>
                  <p className="text-xs leading-tight" style={{ color: '#9CA3AF' }}>Developer</p>
                </div>
              </motion.div>

              {/* Floating Badge: AI/ML */}
              <motion.div
                className="absolute -right-10 bottom-20 glass-strong px-4 py-3 rounded-2xl flex items-center gap-3"
                style={{ minWidth: 148 }}
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.2), rgba(139,92,246,0.2))', border: '1px solid rgba(34,211,238,0.3)' }}>
                  <Cpu size={18} style={{ color: '#22D3EE' }} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">AI / ML</p>
                  <p className="text-xs leading-tight" style={{ color: '#9CA3AF' }}>Enthusiast</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <span className="text-xs font-medium" style={{ color: '#6B7280' }}>Scroll</span>
          <ChevronDown size={16} style={{ color: '#6366F1' }} />
        </motion.div>
      </div>
    </section>
  )
}
