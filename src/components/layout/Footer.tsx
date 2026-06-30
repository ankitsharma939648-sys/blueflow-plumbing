import React from 'react';
import Link from 'next/link';
import { Droplets, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { company, navLinks } from '@/data/company';
import { services } from '@/data/services';
import Container from '@/components/ui/Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white" role="contentinfo">
      {/* Main Footer */}
      <div className="pt-16 pb-10">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Company Info */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="BlueFlow Plumbing">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold leading-tight">BlueFlow</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-primary leading-none">
                    Plumbing
                  </span>
                </div>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
                Dallas&apos;s most trusted plumbing company. Over 15 years of fast, reliable, and affordable plumbing services for homes and businesses.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: FaFacebookF, href: company.socialLinks.facebook, label: 'Facebook' },
                  { icon: FaInstagram, href: company.socialLinks.instagram, label: 'Instagram' },
                  { icon: FaXTwitter, href: company.socialLinks.twitter, label: 'Twitter' },
                  { icon: FaYoutube, href: company.socialLinks.youtube, label: 'YouTube' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary flex items-center justify-center transition-colors duration-200"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/40">Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className="text-white/60 hover:text-white text-sm transition-colors duration-200">
                    Free Estimate
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/40">Services</h3>
              <ul className="space-y-3">
                {services.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white/40">Contact Us</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`tel:${company.phone.replace(/\D/g, '')}`}
                    className="flex items-start gap-3 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                    {company.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-start gap-3 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                    {company.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>{company.address}<br />{company.city}, {company.state} {company.zip}</span>
                </li>
                <li className="flex items-start gap-3 text-white/60 text-sm">
                  <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>
                    Mon–Sat: {company.hours.weekday}<br />
                    Sun: {company.hours.sunday}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
            <p className="text-white/40 text-sm">
              © {currentYear} {company.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-white/40 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-white/40 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-white/40 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
