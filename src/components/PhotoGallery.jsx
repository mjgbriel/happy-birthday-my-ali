import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Upload,
  FolderHeart,
  Pencil,
  Check,
  Maximize2,
} from 'lucide-react';

export default function PhotoGallery({ photos, onUpdateCaption, onUploadPreview }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [editingCaption, setEditingCaption] = useState(false);
  const [draftCaption, setDraftCaption] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const fileInputRef = useRef(null);

  const featuredPhoto = photos.find((p) => p.featured) || photos[0] || null;
  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const openLightbox = (idx) => {
    setSelectedIndex(idx);
    setEditingCaption(false);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setEditingCaption(false);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
    setEditingCaption(false);
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
    setEditingCaption(false);
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const startEdit = () => {
    if (!activePhoto) return;
    setDraftTitle(activePhoto.title || '');
    setDraftCaption(activePhoto.caption || '');
    setEditingCaption(true);
  };

  const saveEdit = () => {
    if (!activePhoto) return;
    onUpdateCaption(activePhoto.id, {
      title: draftTitle.trim() || activePhoto.title,
      caption: draftCaption.trim() || activePhoto.caption,
    });
    setEditingCaption(false);
  };

  return (
    <section id="memories" className="relative z-20 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-rose-600 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Our Memories
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold text-[#3a1621] sm:text-5xl">
          Every Frame Holds a Piece of <span className="rose-gold-text italic">Us</span>
        </h2>
        <p className="mt-3 text-base text-[#6e404c] sm:text-lg">
          A collection of smiles, adventures, and quiet moments I never want to forget.
        </p>
      </motion.div>

      {/* Empty State — Graceful Folder Guide + Instant Live Preview (Zero stock photos) */}
      {photos.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card shimmer-border mx-auto mt-14 max-w-3xl rounded-3xl p-8 text-center sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shadow-inner">
            <FolderHeart className="h-8 w-8" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold text-[#3a1621] sm:text-3xl">
            Ready for Your Real Photos
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6b414c] sm:text-base">
            Place your favorite pictures inside{' '}
            <code className="rounded-md bg-rose-100/80 px-2 py-0.5 font-mono text-xs text-rose-800">
              public/assets/photos/
            </code>{' '}
            and they will appear here automatically in a masonry gallery with a featured spotlight and
            fullscreen lightbox.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => onUploadPreview(e.target.files)}
            className="hidden"
          />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full rose-gold-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:scale-[1.03] active:scale-95"
            >
              <Upload className="h-4 w-4" />
              Preview Local Photos Right Now
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Featured Photo Spotlight */}
          {featuredPhoto && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="glass-card shimmer-border mt-14 overflow-hidden rounded-[2rem] p-4 sm:p-6"
            >
              <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
                <button
                  type="button"
                  onClick={() => openLightbox(photos.findIndex((p) => p.id === featuredPhoto.id))}
                  className="group relative overflow-hidden rounded-2xl bg-rose-50 lg:col-span-7 focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300"
                >
                  <img
                    src={featuredPhoto.src}
                    alt={featuredPhoto.title}
                    className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[430px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a0e18]/50 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-rose-700 backdrop-blur-md">
                    <Maximize2 className="h-3.5 w-3.5" />
                    View Fullscreen
                  </span>
                </button>

                <div className="px-2 pb-2 lg:col-span-5 lg:pr-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                    Featured Memory
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-bold text-[#3a1621] sm:text-4xl">
                    {featuredPhoto.title}
                  </h3>
                  {featuredPhoto.date && (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#a66659]">
                      {featuredPhoto.date}
                    </p>
                  )}
                  <p className="mt-4 text-base leading-relaxed text-[#5c3540]">
                    {featuredPhoto.caption}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openLightbox(photos.findIndex((p) => p.id === featuredPhoto.id))}
                      className="inline-flex items-center gap-2 rounded-full rose-gold-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-[1.03]"
                    >
                      Open Spotlight
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/80 px-4 py-2.5 text-xs font-semibold text-[#5c2c38] transition hover:bg-rose-50"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Add More Photos
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => onUploadPreview(e.target.files)}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Masonry Photo Grid */}
          <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {photos.map((photo, index) => (
              <motion.article
                key={photo.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`Open photo ${photo.title}`}
                  className="group relative block w-full overflow-hidden rounded-3xl bg-white p-2.5 text-left shadow-[0_14px_35px_-14px_rgba(128,15,47,0.18)] ring-1 ring-rose-100 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-12px_rgba(201,24,74,0.28)] focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-400"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-rose-50">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a0e18]/75 via-[#2a0e18]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-rose-700 shadow-sm">
                        <Maximize2 className="h-3 w-3" />
                        Open Memory
                      </span>
                    </div>
                  </div>

                  <div className="px-2 pb-1.5 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#3a1621]">
                        {photo.title}
                      </h3>
                      <Heart className="h-4 w-4 shrink-0 text-rose-400 transition group-hover:fill-rose-500 group-hover:text-rose-500" />
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-[#6b414c]">{photo.caption}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </>
      )}

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#19080f]/92 p-4 backdrop-blur-xl sm:p-8"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#260d16]/90 shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-rose-100">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
                  Memory {selectedIndex + 1} of {photos.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startEdit}
                    aria-label="Edit photo caption"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-rose-100 transition hover:bg-white/20"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Caption
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-rose-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Image Stage */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/40 p-3 sm:p-6">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[64vh] w-auto rounded-2xl object-contain shadow-2xl"
                />

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white border border-white/20 transition hover:bg-rose-600 sm:left-5"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white border border-white/20 transition hover:bg-rose-600 sm:right-5"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="border-t border-white/10 px-6 py-4 text-white">
                {editingCaption ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="Photo title"
                      className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-sm text-white placeholder-rose-200/50 focus:outline-none focus:ring-2 focus:ring-rose-400"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        placeholder="Romantic caption..."
                        className="flex-1 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-sm text-white placeholder-rose-200/50 focus:outline-none focus:ring-2 focus:ring-rose-400"
                      />
                      <button
                        type="button"
                        onClick={saveEdit}
                        className="inline-flex items-center gap-1.5 rounded-xl rose-gold-gradient px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Check className="h-4 w-4" />
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h4 className="font-display text-2xl font-bold text-rose-100">
                      {activePhoto.title}
                    </h4>
                    <p className="mt-1 text-sm text-rose-200/85">{activePhoto.caption}</p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
