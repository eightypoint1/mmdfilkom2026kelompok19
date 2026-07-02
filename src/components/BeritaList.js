'use client';

import { useState } from 'react';
import ArticleCard from '@/components/ArticleCard';
import { getKategoriStyle } from '@/lib/kategori';

const KATEGORI_LIST = ['Semua', 'Kegiatan', 'Pengumuman', 'Potensi', 'Pembangunan', 'Lainnya'];

/**
 * @param {{ posts: import('@/lib/content').PostSummary[] }} props
 */
export default function BeritaList({ posts }) {
  const [kategori, setKategori] = useState('Semua');

  const filtered =
    kategori === 'Semua' ? posts : posts.filter((post) => post.kategori === kategori);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
        {KATEGORI_LIST.map((k) => {
          const isActive = kategori === k;
          const style = k === 'Semua' ? { tag: 'bg-instansi-blue text-white' } : getKategoriStyle(k);
          return (
            <button
              key={k}
              type="button"
              onClick={() => setKategori(k)}
              aria-pressed={isActive}
              className={`border px-4 py-1.5 text-sm font-medium ${
                isActive
                  ? `border-transparent ${style.tag}`
                  : 'border-gray-400 text-gray-700 hover:border-instansi-blue hover:text-instansi-blue'
              }`}
            >
              {k}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-600">Belum ada berita untuk kategori ini.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
