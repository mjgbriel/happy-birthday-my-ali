import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Ambient floating hearts, sparkles, and soft luminous orbs across the experience.
 */
export function FloatingAmbientEffects({ burstTrigger = 0 }) {
  const [burstHearts, setBurstHearts] = useState([]);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 5.7 + 3) % 96}%`,
        size: 10 + (i % 5) * 4,
        duration: 12 + (i % 7) * 2.5,
        delay: (i % 6) * 1.4,
        isSparkle: i % 3 === 0,
        opacity: 0.16 + (i % 4) * 0.07,
      })),
    []
  );

  // Spawn temporary extra floating hearts when user triggers surprises
  useEffect(() => {
    if (!burstTrigger) return;
    const spawned = Array.from({ length: 18 }, (_, idx) => ({
      id: `${burstTrigger}-${idx}`,
      left: 8 + Math.random() * 84,
      size: 16 + Math.random() * 18,
      duration: 2.8 + Math.random() * 1.8,
      drift: (Math.random() - 0.5) * 140,
    }));
    setBurstHearts(spawned);
    const timer = window.setTimeout(() => setBurstHearts([]), 4800);
    return () => window.clearTimeout(timer);
  }, [burstTrigger]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {/* Ambient soft glowing orbs */}
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-rose-200/35 blur-3xl" />
      <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-[#e8bfb4]/30 blur-3xl" />
      <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-pink-200/25 blur-3xl" />

      {/* Continuous subtle rising hearts and sparkles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '108vh', opacity: 0, rotate: -10 }}
          animate={{
            y: '-12vh',
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [0, 14, -10, 8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left, fontSize: `${p.size}px` }}
          className="absolute select-none text-rose-400"
        >
          {p.isSparkle ? '✦' : '♥'}
        </motion.div>
      ))}

      {/* Celebration burst hearts */}
      <AnimatePresence>
        {burstHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '92vh', x: 0, opacity: 0, scale: 0.4 }}
            animate={{
              y: '-10vh',
              x: heart.drift,
              opacity: [0, 0.95, 0.85, 0],
              scale: [0.5, 1.2, 1],
              rotate: [-12, 16, -8],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: 'easeOut' }}
            style={{ left: `${heart.left}%`, fontSize: `${heart.size}px` }}
            className="absolute select-none text-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.45)]"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Interactive romantic cursor sparkle trail on desktop pointers.
 */
export function InteractiveCursorEffect() {
  const [trail, setTrail] = useState([]);
  const [pointer, setPointer] = useState({ x: -100, y: -100, visible: false });

  useEffect(() => {
    // Respect touch devices & reduced motion
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let lastSpawn = 0;
    const handleMove = (e) => {
      setPointer({ x: e.clientX, y: e.clientY, visible: true });
      const now = Date.now();
      if (now - lastSpawn < 55) return;
      lastSpawn = now;

      const id = `${now}-${Math.random()}`;
      const symbols = ['✦', '♥', '✧'];
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      setTrail((prev) => [
        ...prev.slice(-10),
        {
          id,
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          symbol,
        },
      ]);

      window.setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    const handleLeave = () => setPointer((p) => ({ ...p, visible: false }));

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!pointer.visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <div
        className="fixed h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/20 blur-[2px] transition-transform duration-75"
        style={{ left: pointer.x, top: pointer.y }}
      />
      <AnimatePresence>
        {trail.map((item) => (
          <motion.span
            key={item.id}
            initial={{ opacity: 0.85, scale: 0.8, y: 0 }}
            animate={{ opacity: 0, scale: 1.45, y: -18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ left: item.x, top: item.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2 select-none text-xs text-rose-500"
          >
            {item.symbol}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
