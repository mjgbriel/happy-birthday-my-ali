import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, RotateCcw, Heart } from 'lucide-react';

export default function PersonalizeModal({ isOpen, config, onClose, onSave, onReset }) {
  const [form, setForm] = useState(config);

  useEffect(() => {
    if (isOpen) setForm(config);
  }, [isOpen, config]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Personalize birthday website"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c070f]/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-rose-200/70 pb-4">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
                <h3 className="font-display text-2xl font-bold text-[#3a1621]">
                  Personalize Your Surprise
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close personalization modal"
                className="rounded-full p-2 text-[#6d3b47] hover:bg-rose-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7a4b57]">
                  Her Name
                </label>
                <input
                  type="text"
                  value={form.girlfriendName}
                  onChange={(e) => setForm({ ...form, girlfriendName: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white/90 px-4 py-2.5 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7a4b57]">
                  Your Signature Name
                </label>
                <input
                  type="text"
                  value={form.senderName}
                  onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white/90 px-4 py-2.5 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7a4b57]">
                  Relationship Start Date (for Love Counter)
                </label>
                <input
                  type="date"
                  value={(form.relationshipStartDate || '').slice(0, 10)}
                  onChange={(e) =>
                    setForm({ ...form, relationshipStartDate: `${e.target.value}T00:00:00` })
                  }
                  className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white/90 px-4 py-2.5 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7a4b57]">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  value={form.heroSubtitle}
                  onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white/90 px-4 py-2.5 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7a4b57]">
                  Final Birthday Message
                </label>
                <textarea
                  rows={3}
                  value={form.finalMessage}
                  onChange={(e) => setForm({ ...form, finalMessage: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white/90 px-4 py-2.5 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    const fresh = onReset();
                    setForm(fresh);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-[#6d3b47] hover:bg-rose-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Defaults
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full rose-gold-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md"
                >
                  <Check className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
