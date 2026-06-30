'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';

export default function ServiceAreaSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Service Areas">
      <Container>
        <SectionHeader
          subtitle="Service Areas"
          title="Proudly Serving the DFW Metroplex"
          description="BlueFlow Plumbing provides residential and commercial plumbing services across the entire Dallas-Fort Worth area."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {company.serviceAreas.map((area, index) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex items-center gap-2 bg-background rounded-xl px-4 py-3 border border-light-gray/50"
            >
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm font-medium text-dark">{area}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
