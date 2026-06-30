'use client';

import React from 'react';
import Counter from '@/components/ui/Counter';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';

const stats = [
  { end: company.stats.yearsExperience, suffix: '+', label: 'Years Experience' },
  { end: company.stats.projectsCompleted, suffix: '+', label: 'Projects Completed' },
  { end: company.stats.happyCustomers, suffix: '+', label: 'Happy Customers' },
  { end: company.stats.googleRating, suffix: '★', label: 'Google Rating', decimals: 1 },
];

export default function StatsSection() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-cta relative overflow-hidden" aria-label="Company Statistics">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map(({ end, suffix, label, decimals }) => (
            <div key={label} className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                <Counter end={end} suffix={suffix} decimals={decimals} />
              </div>
              <p className="text-white/60 text-sm sm:text-base font-medium">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
