import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext, type Locale } from '@/lib/i18n'

const LOCALE_STORAGE_KEY = 'ina_portfolio_locale'

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'id'
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return saved === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Ignore storage restrictions
    }
  }

  const toggleLocale = () => {
    setLocale(locale === 'id' ? 'en' : 'id')
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}
