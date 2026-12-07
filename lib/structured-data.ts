import { FAQ } from './faq-data';
import { ADDRESS, AREAS, GOOGLE, HOURS, LAPTOP_BRANDS, LAPTOP_GROUPS, MAPS_HREF, MOBILE_BRANDS, MOBILE_REPAIRS, PHONE_DISPLAY, MOBILE_PRICES, LAPTOP_PRICES } from './site-data';

/** Production URL. Set NEXT_PUBLIC_SITE_URL in the host's environment; this default is a placeholder to confirm. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.newtechnologyservices.com';

export const BUSINESS_NAME = 'New Technology Mobile and Laptop Service Centre';
export const BUSINESS_COORDINATES = { latitude: 11.00151, longitude: 77.0288831 };

export const BUSINESS_ADDRESS = {
  streetAddress: 'No. 25, 1st Floor, SRK Complex, Kamarajar Road, near IndusInd Bank, opp. Singanallur Bus Stand',
  addressLocality: 'Singanallur, Coimbatore',
  addressRegion: 'Tamil Nadu',
  postalCode: '641015',
  addressCountry: 'IN',
};

export const BUSINESS_CONTACT = { phone: '+919042255557', displayPhone: PHONE_DISPLAY };

export const SEO = {
  title: 'Mobile & Laptop Repair in Singanallur, Coimbatore | New Technology',
  description:
    'Mobile phone and laptop service centre in Singanallur, Coimbatore. Chip-level repair, display and battery replacement, water damage, software and upgrades. Call +91 90422 55557.',
};

const dayMap: Record<string, string[]> = {
  'Every day': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
};
const to24 = (t: string) => {
  const m = t.trim().match(/(\d+):(\d+)\s*(AM|PM)/i)!;
  let h = Number(m[1]) % 12; if (m[3].toUpperCase() === 'PM') h += 12;
  return `${String(h).padStart(2, '0')}:${m[2]}`;
};

const service = (name: string, category: string, from?: number) => ({
  ...(from ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: from, priceCurrency: 'INR' } } : {}),
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, serviceType: category, areaServed: { '@type': 'City', name: 'Coimbatore' }, provider: { '@id': `${SITE_URL}/#business` } },
});

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ElectronicsStore'],
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  alternateName: 'New Technology Service Centre',
  description:
    'Mobile phone and laptop repair in Singanallur, Coimbatore: chip-level and motherboard repair, display and battery replacement, water damage, software and upgrades.',
  url: SITE_URL,
  telephone: [BUSINESS_CONTACT.phone, '+919080255557'],
  logo: `${SITE_URL}/logo.png`,
  image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/images/hero_bg.jpg`],
  hasMap: MAPS_HREF,
  paymentAccepted: 'Cash, UPI',
  sameAs: [MAPS_HREF],
  address: { '@type': 'PostalAddress', ...BUSINESS_ADDRESS },
  geo: { '@type': 'GeoCoordinates', ...BUSINESS_COORDINATES },
  openingHoursSpecification: HOURS.map((h) => {
    const [from, to] = h.time.split('–');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[h.days.trim()] ?? [h.days], opens: to24(from), closes: to24(to) };
  }),
  areaServed: [
    ...AREAS.map((name) => ({ '@type': 'Place', name: `${name}, Coimbatore` })),
    { '@type': 'City', name: 'Coimbatore' },
  ],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: String(GOOGLE.rating), reviewCount: GOOGLE.reviewCount.replace(',', ''), bestRating: '5', worstRating: '1' },
  knowsAbout: [
    ...MOBILE_BRANDS.map((b) => `${b.name} phone repair`),
    ...LAPTOP_BRANDS.map((b) => `${b.name} laptop repair`),
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Mobile and laptop repair services',
    itemListElement: [
      { '@type': 'OfferCatalog', name: 'Mobile phone repair', itemListElement: MOBILE_REPAIRS.map((r) => service(r.name, 'Mobile phone repair', MOBILE_PRICES[r.name]?.[0].from)) },
      ...LAPTOP_GROUPS.map((g) => ({ '@type': 'OfferCatalog', name: `Laptop repair: ${g.title}`, itemListElement: g.items.map((i) => service(i, 'Laptop repair', LAPTOP_PRICES[i])) })),
    ],
  },
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_NAME,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#business` },
};

/** Plain facts used by llms.txt and the FAQ. Every line is already published on the site or the Google listing. */
export const FACTS = {
  name: BUSINESS_NAME,
  address: ADDRESS,
  phone: `${PHONE_DISPLAY}, +91 90802 55557`,
  rating: `${GOOGLE.rating} out of 5 from 4,597 Google reviews`,
  maps: MAPS_HREF,
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  inLanguage: 'en-IN',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};
