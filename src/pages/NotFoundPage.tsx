import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import { PageMeta } from '@/components/layout/PageMeta'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { portfolioService } from '@/services/portfolioService'

export default function NotFoundPage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const { reducedMotion } = useMotionPreferences()

  return (
    <>
      <PageMeta
        title={`${copy.notFound.metaTitle} — ${profile.name}`}
        description={copy.notFound.metaDescription}
      />

      <div className="container-portfolio py-20 md:py-28">
        <div className="max-w-[54ch] space-y-6">
          {/* Simple line animation */}
          <svg
            aria-hidden="true"
            width="120"
            height="36"
            viewBox="0 0 120 36"
            fill="none"
            className="overflow-visible"
          >
            <motion.path
              d="M2 28H36L46 8L58 28L70 14L82 28H118"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 1.0,
                ease: MOTION_CONFIG.easing.standard,
              }}
            />
          </svg>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[var(--accent)]">404</p>
            <h1 className="text-3xl font-bold sm:text-4xl">{copy.notFound.heading}</h1>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {copy.notFound.body}
            </p>
          </div>

          <div>
            <Link
              to="/"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-[background-color,transform] duration-200"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-[3px]"
                aria-hidden="true"
              />
              <span>{copy.notFound.cta}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
