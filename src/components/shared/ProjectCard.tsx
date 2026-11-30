import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { TiltSurface } from '@/components/effects/TiltSurface'
import { ImageWithSkeleton } from '@/components/shared/ImageWithSkeleton'
import { useLanguage } from '@/lib/i18n'
import { useMotionPreferences } from '@/lib/useMotionPreferences'
import { portfolioService } from '@/services/portfolioService'
import type { ProjectItem } from '@/types'

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const { reducedMotion } = useMotionPreferences()

  return (
    <TiltSurface maxTiltDeg={3} className="h-full">
      <Link
        to={`/projects/${project.slug}`}
        className="group flex h-full flex-col rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color,background-color] duration-250 ease-out hover:-translate-y-1 hover:border-[var(--border-strong)] focus-visible:-translate-y-1 focus-visible:border-[var(--accent)]"
      >
      <motion.div
        layoutId={reducedMotion ? undefined : `project-media-${project.slug}`}
        className="overflow-hidden rounded-[8px] border border-[var(--border-default)]"
      >
        <ImageWithSkeleton
          src={project.thumbnail?.src}
          alt={project.thumbnail?.alt ?? project.title}
          fallbackLabel={copy.shared.projectPreviewFallback}
          imgClassName="group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
        />
      </motion.div>

      <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.projectType}</Badge>
            <Badge variant="muted">{project.category}</Badge>
          </div>

          <div className="space-y-1.5">
            <motion.h2
              layoutId={reducedMotion ? undefined : `project-title-${project.slug}`}
              className="text-xl font-semibold leading-snug text-[var(--text-primary)]"
            >
              {project.title}
            </motion.h2>
            <p className="text-sm font-medium text-[var(--accent)]">
              {copy.shared.rolePrefix}: {project.role}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.shortSummary}
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
          </div>

          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
            <span>{copy.shared.openDetail}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
      </Link>
    </TiltSurface>
  )
}
