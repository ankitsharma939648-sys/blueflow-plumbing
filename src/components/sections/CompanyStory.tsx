'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { timeline } from '@/data/company';

export default function CompanyStory() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Our Story">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              subtitle="Our Story"
              title="Built on Trust, Driven by Excellence"
              centered={false}
            />
            <div className="space-y-4 text-medium-gray leading-relaxed">
              <p>
                BlueFlow Plumbing was founded in 2009 by Mike Johnson, a third-generation plumber 
                with a simple vision: bring honest, high-quality plumbing services to the Dallas 
                community at fair prices.
              </p>
              <p>
                Starting with a single truck and a commitment to doing right by every customer, Mike 
                built BlueFlow from the ground up. Word spread fast — when a BlueFlow plumber showed 
                up, the job got done right the first time, on time, and at the quoted price.
              </p>
              <p>
                Today, BlueFlow Plumbing has grown into one of Dallas-Fort Worth&apos;s most trusted 
                plumbing companies with over 35 skilled professionals, but our values haven&apos;t 
                changed. Every plumber on our team is hand-picked, background-checked, and trained 
                to uphold the same standards Mike set on day one.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden aspect-[4/3]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1746095792963-74106bae8658?w=800&q=80")`,
              }}
            />
            <div className="absolute inset-0 bg-primary/10" />
          </motion.div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-2xl font-bold text-dark text-center mb-12">Our Journey</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timeline.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="bg-background rounded-2xl p-6 border border-light-gray/50"
              >
                <span className="text-3xl font-bold text-primary mb-2 block">{event.year}</span>
                <h4 className="text-lg font-bold text-dark mb-2">{event.title}</h4>
                <p className="text-medium-gray text-sm leading-relaxed">{event.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
