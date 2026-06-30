'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Droplets } from 'lucide-react';
import { navLinks } from '@/data/company';
import { company } from '@/data/company';
import MobileNav from './MobileNav';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 5);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'top-0 bg-white/95 backdrop-blur-lg shadow-lg shadow-black/5'
            : 'top-[36px] sm:top-[44px] bg-white/5 backdrop-blur-md border-b border-white/10 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-20" role="navigation" aria-label="Main navigation">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group" aria-label="BlueFlow Plumbing - Home">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                isScrolled ? 'bg-primary' : 'bg-white/20'
              }`}>
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold font-[var(--font-heading)] leading-tight transition-colors duration-200 ${
                  isScrolled ? 'text-dark' : 'text-white'
                }`}>
                  BlueFlow
                </span>
                <span className={`text-[10px] uppercase tracking-[0.2em] font-medium leading-none transition-colors duration-200 ${
                  isScrolled ? 'text-primary' : 'text-white/70'
                }`}>
                  Plumbing
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isScrolled
                      ? 'text-dark/70 hover:text-primary hover:bg-primary/5'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${company.phone.replace(/\D/g, '')}`}
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                  isScrolled ? 'text-dark/70 hover:text-primary' : 'text-white/80 hover:text-white'
                }`}
                aria-label={`Call us at ${company.phone}`}
              >
                <Phone className="w-4 h-4" />
                <span>{company.phone}</span>
              </a>
              <Link
                href="/contact"
                className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-accent/40"
              >
                Get Free Estimate
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                isScrolled ? 'text-dark hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <MobileNav onClose={() => setIsMobileOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
