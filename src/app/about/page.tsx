import type { Metadata } from 'next';
import AboutHero from '@/components/sections/AboutHero';
import CompanyStory from '@/components/sections/CompanyStory';
import MissionVision from '@/components/sections/MissionVision';
import CertificationsSection from '@/components/sections/CertificationsSection';
import TrustSection from '@/components/sections/TrustSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactBanner from '@/components/sections/ContactBanner';
import StatsSection from '@/components/sections/StatsSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about BlueFlow Plumbing — Dallas\'s most trusted plumbing company. Over 15 years of experience, 35+ licensed plumbers, and a commitment to excellence that sets us apart.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About BlueFlow Plumbing | Dallas, TX',
    description:
      'Learn about BlueFlow Plumbing — Dallas\'s most trusted plumbing company with 15+ years of experience.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero
        title="About BlueFlow Plumbing"
        description="For over 15 years, BlueFlow Plumbing has been the name Dallas homeowners trust for honest, reliable, and high-quality plumbing services."
        breadcrumbs={[{ label: 'About Us' }]}
      />
      <CompanyStory />
      <MissionVision />
      <StatsSection />
      <CertificationsSection />
      <TrustSection />
      <TestimonialsSection light />
      <ContactBanner
        title="Join 8,700+ Happy Customers"
        description="Experience the BlueFlow difference. Schedule your service today and see why Dallas trusts us."
      />
    </>
  );
}
