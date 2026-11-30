import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'

type RevealVariant = 'fadeUp' | 'slideSide' | 'softScale'

interface RevealProps {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  className?: string
}

const variantOffsets: Record<RevealVariant, { x: number; y: number; scale: number }> = {
  fadeUp: { x: 0, y: 16, scale: 1 },
  slideSide: { x: -18, y: 0, scale: 1 },
  softScale: { x: 0, y: 0, scale: 0.97 },
}

/**
 * Triggers reveal once when element enters or has already passed viewport,
 * guaranteeing content never stays hidden on fast scrolls or failed observers.
 */
function useSafeReveal(disabled: boolean) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [revealed, setRevealed] = useState<boolean>(disabled)

  useEffect(() => {
    if (disabled || revealed) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const checkPosition = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 180) {
        setRevealed(true)
        return true
      }
      return false
    }

    if (checkPosition()) return

    const onScroll = () => {
      if (checkPosition()) {
        window.removeEventListener('scroll', onScroll)
        observer.disconnect()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 180) {
            setRevealed(true)
            window.removeEventListener('scroll', onScroll)
            observer.disconnect()
            break
          }
        }
      },
      { rootMargin: '180px 0px', threshold: 0.01 },
    )

    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })

    // Safety fallback so content always remains visible if observer fails
    const fallbackTimer = window.setTimeout(() => {
      setRevealed(true)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }, 2200)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [disabled, revealed])

  return { ref, revealed: disabled || revealed }
}

export function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
}: RevealProps) {
  const { reducedMotion } = useMotionPreferences()
  const { ref, revealed } = useSafeReveal(reducedMotion)

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  const offset = variantOffsets[variant]

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        revealed
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }
      }
      transition={{
        duration: MOTION_CONFIG.durations.reveal,
        delay: revealed ? delay : 0,
        ease: MOTION_CONFIG.easing.standard,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerGroupProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.06,
}: StaggerGroupProps) {
  const { reducedMotion } = useMotionPreferences()
  const { ref, revealed } = useSafeReveal(reducedMotion)

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={revealed ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const { reducedMotion } = useMotionPreferences()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_CONFIG.durations.reveal,
            ease: MOTION_CONFIG.easing.standard,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
