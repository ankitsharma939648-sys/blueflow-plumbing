'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import type { Service } from '@/types';

interface ServiceDetailProps {
  service: Service;
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <>
      {/* Description & Benefits */}
      <section className="py-20 lg:py-28 bg-white" aria-label="Service Details">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-dark mb-5">About This Service</h2>
              <p className="text-medium-gray leading-relaxed mb-8">{service.description}</p>

              <h3 className="text-xl font-bold text-dark mb-4">Key Features</h3>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-dark text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary/5 rounded-3xl p-8 lg:p-10">
                <h3 className="text-xl font-bold text-dark mb-5">Benefits</h3>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-dark text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-background" aria-label="Our Process">
        <Container>
          <SectionHeader
            subtitle="Our Process"
            title={`How Our ${service.title} Works`}
            description="We follow a systematic approach to ensure quality results every time."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 card-shadow h-full">
                  <span className="text-4xl font-bold text-primary/15 block mb-3">
                    0{step.step}
                  </span>
                  <h4 className="text-lg font-bold text-dark mb-2">{step.title}</h4>
                  <p className="text-medium-gray text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < service.process.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 left-[calc(100%+1rem)] transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-primary/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing Note */}
      <section className="py-16 lg:py-20 bg-white" aria-label="Pricing">
        <Container narrow>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-cta rounded-3xl p-10 text-center"
          >
            <h3 className="text-2xl font-bold text-secondary mb-3">Transparent Pricing</h3>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">{service.pricingNote}</p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
