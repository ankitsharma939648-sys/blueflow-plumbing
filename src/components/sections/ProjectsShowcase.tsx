'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Container from '@/components/ui/Container';
import { projects } from '@/data/faqs';

export default function ProjectsShowcase() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-label="Recent Projects">
      <Container>
        <SectionHeader
          subtitle="Our Work"
          title="Recent Projects"
          description="Take a look at some of our recent plumbing projects across the Dallas-Fort Worth area. Quality craftsmanship you can trust."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-shadow duration-300 bg-dark h-[280px]"
            >
              <div className="w-full h-full relative">
                <Image
                  src={project.beforeImage}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Deep premium gradient to guarantee text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/50 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 flex flex-col justify-end">
                <span className="self-start inline-block bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2">
                  {project.category}
                </span>
                <h3 className="text-white font-bold text-sm leading-snug drop-shadow-md group-hover:text-secondary-light transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-white/80 text-[11px] mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 max-h-0 overflow-hidden group-hover:max-h-[60px] leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
