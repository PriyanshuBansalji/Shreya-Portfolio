import { useEffect, useRef } from 'react'
import { throttle } from '../../utils/animations'
import { PARTICLE_CONFIG } from '../../constants/config'

export default function ParticleBackground() {
  const containerRef = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles = []

    for (let i = 0; i < PARTICLE_CONFIG.count; i++) {
      const particle = document.createElement('div')
      particle.className = 'particle'
      const duration = Math.random() * (PARTICLE_CONFIG.maxDuration - PARTICLE_CONFIG.minDuration) + PARTICLE_CONFIG.minDuration
      particle.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        width: ${Math.random() * 2 + 1}px;
        height: ${Math.random() * 2 + 1}px;
        animation-duration: ${duration}s;
        animation-delay: ${Math.random() * 5}s;
      `
      container.appendChild(particle)
      particles.push({ el: particle, x: Math.random() * 100, y: Math.random() * 100 })
    }

    particlesRef.current = particles

    // Mouse interaction - throttled for performance
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const mouseX = e.clientX - rect.left
      const mouseY = e.clientY - rect.top

      particles.forEach(({ el }) => {
        const particleX = parseFloat(el.style.left)
        const particleY = parseFloat(el.style.top)
        const distance = Math.sqrt((mouseX - particleX) ** 2 + (mouseY - particleY) ** 2)

        if (distance < PARTICLE_CONFIG.touchDistance) {
          el.style.opacity = Math.max(0, 1 - distance / PARTICLE_CONFIG.touchDistance)
        } else {
          el.style.opacity = '0.5'
        }
      })
    }

    // Throttle mousemove to improve performance
    const throttledMouseMove = throttle(handleMouseMove, 30)
    
    window.addEventListener('mousemove', throttledMouseMove)
    return () => window.removeEventListener('mousemove', throttledMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -1 }}
    />
  )
}
