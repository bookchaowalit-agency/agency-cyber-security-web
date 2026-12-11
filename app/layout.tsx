import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import { canonicalUrl, siteConfig, socialImage } from '@/lib/site-config';
import './design-floor/tokens.css';
import './app-theme.css';
import './globals.css';
import './ux-floor.css';
import './ironveil.css';

// Local fonts only (OFL, app/fonts/README.md): no Google Fonts request at build or run time.
// IBM Plex Sans Thai ships as Latin and Thai subsets; the CSS stack puts Latin first and Thai second
// (globals.css --sans), so each glyph comes from the file that has it.
const plexLatin = localFont({
  src: [
    { path: './fonts/IBMPlexSansThai-latin-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/IBMPlexSansThai-latin-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/IBMPlexSansThai-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-plex-latin',
  display: 'swap',
});

const plexThai = localFont({
  src: [
    { path: './fonts/IBMPlexSansThai-thai-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/IBMPlexSansThai-thai-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/IBMPlexSansThai-thai-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-plex-thai',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Latin-Variable.woff2',
  weight: '100 800',
  style: 'normal',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // The approved public URL, else the site's own production domain (lib/site.ts): og:image is never localhost.
  metadataBase: new URL(siteConfig.metadataUrl),
  title: { default: site.name + ' — ' + site.thaiName, template: '%s — ' + site.name },
  description: site.promise,
  openGraph: { type: 'website', locale: 'th_TH', siteName: site.name, title: site.name + ' — ' + site.thaiName, description: site.promise, images: [socialImage] },
  twitter: { card: 'summary_large_image', title: site.name + ' — ' + site.thaiName, description: site.promise, images: [socialImage.url] },
  ...(siteConfig.publicUrl ? { alternates: { canonical: canonicalUrl('/') } } : {}),
  robots: siteConfig.isIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="th" className={`${plexLatin.variable} ${plexThai.variable} ${jetbrainsMono.variable}`}><body><a className="skip-link" href="#main-content">ข้ามไปเนื้อหาหลัก</a>{children}</body></html>;
}
