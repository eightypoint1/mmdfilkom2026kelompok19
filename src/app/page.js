import Image from 'next/image';
import Link from 'next/link';
import { getData, getAllPosts } from '@/lib/content';
import ArticleCard from '@/components/ArticleCard';
import StatistikGrid from '@/components/StatistikGrid';

export default async function BerandaPage() {
  const pengaturan = getData('pengaturan');
  const statistik = getData('statistik');
  const posts = await getAllPosts();
  const beritaTerbaru = posts.slice(0, 3);

  return (
    <>
      <section className="relative flex min-h-[24rem] items-end overflow-hidden bg-instansi-blue-dark text-white">
        <Image
          src={pengaturan.hero_foto}
          alt={pengaturan.nama_desa}
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-container px-4 py-12">
          <h1 className="text-3xl font-bold sm:text-4xl">{pengaturan.nama_desa}</h1>
          <p className="mt-2 text-lg text-white/90">{pengaturan.tagline}</p>
        </div>
      </section>

      <section className="mx-auto max-w-container px-4 py-10">
        <div className="flex flex-col items-center gap-6 border border-t-2 border-gray-300 border-t-instansi-blue bg-white p-6 sm:flex-row">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-instansi-blue/10">
            {pengaturan.foto_kades ? (
              <Image
                src={pengaturan.foto_kades}
                alt={pengaturan.nama_kades}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-instansi-blue">
                {pengaturan.nama_kades?.trim()?.charAt(0)?.toUpperCase() || '?'}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-600">{pengaturan.sambutan_kades}</p>
            <p className="mt-2 text-sm font-semibold text-gray-900">
              {pengaturan.nama_kades}
            </p>
            <p className="text-xs text-gray-500">Kepala Desa {pengaturan.nama_desa}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-container px-4 py-6">
        <h2 className="mb-4 text-xl font-bold text-gray-900">Statistik Desa</h2>
        <StatistikGrid statistik={statistik} />
      </section>

      <section className="mx-auto max-w-container px-4 py-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Berita Terbaru</h2>
          <Link href="/berita/" className="text-sm font-medium text-instansi-blue hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beritaTerbaru.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-container px-4 py-10">
        <h2 className="mb-4 text-xl font-bold text-gray-900">Lokasi Kantor Desa</h2>
        <div className="aspect-video w-full overflow-hidden border border-gray-300">
          <iframe
            src={pengaturan.maps_embed}
            title="Peta Lokasi Kantor Desa"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
