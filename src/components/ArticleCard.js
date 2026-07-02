import Link from 'next/link';
import Image from 'next/image';

/**
 * @param {{ post: import('@/lib/content').PostSummary }} props
 */
export default function ArticleCard({ post }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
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
        <span className="w-fit rounded bg-instansi-blue/10 px-2 py-0.5 text-xs font-medium text-instansi-blue">
          {post.kategori}
        </span>
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          <Link href={`/berita/${post.slug}/`} className="hover:text-instansi-blue">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-gray-600">{post.ringkasan}</p>
        <p className="text-xs text-gray-500">
          {post.date} · {post.author}
        </p>
      </div>
    </article>
  );
}
