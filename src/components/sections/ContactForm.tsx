'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
    // Simple phone regex matching common formats
    const phoneClean = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneClean.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.service) newErrors.service = 'Please select a service';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const fieldName = id.replace('contact-', '');
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
    // Clear error dynamically
    if (errors[fieldName]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[fieldName];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: '',
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl p-8 sm:p-10 card-shadow-lg"
    >
      <h2 className="text-2xl font-bold text-dark mb-2">Send Us a Message</h2>
      <p className="text-medium-gray text-sm mb-8">
        Fill out the form below and we&apos;ll get back to you within 1 business hour.
      </p>

      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-success/5 border border-success/20 rounded-2xl p-6 text-center text-success flex flex-col items-center gap-3"
        >
          <CheckCircle2 className="w-12 h-12 text-success" />
          <h3 className="font-bold text-lg text-dark">Message Sent Successfully!</h3>
          <p className="text-sm text-medium-gray leading-relaxed max-w-sm">
            Thank you for reaching out. A BlueFlow specialist will call you or email you back within 1 business hour.
          </p>
          <Button variant="outline" size="sm" onClick={() => setStatus('idle')} className="mt-2">
            Send Another Message
          </Button>
        </motion.div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {status === 'error' && (
            <div className="bg-error/5 border border-error/20 rounded-2xl p-4 text-error text-sm flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>An error occurred. Please try again or call us directly.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-dark mb-1.5">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                disabled={status === 'loading'}
                className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${
                  errors.name
                    ? 'border-error focus:ring-2 focus:ring-error/20'
                    : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
              {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-dark mb-1.5">
                Phone Number *
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(214) 555-0000"
                disabled={status === 'loading'}
                className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${
                  errors.phone
                    ? 'border-error focus:ring-2 focus:ring-error/20'
                    : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
              {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-dark mb-1.5">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              disabled={status === 'loading'}
              className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${
                errors.email
                  ? 'border-error focus:ring-2 focus:ring-error/20'
                  : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
              }`}
            />
            {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-service" className="block text-sm font-medium text-dark mb-1.5">
              Service Required *
            </label>
            <select
              id="contact-service"
              value={formData.service}
              onChange={handleChange}
              disabled={status === 'loading'}
              className={`w-full px-4 py-3 rounded-xl border outline-none text-sm text-dark transition-all ${
                errors.service
                  ? 'border-error focus:ring-2 focus:ring-error/20'
                  : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
              }`}
            >
              <option value="" disabled>Select a service</option>
              <option value="Drain Cleaning">Drain Cleaning</option>
              <option value="Water Heater Installation">Water Heater Installation</option>
              <option value="Leak Detection">Leak Detection</option>
              <option value="Pipe Repair">Pipe Repair</option>
              <option value="Emergency Plumbing">Emergency Plumbing</option>
              <option value="Toilet Repair">Toilet Repair</option>
              <option value="Kitchen Plumbing">Kitchen Plumbing</option>
              <option value="Bathroom Plumbing">Bathroom Plumbing</option>
              <option value="Other">Other</option>
            </select>
            {errors.service && <p className="text-xs text-error mt-1">{errors.service}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-date" className="block text-sm font-medium text-dark mb-1.5">
                Preferred Date
              </label>
              <input
                id="contact-date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                disabled={status === 'loading'}
                className="w-full px-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
              />
            </div>
            <div>
              <label htmlFor="contact-time" className="block text-sm font-medium text-dark mb-1.5">
                Preferred Time
              </label>
              <select
                id="contact-time"
                value={formData.time}
                onChange={handleChange}
                disabled={status === 'loading'}
                className="w-full px-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-dark transition-all"
              >
                <option value="" disabled>Select a time</option>
                <option value="Morning (7AM - 10AM)">Morning (7AM - 10AM)</option>
                <option value="Mid-Day (10AM - 1PM)">Mid-Day (10AM - 1PM)</option>
                <option value="Afternoon (1PM - 4PM)">Afternoon (1PM - 4PM)</option>
                <option value="Evening (4PM - 8PM)">Evening (4PM - 8PM)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-dark mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your plumbing issue or project..."
              disabled={status === 'loading'}
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none transition-all"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={status === 'loading'}
            icon={status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </Button>

          <p className="text-xs text-medium-gray text-center">
            By submitting this form, you agree to our privacy policy. We&apos;ll never share your information.
          </p>
        </form>
      )}
    </motion.div>
  );
}
