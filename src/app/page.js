'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { SITE, IMAGES, SERVICES, REVIEWS, FAQS, TREATMENT_AREAS } from '../data/siteData';
import { useScrollReveal, useScrollProgress } from '../components/hooks';

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION WITH ANIMATED AVATAR
   ═══════════════════════════════════════════════════════════════ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#results', label: 'Results' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[1100] h-[3px] bg-gray-200/20">
        <motion.div className="h-full bg-amber-500" style={{ width: `${progress * 100}%` }} />
      </div>

      {/* CTA Strip */}
      <div className="amber-gradient-bg py-2.5 px-4 text-center z-[1090] relative">
        <div className="flex flex-wrap justify-center items-center gap-3 font-body">
          <span className="text-xs font-semibold text-black">📞 Free Consultation — IPC/AMR Certified Trichologist</span>
          <a href={`tel:${SITE.phone}`} className="px-3 py-1 rounded-full text-[11px] font-bold text-black border-2 border-black hover:bg-black hover:text-amber-500 transition-all">Call</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-3 py-1 rounded-full text-[11px] font-bold bg-black text-amber-500 hover:bg-gray-900 transition-all">💬 WhatsApp</a>
        </div>
      </div>

      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${scrolled ? 'bg-white/97 shadow-md backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 lg:px-10">
          {/* Logo + Avatar */}
          <a href="#home" className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden avatar-animated">
              <Image src={IMAGES.ownerPhoto} alt="Farrukh Nosheen" fill className="object-cover" sizes="40px" />
            </div>
            <div>
              <div className={`font-display text-lg font-bold leading-none ${scrolled ? 'text-black' : 'text-white'}`}>HairHub</div>
              <div className="text-[8px] tracking-widest text-amber-500 uppercase font-body">Islamabad, Pakistan</div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map(l => (
              <a key={l.href} href={l.href} className={`text-sm font-medium transition-colors hover:text-amber-500 ${scrolled ? 'text-gray-700' : 'text-white/80'}`}>{l.label}</a>
            ))}
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-full bg-amber-500 text-black text-sm font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/25">💬 Book Now</a>
          </div>

          {/* Burger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-1.5 p-2">
            {[0, 1, 2].map(i => (
              <span key={i} className={`w-6 h-0.5 rounded transition-all duration-300 ${scrolled ? 'bg-black' : 'bg-white'} ${open ? (i === 0 ? 'rotate-45 translate-y-2' : i === 1 ? 'scale-x-0' : '-rotate-45 -translate-y-2') : ''}`} />
            ))}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="lg:hidden bg-white shadow-2xl p-6">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-gray-800 border-b border-gray-100 hover:text-amber-500">{l.label}</a>
              ))}
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="block mt-4 text-center px-6 py-3 rounded-full bg-amber-500 text-black font-bold">💬 WhatsApp Now</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO WITH SELF-DRAWING SVG TEXT + VIDEO BG
   ═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Video BG */}
      <div className="absolute inset-0 z-0">
        <iframe
          src={`https://www.youtube.com/embed/${SITE.videoId}?autoplay=1&mute=1&loop=1&playlist=${SITE.videoId}&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0`}
          className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-screen min-w-[177.78vh] -translate-x-1/2 -translate-y-1/2 border-none pointer-events-none"
          allow="autoplay; encrypted-media" title="HairHub"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80 z-[1]" />

      <motion.div style={{ y, opacity }} className="relative z-[2] max-w-7xl mx-auto px-5 lg:px-16 pt-36 pb-20 w-full">
        <div className="max-w-2xl">
          {/* IPC Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xs tracking-widest uppercase text-amber-500 font-semibold">IPC / AMR Certified Clinic — Islamabad</span>
          </motion.div>

          {/* Self-Drawing SVG Heading */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <svg viewBox="0 0 800 120" className="w-full max-w-xl mb-2">
              <text x="0" y="80" className="draw-text" style={{ fontSize: '72px', fontFamily: 'Playfair Display, serif', fontWeight: 700, stroke: '#ffa700', strokeWidth: 1.5 }}>
                HairHub
              </text>
            </svg>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            Get Your Hair Transplant by{' '}
            <span className="gradient-text text-glow">IPC/AMR Diploma Holder</span>{' '}
            Farrukh Nosheen
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            Trusted by 15,000+ patients across Pakistan. World-class Micro FUE, FUE, FUT, PRP & Exosome treatments at HairHub — where your safety and results come first.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="flex flex-wrap gap-3 mb-12">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition-all hover:scale-105 animate-pulse-glow">💬 Book Free Consultation</a>
            <a href={`tel:${SITE.phone}`} className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold text-sm hover:border-amber-500 hover:text-amber-500 transition-all">📞 Call Now</a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="flex flex-wrap gap-8 pt-6 border-t border-white/10">
            {SITE.stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 + i * 0.15 }}>
                <div className="font-display text-2xl font-bold text-amber-500">{s.value}</div>
                <div className="text-[10px] text-white/45 font-body">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   INTRO / ABOUT SECTION WITH SCROLLYTELLING
   ═══════════════════════════════════════════════════════════════ */
function IntroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="health-gradient py-24 px-4 lg:px-16" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">About HairHub Islamabad</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
            Pakistan&apos;s Most Trusted <span className="gradient-text">Hair Transplant Clinic</span>
          </h2>
          <p className="text-gray-600 text-sm leading-7 mb-4">
            HairHub is Islamabad&apos;s premier hair restoration clinic, founded by <strong>Farrukh Nosheen</strong> — a certified trichologist and <strong>IPC/AMR Diploma Holder</strong> with 15+ years of specialized experience in hair transplantation.
          </p>
          <p className="text-gray-600 text-sm leading-7 mb-4">
            Our specialties include Micro FUE, FUE, FUT Hair Transplant, PRP Treatment, Beard Transplant, Laser Hair Removal, Exosome Therapy, and PRGF — all using cutting-edge technology under strict international safety protocols at our Blue Area clinic.
          </p>
          <p className="text-gray-600 text-sm leading-7 mb-6">
            With a 98% graft survival rate and 15,000+ successful procedures, HairHub delivers permanent, natural-looking results that restore confidence and transform lives.
          </p>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/25 hover:bg-amber-600 transition-all">💬 Consult Farrukh Nosheen</a>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10 relative">
              <Image src={IMAGES.ownerPhoto} alt="Farrukh Nosheen - IPC AMR Certified Trichologist - HairHub Islamabad" width={600} height={700} className="w-full h-[500px] object-cover object-top" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <h3 className="font-display text-xl font-bold text-white">Farrukh Nosheen</h3>
                <p className="text-amber-500 text-xs font-semibold tracking-wide">IPC/AMR Diploma Holder • Certified Trichologist • 15+ Years</p>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }} className="absolute -top-4 -right-4 bg-amber-500 text-black px-4 py-2 rounded-xl shadow-lg font-bold text-xs">
              🛡️ IPC/AMR Certified
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SERVICES GRID WITH ANIMATED ICONS
   ═══════════════════════════════════════════════════════════════ */
function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} id="services" className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Our Treatments</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-4">Hair Transplant Services in <span className="gradient-text">Islamabad</span></h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">Advanced hair restoration by IPC/AMR certified trichologist Farrukh Nosheen at HairHub, Pakistan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => (
            <motion.a key={svc.id} href={`/services/${svc.id}`} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08, duration: 0.6 }} className="service-card rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-amber-500 cursor-pointer group">
              <div className="h-44 overflow-hidden relative">
                <Image src={svc.img} alt={`${svc.title} Islamabad HairHub`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 25vw" />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-amber-500/90 flex items-center justify-center text-lg icon-bounce">{svc.icon}</div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-black mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-3">{svc.short}</p>
                <span className="text-amber-500 text-xs font-semibold">Learn More →</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TREATMENT AREAS TABLE
   ═══════════════════════════════════════════════════════════════ */
function TreatmentTable() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="health-gradient-dark py-24 px-4 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Treatment Areas</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Which Area Needs <span className="gradient-text">Restored?</span></h2>
          <p className="text-white/50 text-sm max-w-md mx-auto">Get a personalized quote from Farrukh Nosheen via WhatsApp.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] border-separate" style={{ borderSpacing: '0 6px' }}>
            <thead>
              <tr>
                {['', 'Area', 'Description', ''].map((h, i) => (
                  <th key={i} className="text-left px-4 py-2 text-[10px] font-bold tracking-widest uppercase text-amber-500 border-b border-amber-500/15">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TREATMENT_AREAS.map((t, i) => (
                <motion.tr key={i} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.07 }}>
                  <td className="px-4 py-3 bg-white/[0.03] rounded-l-xl text-2xl">{t.icon}</td>
                  <td className="px-4 py-3 bg-white/[0.03] text-white font-semibold text-sm">{t.area}</td>
                  <td className="px-4 py-3 bg-white/[0.03] text-white/50 text-xs">{t.desc}</td>
                  <td className="px-4 py-3 bg-white/[0.03] rounded-r-xl">
                    <a href={`${SITE.whatsapp}?text=Hi%20HairHub!%20I%20need%20${encodeURIComponent(t.area)}%20treatment.%20Please%20share%20pricing.`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-amber-500 text-black text-[11px] font-bold whitespace-nowrap hover:bg-amber-600 transition-all">Ask Price 💬</a>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WHY CHOOSE US
   ═══════════════════════════════════════════════════════════════ */
function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const items = [
    { t: 'IPC/AMR Certified', d: 'International infection prevention certification.', ic: '🛡️' },
    { t: '15+ Years Experience', d: '15,000+ procedures by Pakistan\'s top trichologist.', ic: '🏆' },
    { t: 'Latest Technology', d: 'Micro FUE, graft preservation, FDA-approved lasers.', ic: '🔬' },
    { t: '98% Success Rate', d: 'Industry-leading graft survival rates.', ic: '📊' },
    { t: 'Both Genders', d: 'Specialized for men and women.', ic: '👥' },
    { t: 'Lifetime Support', d: 'WhatsApp care group with Farrukh Nosheen.', ic: '💬' },
  ];

  return (
    <section ref={ref} className="health-gradient py-24 px-4 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Why HairHub?</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Why Choose <span className="gradient-text">HairHub</span></h2>
        </div>
        {/* Team image */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} className="rounded-2xl overflow-hidden mb-8 shadow-xl">
          <Image src={IMAGES.team} alt="HairHub Clinic Team Islamabad" width={1200} height={400} className="w-full h-64 object-cover object-top" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((w, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 25 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08 }} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:border-amber-500/30 transition-all">
              <div className="text-3xl mb-3 icon-bounce">{w.ic}</div>
              <h3 className="font-display text-lg font-bold text-black mb-2">{w.t}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{w.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BEFORE / AFTER GALLERY
   ═══════════════════════════════════════════════════════════════ */
function BeforeAfterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="results" className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Real Results</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Before & After <span className="gradient-text">Transformations</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {IMAGES.ba.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.06 }} className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all group cursor-pointer">
              <div className="relative h-52 overflow-hidden">
                <Image src={img} alt={`Before After Hair Transplant HairHub Islamabad ${i + 1}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 20vw" />
              </div>
              <div className="p-3 flex justify-between items-center">
                <span className="text-[11px] font-semibold text-black">Result #{i + 1}</span>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[10px] font-semibold text-amber-500">Get Similar →</a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/25 hover:bg-amber-600 transition-all">💬 Book Your Consultation</a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   REVIEWS
   ═══════════════════════════════════════════════════════════════ */
function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Google Reviews</span>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Patient <span className="gradient-text">Testimonials</span></h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="font-display text-2xl font-bold text-amber-500">4.9</span>
                <span className="text-amber-500 text-sm">★★★★★</span>
                <span className="text-xs text-gray-500">on Google Maps</span>
              </div>
            </div>
            <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-amber-500">All Reviews →</a>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
          {REVIEWS.map((rv, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.05 }} className="min-w-[290px] max-w-[340px] p-6 rounded-2xl bg-gray-50 border border-gray-100 flex-shrink-0 snap-start">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center font-display font-bold text-white text-sm">{rv.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold text-black">{rv.name}</div>
                  <div className="text-[10px] text-gray-400">{rv.date} • ✓ Verified</div>
                </div>
              </div>
              <div className="text-amber-500 text-xs mb-2">★★★★★</div>
              <p className="text-gray-500 text-xs leading-relaxed">{rv.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════════ */
function FaqSection() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">FAQ</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Hair Transplant <span className="gradient-text">Questions</span></h2>
        </div>
        {FAQS.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.04 }} className={`mb-2 rounded-xl overflow-hidden bg-white border-2 transition-all ${open === i ? 'border-amber-500' : 'border-gray-100'}`}>
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center p-5 text-left">
              <span className="text-sm font-semibold text-black pr-4">{f.q}</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 transition-all ${open === i ? 'bg-amber-500 text-white rotate-45' : 'bg-gray-100 text-black'}`}>+</span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CTA BANNER
   ═══════════════════════════════════════════════════════════════ */
function CtaBanner() {
  return (
    <section className="amber-gradient-bg py-20 px-4 lg:px-16 text-center">
      <div className="max-w-2xl mx-auto">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl md:text-4xl font-bold text-black mb-4">Ready to Transform?</motion.h2>
        <p className="text-black/60 text-sm mb-8 max-w-md mx-auto">Free consultation with IPC/AMR certified trichologist Farrukh Nosheen.</p>
        <div className="flex justify-center flex-wrap gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-black text-amber-500 font-bold text-sm shadow-xl hover:bg-gray-900 transition-all">💬 WhatsApp Now</a>
          <a href={`tel:${SITE.phone}`} className="px-8 py-4 rounded-full border-2 border-black text-black font-semibold text-sm hover:bg-black hover:text-amber-500 transition-all">📞 Call Now</a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CONTACT + MAP
   ═══════════════════════════════════════════════════════════════ */
function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="contact" className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Contact</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Visit <span className="gradient-text">HairHub</span></h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            {[
              { ic: '📍', t: 'Clinic Address', tx: SITE.address, lk: SITE.mapLink },
              { ic: '💬', t: 'WhatsApp', tx: '+92 325 5290000', lk: SITE.whatsapp },
              { ic: '📞', t: 'Call', tx: '+92 306 5111137', lk: `tel:${SITE.phone2}` },
              { ic: '✉️', t: 'Email', tx: SITE.email, lk: `mailto:${SITE.email}` },
              { ic: '🕐', t: 'Hours', tx: 'Mon–Sat: 10AM–8PM' },
            ].map((c, i) => (
              <a key={i} href={c.lk || '#'} target={c.lk?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex gap-3 mb-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-amber-500 transition-all no-underline">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-lg flex-shrink-0">{c.ic}</div>
                <div>
                  <div className="text-[10px] font-bold text-amber-500 tracking-wider uppercase">{c.t}</div>
                  <div className="text-sm text-black leading-snug">{c.tx}</div>
                </div>
              </a>
            ))}
            <div className="flex gap-2 mt-4">
              {[
                { l: 'Facebook', u: SITE.social.facebook, c: 'bg-[#1877F2]' },
                { l: 'Instagram', u: SITE.social.instagram, c: 'bg-[#E4405F]' },
                { l: 'YouTube', u: SITE.social.youtube, c: 'bg-[#FF0000]' },
                { l: 'LinkedIn', u: SITE.social.linkedin, c: 'bg-[#0A66C2]' },
              ].map((s, i) => (
                <a key={i} href={s.u} target="_blank" rel="noopener noreferrer" className={`flex-1 py-2 rounded-lg ${s.c} text-white text-[10px] font-semibold text-center`}>{s.l}</a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg min-h-[350px]">
            <iframe src={SITE.mapEmbed} className="w-full h-full min-h-[350px] border-none" loading="lazy" title="HairHub Location" allowFullScreen />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-black py-14 px-4 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <Image src={IMAGES.logo} alt="HairHub" width={100} height={30} className="h-7 w-auto invert" />
          </div>
          <p className="text-white/40 text-[11px] leading-relaxed">Islamabad&apos;s premier clinic by Farrukh Nosheen — IPC/AMR Diploma Holder & Certified Trichologist.</p>
        </div>
        <div>
          <h4 className="text-[10px] font-bold tracking-widest uppercase text-amber-500 mb-3">Treatments</h4>
          {SERVICES.map(s => (
            <a key={s.id} href={`/services/${s.id}`} className="block text-white/40 text-[11px] mb-1.5 hover:text-amber-500 transition-colors">{s.title}</a>
          ))}
        </div>
        <div>
          <h4 className="text-[10px] font-bold tracking-widest uppercase text-amber-500 mb-3">Links</h4>
          {['Home', 'About', 'Services', 'Results', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block text-white/40 text-[11px] mb-1.5 hover:text-amber-500 transition-colors">{l}</a>
          ))}
        </div>
        <div>
          <h4 className="text-[10px] font-bold tracking-widest uppercase text-amber-500 mb-3">Contact</h4>
          <p className="text-white/40 text-[11px] leading-relaxed">Hill View Plaza, Blue Area, Islamabad</p>
          <p className="text-white/40 text-[11px] mt-1">WhatsApp: +923255290000</p>
        </div>
      </div>
      <div className="border-t border-white/5 pt-4 text-center">
        <p className="text-white/20 text-[10px]">© 2026 HairHub by Farrukh Nosheen. All Rights Reserved. Hair Transplant Islamabad.</p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FLOATING BUTTONS
   ═══════════════════════════════════════════════════════════════ */
function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-2">
      <a href={`tel:${SITE.phone}`} className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-lg text-white shadow-xl hover:scale-110 transition-transform">📞</a>
      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-xl text-white shadow-xl float-btn pulse-ring">💬</a>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <TreatmentTable />
      <WhyChooseSection />
      <BeforeAfterSection />
      <ReviewsSection />
      <FaqSection />
      <CtaBanner />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </>
  );
}
