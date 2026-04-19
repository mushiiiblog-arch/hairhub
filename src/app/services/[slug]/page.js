import { SERVICES, SITE, IMAGES } from '../../../data/siteData';
import ServicePageClient from './ServicePageClient';

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }) {
  const svc = SERVICES.find(s => s.id === params.slug);
  if (!svc) return {};
  return {
    title: `${svc.title} in Islamabad | HairHub by Farrukh Nosheen`,
    description: `${svc.short} Expert ${svc.title} by IPC/AMR certified trichologist Farrukh Nosheen at HairHub Islamabad. Book free consultation.`,
    openGraph: {
      title: `${svc.title} - HairHub Islamabad`,
      description: svc.short,
      images: [{ url: svc.img, width: 800, height: 600, alt: `${svc.title} at HairHub Islamabad` }],
    },
    alternates: { canonical: `https://hairhub.com.pk/services/${svc.id}` },
  };
}

export default function ServicePage({ params }) {
  const svc = SERVICES.find(s => s.id === params.slug);
  if (!svc) return <div className="min-h-screen flex items-center justify-center">Service not found</div>;
  return <ServicePageClient service={svc} allServices={SERVICES} />;
}
