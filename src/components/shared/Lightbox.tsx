import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { portfolioService } from '@/services/portfolioService'
import type { ProjectScreenshot } from '@/types'

interface LightboxProps {
  items: ProjectScreenshot[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const { reducedMotion } = useMotionPreferences()
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length)
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  const currentItem = activeIndex !== null ? items[activeIndex] : undefined

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.alt}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : MOTION_CONFIG.durations.fast }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/90 p-4 sm:p-6"
        >
          <motion.div
            initial={reducedMotion ? { scale: 1 } : { scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reducedMotion ? { scale: 1 } : { scale: 0.97, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_CONFIG.durations.interaction,
              ease: MOTION_CONFIG.easing.standard,
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {currentItem.caption ?? currentItem.alt} ({activeIndex + 1}/{items.length})
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.shared.lightboxCloseAria}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-base)]">
              {currentItem.src ? (
                <img
                  src={currentItem.src}
                  alt={currentItem.alt}
                  className="max-h-[70vh] w-full object-contain"
                />
              ) : (
                <div className="flex h-64 items-center justify-center text-sm text-[var(--text-secondary)]">
                  {copy.shared.lightboxEmpty}
                </div>
              )}
            </div>

            {items.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-base)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.shared.lightboxPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-base)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <span>{copy.shared.lightboxNext}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
