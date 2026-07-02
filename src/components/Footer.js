/**
 * @param {{ pengaturan: Object }} props
 */
export default function Footer({ pengaturan }) {
  const year = '2026';

  return (
    <footer className="border-t border-gray-200 bg-instansi-blue-dark text-white">
      <div className="mx-auto max-w-container px-4 py-8">
        <p className="text-sm font-semibold">Pemerintah {pengaturan.nama_desa}</p>
        <p className="mt-1 text-sm text-white/80">{pengaturan.alamat}</p>

        <div className="mt-4 flex gap-4 text-sm">
          {pengaturan.instagram && (
            <a
              href={pengaturan.instagram}
              className="text-white/80 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          )}
          {pengaturan.tiktok && (
            <a
              href={pengaturan.tiktok}
              className="text-white/80 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          )}
        </div>

        <div className="mt-6 border-t border-white/20 pt-4 text-xs text-white/70">
          <p>© {year} Pemerintah {pengaturan.nama_desa}.</p>
          <p className="mt-1">Dikembangkan oleh MMD FILKOM UB Kelompok 19.</p>
        </div>
      </div>
    </footer>
  );
}
