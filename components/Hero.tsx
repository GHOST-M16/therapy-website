'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row">
      {/* Left: Copy */}
      <div className="flex-1 flex items-center justify-center md:justify-end md:pr-12 lg:pr-20 pt-24 md:pt-0 px-4 sm:px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-xl text-center md:text-left"
        >
          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight"
          >
            Elite Recovery for{' '}
            <span className="text-action-blue">Every Body</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 text-lg sm:text-xl text-platinum max-w-md mx-auto md:mx-0"
          >
            One-on-one physiotherapy tailored to you. Manual therapy, movement-based
            rehab, and sports-specific conditioning—delivered by experts who treat
            athletes and everyday achievers alike.
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
            <Link
              href="/book"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-action-blue text-white font-semibold hover:bg-action-blue/90 transition-colors shadow-lg shadow-action-blue/25"
            >
              Schedule Your Assessment
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-navy text-navy font-semibold hover:bg-navy hover:text-white transition-colors"
            >
              Our Services
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Right: Image */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-screen bg-navy">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute inset-0"
        >
          <div className="relative w-full h-full">
            <Image
              src="https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
              alt="Physiotherapist guiding an athlete through movement in a modern rehab studio"
              fill
              priority
              className="object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-navy/60 to-platinum/20" />

            <div className="absolute bottom-8 left-1/2 md:left-10 md:right-auto -translate-x-1/2 md:translate-x-0 max-w-sm bg-white/10 border border-white/25 backdrop-blur-xl rounded-2xl p-4 text-white text-sm flex items-center gap-3">
              <div className="h-9 w-9 rounded-full border border-white/40 bg-navy/40 flex items-center justify-center text-xs font-semibold">
                1:1
              </div>
              <p className="leading-snug">
                Manual therapy, movement-based rehab, and sports-specific conditioning — all in a one-on-one setting.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
