# Website Desa Tulungrejo

Situs profil resmi Desa Tulungrejo, Kecamatan Wates, Kabupaten Blitar. Dibangun
untuk program MMD FILKOM UB 2026 (Kelompok 19, Program 1).

Dibangun dengan Next.js 14 (App Router, static export), Tailwind CSS, dan
Decap CMS untuk pengelolaan konten berbasis Git. Lihat [CLAUDE.md](./CLAUDE.md)
untuk spesifikasi lengkap proyek.

## CMS: Decap CMS + DecapBridge

Branch ini menggunakan **Decap CMS** dengan autentikasi **DecapBridge**
(https://decapbridge.com) — layanan hosted pengganti kombinasi Netlify
Identity + Git Gateway yang **sudah deprecated dan bukan lagi opsi**. Dengan
DecapBridge, editor login memakai **email + password** dan **tidak perlu punya
akun GitHub** sama sekali. Target hosting produksi: **Cloudflare Pages**.

- **Uji lokal** (tidak butuh DecapBridge sama sekali):
  1. Terminal 1: `npm run dev`
  2. Terminal 2: `npx decap-server`
  3. Buka `http://localhost:3000/admin` — langsung masuk **tanpa login**
     (mode `local_backend`), berfungsi di browser apa pun.
- **Setup produksi:**
  1. ✅ Situs sudah terdaftar di dashboard **decapbridge.com** — site ID asli
     sudah terpasang di endpoint PKCE (`auth_endpoint`/`auth_token_endpoint`)
     di `public/admin/config.yml`.
  2. Beri DecapBridge sebuah GitHub token dengan akses ke repo ini (via
     dashboard, jika belum).
  3. Saat deploy ke Cloudflare Pages: hapus `local_backend: true` dari config.
  4. Undang para editor lewat email dari dashboard DecapBridge.

> **Catatan locale:** `locale: id` di `config.yml` tidak berpengaruh — paket
> `decap-cms-locales` (v3.7.0) tidak menyertakan bahasa Indonesia, sehingga UI
> admin tampil dalam bahasa Inggris. Label field tetap bahasa Indonesia karena
> didefinisikan sendiri di config.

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
- `content/data/` — data terstruktur dalam YAML (pengaturan situs,
  perangkat desa)

Model konten ini dicerminkan persis di `public/admin/config.yml` (konfigurasi
Decap CMS) dan `src/lib/content.js` (loader). Jika model konten berubah, kedua
file tersebut harus diperbarui bersamaan agar tidak terjadi drift.

## Panduan Penggunaan (Tutorial untuk Tim Jurnalistik Desa)

Panduan ini untuk perangkat desa / tim jurnalistik yang mengelola konten
melalui `/admin` — tidak perlu menyentuh kode atau git sama sekali. Semua
langkah di bawah menganggap Anda sudah membuka `/admin` dan berhasil masuk
(lokal: langsung masuk tanpa login selama `decap-server` berjalan; produksi:
login email+password lewat undangan DecapBridge setelah fase hosting selesai).

### Skenario 1: Menerbitkan Berita atau Pengumuman Baru

1. Di sidebar kiri, klik koleksi **"Berita & Kegiatan"**.
2. Klik **"New Berita & Kegiatan"**.
3. Isi field yang tersedia:
   - **Judul** — judul artikel.
   - **Tanggal** — tanggal publikasi, menentukan urutan tampil (terbaru di atas).
   - **Penulis** — sudah terisi otomatis "Pemerintah Desa Tulungrejo", bisa diganti.
   - **Kategori** — pilih salah satu: Kegiatan, Pengumuman, Potensi, Pembangunan, atau Lainnya.
   - **Gambar Utama** — opsional, unggah foto untuk kartu dan halaman artikel.
   - **Ringkasan** — 1–2 kalimat, tampil di kartu berita dan sebagai deskripsi pencarian.
   - **Isi Berita** — isi lengkap artikel, gunakan editor teks kaya (rich text).
4. Klik **"Publish"**.
5. Artikel langsung muncul di halaman **Berita** (terurut terbaru) dan bisa
   tampil di 3 slot "Berita Terbaru" pada Beranda.

### Skenario 2: Mengubah Profil Desa atau Visi & Misi

1. Klik koleksi **"Halaman Statis"**.
2. Pilih **"Profil Desa"** (letak geografis) atau **"Visi & Misi"**.
3. Edit judul dan isi lewat editor markdown.
4. Klik **"Publish"** — perubahan tampil di halaman **Profil**.

### Skenario 3: Mengubah Struktur Perangkat Desa

1. Klik koleksi **"Data Desa"** → **"Perangkat Desa"**.
2. Pada daftar **"Pemerintah Desa"**, tambah/ubah/hapus entri (Nama, Jabatan,
   Foto opsional) — misalnya saat ada pergantian Kepala Desa atau Kaur.
3. Pada daftar **"Lembaga Desa (BPD, PKK, dll)"**, kelola nama ketua/anggota
   lembaga.
4. Klik **"Publish"** — halaman **Pemerintahan** langsung diperbarui.

### Skenario 4: Mengubah Info Kontak dan Media Sosial

1. Klik koleksi **"Data Desa"** → **"Pengaturan Situs"**.
2. Perbarui field yang diperlukan: Alamat, Jam Pelayanan, Telepon/WA, Email,
   URL Instagram, URL TikTok, URL Embed Google Maps.
3. **Penting khusus untuk URL Instagram/TikTok**: isi dengan tautan lengkap
   dan valid, contoh `https://instagram.com/namaakun` — jangan menambahkan
   catatan seperti "(data menyusul)" di dalam field ini, karena field ini
   langsung dipakai sebagai tautan di footer dan akan rusak jika diisi teks
   tambahan. Untuk field teks biasa (Alamat, Telepon, Email), catatan seperti
   itu aman digunakan sebagai penanda data sementara.
4. Klik **"Publish"** — Alamat, Jam Pelayanan, Telepon/WA, Email, Instagram,
   dan TikTok tampil di **footer** semua halaman, sedangkan **Peta Lokasi**
   (URL Embed Google Maps) tampil di halaman **Beranda**.

### Catatan Umum

- Setiap **"Publish"** di `/admin` membuat commit git baru berisi perubahan
  konten. Di lokal, jalankan `npm run build` untuk melihat hasilnya di build
  statis (lihat "Alur uji end-to-end" di atas). Di produksi (setelah fase
  hosting), Cloudflare Pages akan otomatis membangun ulang situs setiap ada
  commit baru.
- Field bertipe gambar (foto) bersifat opsional di sebagian besar tempat —
  jika dikosongkan, situs menampilkan avatar inisial nama atau kotak
  placeholder, bukan error.

## Data Placeholder

Seluruh data desa saat ini adalah **data contoh (placeholder)** yang jelas
ditandai dengan teks "(data menyusul)" — termasuk nama kepala desa, alamat
lengkap, kontak, dan foto. Tim perangkat desa perlu menggantinya melalui
`/admin` sebelum situs dipublikasikan.

## Tahap Selanjutnya: Hosting

Fase ini secara sengaja **tidak** mencakup hal-hal berikut, karena akan
dikerjakan pada fase hosting terpisah:

- Setup akun dan proyek Cloudflare Pages
- Registrasi situs di DecapBridge (autentikasi CMS produksi — lihat langkah
  di bagian "CMS: Decap CMS + DecapBridge" di atas)
- Pengaturan DNS domain `.desa.id`
- Menghapus `local_backend: true` dari `public/admin/config.yml`
- Mengisi `site_url` di `content/data/pengaturan.yml` dengan domain final

Arsitektur situs (static export, tanpa server runtime) sudah disiapkan agar
transisi ke hosting tidak memerlukan perubahan kode apa pun.
