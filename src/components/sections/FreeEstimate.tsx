'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, CheckCircle, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';

export default function FreeEstimate() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    const phoneClean = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneClean.length < 10) {
      newErrors.phone = 'Requires 10-digit number';
    }

    if (!formData.service) newErrors.service = 'Select a service';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const fieldName = id.replace('estimate-', '');
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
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

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        service: '',
        message: '',
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-background" aria-label="Free Estimate">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-secondary mb-3 block">
              Free Estimate
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-5 leading-tight">
              Get Your Free Plumbing Estimate Today
            </h2>
            <p className="text-medium-gray text-lg leading-relaxed mb-8">
              Whether you need a simple repair or a major installation, we provide honest, upfront 
              estimates with no hidden fees. Schedule your free consultation and let us show you 
              why Dallas trusts BlueFlow.
            </p>

            <ul className="space-y-3 mb-10">
              {[
                'No-obligation estimates',
                'Transparent, upfront pricing',
                'Same-day service available',
                'Financing options available',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-dark">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="accent"
                size="lg"
                href={`tel:${company.phone.replace(/\D/g, '')}`}
                icon={<Phone className="w-5 h-5" />}
              >
                Call {company.phone}
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/contact"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Request Estimate Online
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 sm:p-10 card-shadow-lg"
          >
            <h3 className="text-xl font-bold text-dark mb-6">Request a Free Estimate</h3>
            
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-success/5 border border-success/20 rounded-2xl p-6 text-center text-success flex flex-col items-center gap-3"
              >
                <CheckCircle2 className="w-12 h-12 text-success" />
                <h4 className="font-bold text-lg text-dark">Estimate Request Received!</h4>
                <p className="text-sm text-medium-gray leading-relaxed">
                  We have received your estimate request. A plumber will review the details and reach out within 1 business hour.
                </p>
                <Button variant="outline" size="sm" onClick={() => setStatus('idle')} className="mt-2">
                  Request Another Estimate
                </Button>
              </motion.div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {status === 'error' && (
                  <div className="bg-error/5 border border-error/20 rounded-2xl p-3 text-error text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Failed to submit. Please try again.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      id="estimate-name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      disabled={status === 'loading'}
                      className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${
                        errors.name
                          ? 'border-error focus:ring-2 focus:ring-error/20'
                          : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
                      }`}
                      aria-label="Your name"
                    />
                    {errors.name && <p className="text-[10px] text-error mt-0.5 ml-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      id="estimate-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      disabled={status === 'loading'}
                      className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${
                        errors.phone
                          ? 'border-error focus:ring-2 focus:ring-error/20'
                          : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
                      }`}
                      aria-label="Phone number"
                    />
                    {errors.phone && <p className="text-[10px] text-error mt-0.5 ml-1">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <select
                    id="estimate-service"
                    value={formData.service}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    className={`w-full px-4 py-3 rounded-xl border outline-none text-sm text-dark transition-all ${
                      errors.service
                        ? 'border-error focus:ring-2 focus:ring-error/20'
                        : 'border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20'
                    }`}
                    aria-label="Service required"
                  >
                    <option value="" disabled>Select a Service</option>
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
                  {errors.service && <p className="text-[10px] text-error mt-0.5 ml-1">{errors.service}</p>}
                </div>
                <textarea
                  id="estimate-message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Briefly describe your plumbing issue..."
                  disabled={status === 'loading'}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-light-gray focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none transition-all"
                  aria-label="Describe your issue"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={status === 'loading'}
                  icon={status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                >
                  {status === 'loading' ? 'Submitting...' : 'Get My Free Estimate'}
                </Button>
                <p className="text-xs text-medium-gray text-center">
                  We&apos;ll respond within 1 hour during business hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
