import { useEffect, useRef, useState } from 'react'
import { Check, Languages } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { AnimatedLabel } from '@/components/effects/AnimatedLabel'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage, type Locale } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

const LANGUAGE_OPTIONS: { code: Locale; label: string; shortLabel: string }[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'id', label: 'Indonesian', shortLabel: 'ID' },
]

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage()
  const { reducedMotion, isTouchDevice } = useMotionPreferences()
  const copy = portfolioService.getUiCopy(locale)

  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hoveredLang, setHoveredLang] = useState<Locale | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const animationsEnabled =
    MOTION_CONFIG.enabled &&
    MOTION_CONFIG.brandLogo.enabled &&
    !reducedMotion &&
    !isTouchDevice

  const toggleActive = animationsEnabled && (hovered || focused)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onMouseEnter={() => {
          if (!isTouchDevice) setHovered(true)
        }}
        onMouseLeave={() => {
          setHovered(false)
          setHoveredLang(null)
        }}
        onFocus={() => {
          if (!isTouchDevice) setFocused(true)
        }}
        onBlur={() => setFocused(false)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={copy.nav.languageLabel}
        className={cn(
          'inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border px-3 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 active:scale-[0.98] cursor-pointer',
          open || toggleActive
            ? 'border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)]'
            : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]',
        )}
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ rotate: toggleActive ? 14 : 0 }}
          transition={{
            duration: animationsEnabled ? MOTION_CONFIG.durations.interaction : 0,
            ease: MOTION_CONFIG.easing.standard,
          }}
          className="inline-flex items-center justify-center"
        >
          <Languages className="h-3.5 w-3.5 text-[var(--accent)]" />
        </motion.span>

        <span className="inline-flex items-center gap-1">
          <span
            onMouseEnter={() => {
              if (!isTouchDevice) setHoveredLang('en')
            }}
            onMouseLeave={() => setHoveredLang((prev) => (prev === 'en' ? null : prev))}
            className="inline-flex items-center"
          >
            <AnimatedLabel
              text="EN"
              active={toggleActive}
              underlineActive={animationsEnabled && hoveredLang === 'en'}
              delayOffset={0}
              screenReaderText={false}
              className={cn(
                'transition-colors duration-150',
                locale === 'en' ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]/70',
              )}
            />
          </span>

          <span aria-hidden="true" className="text-[var(--border-strong)]">
            /
          </span>

          <span
            onMouseEnter={() => {
              if (!isTouchDevice) setHoveredLang('id')
            }}
            onMouseLeave={() => setHoveredLang((prev) => (prev === 'id' ? null : prev))}
            className="inline-flex items-center"
          >
            <AnimatedLabel
              text="ID"
              active={toggleActive}
              underlineActive={animationsEnabled && hoveredLang === 'id'}
              delayOffset={MOTION_CONFIG.brandLogo.waveStaggerSec * 2}
              screenReaderText={false}
              className={cn(
                'transition-colors duration-150',
                locale === 'id' ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]/70',
              )}
            />
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={copy.nav.languageLabel}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_CONFIG.durations.fast,
              ease: MOTION_CONFIG.easing.standard,
            }}
            className="absolute right-0 mt-2 w-44 rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-1.5 z-50"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = locale === option.code
              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLocale(option.code)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full min-h-[44px] items-center justify-between rounded-[6px] px-3 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer',
                    selected
                      ? 'bg-[var(--bg-raised)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <span>{option.label}</span>
                  {selected && <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
