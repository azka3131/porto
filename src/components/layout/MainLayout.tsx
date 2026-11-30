import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollProgressBar } from '@/components/effects/ScrollProgressBar'
import { BackToTop } from '@/components/effects/BackToTop'
import { useLanguage } from '@/lib/i18n'
import { portfolioService } from '@/services/portfolioService'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--text-on-accent)]"
      >
        {copy.skipToContent}
      </a>
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
