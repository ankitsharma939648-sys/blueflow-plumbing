import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetail from '@/components/sections/ServiceDetail';
import FAQSection from '@/components/sections/FAQSection';
import ContactBanner from '@/components/sections/ContactBanner';
import { services, getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import { siteConfig } from '@/data/company';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} in Dallas, TX`,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | BlueFlow Plumbing Dallas, TX`,
      description: service.shortDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, width: 800, height: 600, alt: service.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} | BlueFlow Plumbing`,
      description: service.shortDescription,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // JSON-LD for Service
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'Plumber',
      name: 'BlueFlow Plumbing',
      url: siteConfig.url,
    },
    areaServed: {
      '@type': 'City',
      name: 'Dallas',
    },
    url: `${siteConfig.url}/services/${service.slug}`,
    image: service.image,
  };

  // JSON-LD for FAQ
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <ServiceHero service={service} />
      <ServiceDetail service={service} />
      <FAQSection
        faqs={service.faqs}
        title={`${service.title} FAQs`}
        subtitle="Common Questions"
        description={`Find answers to frequently asked questions about our ${service.title.toLowerCase()} services.`}
        light
      />
      <ContactBanner
        title={`Need ${service.title}?`}
        description={`Get a free estimate for ${service.title.toLowerCase()} services. Our licensed plumbers are ready to help.`}
      />
    </>
  );
}
