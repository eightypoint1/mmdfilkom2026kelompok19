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

## Panduan Penggunaan (Tutorial untuk Tim Jurnalistik Desa)

Panduan ini untuk perangkat desa / tim jurnalistik yang mengelola konten
melalui `/admin` — tidak perlu menyentuh kode atau git sama sekali. Semua
langkah di bawah menganggap Anda sudah membuka `/admin` dan berhasil masuk
(lokal: langsung masuk tanpa login selama `decap-server` berjalan; produksi:
login lewat undangan Netlify Identity setelah fase hosting selesai).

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
2. Pilih **"Profil Desa"** (sejarah, letak geografis, batas wilayah) atau
   **"Visi & Misi"**.
3. Edit judul dan isi lewat editor markdown.
4. Klik **"Publish"** — perubahan tampil di halaman **Profil**.

### Skenario 3: Memperbarui Statistik Desa

1. Klik koleksi **"Data Desa"** → **"Statistik Desa"**.
2. Perbarui angka: Jumlah Penduduk, Jumlah Dusun, Jumlah RT, Jumlah RW, Luas
   Wilayah.
3. Klik **"Publish"** — angka baru otomatis tampil di Beranda dan halaman Profil.

### Skenario 4: Mengubah Struktur Perangkat Desa

1. Klik koleksi **"Data Desa"** → **"Perangkat Desa"**.
2. Pada daftar **"Pemerintah Desa"**, tambah/ubah/hapus entri (Nama, Jabatan,
   Foto opsional) — misalnya saat ada pergantian Kepala Desa atau Kaur.
3. Pada daftar **"Lembaga Desa (BPD, PKK, dll)"**, kelola nama ketua/anggota
   lembaga.
4. Klik **"Publish"** — halaman **Pemerintahan** langsung diperbarui.

### Skenario 5: Menambah Potensi Desa (Pertanian, UMKM, Pariwisata)

1. Klik koleksi **"Data Desa"** → **"Potensi Desa"**.
2. Tambah item baru di daftar **"Daftar Potensi"**: Judul, Kategori (pilih
   Pertanian, UMKM, atau Pariwisata), Deskripsi, Foto opsional.
3. Klik **"Publish"** — item baru tampil di halaman **Potensi** (dikelompokkan
   per kategori) dan bisa masuk ke 3 highlight di Beranda.

### Skenario 6: Mengubah Info Kontak dan Media Sosial

1. Klik koleksi **"Data Desa"** → **"Pengaturan Situs"**.
2. Perbarui field yang diperlukan: Alamat, Jam Pelayanan, Telepon/WA, Email,
   URL Instagram, URL TikTok, URL Embed Google Maps.
3. **Penting khusus untuk URL Instagram/TikTok**: isi dengan tautan lengkap
   dan valid, contoh `https://instagram.com/namaakun` — jangan menambahkan
   catatan seperti "(data menyusul)" di dalam field ini, karena field ini
   langsung dipakai sebagai tautan di halaman Kontak dan akan rusak jika
   diisi teks tambahan. Untuk field teks biasa (Alamat, Telepon, Email),
   catatan seperti itu aman digunakan sebagai penanda data sementara.
4. Klik **"Publish"** — perubahan tampil di halaman **Kontak** dan footer
   semua halaman.

### Catatan Umum

- Setiap **"Publish"** di `/admin` membuat commit git baru berisi perubahan
  konten. Di lokal, jalankan `npm run build` untuk melihat hasilnya di build
  statis (lihat "Alur uji end-to-end" di atas). Di produksi (setelah fase
  hosting), Netlify akan otomatis membangun ulang situs setiap ada commit baru.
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

- Setup akun dan proyek Netlify
- Konfigurasi Git Gateway dan Netlify Identity (autentikasi CMS produksi)
- Pengaturan DNS domain `.desa.id`
- Menghapus `local_backend: true` dari `public/admin/config.yml`
- Mengisi `site_url` di `content/data/pengaturan.yml` dengan domain final

Arsitektur situs (static export, tanpa server runtime) sudah disiapkan agar
transisi ke hosting tidak memerlukan perubahan kode apa pun.
