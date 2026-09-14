import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ActiveSectionProvider } from '@/context/ActiveSectionContext';
import BackgroundViewport from '@/components/BackgroundViewport';
import Header from '@/components/Header';
import SectionIndicator from '@/components/SectionIndicator';
import BookingModal from '@/components/BookingModal';
import FloatingActions from '@/components/FloatingActions';
import {
  SITE_URL,
  BUSINESS_COORDINATES,
  businessJsonLd,
  faqJsonLd,
  websiteJsonLd,
  breadcrumbJsonLd,
} from '@/lib/structured-data';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'NEW TECHNOLOGY - Best Mobile & Laptop Service Centre in Singanallur, Coimbatore',
    template: '%s | NEW TECHNOLOGY Service Centre',
  },
  description:
    'Certified mobile & laptop service centre in Singanallur, Coimbatore. Express screen replacement, battery repair, MacBook logic board micro-soldering, and liquid damage recovery with genuine parts and up to 1-year warranty. Call +91 90422 55557.',
  applicationName: 'NEW TECHNOLOGY Service Centre',
  authors: [{ name: 'NEW TECHNOLOGY Mobile & Laptop Service Centre', url: SITE_URL }],
  creator: 'NEW TECHNOLOGY',
  publisher: 'NEW TECHNOLOGY',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: '/',
  },
  keywords: [
    'mobile service centre coimbatore',
    'laptop service centre singanallur',
    'mobile repair singanallur trichy road',
    'laptop repair shop near me',
    'iphone service centre coimbatore',
    'macbook logic board repair coimbatore',
    'laptop screen replacement coimbatore',
    'mobile display replacement singanallur',
    'smartphone battery replacement coimbatore',
    'motherboard chip level repair coimbatore',
    'laptop hinge repair coimbatore',
    'water damage phone repair coimbatore',
    'dell laptop service centre coimbatore',
    'hp laptop service centre singanallur',
    'lenovo service centre coimbatore',
    'asus laptop repair coimbatore',
    'samsung service centre singanallur',
    'oneplus repair coimbatore',
    'pixel phone service coimbatore',
    'computer service centre trichy road coimbatore',
    'mobile service centre irugur',
    'laptop service centre vellalore',
    'mobile repair varadharajapuram',
    'phone service vasantha mill singanallur',
    'laptop repair esi hospital singanallur',
    'mobile repair chinniampalayam coimbatore',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'NEW TECHNOLOGY Mobile & Laptop Service Centre | Singanallur, Coimbatore',
    description:
      'Precision smartphone and laptop service with 30-minute turnaround, genuine OEM parts, MacBook logic board micro-soldering, and free diagnostics.',
    url: SITE_URL,
    siteName: 'NEW TECHNOLOGY Service Centre',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEW TECHNOLOGY Mobile & Laptop Service Centre Coimbatore',
    description:
      'Express mobile & laptop repairs in Singanallur, Coimbatore. Free diagnostics, OEM spares, and warranty.',
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Singanallur, Coimbatore, Tamil Nadu, India',
    'geo.position': `${BUSINESS_COORDINATES.latitude};${BUSINESS_COORDINATES.longitude}`,
    ICBM: `${BUSINESS_COORDINATES.latitude}, ${BUSINESS_COORDINATES.longitude}`,
    'revisit-after': '7 days',
    rating: 'General',
    coverage:
      'Singanallur, Irugur, Vellalore, Vasantha Mill, ESI, Varadharajapuram, Chinniampalayam, Ramanathapuram, Ondipudur, Peelamedu, Sulur, Coimbatore',
  },
};

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Structured Data (JSON-LD) - LocalBusiness, FAQ, WebSite, Breadcrumbs */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        <ActiveSectionProvider>
          {/* Dynamic Background Cross-Fade Viewport */}
          <BackgroundViewport />

          {/* Floating Side Section Tracker */}
          <SectionIndicator />

          {/* Sticky Navigation Header */}
          <Header />

          {/* Main Page Flow */}
          <main className="page-content" id="mainContent">
            {children}
          </main>

          {/* Booking Modal & Floating Actions */}
          <BookingModal />
          <FloatingActions />
        </ActiveSectionProvider>
      </body>
    </html>
  );
}
