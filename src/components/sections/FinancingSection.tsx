'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';

const plans = [
  { title: '0% Interest for 12 Months', description: 'On approved credit for projects over $1,000' },
  { title: 'Flexible Monthly Payments', description: 'Break up larger projects into affordable payments' },
  { title: 'Quick & Easy Approval', description: 'Apply in minutes with no impact to your credit score' },
];

export default function FinancingSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Financing Options">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              subtitle="Financing"
              title="Affordable Financing Options"
              description="Don't let budget concerns delay important plumbing work. We offer flexible financing options to make quality plumbing services accessible to every homeowner."
              centered={false}
            />
            <ul className="space-y-5">
              {plans.map((plan, index) => (
                <motion.li
                  key={plan.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-dark text-sm">{plan.title}</p>
                    <p className="text-medium-gray text-sm">{plan.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-cta rounded-3xl p-10 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Apply in Minutes</h3>
            <p className="text-white/70 mb-6 max-w-sm mx-auto">
              Get pre-approved for financing with no impact to your credit score. Quick, easy, and hassle-free.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-accent/25"
            >
              Ask About Financing
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
