/**
 * Solid color mapping per berita kategori, used for card accent bars and tags.
 * @type {Record<string, { bar: string, tag: string }>}
 */
export const KATEGORI_STYLES = {
  Kegiatan: { bar: 'bg-instansi-blue', tag: 'bg-instansi-blue text-white' },
  Pengumuman: { bar: 'bg-instansi-merah', tag: 'bg-instansi-merah text-white' },
  Potensi: { bar: 'bg-emerald-700', tag: 'bg-emerald-700 text-white' },
  Pembangunan: { bar: 'bg-amber-600', tag: 'bg-amber-600 text-white' },
  Lainnya: { bar: 'bg-gray-500', tag: 'bg-gray-500 text-white' },
};

/**
 * Solid color mapping per potensi kategori.
 * @type {Record<string, { bar: string, tag: string }>}
 */
export const POTENSI_KATEGORI_STYLES = {
  Pertanian: { bar: 'bg-emerald-700', tag: 'bg-emerald-700 text-white' },
  UMKM: { bar: 'bg-instansi-blue', tag: 'bg-instansi-blue text-white' },
  Pariwisata: { bar: 'bg-amber-600', tag: 'bg-amber-600 text-white' },
};

const DEFAULT_STYLE = { bar: 'bg-gray-500', tag: 'bg-gray-500 text-white' };

/**
 * @param {string} kategori
 * @returns {{ bar: string, tag: string }}
 */
export function getKategoriStyle(kategori) {
  return KATEGORI_STYLES[kategori] || DEFAULT_STYLE;
}

/**
 * @param {string} kategori
 * @returns {{ bar: string, tag: string }}
 */
export function getPotensiKategoriStyle(kategori) {
  return POTENSI_KATEGORI_STYLES[kategori] || DEFAULT_STYLE;
}
