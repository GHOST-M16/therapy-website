'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/why-us', label: 'Why Us' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/book', label: 'Book Assessment' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy/80 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-white/75 backdrop-blur-md border-b border-slate-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              className={`text-xl md:text-2xl font-semibold tracking-tight transition-colors ${
                isScrolled ? 'text-white' : 'text-navy'
              }`}
            >
              Platinum <span className={isScrolled ? 'text-platinum' : 'text-action-blue'}>Rehab</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isScrolled ? 'text-slate-300 hover:text-white' : 'text-navy/80 hover:text-navy'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book"
                className="px-4 py-2 rounded-lg bg-action-blue text-white text-sm font-medium hover:bg-action-blue/90 transition-colors"
              >
                Book Now
              </Link>
            </nav>

            <button
              type="button"
              aria-label="Toggle menu"
              className={`md:hidden p-2 ${isScrolled ? 'text-white' : 'text-navy'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 md:hidden pt-20 bg-navy/95 backdrop-blur-xl border-t border-white/10"
          >
            <nav className="flex flex-col items-center gap-6 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-slate-300 hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book"
                className="px-6 py-3 rounded-lg bg-action-blue text-white font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
