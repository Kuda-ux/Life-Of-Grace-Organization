import './globals.css';
import { Inter, Poppins } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { site } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Restoring Hope. Transforming Lives in Harare.`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'NGO Zimbabwe',
    'Harare charity',
    'humanitarian Zimbabwe',
    'donate Zimbabwe',
    'water food shelter healthcare',
    'Life Of Grace Organization',
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'en_ZW',
    type: 'website',
    images: [{ url: '/logo.jpeg', width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/logo.jpeg'],
  },
  icons: { icon: '/logo.jpeg', apple: '/logo.jpeg' },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#1E3A8A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
