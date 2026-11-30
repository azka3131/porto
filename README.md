# Portofolio Pribadi — Iman Nur Azka

Antarmuka web portofolio pribadi berbahasa Indonesia yang dibangun dengan React, TypeScript, Vite, Tailwind CSS, shadcn/ui (dikustomisasi penuh), React Router, Lucide, dan Motion (Framer Motion).

---

## Teknologi yang Digunakan

- **React + TypeScript + Vite**
- **Tailwind CSS** (tema gelap navy–blue–off-white via CSS variables di `src/index.css`)
- **shadcn/ui** (komponen dasar di `src/components/ui/`)
- **React Router** (`src/App.tsx`, dengan *lazy-loaded routes*)
- **Motion (Framer Motion)** dan animasi CSS ringan (`src/components/effects/`)
- **Lucide React** (ikon)

---

## Cara Menjalankan Proyek

Pastikan **Node.js** (disarankan versi 20+) dan **npm** sudah terpasang.

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka alamat lokal yang ditampilkan pada terminal (umumnya `http://localhost:5173`).

3. **Periksa tipe TypeScript dan buat build produksi:**
   ```bash
   npm run build
   ```

4. **Pratinjau hasil build produksi:**
   ```bash
   npm run preview
   ```

5. **Jalankan linter:**
   ```bash
   npm run lint
   ```

---

## Struktur Folder Utama

```text
src/
├── assets/               # Gambar proyek & foto profil
├── components/
│   ├── effects/          # Efek gerak (splash, transisi, partikel, reveal, tilt, AR card, SkillTapeRibbons)
│   ├── layout/           # Navbar, Footer, MainLayout, PageMeta
│   ├── shared/           # Komponen reusable (ProjectCard, Lightbox, dll.)
│   └── ui/               # Komponen UI dasar (Button, Badge, Separator)
├── config/
│   └── motion.ts         # Durasi, easing, dan tombol aktif/nonaktif efek animasi
├── data/                 # Seluruh konten website (terpisah dari UI)
├── lib/                  # Utilitas umum & hook preferensi animasi
├── pages/                # Halaman aplikasi (Home, About, Projects, Detail, Education, Contact, 404)
├── services/             # Abstraksi pengambilan data (siap dihubungkan ke API/CMS nanti)
└── types/                # Definisi tipe TypeScript untuk setiap entitas data
```

---

## Cara Menambah atau Mengedit Konten

Seluruh teks dan daftar data tersimpan di folder `src/data/` (dengan dukungan dua bahasa: `id` untuk Bahasa Indonesia dan `en` untuk Bahasa Inggris) sehingga Anda **tidak perlu mengubah komponen halaman**.
- Teks antarmuka umum (label tombol, menu, footer) berada di `src/data/uiCopy.ts`.
- Data domain (`profile.ts`, `navigation.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `education.ts`, `certificates.ts`, `contact.ts`) masing-masing memiliki entri `id` dan `en`.

### 1. Profil & Foto (`src/data/profile.ts`)
- Ubah `name`, `roles`, `headlineIntro`, `aboutSummary`, atau `strengths`.
- Untuk mengganti placeholder foto:
  1. Simpan file gambar Anda di `src/assets/` (misalnya `src/assets/foto-profil.jpg`).
  2. Impor file tersebut di `src/data/profile.ts`:
     ```ts
     import fotoProfil from '@/assets/foto-profil.jpg'
     ```
  3. Isi properti `photo.src: fotoProfil` dan perbarui `photo.alt`.

### 2. Keahlian (`src/data/skills.ts`)
- `core`: daftar keahlian yang tampil pada pita keahlian bersilang di bagian bawah hero Beranda (`/`).
- `groups`: daftar keahlian per kategori yang tampil di halaman Tentang (`/about`).

### 3. Proyek (`src/data/projects.ts`)
- Untuk menambah proyek baru, cukup tambahkan satu objek baru bertipe `ProjectItem` ke dalam array `projectsData` beserta file gambarnya di `src/assets/`.
- Properti penting:
  - `slug`: penentu URL halaman detail (`/projects/<slug>`).
  - `category`: kategori proyek. **Filter kategori di halaman `/projects` otomatis tersembunyi jika hanya ada 1 kategori**, dan otomatis muncul bila terdapat lebih dari 1 kategori.
  - `featured: true`: menampilkan proyek di bagian *Proyek Unggulan* pada Beranda.
  - `demoUrl` / `repoUrl`: jika dikosongkan (`''`), tombol terkait otomatis disembunyikan.
  - `screenshots`: daftar gambar untuk galeri dan *lightbox* di halaman detail proyek.

### 4. Pengalaman (`src/data/experience.ts`)
- Tambahkan atau ubah objek `ExperienceItem` pada array `experienceData`.
- Properti `summary` bersifat opsional; ganti teks placeholder `[Deskripsi singkat ...]` dengan uraian pengalaman Anda.

### 5. Pendidikan (`src/data/education.ts`)
- Ubah atau tambahkan riwayat pendidikan formal pada array `educationData`.

### 6. Sertifikat (`src/data/certificates.ts`)
- Untuk menambah sertifikat baru, tambahkan satu objek `CertificateItem` ke `certificatesData`.
- Properti `issuer`, `issuedDate`, `credentialId`, dan `credentialUrl` bersifat opsional dan hanya ditampilkan jika terisi.

### 7. Kontak (`src/data/contact.ts`)
- Ganti nilai placeholder (`[Email]`, `[Nomor WhatsApp]`, `[URL LinkedIn]`, `[URL GitHub]`) pada properti `value` dan `copyValue`.
- Isi properti `href` (contoh: `mailto:nama@domain.com` atau `https://github.com/username`) untuk menampilkan tombol **Buka** di samping tombol **Salin**.

### 8. Pengaturan Animasi & Tema
- **Animasi**: Ubah durasi, easing, kecepatan/sudut `tapeRibbons`, atau nyalakan/matikan fitur gerak tertentu (seperti `splashEnabled`, `particlesEnabled`, `tiltEnabled`, `tapeRibbons.enabled`, `arCardEntranceEnabled`) di `src/config/motion.ts`.
- **Warna & Font**: Seluruh token warna dan tipografi tersimpan terpusat di `:root` pada `src/index.css`.

---

## Catatan Pengembangan Lanjutan (Backend / CMS)

Seluruh halaman mengambil data melalui `src/services/portfolioService.ts`. Ketika backend, API, atau CMS ditambahkan pada tahap berikutnya, cukup perbarui implementasi fungsi-fungsi di `portfolioService.ts` tanpa perlu menulis ulang komponen UI.
