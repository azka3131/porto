import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface AnimatedLabelProps {
  text: string
  active: boolean
  /** Controls underline separately from wave when needed (defaults to `active`). */
  underlineActive?: boolean
  /** Hides underline completely (e.g. on active nav link that already has a route indicator). */
  showUnderline?: boolean
  /** Optional stagger delay offset in seconds before the first letter waves. */
  delayOffset?: number
  /** Renders an sr-only whole-word label when parent doesn't already supply aria-label. */
  screenReaderText?: boolean
  className?: string
  underlineClassName?: string
}

export function AnimatedLabel({
  text,
  active,
  underlineActive,
  showUnderline = true,
  delayOffset = 0,
  screenReaderText = true,
  className,
  underlineClassName,
}: AnimatedLabelProps) {
  const { reducedMotion, isTouchDevice } = useMotionPreferences()

  const animationsEnabled =
    MOTION_CONFIG.enabled &&
    MOTION_CONFIG.brandLogo.enabled &&
    !reducedMotion &&
    !isTouchDevice

  const shouldWave = animationsEnabled && active
  const shouldShowUnderline =
    animationsEnabled && showUnderline && (underlineActive ?? active)

  const chars = Array.from(text)

  return (
    <span className={cn('relative inline-block', className)}>
      {screenReaderText && <span className="sr-only">{text}</span>}

      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, idx) => (
          <motion.span
            key={`${idx}-${char}`}
            initial={false}
            animate={
              shouldWave
                ? { y: [0, -MOTION_CONFIG.brandLogo.waveAmplitudePx, 0] }
                : { y: 0 }
            }
            transition={{
              duration: animationsEnabled ? 0.34 : 0,
              delay: shouldWave
                ? delayOffset + idx * MOTION_CONFIG.brandLogo.waveStaggerSec
                : 0,
              ease: MOTION_CONFIG.easing.standard,
            }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </span>

      {showUnderline && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: shouldShowUnderline ? 1 : 0 }}
          transition={{
            duration: animationsEnabled ? MOTION_CONFIG.durations.interaction : 0,
            ease: MOTION_CONFIG.easing.standard,
          }}
          className={cn(
            'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-[var(--accent)]',
            underlineClassName,
          )}
        />
      )}
    </span>
  )
}
