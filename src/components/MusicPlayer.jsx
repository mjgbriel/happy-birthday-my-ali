import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipForward,
  ChevronUp,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { RomanticChimePlayer } from '../utils/romanticAudio';

let ytApiPromise = null;

function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') previousReady();
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(tag);
    }

    window.setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        reject(new Error('YouTube IFrame API timeout'));
      }
    }, 8000);
  });

  return ytApiPromise;
}

export default function MusicPlayer({ tracks, defaultMusic }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [trackIndex, setTrackIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [ytError, setYtError] = useState(false);

  const audioRef = useRef(null);
  const chimeRef = useRef(null);
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const pendingPlayRef = useRef(false);

  const hasCustomTracks = tracks.length > 0;
  const activeTrack = hasCustomTracks ? tracks[trackIndex % tracks.length] : null;
  const youtubeId = !hasCustomTracks ? defaultMusic?.youtubeId : null;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      chimeRef.current?.destroy();
      if (ytPlayerRef.current?.destroy) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  // Initialize YouTube IFrame player when no local MP3 overrides it
  useEffect(() => {
    if (!youtubeId || hasCustomTracks) return;
    let cancelled = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !ytContainerRef.current) return;
        if (ytPlayerRef.current) return;

        ytPlayerRef.current = new YT.Player(ytContainerRef.current, {
          height: '120',
          width: '200',
          videoId: youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: youtubeId,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setYtReady(true);
              event.target.setVolume(Math.round(volume * 100));
              if (muted) event.target.mute();
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === 1) setIsPlaying(true);
              if (event.data === 2 || event.data === 0) setIsPlaying(false);
            },
            onError: () => {
              if (cancelled) return;
              setYtError(true);
              setIsPlaying(false);
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setYtError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [youtubeId, hasCustomTracks]);

  // Sync volume & mute across whichever engine is active
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
    if (chimeRef.current) {
      chimeRef.current.setVolume(volume);
      chimeRef.current.setMuted(muted);
    }
    if (ytPlayerRef.current && ytReady) {
      try {
        ytPlayerRef.current.setVolume(Math.round(volume * 100));
        if (muted) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
      } catch {
        // Ignore transient YT state errors
      }
    }
  }, [volume, muted, ytReady]);

  // If user switches local tracks while playing
  useEffect(() => {
    if (!hasCustomTracks || !audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }
  }, [trackIndex, hasCustomTracks]);

  const toggleChimeFallback = useCallback(() => {
    if (!chimeRef.current) {
      chimeRef.current = new RomanticChimePlayer();
      chimeRef.current.setVolume(volume);
      chimeRef.current.setMuted(muted);
    }
    if (isPlaying) {
      chimeRef.current.pause();
      setIsPlaying(false);
    } else {
      chimeRef.current.play();
      setIsPlaying(true);
    }
  }, [isPlaying, muted, volume]);

  const togglePlay = () => {
    // 1. Local audio files in public/assets/music/
    if (hasCustomTracks && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        chimeRef.current?.pause();
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      return;
    }

    // 2. YouTube cover song ("Thank God I Found You | Cover by BuDaKhelxKat")
    if (youtubeId && !ytError) {
      if (!ytReady || !ytPlayerRef.current) {
        pendingPlayRef.current = true;
        setIsPlaying(true);
        return;
      }
      try {
        if (isPlaying) {
          ytPlayerRef.current.pauseVideo();
          setIsPlaying(false);
        } else {
          ytPlayerRef.current.setVolume(Math.round(volume * 100));
          if (muted) {
            ytPlayerRef.current.mute();
          } else {
            ytPlayerRef.current.unMute();
          }
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
        }
      } catch {
        setYtError(true);
        toggleChimeFallback();
      }
      return;
    }

    // 3. Offline / embed-error fallback
    toggleChimeFallback();
  };

  const toggleMute = () => {
    setMuted((prev) => !prev);
  };

  const nextTrack = () => {
    if (tracks.length <= 1) return;
    setTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  const displayTitle = activeTrack
    ? activeTrack.title
    : defaultMusic?.title || 'Thank God I Found You';
  const displaySubtitle = activeTrack
    ? isPlaying
      ? 'Playing softly…'
      : 'Tap to play music'
    : isPlaying
    ? `${defaultMusic?.subtitle || 'Cover by BuDaKhelxKat'} • Playing`
    : defaultMusic?.subtitle || 'Cover by BuDaKhelxKat';

  return (
    <div className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      {hasCustomTracks && (
        <audio
          ref={audioRef}
          src={activeTrack?.src}
          loop={tracks.length === 1}
          onEnded={() => {
            if (tracks.length > 1) {
              setTrackIndex((prev) => (prev + 1) % tracks.length);
            } else {
              setIsPlaying(false);
            }
          }}
        />
      )}

      {/* Off-screen YouTube audio/video mount for reliable JS playback control */}
      {youtubeId && !hasCustomTracks && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-[120px] w-[200px] opacity-0"
        >
          <div ref={ytContainerRef} />
        </div>
      )}

      <motion.div
        layout
        className="glass-card flex flex-col gap-2.5 rounded-3xl px-3.5 py-2.5 shadow-xl shadow-rose-950/15"
      >
        <div className="flex items-center gap-2.5">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full rose-gold-gradient text-white shadow-md transition hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            )}
          </button>

          {/* Track info */}
          <div className="min-w-0 max-w-[155px] sm:max-w-[205px]">
            <p className="truncate text-xs font-semibold text-[#3a1621]" title={displayTitle}>
              {displayTitle}
            </p>
            <p className="truncate text-[10px] font-medium text-[#8d525f]" title={displaySubtitle}>
              {displaySubtitle}
            </p>
          </div>

          {/* Mute / Unmute */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            className="rounded-full p-2 text-[#6d3b47] transition hover:bg-rose-100 hover:text-rose-700"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          {/* Expand Volume / Track Drawer */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Hide audio controls' : 'Show volume controls'}
            aria-expanded={expanded}
            className="rounded-full p-1.5 text-[#6d3b47] transition hover:bg-rose-100"
          >
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-rose-200/60 pt-2"
            >
              <div className="flex items-center gap-2.5 px-1">
                <Music className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const next = parseFloat(e.target.value);
                    setVolume(next);
                    if (next > 0 && muted) setMuted(false);
                  }}
                  aria-label="Background music volume"
                  className="h-1.5 w-full cursor-pointer accent-rose-500"
                />
                {tracks.length > 1 && (
                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Next song"
                    title="Next song"
                    className="rounded-full p-1.5 text-rose-600 hover:bg-rose-100"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {!hasCustomTracks && defaultMusic?.youtubeUrl && (
                <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-[#7a4b57]">
                  <span className="truncate">
                    {ytError ? 'Offline fallback active' : 'Thank God I Found You (Lyrics)'}
                  </span>
                  <a
                    href={defaultMusic.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-rose-600 hover:underline"
                  >
                    YouTube <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
