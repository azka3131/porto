import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

const SPLASH_KEY = 'ina_portfolio_splash_seen'

export function LoadingSplash() {
  const { reducedMotion } = useMotionPreferences()
  const [visible, setVisible] = useState<boolean>(() => {
    if (!MOTION_CONFIG.splashEnabled || typeof window === 'undefined') return false
    try {
      return window.sessionStorage.getItem(SPLASH_KEY) !== '1'
    } catch {
      return false
    }
  })

  const shouldRender = visible && !reducedMotion

  useEffect(() => {
    if (!visible) return

    if (reducedMotion) {
      try {
        window.sessionStorage.setItem(SPLASH_KEY, '1')
      } catch {
        // Ignore storage restrictions
      }
      return
    }

    const duration = Math.min(MOTION_CONFIG.splashDurationMs, 1500)
    const timer = window.setTimeout(() => {
      setVisible(false)
      try {
        window.sessionStorage.setItem(SPLASH_KEY, '1')
      } catch {
        // Ignore storage restrictions
      }
    }, duration)

    return () => window.clearTimeout(timer)
  }, [visible, reducedMotion])

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: MOTION_CONFIG.easing.standard }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-base)]"
        >
          <div className="relative flex flex-col items-center gap-4">
            <svg
              width="72"
              height="72"
              viewBox="0 0 64 64"
              fill="none"
              className="overflow-visible"
            >
              <motion.rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="10"
                stroke="#2A3B59"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: MOTION_CONFIG.easing.standard }}
              />
              <motion.path
                d="M21 20V44"
                stroke="#6EA8FE"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.15, ease: MOTION_CONFIG.easing.standard }}
              />
              <motion.path
                d="M31 44L39 20L47 44"
                stroke="#E8EEF7"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: MOTION_CONFIG.easing.standard }}
              />
              <motion.path
                d="M34 36H44"
                stroke="#6EA8FE"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.5, ease: MOTION_CONFIG.easing.standard }}
              />
            </svg>

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35, ease: MOTION_CONFIG.easing.standard }}
              className="font-[family-name:var(--font-heading)] text-sm font-medium tracking-wide text-[var(--text-secondary)]"
            >
              Iman Nur Azka
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
