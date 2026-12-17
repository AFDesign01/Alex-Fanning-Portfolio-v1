import { Anton, Inter } from 'next/font/google';
import './globals.css';
import { SITE_URL, SHARE_TITLE, SHARE_DESCRIPTION, shareImage } from './siteMeta';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Alex Fanning — Packaging & Graphic Designer',
  description: 'Portfolio of Alex Fanning, a packaging and graphic designer taking FMCG packaging from first concept to print-ready artwork.',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Alex Fanning',
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    locale: 'en_GB',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [shareImage.url],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
