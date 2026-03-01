'use client';

import { motion } from 'framer-motion';
import { BookOpen, Cpu, Users } from 'lucide-react';

const items = [
  {
    icon: BookOpen,
    title: 'Evidence-Based Practice',
    description:
      'Every treatment plan is grounded in the latest research. We combine clinical expertise with proven protocols for measurable, lasting outcomes.',
  },
  {
    icon: Cpu,
    title: 'State-of-the-Art Equipment',
    description:
      'Our clinics are equipped with modern technology to support accurate assessment and effective rehabilitation—from diagnostics to recovery.',
  },
  {
    icon: Users,
    title: 'Expert Manual Therapists',
    description:
      'Our team holds advanced certifications in manual therapy and movement rehab. You work one-on-one with specialists, not assistants.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Why Choose Platinum Rehab
          </h2>
          <p className="mt-4 text-lg text-platinum">
            Clinical excellence meets personalized care. Here’s what sets us apart.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {items.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              variants={item}
              className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100 hover:border-action-blue/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex rounded-xl bg-action-blue/10 p-3 text-action-blue mb-6">
                <Icon className="h-7 w-7" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold text-navy mb-3">{title}</h3>
              <p className="text-platinum leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
