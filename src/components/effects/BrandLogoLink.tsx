import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import { AnimatedLabel } from '@/components/effects/AnimatedLabel'
import { MOTION_CONFIG } from '@/config/motion'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'

interface BrandLogoLinkProps {
  initials: string
  brandName: string
}

export function BrandLogoLink({ initials, brandName }: BrandLogoLinkProps) {
  const { reducedMotion, isTouchDevice } = useMotionPreferences()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const animationsEnabled =
    MOTION_CONFIG.enabled &&
    MOTION_CONFIG.brandLogo.enabled &&
    !reducedMotion &&
    !isTouchDevice

  const isActive = animationsEnabled && (hovered || focused)
  const initialChars = Array.from(initials)

  return (
    <NavLink
      to="/"
      aria-label={brandName}
      onMouseEnter={() => {
        if (!isTouchDevice) setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (!isTouchDevice) setFocused(true)
      }}
      onBlur={() => setFocused(false)}
      className="inline-flex min-h-[44px] items-center gap-3 rounded-[8px] px-1.5 py-1 text-[var(--text-primary)]"
    >
      <span className="sr-only">{brandName}</span>

      {/* Monogram box ("IA") */}
      <span
        aria-hidden="true"
        className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-surface)] font-[family-name:var(--font-heading)] text-sm font-bold tracking-tight"
      >
        {/* Accent fill layer */}
        <motion.span
          initial={false}
          animate={{
            opacity: isActive ? 1 : 0,
            scale: isActive ? 1 : 0.9,
          }}
          transition={{
            duration: animationsEnabled ? MOTION_CONFIG.durations.interaction : 0,
            ease: MOTION_CONFIG.easing.standard,
          }}
          className="absolute inset-0 rounded-[7px] bg-[var(--accent)]"
        />

        {/* Thin accent line drawing around box */}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <motion.rect
            x="1"
            y="1"
            width="34"
            height="34"
            rx="7"
            stroke="var(--accent)"
            strokeWidth="1.5"
            initial={false}
            animate={{
              pathLength: isActive ? 1 : 0,
              opacity: isActive ? 1 : 0,
            }}
            transition={{
              pathLength: {
                duration: animationsEnabled ? 0.34 : 0,
                ease: MOTION_CONFIG.easing.standard,
              },
              opacity: {
                duration: animationsEnabled ? 0.16 : 0,
              },
            }}
          />
        </svg>

        {/* Sequential vertical letter swap */}
        <span
          className={cn(
            'relative z-10 inline-flex items-center justify-center transition-colors duration-200',
            isActive ? 'text-[var(--text-on-accent)]' : 'text-[var(--accent)]',
          )}
        >
          {initialChars.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="relative inline-flex h-[1.25em] items-center justify-center overflow-hidden leading-[1.25em]"
            >
              {/* Invisible placeholder preserves exact width */}
              <span className="invisible">{char}</span>

              <motion.span
                initial={false}
                animate={{ y: isActive ? '-110%' : '0%' }}
                transition={{
                  duration: animationsEnabled ? 0.24 : 0,
                  delay: animationsEnabled
                    ? idx * MOTION_CONFIG.brandLogo.letterSlideStaggerSec
                    : 0,
                  ease: MOTION_CONFIG.easing.standard,
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {char}
              </motion.span>

              <motion.span
                initial={false}
                animate={{ y: isActive ? '0%' : '110%' }}
                transition={{
                  duration: animationsEnabled ? 0.24 : 0,
                  delay: animationsEnabled
                    ? idx * MOTION_CONFIG.brandLogo.letterSlideStaggerSec
                    : 0,
                  ease: MOTION_CONFIG.easing.standard,
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      </span>

      {/* Brand name using shared AnimatedLabel */}
      <AnimatedLabel
        text={brandName}
        active={isActive}
        screenReaderText={false}
        className="font-[family-name:var(--font-heading)] text-base font-semibold tracking-tight"
      />
    </NavLink>
  )
}
