import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Sparkles, SlidersHorizontal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'memories', label: 'Our Memories' },
  { id: 'cinema', label: 'Our Video' },
  { id: 'timeline', label: 'Love Story' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'surprises', label: 'Surprises' },
];

export default function Navbar({ girlfriendName, onOpenPersonalize, onCelebrate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-card shadow-lg shadow-rose-900/10'
              : 'bg-white/55 backdrop-blur-md border border-white/70'
          }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-full px-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full rose-gold-gradient text-white shadow-md shadow-rose-500/25">
              <Heart className="h-4 w-4 fill-current" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide text-[#471d29] sm:text-xl">
              {girlfriendName}
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#5c2c38] transition-colors hover:bg-rose-100/70 hover:text-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCelebrate}
              title="Trigger confetti celebration"
              aria-label="Trigger confetti celebration"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 border border-rose-200/80 transition hover:bg-rose-100 hover:scale-[1.03] active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-rose-500" />
              Celebrate
            </button>

            <button
              type="button"
              onClick={onOpenPersonalize}
              title="Personalize names, dates, and messages"
              aria-label="Personalize website details"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#5c2c38] border border-rose-200/70 shadow-sm transition hover:bg-rose-50 hover:text-rose-700"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Personalize</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-800 lg:hidden hover:bg-rose-100"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="glass-card mt-2.5 rounded-3xl p-4 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="rounded-2xl px-4 py-2.5 text-left text-sm font-medium text-[#4e2430] transition hover:bg-rose-100/70 hover:text-rose-700"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onCelebrate();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl rose-gold-gradient py-2.5 text-sm font-semibold text-white shadow-md"
              >
                <Sparkles className="h-4 w-4" />
                Confetti Celebration
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
