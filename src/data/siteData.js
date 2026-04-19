export const SITE = {
  name: 'HairHub',
  tagline: 'Best Hair Transplant Clinic in Islamabad, Pakistan',
  owner: 'Farrukh Nosheen',
  title: 'IPC/AMR Diploma Holder & Certified Trichologist',
  phone: '+923255290000',
  phone2: '+923065111137',
  whatsapp: 'https://wa.me/923255290000',
  email: 'Consultant@hairhub.com.pk',
  address: 'Office No 7 & 8, 1st Floor, Hill View Plaza, Block G, Jinnah Ave, Blue Area, Islamabad',
  mapLink: 'https://maps.app.goo.gl/2FctCkZdwcujYdJT6',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.8!2d73.066408!3d33.7147938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190373a71f2d17%3A0xb0c5ae9246bb60de!2sHairhub!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk',
  videoId: '0UEDJgUoMBc',
  social: {
    facebook: 'https://www.facebook.com/HairHub.ISB/',
    instagram: 'https://www.instagram.com/hairhub.isb/',
    linkedin: 'https://www.linkedin.com/in/farrukh-nosheen-70b06b61/',
    youtube: 'https://www.youtube.com/@HairHub-isb',
  },
  stats: [
    { value: '15,000+', label: 'Procedures' },
    { value: '15+', label: 'Years' },
    { value: '98%', label: 'Success Rate' },
    { value: '4.9★', label: 'Google Rating' },
  ],
};

export const IMAGES = {
  logo: '/images/hairhub_Logo.png',
  ownerPhoto: '/images/Farrukh_Nosheen_-_certified_trichologist.webp',
  cert: '/images/Farrukh_Nosheen_IPCAMR_Diploma_Holder_Certified_Trichologist_15_Years.webp',
  team: '/images/Hairhub_clinic_team.webp',
  microFue: '/images/Micro_FUE_Hair_Transplant.webp',
  fue: '/images/FUE_Hair_Transplant.webp',
  fut: '/images/FUT_Hair_Transplant.webp',
  prp: '/images/PRP_Treatment.webp',
  beard: '/images/Beard_Hair_Transplant.webp',
  laser: '/images/Laser_Hair_Removal.webp',
  exosome: '/images/Exosomes_Treatment.webp',
  ba: [
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__1_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__2_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__3_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__4_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__5_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__6_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__7_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__8_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__9_.webp',
    '/images/Before_after_Hair_transplant_islamabad_-_hairhub__10_.webp',
  ],
};

export const SERVICES = [
  { id: 'micro-fue', title: 'Micro FUE Hair Transplant', short: 'Ultra-precise 0.6-0.8mm punch extraction for undetectable, scar-free results.', icon: '🔬', img: IMAGES.microFue, color: '#10b981',
    content: { intro: 'Micro FUE is the most advanced minimally invasive technique at HairHub Islamabad. IPC/AMR Diploma Holder Farrukh Nosheen uses ultra-fine punch tools (0.6–0.8mm) to extract individual follicular units with exceptional precision, leaving virtually no visible scarring.', p2: 'The micro-caliber instruments ensure patients across Pakistan get natural-looking results with minimal downtime. 15+ years of experience ensures correct angle, depth, and direction for every graft placement.', p3: 'Every procedure follows strict IPC/AMR infection prevention protocols at our Blue Area clinic. Personalized plans for hairline restoration, crown coverage, or density enhancement.', benefits: ['No visible scarring', 'Fastest recovery time', 'Natural hairline design', 'IPC/AMR certified procedure', 'Ideal for all coverage areas'] } },
  { id: 'fue', title: 'FUE Hair Transplant', short: 'Individual follicle extraction for scar-free, natural restoration in Islamabad.', icon: '💎', img: IMAGES.fue, color: '#3b82f6',
    content: { intro: 'FUE at HairHub Islamabad is performed by certified trichologist Farrukh Nosheen using state-of-the-art motorized punch systems. Individual hair follicles are extracted directly from the donor area without a linear incision.', p2: 'Pakistan\'s most popular method due to minimal scarring and shorter recovery. Advanced graft preservation maximizes follicle survival rates above 95%.', p3: 'Conducted under local anesthesia in a fully sterilized IPC/AMR compliant environment. Comprehensive WhatsApp aftercare follow-ups for every patient.', benefits: ['No linear scar', 'Quick recovery (3-5 days)', 'Natural-looking results', 'Suitable for all hair types', 'Body hair extraction possible'] } },
  { id: 'fut', title: 'FUT Hair Transplant', short: 'Strip method for maximum graft yield — ideal for extensive coverage needs.', icon: '⚡', img: IMAGES.fut, color: '#8b5cf6',
    content: { intro: 'FUT (Follicular Unit Transplantation) at HairHub uses advanced trichophytic closure techniques. Farrukh Nosheen performs FUT for patients requiring maximum grafts in a single session.', p2: 'A thin strip allows harvesting 3,000–4,000+ grafts in one sitting — ideal for Norwood 4-7 patients with extensive hair loss.', p3: 'IPC/AMR certified procedures ensure highest hygiene standards. The donor area heals as a fine line concealed within existing hair.', benefits: ['Highest graft yield per session', 'Cost-effective for large areas', 'Excellent for advanced hair loss', 'Microscopic graft dissection', 'Permanent, lasting results'] } },
  { id: 'prp', title: 'PRP Treatment', short: 'Platelet-rich plasma therapy stimulating dormant follicles for natural regrowth.', icon: '💉', img: IMAGES.prp, color: '#ef4444',
    content: { intro: 'PRP (Platelet-Rich Plasma) at HairHub uses your body\'s own growth factors to stimulate dormant hair follicles. Farrukh Nosheen administers PRP as standalone treatment or transplant complement.', p2: 'Blood is processed to concentrate platelets, then injected into targeted scalp areas. This triggers natural tissue regeneration and promotes thicker, healthier growth — all without surgery.', p3: 'Noticeable improvement after 3–4 sessions at our IPC/AMR compliant Blue Area clinic. Recommended for both men and women experiencing thinning hair.', benefits: ['100% natural — your own blood', 'No surgery or downtime', 'Strengthens existing hair', 'Accelerates transplant recovery', 'Suitable for men & women'] } },
  { id: 'beard', title: 'Beard Hair Transplant', short: 'Achieve a fuller, denser beard with precision follicle placement.', icon: '🧔', img: IMAGES.beard, color: '#f59e0b',
    content: { intro: 'Beard transplantation at HairHub is designed for men seeking fuller facial hair. Farrukh Nosheen uses precision FUE extraction to transplant follicles matching your natural beard texture.', p2: 'Each graft is placed at the exact angle and direction of natural beard growth. Scalp donor follicles match beard characteristics for seamless integration.', p3: 'Performed under local anesthesia with zero downtime. Results at 3–4 months, full density by 8–12 months. IPC/AMR protocols throughout.', benefits: ['Natural beard growth pattern', 'Fill patches & scars', 'Full cheek, jawline & goatee', 'Permanent results', 'Zero visible scarring'] } },
  { id: 'laser', title: 'Laser Hair Removal', short: 'Permanent reduction of unwanted hair with FDA-approved diode technology.', icon: '✨', img: IMAGES.laser, color: '#ec4899',
    content: { intro: 'HairHub offers advanced laser hair removal using FDA-approved diode laser technology. Under Farrukh Nosheen\'s supervision, safe treatments for all skin types prevalent in Pakistan.', p2: 'Targets melanin in follicles for 80–90% permanent reduction after 6–8 sessions. Available for face, underarms, legs, back, and full body.', p3: 'Every session begins with skin assessment and patch test. Equipment maintained to IPC/AMR standards with cooling systems for comfort.', benefits: ['Permanent hair reduction', 'Safe for all skin types', 'FDA-approved technology', 'Quick sessions (15-60 min)', 'No downtime required'] } },
  { id: 'exosome', title: 'Exosome Therapy', short: 'Next-generation regenerative treatment for advanced follicle rejuvenation.', icon: '🧬', img: IMAGES.exosome, color: '#06b6d4',
    content: { intro: 'Exosome therapy represents the cutting edge of regenerative hair restoration at HairHub. Farrukh Nosheen utilizes lab-derived exosomes packed with growth factors to rejuvenate follicles at the cellular level.', p2: 'Unlike PRP, exosomes deliver concentrated regenerative factors that reactivate dormant follicles and reduce inflammation — particularly effective for advanced thinning.', p3: 'Administered via micro-injections under sterile IPC/AMR conditions. 30–45 minutes, zero downtime. Often combined with Micro FUE and PRP.', benefits: ['Reactivates dormant follicles', 'Stronger than PRP alone', 'Zero downtime', 'Enhances transplant results', 'Reduces scalp inflammation'] } },
];

export const REVIEWS = [
  { name: 'Ahmad', date: 'June 2023', text: 'From the moment I stepped into Hairhub, I was met with outstanding care. The team demonstrated professionalism and genuine commitment. I am 100% satisfied with the outcome.' },
  { name: 'Nayyer Habib', date: '2023', text: 'The doctor did professional work. He listened to my requests and explained what is reasonable and possible. 100% satisfied with Hair Hub transplant.' },
  { name: 'Wasid Nazir', date: '2023', text: 'Quite an impressive experience with Hair Hub team. Result is 100%. Very professional team and after surgery service is unmatchable. Highly recommended.' },
  { name: 'Tahir Nadeem', date: '2024', text: "It's almost 1 year and I'm very satisfied with my result. Dr. Farukh Nosheen and all staff is very cooperative. Must check out Hair Hub." },
  { name: 'Muhammad Shehzad', date: '2024', text: 'Thanks to HairHub for making me young again. Team of professionals — honest, will tell you everything clearly. Must recommended!' },
  { name: 'Jadoon', date: '2024', text: 'Nice staff and clean place. I have done my hair transplant, and got the result better than I expected. Highly recommend HairHub Islamabad.' },
  { name: 'Nasir Malick', date: '2024', text: 'Excellent place to get your hair back. Outstanding experience and result. Very professional staff. Recommended for all.' },
  { name: 'Rma Alam', date: '2024', text: 'Highly professional staff, friendly and accommodating. The outcome exceeded my expectations. I highly recommend HairHub.' },
];

export const FAQS = [
  { q: 'Is hair transplant safe at HairHub Islamabad?', a: 'All procedures are performed by IPC/AMR Diploma Holder Farrukh Nosheen following strict international infection prevention protocols at our Blue Area clinic.' },
  { q: 'How long does a hair transplant take?', a: 'FUE: 6–8 hours, FUT: 4–6 hours. Farrukh Nosheen ensures comfort throughout with local anesthesia and regular breaks.' },
  { q: 'When will I see results?', a: 'Transplanted hair sheds at 2–6 weeks (normal). New growth begins at 3–4 months. Full mature results at 8–12 months.' },
  { q: 'Is the procedure painful?', a: 'Performed under local anesthesia with minimal to no pain. Post-procedure discomfort is easily managed with prescribed medication.' },
  { q: 'Can women get hair transplants at HairHub?', a: 'Yes! HairHub provides specialized restoration for both men and women — scalp, eyebrow, and edge restoration.' },
  { q: 'What is the difference between FUE and FUT?', a: "FUE extracts individual follicles with tiny dot scars. FUT removes a strip for maximum yield. Farrukh Nosheen recommends based on your specific pattern and goals." },
  { q: 'How do I book a consultation?', a: 'WhatsApp +923255290000, call +923065111137, or visit Hill View Plaza, Blue Area, Islamabad for a free personalized assessment.' },
  { q: 'Does HairHub offer post-operative care?', a: "Every patient gets a dedicated WhatsApp group with Farrukh Nosheen's team for ongoing support, instructions, and progress tracking." },
];

export const TREATMENT_AREAS = [
  { area: 'Forehead / Hairline', desc: 'Receding hairline or frontal baldness restoration', icon: '👤' },
  { area: 'Crown / Back of Head', desc: 'Vertex or crown area coverage and density', icon: '🔄' },
  { area: 'Sides / Temples', desc: 'Temporal point and side coverage', icon: '📐' },
  { area: 'Full Scalp', desc: 'Comprehensive full head restoration', icon: '🧠' },
  { area: 'Beard / Mustache', desc: 'Facial hair density and scar coverage', icon: '🧔' },
  { area: 'Eyebrows', desc: 'Eyebrow shape and density enhancement', icon: '👁️' },
];
