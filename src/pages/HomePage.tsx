import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, User } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { PageMeta } from '@/components/layout/PageMeta'
import { Button } from '@/components/ui/button'
import { HeroAmbientLight } from '@/components/effects/HeroAmbientLight'
import { HeroParticles } from '@/components/effects/HeroParticles'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { PhotoProximityFrame } from '@/components/effects/PhotoProximityFrame'
import { Reveal } from '@/components/effects/Reveal'
import { SkillTapeRibbons } from '@/components/effects/SkillTapeRibbons'
import { FeaturedProjectRow } from '@/components/shared/FeaturedProjectRow'
import { ImageWithSkeleton } from '@/components/shared/ImageWithSkeleton'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { portfolioService } from '@/services/portfolioService'

export default function HomePage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const featuredProjects = portfolioService.getFeaturedProjects(locale)
  const skills = portfolioService.getSkills(locale)
  const { reducedMotion, isTabHidden } = useMotionPreferences()

  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (profile.roles.length <= 1 || reducedMotion || isTabHidden) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [profile.roles.length, reducedMotion, isTabHidden])

  const activeRole = profile.roles[roleIndex] ?? ''

  return (
    <>
      <PageMeta
        title={`${profile.name} — ${copy.home.metaTitleSuffix}`}
        description={`${copy.home.metaTitleSuffix} ${profile.name}: ${profile.roles.join(', ')}.`}
      />

      {/* Hero Section: fills initial screen with crossing skill ribbons anchored at bottom */}
      <section className="relative flex min-h-[calc(100svh-76px)] flex-col justify-between overflow-hidden border-b border-[var(--border-default)]">
        <HeroAmbientLight />
        <HeroParticles />

        <div className="container-portfolio relative z-10 flex flex-1 flex-col justify-center py-6 md:py-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Identity & intro */}
            <div className="lg:col-span-7 space-y-5">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
                  ease: MOTION_CONFIG.easing.standard,
                }}
                className="space-y-3"
              >
                <p className="text-sm font-semibold tracking-wide text-[var(--accent)]">
                  {copy.home.eyebrow}
                </p>
                <h1 className="text-4xl font-bold leading-[1.12] text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] 2xl:text-[3.5rem]">
                  {profile.name}
                </h1>
              </motion.div>

              {/* Rotating role text: reserves space for longest item, no live announcements, wraps statically in reduced motion */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
                  delay: reducedMotion ? 0 : 0.08,
                  ease: MOTION_CONFIG.easing.standard,
                }}
              >
                {reducedMotion ? (
                  <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-lg font-medium text-[var(--text-primary)] sm:text-xl">
                    {profile.roles.map((role, idx) => (
                      <li key={role} className="inline-flex items-center gap-2.5">
                        <span>{role}</span>
                        {idx < profile.roles.length - 1 && (
                          <span aria-hidden="true" className="text-[var(--accent)]/70">
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <span className="sr-only">{profile.roles.join(', ')}</span>
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-1 items-center text-lg font-medium text-[var(--text-primary)] sm:text-xl"
                    >
                      {/* Invisible grid sizers reserve exact height of longest item across all viewports */}
                      {profile.roles.map((role) => (
                        <span
                          key={`sizer-${role}`}
                          className="invisible col-start-1 row-start-1 select-none pointer-events-none"
                        >
                          {role}
                        </span>
                      ))}

                      <div className="col-start-1 row-start-1 overflow-hidden">
                        <AnimatePresence initial={false} mode="popLayout">
                          <motion.span
                            key={activeRole}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.25,
                              ease: MOTION_CONFIG.easing.standard,
                            }}
                            className="inline-block"
                          >
                            {activeRole}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
                  delay: reducedMotion ? 0 : 0.16,
                  ease: MOTION_CONFIG.easing.standard,
                }}
                className="prose-measure text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              >
                {profile.headlineIntro}
              </motion.p>

              {/* Staggered button entrance (max 1 primary button) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_CONFIG.durations.reveal,
                  delay: reducedMotion ? 0 : 0.24,
                  ease: MOTION_CONFIG.easing.standard,
                }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  to="/projects"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-[0.95rem] font-semibold text-[var(--text-on-accent)] transition-[background-color,transform] duration-200 ease-out hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <span>{copy.home.primaryCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-transparent px-5 py-2.5 text-[0.95rem] font-semibold text-[var(--text-primary)] transition-[background-color,border-color,transform] duration-200 ease-out hover:border-[var(--accent)] hover:bg-[var(--bg-surface)] active:scale-[0.98]"
                >
                  <span>{copy.home.secondaryCta}</span>
                </Link>

                <a
                  href="#proyek-unggulan"
                  className="hidden lg:inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.home.scrollIndicator}</span>
                </a>
              </motion.div>
            </div>

            {/* Right column: Photo frame with proximity focus interaction */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <PhotoProximityFrame>
                {profile.photo?.src ? (
                  <ImageWithSkeleton
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    aspectClassName="aspect-[4/5]"
                    priority
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={profile.photo?.alt ?? profile.name}
                    className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 bg-[var(--bg-surface)] p-6 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-raised)] text-[var(--accent)]">
                      <User className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {profile.photo?.caption ?? '[Foto Profil]'}
                    </p>
                  </div>
                )}
              </PhotoProximityFrame>
            </div>
          </div>
        </div>

        {/* Crossing Tape Ribbons for Skills at bottom of Hero */}
        {skills.core.length > 0 && (
          <div className="relative z-10 pb-2 md:pb-4">
            <SkillTapeRibbons skills={skills.core} />
          </div>
        )}
      </section>

      {/* Featured Project Section (Wide Row) */}
      {featuredProjects.length > 0 && (
        <section id="proyek-unggulan" className="py-16 md:py-24">
          <div className="container-portfolio space-y-10">
            <Reveal variant="fadeUp">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    {copy.home.featuredHeading}
                  </h2>
                  <HeadingUnderline />
                </div>
                <Link to="/projects" className="link-underline text-sm">
                  <span>{copy.home.allProjectsLink}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="space-y-6">
              {featuredProjects.map((project) => (
                <Reveal key={project.id} variant="slideSide">
                  <FeaturedProjectRow project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quiet Closing Navigation Prompt */}
      <section className="border-t border-[var(--border-default)] py-16 md:py-20">
        <div className="container-portfolio">
          <Reveal variant="fadeUp">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2 max-w-[56ch]">
                <h2 className="text-2xl font-bold">{copy.home.closingHeading}</h2>
                <p className="text-base text-[var(--text-secondary)]">
                  {copy.home.closingBody}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link to="/contact">
                  <Button variant="primary">
                    <span>{copy.home.closingCta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
