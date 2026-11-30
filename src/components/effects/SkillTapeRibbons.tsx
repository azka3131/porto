import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

interface SkillTapeRibbonsProps {
  skills: string[]
  className?: string
}

/**
 * Crossing dual tape ribbons for skills at the bottom of the Home hero.
 * Scrolls in opposite directions at constant px/s speed, pauses on hover/focus/offscreen/hidden-tab,
 * renders static ribbons + readable list under reduced motion, and exposes the skill list once to screen readers.
 */
export function SkillTapeRibbons({ skills, className }: SkillTapeRibbonsProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const { reducedMotion, isTabHidden } = useMotionPreferences()

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const segmentRef = useRef<HTMLDivElement | null>(null)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [segmentWidth, setSegmentWidth] = useState(1440)

  // Repeat skills 3x inside each half-segment so even ultra-wide viewports (>=1920px) never show gaps
  const unitItems = useMemo(() => {
    if (skills.length === 0) return []
    return [...skills, ...skills, ...skills]
  }, [skills])

  useEffect(() => {
    const el = wrapperRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = segmentRef.current
    if (!el) return

    const measure = () => {
      const width = el.getBoundingClientRect().width
      if (width > 0) {
        setSegmentWidth(width)
      }
    }

    measure()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [unitItems])

  if (skills.length === 0) return null

  const ribbonsEnabled = MOTION_CONFIG.tapeRibbons.enabled && !reducedMotion
  const isPaused = !ribbonsEnabled || userPaused || isTabHidden || !inView
  const angle = MOTION_CONFIG.tapeRibbons.angleDeg
  const slideOffset = MOTION_CONFIG.tapeRibbons.slideDistancePx
  const durationSeconds = Math.max(
    12,
    Number((segmentWidth / MOTION_CONFIG.tapeRibbons.speedPxPerSec).toFixed(2)),
  )

  const renderSegmentContent = (isMeasurementRef: boolean) => (
    <div
      ref={isMeasurementRef ? segmentRef : undefined}
      className="flex shrink-0 items-center"
    >
      {unitItems.map((skill, idx) => (
        <span key={`${skill}-${idx}`} className="inline-flex shrink-0 items-center">
          <span className="px-4 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap sm:px-5 sm:text-sm">
            {skill}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-current opacity-65"
          />
        </span>
      ))}
    </div>
  )

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-label={copy.home.skillsHeading}
      className={cn('ribbon-wrapper relative w-full', className)}
    >
      {/* Screen readers read the skill list exactly once; also shown visibly under reduced motion */}
      <ul
        className={
          reducedMotion
            ? 'container-portfolio mb-3 flex flex-wrap items-center gap-2'
            : 'sr-only'
        }
      >
        {skills.map((skill) => (
          <li
            key={skill}
            className={
              reducedMotion
                ? 'rounded-[6px] border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]'
                : undefined
            }
          >
            {skill}
          </li>
        ))}
      </ul>

      {/* Accessible pause control anchored right next to the ribbon */}
      {ribbonsEnabled && (
        <div className="container-portfolio relative z-30 flex justify-end -mb-2">
          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-pressed={userPaused}
            aria-label={userPaused ? copy.shared.marqueePlayAria : copy.shared.marqueePauseAria}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] active:scale-[0.98] transition-colors duration-200 cursor-pointer"
          >
            {userPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.shared.marqueePlay}</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.shared.marqueePause}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Crossing X ribbons clipped horizontally with generous vertical clearance */}
      <div
        aria-hidden="true"
        className="relative flex min-h-[104px] md:min-h-[176px] w-full items-center justify-center overflow-x-clip py-5 md:py-8"
      >
        {/* Back ribbon: raised navy, light text, 1px borders, +angle, slides in from left, scrolls right */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -slideOffset }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
            delay: reducedMotion ? 0 : 0.16,
            ease: MOTION_CONFIG.easing.standard,
          }}
          className="absolute inset-x-0 z-10 flex items-center justify-center"
        >
          <div
            style={{ transform: `rotate(${angle}deg)` }}
            className="w-[116vw] shrink-0 select-none border-y border-[var(--border-default)] bg-[var(--bg-raised)] text-[var(--text-primary)]"
          >
            <div className="relative flex h-[40px] md:h-[52px] w-full items-center overflow-hidden">
              <span className="ribbon-edge-navy pointer-events-none absolute inset-x-0 top-0 h-[4px]" />
              <span className="ribbon-edge-navy pointer-events-none absolute inset-x-0 bottom-0 h-[4px]" />
              <div
                data-paused={isPaused ? 'true' : 'false'}
                className={cn(
                  'flex items-center',
                  reducedMotion ? 'mx-auto justify-center' : 'ribbon-track-right',
                )}
                style={{ '--ribbon-duration': `${durationSeconds}s` } as CSSProperties}
              >
                {renderSegmentContent(false)}
                {!reducedMotion && renderSegmentContent(false)}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Front ribbon: solid accent, dark text, -angle, slides in from right, scrolls left */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: slideOffset }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
            delay: reducedMotion ? 0 : 0.24,
            ease: MOTION_CONFIG.easing.standard,
          }}
          className="absolute inset-x-0 z-20 flex items-center justify-center"
        >
          <div
            style={{ transform: `rotate(-${angle}deg)` }}
            className="w-[116vw] shrink-0 select-none bg-[var(--accent)] text-[var(--text-on-accent)]"
          >
            <div className="relative flex h-[40px] md:h-[52px] w-full items-center overflow-hidden">
              <span className="ribbon-edge-accent pointer-events-none absolute inset-x-0 top-0 h-[4px]" />
              <span className="ribbon-edge-accent pointer-events-none absolute inset-x-0 bottom-0 h-[4px]" />
              <div
                data-paused={isPaused ? 'true' : 'false'}
                className={cn(
                  'flex items-center',
                  reducedMotion ? 'mx-auto justify-center' : 'ribbon-track-left',
                )}
                style={{ '--ribbon-duration': `${durationSeconds}s` } as CSSProperties}
              >
                {renderSegmentContent(true)}
                {!reducedMotion && renderSegmentContent(false)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
