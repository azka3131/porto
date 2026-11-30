import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface ArCardEntranceProps {
  children: ReactNode
  className?: string
}

export function ArCardEntrance({ children, className }: ArCardEntranceProps) {
  const { reducedMotion } = useMotionPreferences()

  if (reducedMotion || !MOTION_CONFIG.arCardEntranceEnabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={cn('relative rounded-[12px]', className)}
    >
      {/* Clipped overlay for AR outline draw & scan line so 3D tilt inside isn't flattened */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[12px]"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="11"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            variants={{
              hidden: { pathLength: 0, opacity: 0.65 },
              visible: {
                pathLength: 1,
                opacity: [0.65, 0.55, 0],
                transition: {
                  pathLength: { duration: 0.55, ease: MOTION_CONFIG.easing.standard },
                  opacity: { duration: 0.9, times: [0, 0.7, 1] },
                },
              },
            }}
          />
        </svg>

        {/* Single soft scan line passing once */}
        <motion.div
          variants={{
            hidden: { y: '-10%', opacity: 0 },
            visible: {
              y: '115%',
              opacity: [0, 0.45, 0],
              transition: {
                duration: MOTION_CONFIG.durations.scanLine,
                delay: 0.12,
                ease: MOTION_CONFIG.easing.gentle,
              },
            },
          }}
          className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[var(--accent)]/15 to-transparent"
        />
      </div>

      {/* Card content */}
      <motion.div
        className="h-full"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              delay: 0.14,
              ease: MOTION_CONFIG.easing.standard,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
