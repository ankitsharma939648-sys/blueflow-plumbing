'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Siren } from 'lucide-react';
import { company } from '@/data/company';

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="space-y-6"
    >
      {/* Emergency */}
      <div className="bg-accent/5 border border-accent/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <Siren className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-bold text-dark">Emergency Service</h3>
        </div>
        <p className="text-medium-gray text-sm mb-3">
          Plumbing emergency? We&apos;re available 24/7 with no extra charges.
        </p>
        <a
          href={`tel:${company.phone.replace(/\D/g, '')}`}
          className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-accent-dark transition-colors"
        >
          <Phone className="w-4 h-4" />
          Call Now — {company.phone}
        </a>
      </div>

      {/* Contact Details */}
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <h3 className="text-lg font-bold text-dark mb-5">Contact Information</h3>
        <ul className="space-y-5">
          <li>
            <a href={`tel:${company.phone.replace(/\D/g, '')}`} className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-medium-gray uppercase tracking-wider mb-0.5">Phone</p>
                <p className="text-dark font-semibold group-hover:text-primary transition-colors">{company.phone}</p>
              </div>
            </a>
          </li>
          <li>
            <a href={`mailto:${company.email}`} className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-medium-gray uppercase tracking-wider mb-0.5">Email</p>
                <p className="text-dark font-semibold group-hover:text-primary transition-colors">{company.email}</p>
              </div>
            </a>
          </li>
          <li className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-medium-gray uppercase tracking-wider mb-0.5">Address</p>
              <p className="text-dark font-semibold">{company.address}</p>
              <p className="text-medium-gray text-sm">{company.city}, {company.state} {company.zip}</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-medium text-medium-gray uppercase tracking-wider mb-0.5">Business Hours</p>
              <div className="text-sm space-y-1">
                <p className="text-dark"><span className="font-medium">Mon–Sat:</span> {company.hours.weekday}</p>
                <p className="text-dark"><span className="font-medium">Sunday:</span> {company.hours.sunday}</p>
                <p className="text-accent font-medium text-xs mt-1">🚨 24/7 Emergency Service Available</p>
              </div>
            </div>
          </li>
        </ul>
      </div>

      {/* Map */}
      <div className="bg-white rounded-2xl overflow-hidden card-shadow">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214587.45175345358!2d-97.01124474023873!3d32.82058513554072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c19f77b45974b%3A0xb9ec9ba4f647571f!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          width="100%"
          height="280"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="BlueFlow Plumbing location in Dallas, TX"
          className="w-full"
        />
      </div>
    </motion.div>
  );
}
