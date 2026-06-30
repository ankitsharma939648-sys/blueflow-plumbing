import type { Metadata } from 'next';
import AboutHero from '@/components/sections/AboutHero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import ContactBanner from '@/components/sections/ContactBanner';
import EmergencyCTA from '@/components/sections/EmergencyCTA';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore BlueFlow Plumbing\'s comprehensive plumbing services in Dallas, TX. Drain cleaning, water heater installation, leak detection, pipe repair, emergency plumbing, and more.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Plumbing Services | BlueFlow Plumbing Dallas, TX',
    description:
      'Comprehensive plumbing services for Dallas-Fort Worth. From emergency repairs to installations.',
    url: '/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <AboutHero
        title="Our Plumbing Services"
        description="From routine maintenance to complex installations, BlueFlow Plumbing provides comprehensive plumbing solutions for residential and commercial properties across Dallas-Fort Worth."
        breadcrumbs={[{ label: 'Services' }]}
      />
      <ServicesPreview />
      <EmergencyCTA />
      <ContactBanner />
    </>
  );
}
