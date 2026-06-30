'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Award, ThumbsUp, Banknote, Headphones } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';

const features = [
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'Every plumber on our team holds a valid Texas license and is fully insured for your protection.',
  },
  {
    icon: Clock,
    title: 'On-Time, Every Time',
    description: 'We respect your time with guaranteed appointment windows and real-time arrival updates.',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'All work is backed by our comprehensive warranty. If it\'s not right, we\'ll make it right — free.',
  },
  {
    icon: Banknote,
    title: 'Upfront Pricing',
    description: 'No surprises. You\'ll receive a clear, detailed estimate before any work begins. Zero hidden fees.',
  },
  {
    icon: ThumbsUp,
    title: '4.9★ Google Rating',
    description: 'With 500+ five-star reviews, Dallas homeowners consistently rate us as their #1 plumbing choice.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Plumbing emergencies don\'t wait, and neither do we. Our team is available around the clock.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Why Choose Us">
      <Container>
        <SectionHeader
          subtitle="Why Choose BlueFlow"
          title="Why Dallas Homeowners Trust Us"
          description="We've built our reputation on integrity, quality, and customer care. Here's what sets BlueFlow Plumbing apart."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="group text-center p-8 rounded-2xl border border-transparent hover:border-primary/10 hover:bg-primary/[0.02] transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-primary flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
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
