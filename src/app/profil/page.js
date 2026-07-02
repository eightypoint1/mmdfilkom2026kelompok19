import { getPage, getData } from '@/lib/content';
import StatistikGrid from '@/components/StatistikGrid';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata = {
  title: 'Profil Desa',
};

export default async function ProfilPage() {
  const profil = await getPage('profil');
  const visiMisi = await getPage('visi-misi');
  const statistik = getData('statistik');

  return (
    <>
      <Breadcrumb items={[{ label: 'Profil' }]} />
      <div className="mx-auto max-w-container px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">{profil.title}</h1>
        <div
          className="prose prose-sm mt-6 max-w-none prose-headings:text-instansi-blue sm:prose-base"
          dangerouslySetInnerHTML={{ __html: profil.contentHtml }}
        />

        <h2 className="mt-12 text-2xl font-bold text-gray-900">{visiMisi.title}</h2>
        <div
          className="prose prose-sm mt-6 max-w-none prose-headings:text-instansi-blue sm:prose-base"
          dangerouslySetInnerHTML={{ __html: visiMisi.contentHtml }}
        />

        <h2 className="mt-12 mb-4 text-2xl font-bold text-gray-900">Statistik Desa</h2>
        <StatistikGrid statistik={statistik} />
      </div>
    </>
  );
}
