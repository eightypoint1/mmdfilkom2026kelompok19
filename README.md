# Website Desa Tulungrejo

Situs profil resmi Desa Tulungrejo, Kecamatan Wates, Kabupaten Blitar. Dibangun
untuk program MMD FILKOM UB 2026 (Kelompok 19, Program 1).

Dibangun dengan Next.js 14 (App Router, static export), Tailwind CSS, dan
Decap CMS untuk pengelolaan konten berbasis Git. Lihat [CLAUDE.md](./CLAUDE.md)
untuk spesifikasi lengkap proyek.

## Prasyarat

- Node.js 18+ dan npm

## Instalasi

```bash
npm install
```

## Alur Kerja Pengembangan (Dua Terminal)

Situs ini butuh dua proses berjalan bersamaan saat pengembangan: server Next.js
dan server lokal Decap CMS.

**Terminal 1 — jalankan situs:**

```bash
npm run dev
```

Situs dapat diakses di `http://localhost:3000`.

**Terminal 2 — jalankan CMS lokal:**

```bash
npm run cms
```

Perintah ini menjalankan `decap-server`, yang mengaktifkan mode `local_backend`
di `public/admin/config.yml`. Dengan kedua server berjalan, buka
`http://localhost:3000/admin` untuk mengakses panel admin Decap CMS — **tanpa
perlu login atau akun cloud apa pun** pada tahap ini.

### Alur uji end-to-end yang wajib dicoba

1. Buka `/admin`, buat satu berita baru melalui form "Berita & Kegiatan".
2. Simpan (publish) — konfirmasi file markdown baru muncul di `content/berita/`.
3. Jalankan `npm run build`.
4. Konfirmasi berita baru tersebut muncul di halaman `/berita` hasil build statis.

Alur ini membuktikan pipeline penuh yang sama persis dengan yang akan berjalan
di produksi nanti.

## Build & Verifikasi Statis

```bash
npm run build     # next build -> menghasilkan folder /out
npx serve out     # sajikan hasil build statis untuk verifikasi akhir
```

Selalu jalankan `npm run build` setelah perubahan berarti — build yang gagal
adalah satu-satunya kegagalan yang tidak bisa diperbaiki editor konten di
kemudian hari.

## Menjalankan Test

```bash
npm test              # jalankan semua test
npm run test:watch    # mode watch
npm run test:coverage # laporan coverage (ambang 80%)
```

Test difokuskan pada `src/lib/content.js` — lapisan pemuatan konten (parsing
markdown + YAML) yang menjadi fondasi seluruh halaman.

## Struktur Konten

Semua konten yang dapat diedit berada di `/content`:

- `content/berita/` — artikel berita (satu file `.md` per artikel)
- `content/halaman/` — halaman statis (Profil, Visi & Misi)
- `content/data/` — data terstruktur dalam YAML (pengaturan situs, statistik,
  perangkat desa, potensi desa)

Model konten ini dicerminkan persis di `public/admin/config.yml` (konfigurasi
Decap CMS) dan `src/lib/content.js` (loader). Jika model konten berubah, kedua
file tersebut harus diperbarui bersamaan agar tidak terjadi drift.

## Data Placeholder

Seluruh data desa saat ini adalah **data contoh (placeholder)** yang jelas
ditandai dengan teks "(data menyusul)" — termasuk nama kepala desa, alamat
lengkap, kontak, dan foto. Tim perangkat desa perlu menggantinya melalui
`/admin` sebelum situs dipublikasikan.

## Tahap Selanjutnya: Hosting

Fase ini secara sengaja **tidak** mencakup hal-hal berikut, karena akan
dikerjakan pada fase hosting terpisah:

- Setup akun dan proyek Netlify
- Konfigurasi Git Gateway dan Netlify Identity (autentikasi CMS produksi)
- Pengaturan DNS domain `.desa.id`
- Menghapus `local_backend: true` dari `public/admin/config.yml`
- Mengisi `site_url` di `content/data/pengaturan.yml` dengan domain final

Arsitektur situs (static export, tanpa server runtime) sudah disiapkan agar
transisi ke hosting tidak memerlukan perubahan kode apa pun.
