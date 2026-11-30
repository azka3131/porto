import type { Locale } from '@/lib/i18n'

export interface UiCopy {
  skipToContent: string
  backToTop: string
  nav: {
    mainAria: string
    mobileAria: string
    footerAria: string
    openMenu: string
    closeMenu: string
    languageLabel: string
  }
  footer: {
    copyrightSuffix: string
    editionLabel: string
  }
  home: {
    metaTitleSuffix: string
    eyebrow: string
    primaryCta: string
    secondaryCta: string
    scrollIndicator: string
    featuredHeading: string
    allProjectsLink: string
    skillsHeading: string
    aboutLink: string
    closingHeading: string
    closingBody: string
    closingCta: string
  }
  about: {
    metaTitle: string
    metaDescription: string
    heading: string
    strengthsHeading: string
    skillsHeading: string
    experienceHeading: string
    educationLink: string
  }
  projects: {
    metaTitle: string
    metaDescription: string
    heading: string
    intro: string
    allCategory: string
    filterAria: string
    emptyTitle: string
    emptyDescription: string
  }
  projectDetail: {
    notFoundTitle: string
    notFoundDescription: string
    notFoundHeading: string
    notFoundBody: string
    backToProjects: string
    backAllProjects: string
    openDemo: string
    repository: string
    overviewHeading: string
    highlightsHeading: string
    roleLabel: string
    typeLabel: string
    techLabel: string
    galleryHeading: string
    enlargeImagePrefix: string
    previewUnavailable: string
  }
  education: {
    metaTitle: string
    metaDescription: string
    educationHeading: string
    emptyEducationTitle: string
    emptyEducationDescription: string
    gpaLabel: string
    certificatesHeading: string
    certificatesIntro: string
    emptyCertTitle: string
    emptyCertDescription: string
    issuedPrefix: string
    credentialLink: string
  }
  contact: {
    metaTitle: string
    metaDescription: string
    emptyTitle: string
    emptyDescription: string
    copyLabel: string
    copiedLabel: string
    openLabel: string
  }
  notFound: {
    metaTitle: string
    metaDescription: string
    heading: string
    body: string
    cta: string
  }
  shared: {
    rolePrefix: string
    viewDetail: string
    openDetail: string
    projectPreviewFallback: string
    imageUnavailableFallback: string
    marqueeHint: string
    marqueePause: string
    marqueePlay: string
    marqueePauseAria: string
    marqueePlayAria: string
    lightboxCloseAria: string
    lightboxPrev: string
    lightboxNext: string
    lightboxEmpty: string
  }
}

export const uiCopyByLocale: Record<Locale, UiCopy> = {
  id: {
    skipToContent: 'Langsung ke konten utama',
    backToTop: 'Kembali ke atas',
    nav: {
      mainAria: 'Navigasi utama',
      mobileAria: 'Navigasi mobile',
      footerAria: 'Navigasi footer',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      languageLabel: 'Pilih bahasa',
    },
    footer: {
      copyrightSuffix: 'Seluruh hak cipta dilindungi.',
      editionLabel: 'Portofolio Pribadi — Bahasa Indonesia',
    },
    home: {
      metaTitleSuffix: 'Portofolio',
      eyebrow: 'Portofolio Profesional',
      primaryCta: 'Lihat Proyek',
      secondaryCta: 'Hubungi Saya',
      scrollIndicator: 'Gulir ke proyek unggulan',
      featuredHeading: 'Proyek Unggulan',
      allProjectsLink: 'Semua proyek',
      skillsHeading: 'Keahlian Inti',
      aboutLink: 'Profil & pengalaman lengkap',
      closingHeading: 'Tertarik berdiskusi atau berkolaborasi?',
      closingBody:
        'Informasi kontak langsung tersedia melalui email, WhatsApp, LinkedIn, maupun GitHub.',
      closingCta: 'Buka Kontak',
    },
    about: {
      metaTitle: 'Tentang',
      metaDescription: 'Profil singkat, kekuatan utama, keahlian teknis, dan pengalaman',
      heading: 'Tentang Saya',
      strengthsHeading: 'Fokus & Kekuatan',
      skillsHeading: 'Keahlian Teknis',
      experienceHeading: 'Pengalaman',
      educationLink: 'Lihat pendidikan & sertifikat',
    },
    projects: {
      metaTitle: 'Proyek',
      metaDescription: 'Daftar proyek yang pernah dikerjakan oleh',
      heading: 'Proyek',
      intro:
        'Dokumentasi proyek pengembangan web dan pengujian perangkat lunak yang telah dikerjakan.',
      allCategory: 'Semua',
      filterAria: 'Filter kategori proyek',
      emptyTitle: 'Belum ada proyek',
      emptyDescription:
        'Belum ada proyek yang tersedia untuk ditampilkan pada kategori ini.',
    },
    projectDetail: {
      notFoundTitle: 'Proyek tidak ditemukan',
      notFoundDescription: 'Proyek yang Anda cari tidak tersedia.',
      notFoundHeading: 'Proyek tidak ditemukan',
      notFoundBody:
        'Tautan proyek yang Anda buka tidak tersedia atau sudah dipindahkan.',
      backToProjects: 'Kembali ke daftar proyek',
      backAllProjects: 'Kembali ke semua proyek',
      openDemo: 'Buka Demo',
      repository: 'Repositori',
      overviewHeading: 'Ringkasan Proyek',
      highlightsHeading: 'Poin Utama',
      roleLabel: 'Peran Saya',
      typeLabel: 'Jenis Pengerjaan',
      techLabel: 'Teknologi',
      galleryHeading: 'Galeri Tangkapan Layar',
      enlargeImagePrefix: 'Perbesar gambar',
      previewUnavailable: '[Tangkapan layar belum tersedia]',
    },
    education: {
      metaTitle: 'Pendidikan & Sertifikat',
      metaDescription: 'Riwayat pendidikan formal dan daftar sertifikasi',
      educationHeading: 'Pendidikan',
      emptyEducationTitle: 'Belum ada data pendidikan',
      emptyEducationDescription: 'Riwayat pendidikan belum ditambahkan.',
      gpaLabel: 'IPK',
      certificatesHeading: 'Sertifikat',
      certificatesIntro:
        'Sertifikasi kompetensi dan pelatihan teknis yang telah diselesaikan.',
      emptyCertTitle: 'Belum ada sertifikat',
      emptyCertDescription: 'Daftar sertifikat belum ditambahkan.',
      issuedPrefix: 'Terbit',
      credentialLink: 'Kredensial',
    },
    contact: {
      metaTitle: 'Kontak',
      metaDescription: 'Hubungi melalui email, WhatsApp, LinkedIn, atau GitHub.',
      emptyTitle: 'Informasi kontak belum tersedia',
      emptyDescription: 'Saluran komunikasi belum ditambahkan pada konfigurasi data.',
      copyLabel: 'Salin',
      copiedLabel: 'Tersalin',
      openLabel: 'Buka',
    },
    notFound: {
      metaTitle: 'Halaman tidak ditemukan',
      metaDescription: 'Halaman yang Anda tuju tidak tersedia.',
      heading: 'Halaman tidak ditemukan',
      body: 'Alamat yang Anda buka tidak tersedia atau telah berpindah. Silakan kembali ke beranda untuk melihat portofolio secara lengkap.',
      cta: 'Kembali ke Beranda',
    },
    shared: {
      rolePrefix: 'Peran',
      viewDetail: 'Lihat detail proyek',
      openDetail: 'Buka detail',
      projectPreviewFallback: '[Pratinjau proyek]',
      imageUnavailableFallback: '[Gambar belum tersedia]',
      marqueeHint:
        'Daftar keahlian teknis yang digunakan dalam pengembangan dan pengujian.',
      marqueePause: 'Jeda pita keahlian',
      marqueePlay: 'Putar pita keahlian',
      marqueePauseAria: 'Jeda animasi pita keahlian',
      marqueePlayAria: 'Putar animasi pita keahlian',
      lightboxCloseAria: 'Tutup pratinjau gambar',
      lightboxPrev: 'Sebelumnya',
      lightboxNext: 'Berikutnya',
      lightboxEmpty: '[Tangkapan layar belum tersedia]',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    backToTop: 'Back to top',
    nav: {
      mainAria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      footerAria: 'Footer navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    footer: {
      copyrightSuffix: 'All rights reserved.',
      editionLabel: 'Personal Portfolio — English',
    },
    home: {
      metaTitleSuffix: 'Portfolio',
      eyebrow: 'Professional Portfolio',
      primaryCta: 'View Projects',
      secondaryCta: 'Contact Me',
      scrollIndicator: 'Scroll to featured project',
      featuredHeading: 'Featured Project',
      allProjectsLink: 'All projects',
      skillsHeading: 'Core Skills',
      aboutLink: 'Full profile & experience',
      closingHeading: 'Interested in discussing or collaborating?',
      closingBody:
        'Direct contact channels are available via email, WhatsApp, LinkedIn, or GitHub.',
      closingCta: 'Open Contact',
    },
    about: {
      metaTitle: 'About',
      metaDescription: 'Short profile, key strengths, technical skills, and experience of',
      heading: 'About Me',
      strengthsHeading: 'Focus & Strengths',
      skillsHeading: 'Technical Skills',
      experienceHeading: 'Experience',
      educationLink: 'View education & certificates',
    },
    projects: {
      metaTitle: 'Projects',
      metaDescription: 'Projects built and tested by',
      heading: 'Projects',
      intro:
        'Documentation of web development and software testing projects.',
      allCategory: 'All',
      filterAria: 'Filter projects by category',
      emptyTitle: 'No projects yet',
      emptyDescription:
        'There are currently no projects available in this category.',
    },
    projectDetail: {
      notFoundTitle: 'Project not found',
      notFoundDescription: 'The project you are looking for is not available.',
      notFoundHeading: 'Project not found',
      notFoundBody:
        'The project link you opened is unavailable or has been moved.',
      backToProjects: 'Back to projects',
      backAllProjects: 'Back to all projects',
      openDemo: 'Open Demo',
      repository: 'Repository',
      overviewHeading: 'Project Overview',
      highlightsHeading: 'Key Points',
      roleLabel: 'My Role',
      typeLabel: 'Project Type',
      techLabel: 'Tech Stack',
      galleryHeading: 'Screenshot Gallery',
      enlargeImagePrefix: 'Enlarge image',
      previewUnavailable: '[Screenshot not available yet]',
    },
    education: {
      metaTitle: 'Education & Certificates',
      metaDescription: 'Formal education and certificates of',
      educationHeading: 'Education',
      emptyEducationTitle: 'No education records yet',
      emptyEducationDescription: 'Education details have not been added yet.',
      gpaLabel: 'GPA',
      certificatesHeading: 'Certificates',
      certificatesIntro:
        'Competency certifications and technical training completed.',
      emptyCertTitle: 'No certificates yet',
      emptyCertDescription: 'Certificate records have not been added yet.',
      issuedPrefix: 'Issued',
      credentialLink: 'Credential',
    },
    contact: {
      metaTitle: 'Contact',
      metaDescription: 'Contact via email, WhatsApp, LinkedIn, or GitHub.',
      emptyTitle: 'Contact information unavailable',
      emptyDescription: 'Contact channels have not been configured yet.',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      openLabel: 'Open',
    },
    notFound: {
      metaTitle: 'Page not found',
      metaDescription: 'The page you requested is unavailable.',
      heading: 'Page not found',
      body: 'The address you opened is unavailable or has been moved. Please return to the home page to view the portfolio.',
      cta: 'Back to Home',
    },
    shared: {
      rolePrefix: 'Role',
      viewDetail: 'View project details',
      openDetail: 'Open details',
      projectPreviewFallback: '[Project preview]',
      imageUnavailableFallback: '[Image not available]',
      marqueeHint:
        'Technical skills used in development and quality assurance.',
      marqueePause: 'Pause skill ribbon',
      marqueePlay: 'Play skill ribbon',
      marqueePauseAria: 'Pause skill ribbon animation',
      marqueePlayAria: 'Play skill ribbon animation',
      lightboxCloseAria: 'Close image preview',
      lightboxPrev: 'Previous',
      lightboxNext: 'Next',
      lightboxEmpty: '[Screenshot not available yet]',
    },
  },
}
