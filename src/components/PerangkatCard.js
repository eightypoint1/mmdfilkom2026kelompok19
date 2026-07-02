import Image from 'next/image';

/**
 * @param {{ nama: string, jabatan: string, foto?: string }} props
 */
export default function PerangkatCard({ nama, jabatan, foto }) {
  const initial = nama?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <div className="flex flex-col items-center rounded-lg border border-gray-200 bg-white p-4 text-center shadow-sm">
      <div className="relative h-20 w-20 overflow-hidden rounded-full bg-instansi-blue/10">
        {foto ? (
          <Image src={foto} alt={nama} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-instansi-blue">
            {initial}
          </div>
        )}
      </div>
      <p className="mt-3 text-sm font-semibold text-gray-900">{nama}</p>
      <p className="text-xs text-gray-600">{jabatan}</p>
    </div>
  );
}
