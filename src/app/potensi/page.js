import { getData } from '@/lib/content';
import PotensiCard from '@/components/PotensiCard';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata = {
  title: 'Potensi Desa',
};

const KATEGORI_URUTAN = ['Pertanian', 'UMKM', 'Pariwisata'];

export default function PotensiPage() {
  const potensi = getData('potensi');

  return (
    <>
      <Breadcrumb items={[{ label: 'Potensi' }]} />
      <div className="mx-auto max-w-container px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">Potensi Desa</h1>
        <p className="mt-2 text-sm text-gray-600">
          Ragam potensi pertanian, UMKM, dan pariwisata {' '}
          {potensi.items.length > 0 ? 'yang dimiliki desa' : ''}.
        </p>

        {KATEGORI_URUTAN.map((kategori) => {
          const items = potensi.items.filter((item) => item.kategori === kategori);
          if (items.length === 0) return null;

          return (
            <section key={kategori} className="mt-10">
              <h2 className="mb-4 text-xl font-bold text-gray-900">{kategori}</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <PotensiCard key={item.judul} {...item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
