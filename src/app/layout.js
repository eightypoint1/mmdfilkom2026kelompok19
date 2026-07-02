import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getData } from '@/lib/content';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export function generateMetadata() {
  const pengaturan = getData('pengaturan');
  return {
    title: {
      default: `${pengaturan.nama_desa} — ${pengaturan.tagline}`,
      template: `%s — ${pengaturan.nama_desa}`,
    },
    description: `Situs resmi ${pengaturan.nama_desa}, ${pengaturan.kecamatan}, ${pengaturan.kabupaten}.`,
  };
}

export default function RootLayout({ children }) {
  const pengaturan = getData('pengaturan');

  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header
          namaDesa={pengaturan.nama_desa}
          kecamatan={pengaturan.kecamatan}
          kabupaten={pengaturan.kabupaten}
        />
        <main className="flex-1">{children}</main>
        <Footer pengaturan={pengaturan} />
      </body>
    </html>
  );
}
