import type { Metadata } from 'next';
import AboutHero from '@/components/sections/AboutHero';
import Container from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for BlueFlow Plumbing. Please read our service agreement terms carefully.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <>
      <AboutHero
        title="Terms & Conditions"
        description="Last updated: June 27, 2026. Please read our service agreement terms carefully."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-20 bg-white">
        <Container narrow>
          <div className="prose max-w-none text-medium-gray space-y-6">
            <h2 className="text-2xl font-bold text-dark">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website, or booking service calls with BlueFlow Plumbing, you agree to 
              comply with and be bound by these Terms & Conditions. If you do not agree to these terms, please 
              discontinue use of our website and services immediately.
            </p>

            <h2 className="text-2xl font-bold text-dark">2. Services and Estimates</h2>
            <p>
              We provide estimates based on initial inspections and customer descriptions. While we make every effort 
              to provide accurate quotes, final pricing may change if unexpected conditions are discovered during 
              the work (for example, hidden structural damage, corrosion, or code compliance issues). Any changes will 
              be discussed and agreed upon prior to continuing work.
            </p>

            <h2 className="text-2xl font-bold text-dark">3. Payment Terms</h2>
            <p>
              Payment is due immediately upon completion of services, unless prior written arrangements or financing terms 
              have been established. We accept major credit cards, checks, cash, and qualifying financing plans. Late 
              payments may accrue interest as permitted under Texas law.
            </p>

            <h2 className="text-2xl font-bold text-dark">4. Warranties and Guarantees</h2>
            <p>
              We offer a 1-year labor warranty on repairs and a 2-year labor warranty on new installations, alongside 
              standard manufacturer warranties for parts and equipment. This warranty does not cover issues resulting from 
              subsequent physical damage, customer misuse, or acts of nature.
            </p>

            <h2 className="text-2xl font-bold text-dark">5. Limitation of Liability</h2>
            <p>
              BlueFlow Plumbing is not liable for indirect, incidental, special, or consequential damages resulting from 
              our plumbing services, except to the extent caused by gross negligence. We maintain comprehensive general 
              liability insurance of $2 million to protect your property.
            </p>

            <h2 className="text-2xl font-bold text-dark">6. Governing Law</h2>
            <p>
              These Terms & Conditions are governed by and construed in accordance with the laws of the State of Texas, 
              without giving effect to conflict of laws principles. Any legal actions related to our services must be 
              filed in the courts of Dallas County, Texas.
            </p>

            <h2 className="text-2xl font-bold text-dark">7. Modifications to Terms</h2>
            <p>
              BlueFlow Plumbing reserves the right to modify these Terms & Conditions at any time without prior notice. 
              Your continued use of our website or services following any updates constitutes acceptance of the new terms.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
