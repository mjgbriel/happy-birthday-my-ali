import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Film,
  Sparkles,
  Upload,
} from 'lucide-react';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function VideoCinema({ title, videos, onUploadPreview }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const uploadRef = useRef(null);

  const activeVideo = videos[activeIndex] || null;

  useEffect(() => {
    setIsPlaying(false);
    setHasStarted(false);
    setCurrentTime(0);
    setDuration(0);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [activeVideo?.src]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
      setHasStarted(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleSeek = (e) => {
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    const videoEl = videoRef.current;
    if (!document.fullscreenElement) {
      if (container?.requestFullscreen) {
        container.requestFullscreen().catch(() => {});
      } else if (videoEl?.webkitEnterFullscreen) {
        videoEl.webkitEnterFullscreen();
      }
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <section id="cinema" className="relative z-20 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-rose-600 shadow-sm">
          <Film className="h-3.5 w-3.5" />
          Our Cinema
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#3a1621] sm:text-5xl">
          {title}
        </h2>
        <p className="mt-3 text-base text-[#6e404c] sm:text-lg">
          Press play to relive the laughter, voices, and magic we captured in motion.
        </p>
      </motion.div>

      {/* Cinematic Frame */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="mt-12 rounded-[2rem] bg-gradient-to-br from-[#34111c] via-[#220a12] to-[#3f1624] p-3 shadow-[0_30px_80px_-20px_rgba(92,15,40,0.55)] ring-1 ring-rose-300/30 sm:p-5"
      >
        {!activeVideo ? (
          <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-rose-200/15 bg-gradient-to-b from-white/5 to-transparent px-6 py-16 text-center text-rose-100 sm:py-24">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 ring-1 ring-rose-300/30">
              <Film className="h-8 w-8" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              Your Video Theater Is Ready
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-rose-200/80 sm:text-base">
              Drop your MP4, WebM, or MOV videos into{' '}
              <code className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs text-rose-200">
                public/assets/videos/
              </code>{' '}
              and they will automatically appear inside this custom cinematic player.
            </p>
            <input
              ref={uploadRef}
              type="file"
              accept="video/*"
              multiple
              onChange={(e) => onUploadPreview(e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => uploadRef.current?.click()}
              className="mt-7 inline-flex items-center gap-2 rounded-full rose-gold-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.03]"
            >
              <Upload className="h-4 w-4" />
              Preview Local Video Now
            </button>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-[1.5rem] bg-black shadow-inner"
          >
            {/* Video Element */}
            <video
              ref={videoRef}
              src={activeVideo.src}
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  setDuration(videoRef.current.duration || 0);
                  videoRef.current.volume = volume;
                }
              }}
              onEnded={() => setIsPlaying(false)}
              className="aspect-video w-full cursor-pointer object-contain bg-black"
            />

            {/* Attractive Thumbnail / Poster Overlay before first play or when paused */}
            {!isPlaying && (
              <div
                onClick={togglePlay}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePlay();
                  }
                }}
                aria-label={`Play ${activeVideo.title}`}
                className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-t from-[#18060c]/85 via-[#18060c]/35 to-[#18060c]/45 p-6 text-center transition"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full rose-gold-gradient text-white shadow-[0_0_45px_rgba(244,63,94,0.6)] ring-4 ring-white/25"
                >
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </motion.div>
                {!hasStarted && (
                  <div className="mt-5 max-w-md">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Special Film
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      {activeVideo.title}
                    </h3>
                    <p className="mt-1 text-xs text-rose-100/80 sm:text-sm">
                      {activeVideo.caption}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Custom Cinematic Controls Bar */}
            <div className="bg-gradient-to-t from-black/90 via-black/75 to-transparent px-4 pb-4 pt-6 text-white sm:px-6">
              {/* Seek Slider */}
              <input
                type="range"
                min={0}
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek video timeline"
                className="mb-3 h-1.5 w-full cursor-pointer accent-rose-500"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="flex h-10 w-10 items-center justify-center rounded-full rose-gold-gradient text-white shadow-md transition hover:scale-105"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>

                  <span className="font-mono text-xs text-rose-100/90">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Volume Control */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={muted ? 'Unmute video' : 'Mute video'}
                      className="rounded-full p-2 text-rose-100 transition hover:bg-white/10"
                    >
                      {muted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={muted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Video volume"
                      className="w-20 cursor-pointer accent-rose-400 sm:w-24"
                    />
                  </div>

                  {/* Fullscreen Toggle */}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="rounded-full p-2 text-rose-100 transition hover:bg-white/10"
                  >
                    {isFullscreen ? (
                      <Minimize className="h-4 w-4" />
                    ) : (
                      <Maximize className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Playlist Switcher & Upload Option */}
        {videos.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-rose-100">
            <div className="flex flex-wrap gap-2">
              {videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    idx === activeIndex
                      ? 'rose-gold-gradient text-white shadow-md'
                      : 'bg-white/10 text-rose-200 hover:bg-white/20'
                  }`}
                >
                  {vid.title}
                </button>
              ))}
            </div>

            <div>
              <input
                ref={uploadRef}
                type="file"
                accept="video/*"
                multiple
                onChange={(e) => onUploadPreview(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => uploadRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-rose-200 transition hover:bg-white/20"
              >
                <Upload className="h-3.5 w-3.5" />
                Add Video Preview
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
