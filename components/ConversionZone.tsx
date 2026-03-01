'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Sports Injury',
  'Neurological Rehab',
  'Musculoskeletal',
  'Post-Surgical Recovery',
];

const WHATSAPP_NUMBER = '60178804493';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`;

export function ConversionZone() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hi, I'd like to book an assessment.\nName: ${name}\nPhone: ${phone}\nService: ${service || 'Not specified'}`
    );
    window.open(`${WHATSAPP_LINK}?text=${message}`, '_blank');
  };

  return (
    <>
      <section id="book" className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-navy"
          >
            Schedule Your Assessment
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 text-lg text-platinum"
          >
            Fill in your details and we’ll get you started. Prefer to chat? Use
            WhatsApp below.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="mt-10 text-left space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-navy placeholder-slate-400 focus:border-action-blue focus:ring-2 focus:ring-action-blue/20 outline-none transition"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Your phone number"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-navy placeholder-slate-400 focus:border-action-blue focus:ring-2 focus:ring-action-blue/20 outline-none transition"
              />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-navy mb-2">
                Service Category
              </label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-navy focus:border-action-blue focus:ring-2 focus:ring-action-blue/20 outline-none transition bg-white"
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full mt-6 py-4 rounded-lg bg-action-blue text-white font-semibold hover:bg-action-blue/90 transition-colors shadow-lg shadow-action-blue/25"
            >
              Send via WhatsApp
            </button>
          </motion.form>
        </div>
      </section>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform md:bottom-8 pointer-events-auto"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </>
  );
}
