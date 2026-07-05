import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPostSlugs, getAllPosts, getPostBySlug } from '@/lib/content';
import { formatTanggal } from '@/lib/tanggal';
import Breadcrumb from '@/components/Breadcrumb';

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.ringkasan,
  };
}

export default async function BeritaDetailPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = await getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === params.slug);
  const prevPost = allPosts[currentIndex + 1] || null;
  const nextPost = allPosts[currentIndex - 1] || null;

  return (
    <>
      <Breadcrumb items={[{ label: 'Berita', href: '/berita/' }, { label: post.title }]} />
      <article className="mx-auto max-w-container px-4 py-10">
        <Link href="/berita/" className="text-sm font-medium text-instansi-blue hover:underline">
          ← Kembali ke Berita
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-gray-900">{post.title}</h1>
        <p className="mt-2 text-sm text-gray-500">
          {formatTanggal(post.date)} · {post.author} · {post.kategori}
        </p>

        {post.thumbnail && (
          <div className="relative mt-6 aspect-video w-full overflow-hidden border border-gray-300 bg-gray-100">
            <Image src={post.thumbnail} alt={post.title} fill className="object-cover" />
          </div>
        )}

        <div
          className="prose prose-sm mt-8 max-w-none prose-headings:text-instansi-blue sm:prose-base"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <nav className="mt-12 flex justify-between gap-4 border-t border-gray-200 pt-6 text-sm">
          {prevPost ? (
            <Link
              href={`/berita/${prevPost.slug}/`}
              className="line-clamp-1 text-instansi-blue hover:underline"
            >
              ← {prevPost.title}
            </Link>
          ) : (
            <span />
          )}
          {nextPost && (
            <Link
              href={`/berita/${nextPost.slug}/`}
              className="line-clamp-1 text-right text-instansi-blue hover:underline"
            >
              {nextPost.title} →
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
