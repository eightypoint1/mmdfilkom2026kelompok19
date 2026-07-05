import fs from 'fs';
import path from 'path';
import {
  getAllPosts,
  getPostBySlug,
  getAllPostSlugs,
  getPage,
  getData,
} from './content';

const OMITTED_FIELDS_SLUG = '2099-01-01-test-fixture-omitted-fields';
const OMITTED_FIELDS_PATH = path.join(
  process.cwd(),
  'content/berita',
  `${OMITTED_FIELDS_SLUG}.md`
);

beforeAll(() => {
  fs.writeFileSync(
    OMITTED_FIELDS_PATH,
    [
      '---',
      'title: "Fixture Uji Field Opsional"',
      'date: "2099-01-01"',
      'kategori: Lainnya',
      'ringkasan: "Fixture untuk menguji default author/thumbnail dan normalisasi tanggal."',
      '---',
      '',
      'Isi fixture.',
      '',
      '![Foto kegiatan](/uploads/placeholder.svg)',
      '',
    ].join('\n')
  );
});

afterAll(() => {
  fs.unlinkSync(OMITTED_FIELDS_PATH);
});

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
    const post = posts.find((p) => p.slug === OMITTED_FIELDS_SLUG);
    expect(post.author).toBe('Pemerintah Desa Tulungrejo');
  });

  it('defaults thumbnail to null when omitted', async () => {
    const posts = await getAllPosts();
    const post = posts.find((p) => p.slug === OMITTED_FIELDS_SLUG);
    expect(post.thumbnail).toBeNull();
  });

  it('normalizes a quoted string date the same as an unquoted YAML date', async () => {
    const posts = await getAllPosts();
    const post = posts.find((p) => p.slug === OMITTED_FIELDS_SLUG);
    expect(post.date).toBe('2099-01-01');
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
    const post = await getPostBySlug(OMITTED_FIELDS_SLUG);
    expect(post.author).toBe('Pemerintah Desa Tulungrejo');
    expect(post.thumbnail).toBeNull();
    expect(post.date).toBe('2099-01-01');
  });

  it('adds lazy-loading attributes to inline body images', async () => {
    const post = await getPostBySlug(OMITTED_FIELDS_SLUG);
    expect(post.contentHtml).toEqual(
      expect.stringContaining('<img loading="lazy" decoding="async"')
    );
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

  it('parses perangkat.yml with pemerintah and lembaga lists', () => {
    const data = getData('perangkat');
    expect(Array.isArray(data.pemerintah)).toBe(true);
    expect(Array.isArray(data.lembaga)).toBe(true);
    expect(data.pemerintah[0]).toHaveProperty('jabatan');
  });
});
