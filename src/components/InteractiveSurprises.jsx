import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Gift,
  Heart,
  Sparkles,
  RefreshCw,
  Calendar,
  Check,
  Pencil,
} from 'lucide-react';

function computeElapsed(startIso) {
  const start = new Date(startIso);
  const now = new Date();
  if (Number.isNaN(start.getTime()) || start > now) {
    return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
  }

  const diffMs = now.getTime() - start.getTime();
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);
  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { years, days, hours, minutes, seconds, totalDays };
}

export default function InteractiveSurprises({ config, onUpdateStartDate, onTriggerSurprise }) {
  // Animated Love Counter
  const [elapsed, setElapsed] = useState(() => computeElapsed(config.relationshipStartDate));
  const [editingDate, setEditingDate] = useState(false);
  const [dateInput, setDateInput] = useState(config.relationshipStartDate.slice(0, 10));

  useEffect(() => {
    setElapsed(computeElapsed(config.relationshipStartDate));
    const timer = window.setInterval(() => {
      setElapsed(computeElapsed(config.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.relationshipStartDate]);

  // Random Romantic Messages Generator
  const messages = config.romanticMessages || [];
  const [msgIndex, setMsgIndex] = useState(0);

  const nextRomanticMessage = () => {
    if (messages.length <= 1) return;
    let next = Math.floor(Math.random() * messages.length);
    if (next === msgIndex) next = (msgIndex + 1) % messages.length;
    setMsgIndex(next);
  };

  // Interactive Gift Box
  const [giftOpened, setGiftOpened] = useState(false);
  const [giftIndex, setGiftIndex] = useState(0);
  const gifts = config.giftSurprises || [];

  const handleOpenGift = () => {
    if (!giftOpened) {
      setGiftOpened(true);
      onTriggerSurprise();
    } else {
      setGiftIndex((prev) => (prev + 1) % gifts.length);
      onTriggerSurprise();
    }
  };

  const saveDate = () => {
    if (dateInput) {
      onUpdateStartDate(`${dateInput}T00:00:00`);
    }
    setEditingDate(false);
  };

  const counterUnits = [
    { label: 'Years', value: elapsed.years },
    { label: 'Days', value: elapsed.days },
    { label: 'Hours', value: elapsed.hours },
    { label: 'Minutes', value: elapsed.minutes },
    { label: 'Seconds', value: elapsed.seconds },
  ];

  return (
    <section id="surprises" className="relative z-20 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-rose-600 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Little Sparks of Magic
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-[#3a1621] sm:text-5xl">
          Every Second With You <span className="rose-gold-text italic">Counts</span>
        </h2>
      </motion.div>

      {/* Animated Love Counter */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-card shimmer-border mt-14 rounded-[2rem] p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl rose-gold-gradient text-white shadow-md">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-[#3a1621] sm:text-3xl">
                Our Love Counter
              </h3>
              <p className="text-xs font-medium uppercase tracking-widest text-[#9e5f53]">
                {elapsed.totalDays.toLocaleString()} Beautiful Days Together &amp; Counting
              </p>
            </div>
          </div>

          {editingDate ? (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                aria-label="Edit relationship start date"
                className="rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-medium text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <button
                type="button"
                onClick={saveDate}
                className="inline-flex items-center gap-1 rounded-full rose-gold-gradient px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                <Check className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingDate(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-xs font-semibold text-[#5c2c38] transition hover:bg-rose-50"
            >
              <Calendar className="h-3.5 w-3.5 text-rose-500" />
              <span>Start Date: {config.relationshipStartDate.slice(0, 10)}</span>
              <Pencil className="h-3 w-3 opacity-60" />
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {counterUnits.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-rose-100 bg-gradient-to-b from-white to-rose-50/70 p-4 text-center shadow-sm"
            >
              <div className="font-display text-3xl font-bold text-rose-600 sm:text-4xl">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7a4b57]">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Two-column Interactive Cards: Gift Box & Romantic Messages Generator */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Surprise Gift Box */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-card shimmer-border flex flex-col items-center justify-between rounded-[2rem] p-8 text-center"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
              <Gift className="h-3.5 w-3.5" />
              Birthday Gift Box
            </span>
            <h3 className="mt-3 font-display text-3xl font-bold text-[#3a1621]">
              A Little Gift For You
            </h3>
          </div>

          <div className="my-8 flex min-h-[180px] w-full items-center justify-center">
            <AnimatePresence mode="wait">
              {!giftOpened ? (
                <motion.button
                  key="wrapped-gift"
                  type="button"
                  onClick={handleOpenGift}
                  whileHover={{ scale: 1.07, rotate: [-1, 2, -2, 0] }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Open birthday gift box"
                  className="group relative flex flex-col items-center focus:outline-none"
                >
                  {/* Animated Lid */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 h-8 w-36 rounded-xl bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500 shadow-lg"
                  >
                    <div className="absolute left-1/2 -top-4 h-5 w-10 -translate-x-1/2 rounded-full border-4 border-[#f5d0c5] bg-rose-600" />
                  </motion.div>
                  {/* Box Body */}
                  <div className="relative -mt-1 flex h-24 w-32 items-center justify-center rounded-b-2xl bg-gradient-to-b from-rose-600 to-rose-800 shadow-[0_20px_40px_-10px_rgba(201,24,74,0.55)]">
                    <div className="absolute inset-y-0 w-5 bg-[#f5d0c5]" />
                    <Heart className="relative z-10 h-7 w-7 fill-white text-white drop-shadow" />
                  </div>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
                    Tap to Unwrap ❤️
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  key={`opened-gift-${giftIndex}`}
                  initial={{ opacity: 0, scale: 0.8, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, type: 'spring' }}
                  className="w-full max-w-md rounded-2xl border border-rose-200 bg-gradient-to-br from-white to-rose-50 p-6 shadow-inner"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full rose-gold-gradient text-white shadow">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-bold text-[#3a1621]">
                    {gifts[giftIndex]?.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c3540]">
                    {gifts[giftIndex]?.note}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleOpenGift}
            className="inline-flex items-center gap-2 rounded-full rose-gold-gradient px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03] active:scale-95"
          >
            <Gift className="h-4 w-4" />
            {giftOpened ? 'Open Another Gift Note' : 'Unwrap Your Gift ❤️'}
          </button>
        </motion.div>

        {/* Random Romantic Messages Generator */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card shimmer-border flex flex-col items-center justify-between rounded-[2rem] p-8 text-center"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
              <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
              Love Notes Jar
            </span>
            <h3 className="mt-3 font-display text-3xl font-bold text-[#3a1621]">
              Why I Adore You
            </h3>
          </div>

          <div className="my-8 flex min-h-[180px] w-full items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={msgIndex}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="max-w-md rounded-2xl border border-rose-200/80 bg-white/85 px-6 py-7 shadow-sm"
              >
                <p className="font-display text-2xl italic leading-relaxed text-[#471d29]">
                  “{messages[msgIndex] || 'You mean everything to me.'}”
                </p>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={nextRomanticMessage}
            className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-700 shadow-sm transition hover:bg-rose-50 hover:scale-[1.03] active:scale-95"
          >
            <RefreshCw className="h-4 w-4" />
            Draw Another Sweet Note
          </button>
        </motion.div>
      </div>
    </section>
  );
}
