'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, Shield, Clock, Star, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import { company } from '@/data/company';

const trustBadges = [
  { icon: Shield, label: 'Licensed & Insured' },
  { icon: Star, label: '4.9★ Google Rating' },
  { icon: Clock, label: '30-Min Response' },
  { icon: Award, label: '15+ Years Experience' },
];

const badgeIconMap: Record<string, React.ElementType> = {
  Licensed: Shield,
  '4.9★': Star,
  '30-Min': Clock,
  '15+': Award,
};

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center overflow-hidden" aria-label="Hero">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-hero-overlay" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid-mask" />

      {/* Decorative Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] h-[50%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10 pt-44 pb-20 sm:pt-48 sm:pb-28 lg:pt-56 lg:pb-36 flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl flex flex-col items-center">
          {/* Emergency Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Badge variant="glass" size="md" className="!bg-white/10 !border-white/20 !text-white text-xs sm:text-sm font-semibold tracking-wide py-2 px-5">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse mr-2" />
              {company.emergency} — Dallas & All of DFW
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7-5xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight font-heading"
          >
            Dallas&apos;s Premium{' '}
            <span className="bg-gradient-to-r from-accent to-orange-400 -webkit-background-clip-text -webkit-text-fill-color transparent bg-clip-text text-accent">
              Plumbing
            </span>{' '}
            Experts
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mb-10 leading-relaxed font-light"
          >
            From 24/7 emergency repairs to premium high-efficiency installs. BlueFlow Plumbing delivers fast, reliable, and affordable services backed by a 100% warranty.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-14 w-full justify-center px-4 max-w-lg sm:max-w-none"
          >
            <Button
              variant="accent"
              size="xl"
              href={`tel:${company.phone.replace(/\D/g, '')}`}
              icon={<Phone className="w-5 h-5 text-white animate-bounce" />}
              ariaLabel={`Call us now at ${company.phone}`}
              className="w-full sm:w-auto shadow-xl"
            >
              Call Now: {company.phone}
            </Button>
            <Button
              variant="white"
              size="xl"
              href="/contact"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
              ariaLabel="Request plumbing service"
              className="w-full sm:w-auto shadow-xl"
            >
              Request Service
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-4 px-2"
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white/10 border border-white/15 text-white/90 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-sm hover:bg-white/15 transition-colors"
              >
                <Icon className="w-4 h-4 text-accent" />
                <span>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Bottom Curve Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 w-full overflow-hidden z-20 pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-12 sm:h-16 text-[#F8FAFC] fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,90.41,27.17,178.6,50.7,252.12,68.21,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
