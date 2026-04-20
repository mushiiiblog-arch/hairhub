'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { SITE, IMAGES, SERVICES, REVIEWS, FAQS, TREATMENT_AREAS, RESULT_VIDEOS, TICKER_ITEMS } from '../data/siteData';

/* ─── SVG LOGO ───────────────────────────────────────────────── */
// variant: 'dark'=on white/amber bg | 'light'=on dark bg | 'bw'=black&white for footer
function HairhubLogo({ variant = 'dark' }) {
  const circleFill = variant === 'bw' ? '#fff' : '#000';
  const strandStroke = variant === 'bw' ? '#000' : '#fff';
  const accentStroke = variant === 'bw' ? '#555' : '#ffa700';
  const hairColor = variant === 'bw' ? '#000' : '#ffa700';
  const hubColor = variant === 'light' ? '#fff' : '#000';
  return (
    <svg width="140" height="38" viewBox="0 0 140 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HairHub Logo">
      <circle cx="19" cy="19" r="14" fill={circleFill} />
      <path d="M14 26 Q15 14 19 12 Q23 14 24 26" stroke={strandStroke} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <circle cx="19" cy="9.5" r="2.5" fill={strandStroke} />
      <path d="M16 22 Q17 17 19 16 Q21 17 22 22" stroke={accentStroke} strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      <text x="40" y="25" fontFamily="Georgia, serif" fontWeight="700" fontSize="18" fill={hairColor}>Hair</text>
      <text x="80" y="25" fontFamily="Georgia, serif" fontWeight="700" fontSize="18" fill={hubColor}>Hub</text>
      <circle cx="136" cy="22" r="2.5" fill={hairColor} />
    </svg>
  );
}

/* ─── MOVING TICKER ──────────────────────────────────────────── */
function TickerBar() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ backgroundColor: '#ffa700', overflow: 'hidden', height: '36px', display: 'flex', alignItems: 'center' }}>
      <div style={{ display: 'flex', animation: 'ticker 32s linear infinite', whiteSpace: 'nowrap' }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ paddingLeft: '40px', paddingRight: '40px', flexShrink: 0, fontSize: '12px', fontWeight: 700, color: '#000', letterSpacing: '0.5px' }}>
            <span style={{ color: '#000', opacity: 0.5 }}>◆</span>{' '}{item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}

/* ─── NAVBAR (amber bg, logo clearly visible) ────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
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
    <nav className="sticky top-0 z-[999]" style={{ backgroundColor: '#fff', boxShadow: '0 2px 16px rgba(0,0,0,0.10)', borderBottom: '3px solid #ffa700' }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 lg:px-10" style={{ height: '62px' }}>
        {/* Logo — black circle on white bg, perfectly visible */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <HairhubLogo variant="dark" />
        </a>

        {/* Desktop nav links — amber color on white */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <a key={l.href} href={l.href}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 700, color: '#ffa700', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ffa700'; e.currentTarget.style.color = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffa700'; }}>
              {l.label}
            </a>
          ))}
        </div>

        {/* 2 CTA buttons: amber + black */}
        <div className="hidden lg:flex items-center gap-2">
          <a href={`tel:${SITE.phone}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 18px', borderRadius: '50px', background: '#ffa700', color: '#000', fontSize: '12px', fontWeight: 700, textDecoration: 'none', boxShadow: '0 2px 12px rgba(255,167,0,0.35)' }}>
            📞 {SITE.phone}
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            style={{ padding: '10px 18px', borderRadius: '50px', background: '#000', color: '#ffa700', fontSize: '12px', fontWeight: 700, textDecoration: 'none' }}>
            💬 Book Now
          </a>
        </div>

        {/* Mobile burger — amber on white */}
        <button onClick={() => setOpen(!open)} className="lg:hidden" style={{ display: 'flex', flexDirection: 'column', gap: '5px', padding: '8px', background: 'none', border: 'none', cursor: 'pointer' }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              width: '24px', height: '2.5px', borderRadius: '2px', background: '#ffa700', transition: 'all 0.3s',
              transform: open ? (i === 0 ? 'rotate(45deg) translate(5px,5px)' : i === 1 ? 'scaleX(0)' : 'rotate(-45deg) translate(5px,-5px)') : 'none',
              display: 'block',
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            style={{ background: '#000', padding: '16px 24px 24px', borderTop: '2px solid #ffa700' }}>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{ display: 'block', padding: '13px 0', fontSize: '14px', fontWeight: 700, color: '#ffa700', borderBottom: '1px solid rgba(255,167,0,0.15)', textDecoration: 'none' }}>
                {l.label}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <a href={`tel:${SITE.phone}`}
                style={{ flex: 1, textAlign: 'center', padding: '12px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                📞 Call
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, textAlign: 'center', padding: '12px', borderRadius: '50px', background: '#fff', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                💬 WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ─── TYPEWRITER HOOK ────────────────────────────────────────── */
function useTypewriter(texts, speed = 80, pause = 2200) {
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

/* ─── HERO ───────────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const typeTexts = ['Get Permanent Hair', 'Restore Your Confidence', 'Transform Your Look', 'Regrow Natural Hair'];
  const typed = useTypewriter(typeTexts);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden" style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', background: '#000' }}>
      {/* Video bg */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
        <iframe
          src={`https://www.youtube.com/embed/${SITE.videoId}?autoplay=1&mute=1&loop=1&playlist=${SITE.videoId}&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0`}
          className="absolute border-none pointer-events-none"
          style={{ top: '50%', left: '50%', width: '100vw', height: '56.25vw', minHeight: '100%', minWidth: '177.78vh', transform: 'translate(-50%,-50%)' }}
          allow="autoplay; encrypted-media" title="HairHub Hair Transplant Islamabad"
        />
      </div>
      {/* Overlay — exact gradient specified */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(rgb(0 0 0 / 33%) 0%, rgb(0 0 0 / 65%) 60%, rgb(0 0 0 / 56%) 100%)', zIndex: 1 }} />

      <motion.div style={{ y, opacity }} className="relative w-full" style={{ position: 'relative', zIndex: 2, maxWidth: '1280px', margin: '0 auto', padding: '60px clamp(20px,5vw,64px) 60px' }}>
        <div style={{ maxWidth: '680px' }}>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: '50px', background: 'rgba(255,167,0,0.14)', border: '1px solid rgba(255,167,0,0.4)', marginBottom: '24px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffa700', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#ffa700', fontWeight: 800 }}>IPC/AMR Certified Clinic — Islamabad</span>
          </motion.div>

          {/* Typewriter heading */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(30px,5.5vw,56px)', fontWeight: 700, color: '#fff', lineHeight: 1.12, marginBottom: '10px' }}>
              <span style={{ color: '#ffa700', borderRight: '3px solid #ffa700', paddingRight: '4px', animation: 'cursorBlink 0.8s step-end infinite' }}>
                {typed}
              </span>
            </h1>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(18px,3vw,30px)', fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: '20px' }}>
              by <span style={{ color: '#ffa700' }}>IPC/AMR Diploma Holder</span> Farrukh Nosheen
            </h2>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            style={{ color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(14px,1.6vw,16px)', lineHeight: 1.75, marginBottom: '32px', maxWidth: '540px', fontWeight: 500, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Trusted by 15,000+ patients across Pakistan. World-class Micro FUE, FUE, FUT, PRP & Exosome treatments at HairHub — where your safety and results come first.
          </motion.p>

          {/* CTA Buttons ONLY — no text links */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '40px' }}>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              style={{ padding: '15px 36px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '14px', textDecoration: 'none', boxShadow: '0 4px 24px rgba(255,167,0,0.35)', transition: 'all .2s' }}>
              💬 Book Free Consultation
            </a>
            <a href={`tel:${SITE.phone}`}
              style={{ padding: '15px 36px', borderRadius: '50px', border: '2px solid rgba(255,255,255,0.35)', color: '#fff', fontWeight: 600, fontSize: '14px', textDecoration: 'none', transition: 'all .2s' }}>
              📞 Call Now
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {SITE.stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 + i * 0.12 }}>
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', fontWeight: 700, color: '#ffa700' }}>{s.value}</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.42)', letterSpacing: '1px' }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      <style>{`
        @keyframes cursorBlink { 0%,100% { border-color: transparent } 50% { border-color: #ffa700 } }
        @keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:.4 } }
      `}</style>
    </section>
  );
}

/* ─── COMPACT LEAD FORM (horizontal, below hero) ─────────────── */
function LeadForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '' });
  const [status, setStatus] = useState('idle');

  const serviceOptions = [
    'Micro FUE Hair Transplant', 'FUE Hair Transplant', 'FUT Hair Transplant',
    'PRP Treatment', 'PRGF Treatment', 'Beard Hair Transplant',
    'Eyebrow Transplant', 'Laser Hair Removal', 'Exosome Therapy',
    'Traditional Hair Transplant', 'Hair Loss Consultation',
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
      setStatus(res.ok ? 'success' : 'error');
    } catch { setStatus('error'); }
    setTimeout(() => setStatus('idle'), 4000);
  };

  const iStyle = {
    width: '100%', padding: '11px 14px', borderRadius: '10px',
    border: '2px solid rgba(0,0,0,0.15)', background: 'rgba(255,255,255,0.7)',
    color: '#000', fontSize: '13px', fontWeight: 600, outline: 'none', fontFamily: 'Poppins, sans-serif',
  };

  if (status === 'success') {
    return (
      <div style={{ background: '#ffa700', padding: '28px clamp(16px,5vw,64px)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center', padding: '20px 0' }}>
          <span style={{ fontSize: '36px' }}>✅</span>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#000', margin: '10px 0 6px', fontWeight: 800 }}>Consultation Booked!</h3>
          <p style={{ color: 'rgba(0,0,0,0.7)', fontSize: '13px', fontWeight: 600 }}>Farrukh Nosheen&apos;s team will WhatsApp you shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#ffa700', padding: '24px clamp(16px,5vw,64px)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Heading row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', color: '#000' }}>Free Consultation</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(16px,2vw,22px)', color: '#000', fontWeight: 800, marginTop: '2px' }}>
              Book Your Free Hair Transplant Consultation
            </h2>
          </div>
          <p style={{ color: 'rgba(0,0,0,0.65)', fontSize: '12px', fontWeight: 600 }}>⚡ Response within 2 hours via WhatsApp</p>
        </div>

        {/* Horizontal form */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, color: '#000', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Full Name *</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name" style={iStyle}
                onFocus={e => e.target.style.borderColor = '#000'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, color: '#000', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>WhatsApp *</label>
              <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                placeholder="+92 3XX XXXXXXX" style={iStyle}
                onFocus={e => e.target.style.borderColor = '#000'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, color: '#000', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Email</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com" style={iStyle}
                onFocus={e => e.target.style.borderColor = '#000'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, color: '#000', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Service Needed *</label>
              <select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                style={{ ...iStyle, cursor: 'pointer' }}
                onFocus={e => e.target.style.borderColor = '#000'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.15)'}>
                <option value="">Select Service...</option>
                {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <div style={{ height: '23px' }} />
              <button type="submit" disabled={status === 'sending'}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', background: '#000', color: '#ffa700', fontWeight: 800, fontSize: '13px', border: 'none', cursor: 'pointer', transition: 'all .2s', opacity: status === 'sending' ? 0.7 : 1, boxShadow: '0 4px 16px rgba(0,0,0,0.25)' }}>
                {status === 'sending' ? '⏳ Sending...' : '🚀 Book Free Consultation'}
              </button>
            </div>
          </div>
          {status === 'error' && <p style={{ color: '#7f0000', fontSize: '11px', fontWeight: 700, marginTop: '8px' }}>Something went wrong. Please WhatsApp us directly at {SITE.phone}.</p>}
        </form>
      </div>
    </div>
  );
}

/* ─── INTRO ──────────────────────────────────────────────────── */
function IntroSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="about" style={{ padding: '96px clamp(16px,5vw,64px)', background: '#fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '52px', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75 }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '12px' }}>About HairHub Islamabad</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4vw,42px)', fontWeight: 700, color: '#000', lineHeight: 1.2, marginBottom: '20px' }}>
            Pakistan&apos;s Most Trusted{' '}
            <span style={{ background: 'linear-gradient(135deg,#ffa700,#e09200)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Hair Transplant Clinic
            </span>
          </h2>
          <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.85, marginBottom: '16px' }}>
            HairHub is Islamabad&apos;s premier hair transplant clinic, founded by <strong>Farrukh Nosheen</strong> — a certified trichologist and <strong>IPC/AMR Diploma Holder</strong> with over 15 years of specialized experience. Located in Blue Area, Islamabad, we serve patients from across Pakistan.
          </p>
          <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.85, marginBottom: '16px' }}>
            Our specialties include{' '}
            <Link href="/services/micro-fue" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>Micro FUE</Link>,{' '}
            <Link href="/services/fue" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>FUE hair transplant</Link>,{' '}
            <Link href="/services/fut" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>FUT hair transplant</Link>,{' '}
            <Link href="/services/prp" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>PRP Treatment</Link>,{' '}
            <Link href="/services/beard" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>Beard Transplant</Link>,{' '}
            <Link href="/services/exosome" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>Exosome Therapy</Link>, and{' '}
            <Link href="/services/prgf" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>PRGF</Link>.
          </p>
          <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.85, marginBottom: '28px' }}>
            With a 98% graft survival rate and 15,000+ successful procedures, HairHub delivers permanent, natural-looking results. Every procedure follows IPC/AMR infection prevention standards — your safety is our priority.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              style={{ padding: '13px 28px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none', boxShadow: '0 4px 20px rgba(255,167,0,0.3)' }}>
              💬 Consult Farrukh Nosheen
            </a>
            <a href="#services"
              style={{ padding: '13px 28px', borderRadius: '50px', border: '2px solid #ffa700', color: '#ffa700', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>
              View Services →
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75, delay: 0.2 }}>
          <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', position: 'relative' }}>
            <Image src={IMAGES.team} alt="HairHub Clinic Team Islamabad - Hair Transplant Specialists led by Farrukh Nosheen" width={700} height={500} style={{ width: '100%', height: '460px', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(transparent,rgba(0,0,0,0.85))' }}>
              <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: 700, color: '#fff', margin: 0 }}>HairHub Team</p>
              <p style={{ fontSize: '11px', color: '#ffa700', margin: '3px 0 0' }}>Led by Farrukh Nosheen — IPC/AMR Diploma Holder</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── BEFORE / AFTER ─────────────────────────────────────────── */
function BeforeAfterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} id="results" style={{ padding: '96px clamp(16px,5vw,64px)', background: 'linear-gradient(180deg,#050300 0%,#0a0500 100%)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Real Patient Results</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,42px)', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
            Before &amp; After <span style={{ color: '#ffa700' }}>Transformations</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', maxWidth: '480px', margin: '0 auto' }}>
            Real hair transplant results by Farrukh Nosheen at{' '}
            <a href="/" style={{ color: '#ffa700', textDecoration: 'underline' }}>HairHub Islamabad</a>.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '14px' }}>
          {IMAGES.ba.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.06 }}
              style={{ borderRadius: '16px', overflow: 'hidden', border: '2px solid rgba(255,167,0,0.15)', position: 'relative' }}
              className="group cursor-pointer">
              <div style={{ height: '210px', overflow: 'hidden', position: 'relative' }}>
                <Image src={img} alt={`Before After Hair Transplant Islamabad Pakistan HairHub Result ${i + 1}`} fill style={{ objectFit: 'cover', transition: 'transform 0.5s' }}
                  sizes="(max-width:768px) 50vw, 20vw" className="group-hover:scale-105" />
              </div>
              <div style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '10px', color: '#ffa700', fontWeight: 600 }}>Patient #{i + 1}</span>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" style={{ fontSize: '9px', fontWeight: 700, color: '#ffa700', textDecoration: 'none' }}>Get Result →</a>
              </div>
            </motion.div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '15px 36px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '14px', textDecoration: 'none', boxShadow: '0 4px 24px rgba(255,167,0,0.35)' }}>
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
    <section ref={ref} id="services" style={{ padding: '96px clamp(16px,5vw,64px)', background: '#f5f5f5' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Our Treatments</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,42px)', fontWeight: 700, color: '#000', marginBottom: '10px' }}>
            Hair Transplant Services in <span style={{ color: '#ffa700' }}>Islamabad</span>
          </h2>
          <p style={{ color: '#666', fontSize: '13px', maxWidth: '520px', margin: '0 auto' }}>
            Advanced hair transplant procedures by IPC/AMR certified trichologist Farrukh Nosheen at{' '}
            <a href="/" style={{ color: '#ffa700', textDecoration: 'underline' }}>HairHub Pakistan</a>.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '18px' }}>
          {SERVICES.map((svc, i) => (
            <motion.div key={svc.id} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.06 }}>
              <Link href={`/services/${svc.id}`} style={{ display: 'block', borderRadius: '18px', overflow: 'hidden', background: '#fff', border: '2px solid transparent', textDecoration: 'none', transition: 'all 0.3s', boxShadow: '0 3px 16px rgba(0,0,0,0.05)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-7px)'; e.currentTarget.style.borderColor = '#ffa700'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(255,167,0,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.boxShadow = '0 3px 16px rgba(0,0,0,0.05)'; }}>
                <div style={{ height: '170px', overflow: 'hidden', position: 'relative' }}>
                  <Image src={svc.img} alt={`${svc.title} in Islamabad Pakistan by Farrukh Nosheen at HairHub`} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 100vw, 25vw" />
                  <div style={{ position: 'absolute', top: '12px', left: '12px', width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,167,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{svc.icon}</div>
                </div>
                <div style={{ padding: '16px 18px 20px' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '15px', fontWeight: 700, color: '#000', marginBottom: '6px' }}>{svc.title}</h3>
                  <p style={{ fontSize: '12px', color: '#666', lineHeight: 1.6, marginBottom: '10px' }}>{svc.short}</p>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#ffa700' }}>Learn More →</span>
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
    <section ref={ref} style={{ padding: '80px clamp(16px,5vw,64px)', background: '#000' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Treatment Areas</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px,4vw,38px)', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            Which Area Needs <span style={{ color: '#ffa700' }}>Restored?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>Get personalized pricing from Farrukh Nosheen via WhatsApp.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 6px', minWidth: '520px' }}>
            <thead>
              <tr>{['', 'Area', 'Description', ''].map((h, i) => (
                <th key={i} style={{ textAlign: 'left', padding: '8px 14px', fontSize: '10px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#ffa700', borderBottom: '1px solid rgba(255,167,0,0.15)' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {TREATMENT_AREAS.map((t, i) => (
                <motion.tr key={i} initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.07 }}>
                  <td style={{ padding: '13px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px 0 0 8px', fontSize: '22px' }}>{t.icon}</td>
                  <td style={{ padding: '13px 14px', background: 'rgba(255,255,255,0.04)', color: '#fff', fontWeight: 600, fontSize: '14px' }}>{t.area}</td>
                  <td style={{ padding: '13px 14px', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>{t.desc}</td>
                  <td style={{ padding: '13px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: '0 8px 8px 0' }}>
                    <a href={`${SITE.whatsapp}?text=Hi%20HairHub!%20I%20need%20${encodeURIComponent(t.area)}%20treatment.%20Please%20share%20pricing.`}
                      target="_blank" rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', padding: '9px 18px', borderRadius: '50px', background: '#ffa700', color: '#000', fontSize: '11px', fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>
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

/* ─── WHY CHOOSE (no image) ──────────────────────────────────── */
function WhyChooseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const items = [
    { t: 'IPC/AMR Certified', d: 'International infection prevention & antimicrobial resistance certification ensures your safety.', ic: '🛡️' },
    { t: '15+ Years Experience', d: '15,000+ successful procedures by Pakistan\'s leading certified trichologist.', ic: '🏆' },
    { t: 'Latest Technology', d: 'Micro FUE instruments, advanced graft preservation, FDA-approved lasers.', ic: '🔬' },
    { t: '98% Success Rate', d: 'Industry-leading graft survival backed by precision technique.', ic: '📊' },
    { t: 'Both Genders', d: 'Specialized for men and women — scalp, beard, eyebrow, edge restoration.', ic: '👥' },
    { t: 'Lifetime WhatsApp Support', d: 'Dedicated care group with Farrukh Nosheen for ongoing progress tracking.', ic: '💬' },
  ];
  return (
    <section ref={ref} style={{ padding: '96px clamp(16px,5vw,64px)', background: '#fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Why HairHub?</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,42px)', fontWeight: 700, color: '#000' }}>
            Why Choose <span style={{ color: '#ffa700' }}>HairHub</span> Islamabad
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '20px' }}>
          {items.map((w, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.09 }}
              style={{ padding: '28px', borderRadius: '18px', background: '#f8f8f8', border: '1px solid #eee', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffa700'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(255,167,0,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#eee'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ fontSize: '30px', marginBottom: '12px' }}>{w.ic}</div>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '17px', fontWeight: 700, color: '#000', marginBottom: '8px' }}>{w.t}</h3>
              <p style={{ fontSize: '12px', color: '#666', lineHeight: 1.7 }}>{w.d}</p>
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
    <section ref={ref} style={{ padding: '96px clamp(16px,5vw,64px)', background: '#f5f5f5' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Patient Video Results</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,42px)', fontWeight: 700, color: '#000', marginBottom: '10px' }}>
            Real <span style={{ color: '#ffa700' }}>Hair Transplant Results</span>
          </h2>
          <p style={{ color: '#666', fontSize: '13px', maxWidth: '480px', margin: '0 auto' }}>
            Watch real patients share their{' '}
            <a href="/" style={{ color: '#ffa700', textDecoration: 'underline' }}>hair transplant Pakistan</a>{' '}
            journey at HairHub by Farrukh Nosheen.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '16px' }}>
          {RESULT_VIDEOS.map((v, i) => (
            <motion.div key={v.id} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: i * 0.1 }}
              style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid #e5e5e5', background: '#000', aspectRatio: '9/16', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffa700'; e.currentTarget.style.transform = 'scale(1.02)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <iframe
                src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1&playsinline=1`}
                title={v.title} className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </motion.div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '36px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer"
            style={{ padding: '12px 24px', borderRadius: '50px', background: '#FF0000', color: '#fff', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
            ▶ More on YouTube
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            style={{ padding: '12px 24px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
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
    <section ref={ref} style={{ padding: '96px clamp(16px,5vw,64px)', background: '#fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px', marginBottom: '36px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '8px' }}>Google Reviews</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px,4vw,38px)', fontWeight: 700, color: '#000', marginBottom: '8px' }}>Patient <span style={{ color: '#ffa700' }}>Testimonials</span></h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', fontWeight: 700, color: '#ffa700' }}>4.9</span>
              <span style={{ color: '#ffa700' }}>★★★★★</span>
              <span style={{ fontSize: '12px', color: '#888' }}>on Google Maps</span>
            </div>
          </div>
          <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" style={{ fontSize: '12px', fontWeight: 600, color: '#ffa700', textDecoration: 'underline' }}>See All Reviews →</a>
        </div>
        <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '12px', scrollSnapType: 'x mandatory' }}>
          {REVIEWS.map((rv, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.05 }}
              style={{ minWidth: '280px', maxWidth: '320px', padding: '22px', borderRadius: '18px', background: '#f8f8f8', border: '1px solid #eee', flexShrink: 0, scrollSnapAlign: 'start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#ffa700', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '15px', color: '#000' }}>{rv.name[0]}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#000' }}>{rv.name}</div>
                  <div style={{ fontSize: '10px', color: '#aaa' }}>{rv.date} • ✓ Google Verified</div>
                </div>
              </div>
              <div style={{ color: '#ffa700', fontSize: '12px', marginBottom: '8px' }}>★★★★★</div>
              <p style={{ fontSize: '12px', color: '#666', lineHeight: 1.7 }}>{rv.text}</p>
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
    <section ref={ref} style={{ padding: '96px clamp(16px,5vw,64px)', background: '#f5f5f5' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>FAQ</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,40px)', fontWeight: 700, color: '#000' }}>
            Hair Transplant <span style={{ color: '#ffa700' }}>Questions</span>
          </h2>
        </div>
        {FAQS.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.04 }}
            style={{ marginBottom: '8px', borderRadius: '14px', overflow: 'hidden', background: '#fff', border: `2px solid ${open === i ? '#ffa700' : '#eee'}`, transition: 'all 0.3s' }}>
            <button onClick={() => setOpen(open === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#000', paddingRight: '16px' }}>{f.q}</span>
              <span style={{ width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0, background: open === i ? '#ffa700' : '#f0f0f0', color: open === i ? '#000' : '#000', transform: open === i ? 'rotate(45deg)' : 'none', transition: 'all 0.3s' }}>+</span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <p style={{ padding: '0 22px 18px', fontSize: '13px', color: '#666', lineHeight: 1.8 }}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA — team image bg, dark overlay ─────────────────────── */
function CtaBanner() {
  return (
    <section style={{ position: 'relative', padding: '96px clamp(16px,5vw,64px)', textAlign: 'center', overflow: 'hidden' }}>
      {/* Team image background */}
      <Image src={IMAGES.team} alt="HairHub Team" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} />
      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,40px)', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>
          Ready to <span style={{ color: '#ffa700' }}>Transform?</span>
        </motion.h2>
        <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: '14px', marginBottom: '28px', maxWidth: '440px', margin: '0 auto 28px' }}>
          Free consultation with IPC/AMR certified trichologist Farrukh Nosheen at <strong style={{ color: '#fff' }}>HairHub Islamabad</strong>.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            style={{ padding: '15px 36px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '14px', textDecoration: 'none', boxShadow: '0 4px 24px rgba(255,167,0,0.4)' }}>
            💬 WhatsApp Now
          </a>
          <a href={`tel:${SITE.phone}`}
            style={{ padding: '15px 36px', borderRadius: '50px', border: '2px solid #fff', color: '#fff', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>
            📞 Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────── */
function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section ref={ref} id="contact" style={{ padding: '96px clamp(16px,5vw,64px)', background: '#fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#ffa700', display: 'block', marginBottom: '10px' }}>Contact</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px,4.5vw,42px)', fontWeight: 700, color: '#000' }}>
            Visit <span style={{ color: '#ffa700' }}>HairHub</span> Islamabad
          </h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '32px' }}>
          <div>
            {[
              { ic: '📍', t: 'Clinic Address', tx: SITE.address, lk: SITE.mapLink },
              { ic: '💬', t: 'WhatsApp (Preferred)', tx: '+92 325 5290000', lk: SITE.whatsapp },
              { ic: '📞', t: 'Call Us', tx: '+92 306 5111137', lk: `tel:${SITE.phone2}` },
              { ic: '✉️', t: 'Email', tx: SITE.email, lk: `mailto:${SITE.email}` },
              { ic: '🕐', t: 'Hours', tx: 'Monday – Saturday: 10:00 AM – 8:00 PM' },
            ].map((c, i) => (
              <a key={i} href={c.lk || '#'} target={c.lk?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                style={{ display: 'flex', gap: '12px', marginBottom: '12px', padding: '14px', borderRadius: '14px', background: '#f8f8f8', border: '1px solid #eee', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#ffa700'} onMouseLeave={e => e.currentTarget.style.borderColor = '#eee'}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,167,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{c.ic}</div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: '#ffa700', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '3px' }}>{c.t}</div>
                  <div style={{ fontSize: '13px', color: '#000', lineHeight: 1.5 }}>{c.tx}</div>
                </div>
              </a>
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              {[{ l: 'Facebook', u: SITE.social.facebook, c: '#1877F2' }, { l: 'Instagram', u: SITE.social.instagram, c: '#E4405F' }, { l: 'YouTube', u: SITE.social.youtube, c: '#FF0000' }, { l: 'LinkedIn', u: SITE.social.linkedin, c: '#0A66C2' }].map((s, i) => (
                <a key={i} href={s.u} target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, padding: '10px 4px', borderRadius: '10px', background: s.c, color: '#fff', fontSize: '11px', fontWeight: 600, textAlign: 'center', textDecoration: 'none' }}>
                  {s.l}
                </a>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', minHeight: '370px' }}>
            <iframe src={SITE.mapEmbed} style={{ width: '100%', height: '100%', minHeight: '370px', border: 'none' }} loading="lazy" title="HairHub Islamabad Location Map" allowFullScreen />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── SHARED FOOTER ──────────────────────────────────────────── */
export function SharedFooter() {
  return (
    <footer style={{ background: '#ffa700' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px clamp(16px,5vw,64px) 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '40px', marginBottom: '48px' }}>

          {/* Brand column — B&W logo, no social icons, 6-7 line description */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ marginBottom: '18px', padding: '12px 16px', background: '#000', borderRadius: '12px', display: 'inline-block' }}>
              <HairhubLogo variant="bw" />
            </div>
            <p style={{ color: '#000', fontSize: '13px', lineHeight: 1.85, fontWeight: 600 }}>
              <strong>HairHub</strong> is Islamabad&apos;s most trusted{' '}
              <Link href="/services/fue" style={{ color: '#000', fontWeight: 800, textDecoration: 'underline' }}>hair transplant clinic</Link>,
              founded by <strong>Farrukh Nosheen</strong> — a certified trichologist and <strong>IPC/AMR Diploma Holder</strong> with 15+ years of specialized experience.
              Located in Blue Area, Islamabad, we have successfully performed over 15,000 hair restoration procedures for patients across Pakistan and internationally,
              with a 98% graft survival rate. Our treatments include <Link href="/services/micro-fue" style={{ color: '#000', fontWeight: 800, textDecoration: 'underline' }}>Micro FUE</Link>,{' '}
              <Link href="/services/fue" style={{ color: '#000', fontWeight: 800, textDecoration: 'underline' }}>FUE</Link>,{' '}
              <Link href="/services/fut" style={{ color: '#000', fontWeight: 800, textDecoration: 'underline' }}>FUT Hair Transplant</Link>, PRP, Exosome Therapy, and PRGF.
              Every procedure follows strict IPC/AMR international infection prevention standards — your safety and confidence are our top priority.
            </p>
          </div>

          {/* Treatments */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#000', marginBottom: '18px' }}>Treatments</h4>
            {SERVICES.map(s => (
              <Link key={s.id} href={`/services/${s.id}`}
                style={{ display: 'block', color: '#000', fontSize: '13px', marginBottom: '10px', textDecoration: 'none', fontWeight: 700 }}
                onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}>
                {s.title}
              </Link>
            ))}
          </div>

          {/* SEO links */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#000', marginBottom: '18px' }}>Quick Links</h4>
            {[
              { l: 'Hair Transplant Islamabad', h: '/services/fue' },
              { l: 'FUE Hair Transplant Pakistan', h: '/services/fue' },
              { l: 'Micro FUE Islamabad', h: '/services/micro-fue' },
              { l: 'FUT Hair Transplant', h: '/services/fut' },
              { l: 'PRP Treatment Islamabad', h: '/services/prp' },
              { l: 'Beard Hair Transplant', h: '/services/beard' },
              { l: 'Exosome Therapy Islamabad', h: '/services/exosome' },
              { l: 'About Farrukh Nosheen', h: '/#about' },
              { l: 'Before & After Results', h: '/#results' },
              { l: 'Contact HairHub', h: '/#contact' },
            ].map(({ l, h }) => (
              <Link key={l} href={h}
                style={{ display: 'block', color: '#000', fontSize: '13px', marginBottom: '10px', textDecoration: 'none', fontWeight: 700 }}
                onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}>
                {l}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#000', marginBottom: '18px' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ color: '#000', fontSize: '13px', lineHeight: 1.6, fontWeight: 700 }}>
                📍 {SITE.address}
              </p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                style={{ color: '#000', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
                💬 WhatsApp: +923255290000
              </a>
              <a href={`tel:${SITE.phone2}`}
                style={{ color: '#000', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
                📞 Call: +923065111137
              </a>
              <a href={`mailto:${SITE.email}`}
                style={{ color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
                ✉️ {SITE.email}
              </a>
              <p style={{ color: '#000', fontSize: '13px', fontWeight: 700 }}>🕐 Mon–Sat: 10:00 AM – 8:00 PM</p>
              <p style={{ color: '#000', fontSize: '13px', fontWeight: 700 }}>⭐ Google Rating: 4.9/5 (57 Reviews)</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '2px solid rgba(0,0,0,0.2)', paddingTop: '20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <p style={{ color: '#000', fontSize: '12px', fontWeight: 700 }}>
            © 2026 HairHub by Farrukh Nosheen. All Rights Reserved.{' '}
            <Link href="/services/fue" style={{ color: '#000', textDecoration: 'underline', fontWeight: 800 }}>Hair Transplant Islamabad</Link>
            {' · '}
            <Link href="/" style={{ color: '#000', textDecoration: 'underline', fontWeight: 800 }}>Hair Transplant Pakistan</Link>
          </p>
          <p style={{ color: '#000', fontSize: '12px', fontWeight: 700 }}>
            Website Created by{' '}
            <a href="https://isloomarketing.pk" target="_blank" rel="noopener noreferrer"
              style={{ color: '#000', fontWeight: 800, textDecoration: 'underline' }}>
              Mr Isloo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── FLOATING BUTTONS ───────────────────────────────────────── */
function FloatingButtons() {
  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999, display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <a href={`tel:${SITE.phone}`}
        style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
        📞
      </a>
      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
        style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 16px rgba(37,211,102,0.45)', animation: 'waFloat 2s ease-in-out infinite' }}>
        💬
      </a>
      <style>{`@keyframes waFloat { 0%,100%{box-shadow:0 4px 16px rgba(37,211,102,.45)} 50%{box-shadow:0 6px 28px rgba(37,211,102,.65),0 0 0 8px rgba(37,211,102,.1)} }`}</style>
    </div>
  );
}

/* ─── MAIN PAGE ──────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div style={{ fontFamily: 'Poppins, sans-serif' }}>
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
    </div>
  );
}
