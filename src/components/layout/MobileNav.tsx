'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, Droplets } from 'lucide-react';
import { navLinks, company } from '@/data/company';

interface MobileNavProps {
  onClose: () => void;
}

export default function MobileNav({ onClose }: MobileNavProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] lg:hidden"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center gap-2.5 px-6 pt-7 pb-6 border-b border-light-gray">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-dark leading-tight">BlueFlow</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-primary leading-none">
              Plumbing
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-6 space-y-1" aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 + 0.1 }}
            >
              <Link
                href={link.href}
                onClick={onClose}
                className="flex items-center px-4 py-3.5 rounded-xl text-dark font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="px-6 pb-8 space-y-4">
          <a
            href={`tel:${company.phone.replace(/\D/g, '')}`}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/5 text-primary font-medium"
          >
            <Phone className="w-5 h-5" />
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-dark/70"
          >
            <Mail className="w-5 h-5" />
            {company.email}
          </a>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-dark/70">
            <Clock className="w-5 h-5" />
            <span>Mon-Sat: {company.hours.weekday}</span>
          </div>

          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-center w-full px-6 py-3.5 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl transition-colors shadow-lg shadow-accent/25"
          >
            Get Free Estimate
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
