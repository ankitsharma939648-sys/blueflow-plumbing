'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, BadgeCheck, FileCheck } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';

const certifications = [
  { icon: Shield, title: 'Texas Master Plumber License', number: '#MPL-48291' },
  { icon: Award, title: 'BBB A+ Accredited Business', number: 'Since 2012' },
  { icon: BadgeCheck, title: 'EPA Lead-Safe Certified', number: '#NAT-45872' },
  { icon: FileCheck, title: 'OSHA Safety Certified', number: 'All Team Members' },
];

export default function CertificationsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-label="Certifications">
      <Container>
        <SectionHeader
          subtitle="Certifications"
          title="Licensed, Insured & Certified"
          description="BlueFlow Plumbing maintains the highest industry certifications and insurance coverage for your complete peace of mind."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map(({ icon: Icon, title, number }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="bg-white rounded-2xl p-6 card-shadow text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-sm font-bold text-dark mb-1">{title}</h3>
              <p className="text-xs text-medium-gray">{number}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
