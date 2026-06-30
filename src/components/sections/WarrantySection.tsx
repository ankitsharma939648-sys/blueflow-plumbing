'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Timer } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';

const warranties = [
  {
    icon: ShieldCheck,
    title: '1-Year Labor Warranty',
    description: 'Every repair we perform is backed by a full 1-year labor warranty. If anything goes wrong with our work, we fix it free.',
  },
  {
    icon: Award,
    title: '2-Year Installation Warranty',
    description: 'New installations come with a 2-year labor warranty plus full manufacturer warranty on all parts and equipment.',
  },
  {
    icon: Timer,
    title: '100% Satisfaction Guarantee',
    description: 'Not happy with our work? We\'ll come back and make it right at no additional cost. Your satisfaction is our promise.',
  },
];

export default function WarrantySection() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-label="Warranty">
      <Container>
        <SectionHeader
          subtitle="Our Guarantee"
          title="Your Peace of Mind, Guaranteed"
          description="We stand behind every job with comprehensive warranties and a 100% satisfaction guarantee."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {warranties.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 card-shadow text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-dark mb-3">{title}</h3>
              <p className="text-medium-gray text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
