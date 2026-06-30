import type { Metadata } from 'next';
import AboutHero from '@/components/sections/AboutHero';
import Container from '@/components/ui/Container';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for BlueFlow Plumbing. Learn how we collect, use, and protect your personal information.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <AboutHero
        title="Privacy Policy"
        description="Last updated: June 27, 2026. Your privacy is important to us. Learn how we handle your information."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-20 bg-white">
        <Container narrow>
          <div className="prose max-w-none text-medium-gray space-y-6">
            <h2 className="text-2xl font-bold text-dark">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us when you request an estimate, schedule a service, 
              or fill out a contact form. This information may include your name, phone number, email address, physical address, 
              and description of your plumbing needs.
            </p>

            <h2 className="text-2xl font-bold text-dark">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide and improve our services, schedule and manage appointments, 
              communicate with you about your service requests, send promotional offers (if you opted in), and meet 
              legal requirements.
            </p>

            <h2 className="text-2xl font-bold text-dark">3. Information Sharing</h2>
            <p>
              BlueFlow Plumbing does not sell or lease your personal information to third parties. We may share your 
              information with trusted service partners only as necessary to coordinate your services (for example, with 
              a sub-contractor on a large renovation project) or as required by law.
            </p>

            <h2 className="text-2xl font-bold text-dark">4. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information from unauthorized access, 
              alteration, disclosure, or destruction. However, no transmission method over the internet or database is 
              100% secure.
            </p>

            <h2 className="text-2xl font-bold text-dark">5. Cookies and Tracking</h2>
            <p>
              Our website may use cookies to improve your user experience and track aggregate site traffic. You can adjust 
              your browser settings to decline cookies, though some website features may not function correctly as a result.
            </p>

            <h2 className="text-2xl font-bold text-dark">6. Your Choices and Rights</h2>
            <p>
              You can contact us at any time to request access to the personal information we hold about you, request 
              corrections to that information, or request that we delete your personal information.
            </p>

            <h2 className="text-2xl font-bold text-dark">7. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
              <br />
              Email: <a href="mailto:info@blueflowplumbing.com" className="text-primary hover:underline">info@blueflowplumbing.com</a>
              <br />
              Phone: <a href="tel:2145550198" className="text-primary hover:underline">(214) 555-0198</a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
