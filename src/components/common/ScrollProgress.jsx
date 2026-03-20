import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { THEME, Z_INDEX } from '../../constants/config'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      className="scroll-progress-bar fixed top-0 left-0 right-0"
      style={{
        scaleX,
        height: 2,
        background: THEME.gradients.hero,
        transformOrigin: '0%',
        boxShadow: '0 0 10px rgba(99,102,241,0.8)',
        zIndex: Z_INDEX.progressBar,
      }}
      aria-hidden="true"
    />
  )
}
