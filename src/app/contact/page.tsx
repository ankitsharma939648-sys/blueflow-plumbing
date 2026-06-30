import type { Metadata } from 'next';
import AboutHero from '@/components/sections/AboutHero';
import ContactForm from '@/components/sections/ContactForm';
import ContactInfo from '@/components/sections/ContactInfo';
import ServiceAreaSection from '@/components/sections/ServiceAreaSection';
import EmergencyCTA from '@/components/sections/EmergencyCTA';
import Container from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact BlueFlow Plumbing for fast, reliable plumbing services in Dallas, TX. Call (214) 555-0198 or fill out our online form for a free estimate. 24/7 emergency service available.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact BlueFlow Plumbing | Dallas, TX',
    description:
      'Get in touch with Dallas\'s most trusted plumber. Free estimates, 24/7 emergency service, and same-day appointments available.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <AboutHero
        title="Contact Us"
        description="Get in touch with BlueFlow Plumbing for a free estimate, to schedule a service, or for any questions. We're here to help 24/7."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-20 lg:py-28 bg-background" aria-label="Contact">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </Container>
      </section>

      <ServiceAreaSection />
      <EmergencyCTA />
    </>
  );
}
