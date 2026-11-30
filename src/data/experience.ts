import type { Locale } from '@/lib/i18n'
import type { ExperienceItem } from '@/types'

export const experienceByLocale: Record<Locale, ExperienceItem[]> = {
  id: [
    {
      id: 'exp-mp-ump-2026',
      role: 'Machine Learning & Web Developer',
      organization: 'Universitas Muhammadiyah Purwokerto',
      kind: 'Proyek Akademik',
      period: 'Feb–Jun 2026',
      summary: '[Deskripsi singkat ruang lingkup proyek dan kontribusi teknis]',
    },
    {
      id: 'exp-pkl-dukhubenda-2025',
      role: 'Web Developer Intern (PKL)',
      organization: 'SD Negeri Dukuhbenda 02',
      kind: 'Praktik Kerja Lapangan',
      period: 'Jul–Des 2025',
      summary: '[Deskripsi singkat tugas pengembangan dan dukungan selama PKL]',
    },
  ],
  en: [
    {
      id: 'exp-mp-ump-2026',
      role: 'Machine Learning & Web Developer',
      organization: 'Universitas Muhammadiyah Purwokerto',
      kind: 'Academic Project',
      period: 'Feb–Jun 2026',
      summary: '[Brief description of project scope and technical contribution]',
    },
    {
      id: 'exp-pkl-dukhubenda-2025',
      role: 'Web Developer Intern (PKL)',
      organization: 'SD Negeri Dukuhbenda 02',
      kind: 'Internship',
      period: 'Jul–Dec 2025',
      summary: '[Brief description of development and support duties during internship]',
    },
  ],
}
