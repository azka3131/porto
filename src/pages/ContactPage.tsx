import { Briefcase, Code2, ExternalLink, Mail, MessageSquare } from 'lucide-react'
import { PageMeta } from '@/components/layout/PageMeta'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/effects/Reveal'
import { CopyButton } from '@/components/shared/CopyButton'
import { EmptyState } from '@/components/shared/EmptyState'
import { useLanguage } from '@/lib/i18n'
import { isPlaceholderValue } from '@/lib/utils'
import { portfolioService } from '@/services/portfolioService'
import type { ContactMethodType } from '@/types'

const contactIcons: Record<ContactMethodType, typeof Mail> = {
  email: Mail,
  whatsapp: MessageSquare,
  linkedin: Briefcase,
  github: Code2,
}

export default function ContactPage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const contact = portfolioService.getContact(locale)

  return (
    <>
      <PageMeta
        title={`${copy.contact.metaTitle} — ${profile.name}`}
        description={copy.contact.metaDescription}
      />

      <div className="container-portfolio py-14 md:py-20 space-y-12">
        <Reveal variant="fadeUp">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">{contact.heading}</h1>
              <HeadingUnderline />
            </div>
            <p className="prose-measure text-base leading-relaxed text-[var(--text-secondary)]">
              {contact.intro}
            </p>
          </div>
        </Reveal>

        {contact.items.length === 0 ? (
          <EmptyState
            title={copy.contact.emptyTitle}
            description={copy.contact.emptyDescription}
          />
        ) : (
          <StaggerGroup className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
            {contact.items.map((item) => {
              const Icon = contactIcons[item.type]
              const hasHref = Boolean(item.href && !isPlaceholderValue(item.href))
              const copyTarget = item.copyValue ?? item.value

              return (
                <StaggerItem key={item.id}>
                  <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h2 className="text-base font-semibold text-[var(--text-primary)]">
                          {item.label}
                        </h2>
                        <p
                          className={
                            isPlaceholderValue(item.value)
                              ? 'text-sm font-medium text-[var(--text-secondary)]'
                              : 'text-base font-medium text-[var(--text-primary)] break-all'
                          }
                        >
                          {item.value}
                        </p>
                        {item.helperText && (
                          <p className="text-xs text-[var(--text-secondary)]">
                            {item.helperText}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                      {copyTarget && <CopyButton value={copyTarget} />}

                      {hasHref && (
                        <a
                          href={item.href}
                          target={item.type === 'email' ? undefined : '_blank'}
                          rel={item.type === 'email' ? undefined : 'noopener noreferrer'}
                          className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-default)] bg-transparent px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface)] active:scale-[0.98] transition-[background-color,border-color,transform] duration-200"
                        >
                          <span>{copy.contact.openLabel}</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[2px]"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        )}
      </div>
    </>
  )
}
