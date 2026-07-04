'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';
import { tips, slugify } from '@/data/faqs';

export default function TipsSection() {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-background" aria-label="Plumbing Tips">
      <Container>
        <SectionHeader
          subtitle="Expert Tips"
          title="Latest Plumbing Tips & Advice"
          description="Stay informed with expert plumbing tips from our experienced team. Protect your home and save money with our practical guides."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <motion.article
              key={tip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[16/10] relative overflow-hidden">
                <Link href={`/blog/${slugify(tip.title)}`} className="relative block w-full h-full">
                  <Image
                    src={tip.image}
                    alt={tip.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </Link>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-medium-gray mb-3">
                  <span>{tip.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {tip.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-dark mb-3 group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog/${slugify(tip.title)}`}>
                    {tip.title}
                  </Link>
                </h3>
                <p className="text-medium-gray text-sm leading-relaxed mb-4">{tip.excerpt}</p>
                <Link
                  href={`/blog/${slugify(tip.title)}`}
                  className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2.5 transition-all"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
