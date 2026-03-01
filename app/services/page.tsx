'use client';

import Image from 'next/image';
import { ServiceCard } from '@/components/ServiceCard';
import { Activity, Brain, Bone, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

const PLATINUM_SERVICES = [
  {
    title: 'Sports Injury',
    description:
      'Return-to-play focused rehab for athletes. We combine manual therapy and sports-specific conditioning so you get back to competition stronger and safer.',
    icon: Activity,
  },
  {
    title: 'Neurological Rehab',
    description:
      "Specialist support for stroke and Parkinson's. Evidence-based, movement-led programmes to improve function, balance, and independence.",
    icon: Brain,
  },
  {
    title: 'Musculoskeletal',
    description:
      'Targeted care for back, neck, and joint pain. From diagnosis to long-term management, we help you move better with less discomfort.',
    icon: Bone,
  },
  {
    title: 'Post-Surgical Recovery',
    description:
      'Guided rehabilitation after surgery. Structured, phased programmes to restore strength, mobility, and confidence with one-on-one oversight.',
    icon: HeartPulse,
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-24 md:pt-28 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="relative h-56 md:h-72 rounded-3xl overflow-hidden bg-navy">
            <Image
              src="https://images.pexels.com/photos/837623/pexels-photo-837623.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
              alt="Physiotherapist working on a patient's shoulder in a modern clinic"
              fill
              className="object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-transparent" />
            <div className="relative z-10 h-full flex items-center px-6 md:px-10 lg:px-14">
              <div className="max-w-xl text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200/90">
                  Manual Therapy · Movement Rehab · Sports Conditioning
                </p>
                <p className="mt-3 text-lg md:text-xl font-medium text-slate-50">
                  Precision physiotherapy built around your body, your sport, and your surgery timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-navy">
            The Platinum Four
          </h1>
          <p className="mt-4 text-lg text-platinum">
            Our core specialties: manual therapy, movement-based rehab, and
            sports-specific conditioning—tailored to your goals.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {PLATINUM_SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
