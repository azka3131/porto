import type { RefObject } from 'react'
import { motion, useScroll } from 'motion/react'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

interface TimelineProgressProps {
  targetRef: RefObject<HTMLDivElement | null>
}

export function TimelineProgress({ targetRef }: TimelineProgressProps) {
  const { reducedMotion } = useMotionPreferences()
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 75%', 'end 65%'],
  })

  return (
    <div
      aria-hidden="true"
      className="absolute bottom-2 left-[11px] top-2 w-px bg-[var(--border-default)]"
    >
      {reducedMotion ? (
        <div className="h-full w-full bg-[var(--accent)]/65" />
      ) : (
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="h-full w-full origin-top bg-[var(--accent)]"
        />
      )}
    </div>
  )
}
