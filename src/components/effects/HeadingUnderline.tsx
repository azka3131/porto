import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface HeadingUnderlineProps {
  className?: string
}

export function HeadingUnderline({ className }: HeadingUnderlineProps) {
  const { reducedMotion } = useMotionPreferences()

  if (reducedMotion) {
    return (
      <span
        aria-hidden="true"
        className={cn('mt-3 block h-[2px] w-14 rounded-full bg-[var(--accent)]', className)}
      />
    )
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{
        duration: MOTION_CONFIG.durations.lineDraw,
        ease: MOTION_CONFIG.easing.standard,
      }}
      className={cn(
        'mt-3 block h-[2px] w-14 origin-left rounded-full bg-[var(--accent)]',
        className,
      )}
    />
  )
}
