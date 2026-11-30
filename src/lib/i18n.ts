import { createContext, useContext } from 'react'

export type Locale = 'id' | 'en'

export interface LanguageContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  toggleLocale: () => void
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
