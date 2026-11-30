import type { Locale } from '@/lib/i18n'
import type { EducationItem } from '@/types'

export const educationByLocale: Record<Locale, EducationItem[]> = {
  id: [
    {
      id: 'ump-s1-ti',
      degree: 'S1 Teknik Informatika',
      institution: 'Universitas Muhammadiyah Purwokerto',
      period: '2022–2026',
      gpa: '3.67/4.00',
    },
  ],
  en: [
    {
      id: 'ump-s1-ti',
      degree: 'Bachelor of Informatics Engineering (S1 Teknik Informatika)',
      institution: 'Universitas Muhammadiyah Purwokerto',
      period: '2022–2026',
      gpa: '3.67/4.00',
    },
  ],
}
