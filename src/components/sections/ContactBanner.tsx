'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';

interface ContactBannerProps {
  title?: string;
  description?: string;
}

export default function ContactBanner({
  title = 'Ready to Get Started?',
  description = 'Contact BlueFlow Plumbing today for a free estimate. Our friendly team is ready to help you with all your plumbing needs.',
}: ContactBannerProps) {
  return (
    <section className="py-16 lg:py-20 bg-gradient-cta relative overflow-hidden" aria-label="Contact CTA">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">{title}</h2>
            <p className="text-white/70 text-lg max-w-xl">{description}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <Button
              variant="accent"
              size="lg"
              href={`tel:${company.phone.replace(/\D/g, '')}`}
              icon={<Phone className="w-5 h-5" />}
            >
              {company.phone}
            </Button>
            <Button
              variant="white"
              size="lg"
              href="/contact"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
