import fotoProfil from '@/assets/foto-profil.jpg'
import type { Locale } from '@/lib/i18n'
import type { ProfileData } from '@/types'

export const profileByLocale: Record<Locale, ProfileData> = {
  id: {
    name: 'Iman Nur Azka',
    initials: 'IA',
    roles: [
      'Pengembangan Web',
      'Analisis Sistem',
      'Pengujian Perangkat Lunak',
      'Pengolahan Data (LSTM)',
      'Dasar Server Linux',
    ],
    headlineIntro:
      'Membangun produk web yang rapi dan dapat diandalkan dengan JavaScript dan Python—menghubungkan analisis sistem, pengujian perangkat lunak, pengolahan data (LSTM), serta pengelolaan dasar server Linux (Nginx & UFW).',
    aboutSummary: [
      'Saya adalah lulusan S1 Teknik Informatika dari Universitas Muhammadiyah Purwokerto (2022–2026) yang menaruh perhatian pada kualitas perangkat lunak, dukungan infrastruktur TI, serta pengembangan web.',
      'Dalam keseharian teknis, saya terbiasa menyusun skenario pengujian manual, menelusuri penyebab bug secara sistematis, menangani instalasi dan pemecahan masalah perangkat keras, serta membangun antarmuka dan fitur web berbasis PHP maupun Python.',
    ],
    strengths: [
      {
        title: 'Pengujian Manual',
        detail:
          'Melakukan verifikasi alur fitur, validasi input, dan pengecekan kesesuaian antarmuka sebelum rilis.',
      },
      {
        title: 'Perancangan Test Case',
        detail:
          'Menyusun skenario uji terstruktur untuk kasus normal maupun batas agar cakupan pengujian tetap terjaga.',
      },
      {
        title: 'Identifikasi Bug',
        detail:
          'Mencatat temuan cacat sistem lengkap dengan langkah reproduksi agar mudah ditindaklanjuti tim.',
      },
      {
        title: 'Instalasi & Troubleshooting Perangkat Keras',
        detail:
          'Menangani pemasangan komponen, konfigurasi dasar jaringan, dan perbaikan kendala perangkat pengguna.',
      },
    ],
    photo: {
      src: fotoProfil,
      alt: 'Foto profil Iman Nur Azka',
      caption: 'Iman Nur Azka',
    },
    location: '[Domisili]',
    availabilityNote: 'Terbuka untuk peluang kerja penuh waktu maupun kontrak.',
  },
  en: {
    name: 'Iman Nur Azka',
    initials: 'IA',
    roles: [
      'Web Development',
      'System Analysis',
      'Software Testing',
      'Data Processing (LSTM)',
      'Basic Linux Server Management',
    ],
    headlineIntro:
      'Building clean and reliable web products with JavaScript and Python—connecting system analysis, software testing, data processing (LSTM), and basic Linux server management (Nginx & UFW).',
    aboutSummary: [
      'I am an Informatics Engineering graduate from Universitas Muhammadiyah Purwokerto (2022–2026) focusing on software quality, IT technical support, and web development.',
      'In my technical workflow, I handle manual testing, structured test case design, systematic bug identification, hardware installation and troubleshooting, as well as web development with PHP and Python.',
    ],
    strengths: [
      {
        title: 'Manual Testing',
        detail:
          'Verifying feature flows, input validation, and interface consistency prior to release.',
      },
      {
        title: 'Test Case Design',
        detail:
          'Writing structured test scenarios covering normal and edge cases to maintain test coverage.',
      },
      {
        title: 'Bug Identification',
        detail:
          'Documenting software defects clearly with reproduction steps for prompt resolution.',
      },
      {
        title: 'Hardware Installation & Troubleshooting',
        detail:
          'Handling hardware setup, basic network configuration, and user device issue resolution.',
      },
    ],
    photo: {
      src: fotoProfil,
      alt: 'Profile photo of Iman Nur Azka',
      caption: 'Iman Nur Azka',
    },
    location: '[Location]',
    availabilityNote: 'Open to full-time or contract opportunities.',
  },
}
