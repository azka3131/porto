import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Code2, ExternalLink, Maximize2 } from 'lucide-react'
import { motion } from 'motion/react'
import { PageMeta } from '@/components/layout/PageMeta'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { Reveal } from '@/components/effects/Reveal'
import { EmptyState } from '@/components/shared/EmptyState'
import { ImageWithSkeleton } from '@/components/shared/ImageWithSkeleton'
import { Lightbox } from '@/components/shared/Lightbox'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { isPlaceholderValue } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const project = portfolioService.getProjectBySlug(slug, locale)
  const { reducedMotion } = useMotionPreferences()

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!project) {
    return (
      <>
        <PageMeta
          title={`${copy.projectDetail.notFoundTitle} — ${profile.name}`}
          description={copy.projectDetail.notFoundDescription}
        />
        <div className="container-portfolio py-16 md:py-24">
          <EmptyState
            title={copy.projectDetail.notFoundHeading}
            description={copy.projectDetail.notFoundBody}
            action={
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-hover)] transition-colors duration-200"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{copy.projectDetail.backToProjects}</span>
              </Link>
            }
          />
        </div>
      </>
    )
  }

  const hasDemoUrl = Boolean(project.demoUrl && !isPlaceholderValue(project.demoUrl))
  const hasRepoUrl = Boolean(project.repoUrl && !isPlaceholderValue(project.repoUrl))

  return (
    <>
      <PageMeta
        title={`${project.title} — ${profile.name}`}
        description={`${project.title} (${project.projectType}) — ${copy.shared.rolePrefix}: ${project.role}.`}
      />

      <article className="container-portfolio py-14 md:py-20 space-y-12">
        {/* Back link */}
        <div>
          <Link
            to="/projects"
            className="link-underline inline-flex min-h-[44px] items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.projectDetail.backAllProjects}</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.projectType}</Badge>
            <Badge variant="muted">{project.category}</Badge>
            {project.period && <Badge variant="default">{project.period}</Badge>}
          </div>

          <div className="space-y-2">
            <motion.h1
              layoutId={reducedMotion ? undefined : `project-title-${project.slug}`}
              className="text-3xl font-bold leading-tight sm:text-4xl"
            >
              {project.title}
            </motion.h1>
            <HeadingUnderline />
          </div>

          {(hasDemoUrl || hasRepoUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {hasDemoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-[background-color,transform] duration-200"
                >
                  <span>{copy.projectDetail.openDemo}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {hasRepoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface)] active:scale-[0.98] transition-[background-color,border-color,transform] duration-200"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.projectDetail.repository}</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Primary visual */}
        {project.thumbnail && (
          <motion.div
            layoutId={reducedMotion ? undefined : `project-media-${project.slug}`}
            className="overflow-hidden rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)]"
          >
            <ImageWithSkeleton
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              fallbackLabel={copy.shared.projectPreviewFallback}
              aspectClassName="aspect-[16/9]"
              priority
            />
          </motion.div>
        )}

        {/* Overview, Role, Tech Stack */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <Reveal variant="fadeUp">
              <div className="space-y-3">
                <h2 className="text-xl font-semibold">
                  {copy.projectDetail.overviewHeading}
                </h2>
                <p className="prose-measure text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.overview}
                </p>
              </div>
            </Reveal>

            {project.highlights && project.highlights.length > 0 && (
              <Reveal variant="fadeUp" delay={0.06}>
                <div className="space-y-3">
                  <h2 className="text-xl font-semibold">
                    {copy.projectDetail.highlightsHeading}
                  </h2>
                  <ul className="prose-measure list-disc space-y-2 pl-5 text-base text-[var(--text-secondary)]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6 rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 h-fit">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {copy.projectDetail.roleLabel}
              </p>
              <p className="text-base font-semibold text-[var(--text-primary)]">
                {project.role}
              </p>
            </div>

            <Separator />

            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {copy.projectDetail.typeLabel}
              </p>
              <p className="text-base text-[var(--text-primary)]">{project.projectType}</p>
            </div>

            {project.techStack.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {copy.projectDetail.techLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>

        {/* Screenshot Gallery */}
        {project.screenshots.length > 0 && (
          <section
            aria-labelledby="gallery-heading"
            className="space-y-6 border-t border-[var(--border-default)] pt-12"
          >
            <Reveal variant="fadeUp">
              <div>
                <h2 id="gallery-heading" className="text-2xl font-bold">
                  {copy.projectDetail.galleryHeading}
                </h2>
                <HeadingUnderline />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <Reveal key={idx} variant="softScale" delay={idx * 0.06}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${copy.projectDetail.enlargeImagePrefix}: ${shot.caption ?? shot.alt}`}
                    className="group w-full overflow-hidden rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 text-left transition-[transform,border-color] duration-250 ease-out hover:-translate-y-1 hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-[8px] border border-[var(--border-default)]">
                      <ImageWithSkeleton
                        src={shot.src}
                        alt={shot.alt}
                        fallbackLabel={copy.projectDetail.previewUnavailable}
                        imgClassName="group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-default)] bg-[var(--bg-base)]/90 text-[var(--text-primary)]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    {shot.caption && (
                      <p className="mt-3 text-sm text-[var(--text-secondary)]">
                        {shot.caption}
                      </p>
                    )}
                  </button>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </article>

      <Lightbox
        items={project.screenshots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(index) => setLightboxIndex(index)}
      />
    </>
  )
}
