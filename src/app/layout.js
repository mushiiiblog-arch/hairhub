import '../styles/globals.css';

export const metadata = {
  metadataBase: new URL('https://hairhub.com.pk'),
  title: {
    default: 'HairHub - Best Hair Transplant in Islamabad Pakistan | Farrukh Nosheen',
    template: '%s | HairHub – Hair Transplant Islamabad',
  },
  description: 'Best Hair Transplant Clinic in Islamabad Pakistan. Micro FUE, FUE, FUT, PRP, Exosome Therapy by IPC/AMR Certified Trichologist Farrukh Nosheen. 15,000+ procedures, 98% success rate. Free consultation.',
  keywords: [
    'hair transplant islamabad', 'hair transplant pakistan', 'best hair transplant islamabad',
    'fue hair transplant islamabad', 'micro fue islamabad', 'fut hair transplant pakistan',
    'prp treatment islamabad', 'beard transplant islamabad', 'hairhub islamabad',
    'farrukh nosheen trichologist', 'hair loss treatment islamabad', 'exosome therapy hair pakistan',
    'hair restoration islamabad', 'hair transplant cost islamabad', 'ipc amr certified trichologist',
    'hair transplant clinic blue area islamabad', 'fue transplant pakistan',
  ],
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
    title: 'HairHub - Best Hair Transplant in Islamabad, Pakistan | Farrukh Nosheen',
    description: 'Get your hair transplant by IPC/AMR Diploma Holder Farrukh Nosheen. 15+ years, 15,000+ procedures, 98% success rate at HairHub Islamabad.',
    url: 'https://hairhub.com.pk',
    siteName: 'HairHub',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/images/Farrukh_Nosheen_IPCAMR_Diploma_Holder_Certified_Trichologist_15_Years.webp', width: 1200, height: 630, alt: 'HairHub Hair Transplant Islamabad Farrukh Nosheen' }],
  },
  twitter: { card: 'summary_large_image', title: 'HairHub - Best Hair Transplant Islamabad', description: 'IPC/AMR Certified Trichologist Farrukh Nosheen. 15,000+ procedures. Free consultation.' },
  alternates: { canonical: 'https://hairhub.com.pk' },
  other: { 'geo.region': 'PK-IS', 'geo.placename': 'Islamabad', 'geo.position': '33.7147938;73.066408', 'ICBM': '33.7147938, 73.066408' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalBusiness', 'LocalBusiness'],
      '@id': 'https://hairhub.com.pk/#organization',
      name: 'HairHub',
      description: 'Best Hair Transplant Clinic in Islamabad Pakistan by IPC/AMR Certified Trichologist Farrukh Nosheen. Specialists in Micro FUE, FUE, FUT, PRP, Exosome and PRGF therapy.',
      url: 'https://hairhub.com.pk',
      telephone: ['+923255290000', '+923065111137'],
      email: 'Consultant@hairhub.com.pk',
      address: { '@type': 'PostalAddress', streetAddress: 'Office 7&8, 1st Floor, Hill View Plaza, Block G, Jinnah Ave', addressLocality: 'Islamabad', addressRegion: 'ICT', postalCode: '44000', addressCountry: 'PK' },
      geo: { '@type': 'GeoCoordinates', latitude: 33.7147938, longitude: 73.066408 },
      openingHours: 'Mo-Sa 10:00-20:00',
      priceRange: 'PKR 100,000 - 400,000',
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '57', bestRating: '5' },
      image: 'https://hairhub.com.pk/images/Farrukh_Nosheen_IPCAMR_Diploma_Holder_Certified_Trichologist_15_Years.webp',
      sameAs: ['https://www.facebook.com/HairHub.ISB/', 'https://www.instagram.com/hairhub.isb/', 'https://www.youtube.com/@HairHub-isb', 'https://www.linkedin.com/in/farrukh-nosheen-70b06b61/', 'https://maps.app.goo.gl/2FctCkZdwcujYdJT6'],
      hasMap: 'https://maps.app.goo.gl/2FctCkZdwcujYdJT6',
      medicalSpecialty: 'Hair Transplant Surgery and Trichology',
      availableService: [
        { '@type': 'MedicalProcedure', name: 'Micro FUE Hair Transplant Islamabad' },
        { '@type': 'MedicalProcedure', name: 'FUE Hair Transplant Islamabad' },
        { '@type': 'MedicalProcedure', name: 'FUT Hair Transplant Pakistan' },
        { '@type': 'MedicalProcedure', name: 'PRP Treatment Islamabad' },
        { '@type': 'MedicalProcedure', name: 'Beard Hair Transplant' },
        { '@type': 'MedicalProcedure', name: 'Exosome Therapy Hair' },
        { '@type': 'MedicalProcedure', name: 'Laser Hair Removal Islamabad' },
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://hairhub.com.pk/#farrukh-nosheen',
      name: 'Farrukh Nosheen',
      jobTitle: 'Certified Trichologist & IPC/AMR Diploma Holder',
      description: 'Pakistan\'s leading hair transplant specialist with 15+ years experience, 15,000+ procedures, and IPC/AMR Diploma certification. Founder of HairHub Islamabad.',
      worksFor: { '@id': 'https://hairhub.com.pk/#organization' },
      url: 'https://hairhub.com.pk/about',
      knowsAbout: ['Hair Transplant', 'FUE', 'FUT', 'Micro FUE', 'PRP Treatment', 'Trichology', 'Exosome Therapy'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://hairhub.com.pk/#website',
      name: 'HairHub - Hair Transplant Islamabad',
      url: 'https://hairhub.com.pk',
      publisher: { '@id': 'https://hairhub.com.pk/#organization' },
      potentialAction: { '@type': 'SearchAction', target: 'https://hairhub.com.pk/?s={search_term_string}', 'query-input': 'required name=search_term_string' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Is hair transplant safe at HairHub Islamabad?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All procedures follow IPC/AMR international infection prevention standards performed by certified trichologist Farrukh Nosheen.' } },
        { '@type': 'Question', name: 'What is the cost of hair transplant in Islamabad?', acceptedAnswer: { '@type': 'Answer', text: 'Hair transplant costs at HairHub vary based on technique and grafts needed. Contact us via WhatsApp +923255290000 for a free personalized quote.' } },
        { '@type': 'Question', name: 'How long until hair transplant results?', acceptedAnswer: { '@type': 'Answer', text: 'New growth starts at 3–4 months, full mature results visible at 8–12 months after hair transplant at HairHub Islamabad.' } },
        { '@type': 'Question', name: 'How to book hair transplant consultation?', acceptedAnswer: { '@type': 'Answer', text: 'WhatsApp +923255290000 or call +923065111137. Visit HairHub at Hill View Plaza, Blue Area, Islamabad.' } },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hairhub.com.pk' },
        { '@type': 'ListItem', position: 2, name: 'Hair Transplant Services', item: 'https://hairhub.com.pk/services' },
        { '@type': 'ListItem', position: 3, name: 'About Farrukh Nosheen', item: 'https://hairhub.com.pk/about' },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-PK">
      <head>
        <link rel="icon" href="/images/hairhub_Logo.png" />
        <link rel="canonical" href="https://hairhub.com.pk" />
        <meta name="theme-color" content="#ffa700" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-body bg-white text-black antialiased">
        {children}
      </body>
    </html>
  );
}
