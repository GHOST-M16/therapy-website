'use client';

import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, BookOpen, MessageCircle, Star } from 'lucide-react';

const QUICK_LINKS = [
  { href: '/services', label: 'Our Services', icon: Activity },
  { href: '/why-us', label: 'Why Us', icon: BookOpen },
  { href: '/reviews', label: 'Reviews', icon: Star },
  { href: '/book', label: 'Book Assessment', icon: MessageCircle },
];

export default function Home() {
  return (
    <main className="pb-20 md:pb-0">
      <Hero />
      <TrustBar />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-navy">
              Explore Platinum Rehab
            </h2>
            <p className="mt-3 text-platinum">
              Find the right care and hear from our patients.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_LINKS.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <Link
                  href={link.href}
                  className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg hover:border-action-blue/30 transition-all duration-300"
                >
                  <div className="rounded-lg bg-action-blue/10 p-2.5 text-action-blue group-hover:bg-action-blue group-hover:text-white transition-colors">
                    <link.icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <span className="font-medium text-navy group-hover:text-action-blue transition-colors">
                    {link.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 ml-auto group-hover:text-action-blue group-hover:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
