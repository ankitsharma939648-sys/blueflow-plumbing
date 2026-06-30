'use client';

import React from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Accordion from '@/components/ui/Accordion';
import Container from '@/components/ui/Container';
import type { FAQ } from '@/types';

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
  description?: string;
  light?: boolean;
}

export default function FAQSection({
  faqs,
  title = 'Frequently Asked Questions',
  subtitle = 'FAQs',
  description = 'Find answers to the most common plumbing questions from Dallas homeowners.',
  light = false,
}: FAQSectionProps) {
  return (
    <section className={`py-20 lg:py-28 ${light ? 'bg-background' : 'bg-white'}`} aria-label="FAQ">
      <Container narrow>
        <SectionHeader title={title} subtitle={subtitle} description={description} />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
