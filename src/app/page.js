'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { SITE, IMAGES, SERVICES, REVIEWS, FAQS, TREATMENT_AREAS, RESULT_VIDEOS, TICKER_ITEMS } from '../data/siteData';

/* ─── LOGO SVG ───────────────────────────────────────────────── */
function HairhubLogo({ dark = false }) {
  return (
    <svg width="130" height="36" viewBox="0 0 130 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair strand icon */}
      <circle cx="18" cy="18" r="12" fill="#ffa700" />
      <path d="M13 24 Q14 14 18 12 Q22 14 23 24" stroke={dark ? '#000' : '#fff'} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="18" cy="9" r="2.5" fill={dark ? '#000' : '#fff'} />
      <path d="M15 21 Q16 17 18 16 Q20 17 21 21" stroke="#ffa700" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Text */}
      <text x="36" y="23" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="17" fill="#ffa700">Hair</text>
      <text x="73" y="23" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="17" fill={dark ? '#000' : '#fff'}>Hub</text>
      {/* Underline accent */}
      <rect x="36" y="27" width="55" height="2" rx="1" fill="#ffa700" opacity="0.5"/>
    </svg>
  );
}

/* ─── MARQUEE TICKER ─────────────────────────────────────────── */
function TickerBar() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="bg-black text-white overflow-hidden py-2 relative z-[1050]">
      <div className="flex" style={{ animation: 'ticker 28s linear infinite' }}>
        {doubled.map((item, i) => (
          <span key={i} className="whitespace-nowrap px-8 text-xs font-semibold tracking-wide">
            <span className="text-amber-500 mr-1">◆</span>{item}
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
    </div>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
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
    <nav className={`fixed left-0 right-0 z-[1000] transition-all duration-300 ${scrolled ? 'top-0 shadow-xl' : 'top-0'}`}
      style={{ backgroundColor: '#ffa700' }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 lg:px-10">
        <a href="#home" className="flex items-center">
          <HairhubLogo dark />
        </a>
        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="px-4 py-2 text-sm font-bold text-black hover:bg-black hover:text-amber-500 rounded-lg transition-all">
              {l.label}
            </a>
          ))}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-amber-500 text-xs font-bold hover:bg-gray-900 transition-all">
            📞 {SITE.phone}
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-100 transition-all">
            💬 Book Now
          </a>
        </div>
        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-1.5 p-2">
          {[0, 1, 2].map(i => (
            <span key={i} className={`w-6 h-0.5 rounded bg-black transition-all duration-300
              ${open ? (i === 0 ? 'rotate-45 translate-y-2' : i === 1 ? 'scale-x-0' : '-rotate-45 -translate-y-2') : ''}`} />
          ))}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-black px-6 pb-6">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block py-3 text-sm font-bold text-amber-500 border-b border-amber-500/20">
                {l.label}
              </a>
            ))}
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              className="block mt-4 text-center px-6 py-3 rounded-full bg-amber-500 text-black font-bold text-sm">
              💬 WhatsApp Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ─── TYPEWRITER HOOK ────────────────────────────────────────── */
function useTypewriter(texts, speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), speed);
      return () => clearTimeout(t);
    }
    if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx > 0) {
      const t = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx(i => (i + 1) % texts.length);
    }
  }, [charIdx, deleting, idx, texts, speed, pause]);

  useEffect(() => { setDisplay(texts[idx].slice(0, charIdx)); }, [charIdx, idx, texts]);
  return display;
}

/* ─── HERO SECTION ───────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const typeTexts = [
    'Get Permanent Hair',
    'Restore Your Confidence',
    'Transform Your Look',
    'Regrow Natural Hair',
  ];
  const typed = useTypewriter(typeTexts);

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black" style={{ paddingTop: '120px' }}>
      <div className="absolute inset-0 z-0 overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${SITE.videoId}?autoplay=1&mute=1&loop=1&playlist=${SITE.videoId}&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0`}
          className="absolute top-1/2 left-1/2 border-none pointer-events-none"
          style={{ width: '100vw', height: '56.25vw', minHeight: '100vh', minWidth: '177.78vh', transform: 'translate(-50%,-50%)' }}
          allow="autoplay; encrypted-media" title="HairHub Islamabad Hair Transplant"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black z-[1]" />

      <motion.div style={{ y, opacity }} className="relative z-[2] max-w-7xl mx-auto px-5 lg:px-16 py-16 w-full">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xs tracking-widest uppercase text-amber-500 font-semibold">IPC/AMR Certified Clinic — Islamabad</span>
          </motion.div>

          {/* Typewriter heading */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h1 className="font-display font-bold text-white leading-tight mb-3" style={{ fontSize: 'clamp(28px,5.5vw,54px)' }}>
              <span className="text-amber-500 border-r-4 border-amber-500 pr-1" style={{ animation: 'blink 0.8s step-end infinite' }}>
                {typed}
              </span>
            </h1>
            <h2 className="font-display font-bold text-white leading-tight mb-6" style={{ fontSize: 'clamp(18px,3vw,28px)' }}>
              by <span className="text-amber-500">IPC/AMR Diploma Holder</span> Farrukh Nosheen
            </h2>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            Trusted by 15,000+ patients across Pakistan. World-class <Link href="/services/micro-fue" className="text-amber-400 underline hover:text-amber-300">Micro FUE</Link>, <Link href="/services/fue" className="text-amber-400 underline hover:text-amber-300">FUE</Link>, <Link href="/services/fut" className="text-amber-400 underline hover:text-amber-300">FUT</Link>, <Link href="/services/prp" className="text-amber-400 underline hover:text-amber-300">PRP</Link> &amp; <Link href="/services/exosome" className="text-amber-400 underline hover:text-amber-300">Exosome</Link> treatments at HairHub — your safety and results first.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-3 mb-10">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-amber-500 text-black font-bold text-sm shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition-all hover:scale-105">
              💬 Book Free Consultation
            </a>
            <a href={`tel:${SITE.phone}`}
              className="px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold text-sm hover:border-amber-500 hover:text-amber-500 transition-all">
              📞 Call Now
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            className="flex flex-wrap gap-6 pt-6 border-t border-white/10">
            {SITE.stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 + i * 0.15 }}>
                <div className="font-display text-2xl font-bold text-amber-500">{s.value}</div>
                <div className="text-[10px] text-white/45">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      <style>{`@keyframes blink { 0%,100% { border-color: transparent } 50% { border-color: #ffa700 } }`}</style>
    </section>
  );
}

/* ─── LEAD FORM ──────────────────────────────────────────────── */
function LeadForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [status, setStatus] = useState('idle');

  const serviceOptions = [
    'Micro FUE Hair Transplant', 'FUE Hair Transplant', 'FUT Hair Transplant',
    'PRP Treatment', 'PRGF Treatment', 'Beard Hair Transplant',
    'Eyebrow Transplant', 'Laser Hair Removal', 'Exosome Therapy',
    'Traditional Hair Transplant', 'Hair Loss Consultation', 'Other',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { setStatus('success'); setForm({ name: '', phone: '', email: '', service: '', message: '' }); }
      else setStatus('error');
    } catch { setStatus('error'); }
    setTimeout(() => setStatus('idle'), 4000);
  };

  const inputCls = "w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-black text-sm focus:outline-none focus:border-amber-500 transition-colors font-body placeholder-gray-400";

  return (
    <section ref={ref} className="py-20 px-4 lg:px-16 health-gradient">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[3px] uppercase text-amber-600 mb-3 block">Free Consultation</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-3">
              Book Your <span style={{ color: '#ffa700' }}>Free Hair Consultation</span>
            </h2>
            <p className="text-gray-600 text-sm max-w-lg mx-auto">
              Get a personalized hair restoration assessment from <strong>IPC/AMR certified trichologist Farrukh Nosheen</strong>. We&apos;ll contact you within 2 hours.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl shadow-amber-500/10 overflow-hidden border-2 border-amber-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left panel */}
              <div className="lg:col-span-2 p-8 text-white flex flex-col justify-between" style={{ background: 'linear-gradient(160deg,#000 0%,#1a0d00 100%)' }}>
                <div>
                  <HairhubLogo />
                  <h3 className="font-display text-xl font-bold text-white mt-6 mb-3">Why Choose HairHub?</h3>
                  {[
                    '🛡️ IPC/AMR Diploma Holder',
                    '💎 15,000+ Successful Procedures',
                    '⭐ 98% Graft Survival Rate',
                    '📞 Free Consultation',
                    '💬 WhatsApp Follow-Up Care',
                    '📍 Blue Area, Islamabad',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 py-2 border-b border-white/5 text-xs text-white/70">{item}</div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-amber-400 text-xs font-semibold">📞 Quick Response</p>
                  <p className="text-white/60 text-xs mt-1">We reply within 2 hours via WhatsApp</p>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-3 p-8">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="font-display text-2xl font-bold text-black mb-2">Consultation Booked!</h3>
                    <p className="text-gray-500 text-sm">Farrukh Nosheen&apos;s team will contact you shortly via WhatsApp.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Full Name *</label>
                        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your Full Name" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Phone / WhatsApp *</label>
                        <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+92 3XX XXXXXXX" className={inputCls} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Email Address</label>
                      <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Service Needed *</label>
                      <select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputCls}>
                        <option value="">Select a Service...</option>
                        {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Message (Optional)</label>
                      <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Describe your hair loss concern, duration, etc..." className={`${inputCls} resize-none`} />
                    </div>
                    <button type="submit" disabled={status === 'sending'}
                      className="w-full py-4 rounded-xl font-bold text-black text-sm transition-all hover:scale-[1.02] disabled:opacity-60"
                      style={{ background: 'linear-gradient(135deg,#ffa700,#e09200)', boxShadow: '0 4px 20px rgba(255,167,0,0.35)' }}>
                      {status === 'sending' ? '⏳ Sending...' : '🚀 Book Free Consultation'}
                    </button>
                    {status === 'error' && <p className="text-red-500 text-xs text-center">Something went wrong. Please WhatsApp us directly.</p>}
                    <p className="text-gray-400 text-[10px] text-center">Your data is safe. We respect your privacy.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── INTRO SECTION ──────────────────────────────────────────── */
function IntroSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} id="about" className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">About HairHub Islamabad</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
            Pakistan&apos;s Most Trusted{' '}
            <span style={{ background: 'linear-gradient(135deg,#ffa700,#e09200)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Hair Transplant Clinic
            </span>
          </h2>
          <p className="text-gray-600 text-sm leading-7 mb-4">
            HairHub is Islamabad&apos;s premier <Link href="/services/fue" className="text-amber-600 font-semibold hover:underline">hair transplant clinic</Link>, founded by <strong>Farrukh Nosheen</strong> — a certified trichologist and <strong>IPC/AMR Diploma Holder</strong> with over 15 years of specialized experience in <Link href="/services/micro-fue" className="text-amber-600 font-semibold hover:underline">hair transplant in Pakistan</Link>.
          </p>
          <p className="text-gray-600 text-sm leading-7 mb-4">
            Our specialties include <Link href="/services/micro-fue" className="text-amber-600 font-semibold hover:underline">Micro FUE</Link>, <Link href="/services/fue" className="text-amber-600 font-semibold hover:underline">FUE hair transplant</Link>, <Link href="/services/fut" className="text-amber-600 font-semibold hover:underline">FUT hair transplant</Link>, <Link href="/services/prp" className="text-amber-600 font-semibold hover:underline">PRP Treatment</Link>, <Link href="/services/beard" className="text-amber-600 font-semibold hover:underline">Beard Transplant</Link>, <Link href="/services/exosome" className="text-amber-600 font-semibold hover:underline">Exosome Therapy</Link>, and <Link href="/services/prgf" className="text-amber-600 font-semibold hover:underline">PRGF</Link> — all using cutting-edge technology.
          </p>
          <p className="text-gray-600 text-sm leading-7 mb-6">
            With a 98% graft survival rate and 15,000+ successful procedures, HairHub delivers permanent, natural-looking results. All <Link href="/services/fue" className="text-amber-600 font-semibold hover:underline">hair transplant Islamabad</Link> procedures follow IPC/AMR infection prevention standards.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-bold text-black text-sm shadow-lg hover:scale-105 transition-all"
              style={{ background: '#ffa700', boxShadow: '0 4px 20px rgba(255,167,0,0.3)' }}>
              💬 Consult Farrukh Nosheen
            </a>
            <a href="#services" className="px-6 py-3 rounded-full border-2 border-amber-500 text-amber-600 font-semibold text-sm hover:bg-amber-500 hover:text-black transition-all">
              View Services →
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10">
            <Image src={IMAGES.team} alt="HairHub Clinic Team Islamabad - Hair Transplant Specialists led by Farrukh Nosheen" width={700} height={500} className="w-full h-[450px] object-cover object-top" />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
              <h3 className="font-display text-lg font-bold text-white">HairHub Team</h3>
              <p className="text-amber-500 text-xs">Led by Farrukh Nosheen — IPC/AMR Diploma Holder</p>
            </div>
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute -top-3 -right-3 bg-amber-500 text-black px-4 py-2 rounded-xl shadow-lg font-bold text-xs" style={{ position: 'static', marginTop: '12px', display: 'inline-block' }}>
            🛡️ IPC/AMR Certified
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── BEFORE AFTER (RIGHT AFTER INTRO) ──────────────────────── */
function BeforeAfterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="results" className="py-24 px-4 lg:px-16" style={{ background: 'linear-gradient(180deg,#000 0%,#0a0500 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Real Patient Results</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            Before &amp; After <span style={{ color: '#ffa700' }}>Transformations</span>
          </h2>
          <p className="text-white/50 text-sm max-w-lg mx-auto">
            Real results from <Link href="/" className="text-amber-400 hover:underline">hair transplant in Islamabad</Link> by Farrukh Nosheen at HairHub.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {IMAGES.ba.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.07 }}
              className="rounded-2xl overflow-hidden group cursor-pointer relative"
              style={{ border: '2px solid rgba(255,167,0,0.15)' }}>
              <div className="relative overflow-hidden" style={{ height: '220px' }}>
                <Image src={img} alt={`Before After Hair Transplant Islamabad Pakistan HairHub Result ${i + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 50vw, 20vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                    className="w-full text-center text-[10px] font-bold bg-amber-500 text-black py-1.5 rounded-full">
                    Get Similar Result
                  </a>
                </div>
              </div>
              <div className="p-2 bg-black/80">
                <span className="text-[10px] text-amber-400 font-semibold">Patient #{i + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-black text-sm hover:scale-105 transition-all"
            style={{ background: '#ffa700', boxShadow: '0 4px 20px rgba(255,167,0,0.35)' }}>
            💬 Book Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES GRID ──────────────────────────────────────────── */
function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} id="services" className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Our Treatments</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-3">
            <Link href="/services/fue" className="hover:text-amber-600 transition-colors">Hair Transplant</Link> Services in <span style={{ color: '#ffa700' }}>Islamabad</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            Advanced <Link href="/" className="text-amber-600 font-semibold hover:underline">hair transplant Pakistan</Link> procedures by IPC/AMR certified trichologist Farrukh Nosheen.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => (
            <motion.div key={svc.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.07 }}>
              <Link href={`/services/${svc.id}`}
                className="block rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-amber-500 transition-all duration-300 hover:-translate-y-2 group"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <div className="h-44 overflow-hidden relative">
                  <Image src={svc.img} alt={`${svc.title} in Islamabad Pakistan - HairHub by Farrukh Nosheen`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 25vw" />
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-amber-500/90 flex items-center justify-center text-xl">{svc.icon}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-black mb-2">{svc.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3">{svc.short}</p>
                  <span className="text-amber-500 text-xs font-semibold">Learn More →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TREATMENT TABLE ────────────────────────────────────────── */
function TreatmentTable() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-20 px-4 lg:px-16" style={{ background: 'linear-gradient(-45deg,#000,#1a0d00,#001a0d,#000)', backgroundSize: '400% 400%', animation: 'gradient 12s ease infinite' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Treatment Areas</span>
          <h2 className="font-display text-3xl font-bold text-white mb-2">Which Area Needs <span style={{ color: '#ffa700' }}>Restored?</span></h2>
          <p className="text-white/50 text-sm">Get personalized pricing from Farrukh Nosheen via WhatsApp.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-separate min-w-[550px]" style={{ borderSpacing: '0 6px' }}>
            <thead>
              <tr>{['', 'Treatment Area', 'Description', 'Get Quote'].map((h, i) => (
                <th key={i} className="text-left px-4 py-2 text-[10px] font-bold tracking-widest uppercase text-amber-500 border-b border-amber-500/15">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {TREATMENT_AREAS.map((t, i) => (
                <motion.tr key={i} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.07 }}>
                  <td className="px-4 py-3 text-2xl rounded-l-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>{t.icon}</td>
                  <td className="px-4 py-3 text-white font-semibold text-sm" style={{ background: 'rgba(255,255,255,0.04)' }}>{t.area}</td>
                  <td className="px-4 py-3 text-white/50 text-xs" style={{ background: 'rgba(255,255,255,0.04)' }}>{t.desc}</td>
                  <td className="px-4 py-3 rounded-r-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <a href={`${SITE.whatsapp}?text=Hi%20HairHub!%20I%20need%20${encodeURIComponent(t.area)}%20treatment.%20Please%20share%20pricing.`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-black text-[11px] font-bold whitespace-nowrap hover:opacity-90 transition-all"
                      style={{ background: '#ffa700' }}>
                      Ask Price 💬
                    </a>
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

/* ─── WHY CHOOSE (no team pic) ───────────────────────────────── */
function WhyChooseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const items = [
    { t: 'IPC/AMR Certified', d: 'International infection prevention & antimicrobial resistance certification ensures your safety at every step.', ic: '🛡️' },
    { t: '15+ Years Experience', d: '15,000+ successful procedures by Pakistan\'s leading certified trichologist.', ic: '🏆' },
    { t: 'Latest Technology', d: 'Micro FUE instruments, graft preservation solutions, FDA-approved lasers.', ic: '🔬' },
    { t: '98% Success Rate', d: 'Industry-leading graft survival backed by precision technique and IPC/AMR protocols.', ic: '📊' },
    { t: 'Both Genders', d: 'Specialized programs for men and women — scalp, beard, eyebrow, and edge restoration.', ic: '👥' },
    { t: 'Lifetime WhatsApp Support', d: 'Dedicated care group with Farrukh Nosheen for ongoing guidance and progress tracking.', ic: '💬' },
  ];
  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Why HairHub?</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">
            Why Choose <span style={{ color: '#ffa700' }}>HairHub</span> for <Link href="/services/fue" className="hover:underline" style={{ color: '#ffa700' }}>Hair Transplant Islamabad</Link>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((w, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 25 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.09 }}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-amber-500/40 hover:shadow-lg transition-all">
              <div className="text-3xl mb-3">{w.ic}</div>
              <h3 className="font-display text-lg font-bold text-black mb-2">{w.t}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{w.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PATIENT VIDEO RESULTS ──────────────────────────────────── */
function VideoResultsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Patient Video Results</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-3">
            Real <span style={{ color: '#ffa700' }}>Hair Transplant Results</span> Videos
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            Watch real patients share their <Link href="/" className="text-amber-600 font-semibold hover:underline">hair transplant Pakistan</Link> journey at HairHub by Farrukh Nosheen.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {RESULT_VIDEOS.map((v, i) => (
            <motion.div key={v.id} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden bg-black border-2 border-gray-800 hover:border-amber-500 transition-all hover:scale-[1.02] group"
              style={{ aspectRatio: '9/16' }}>
              <div className="relative w-full h-full">
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1`}
                  title={v.title}
                  className="w-full h-full border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-all mr-3">
            ▶ More on YouTube
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-black text-sm hover:opacity-90 transition-all"
            style={{ background: '#ffa700' }}>
            💬 Get Same Results
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── REVIEWS ────────────────────────────────────────────────── */
function ReviewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Google Reviews</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-black mb-2">Patient <span style={{ color: '#ffa700' }}>Testimonials</span></h2>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-amber-500">4.9</span>
              <span className="text-amber-500">★★★★★</span>
              <span className="text-xs text-gray-500">on Google Maps</span>
            </div>
          </div>
          <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-amber-500 hover:underline">All Reviews →</a>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {REVIEWS.map((rv, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.05 }}
              className="min-w-[285px] max-w-[320px] p-6 rounded-2xl bg-gray-50 border border-gray-100 flex-shrink-0 snap-start hover:border-amber-500/30 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-white text-sm" style={{ background: '#ffa700' }}>{rv.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold text-black">{rv.name}</div>
                  <div className="text-[10px] text-gray-400">{rv.date} • ✓ Google Verified</div>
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

/* ─── FAQ ────────────────────────────────────────────────────── */
function FaqSection() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-24 px-4 lg:px-16 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">FAQ</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">
            <Link href="/services/fue" className="hover:text-amber-600 transition-colors">Hair Transplant</Link> <span style={{ color: '#ffa700' }}>Questions</span>
          </h2>
        </div>
        {FAQS.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.04 }}
            className={`mb-2 rounded-xl overflow-hidden bg-white border-2 transition-all ${open === i ? 'border-amber-500' : 'border-gray-100'}`}>
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center p-5 text-left">
              <span className="text-sm font-semibold text-black pr-4">{f.q}</span>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0 transition-all ${open === i ? 'rotate-45 text-white' : 'bg-gray-100 text-black'}`}
                style={open === i ? { background: '#ffa700' } : {}}>+</span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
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

/* ─── CTA BANNER ─────────────────────────────────────────────── */
function CtaBanner() {
  return (
    <section className="py-20 px-4 lg:px-16 text-center" style={{ background: 'linear-gradient(135deg,#ffa700,#e09200)' }}>
      <div className="max-w-2xl mx-auto">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-3xl md:text-4xl font-bold text-black mb-4">
          Ready to Transform?
        </motion.h2>
        <p className="text-black/60 text-sm mb-8 max-w-md mx-auto">Free consultation with IPC/AMR certified trichologist Farrukh Nosheen at <strong>HairHub Islamabad</strong>.</p>
        <div className="flex justify-center flex-wrap gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-black text-amber-500 font-bold text-sm shadow-xl hover:bg-gray-900 transition-all hover:scale-105">💬 WhatsApp Now</a>
          <a href={`tel:${SITE.phone}`} className="px-8 py-4 rounded-full border-2 border-black text-black font-semibold text-sm hover:bg-black hover:text-amber-500 transition-all">📞 Call Now</a>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT + MAP ──────────────────────────────────────────── */
function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} id="contact" className="py-24 px-4 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-[3px] uppercase text-amber-500 mb-3 block">Contact</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black">Visit <span style={{ color: '#ffa700' }}>HairHub</span> Islamabad</h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            {[
              { ic: '📍', t: 'Clinic Address', tx: SITE.address, lk: SITE.mapLink },
              { ic: '💬', t: 'WhatsApp (Preferred)', tx: '+92 325 5290000', lk: SITE.whatsapp },
              { ic: '📞', t: 'Call Us', tx: '+92 306 5111137', lk: `tel:${SITE.phone2}` },
              { ic: '✉️', t: 'Email', tx: SITE.email, lk: `mailto:${SITE.email}` },
              { ic: '🕐', t: 'Hours', tx: 'Monday – Saturday: 10:00 AM – 8:00 PM' },
            ].map((c, i) => (
              <a key={i} href={c.lk || '#'} target={c.lk?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="flex gap-3 mb-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-amber-500 transition-all no-underline">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0" style={{ background: 'rgba(255,167,0,0.1)' }}>{c.ic}</div>
                <div>
                  <div className="text-[10px] font-bold tracking-wider uppercase mb-0.5" style={{ color: '#ffa700' }}>{c.t}</div>
                  <div className="text-sm text-black leading-snug">{c.tx}</div>
                </div>
              </a>
            ))}
            <div className="flex gap-2 mt-4">
              {[{ l: 'Facebook', u: SITE.social.facebook, c: '#1877F2' }, { l: 'Instagram', u: SITE.social.instagram, c: '#E4405F' }, { l: 'YouTube', u: SITE.social.youtube, c: '#FF0000' }, { l: 'LinkedIn', u: SITE.social.linkedin, c: '#0A66C2' }].map((s, i) => (
                <a key={i} href={s.u} target="_blank" rel="noopener noreferrer" className="flex-1 py-2.5 rounded-xl text-white text-[10px] font-bold text-center hover:opacity-90 transition-all" style={{ background: s.c }}>{s.l}</a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg" style={{ minHeight: '380px' }}>
            <iframe src={SITE.mapEmbed} className="w-full h-full border-none" style={{ minHeight: '380px' }} loading="lazy" title="HairHub Islamabad Map" allowFullScreen />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
export function SharedFooter() {
  return (
    <footer style={{ background: '#ffa700' }}>
      <div className="max-w-7xl mx-auto px-4 lg:px-16 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <HairhubLogo dark />
            </div>
            <p className="text-black/70 text-xs leading-relaxed mb-4">
              Islamabad&apos;s premier <Link href="/services/fue" className="font-semibold text-black hover:underline">hair transplant clinic</Link> by Farrukh Nosheen — IPC/AMR Diploma Holder &amp; Certified Trichologist. Trusted by 15,000+ patients across <Link href="/" className="font-semibold text-black hover:underline">Pakistan</Link>.
            </p>
            <div className="flex gap-2">
              {[{ l: 'FB', u: SITE.social.facebook }, { l: 'IG', u: SITE.social.instagram }, { l: 'YT', u: SITE.social.youtube }, { l: 'LI', u: SITE.social.linkedin }].map((s, i) => (
                <a key={i} href={s.u} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-black text-amber-500 flex items-center justify-center text-[10px] font-bold hover:bg-gray-900 transition-all">{s.l}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-black mb-4">Treatments</h4>
            {SERVICES.map(s => (
              <Link key={s.id} href={`/services/${s.id}`} className="block text-black/70 text-[11px] mb-2 hover:text-black font-medium hover:underline transition-colors">{s.title}</Link>
            ))}
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-black mb-4">Quick Links</h4>
            {[
              { l: 'Hair Transplant Islamabad', h: '/services/fue' },
              { l: 'FUE Hair Transplant Pakistan', h: '/services/fue' },
              { l: 'Micro FUE Islamabad', h: '/services/micro-fue' },
              { l: 'FUT Hair Transplant', h: '/services/fut' },
              { l: 'PRP Treatment', h: '/services/prp' },
              { l: 'Beard Transplant', h: '/services/beard' },
              { l: 'About Farrukh Nosheen', h: '#about' },
              { l: 'Before & After Results', h: '#results' },
              { l: 'Contact HairHub', h: '#contact' },
            ].map(({ l, h }) => (
              <Link key={l} href={h} className="block text-black/70 text-[11px] mb-2 hover:text-black font-medium hover:underline transition-colors">{l}</Link>
            ))}
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-black mb-4">Contact</h4>
            <div className="space-y-2">
              <p className="text-black/70 text-[11px] leading-relaxed"><strong className="text-black">📍</strong> {SITE.address}</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="block text-black font-bold text-[11px] hover:underline">💬 WhatsApp: +923255290000</a>
              <a href={`tel:${SITE.phone2}`} className="block text-black font-bold text-[11px] hover:underline">📞 Call: +923065111137</a>
              <a href={`mailto:${SITE.email}`} className="block text-black/70 text-[11px] hover:underline hover:text-black">{SITE.email}</a>
              <p className="text-black/70 text-[11px]">🕐 Mon–Sat: 10AM–8PM</p>
            </div>
          </div>
        </div>
        <div className="border-t border-black/15 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-black/60 text-[10px]">© 2026 HairHub by Farrukh Nosheen. All Rights Reserved.</p>
          <p className="text-black/60 text-[10px]">
            <Link href="/services/fue" className="hover:underline text-black">Hair Transplant Islamabad</Link> •{' '}
            <Link href="/" className="hover:underline text-black">Hair Transplant Pakistan</Link> •{' '}
            <Link href="/services/micro-fue" className="hover:underline text-black">Micro FUE Pakistan</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── FLOATING BUTTONS ───────────────────────────────────────── */
function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col gap-2">
      <a href={`tel:${SITE.phone}`} className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-xl text-white shadow-xl hover:scale-110 transition-transform">📞</a>
      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center text-xl text-white shadow-xl hover:scale-110 transition-transform"
        style={{ animation: 'floatBtn 2s ease-in-out infinite' }}>
        💬
      </a>
      <style>{`@keyframes floatBtn { 0%,100%{box-shadow:0 4px 15px rgba(37,211,102,.5)}50%{box-shadow:0 6px 28px rgba(37,211,102,.7),0 0 0 8px rgba(37,211,102,.1)} }`}</style>
    </div>
  );
}

/* ─── MAIN PAGE ──────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <TickerBar />
      <Navbar />
      <HeroSection />
      <LeadForm />
      <IntroSection />
      <BeforeAfterSection />
      <ServicesSection />
      <TreatmentTable />
      <WhyChooseSection />
      <VideoResultsSection />
      <ReviewsSection />
      <FaqSection />
      <CtaBanner />
      <ContactSection />
      <SharedFooter />
      <FloatingButtons />
    </>
  );
}
