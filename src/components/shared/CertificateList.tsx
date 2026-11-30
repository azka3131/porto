import { ExternalLink } from 'lucide-react'
import { StaggerGroup, StaggerItem } from '@/components/effects/Reveal'
import { useLanguage } from '@/lib/i18n'
import { portfolioService } from '@/services/portfolioService'
import type { CertificateItem } from '@/types'

interface CertificateListProps {
  items: CertificateItem[]
}

export function CertificateList({ items }: CertificateListProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)

  if (items.length === 0) return null

  return (
    <StaggerGroup className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
      {items.map((cert) => (
        <StaggerItem key={cert.id}>
          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="space-y-0.5">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {cert.title}
              </h3>
              {cert.issuer && (
                <p className="text-sm text-[var(--text-secondary)]">{cert.issuer}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              {cert.issuedDate && (
                <span>
                  {copy.education.issuedPrefix} {cert.issuedDate}
                </span>
              )}
              {cert.credentialId && (
                <span className="text-xs text-[var(--text-secondary)]">
                  ID: {cert.credentialId}
                </span>
              )}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--accent)]"
                >
                  <span>{copy.education.credentialLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  )
}
