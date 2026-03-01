'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

export function ServiceCard({ title, description, icon: Icon, index }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl hover:border-action-blue/30 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-action-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative">
        <div className="mb-5 inline-flex rounded-xl bg-action-blue/10 p-3 text-action-blue group-hover:bg-action-blue group-hover:text-white transition-colors duration-300">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <h3 className="text-xl font-semibold text-navy mb-3">{title}</h3>
        <p className="text-platinum leading-relaxed">{description}</p>
      </div>
    </motion.article>
  );
}
