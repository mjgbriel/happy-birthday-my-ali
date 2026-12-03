import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen, Pencil, Check, RotateCcw, Sparkles } from 'lucide-react';

export default function LoveLetter({ letterText, senderName, girlfriendName, onUpdateLetter }) {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftLetter, setDraftLetter] = useState(letterText);

  useEffect(() => {
    setDraftLetter(letterText);
  }, [letterText]);

  // Smooth typing animation when envelope opens
  useEffect(() => {
    if (!isOpen || isEditing) return;
    if (displayedCount >= letterText.length) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const timer = window.setTimeout(() => {
      setDisplayedCount((c) => Math.min(letterText.length, c + 2));
    }, 22);

    return () => window.clearTimeout(timer);
  }, [isOpen, isEditing, displayedCount, letterText]);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      setDisplayedCount(0);
    }
  };

  const handleReplay = () => {
    setDisplayedCount(0);
  };

  const handleFinishTyping = () => {
    setDisplayedCount(letterText.length);
    setIsTyping(false);
  };

  const handleSave = () => {
    const trimmed = draftLetter.trim();
    if (trimmed) {
      onUpdateLetter(trimmed);
      setDisplayedCount(trimmed.length);
    }
    setIsEditing(false);
  };

  return (
    <section id="letter" className="relative z-20 mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-rose-600 shadow-sm">
          <MailOpen className="h-3.5 w-3.5" />
          Personal Message
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-[#3a1621] sm:text-5xl">
          A Letter Written Just for <span className="rose-gold-text italic">You</span>
        </h2>
        <p className="mt-3 text-base text-[#6e404c] sm:text-lg">
          {isOpen
            ? 'Every word comes straight from my heart.'
            : 'Tap the sealed envelope below to read my birthday letter to you.'}
        </p>
      </motion.div>

      <div className="mt-14 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Interactive Closed Envelope */
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleOpenEnvelope}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.45 }}
              aria-label="Open love letter envelope"
              className="group relative w-full max-w-md cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300 rounded-3xl"
            >
              <div className="relative overflow-hidden rounded-3xl border border-rose-200/90 bg-gradient-to-br from-[#fff5f2] via-[#fde7e3] to-[#f7d6cf] p-8 pt-14 pb-12 shadow-[0_28px_60px_-18px_rgba(158,95,83,0.42)]">
                {/* Envelope Top Flap Triangle */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/70 to-rose-100/60 transition-transform duration-500 origin-top group-hover:-translate-y-1"
                  style={{ clipPath: 'polygon(0 0, 50% 90%, 100% 0)' }}
                />

                {/* Wax Heart Seal */}
                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full rose-gold-gradient text-white shadow-[0_10px_30px_rgba(201,24,74,0.45)] ring-4 ring-white/80 transition duration-300 group-hover:scale-110">
                  <Heart className="h-9 w-9 fill-current animate-heartbeat" />
                </div>

                <p className="mt-6 font-handwriting text-3xl text-[#5a2231]">
                  For {girlfriendName}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-rose-600">
                  Tap to Break the Seal &amp; Read ❤️
                </p>
              </div>
            </motion.button>
          ) : (
            /* Opened Handwritten Love Letter Card */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-rose-200/80 bg-gradient-to-b from-[#fffdfb] to-[#fff4f2] p-6 shadow-[0_32px_70px_-20px_rgba(128,15,47,0.28)] sm:p-12"
            >
              {/* Subtle lined paper ambiance */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage: 'linear-gradient(to bottom, transparent 35px, #f2d5d0 36px)',
                  backgroundSize: '100% 36px',
                }}
              />

              {/* Glowing Heart Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-rose-200/60 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600 shadow-inner">
                    <Heart className="h-6 w-6 fill-rose-500 text-rose-500 animate-heartbeat" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-bold text-[#3a1621]">
                      To {girlfriendName}
                    </p>
                    <p className="text-xs font-medium uppercase tracking-widest text-[#9e5f53]">
                      Birthday Keepsake Letter
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isTyping && (
                    <button
                      type="button"
                      onClick={handleFinishTyping}
                      className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      Show All
                    </button>
                  )}
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={handleReplay}
                      title="Replay typing animation"
                      aria-label="Replay typing animation"
                      className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#6d3b47] border border-rose-200 hover:bg-rose-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Replay
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsEditing((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#6d3b47] border border-rose-200 hover:bg-rose-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {isEditing ? 'Cancel' : 'Edit Letter'}
                  </button>
                </div>
              </div>

              {/* Letter Body */}
              <div className="relative z-10 mt-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <textarea
                      rows={11}
                      value={draftLetter}
                      onChange={(e) => setDraftLetter(e.target.value)}
                      aria-label="Edit love letter message"
                      className="w-full rounded-2xl border border-rose-200 bg-white/95 p-4 font-handwriting text-2xl leading-relaxed text-[#471d29] focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleSave}
                        className="inline-flex items-center gap-2 rounded-full rose-gold-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md"
                      >
                        <Check className="h-4 w-4" />
                        Save My Letter
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="min-h-[240px] whitespace-pre-line font-handwriting text-2xl leading-[1.65] text-[#471d29] sm:text-[1.85rem]">
                    {letterText.slice(0, displayedCount)}
                    {isTyping && (
                      <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-rose-500 align-middle" />
                    )}
                  </div>
                )}

                {!isEditing && (
                  <div className="mt-8 flex items-center justify-between border-t border-rose-200/50 pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
                      <Sparkles className="h-3.5 w-3.5" />
                      Sealed With Love
                    </span>
                    <p className="font-handwriting text-3xl text-rose-600">
                      — {senderName} ❤️
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
