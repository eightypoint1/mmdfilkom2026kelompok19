import Link from 'next/link';
import Image from 'next/image';
import { getKategoriStyle } from '@/lib/kategori';
import { formatTanggal } from '@/lib/tanggal';

/**
 * @param {{ post: import('@/lib/content').PostSummary }} props
 */
export default function ArticleCard({ post }) {
  const style = getKategoriStyle(post.kategori);

  return (
    <article className="flex flex-col overflow-hidden border border-gray-300 bg-white">
      <div className={`h-1 w-full ${style.bar}`} aria-hidden="true" />
      <div className="relative aspect-video w-full bg-gray-100">
        {post.thumbnail ? (
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            Tidak ada gambar
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className={`w-fit px-2 py-0.5 text-xs font-medium ${style.tag}`}>
          {post.kategori}
        </span>
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          <Link href={`/berita/${post.slug}/`} className="hover:text-instansi-blue">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-gray-600">{post.ringkasan}</p>
        <p className="text-xs text-gray-500">
          {formatTanggal(post.date)} · {post.author}
        </p>
      </div>
    </article>
  );
}
