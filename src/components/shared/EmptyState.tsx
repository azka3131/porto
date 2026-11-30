import type { ReactNode } from 'react'
import { FolderOpen } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-left">
      <div className="flex flex-col items-start gap-4 max-w-[52ch]">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-raised)] text-[var(--text-secondary)]">
          <FolderOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
        </div>
        {action}
      </div>
    </div>
  )
}
