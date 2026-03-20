import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './CursorFollower.css'

/* ============================================
   CONSTANTS & CONFIG
   ============================================ */
const CURSOR_CONFIG = {
  MAX_TRAILS: 25,
  TRAIL_TIMEOUT: 900,
  TRAIL_INTERVAL: 15,
  RIPPLE_TIMEOUT: 700,
  Z_INDEX: 2147483647,
}

const COLOR_OPTIONS = [
  { main: 'rgba(99,102,241,0.8)', glow: 'rgba(99,102,241,0.7)', shadow: 'rgba(99,102,241,0.4)' },
  { main: 'rgba(139,92,246,0.8)', glow: 'rgba(139,92,246,0.7)', shadow: 'rgba(139,92,246,0.4)' },
  { main: 'rgba(236,72,153,0.6)', glow: 'rgba(236,72,153,0.5)', shadow: 'rgba(236,72,153,0.3)' },
]

const INTERACTIVE_SELECTORS = 'a, button, input, textarea, [role="button"], .glass, .glass-border'

export default function CursorFollower() {
  const cursorRef = useRef(null)
  const cursorOutlineRef = useRef(null)
  const trailRef = useRef([])
  const rippleRef = useRef([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const mousePosRef = useRef({ x: 0, y: 0 })
  const lastTrailTimeRef = useRef(0)
  const velocityRef = useRef({ x: 0, y: 0 })
  const controllerRef = useRef(new AbortController())
  const observerRef = useRef(null)
  const timeoutsRef = useRef(new Set())
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Early exit if user prefers reduced motion
  useEffect(() => {
    if (prefersReducedMotion) {
      document.documentElement.classList.remove('cursor-follower-active')
      return
    }
    document.documentElement.classList.add('cursor-follower-active')
    return () => document.documentElement.classList.remove('cursor-follower-active')
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion) return

    const signal = controllerRef.current.signal

    const handleMouseMove = (e) => {
      const deltaX = e.clientX - mousePosRef.current.x
      const deltaY = e.clientY - mousePosRef.current.y
      velocityRef.current = { x: deltaX, y: deltaY }
      
      mousePosRef.current = { x: e.clientX, y: e.clientY }
      setMousePosition({ x: e.clientX, y: e.clientY })

      // Create optimized trail effect with velocity-based sizing
      const now = Date.now()
      if (now - lastTrailTimeRef.current > CURSOR_CONFIG.TRAIL_INTERVAL) {
        lastTrailTimeRef.current = now
        
        if (trailRef.current.length < CURSOR_CONFIG.MAX_TRAILS) {
          const trail = document.createElement('div')
          trail.className = 'cursor-trail'
          const speed = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
          const randomSize = Math.random() * 5 + (speed > 0 ? 2 : 1)
          const color = COLOR_OPTIONS[Math.floor(Math.random() * COLOR_OPTIONS.length)]
          
          trail.style.cssText = `
            position: fixed;
            width: ${randomSize}px;
            height: ${randomSize}px;
            background: radial-gradient(circle at 30% 30%, ${color.main}, rgba(139,92,246,0.2));
            border-radius: 50%;
            pointer-events: none;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            transform: translate(-50%, -50%);
            animation: trailFade 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
            box-shadow: 0 0 20px ${color.glow}, 0 0 40px ${color.shadow};
            z-index: ${CURSOR_CONFIG.Z_INDEX - 1};
            filter: drop-shadow(0 0 8px ${color.shadow});
          `
          document.body.appendChild(trail)
          trailRef.current.push(trail)

          const trailTimeout = setTimeout(() => {
            if (trail.parentNode) trail.remove()
            trailRef.current = trailRef.current.filter((t) => t !== trail)
          }, CURSOR_CONFIG.TRAIL_TIMEOUT)
          
          timeoutsRef.current.add(trailTimeout)
        }
      }
    }

    const handleMouseEnterLink = () => setIsHovering(true)
    const handleMouseLeaveLink = () => setIsHovering(false)
    
    const handleMouseDown = (e) => {
      setIsClicking(true)
      
      // Create enhanced click ripple effect
      const ripple = document.createElement('div')
      ripple.className = 'cursor-ripple'
      ripple.style.cssText = `
        position: fixed;
        width: 25px;
        height: 25px;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        transform: translate(-50%, -50%);
        border: 2px solid rgba(99, 102, 241, 0.9);
        border-radius: 50%;
        pointer-events: none;
        animation: rippleExpand 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        background: radial-gradient(circle, rgba(99,102,241,0.2), transparent);
        box-shadow: 0 0 20px rgba(99,102,241,0.5), inset 0 0 20px rgba(99,102,241,0.2);
        z-index: ${CURSOR_CONFIG.Z_INDEX};
      `
      document.body.appendChild(ripple)
      rippleRef.current.push(ripple)

      const rippleTimeout = setTimeout(() => {
        if (ripple.parentNode) ripple.remove()
        rippleRef.current = rippleRef.current.filter((r) => r !== ripple)
        timeoutsRef.current.delete(rippleTimeout)
      }, CURSOR_CONFIG.RIPPLE_TIMEOUT)
      
      timeoutsRef.current.add(rippleTimeout)
    }
    
    const handleMouseUp = () => setIsClicking(false)

    // Add event listeners with AbortController for cleanup
    window.addEventListener('mousemove', handleMouseMove, { signal })
    window.addEventListener('mousedown', handleMouseDown, { signal })
    window.addEventListener('mouseup', handleMouseUp, { signal })

    // Track interactive elements and listeners
    const elementListenerMap = new WeakMap()

    const addListenersToElements = () => {
      const interactiveElements = document.querySelectorAll(INTERACTIVE_SELECTORS)
      interactiveElements.forEach((el) => {
        if (!elementListenerMap.has(el)) {
          el.addEventListener('mouseenter', handleMouseEnterLink, { signal })
          el.addEventListener('mouseleave', handleMouseLeaveLink, { signal })
          elementListenerMap.set(el, true)
        }
      })
    }

    addListenersToElements()

    // Re-add listeners when DOM changes with debounce
    let mutationTimeout
    const handleMutation = () => {
      clearTimeout(mutationTimeout)
      mutationTimeout = setTimeout(addListenersToElements, 500)
      timeoutsRef.current.add(mutationTimeout)
    }

    observerRef.current = new MutationObserver(handleMutation)
    observerRef.current.observe(document.body, { 
      childList: true, 
      subtree: true,
      // Optimize observer - don't track text content changes
      characterData: false,
      attributes: false
    })

    return () => {
      // Cleanup all timeouts
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout))
      timeoutsRef.current.clear()

      // Stop mutation observer
      if (observerRef.current) {
        observerRef.current.disconnect()
        observerRef.current = null
      }

      // Abort all listeners
      controllerRef.current.abort()
      controllerRef.current = new AbortController()

      // Clean up DOM elements
      trailRef.current.forEach(trail => {
        if (trail.parentNode) trail.remove()
      })
      trailRef.current = []

      rippleRef.current.forEach(ripple => {
        if (ripple.parentNode) ripple.remove()
      })
      rippleRef.current = []
    }
  }, [prefersReducedMotion])

  return (
    <>
      {/* Main cursor dot - enhanced */}
      <motion.div
        ref={cursorRef}
        className={`fixed w-5 h-5 pointer-events-none mix-blend-lighten cursor-main ${
          isClicking ? 'clicking' : ''
        }`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          background: isHovering
            ? 'radial-gradient(circle at 35% 35%, rgba(99,102,241,0.98) 0%, rgba(139,92,246,0.8) 40%, rgba(236,72,153,0.3) 100%)'
            : 'radial-gradient(circle at 35% 35%, rgba(99,102,241,0.85) 0%, rgba(139,92,246,0.6) 50%, rgba(99,102,241,0) 100%)',
          borderRadius: '50%',
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.7 : 1})`,
          transition: 'background 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.25s ease-out',
          zIndex: CURSOR_CONFIG.Z_INDEX,
          filter: 'drop-shadow(0 0 10px rgba(99,102,241,0.6))',
        }}
        animate={isHovering ? { scale: 1.7 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />

      {/* Outer ring cursor - enhanced with rotation */}
      <motion.div
        ref={cursorOutlineRef}
        className={`fixed w-14 h-14 pointer-events-none cursor-outline rounded-full ${
          isHovering ? 'rotating' : ''
        }`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          borderColor: isHovering ? 'rgba(139, 92, 246, 0.7)' : 'rgba(99, 102, 241, 0.4)',
          transform: 'translate(-50%, -50%)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          zIndex: CURSOR_CONFIG.Z_INDEX,
        }}
        animate={{
          scale: isHovering ? 1.35 : 1,
          borderColor: isHovering ? 'rgba(236, 72, 153, 0.7)' : 'rgba(99, 102, 241, 0.4)',
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      />

      {/* Enhanced multi-layer glow on hover */}
      {isHovering && (
        <>
          {/* Inner glow pulse */}
          <motion.div
            className="fixed rounded-full pointer-events-none"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              width: '100px',
              height: '100px',
              background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 65%)',
              transform: 'translate(-50%, -50%)',
              zIndex: CURSOR_CONFIG.Z_INDEX - 1,
              backdropFilter: 'blur(1px)',
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 0.95, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Mid-layer glow */}
          <motion.div
            className="fixed rounded-full pointer-events-none"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              width: '150px',
              height: '150px',
              background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 60%)',
              transform: 'translate(-50%, -50%)',
              zIndex: CURSOR_CONFIG.Z_INDEX - 2,
              backdropFilter: 'blur(2px)',
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Outer glow */}
          <motion.div
            className="fixed rounded-full pointer-events-none"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 60%)',
              transform: 'translate(-50%, -50%)',
              zIndex: CURSOR_CONFIG.Z_INDEX - 3,
            }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </>
      )}
    </>
  )
}
