import {
  getAllPosts,
  getPostBySlug,
  getAllPostSlugs,
  getPage,
  getData,
} from './content';

describe('getAllPosts', () => {
  it('returns all seeded berita posts', async () => {
    const posts = await getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
  });

  it('sorts posts newest first by date', async () => {
    const posts = await getAllPosts();
    const dates = posts.map((p) => new Date(p.date).getTime());
    const sorted = [...dates].sort((a, b) => b - a);
    expect(dates).toEqual(sorted);
  });

  it('includes required frontmatter fields on each post', async () => {
    const posts = await getAllPosts();
    for (const post of posts) {
      expect(post).toHaveProperty('slug');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('date');
      expect(post).toHaveProperty('author');
      expect(post).toHaveProperty('kategori');
      expect(post).toHaveProperty('ringkasan');
    }
  });

  it('defaults author to "Pemerintah Desa Tulungrejo" when omitted', async () => {
    const posts = await getAllPosts();
    const post = posts.find((p) => p.slug === '2026-05-01-contoh-berita-data-menyusul');
    expect(post.author).toBe('Pemerintah Desa Tulungrejo');
  });

  it('defaults thumbnail to null when omitted', async () => {
    const posts = await getAllPosts();
    const post = posts.find((p) => p.slug === '2026-05-01-contoh-berita-data-menyusul');
    expect(post.thumbnail).toBeNull();
  });

  it('normalizes a quoted string date the same as an unquoted YAML date', async () => {
    const posts = await getAllPosts();
    const post = posts.find((p) => p.slug === '2026-05-01-contoh-berita-data-menyusul');
    expect(post.date).toBe('2026-05-01');
  });

  it('does not include the markdown body in the list view', async () => {
    const posts = await getAllPosts();
    expect(posts[0]).not.toHaveProperty('contentHtml');
  });
});

describe('getAllPostSlugs', () => {
  it('returns slugs derived from filenames without extension', () => {
    const slugs = getAllPostSlugs();
    expect(slugs).toContain('2026-06-01-musyawarah-desa-rkp');
    expect(slugs.every((s) => !s.endsWith('.md'))).toBe(true);
  });
});

describe('getPostBySlug', () => {
  it('returns full post detail with rendered HTML body', async () => {
    const post = await getPostBySlug('2026-06-01-musyawarah-desa-rkp');
    expect(post.title).toBe('Musyawarah Desa Bahas Rencana Kerja Pembangunan');
    expect(post.kategori).toBe('Kegiatan');
    expect(post.contentHtml).toEqual(expect.stringContaining('<p>'));
  });

  it('returns null for a slug that does not exist', async () => {
    const post = await getPostBySlug('slug-yang-tidak-ada');
    expect(post).toBeNull();
  });

  it('defaults author, thumbnail, and normalizes date when frontmatter omits them', async () => {
    const post = await getPostBySlug('2026-05-01-contoh-berita-data-menyusul');
    expect(post.author).toBe('Pemerintah Desa Tulungrejo');
    expect(post.thumbnail).toBeNull();
    expect(post.date).toBe('2026-05-01');
  });
});

describe('getPage', () => {
  it('returns rendered HTML for the profil page', async () => {
    const page = await getPage('profil');
    expect(page.title).toBe('Profil Desa');
    expect(page.contentHtml).toEqual(expect.stringContaining('<h2>'));
  });

  it('returns rendered HTML for the visi-misi page', async () => {
    const page = await getPage('visi-misi');
    expect(page.title).toBe('Visi & Misi');
    expect(page.contentHtml).toEqual(expect.stringContaining('<h2>'));
  });
});

describe('getData', () => {
  it('parses pengaturan.yml into a plain object', () => {
    const data = getData('pengaturan');
    expect(data.nama_desa).toBe('Desa Tulungrejo');
    expect(data).toHaveProperty('alamat');
  });

  it('parses statistik.yml with numeric fields', () => {
    const data = getData('statistik');
    expect(typeof data.penduduk).toBe('number');
    expect(data.dusun).toBe(2);
  });

  it('parses perangkat.yml with pemerintah and lembaga lists', () => {
    const data = getData('perangkat');
    expect(Array.isArray(data.pemerintah)).toBe(true);
    expect(Array.isArray(data.lembaga)).toBe(true);
    expect(data.pemerintah[0]).toHaveProperty('jabatan');
  });

  it('parses potensi.yml with an items list grouped by kategori', () => {
    const data = getData('potensi');
    expect(Array.isArray(data.items)).toBe(true);
    const kategoris = new Set(data.items.map((i) => i.kategori));
    expect(kategoris.has('Pertanian')).toBe(true);
  });
});
