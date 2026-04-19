'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SITE, IMAGES, FAQS } from '../../../data/siteData';
import { useState } from 'react';

export default function ServicePageClient({ service, allServices }) {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <>
      {/* Nav minimal */}
      <nav className="fixed top-0 left-0 right-0 z-[1000] bg-white/97 shadow-sm backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-14 px-4 lg:px-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden">
              <Image src={IMAGES.ownerPhoto} alt="Farrukh Nosheen" fill className="object-cover" sizes="32px" />
            </div>
            <span className="font-display text-lg font-bold text-black">HairHub</span>
          </Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-amber-500 text-black text-xs font-bold">💬 Book Now</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[380px] flex items-end overflow-hidden">
        <Image src={service.img} alt={`${service.title} Islamabad HairHub`} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-16 pt-28 pb-10 w-full">
          <Link href="/" className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs hover:bg-white/20 transition-all">← Back to Home</Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-5xl font-bold text-white mb-2">
            {service.title} <span className="text-amber-500">in Islamabad</span>
          </motion.h1>
          <p className="text-white/65 text-sm">By IPC/AMR Diploma Holder Farrukh Nosheen at HairHub</p>
        </div>
      </section>

      {/* Content */}
      <section className="health-gradient py-20 px-4 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <p className="text-gray-700 text-[15px] leading-8 mb-5">{service.content.intro}</p>
              <p className="text-gray-700 text-[15px] leading-8 mb-5">{service.content.p2}</p>
              <p className="text-gray-700 text-[15px] leading-8 mb-8">{service.content.p3}</p>

              <h3 className="font-display text-xl font-bold text-black mb-4">Key Benefits</h3>
              <div className="space-y-3 mb-8">
                {service.content.benefits.map((b, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500/15 flex items-center justify-center text-amber-500 text-xs font-bold flex-shrink-0">✓</div>
                    <span className="text-sm text-gray-700">{b}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a href={`${SITE.whatsapp}?text=Hi!%20Interested%20in%20${encodeURIComponent(service.title)}`} target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 rounded-full bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/25 hover:bg-amber-600">💬 Ask About This</a>
                <a href={`tel:${SITE.phone}`} className="px-7 py-3.5 rounded-full border-2 border-amber-500 text-amber-500 font-semibold text-sm hover:bg-amber-500 hover:text-black transition-all">📞 Call Now</a>
              </div>

              {/* Internal links */}
              <div className="mt-10 p-5 rounded-2xl bg-white border border-gray-100">
                <h4 className="text-xs font-bold tracking-widest uppercase text-amber-500 mb-3">Related at HairHub</h4>
                <div className="flex flex-wrap gap-2">
                  {allServices.filter(s => s.id !== service.id).slice(0, 4).map(s => (
                    <Link key={s.id} href={`/services/${s.id}`} className="px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs text-gray-700 hover:border-amber-500 hover:text-amber-500 transition-all">{s.icon} {s.title}</Link>
                  ))}
                </div>
                <div className="mt-3 flex gap-4">
                  <Link href="/" className="text-xs font-semibold text-amber-500 hover:underline">Home</Link>
                  <Link href="/#services" className="text-xs font-semibold text-amber-500 hover:underline">All Services</Link>
                  <Link href="/#contact" className="text-xs font-semibold text-amber-500 hover:underline">Contact</Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm mb-5">
              <div className="rounded-xl overflow-hidden mb-4">
                <Image src={IMAGES.ownerPhoto} alt="Farrukh Nosheen" width={400} height={300} className="w-full h-48 object-cover object-top" />
              </div>
              <h4 className="font-display text-base font-bold text-black">Farrukh Nosheen</h4>
              <p className="text-amber-500 text-xs font-semibold">IPC/AMR Diploma Holder • 15+ Years</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="block mt-4 text-center px-5 py-3 rounded-full bg-amber-500 text-black text-sm font-bold shadow-lg shadow-amber-500/25">💬 Consult Now</a>
            </div>

            <div className="p-6 rounded-2xl bg-black">
              <h4 className="font-display text-base font-bold text-white mb-4">All Services</h4>
              {allServices.map(s => (
                <Link key={s.id} href={`/services/${s.id}`} className={`flex items-center gap-2 py-2 border-b border-white/5 text-xs transition-colors ${s.id === service.id ? 'text-amber-500 font-semibold' : 'text-white/50 hover:text-white'}`}>
                  <span>{s.icon}</span> {s.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="amber-gradient-bg py-16 px-4 text-center">
        <h2 className="font-display text-3xl font-bold text-black mb-4">Ready to Transform?</h2>
        <div className="flex justify-center flex-wrap gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-black text-amber-500 font-bold text-sm">💬 WhatsApp</a>
          <a href={`tel:${SITE.phone}`} className="px-8 py-4 rounded-full border-2 border-black text-black font-semibold text-sm">📞 Call</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 lg:px-16 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-center mb-8">Common <span className="text-amber-500">Questions</span></h2>
          {FAQS.slice(0, 5).map((f, i) => (
            <div key={i} className={`mb-2 rounded-xl bg-white border-2 transition-all ${faqOpen === i ? 'border-amber-500' : 'border-gray-100'}`}>
              <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex justify-between items-center p-4 text-left">
                <span className="text-sm font-semibold text-black pr-4">{f.q}</span>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 transition-all ${faqOpen === i ? 'bg-amber-500 text-white rotate-45' : 'bg-gray-100'}`}>+</span>
              </button>
              {faqOpen === i && <p className="px-4 pb-4 text-gray-500 text-sm leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Footer mini */}
      <footer className="bg-black py-8 px-4 text-center">
        <p className="text-white/20 text-xs">© 2026 HairHub by Farrukh Nosheen. Hair Transplant Islamabad.</p>
      </footer>

      {/* Floating */}
      <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-2">
        <a href={`tel:${SITE.phone}`} className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-lg text-white shadow-xl">📞</a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center text-xl text-white shadow-xl float-btn">💬</a>
      </div>
    </>
  );
}
