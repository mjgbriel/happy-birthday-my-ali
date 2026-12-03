import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Camera,
  Heart,
  CalendarHeart,
  Compass,
  Pencil,
  Check,
  X,
} from 'lucide-react';

const ICON_MAP = {
  sparkles: Sparkles,
  camera: Camera,
  heart: Heart,
  calendar: CalendarHeart,
  compass: Compass,
};

export default function LoveTimeline({ milestones, onUpdateMilestone }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ date: '', title: '', message: '' });

  const startEdit = (item) => {
    setEditingId(item.id);
    setDraft({ date: item.date, title: item.title, message: item.message });
  };

  const handleSave = (id) => {
    onUpdateMilestone(id, draft);
    setEditingId(null);
  };

  return (
    <section id="timeline" className="relative z-20 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-rose-600 shadow-sm">
          <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
          Our Love Story
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-[#3a1621] sm:text-5xl">
          Chapters Written in <span className="rose-gold-text italic">Love</span>
        </h2>
        <p className="mt-3 text-base text-[#6e404c] sm:text-lg">
          Every milestone we have lived—and you can personalize any date or note right here.
        </p>
      </motion.div>

      {/* Timeline Track */}
      <div className="relative mt-16">
        {/* Vertical Rose-Gold Line */}
        <div
          aria-hidden="true"
          className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-200 via-rose-400 to-[#c98a7c] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-12">
          {milestones.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Heart;
            const isLeft = idx % 2 === 0;
            const isEditing = editingId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.06 }}
                className={`relative flex items-start md:items-center ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-6 z-10 -translate-x-1/2 md:left-1/2">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full rose-gold-gradient text-white shadow-[0_0_25px_rgba(225,29,72,0.4)] ring-4 ring-[#fff9f7]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                </div>

                {/* Card Column */}
                <div
                  className={`ml-16 w-full md:ml-0 md:w-[calc(50%-3rem)] ${
                    isLeft ? 'md:pr-2' : 'md:pl-2'
                  }`}
                >
                  <div className="glass-card shimmer-border group relative rounded-3xl p-6 transition duration-300 hover:-translate-y-1 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-rose-100/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-700">
                          {item.category}
                        </span>
                        {!isEditing && (
                          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#9e5f53]">
                            {item.date}
                          </p>
                        )}
                      </div>

                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          aria-label={`Edit ${item.title}`}
                          className="rounded-full p-2 text-[#8d525f] opacity-70 transition hover:bg-rose-100 hover:text-rose-700 group-hover:opacity-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="mt-4 space-y-3">
                        <input
                          type="text"
                          value={draft.date}
                          onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                          placeholder="Date or label"
                          className="w-full rounded-xl border border-rose-200 bg-white/90 px-3.5 py-2 text-xs font-medium text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                        />
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                          placeholder="Milestone title"
                          className="w-full rounded-xl border border-rose-200 bg-white/90 px-3.5 py-2 text-sm font-semibold text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                        />
                        <textarea
                          rows={3}
                          value={draft.message}
                          onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                          placeholder="Romantic message..."
                          className="w-full rounded-xl border border-rose-200 bg-white/90 px-3.5 py-2 text-sm text-[#3a1621] focus:outline-none focus:ring-2 focus:ring-rose-400"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700"
                          >
                            <X className="h-3.5 w-3.5" />
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSave(item.id)}
                            className="inline-flex items-center gap-1 rounded-full rose-gold-gradient px-4 py-1.5 text-xs font-semibold text-white shadow"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[#3a1621] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#5c3540] sm:text-base">
                          {item.message}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
