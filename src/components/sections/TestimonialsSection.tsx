'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import StarRating from '@/components/ui/StarRating';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';
import { testimonials } from '@/data/testimonials';

interface TestimonialsSectionProps {
  light?: boolean;
  showHeader?: boolean;
}

export default function TestimonialsSection({ light = false, showHeader = true }: TestimonialsSectionProps) {
  return (
    <section
      className={`py-20 lg:py-28 ${light ? 'bg-white' : 'bg-background'}`}
      aria-label="Customer Testimonials"
    >
      <Container>
        {showHeader && (
          <SectionHeader
            subtitle="Testimonials"
            title="What Our Customers Say"
            description="Don't just take our word for it. Here's what real Dallas homeowners say about their BlueFlow Plumbing experience."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="bg-white rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{testimonial.name}</p>
                    <p className="text-medium-gray text-xs">{testimonial.location}</p>
                  </div>
                </div>
                <Quote className="w-8 h-8 text-primary/15 flex-shrink-0" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={testimonial.rating} size="sm" />
                <span className="text-xs text-medium-gray">{testimonial.date}</span>
              </div>

              {/* Text */}
              <p className="text-dark/70 text-sm leading-relaxed flex-1">{testimonial.text}</p>

              {/* Service Tag */}
              <div className="mt-4 pt-4 border-t border-light-gray">
                <span className="text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full">
                  {testimonial.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 card-shadow">
            <div className="flex items-center gap-1">
              <StarRating rating={4.9} size="sm" />
            </div>
            <span className="text-sm font-semibold text-dark">4.9/5</span>
            <span className="text-sm text-medium-gray">based on 500+ Google Reviews</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
