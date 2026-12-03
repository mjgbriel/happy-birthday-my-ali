import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function FinalSurprise({ config, onGrandSurprise }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 4.3 + 2) % 98}%`,
        size: 14 + (idx % 5) * 5,
        duration: 8 + (idx % 6) * 2.1,
        delay: (idx % 7) * 0.9,
        sway: (idx % 2 === 0 ? 1 : -1) * (25 + (idx % 4) * 14),
        rotateStart: (idx * 35) % 360,
      })),
    []
  );

  return (
    <section
      id="finale"
      className="relative z-20 flex min-h-screen items-center justify-center overflow-hidden px-4 py-28 text-white sm:px-6"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #6a132e 0%, #3d0919 48%, #1e050d 100%)',
      }}
    >
      {/* Glowing Heart Halo Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 blur-[110px]"
      />

      {/* Animated Falling Rose Petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: '-10vh', x: 0, rotate: petal.rotateStart, opacity: 0 }}
            animate={{
              y: '110vh',
              x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
              rotate: petal.rotateStart + 260,
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.25,
            }}
            className="absolute rounded-tl-[85%] rounded-tr-[25%] rounded-bl-[25%] rounded-br-[85%] bg-gradient-to-br from-rose-300 via-rose-500 to-rose-800 shadow-[0_0_12px_rgba(244,63,94,0.4)]"
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="glass-dark relative z-10 mx-auto max-w-4xl rounded-[2.5rem] px-6 py-14 text-center sm:px-14 sm:py-20"
      >
        {/* Glowing Hearts Cluster */}
        <div className="mb-7 flex items-center justify-center gap-4">
          <Heart className="h-6 w-6 fill-rose-300/80 text-rose-300 animate-float-slow" />
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/20 ring-1 ring-rose-300/40 shadow-[0_0_45px_rgba(244,63,94,0.55)]">
            <Heart className="h-10 w-10 fill-rose-400 text-rose-400 animate-heartbeat" />
          </div>
          <Heart className="h-6 w-6 fill-rose-300/80 text-rose-300 animate-float-slow" />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-rose-200">
          <Sparkles className="h-3.5 w-3.5" />
          Forever &amp; Always
        </span>

        <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-wide text-white sm:text-5xl md:text-6xl">
          {config.finalQuote}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-rose-100/90 sm:text-xl">
          {config.finalMessage}
        </p>

        <p className="mt-6 font-handwriting text-3xl text-rose-300 sm:text-4xl">
          Happy Birthday, {config.girlfriendName} ❤️
        </p>

        <motion.button
          type="button"
          onClick={onGrandSurprise}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full rose-gold-gradient px-9 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-[0_18px_45px_rgba(244,63,94,0.6)] ring-2 ring-rose-200/40 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300 sm:text-base"
        >
          <Sparkles className="h-5 w-5" />
          ONE MORE SURPRISE
        </motion.button>
      </motion.div>
    </section>
  );
}
