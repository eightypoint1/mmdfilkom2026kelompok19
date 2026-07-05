import { Open_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getData } from '@/lib/content';

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export function generateMetadata() {
  const pengaturan = getData('pengaturan');
  const title = `${pengaturan.nama_desa} — ${pengaturan.tagline}`;
  const description = `Situs resmi ${pengaturan.nama_desa}, ${pengaturan.kecamatan}, ${pengaturan.kabupaten}.`;

  return {
    // site_url diisi lewat CMS saat domain tersedia; tanpa itu Next memakai URL relatif.
    metadataBase: pengaturan.site_url ? new URL(pengaturan.site_url) : undefined,
    title: {
      default: title,
      template: `%s — ${pengaturan.nama_desa}`,
    },
    description,
    openGraph: {
      title,
      description,
      locale: 'id_ID',
      type: 'website',
      siteName: pengaturan.nama_desa,
    },
  };
}

export default function RootLayout({ children }) {
  const pengaturan = getData('pengaturan');

  return (
    <html lang="id" className={openSans.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-instansi-blue focus:px-4 focus:py-2 focus:text-white"
        >
          Langsung ke konten
        </a>
        <Header
          namaDesa={pengaturan.nama_desa}
          kecamatan={pengaturan.kecamatan}
          kabupaten={pengaturan.kabupaten}
        />
        <main id="konten" className="flex-1">{children}</main>
        <Footer pengaturan={pengaturan} />
      </body>
    </html>
  );
}
