import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';

export default function HeroSection({ config, isRevealed, onOpenSurprise }) {
  const [countdownStep, setCountdownStep] = useState(3);
  const [introReady, setIntroReady] = useState(false);

  // Graceful countdown-style entrance animation (3 -> 2 -> 1 -> Ready!)
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setCountdownStep(2), 550),
      window.setTimeout(() => setCountdownStep(1), 1100),
      window.setTimeout(() => {
        setCountdownStep(0);
        setIntroReady(true);
      }, 1650),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6"
    >
      {/* Layered ethereal radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 232, 236, 0.58) 42%, rgba(255, 249, 247, 0.2) 78%)',
        }}
      />

      {/* Decorative rotating rose-gold halo rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[460px] w-[460px] rounded-full border border-rose-300/30 sm:h-[620px] sm:w-[620px]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-[#c98a7c]/35 sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        {/* Countdown-style entrance badge */}
        <div className="mb-6 flex justify-center">
          <AnimatePresence mode="wait">
            {!introReady ? (
              <motion.div
                key={`count-${countdownStep}`}
                initial={{ opacity: 0, scale: 0.65, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.25, y: -8 }}
                transition={{ duration: 0.32 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-rose-200 bg-white/85 px-5 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-rose-600 shadow-sm backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-rose-500" />
                <span>Preparing Your Surprise • {countdownStep}</span>
              </motion.div>
            ) : (
              <motion.div
                key="ready-pill"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-rose-200/90 bg-white/85 px-5 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#9e5f53] shadow-sm backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-rose-500" />
                <span>A Journey of Us • Birthday Edition</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Animated Glowing Heart Centerpiece */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 via-white to-[#f7dfd9] shadow-[0_0_50px_rgba(225,29,72,0.22)] ring-1 ring-rose-200/80 sm:h-28 sm:w-28"
        >
          <Heart className="h-12 w-12 fill-rose-500 text-rose-500 animate-heartbeat sm:h-14 sm:w-14" />
        </motion.div>

        {/* Large Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-4xl font-bold tracking-tight text-[#3a1621] sm:text-6xl md:text-7xl leading-[1.06]"
        >
          <span className="rose-gold-text">{config.heroTitle}</span>
        </motion.h1>

        {/* Her Name Beautifully Displayed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.32 }}
          className="mt-4 sm:mt-5"
        >
          <p className="font-handwriting text-4xl text-rose-600 drop-shadow-sm sm:text-5xl md:text-6xl">
            {config.girlfriendName}
          </p>
        </motion.div>

        {/* Romantic Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.48 }}
          className="mx-auto mt-5 max-w-2xl font-display text-xl italic text-[#6d3b47] sm:text-2xl"
        >
          “{config.heroSubtitle}”
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full rose-gold-gradient px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_40px_-10px_rgba(201,24,74,0.55)] transition focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300 sm:px-10 sm:py-4.5 sm:text-base"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative z-10">
              {isRevealed ? 'CELEBRATE AGAIN ❤️' : 'OPEN YOUR SURPRISE ❤️'}
            </span>
          </motion.button>

          {isRevealed && (
            <motion.a
              href="#memories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#8d525f] hover:text-rose-600 transition"
            >
              <span>Scroll Through Our Story</span>
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </motion.a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
