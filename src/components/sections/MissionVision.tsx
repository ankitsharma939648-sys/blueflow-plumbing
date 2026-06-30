'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Heart, Clock, Award } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';
import { coreValues } from '@/data/company';

const iconMap: Record<string, React.ElementType> = {
  Shield, Heart, Clock, Award,
};

export default function MissionVision() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-label="Mission, Vision & Values">
      <Container>
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 lg:p-10 card-shadow"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-dark mb-4">Our Mission</h3>
            <p className="text-medium-gray leading-relaxed">
              To deliver exceptional plumbing services that protect the homes and businesses of 
              Dallas-Fort Worth families. We are committed to honest assessments, transparent pricing, 
              and workmanship that exceeds expectations — every single time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 lg:p-10 card-shadow"
          >
            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
              <Eye className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-dark mb-4">Our Vision</h3>
            <p className="text-medium-gray leading-relaxed">
              To be the most trusted and recommended plumbing company in Texas, known for 
              setting the standard in customer service, technical excellence, and community 
              commitment. We envision a future where every homeowner has access to reliable, 
              affordable plumbing.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <SectionHeader
          subtitle="Our Values"
          title="What We Stand For"
          description="These core values guide every decision we make and every service we provide."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((value, index) => {
            const Icon = iconMap[value.icon] || Shield;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="bg-white rounded-2xl p-7 card-shadow text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-dark mb-2">{value.title}</h4>
                <p className="text-medium-gray text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
