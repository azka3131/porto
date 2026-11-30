import { useMemo, useState } from 'react'
import { LayoutGroup, motion } from 'motion/react'
import { PageMeta } from '@/components/layout/PageMeta'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { Reveal } from '@/components/effects/Reveal'
import { ArCardEntrance } from '@/components/effects/ArCardEntrance'
import { ProjectCard } from '@/components/shared/ProjectCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { MOTION_CONFIG } from '@/config/motion'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { cn } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

const ALL_KEY = '__ALL__'

export default function ProjectsPage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const projects = portfolioService.getProjects(locale)
  const categories = portfolioService.getProjectCategories(locale)
  const { reducedMotion } = useMotionPreferences()

  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_KEY)

  const showFilter = categories.length > 1
  const filterOptions = useMemo(
    () => [
      { key: ALL_KEY, label: copy.projects.allCategory },
      ...categories.map((cat) => ({ key: cat, label: cat })),
    ],
    [categories, copy.projects.allCategory],
  )

  const filteredProjects = useMemo(() => {
    if (!showFilter || selectedCategory === ALL_KEY) {
      return projects
    }
    return projects.filter((project) => project.category === selectedCategory)
  }, [projects, selectedCategory, showFilter])

  return (
    <>
      <PageMeta
        title={`${copy.projects.metaTitle} — ${profile.name}`}
        description={`${copy.projects.metaDescription} ${profile.name}.`}
      />

      <div className="container-portfolio py-14 md:py-20 space-y-12">
        <Reveal variant="fadeUp">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">{copy.projects.heading}</h1>
              <HeadingUnderline />
            </div>
            <p className="prose-measure text-base text-[var(--text-secondary)]">
              {copy.projects.intro}
            </p>
          </div>
        </Reveal>

        {showFilter && (
          <LayoutGroup>
            <div
              role="group"
              aria-label={copy.projects.filterAria}
              className="flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((option) => {
                const isActive = selectedCategory === option.key
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setSelectedCategory(option.key)}
                    aria-pressed={isActive}
                    className={cn(
                      'relative inline-flex min-h-[44px] items-center rounded-[8px] border px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer',
                      isActive
                        ? 'border-[var(--accent)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'project-filter-pill'}
                        transition={{
                          duration: reducedMotion ? 0 : MOTION_CONFIG.durations.interaction,
                          ease: MOTION_CONFIG.easing.standard,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[7px] bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        )}

        {filteredProjects.length === 0 ? (
          <EmptyState
            title={copy.projects.emptyTitle}
            description={copy.projects.emptyDescription}
          />
        ) : (
          <motion.div
            layout={!reducedMotion}
            className={cn(
              'grid grid-cols-1 gap-6',
              filteredProjects.length === 1 ? 'md:max-w-[540px]' : 'md:grid-cols-2',
            )}
          >
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout={!reducedMotion}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_CONFIG.durations.interaction,
                  ease: MOTION_CONFIG.easing.standard,
                }}
              >
                <Reveal variant="slideSide" delay={idx * 0.08} className="h-full">
                  <ArCardEntrance className="h-full">
                    <ProjectCard project={project} />
                  </ArCardEntrance>
                </Reveal>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  )
}
