# Kelarin Consulting — Company Profile & Portfolio Web App

Website company profile modern untuk **Kelarin Consulting** (`kelarinconsulting.web.id`) yang dibangun menggunakan **React + Vite + TypeScript + Tailwind CSS**, mengacu pada palet editorial (`#CFCFCF`, `#14181F`, `#4ED5F0`, `#EF8263`), tipografi **Public Sans**, **floating pill navbar**, dan transisi blok piksel dari hero `#CFCFCF` ke konten `#14181F`.

## Tech Stack & Libraries
- **Core**: React 18, Vite 6, TypeScript, Tailwind CSS 3, React Router DOM 6
- **UI Primitives (shadcn/ui)**: Radix UI (`accordion`, `dialog`, `tabs`, `slot`), `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
- **Motion & Scroll**: `lenis` (smooth scrolling), `gsap` + `ScrollTrigger`, `motion` (`motion/react`), `lottie-react`
- **Visual & Interactive**: `vanta` (`vanta.net.min` + `three@0.134.0`), `react-rough-notation`, `@dnd-kit/core` + `@dnd-kit/sortable` (Sprint Priority Builder), `@number-flow/react` (animated counters & estimator), `react-virtuoso` (virtualized Blog & FAQ archives), `sonner` (toast notifications)

## Halaman (9 Routes Lengkap)
1. `/` — **Beranda (Homepage)**: Hero `#CFCFCF` + Pixel Mosaic Transition ke `#14181F`, Ringkasan Perusahaan, Keunggulan, Layanan Utama, Drag & Drop Sprint Builder, Portofolio Pilihan, Testimoni, CTA dengan Vanta.js.
2. `/about` — **Tentang Kami (About Us)**: Sejarah, Visi & Misi, Nilai Perusahaan, Profil Manajemen (Luthfi Indrawan & Partner Network), Pengalaman & Tech Stack.
3. `/services` — **Layanan & Produk**: Tabs (Static/Company Profile, Fullstack Web Apps, Student & Academic), manfaat, alur pengerjaan 4 tahap (dengan Lottie), estimasi waktu (`NumberFlow`), Sprint Builder (`@dnd-kit`), dan FAQ layanan.
4. `/projects` — **Portofolio & Studi Kasus**: Filter kategori + modal studi kasus interaktif dengan toggle perbandingan Before & After (`#EF8263` vs `#4ED5F0`).
5. `/testimonials` — **Testimoni Klien**: Kutipan riset Nielsen, rating (`NumberFlow`), testimoni tertulis, video modal placeholder, logo klien/proyek.
6. `/blog` & `/blog/:slug` — **Blog & Artikel**: Pencarian + filter + daftar virtualisasi (`react-virtuoso`), termasuk 3 artikel utama (Penyebab Website Kehilangan Kepercayaan, SEO On-Page, UX Website).
7. `/contact` — **Kontak**: Header Vanta.js, WhatsApp/Telepon (`+62 813-1828-1410`), Email, lokasi & embed Google Maps, form brief interaktif dengan konfirmasi Lottie + toast Sonner + redirect WhatsApp.
8. `/faq` — **FAQ**: Pencarian + filter kategori + akordeon virtualisasi (`react-virtuoso`).
9. `/careers` — **Karier**: Filter lowongan, detail & Quick Apply modal, budaya perusahaan, benefit, dan 4 tahap proses rekrutmen.

## Cara Setup Lokal

1. Ekstrak `kelarin-consulting-web.zip` lalu masuk ke folder proyek:
   ```bash
   cd kelarin-consulting-web
   ```
2. Install semua dependency:
   ```bash
   npm install
   ```
   *(Jika npm menampilkan warning peer dependency ringan dari React 18/plugin lama, gunakan `npm install --legacy-peer-deps`.)*
3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` di browser.
4. Build untuk produksi:
   ```bash
   npm run build
   npm run preview
   ```

## Catatan Kustomisasi Sebelum Publikasi
- **Email & Alamat Kantor**: Periksa `src/data/company.ts` (email saat ini `hello@kelarinconsulting.web.id` — pastikan domain email/forwarding aktif; alamat peta saat ini berpusat di Bekasi, Jawa Barat).
- **Testimoni & Video**: Ganti data contoh di `src/data/testimonials.ts` dengan ulasan asli klien serta embed URL video YouTube/Loom bila tersedia.
- **Deploy**: Sudah tersedia `vercel.json` dan `netlify.toml` dengan SPA rewrite fallback agar semua route React Router dapat diakses langsung.
