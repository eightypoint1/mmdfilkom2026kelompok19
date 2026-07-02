'use client';

import { useState } from 'react';
import ArticleCard from '@/components/ArticleCard';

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
        {KATEGORI_LIST.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKategori(k)}
            aria-pressed={kategori === k}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              kategori === k
                ? 'border-instansi-blue bg-instansi-blue text-white'
                : 'border-gray-300 text-gray-700 hover:border-instansi-blue hover:text-instansi-blue'
            }`}
          >
            {k}
          </button>
        ))}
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
