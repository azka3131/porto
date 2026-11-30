import type { Locale } from '@/lib/i18n'
import type { SkillsData } from '@/types'

const coreSkills = [
  'Laravel',
  'Bootstrap',
  'Streamlit',
  'Python',
  'PHP',
  'JavaScript',
  'MySQL',
  'Supabase',
  'Git',
  'cPanel',
  'Linux',
  'Nginx',
  'UFW',
]

export const skillsByLocale: Record<Locale, SkillsData> = {
  id: {
    core: coreSkills,
    groups: [
      {
        id: 'bahasa-pemrograman',
        category: 'Bahasa Pemrograman',
        items: ['PHP', 'Python', 'JavaScript'],
      },
      {
        id: 'framework-ui',
        category: 'Framework & Antarmuka',
        items: ['Laravel', 'Bootstrap', 'Streamlit'],
      },
      {
        id: 'basis-data',
        category: 'Basis Data & Layanan',
        items: ['MySQL', 'Supabase'],
      },
      {
        id: 'alat-deploy',
        category: 'Alat & Deployment',
        items: ['Git', 'cPanel', 'Linux', 'Nginx', 'UFW'],
      },
    ],
  },
  en: {
    core: coreSkills,
    groups: [
      {
        id: 'bahasa-pemrograman',
        category: 'Programming Languages',
        items: ['PHP', 'Python', 'JavaScript'],
      },
      {
        id: 'framework-ui',
        category: 'Frameworks & UI',
        items: ['Laravel', 'Bootstrap', 'Streamlit'],
      },
      {
        id: 'basis-data',
        category: 'Databases & Services',
        items: ['MySQL', 'Supabase'],
      },
      {
        id: 'alat-deploy',
        category: 'Tools & Deployment',
        items: ['Git', 'cPanel', 'Linux', 'Nginx', 'UFW'],
      },
    ],
  },
}
