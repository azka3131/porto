import type { Locale } from '@/lib/i18n'
import type { CertificateItem } from '@/types'

const sharedCertificates: CertificateItem[] = [
  {
    id: 'cert-jaringan-dasar',
    title: 'Jaringan Dasar',
    issuer: 'ID-Networkers',
    issuedDate: '9 November 2026',
  },
  {
    id: 'cert-programmer-bnsp',
    title: 'Programmer',
    issuer: 'BNSP',
  },
  {
    id: 'cert-java-basics',
    title: 'Java basics',
    issuer: 'Dicoding',
  },
  {
    id: 'cert-pm-basics',
    title: 'Project management basics',
    issuer: 'Dicoding',
  },
  {
    id: 'cert-cefr-english',
    title: 'CEFR English',
    issuer: '',
  },
]

export const certificatesByLocale: Record<Locale, CertificateItem[]> = {
  id: sharedCertificates,
  en: sharedCertificates,
}
