import { Link } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'
import { useLanguage } from '@/lib/i18n'
import { portfolioService } from '@/services/portfolioService'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const { name } = portfolioService.getProfile(locale)
  const { items, footerNote } = portfolioService.getNavigation(locale)

  return (
    <footer className="mt-24 border-t border-[var(--border-default)] bg-[var(--bg-base)]">
      <div className="container-portfolio py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-[46ch]">
            <p className="font-[family-name:var(--font-heading)] text-base font-semibold text-[var(--text-primary)]">
              {name}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {footerNote}
            </p>
          </div>

          <nav aria-label={copy.nav.footerAria} className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-2 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CURRENT_YEAR} {name}. {copy.footer.copyrightSuffix}
          </p>
          <p>{copy.footer.editionLabel}</p>
        </div>
      </div>
    </footer>
  )
}
