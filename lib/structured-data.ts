export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://newtechnologyservice.com';

export const BUSINESS_COORDINATES = {
  latitude: 10.9996,
  longitude: 77.0266,
};

export const BUSINESS_ADDRESS = {
  streetAddress: '1st Floor, SRK Building, Near IndusInd Bank, Opp. Singanallur Bus Stand, Trichy Road',
  addressLocality: 'Singanallur, Coimbatore',
  addressRegion: 'Tamil Nadu',
  postalCode: '641015',
  addressCountry: 'IN',
};

export const BUSINESS_CONTACT = {
  phone: '+919042255557',
  displayPhone: '+91 90422 55557',
  email: 'support@newtechnologyservice.com',
};

export const FAQ_DATA = [
  {
    question: 'Where is NEW TECHNOLOGY Service Centre located in Coimbatore?',
    answer:
      'We are conveniently located at 1st Floor, SRK Building, right opposite Singanallur Bus Stand and next to IndusInd Bank on Trichy Road, Singanallur, Coimbatore - 641015. Free parking is available for two-wheelers and four-wheelers.',
  },
  {
    question: 'How fast can you replace a mobile screen or battery?',
    answer:
      'Most smartphone screen replacements and battery swaps for Apple iPhone, Samsung Galaxy, OnePlus, Xiaomi, and Google Pixel are completed within 30 to 45 minutes on-the-spot while you wait in our customer lounge.',
  },
  {
    question: 'Do you repair MacBook logic boards and Windows laptop motherboards at chip level?',
    answer:
      'Yes, we specialize in certified BGA chip-level micro-soldering, logic board trace repair, power IC replacement, charging controller soldering, and liquid damage restoration for Apple MacBooks (M1/M2/M3/Intel), Dell XPS, ThinkPads, HP, ASUS ROG, and Lenovo laptops.',
  },
  {
    question: 'Is the device diagnostic check really free?',
    answer:
      'Yes, our diagnostics are 100% free with no hidden charges. Our technicians inspect your phone or laptop, explain the issue with an upfront price estimate, and proceed only after your approval. If we cannot fix it, you pay zero fees (No Fix, No Fee).',
  },
  {
    question: 'What warranty is provided on repairs and spare parts?',
    answer:
      'We offer up to a 90-day to 1-year service warranty on replacement displays, batteries, and hardware components. If any covered defect arises within the warranty period, we resolve or replace it free of charge.',
  },
  {
    question: 'Which areas across Coimbatore do you serve?',
    answer:
      'Located on Trichy Road at Singanallur, we primarily serve customers from Singanallur, Irugur, Vellalore, Vasantha Mill, ESI, Varadharajapuram, Chinniampalayam, Ramanathapuram, Ondipudur, Peelamedu, Hope College, Sulur, Gandhipuram, and all surrounding regions in Coimbatore.',
  },
];

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MobileandLaptopservicecentre', 'LocalBusiness'],
  '@id': `${SITE_URL}/#store`,
  name: 'NEW TECHNOLOGY Mobile & Laptop Service Centre',
  alternateName: [
    'New Technology Service Centre',
    'New Technology Mobile & Laptop Service Centre',
    'New Technology Computer Services Singanallur',
  ],
  description:
    'Premier certified mobile phone and laptop repair laboratory in Singanallur, Coimbatore. Express screen replacement, battery replacement, MacBook logic board repair, motherboard micro-soldering, and liquid damage recovery with genuine parts and up to 1-year warranty.',
  url: SITE_URL,
  telephone: BUSINESS_CONTACT.phone,
  email: BUSINESS_CONTACT.email,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Google Pay, PhonePe, Paytm, Credit Card, Debit Card, Net Banking',
  logo: `${SITE_URL}/images/hero_bg.jpg`,
  image: [
    `${SITE_URL}/images/hero_bg.jpg`,
    `${SITE_URL}/images/mobile_service_bg.jpg`,
    `${SITE_URL}/images/laptop_service_bg.jpg`,
  ],
  hasMap:
    'https://www.google.com/maps/search/?api=1&query=NEW+TECHNOLOGY+Service+Centre%2C+1st+Floor+SRK+Building%2C+Near+IndusInd+Bank%2C+Opposite+Singanallur+Bus+Stand%2C+Coimbatore+641015',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_ADDRESS.streetAddress,
    addressLocality: BUSINESS_ADDRESS.addressLocality,
    addressRegion: BUSINESS_ADDRESS.addressRegion,
    postalCode: BUSINESS_ADDRESS.postalCode,
    addressCountry: BUSINESS_ADDRESS.addressCountry,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS_COORDINATES.latitude,
    longitude: BUSINESS_COORDINATES.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '20:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '10:00',
      closes: '18:00',
    },
  ],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Singanallur' },
    { '@type': 'AdministrativeArea', name: 'Irugur' },
    { '@type': 'AdministrativeArea', name: 'Vellalore' },
    { '@type': 'AdministrativeArea', name: 'Vasantha Mill' },
    { '@type': 'AdministrativeArea', name: 'ESI' },
    { '@type': 'AdministrativeArea', name: 'Varadharajapuram' },
    { '@type': 'AdministrativeArea', name: 'Chinniampalayam' },
    { '@type': 'AdministrativeArea', name: 'Ramanathapuram' },
    { '@type': 'AdministrativeArea', name: 'Ondipudur' },
    { '@type': 'AdministrativeArea', name: 'Peelamedu' },
    { '@type': 'AdministrativeArea', name: 'Hope College' },
    { '@type': 'AdministrativeArea', name: 'Sulur' },
    { '@type': 'AdministrativeArea', name: 'Gandhipuram' },
    { '@type': 'City', name: 'Coimbatore' },
    { '@type': 'State', name: 'Tamil Nadu' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    reviewCount: '4370',
    bestRating: '5',
    worstRating: '1',
  },
  review: [
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'S. Karthik' },
      datePublished: '2026-03-01',
      reviewBody:
        'Water went inside my laptop. They checked it and saved my files. Staff explained everything clearly. Very good service.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Priya M.' },
      datePublished: '2026-02-20',
      reviewBody:
        'My phone screen was broken. They changed it quickly and the phone looks new now. Price was also reasonable.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Arun Kumar' },
      datePublished: '2026-02-15',
      reviewBody:
        'Laptop was getting very hot and slow. They cleaned it properly. Now it is working well. Friendly people and quick work.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Vignesh N.' },
      datePublished: '2026-02-05',
      reviewBody:
        'Battery was not lasting even one hour. They replaced it on the same day. Good work and no hidden charges.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Mobile and Laptop Repair Services in Coimbatore',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Smartphone OLED & Screen Replacement',
          description: 'Express 30-minute display replacement for iPhone, Samsung Galaxy, OnePlus, Pixel with TrueTone and touch calibration.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Phone & Laptop Battery Replacement',
          description: 'OEM-grade battery replacement with extended runtime and battery health restoration.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'MacBook & Laptop Motherboard Chip-Level Micro-Soldering',
          description: 'Precision BGA rework, power IC, charging IC, and logic board trace restoration.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Liquid & Water Damage Ultrasonic Deoxidation',
          description: 'Ultrasonic chemical bath, board drying, corrosion cleanup, and full data recovery.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Laptop Thermal Servicing & Hinge Rebuild',
          description: 'Heatsink dust extraction, high-conductivity thermal paste re-application, and structural hinge repair.',
        },
      },
    ],
  },
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'NEW TECHNOLOGY Mobile & Laptop Service Centre',
  description: 'Certified Mobile & Laptop Service Centre in Singanallur, Coimbatore.',
  publisher: {
    '@id': `${SITE_URL}/#store`,
  },
  inLanguage: 'en-IN',
};

export const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Mobile Service',
      item: `${SITE_URL}/#mobile-service`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Laptop Service',
      item: `${SITE_URL}/#laptop-service`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'FAQ',
      item: `${SITE_URL}/#faq`,
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: 'Singanallur Service Centre',
      item: `${SITE_URL}/#map`,
    },
  ],
};
