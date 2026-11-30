import type { Locale } from '@/lib/i18n'
import type { ContactData } from '@/types'

export const contactByLocale: Record<Locale, ContactData> = {
  id: {
    heading: 'Kontak',
    intro:
      'Untuk keperluan rekrutmen, kolaborasi teknis, atau informasi lanjutan, Anda dapat menghubungi saya melalui salah satu saluran berikut.',
    items: [
      {
        id: 'contact-email',
        type: 'email',
        label: 'Email',
        value: 'iazka3615@gmail.com',
        copyValue: 'iazka3615@gmail.com',
        href: 'mailto:iazka3615@gmail.com',
        helperText: 'Salin alamat email untuk korespondensi langsung.',
      },
      {
        id: 'contact-whatsapp',
        type: 'whatsapp',
        label: 'WhatsApp',
        value: '082223955659',
        copyValue: '082223955659',
        href: 'https://wa.me/6282223955659',
        helperText: 'Komunikasi cepat melalui pesan WhatsApp.',
      },
      {
        id: 'contact-linkedin',
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'https://www.linkedin.com/in/iman-nur-azka/',
        copyValue: 'https://www.linkedin.com/in/iman-nur-azka/',
        href: 'https://www.linkedin.com/in/iman-nur-azka/',
        helperText: 'Profil profesional dan riwayat ringkas.',
      },
      {
        id: 'contact-github',
        type: 'github',
        label: 'GitHub',
        value: 'https://github.com/azka3131',
        copyValue: 'https://github.com/azka3131',
        href: 'https://github.com/azka3131',
        helperText: 'Repositori kode dan catatan pengembangan.',
      },
    ],
  },
  en: {
    heading: 'Contact',
    intro:
      'For recruitment, technical collaboration, or further inquiries, you can reach me through any of the channels below.',
    items: [
      {
        id: 'contact-email',
        type: 'email',
        label: 'Email',
        value: 'iazka3615@gmail.com',
        copyValue: 'iazka3615@gmail.com',
        href: 'mailto:iazka3615@gmail.com',
        helperText: 'Copy email address for direct correspondence.',
      },
      {
        id: 'contact-whatsapp',
        type: 'whatsapp',
        label: 'WhatsApp',
        value: '082223955659',
        copyValue: '082223955659',
        href: 'https://wa.me/6282223955659',
        helperText: 'Quick messaging via WhatsApp.',
      },
      {
        id: 'contact-linkedin',
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'https://www.linkedin.com/in/iman-nur-azka/',
        copyValue: 'https://www.linkedin.com/in/iman-nur-azka/',
        href: 'https://www.linkedin.com/in/iman-nur-azka/',
        helperText: 'Professional profile and career summary.',
      },
      {
        id: 'contact-github',
        type: 'github',
        label: 'GitHub',
        value: 'https://github.com/azka3131',
        copyValue: 'https://github.com/azka3131',
        href: 'https://github.com/azka3131',
        helperText: 'Code repositories and development notes.',
      },
    ],
  },
}
