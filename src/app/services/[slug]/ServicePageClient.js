'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE, IMAGES, FAQS, SERVICES } from '../../../data/siteData';
import { SharedFooter } from '../../page';
import { useState } from 'react';

function HairhubLogo({ dark = false }) {
  return (
    <svg width="130" height="36" viewBox="0 0 130 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="12" fill="#ffa700" />
      <path d="M13 24 Q14 14 18 12 Q22 14 23 24" stroke={dark ? '#000' : '#fff'} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="18" cy="9" r="2.5" fill={dark ? '#000' : '#fff'} />
      <path d="M15 21 Q16 17 18 16 Q20 17 21 21" stroke="#ffa700" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <text x="36" y="23" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="17" fill="#ffa700">Hair</text>
      <text x="73" y="23" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="17" fill={dark ? '#000' : '#fff'}>Hub</text>
      <rect x="36" y="27" width="55" height="2" rx="1" fill="#ffa700" opacity="0.5"/>
    </svg>
  );
}

function ServiceNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] shadow-xl" style={{ backgroundColor: '#ffa700' }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 lg:px-10">
        <Link href="/" className="flex items-center">
          <HairhubLogo dark />
        </Link>
        <div className="hidden lg:flex items-center gap-1">
          <Link href="/" className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">Home</Link>
          <Link href="/#services" className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">Services</Link>
          <Link href="/#about" className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">About</Link>
          <Link href="/#results" className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">Results</Link>
          <Link href="/#contact" className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">Contact</Link>
        </div>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-2 rounded-full bg-black text-amber-500 text-xs font-bold hover:bg-gray-900 transition-all">
          💬 Book Now
        </a>
      </div>
    </nav>
  );
}

export default function ServicePageClient({ service, allServices }) {
  const [faqOpen, setFaqOpen] = useState(null);

  const svcSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: `${service.title} in Islamabad`,
    description: service.content.intro,
    procedureType: 'SurgicalProcedure',
    followup: 'WhatsApp care group with Farrukh Nosheen for ongoing support',
    preparation: 'Free consultation with IPC/AMR certified trichologist Farrukh Nosheen',
    howPerformed: service.content.p2,
    performer: { '@type': 'Person', name: 'Farrukh Nosheen', jobTitle: 'IPC/AMR Diploma Holder, Certified Trichologist' },
    location: { '@type': 'MedicalBusiness', name: 'HairHub', address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' } },
    offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', priceCurrency: 'PKR', seller: { '@type': 'Organization', name: 'HairHub' } },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home – HairHub Islamabad', item: 'https://hairhub.com.pk' },
      { '@type': 'ListItem', position: 2, name: 'Hair Transplant Services', item: 'https://hairhub.com.pk/services' },
      { '@type': 'ListItem', position: 3, name: service.title, item: `https://hairhub.com.pk/services/${service.id}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(svcSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ServiceNav />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '380px', display: 'flex', alignItems: 'flex-end', paddingTop: '64px' }}>
        <Image src={service.img} alt={`${service.title} in Islamabad Pakistan by IPC/AMR Diploma Holder Farrukh Nosheen at HairHub`} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-16 pb-10 w-full">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 mb-4 text-xs text-white/50">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              <strong className="text-amber-400">Hair Transplant Islamabad</strong>
            </Link>
            <span>/</span>
            <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-white/80">{service.title}</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-white mb-2" style={{ fontSize: 'clamp(26px,5vw,46px)' }}>
            {service.title} <span style={{ color: '#ffa700' }}>in Islamabad, Pakistan</span>
          </motion.h1>
          <p className="text-white/60 text-sm">By IPC/AMR Diploma Holder <Link href="/#about" className="text-amber-400 hover:underline">Farrukh Nosheen</Link> at <Link href="/" className="text-amber-400 hover:underline">HairHub</Link></p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <p className="text-gray-700 text-base leading-8 mb-5">{service.content.intro}</p>
              <p className="text-gray-700 text-base leading-8 mb-5">{service.content.p2}</p>
              <p className="text-gray-700 text-base leading-8 mb-8">{service.content.p3}</p>

              {/* Internal links block */}
              <div className="p-5 rounded-2xl mb-8" style={{ background: 'rgba(255,167,0,0.06)', border: '1px solid rgba(255,167,0,0.2)' }}>
                <h3 className="text-sm font-bold text-black mb-3">Related: <Link href="/" className="text-amber-600 hover:underline">Hair Transplant in Islamabad</Link> &amp; <Link href="/" className="text-amber-600 hover:underline">Hair Transplant Pakistan</Link></h3>
                <p className="text-gray-500 text-xs leading-6">
                  Looking for the best <Link href="/services/fue" className="text-amber-600 hover:underline">FUE hair transplant in Islamabad</Link>? Or considering <Link href="/services/micro-fue" className="text-amber-600 hover:underline">Micro FUE in Pakistan</Link>? HairHub by Farrukh Nosheen offers all advanced <Link href="/" className="text-amber-600 hover:underline">hair transplant Islamabad</Link> treatments under one roof.
                </p>
              </div>

              <h3 className="font-display text-xl font-bold text-black mb-4">Key Benefits of {service.title}</h3>
              <div className="space-y-3 mb-8">
                {service.content.benefits.map((b, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'rgba(255,167,0,0.15)', color: '#ffa700' }}>✓</div>
                    <span className="text-sm text-gray-700">{b}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mb-10">
                <a href={`${SITE.whatsapp}?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(service.title)}%20at%20HairHub%20Islamabad.%20Please%20share%20details.`}
                  target="_blank" rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full font-bold text-black text-sm hover:scale-105 transition-all"
                  style={{ background: '#ffa700', boxShadow: '0 4px 20px rgba(255,167,0,0.3)' }}>
                  💬 Ask About This Treatment
                </a>
                <a href={`tel:${SITE.phone}`}
                  className="px-7 py-3.5 rounded-full border-2 font-semibold text-sm hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all"
                  style={{ borderColor: '#ffa700', color: '#ffa700' }}>
                  📞 Call Now
                </a>
              </div>

              {/* Internal links */}
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 mb-8">
                <h4 className="text-xs font-bold tracking-widest uppercase text-amber-600 mb-3">More Treatments at HairHub</h4>
                <div className="flex flex-wrap gap-2">
                  {allServices.filter(s => s.id !== service.id).map(s => (
                    <Link key={s.id} href={`/services/${s.id}`}
                      className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-all font-medium">
                      {s.icon} {s.title}
                    </Link>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  <Link href="/" className="text-xs font-semibold text-amber-600 hover:underline">← Hair Transplant Islamabad Home</Link>
                  <Link href="/#results" className="text-xs font-semibold text-amber-600 hover:underline">Before &amp; After Results</Link>
                  <Link href="/#contact" className="text-xs font-semibold text-amber-600 hover:underline">Contact HairHub</Link>
                  <Link href="/#about" className="text-xs font-semibold text-amber-600 hover:underline">About Farrukh Nosheen</Link>
                </div>
              </div>

              {/* FAQ on service page */}
              <h3 className="font-display text-xl font-bold text-black mb-4">Common Questions</h3>
              {FAQS.slice(0, 5).map((f, i) => (
                <div key={i} className={`mb-2 rounded-xl overflow-hidden bg-white border-2 transition-all ${faqOpen === i ? 'border-amber-500' : 'border-gray-100'}`}>
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex justify-between items-center p-4 text-left">
                    <span className="text-sm font-semibold text-black pr-4">{f.q}</span>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 transition-all ${faqOpen === i ? 'rotate-45 text-white' : 'bg-gray-100 text-black'}`}
                      style={faqOpen === i ? { background: '#ffa700' } : {}}>+</span>
                  </button>
                  {faqOpen === i && <p className="px-4 pb-4 text-gray-500 text-sm leading-relaxed">{f.a}</p>}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Specialist card */}
            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm mb-5 sticky top-20">
              <h4 className="font-display text-base font-bold text-black mb-4">Your Specialist</h4>
              <div className="rounded-xl overflow-hidden mb-4">
                <Image src={IMAGES.team} alt="HairHub Clinic Team Islamabad led by Farrukh Nosheen" width={400} height={280} className="w-full h-48 object-cover object-top" />
              </div>
              <h5 className="font-display text-base font-bold text-black">Farrukh Nosheen</h5>
              <p className="text-[11px] font-semibold mb-1" style={{ color: '#ffa700' }}>IPC/AMR Diploma Holder</p>
              <p className="text-[11px] text-gray-500 mb-4">Certified Trichologist • 15+ Years • 15,000+ Procedures</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                className="block text-center px-5 py-3 rounded-xl font-bold text-black text-sm hover:opacity-90 transition-all"
                style={{ background: '#ffa700', boxShadow: '0 4px 16px rgba(255,167,0,0.3)' }}>
                💬 Consult Now
              </a>
              <a href={`tel:${SITE.phone}`} className="block text-center px-5 py-2.5 rounded-xl font-semibold text-sm mt-2 border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-black transition-all">
                📞 Call: {SITE.phone}
              </a>
            </div>

            {/* All services */}
            <div className="p-6 rounded-2xl" style={{ background: '#000' }}>
              <h4 className="font-display text-base font-bold text-white mb-4">All Services</h4>
              {allServices.map(s => (
                <Link key={s.id} href={`/services/${s.id}`}
                  className={`flex items-center gap-2 py-2.5 border-b border-white/5 text-xs transition-colors ${s.id === service.id ? 'font-semibold' : 'text-white/50 hover:text-white'}`}
                  style={s.id === service.id ? { color: '#ffa700' } : {}}>
                  <span>{s.icon}</span> {s.title}
                  {s.id === service.id && <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#ffa700' }} />}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center" style={{ background: 'linear-gradient(135deg,#ffa700,#e09200)' }}>
        <h2 className="font-display text-3xl font-bold text-black mb-3">Ready to Get Your <Link href="/" className="underline">Hair Transplant in Islamabad</Link>?</h2>
        <p className="text-black/60 text-sm mb-6 max-w-md mx-auto">Free consultation with certified trichologist Farrukh Nosheen at HairHub.</p>
        <div className="flex justify-center flex-wrap gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-black text-amber-500 font-bold text-sm hover:bg-gray-900 transition-all">💬 WhatsApp Now</a>
          <a href={`tel:${SITE.phone}`} className="px-8 py-4 rounded-full border-2 border-black text-black font-semibold text-sm hover:bg-black hover:text-amber-500 transition-all">📞 Call Now</a>
        </div>
      </section>

      <SharedFooter />

      {/* Floating */}
      <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-2">
        <a href={`tel:${SITE.phone}`} className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-xl text-white shadow-xl hover:scale-110 transition-transform">📞</a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-xl text-white shadow-xl float-btn">💬</a>
      </div>
    </>
  );
}
