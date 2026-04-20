'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE, IMAGES, FAQS } from '../../../data/siteData';
import { SharedFooter } from '../../page';
import { useState } from 'react';

function HairhubLogo({ variant = 'dark' }) {
  const circleFill = variant === 'bw' ? '#fff' : '#000';
  const strandStroke = variant === 'bw' ? '#000' : '#fff';
  const accentStroke = variant === 'bw' ? '#555' : '#ffa700';
  const hairColor = variant === 'bw' ? '#000' : '#ffa700';
  const hubColor = variant === 'light' ? '#fff' : '#000';
  return (
    <svg width="140" height="38" viewBox="0 0 140 38" fill="none" xmlns="http://www.w3.org/2000/svg">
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

function ServiceNav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: '/', label: 'Home' },
    { href: '/#services', label: 'Services' },
    { href: '/#about', label: 'About' },
    { href: '/#results', label: 'Results' },
    { href: '/#contact', label: 'Contact' },
  ];
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 999, backgroundColor: '#fff', boxShadow: '0 2px 16px rgba(0,0,0,0.10)', borderBottom: '3px solid #ffa700' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '62px', padding: '0 clamp(16px,4vw,40px)' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <HairhubLogo variant="dark" />
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href}
              style={{ padding: '8px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: 700, color: '#ffa700', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#ffa700'; e.currentTarget.style.color = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffa700'; }}>
              {l.label}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <a href={`tel:${SITE.phone}`}
            style={{ padding: '9px 16px', borderRadius: '50px', background: '#ffa700', color: '#000', fontSize: '12px', fontWeight: 800, textDecoration: 'none', boxShadow: '0 2px 10px rgba(255,167,0,0.3)' }}>
            📞 Call
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
            style={{ padding: '9px 16px', borderRadius: '50px', background: '#000', color: '#ffa700', fontSize: '12px', fontWeight: 800, textDecoration: 'none' }}>
            💬 Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}

export default function ServicePageClient({ service, allServices }) {
  const [faqOpen, setFaqOpen] = useState(null);

  const svcSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: `${service.title} in Islamabad, Pakistan`,
    description: service.content.intro,
    procedureType: 'SurgicalProcedure',
    followup: 'WhatsApp care group with Farrukh Nosheen',
    preparation: 'Free consultation with IPC/AMR certified trichologist Farrukh Nosheen',
    howPerformed: service.content.p2,
    performer: { '@type': 'Person', name: 'Farrukh Nosheen', jobTitle: 'IPC/AMR Diploma Holder, Certified Trichologist' },
    location: { '@type': 'MedicalBusiness', name: 'HairHub', address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' } },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Hair Transplant Islamabad – HairHub', item: 'https://hairhub.com.pk' },
      { '@type': 'ListItem', position: 2, name: service.title, item: `https://hairhub.com.pk/services/${service.id}` },
    ],
  };

  return (
    <div style={{ fontFamily: 'Poppins, sans-serif' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(svcSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ServiceNav />

      {/* Hero */}
      <section style={{ position: 'relative', minHeight: '360px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <Image src={service.img} alt={`${service.title} in Islamabad Pakistan by IPC/AMR Diploma Holder Farrukh Nosheen at HairHub`}
          fill style={{ objectFit: 'cover' }} priority />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(16px,5vw,64px) 40px', width: '100%' }}>
          {/* Breadcrumb */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
            <Link href="/" style={{ color: '#ffa700', textDecoration: 'none', fontWeight: 600 }}>Hair Transplant Islamabad</Link>
            <span>/</span>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>{service.title}</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px,4.5vw,44px)', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            {service.title} <span style={{ color: '#ffa700' }}>in Islamabad</span>
          </motion.h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>
            By IPC/AMR Diploma Holder{' '}
            <Link href="/#about" style={{ color: '#ffa700', textDecoration: 'underline' }}>Farrukh Nosheen</Link>{' '}
            at <Link href="/" style={{ color: '#ffa700', textDecoration: 'underline' }}>HairHub Islamabad</Link>
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '80px clamp(16px,5vw,64px)', background: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '48px' }}>
          {/* Main */}
          <div style={{ maxWidth: '680px' }}>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <p style={{ color: '#444', fontSize: '15px', lineHeight: 1.85, marginBottom: '18px' }}>{service.content.intro}</p>
              <p style={{ color: '#444', fontSize: '15px', lineHeight: 1.85, marginBottom: '18px' }}>{service.content.p2}</p>
              <p style={{ color: '#444', fontSize: '15px', lineHeight: 1.85, marginBottom: '28px' }}>{service.content.p3}</p>

              {/* SEO internal link block — in paragraph, not heading */}
              <div style={{ padding: '18px 20px', borderRadius: '14px', background: 'rgba(255,167,0,0.06)', border: '1px solid rgba(255,167,0,0.2)', marginBottom: '28px' }}>
                <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.75 }}>
                  Looking for the best{' '}
                  <Link href="/services/fue" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>FUE hair transplant in Islamabad</Link>?
                  Or considering{' '}
                  <Link href="/services/micro-fue" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>Micro FUE in Pakistan</Link>?
                  HairHub by Farrukh Nosheen offers all advanced{' '}
                  <Link href="/" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>hair transplant Islamabad</Link>{' '}
                  and{' '}
                  <Link href="/" style={{ color: '#ffa700', fontWeight: 600, textDecoration: 'underline' }}>hair transplant Pakistan</Link>{' '}
                  treatments under one roof.
                </p>
              </div>

              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', fontWeight: 700, color: '#000', marginBottom: '16px' }}>
                Key Benefits of {service.title}
              </h3>
              <div style={{ marginBottom: '28px' }}>
                {service.content.benefits.map((b, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255,167,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#ffa700', flexShrink: 0 }}>✓</div>
                    <span style={{ fontSize: '13px', color: '#444' }}>{b}</span>
                  </motion.div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '36px' }}>
                <a href={`${SITE.whatsapp}?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(service.title)}%20at%20HairHub%20Islamabad.%20Please%20share%20details.`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ padding: '13px 28px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none', boxShadow: '0 4px 20px rgba(255,167,0,0.3)' }}>
                  💬 Ask About This Treatment
                </a>
                <a href={`tel:${SITE.phone}`}
                  style={{ padding: '13px 28px', borderRadius: '50px', border: '2px solid #ffa700', color: '#ffa700', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>
                  📞 Call Now
                </a>
              </div>

              {/* Related links */}
              <div style={{ padding: '18px 20px', borderRadius: '14px', background: '#f8f8f8', border: '1px solid #eee', marginBottom: '28px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#ffa700', marginBottom: '12px' }}>More Treatments at HairHub</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  {allServices.filter(s => s.id !== service.id).map(s => (
                    <Link key={s.id} href={`/services/${s.id}`}
                      style={{ padding: '6px 14px', borderRadius: '50px', background: '#fff', border: '1px solid #ddd', fontSize: '11px', color: '#444', textDecoration: 'none', fontWeight: 500 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffa700'; e.currentTarget.style.color = '#ffa700'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#ddd'; e.currentTarget.style.color = '#444'; }}>
                      {s.icon} {s.title}
                    </Link>
                  ))}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                  <Link href="/" style={{ fontSize: '12px', fontWeight: 600, color: '#ffa700', textDecoration: 'underline' }}>← Hair Transplant Islamabad</Link>
                  <Link href="/#results" style={{ fontSize: '12px', fontWeight: 600, color: '#ffa700', textDecoration: 'underline' }}>Before &amp; After Results</Link>
                  <Link href="/#contact" style={{ fontSize: '12px', fontWeight: 600, color: '#ffa700', textDecoration: 'underline' }}>Contact HairHub</Link>
                </div>
              </div>

              {/* FAQ */}
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', fontWeight: 700, color: '#000', marginBottom: '16px' }}>Common Questions</h3>
              {FAQS.slice(0, 5).map((f, i) => (
                <div key={i}
                  style={{ marginBottom: '8px', borderRadius: '12px', overflow: 'hidden', background: '#fff', border: `2px solid ${faqOpen === i ? '#ffa700' : '#eee'}`, transition: 'all 0.3s' }}>
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#000', paddingRight: '14px' }}>{f.q}</span>
                    <span style={{ width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', flexShrink: 0, background: faqOpen === i ? '#ffa700' : '#f0f0f0', transform: faqOpen === i ? 'rotate(45deg)' : 'none', transition: 'all 0.3s' }}>+</span>
                  </button>
                  {faqOpen === i && <p style={{ padding: '0 20px 16px', fontSize: '13px', color: '#666', lineHeight: 1.8 }}>{f.a}</p>}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Sticky specialist card */}
            <div style={{ padding: '24px', borderRadius: '18px', background: '#fff', border: '1px solid #eee', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: '18px', position: 'sticky', top: '80px' }}>
              <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '16px', fontWeight: 700, color: '#000', marginBottom: '14px' }}>Your Specialist</h4>
              <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
                <Image src={IMAGES.team} alt="HairHub Clinic Team Islamabad — Farrukh Nosheen IPC AMR Certified" width={400} height={260} style={{ width: '100%', height: '180px', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
              </div>
              <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '15px', fontWeight: 700, color: '#000', marginBottom: '2px' }}>Farrukh Nosheen</p>
              <p style={{ fontSize: '11px', fontWeight: 600, color: '#ffa700', marginBottom: '2px' }}>IPC/AMR Diploma Holder</p>
              <p style={{ fontSize: '11px', color: '#888', marginBottom: '16px' }}>Certified Trichologist • 15+ Yrs • 15,000+ Procedures</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
                style={{ display: 'block', textAlign: 'center', padding: '13px', borderRadius: '12px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none', boxShadow: '0 4px 16px rgba(255,167,0,0.3)', marginBottom: '8px' }}>
                💬 Consult Now
              </a>
              <a href={`tel:${SITE.phone}`}
                style={{ display: 'block', textAlign: 'center', padding: '12px', borderRadius: '12px', border: '2px solid #ffa700', color: '#ffa700', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>
                📞 Call: {SITE.phone}
              </a>
            </div>

            {/* All services */}
            <div style={{ padding: '24px', borderRadius: '18px', background: '#000' }}>
              <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>All Services</h4>
              {allServices.map(s => (
                <Link key={s.id} href={`/services/${s.id}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '12px', textDecoration: 'none', transition: 'color 0.2s', color: s.id === service.id ? '#ffa700' : 'rgba(255,255,255,0.5)', fontWeight: s.id === service.id ? 600 : 400 }}>
                  <span>{s.icon}</span> {s.title}
                  {s.id === service.id && <span style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#ffa700' }} />}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA with team image overlay */}
      <section style={{ position: 'relative', padding: '80px clamp(16px,5vw,64px)', textAlign: 'center', overflow: 'hidden' }}>
        <Image src={IMAGES.team} alt="HairHub Team" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '580px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(22px,3.5vw,34px)', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
            Ready to Get Your <span style={{ color: '#ffa700' }}>Hair Transplant in Islamabad?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.58)', fontSize: '13px', marginBottom: '24px' }}>
            Free consultation with certified trichologist Farrukh Nosheen at HairHub.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
              style={{ padding: '14px 32px', borderRadius: '50px', background: '#ffa700', color: '#000', fontWeight: 700, fontSize: '13px', textDecoration: 'none' }}>
              💬 WhatsApp Now
            </a>
            <a href={`tel:${SITE.phone}`}
              style={{ padding: '14px 32px', borderRadius: '50px', border: '2px solid #fff', color: '#fff', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>
              📞 Call Now
            </a>
          </div>
        </div>
      </section>

      <SharedFooter />

      {/* Floating */}
      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <a href={`tel:${SITE.phone}`}
          style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
          📞
        </a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer"
          style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 16px rgba(37,211,102,0.45)' }}>
          💬
        </a>
      </div>
    </div>
  );
}
