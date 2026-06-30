'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Star, Clock } from 'lucide-react';
import Container from '@/components/ui/Container';

const trustItems = [
  { icon: ShieldCheck, title: '$2M Liability Insurance', description: 'Full coverage for your protection' },
  { icon: Users, title: 'Background-Checked Team', description: 'Every plumber is vetted and verified' },
  { icon: Star, title: '500+ Five-Star Reviews', description: 'Consistently top-rated in Dallas' },
  { icon: Clock, title: 'On-Time Guarantee', description: 'We arrive when we say we will' },
];

export default function TrustSection() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-hero relative overflow-hidden" aria-label="Trust">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Homeowners Trust BlueFlow
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Your home deserves the best. Here&apos;s why thousands of Dallas families choose us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="bg-primary-dark border border-primary/30 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4 text-accent">
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="text-white font-bold mb-1">{title}</h3>
              <p className="text-blue-100/80 text-sm">{description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
