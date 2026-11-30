import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-colors duration-200',
  {
    variants: {
      variant: {
        default:
          'border-[var(--border-default)] bg-[var(--bg-raised)] text-[var(--text-primary)]',
        muted:
          'border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)]',
        accent:
          'border-[color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]',
        success:
          'border-[color-mix(in_srgb,var(--feedback-success)_40%,transparent)] bg-[color-mix(in_srgb,var(--feedback-success)_12%,transparent)] text-[var(--feedback-success)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
