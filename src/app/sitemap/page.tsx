import type { Metadata } from 'next';
import Link from 'next/link';
import AboutHero from '@/components/sections/AboutHero';
import Container from '@/components/ui/Container';
import { services } from '@/data/services';
import { navLinks } from '@/data/company';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'View the complete site structure and easily navigate to any page on BlueFlow Plumbing.',
  alternates: {
    canonical: '/sitemap',
  },
};

export default function SitemapPage() {
  return (
    <>
      <AboutHero
        title="Sitemap"
        description="Easily navigate to any section of our website using the links below."
        breadcrumbs={[{ label: 'Sitemap' }]}
      />

      <section className="py-20 bg-white">
        <Container narrow>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Main Navigation */}
            <div>
              <h2 className="text-xl font-bold text-dark border-b border-light-gray pb-3 mb-5">Main Pages</h2>
              <ul className="space-y-3.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-primary hover:text-primary-dark font-medium transition-colors hover:underline"
                    >
                      {link.label} Page
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/privacy"
                    className="text-primary hover:text-primary-dark font-medium transition-colors hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-primary hover:text-primary-dark font-medium transition-colors hover:underline"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Service Pages */}
            <div>
              <h2 className="text-xl font-bold text-dark border-b border-light-gray pb-3 mb-5">Our Services</h2>
              <ul className="space-y-3.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-primary hover:text-primary-dark font-medium transition-colors hover:underline"
                    >
                      {service.title} Services
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
