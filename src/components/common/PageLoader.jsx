import { motion } from 'framer-motion'
import { THEME, Z_INDEX, TIMING } from '../../constants/config'

export default function PageLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: THEME.colors.dark900 }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: TIMING.loaderExitDuration / 1000, ease: [0.25, 0.46, 0.45, 0.94] }}
      role="status"
      aria-label="Loading"
    >
      {/* Glow behind logo */}
      <div
        className="absolute w-48 h-48 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', filter: 'blur(30px)' }}
        aria-hidden="true"
      />

      {/* Logo */}
      <motion.div
        className="relative mb-8"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        aria-hidden="true"
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold"
          style={{ background: THEME.gradients.primary, boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
        >
          SJ
        </div>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        className="w-40 h-0.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.08)' }}
        aria-hidden="true"
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: THEME.gradients.glow }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </motion.div>

      <motion.p
        className="mt-4 text-xs font-medium tracking-widest uppercase"
        style={{ color: '#6B7280' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        aria-live="polite"
      >
        Loading...
      </motion.p>
    </motion.div>
  )
}
