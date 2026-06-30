'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    setStatus('loading');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-white" aria-label="Newsletter">
      <Container narrow>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-cta rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Get Plumbing Tips & Exclusive Offers
            </h2>
            <p className="text-white/70 mb-8 max-w-lg mx-auto">
              Subscribe to our newsletter for seasonal plumbing tips, maintenance reminders, and exclusive discounts. No spam, ever.
            </p>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white max-w-md mx-auto flex flex-col items-center gap-2"
              >
                <CheckCircle2 className="w-10 h-10 text-success" />
                <p className="font-bold text-base">Subscription Successful!</p>
                <p className="text-sm text-white/80">Thank you for subscribing to our newsletter.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-xs underline text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  Subscribe another email
                </button>
              </motion.div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative" onSubmit={handleSubscribe}>
                <div className="flex-1 flex flex-col items-start gap-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    disabled={status === 'loading'}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm ${
                      error ? 'border-error' : 'border-white/20'
                    }`}
                    aria-label="Email address"
                  />
                  {error && <p className="text-xs text-error font-medium pl-1">{error}</p>}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-accent/25 cursor-pointer h-[50px] sm:h-auto"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Subscribe
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
