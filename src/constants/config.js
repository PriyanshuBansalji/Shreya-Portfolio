/**
 * Global Configuration & Constants
 * Centralized values for colors, timings, z-indexes, and animation configs
 */

export const THEME = {
  colors: {
    indigo: 'rgba(99, 102, 241, 0.8)',
    indigoDim: 'rgba(99, 102, 241, 0.4)',
    purple: 'rgba(139, 92, 246, 0.8)',
    purpleDim: 'rgba(139, 92, 246, 0.6)',
    pink: 'rgba(236, 72, 153, 0.6)',
    cyan: 'rgba(34, 211, 238, 0.06)',
    white: '#FFFFFF',
    dark900: '#0B0B0F',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
    glow: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
    hero: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #22D3EE 100%)',
    button: 'linear-gradient(90deg, rgba(255,255,255,0.15), transparent)',
  },
}

export const Z_INDEX = {
  background: -20,
  overlay: 10,
  navbar: 50,
  loader: 9999,
  progressBar: 9998,
  cursor: 2147483647,
  cursorTrail: 2147483646,
  modal: 50,
}

export const TIMING = {
  // Animation durations
  fast: 0.2,
  normal: 0.4,
  smooth: 0.7,

  // Cursor follower timings
  trailInterval: 15,
  trailTimeout: 900,
  rippleTimeout: 700,

  // Particle background
  particleCount: 50,
  particleDuration: { min: 10, max: 30 },
  particleTouchDistance: 100,

  // Navbar
  scrollThreshold: 40,
  scrollThrottleDelay: 30,

  // Page loader
  loaderDuration: 1000,
  loaderExitDuration: 500,
}

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

export const EASING = {
  easeOutCubic: [0.215, 0.61, 0.355, 1],
  easeInOutCubic: [0.645, 0.045, 0.355, 1],
  easeOutQuart: [0.165, 0.84, 0.44, 1],
  easeInOutQuart: [0.77, 0, 0.175, 1],
  easeOutQuint: [0.23, 1, 0.32, 1],
  easeInOutQuint: [0.86, 0, 0.07, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeOutCirc: [0, 0.55, 0.45, 1],
  smooth: [0.25, 0.46, 0.45, 0.94],
}

export const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/shreya-jain12', ariaLabel: 'Visit GitHub profile' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shreya-jain-725745303/', ariaLabel: 'Visit LinkedIn profile' },
  { label: 'Email', href: 'mailto:shreyajain5903@gmail.com', ariaLabel: 'Send email' },
]

export const CURSOR_CONFIG = {
  maxTrails: 25,
  trailTimeout: 900,
  trailInterval: 15,
  rippleTimeout: 700,
  zIndex: Z_INDEX.cursor,
}

export const PARTICLE_CONFIG = {
  count: 50,
  minDuration: 10,
  maxDuration: 30,
  touchDistance: 100,
}

export const SCROLL_CONFIG = {
  threshold: 40,
  throttleDelay: 30,
  sections: ['about', 'skills', 'projects', 'experience', 'contact'],
}
