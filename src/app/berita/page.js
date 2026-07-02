import { getAllPosts } from '@/lib/content';
import BeritaList from '@/components/BeritaList';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata = {
  title: 'Berita',
};

export default async function BeritaIndexPage() {
  const posts = await getAllPosts();

  return (
    <>
      <Breadcrumb items={[{ label: 'Berita' }]} />
      <div className="mx-auto max-w-container px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">Berita & Kegiatan</h1>
        <p className="mt-2 text-sm text-gray-600">
          Informasi terbaru seputar kegiatan dan pengumuman {posts.length > 0 ? 'desa' : ''}.
        </p>
        <div className="mt-8">
          <BeritaList posts={posts} />
        </div>
      </div>
    </>
  );
}
