import { useRef } from 'react'
import { TimelineProgress } from '@/components/effects/TimelineProgress'
import { Reveal } from '@/components/effects/Reveal'
import { Badge } from '@/components/ui/badge'
import { isPlaceholderValue } from '@/lib/utils'
import type { ExperienceItem } from '@/types'

interface ExperienceTimelineProps {
  items: ExperienceItem[]
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  if (items.length === 0) return null

  return (
    <div ref={containerRef} className="relative pl-9">
      <TimelineProgress targetRef={containerRef} />

      <ol className="space-y-10">
        {items.map((item, idx) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-9 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-base)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>

            <Reveal variant="slideSide" delay={idx * 0.06}>
              <div className="space-y-2.5 border-b border-[var(--border-default)] pb-8 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    {item.kind && <Badge variant="muted">{item.kind}</Badge>}
                  </div>
                  <span className="text-sm font-medium text-[var(--accent)]">
                    {item.period}
                  </span>
                </div>

                <p className="text-base font-medium text-[var(--text-secondary)]">
                  {item.organization}
                </p>

                {item.summary && (
                  <p
                    className={
                      isPlaceholderValue(item.summary)
                        ? 'prose-measure text-sm italic text-[var(--text-secondary)]/80'
                        : 'prose-measure text-base leading-relaxed text-[var(--text-secondary)]'
                    }
                  >
                    {item.summary}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}
