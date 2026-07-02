import Image from 'next/image';
import { getPotensiKategoriStyle } from '@/lib/kategori';

/**
 * @param {{ judul: string, kategori: string, deskripsi: string, foto?: string }} props
 */
export default function PotensiCard({ judul, kategori, deskripsi, foto }) {
  const style = getPotensiKategoriStyle(kategori);

  return (
    <div className="flex flex-col overflow-hidden border border-gray-300 bg-white">
      <div className={`h-1 w-full ${style.bar}`} aria-hidden="true" />
      <div className="relative aspect-video w-full bg-gray-100">
        {foto ? (
          <Image src={foto} alt={judul} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            Tidak ada gambar
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className={`w-fit px-2 py-0.5 text-xs font-medium ${style.tag}`}>
          {kategori}
        </span>
        <h3 className="text-base font-semibold text-gray-900">{judul}</h3>
        <p className="text-sm text-gray-600">{deskripsi}</p>
      </div>
    </div>
  );
}
