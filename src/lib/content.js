import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { load as loadYaml } from 'js-yaml';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const BERITA_DIR = path.join(CONTENT_DIR, 'berita');
const HALAMAN_DIR = path.join(CONTENT_DIR, 'halaman');
const DATA_DIR = path.join(CONTENT_DIR, 'data');

const DEFAULT_AUTHOR = 'Pemerintah Desa Tulungrejo';

/**
 * Adds lazy-loading attributes to inline <img> tags in rendered markdown,
 * per the performance floor (article images must lazy-load on slow connections).
 * @param {string} html
 * @returns {string}
 */
function lazyLoadImages(html) {
  return html.replace(/<img /g, '<img loading="lazy" decoding="async" ');
}

/**
 * @typedef {Object} PostSummary
 * @property {string} slug
 * @property {string} title
 * @property {string} date
 * @property {string} author
 * @property {'Kegiatan'|'Pengumuman'|'Potensi'|'Pembangunan'|'Lainnya'} kategori
 * @property {string} [thumbnail]
 * @property {string} ringkasan
 */

/**
 * @typedef {PostSummary & {contentHtml: string}} PostDetail
 */

/**
 * Returns the slugs of all berita markdown files (filename without extension).
 * @returns {string[]}
 */
export function getAllPostSlugs() {
  if (!fs.existsSync(BERITA_DIR)) return [];
  return fs
    .readdirSync(BERITA_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));
}

/**
 * Returns all berita posts (frontmatter only, no rendered body), newest first.
 * @returns {Promise<PostSummary[]>}
 */
export async function getAllPosts() {
  const slugs = getAllPostSlugs();
  const posts = slugs.map((slug) => {
    const fullPath = path.join(BERITA_DIR, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);
    return {
      slug,
      title: data.title,
      date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
      author: data.author || DEFAULT_AUTHOR,
      kategori: data.kategori,
      thumbnail: data.thumbnail || null,
      ringkasan: data.ringkasan,
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Returns a single berita post with rendered HTML body, or null if not found.
 * @param {string} slug
 * @returns {Promise<PostDetail | null>}
 */
export async function getPostBySlug(slug) {
  const fullPath = path.join(BERITA_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const processed = await remark().use(html).process(content);

  return {
    slug,
    title: data.title,
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
    author: data.author || DEFAULT_AUTHOR,
    kategori: data.kategori,
    thumbnail: data.thumbnail || null,
    ringkasan: data.ringkasan,
    contentHtml: lazyLoadImages(processed.toString()),
  };
}

/**
 * Returns a static halaman page (e.g. "profil", "visi-misi") with rendered HTML body.
 * @param {string} name
 * @returns {Promise<{title: string, contentHtml: string} | null>}
 */
export async function getPage(name) {
  const fullPath = path.join(HALAMAN_DIR, `${name}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const processed = await remark().use(html).process(content);

  return {
    title: data.title,
    contentHtml: lazyLoadImages(processed.toString()),
  };
}

/**
 * Returns parsed YAML data from content/data/<name>.yml.
 * @param {string} name
 * @returns {Object}
 */
export function getData(name) {
  const fullPath = path.join(DATA_DIR, `${name}.yml`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return loadYaml(fileContents);
}
