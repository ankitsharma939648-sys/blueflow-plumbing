'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Siren } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';

export default function EmergencyCTA() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-hero relative overflow-hidden" aria-label="Emergency Service">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Siren className="w-4 h-4 animate-pulse" />
            Available 24/7 — No Extra Charges
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 max-w-3xl mx-auto">
            Plumbing Emergency? We&apos;ll Be There in 30 Minutes or Less
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Burst pipe? Sewage backup? Gas leak? Don&apos;t panic. Our emergency plumbers are standing by 
            24/7 to help you — no overtime charges, ever.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="accent"
              size="xl"
              href={`tel:${company.phone.replace(/\D/g, '')}`}
              icon={<Phone className="w-5 h-5" />}
              ariaLabel="Call for emergency service"
            >
              Call Now — {company.phone}
            </Button>
            <Button
              variant="white"
              size="xl"
              href="/services/emergency-plumbing"
              ariaLabel="Learn about emergency services"
            >
              Learn About Emergency Services
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
