import Hero from '@/components/sections/Hero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import StatsSection from '@/components/sections/StatsSection';
import ProjectsShowcase from '@/components/sections/ProjectsShowcase';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import EmergencyCTA from '@/components/sections/EmergencyCTA';
import FAQSection from '@/components/sections/FAQSection';
import TipsSection from '@/components/sections/TipsSection';
import FinancingSection from '@/components/sections/FinancingSection';
import WarrantySection from '@/components/sections/WarrantySection';
import NewsletterSection from '@/components/sections/NewsletterSection';
import FreeEstimate from '@/components/sections/FreeEstimate';
import { homeFaqs } from '@/data/faqs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <StatsSection />
      <ProjectsShowcase />
      <TestimonialsSection />
      <EmergencyCTA />
      <FAQSection faqs={homeFaqs} />
      <TipsSection />
      <FinancingSection />
      <WarrantySection />
      <FreeEstimate />
      <NewsletterSection />
    </>
  );
}
