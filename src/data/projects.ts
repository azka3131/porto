import dukuhbendaInformasi from '@/assets/project-halaman-informasi.jpg'
import dukuhbendaUtama from '@/assets/project-halaman-utama.jpg'
import sesepanFasilitas from '@/assets/sdn-sesepan-fasilitas.jpg'
import sesepanUtama from '@/assets/sdn-sesepan-utama.jpg'
import type { Locale } from '@/lib/i18n'
import type { ProjectItem } from '@/types'

export const projectsByLocale: Record<Locale, ProjectItem[]> = {
  id: [
    {
      id: 'website-profil-sdn-dukuhbenda-02',
      slug: 'website-profil-sdn-dukuhbenda-02',
      title: 'Website Profil SDN Dukuhbenda 02',
      category: 'Pengembangan Web',
      projectType: 'Proyek Tim',
      role: 'Web Developer & QA Tester',
      period: undefined,
      featured: true,
      shortSummary: '[Deskripsi proyek]',
      overview: '[Deskripsi proyek]',
      highlights: [
        'Berperan sebagai Web Developer & QA Tester dalam tim.',
        'Dibangun menggunakan PHP, MySQL, dan CSS.',
      ],
      techStack: ['PHP', 'MySQL', 'CSS'],
      thumbnail: {
        src: dukuhbendaUtama,
        alt: 'Tangkapan layar halaman utama Website Profil SDN Dukuhbenda 02',
      },
      screenshots: [
        {
          src: dukuhbendaUtama,
          alt: 'Tangkapan layar halaman utama Website Profil SDN Dukuhbenda 02',
          caption: 'Halaman utama',
        },
        {
          src: dukuhbendaInformasi,
          alt: 'Tangkapan layar halaman informasi Website Profil SDN Dukuhbenda 02',
          caption: '[Tangkapan layar halaman informasi]',
        },
      ],
      demoUrl: '',
      repoUrl: '',
    },
    {
      id: 'website-profil-sdn-sesepan-02',
      slug: 'website-profil-sdn-sesepan-02',
      title: 'Website Profil SDN Sesepan 02',
      category: 'Pengembangan Web',
      projectType: 'Proyek Tim',
      role: 'Web Developer & QA Tester',
      period: undefined,
      featured: false,
      shortSummary: '[Deskripsi proyek]',
      overview: '[Deskripsi proyek]',
      highlights: [
        'Berperan sebagai Web Developer & QA Tester dalam tim.',
        'Dibangun menggunakan PHP, MySQL, dan CSS.',
      ],
      techStack: ['PHP', 'MySQL', 'CSS'],
      thumbnail: {
        src: sesepanUtama,
        alt: 'Tangkapan layar halaman utama Website Profil SDN Sesepan 02',
      },
      screenshots: [
        {
          src: sesepanUtama,
          alt: 'Tangkapan layar halaman utama Website Profil SDN Sesepan 02',
          caption: 'Halaman utama',
        },
        {
          src: sesepanFasilitas,
          alt: 'Tangkapan layar halaman fasilitas Website Profil SDN Sesepan 02',
          caption: 'Halaman fasilitas sekolah',
        },
      ],
      demoUrl: '',
      repoUrl: '',
    },
  ],
  en: [
    {
      id: 'website-profil-sdn-dukuhbenda-02',
      slug: 'website-profil-sdn-dukuhbenda-02',
      title: 'Website Profil SDN Dukuhbenda 02',
      category: 'Web Development',
      projectType: 'Team Project',
      role: 'Web Developer & QA Tester',
      period: undefined,
      featured: true,
      shortSummary: '[Project description]',
      overview: '[Project description]',
      highlights: [
        'Served as Web Developer & QA Tester in the team.',
        'Built with PHP, MySQL, and CSS.',
      ],
      techStack: ['PHP', 'MySQL', 'CSS'],
      thumbnail: {
        src: dukuhbendaUtama,
        alt: 'Home page screenshot of Website Profil SDN Dukuhbenda 02',
      },
      screenshots: [
        {
          src: dukuhbendaUtama,
          alt: 'Home page screenshot of Website Profil SDN Dukuhbenda 02',
          caption: 'Home page',
        },
        {
          src: dukuhbendaInformasi,
          alt: 'Information page screenshot of Website Profil SDN Dukuhbenda 02',
          caption: '[Information page screenshot]',
        },
      ],
      demoUrl: '',
      repoUrl: '',
    },
    {
      id: 'website-profil-sdn-sesepan-02',
      slug: 'website-profil-sdn-sesepan-02',
      title: 'Website Profil SDN Sesepan 02',
      category: 'Web Development',
      projectType: 'Team Project',
      role: 'Web Developer & QA Tester',
      period: undefined,
      featured: false,
      shortSummary: '[Project description]',
      overview: '[Project description]',
      highlights: [
        'Served as Web Developer & QA Tester in the team.',
        'Built with PHP, MySQL, and CSS.',
      ],
      techStack: ['PHP', 'MySQL', 'CSS'],
      thumbnail: {
        src: sesepanUtama,
        alt: 'Home page screenshot of Website Profil SDN Sesepan 02',
      },
      screenshots: [
        {
          src: sesepanUtama,
          alt: 'Home page screenshot of Website Profil SDN Sesepan 02',
          caption: 'Home page',
        },
        {
          src: sesepanFasilitas,
          alt: 'School facilities page screenshot of Website Profil SDN Sesepan 02',
          caption: 'School facilities page',
        },
      ],
      demoUrl: '',
      repoUrl: '',
    },
  ],
}
