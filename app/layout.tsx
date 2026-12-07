import type { Metadata, Viewport } from 'next';
import { Onest } from 'next/font/google';
import './globals.css';
import { SEO, SITE_URL, BUSINESS_COORDINATES, businessJsonLd, websiteJsonLd } from '@/lib/structured-data';

const onest = Onest({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-onest',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO.title, template: '%s | New Technology' },
  description: SEO.description,
  applicationName: 'New Technology',
  alternates: { canonical: '/', languages: { 'en-IN': '/' } },
  authors: [{ name: 'New Technology Mobile and Laptop Service Centre', url: SITE_URL }],
  creator: 'New Technology',
  publisher: 'New Technology',
  formatDetection: { email: false, address: true, telephone: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: '/',
    siteName: 'New Technology',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: SEO.title, description: SEO.description },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Singanallur, Coimbatore, Tamil Nadu, India',
    'geo.position': `${BUSINESS_COORDINATES.latitude};${BUSINESS_COORDINATES.longitude}`,
    ICBM: `${BUSINESS_COORDINATES.latitude}, ${BUSINESS_COORDINATES.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={onest.variable}>
      <head>
        {/* Structured data: LocalBusiness (with services, areas, hours, rating) and WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
