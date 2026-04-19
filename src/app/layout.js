import '../styles/globals.css';

export const metadata = {
  metadataBase: new URL('https://hairhub.com.pk'),
  title: {
    default: 'HairHub - Best Hair Transplant in Islamabad Pakistan | Farrukh Nosheen',
    template: '%s | HairHub Islamabad',
  },
  description: 'Best Hair Transplant Clinic in Islamabad Pakistan. Micro FUE, FUE, FUT, PRP, Exosome Therapy by IPC/AMR Certified Trichologist Farrukh Nosheen. 15,000+ procedures, 98% success rate. Book free consultation.',
  keywords: ['hair transplant islamabad', 'hair transplant pakistan', 'fue hair transplant', 'micro fue', 'fut hair transplant', 'prp treatment islamabad', 'beard transplant', 'hairhub', 'farrukh nosheen', 'best hair transplant clinic islamabad', 'hair restoration pakistan', 'trichologist islamabad', 'hair loss treatment islamabad', 'exosome therapy hair'],
  authors: [{ name: 'Farrukh Nosheen', url: 'https://hairhub.com.pk/about' }],
  creator: 'HairHub by Farrukh Nosheen',
  publisher: 'HairHub',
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
    title: 'HairHub - Best Hair Transplant in Islamabad, Pakistan',
    description: 'Get your hair transplant by IPC/AMR Diploma Holder Farrukh Nosheen. 15+ years, 15,000+ procedures, 98% success rate at HairHub Islamabad.',
    url: 'https://hairhub.com.pk',
    siteName: 'HairHub',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/images/Farrukh_Nosheen_IPCAMR_Diploma_Holder_Certified_Trichologist_15_Years.webp', width: 1200, height: 630, alt: 'HairHub - Hair Transplant Islamabad by Farrukh Nosheen' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HairHub - Best Hair Transplant Islamabad',
    description: 'IPC/AMR Certified Trichologist Farrukh Nosheen. 15,000+ procedures.',
  },
  alternates: {
    canonical: 'https://hairhub.com.pk',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  other: {
    'geo.region': 'PK-IS',
    'geo.placename': 'Islamabad',
    'geo.position': '33.7147938;73.066408',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalBusiness',
      name: 'HairHub',
      description: 'Best Hair Transplant Clinic in Islamabad Pakistan by IPC/AMR Certified Trichologist Farrukh Nosheen',
      url: 'https://hairhub.com.pk',
      telephone: '+923255290000',
      email: 'Consultant@hairhub.com.pk',
      address: { '@type': 'PostalAddress', streetAddress: 'Office 7&8, 1st Floor, Hill View Plaza, Block G, Jinnah Ave', addressLocality: 'Islamabad', addressRegion: 'ICT', postalCode: '44000', addressCountry: 'PK' },
      geo: { '@type': 'GeoCoordinates', latitude: 33.7147938, longitude: 73.066408 },
      openingHours: 'Mo-Sa 10:00-20:00',
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '57', bestRating: '5' },
      sameAs: ['https://www.facebook.com/HairHub.ISB/', 'https://www.instagram.com/hairhub.isb/', 'https://www.youtube.com/@HairHub-isb', 'https://www.linkedin.com/in/farrukh-nosheen-70b06b61/'],
    },
    {
      '@type': 'Person',
      name: 'Farrukh Nosheen',
      jobTitle: 'Certified Trichologist & IPC/AMR Diploma Holder',
      worksFor: { '@type': 'MedicalBusiness', name: 'HairHub' },
      url: 'https://hairhub.com.pk/about',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/hairhub_Logo.png" />
        <link rel="canonical" href="https://hairhub.com.pk" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-white text-black antialiased">
        {children}
      </body>
    </html>
  );
}
