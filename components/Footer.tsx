'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, FileText } from 'lucide-react';

const CONTACT = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'No.18, Jalan Kiara 3, Mont Kiara, Kuala Lumpur, Malaysia',
    href: 'https://www.google.com/maps/search/No.18+Jalan+Kiara+3+Mont+Kiara+Kuala+Lumpur',
    external: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '017-880 4493',
    href: 'tel:+60178804493',
    external: false,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'platinumrehabsolutions@gmail.com',
    href: 'mailto:platinumrehabsolutions@gmail.com',
    external: false,
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'platinumphysio.com.my',
    href: 'https://platinumphysio.com.my',
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-navy font-semibold text-lg mb-2">Our Locations:</h3>
            <hr className="border-slate-200 mb-4" />
            <p className="text-platinum text-sm md:text-base">
              <span className="text-navy font-medium">Mont Kiara</span>
              {' | '}
              <span className="text-navy font-medium">Bangsar</span>
              {' | '}
              <span className="text-navy font-medium">Bukit Damansara</span>
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3 text-platinum">
              <FileText className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <span className="text-navy">
                <strong>Page</strong> · Physiotherapist
              </span>
            </div>
            {CONTACT.map((item) => {
              const Icon = item.icon;
              const linkClass =
                'flex items-start gap-3 text-platinum hover:text-action-blue transition-colors';
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={linkClass}
                >
                  <Icon className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="text-navy">{item.value}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm"
        >
          <p>© {new Date().getFullYear()} Platinum Rehab. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
