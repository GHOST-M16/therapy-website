'use client';

import Link from 'next/link';

export function BookNowBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-navy text-white py-3 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
      <Link
        href="/book"
        className="block w-full py-3 rounded-lg bg-action-blue text-center font-semibold hover:bg-action-blue/90 transition-colors"
      >
        Book Now
      </Link>
    </div>
  );
}
