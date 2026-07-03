'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';

interface AboutHeroProps {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}

export default function AboutHero({ title, description, breadcrumbs }: AboutHeroProps) {
  return (
    <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32 lg:pt-56 lg:pb-40 overflow-hidden" aria-label="Page Header">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1503789146722-cf137a3c0fea?w=1920&q=80")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-hero-overlay" />

      <Container className="relative z-10">
        <Breadcrumb items={breadcrumbs} className="mb-6" />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 max-w-3xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      </Container>
    </section>
  );
}
