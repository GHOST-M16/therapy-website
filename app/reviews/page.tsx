'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'James L.',
    role: 'Former Athlete, ACL Recovery',
    content:
      'Platinum Rehab got me back on the field in record time. The one-on-one attention and sports-specific programme made all the difference. Highly recommend.',
    rating: 5,
    date: '2024',
  },
  {
    name: 'Sarah M.',
    role: 'Post-Stroke Rehab',
    content:
      'After my stroke I was unsure where to turn. The team here gave me a clear plan and the confidence to stick with it. My mobility has improved so much.',
    rating: 5,
    date: '2024',
  },
  {
    name: 'David K.',
    role: 'Post-Surgical Recovery',
    content:
      'Professional, evidence-based, and genuinely caring. My recovery after surgery was smooth and well-guided. Couldn\'t ask for better.',
    rating: 5,
    date: '2024',
  },
  {
    name: 'Emma T.',
    role: 'Chronic Back Pain',
    content:
      'Years of back pain finally addressed properly. Manual therapy and the right exercises have changed how I move and feel. Worth every session.',
    rating: 5,
    date: '2024',
  },
];

function ReviewCard({
  name,
  role,
  content,
  rating,
  index,
}: {
  name: string;
  role: string;
  content: string;
  rating: number;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg hover:border-action-blue/20 transition-all duration-300"
    >
      <Quote className="h-10 w-10 text-action-blue/30 mb-4" />
      <p className="text-platinum leading-relaxed mb-6">&ldquo;{content}&rdquo;</p>
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            className="h-5 w-5 fill-amber-400 text-amber-400"
            strokeWidth={1.5}
          />
        ))}
      </div>
      <p className="font-semibold text-navy">{name}</p>
      <p className="text-sm text-platinum">{role}</p>
    </motion.article>
  );
}

export default function ReviewsPage() {
  return (
    <main className="pt-24 md:pt-28 pb-20 md:pb-0">
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="relative h-56 md:h-64 rounded-3xl overflow-hidden bg-navy">
              <Image
                src="https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
                alt="Physiotherapist supporting a patient during gait training"
                fill
                className="object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-transparent" />
              <div className="relative z-10 h-full flex items-center px-6 md:px-10 lg:px-14">
                <p className="max-w-xl text-slate-50 text-lg md:text-xl font-medium">
                  Trusted by professional athletes, post-surgical patients, and individuals rebuilding movement after neurological events.
                </p>
              </div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-navy">
              What Our Patients Say
            </h1>
            <p className="mt-4 text-lg text-platinum">
              Real stories from athletes, post-surgical patients, and everyone in between.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {REVIEWS.map((review, index) => (
              <ReviewCard
                key={review.name}
                name={review.name}
                role={review.role}
                content={review.content}
                rating={review.rating}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
