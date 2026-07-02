# CLAUDE.md — Website Desa Tulungrejo

Official village profile & information website for Desa Tulungrejo, Kecamatan Wates, Kabupaten Blitar. Built for the MMD FILKOM UB 2026 program (Kelompok 19, Program 1).

This file is the single source of truth for how this project is built. Follow it exactly unless the user overrides it in chat.

**SCOPE OF THIS PHASE: development and local testing only.** The goal is a complete, working static site and CMS that can be fully tested on a local machine. Do NOT set up deployment, hosting accounts, CI, custom domains, or Netlify Identity in this phase. Hosting decisions have already been made (Netlify free tier + Git Gateway + a `.desa.id` custom domain) and will be executed in a later phase — nothing built now should conflict with that, but nothing should depend on it either.

---

## 1. Project goals (in priority order)

1. **Ease of development** — the team knows React. Zero new frameworks beyond Next.js itself. No backend code, no database, no auth code. Plain JavaScript, no TypeScript.
2. **Ease of use for the end user** — two end users:
   - *Visitors*: fast, readable, mobile-first pages (most desa visitors are on mid/low-end Android phones over cellular data).
   - *Perangkat desa / tim jurnalistik*: publish articles through Decap CMS's browser admin at `/admin` with a rich-text editor. They must never touch code or git directly.
3. **Ease of hosting (future phase)** — fully static output (`next build` with `output: 'export'`) so the site can later be deployed to any free static host with zero code changes.

Non-goals: user accounts for visitors, comments, search backend, e-government services (surat online, etc.). Keep scope tight — this must ship within the MMD timeline.

---

## 2. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** with `output: 'export'` in `next.config.mjs` | Pure static export. No server runtime, no API routes, no ISR. Set `images: { unoptimized: true }`. |
| Language | **JavaScript** (no TypeScript) | Use JSDoc comments on the content loader functions in `src/lib` to document data shapes — this replaces the type layer without adding a compile step. |
| Styling | **Tailwind CSS** | No component libraries. Keep the dependency tree small. |
| Content | **Markdown + YAML frontmatter** in `/content` | Parsed at build time with `gray-matter` + `remark`/`remark-html`. Plain markdown, not MDX. |
| CMS | **Decap CMS** served from `/public/admin` | Git-based. In this phase it runs entirely locally via `local_backend` + `decap-server` (no auth, no cloud account needed). |
| Hosting | *Deferred to a later phase* | Already decided: Netlify + Git Gateway + `.desa.id` domain. Not part of this build. |

**Hard constraints from static export — never violate these:**
- No `getServerSideProps`, no route handlers, no middleware, no `revalidate`.
- All article routes are generated at build time via `generateStaticParams()`.
- All content reads happen in build-time code (`fs.readFileSync` inside server components / lib functions is fine — it runs at build, not runtime).
- Do not hardcode any deployment URL anywhere. Absolute URLs (OpenGraph metadata, future sitemap) must read from a single `site_url` field in `content/data/pengaturan.yml` so the domain can be attached later with zero code changes.

---

## 3. Repository layout

```
.
├── CLAUDE.md
├── next.config.mjs            # output: 'export', trailingSlash: true, images.unoptimized
├── tailwind.config.js
├── jsconfig.json              # path alias: @/* → src/*
├── content/                   # ALL editable content lives here (Decap writes here)
│   ├── berita/                # articles — one .md per post
│   │   └── 2026-07-01-contoh-berita.md
│   ├── halaman/               # single pages as .md
│   │   ├── profil.md
│   │   └── visi-misi.md
│   └── data/                  # structured data as YAML, edited via Decap "files" collections
│       ├── pengaturan.yml     # site settings: nama desa, site_url, kontak, sosmed, hero text
│       ├── perangkat.yml      # struktur organisasi: list of {nama, jabatan, foto}
│       ├── statistik.yml      # data desa: penduduk, dusun, RT/RW, luas wilayah
│       └── potensi.yml        # potensi desa: list of {judul, kategori, deskripsi, foto}
├── public/
│   ├── admin/
│   │   ├── index.html         # loads Decap CMS from CDN
│   │   └── config.yml         # Decap collections config (see §5)
│   └── uploads/               # media_folder for Decap image uploads
├── src/
│   ├── app/
│   │   ├── layout.js          # root layout: header/nav/footer, metadata, fonts
│   │   ├── page.js            # Beranda
│   │   ├── profil/page.js     # Profil desa (renders content/halaman/profil.md + statistik)
│   │   ├── pemerintahan/page.js    # Struktur organisasi (renders perangkat.yml)
│   │   ├── potensi/page.js    # Potensi desa (renders potensi.yml)
│   │   ├── berita/
│   │   │   ├── page.js        # Article index, newest first
│   │   │   └── [slug]/page.js # Article detail — generateStaticParams from content/berita
│   │   └── kontak/page.js     # Alamat, jam layanan, peta (static embed), kontak
│   ├── components/            # Header, Footer, ArticleCard, PerangkatCard, etc.
│   └── lib/
│       └── content.js         # fs-based loaders: getAllPosts(), getPostBySlug(), getPage(), getData()
└── package.json
```

---

## 4. Pages & content model (what an Indonesian desa profile site needs)

Build exactly these pages. Every piece of text/image below must come from `/content` — **no hardcoded copy in components** (so the desa can edit everything via CMS without a developer).

### 4.1 Beranda (`/`)
- Hero: nama desa, tagline, hero photo (from `pengaturan.yml`).
- Sambutan singkat Kepala Desa (nama + foto + 2–3 kalimat, from `pengaturan.yml`).
- Statistik ringkas: jumlah penduduk, jumlah dusun (Sidodadi & Tulungrejo), luas wilayah, jumlah RT/RW (from `statistik.yml`).
- 3 berita terbaru (cards → link to `/berita`).
- Highlight potensi (3 items from `potensi.yml`).

### 4.2 Profil (`/profil`)
- Rendered markdown from `halaman/profil.md`: sejarah singkat, letak geografis, batas wilayah.
- Visi & misi section from `halaman/visi-misi.md`.
- Full statistik table from `statistik.yml`.

### 4.3 Pemerintahan (`/pemerintahan`)
- Struktur organisasi pemerintah desa rendered from `perangkat.yml`: Kepala Desa, Sekretaris Desa, Kaur/Kasi, Kepala Dusun, plus lembaga (BPD, PKK) as separate groups.
- Each person: foto (optional, fallback to initial-avatar), nama, jabatan.
- Render as a grouped grid, NOT an org-chart diagram (org charts break badly on mobile).

### 4.4 Berita (`/berita` and `/berita/[slug]`)
This is the journalistic team's home. Article frontmatter schema:

```yaml
---
title: string          # required
date: YYYY-MM-DD       # required, drives sort order
author: string         # default "Pemerintah Desa Tulungrejo"
kategori: enum         # Kegiatan | Pengumuman | Potensi | Pembangunan | Lainnya
thumbnail: image path  # optional
ringkasan: string      # 1–2 sentence excerpt for cards & meta description
---
(markdown body)
```

- Index page: newest first, category filter (simple client-side filter is fine), card shows thumbnail/ringkasan/date/kategori.
- Detail page: title, meta row (date · author · kategori), body, prev/next links.
- Slug = filename without extension. Decap's `slug` config handles this (see §5).

### 4.5 Potensi (`/potensi`)
- Grid of potensi cards from `potensi.yml` grouped by kategori: Pertanian, UMKM, Pariwisata.

### 4.6 Kontak (`/kontak`)
- Alamat kantor desa, jam pelayanan, telepon/WA, email, links to Instagram & TikTok resmi desa (all from `pengaturan.yml`).
- Embedded Google Maps iframe pointing to kantor desa (static embed URL stored in `pengaturan.yml` — an iframe embed works fine in a static export).

### Global
- Header nav: Beranda · Profil · Pemerintahan · Berita · Potensi · Kontak. Collapses to hamburger on mobile.
- Footer: alamat singkat, sosmed icons, "© 2026 Pemerintah Desa Tulungrejo" + small "Dikembangkan oleh MMD FILKOM UB Kelompok 19" credit.
- All UI copy in **Bahasa Indonesia**. Metadata (title/description per page) also in Indonesian.

---

## 5. Decap CMS configuration

`public/admin/index.html` loads Decap from CDN:

```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>Admin — Desa Tulungrejo</title>
</head>
<body>
  <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
</body>
</html>
```

`public/admin/config.yml` — collections must mirror §4 exactly:

```yaml
# LOCAL DEVELOPMENT/TESTING PHASE:
# local_backend + decap-server lets the whole team and the demo run with zero
# cloud accounts. The git-gateway backend below stays configured but inert;
# it becomes active only when the site is deployed in the hosting phase.
local_backend: true

backend:
  name: git-gateway
  branch: main

locale: id                 # Indonesian admin UI
media_folder: "public/uploads"
public_folder: "/uploads"

collections:
  - name: berita
    label: "Berita & Kegiatan"
    folder: "content/berita"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - { name: title, label: Judul, widget: string }
      - { name: date, label: Tanggal, widget: datetime, format: "YYYY-MM-DD" }
      - { name: author, label: Penulis, widget: string, default: "Pemerintah Desa Tulungrejo" }
      - { name: kategori, label: Kategori, widget: select,
          options: [Kegiatan, Pengumuman, Potensi, Pembangunan, Lainnya] }
      - { name: thumbnail, label: "Gambar Utama", widget: image, required: false }
      - { name: ringkasan, label: Ringkasan, widget: text }
      - { name: body, label: Isi Berita, widget: markdown }

  - name: halaman
    label: "Halaman Statis"
    files:
      - { name: profil, label: "Profil Desa", file: "content/halaman/profil.md",
          fields: [ { name: title, label: Judul, widget: string },
                    { name: body, label: Isi, widget: markdown } ] }
      - { name: visi_misi, label: "Visi & Misi", file: "content/halaman/visi-misi.md",
          fields: [ { name: title, label: Judul, widget: string },
                    { name: body, label: Isi, widget: markdown } ] }

  - name: data
    label: "Data Desa"
    files:
      - name: pengaturan
        label: "Pengaturan Situs"
        file: "content/data/pengaturan.yml"
        fields:
          - { name: nama_desa, label: "Nama Desa", widget: string }
          - { name: tagline, label: Tagline, widget: string }
          - { name: site_url, label: "URL Situs (diisi saat hosting)", widget: string, required: false }
          - { name: hero_foto, label: "Foto Hero", widget: image }
          - { name: sambutan_kades, label: "Sambutan Kepala Desa", widget: text }
          - { name: nama_kades, label: "Nama Kepala Desa", widget: string }
          - { name: foto_kades, label: "Foto Kepala Desa", widget: image, required: false }
          - { name: alamat, label: Alamat, widget: text }
          - { name: telepon, label: "Telepon/WA", widget: string, required: false }
          - { name: email, label: Email, widget: string, required: false }
          - { name: instagram, label: "URL Instagram", widget: string, required: false }
          - { name: tiktok, label: "URL TikTok", widget: string, required: false }
          - { name: maps_embed, label: "URL Embed Google Maps", widget: string }
      - name: statistik
        label: "Statistik Desa"
        file: "content/data/statistik.yml"
        fields:
          - { name: penduduk, label: "Jumlah Penduduk", widget: number }
          - { name: dusun, label: "Jumlah Dusun", widget: number, default: 2 }
          - { name: rt, label: "Jumlah RT", widget: number }
          - { name: rw, label: "Jumlah RW", widget: number }
          - { name: luas, label: "Luas Wilayah (ha)", widget: string }
      - name: perangkat
        label: "Perangkat Desa"
        file: "content/data/perangkat.yml"
        fields:
          - name: pemerintah
            label: "Pemerintah Desa"
            widget: list
            fields:
              - { name: nama, label: Nama, widget: string }
              - { name: jabatan, label: Jabatan, widget: string }
              - { name: foto, label: Foto, widget: image, required: false }
          - name: lembaga
            label: "Lembaga Desa (BPD, PKK, dll)"
            widget: list
            fields:
              - { name: lembaga, label: "Nama Lembaga", widget: string }
              - { name: nama, label: "Nama Ketua/Anggota", widget: string }
              - { name: jabatan, label: Jabatan, widget: string }
      - name: potensi
        label: "Potensi Desa"
        file: "content/data/potensi.yml"
        fields:
          - name: items
            label: "Daftar Potensi"
            widget: list
            fields:
              - { name: judul, label: Judul, widget: string }
              - { name: kategori, label: Kategori, widget: select,
                  options: [Pertanian, UMKM, Pariwisata] }
              - { name: deskripsi, label: Deskripsi, widget: text }
              - { name: foto, label: Foto, widget: image, required: false }
```

Rules:
- Any change to the content model must be made in **both** the Decap config and the loaders/JSDoc in `src/lib/content.js`. They must never drift.
- Keep field labels in Indonesian — the editors are perangkat desa.
- `local_backend: true` stays in the config for this entire phase. Removing it is a hosting-phase task.

---

## 6. Development & local testing workflow

```bash
npm run dev              # next dev — local development at localhost:3000
npx decap-server         # run in a second terminal — enables /admin locally (no login)
npm run build            # next build → static output in /out
npx serve out            # verify the actual static export before calling anything done
```

- With `decap-server` running alongside `next dev`, opening `http://localhost:3000/admin` gives the full CMS experience with no authentication — this is how the team demos the editorial workflow to each other and to the desa.
- **The end-to-end test that matters:** create a berita in the local admin → confirm the `.md` file appears in `content/berita/` → re-run `npm run build` → confirm the article renders in the static output. This proves the exact pipeline that will run in production.
- Seed `/content` with realistic placeholder data for Desa Tulungrejo (2 dusun: Sidodadi & Tulungrejo, Kec. Wates, Kab. Blitar, ±6.000 jiwa) plus 3 contoh berita, so every page renders meaningfully from the first build. Mark placeholders clearly (placeholder photos, "(data menyusul)") so the desa knows what to replace.
- Conventional commits (`feat:`, `fix:`, `content:`, `docs:`) with multiline bodies written as single-line `\n`-escaped strings.
- Verify `npm run build` succeeds after every meaningful change — a broken build is the one failure mode editors can't recover from later.

---

## 7. Design direction — official Indonesian government/desa style

The site must read unmistakably as a **situs resmi pemerintahan desa**, in line with the visual conventions of Indonesian government and desa.id websites — formal, trustworthy, institutional. Not a startup landing page, not a travel blog.

- **Identity header:** a top bar carrying the lambang (coat of arms) of Kabupaten Blitar or Desa Tulungrejo (use a clearly-marked placeholder image until the desa provides the real one), with "Pemerintah Desa Tulungrejo" and "Kecamatan Wates, Kabupaten Blitar" set beside it — the standard instansi header pattern. Navigation sits below it.
- **Color:** follow Indonesian government web conventions — a deep institutional blue as primary (in the family of the blues used across kemendagri/kabupaten portals), with red-and-white national identity accents used sparingly (e.g. a thin merah-putih rule under the header). Neutral grays for body surfaces. Define exact tokens in `tailwind.config.js` and use them consistently; never use raw Tailwind default colors ad hoc.
- **Typography:** formal and highly legible over characterful. A clean sans-serif for both headings and body (self-hosted via `next/font`, no runtime Google Fonts requests). Clear hierarchy through weight and size, not decorative faces. Body text 16px+ on mobile.
- **Layout:** conventional and predictable, as government sites should be — full-width identity header, hero with desa photo, card grids for berita/potensi, single-column article reading view with comfortable measure. Max-width ~72rem container on desktop, mobile-first single column.
- **Tone of restraint:** minimal animation (subtle hover states at most, respect `prefers-reduced-motion`). No gradients-as-decoration, no glassmorphism. Officialness comes from order, consistent spacing, and clear labeling.
- **Performance & accessibility floor:** semantic HTML, visible focus states, alt text on all content images, lazy-load article images. Target: every page usable on a slow 3G connection.

---

## 8. Definition of done (this phase)

1. `npm run build` produces a clean static export; all pages in §4 render with seeded content; `npx serve out` shows a fully working site.
2. Local Decap admin works end-to-end: open `/admin` with `decap-server` running → create a berita → the markdown file lands in `content/berita/` → rebuild → article appears on the site.
3. Fully responsive at 360px, 768px, 1280px widths.
4. Lighthouse (mobile, against the served static build): Performance ≥ 90, Accessibility ≥ 90 on Beranda and a berita detail page.
5. A `README.md` covering: local setup, the two-terminal dev workflow (`next dev` + `decap-server`), the build/verify steps, and a short "Tahap selanjutnya: hosting" section listing what is intentionally deferred (Netlify setup, Git Gateway/Identity, `.desa.id` DNS, removing `local_backend`).
