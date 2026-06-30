'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Siren, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Badge from '@/components/ui/Badge';
import type { Service } from '@/types';
import { company } from '@/data/company';

interface ServiceHeroProps {
  service: Service;
}

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32 lg:pt-56 lg:pb-40 overflow-hidden" aria-label={`${service.title} Hero`}>
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 opacity-15">
        <Image
          src={service.image}
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-hero-overlay" />

      <Container className="relative z-10">
        <Breadcrumb
          items={[
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
          className="mb-6"
        />

        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-2.5 mb-6"
          >
            {service.emergencyAvailable && (
              <Badge variant="glass" className="!text-orange-400 !border-orange-400/30 bg-orange-400/10">
                <Siren className="w-3.5 h-3.5 mr-1 text-orange-400 animate-pulse" />
                24/7 Emergency Available
              </Badge>
            )}
            <Badge variant="glass" size="md">
              <Clock className="w-3.5 h-3.5 mr-1 text-white" />
              Est. {service.estimatedTime}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5"
          >
            {service.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl leading-relaxed mb-8"
          >
            {service.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              variant="accent"
              size="lg"
              href={`tel:${company.phone.replace(/\D/g, '')}`}
              icon={<Siren className="w-5 h-5" />}
            >
              Call Now
            </Button>
            <Button
              variant="white"
              size="lg"
              href="/contact"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Get Free Estimate
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
