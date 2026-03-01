'use client';

import { motion } from 'framer-motion';

const items = [
  'ACL Recovery',
  'Stroke Rehab',
  'Post-Op Care',
  'Sports Performance',
];

const duplicated = [...items, ...items];

export function TrustBar() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      className="relative py-4 bg-navy overflow-hidden border-y border-white/10"
    >
      <div className="flex w-max animate-marquee">
        {duplicated.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="text-slate-400 font-medium text-sm md:text-base whitespace-nowrap"
          >
            Specialized in: {label}
            <span className="text-slate-600 mx-6">|</span>
          </span>
        ))}
      </div>
    </motion.section>
  );
}
