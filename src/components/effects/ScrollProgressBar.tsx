import { motion, useScroll, useSpring } from 'motion/react'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

export function ScrollProgressBar() {
  const { reducedMotion } = useMotionPreferences()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  if (reducedMotion) {
    return null
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)] pointer-events-none"
    />
  )
}
