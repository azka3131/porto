import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

interface PageTransitionProps {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const { reducedMotion } = useMotionPreferences()

  if (reducedMotion) {
    return <>{children}</>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{
        duration: MOTION_CONFIG.durations.page,
        ease: MOTION_CONFIG.easing.standard,
      }}
    >
      {children}
    </motion.div>
  )
}
