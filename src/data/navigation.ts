import type { Locale } from '@/lib/i18n'
import type { NavigationData } from '@/types'

export const navigationByLocale: Record<Locale, NavigationData> = {
  id: {
    brandName: 'Iman Nur Azka',
    items: [
      { label: 'Beranda', path: '/' },
      { label: 'Tentang', path: '/about' },
      { label: 'Proyek', path: '/projects' },
      { label: 'Pendidikan', path: '/education' },
      { label: 'Kontak', path: '/contact' },
    ],
    footerNote:
      'Dibangun dengan fokus pada kejelasan struktur, aksesibilitas, dan keterbacaan.',
  },
  en: {
    brandName: 'Iman Nur Azka',
    items: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Projects', path: '/projects' },
      { label: 'Education', path: '/education' },
      { label: 'Contact', path: '/contact' },
    ],
    footerNote:
      'Built with a focus on clear structure, accessibility, and readability.',
  },
}
