import React from 'react';
import { Phone, Siren } from 'lucide-react';
import { company } from '@/data/company';

export default function EmergencyBanner() {
  return (
    <div className="bg-accent text-white" role="banner" aria-label="Emergency service notice">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 sm:gap-4 py-2.5 text-xs sm:text-sm font-medium">
          <Siren className="w-4 h-4 animate-pulse flex-shrink-0" />
          <span className="hidden sm:inline">🚨 24/7 Emergency Plumbing Service — Fast Response, No Extra Charges</span>
          <span className="sm:hidden">🚨 24/7 Emergency Service</span>
          <a
            href={`tel:${company.phone.replace(/\D/g, '')}`}
            className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
