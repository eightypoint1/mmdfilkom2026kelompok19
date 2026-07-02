import { getData } from '@/lib/content';

export const metadata = {
  title: 'Kontak',
};

export default function KontakPage() {
  const pengaturan = getData('pengaturan');

  return (
    <div className="mx-auto max-w-container px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">Kontak</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold uppercase text-gray-500">Alamat Kantor Desa</h2>
            <p className="mt-1 text-gray-900">{pengaturan.alamat}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase text-gray-500">Jam Pelayanan</h2>
            <p className="mt-1 text-gray-900">{pengaturan.jam_layanan}</p>
          </div>
          {pengaturan.telepon && (
            <div>
              <h2 className="text-sm font-semibold uppercase text-gray-500">Telepon / WA</h2>
              <p className="mt-1 text-gray-900">{pengaturan.telepon}</p>
            </div>
          )}
          {pengaturan.email && (
            <div>
              <h2 className="text-sm font-semibold uppercase text-gray-500">Email</h2>
              <p className="mt-1 text-gray-900">{pengaturan.email}</p>
            </div>
          )}
          <div className="flex gap-4 pt-2">
            {pengaturan.instagram && (
              <a
                href={pengaturan.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-instansi-blue hover:underline"
              >
                Instagram
              </a>
            )}
            {pengaturan.tiktok && (
              <a
                href={pengaturan.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-instansi-blue hover:underline"
              >
                TikTok
              </a>
            )}
          </div>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-lg border border-gray-200">
          <iframe
            src={pengaturan.maps_embed}
            title="Peta Lokasi Kantor Desa"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
