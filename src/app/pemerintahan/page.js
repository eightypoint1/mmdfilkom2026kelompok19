import { getData } from '@/lib/content';
import PerangkatCard from '@/components/PerangkatCard';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata = {
  title: 'Pemerintahan',
};

export default function PemerintahanPage() {
  const perangkat = getData('perangkat');

  return (
    <>
      <Breadcrumb items={[{ label: 'Pemerintahan' }]} />
      <div className="mx-auto max-w-container px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">Struktur Pemerintahan Desa</h1>

        <h2 className="mt-10 mb-4 text-xl font-bold text-gray-900">Pemerintah Desa</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {perangkat.pemerintah.map((p) => (
            <PerangkatCard key={`${p.nama}-${p.jabatan}`} {...p} />
          ))}
        </div>

        <h2 className="mt-12 mb-4 text-xl font-bold text-gray-900">
          Lembaga Desa (BPD, PKK, dll)
        </h2>
        <div className="overflow-x-auto border border-gray-300 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3">Lembaga</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Jabatan</th>
              </tr>
            </thead>
            <tbody>
              {perangkat.lembaga.map((l) => (
                <tr key={`${l.lembaga}-${l.nama}`} className="border-t border-gray-200">
                  <td className="px-4 py-3">{l.lembaga}</td>
                  <td className="px-4 py-3">{l.nama}</td>
                  <td className="px-4 py-3">{l.jabatan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
