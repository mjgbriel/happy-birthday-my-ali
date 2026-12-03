import { useState, useEffect, useCallback } from 'react';
import discoveredManifest from 'virtual:media-assets';

const CAPTION_STORAGE_KEY = 'romantic-birthday-photo-captions-v1';

const PHOTO_EXT_RE = /\.(jpg|jpeg|png|webp|avif|gif|bmp)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg|ogv)$/i;
const MUSIC_EXT_RE = /\.(mp3|wav|ogg|m4a|aac|flac)$/i;

function loadSavedCaptions() {
  try {
    const raw = localStorage.getItem(CAPTION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function formatTitleFromFilename(filename) {
  const stem = decodeURIComponent(filename).replace(/\.[^.]+$/, '');
  const cleaned = stem
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Fallback directory scanner for static servers (like VS Code Go Live) when running from /dist/.
 */
async function scanStaticDirectory(subfolder, extRegex, overrides = {}) {
  try {
    const res = await fetch(`/public/assets/${subfolder}/`, { cache: 'no-store' });
    if (!res.ok) return [];
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return [];
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const links = Array.from(doc.querySelectorAll('a'));
    const seen = new Set();
    const items = [];

    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const cleanHref = href.split('?')[0].split('#')[0];
      const name = decodeURIComponent(cleanHref.split('/').filter(Boolean).pop() || '');
      if (!name || !extRegex.test(name) || seen.has(name)) return;
      seen.add(name);
      const idx = items.length;
      const override = overrides[name] || {};
      const readableName = formatTitleFromFilename(name);

      items.push({
        id: `${subfolder}-${idx}-${name}`,
        filename: name,
        src: `/public/assets/${subfolder}/${encodeURIComponent(name)}`,
        title: override.title || readableName || `Memory #${idx + 1}`,
        caption:
          override.caption ||
          (readableName
            ? `${readableName} — a moment I will always treasure with you.`
            : 'Every moment captured with you feels like magic.'),
        date: override.date || '',
        featured: Boolean(override.featured),
      });
    });

    return items.sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, { numeric: true, sensitivity: 'base' })
    );
  } catch {
    return [];
  }
}

/**
 * React hook providing automatically discovered photos, videos, and music
 * from public/assets/{photos,videos,music}, plus live runtime manifest sync,
 * static Go Live directory scanning, and optional session preview uploads.
 */
export function useMediaAssets() {
  const [manifest, setManifest] = useState(
    () => discoveredManifest || { photos: [], videos: [], music: [] }
  );
  const [sessionPhotos, setSessionPhotos] = useState([]);
  const [sessionVideos, setSessionVideos] = useState([]);
  const [sessionMusic, setSessionMusic] = useState([]);
  const [captionOverrides, setCaptionOverrides] = useState(loadSavedCaptions);

  useEffect(() => {
    let active = true;

    async function syncAssets() {
      // 1. Check Vite / build manifest
      const manifestUrls = ['./assets/manifest.json', '/assets/manifest.json'];
      let loaded = null;
      for (const url of manifestUrls) {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.photos) && Array.isArray(data.videos)) {
              loaded = data;
              break;
            }
          }
        } catch {
          // Try next
        }
      }

      // 2. If running on a static server like VS Code Go Live (/dist/), also scan /public/assets/
      if (window.location.pathname.includes('/dist/')) {
        let overrides = {};
        try {
          const cfgRes = await fetch('/public/assets/manifest.json', { cache: 'no-store' });
          if (cfgRes.ok) overrides = await cfgRes.json();
        } catch {
          // Optional
        }

        const [livePhotos, liveVideos, liveMusic] = await Promise.all([
          scanStaticDirectory('photos', PHOTO_EXT_RE, overrides.photoOverrides),
          scanStaticDirectory('videos', VIDEO_EXT_RE, overrides.videoOverrides),
          scanStaticDirectory('music', MUSIC_EXT_RE, overrides.musicOverrides),
        ]);

        if (active && (livePhotos.length || liveVideos.length || liveMusic.length)) {
          setManifest({
            photos: livePhotos,
            videos: liveVideos,
            music: liveMusic,
          });
          return;
        }
      }

      if (active && loaded) {
        setManifest(loaded);
      }
    }

    syncAssets();
    return () => {
      active = false;
    };
  }, []);

  const updatePhotoCaption = useCallback((photoId, updates) => {
    setCaptionOverrides((prev) => {
      const next = {
        ...prev,
        [photoId]: { ...(prev[photoId] || {}), ...updates },
      };
      try {
        localStorage.setItem(CAPTION_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const addSessionFiles = useCallback((fileList) => {
    const files = Array.from(fileList || []);
    files.forEach((file, idx) => {
      const url = URL.createObjectURL(file);
      const cleanTitle = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
      const baseItem = {
        id: `session-${Date.now()}-${idx}-${file.name}`,
        filename: file.name,
        src: url,
        title: cleanTitle || 'Cherished Memory',
        caption: `${cleanTitle || 'A beautiful moment'} — previewed live in your gallery.`,
        date: 'Our Moment',
        isSessionPreview: true,
      };

      if (file.type.startsWith('image/')) {
        setSessionPhotos((prev) => [...prev, baseItem]);
      } else if (file.type.startsWith('video/')) {
        setSessionVideos((prev) => [...prev, baseItem]);
      } else if (file.type.startsWith('audio/')) {
        setSessionMusic((prev) => [...prev, { ...baseItem, artist: 'Our Song' }]);
      }
    });
  }, []);

  const photos = [...(manifest.photos || []), ...sessionPhotos].map((photo) => ({
    ...photo,
    ...(captionOverrides[photo.id] || {}),
  }));

  const videos = [...(manifest.videos || []), ...sessionVideos];
  const music = [...(manifest.music || []), ...sessionMusic];

  return {
    photos,
    videos,
    music,
    updatePhotoCaption,
    addSessionFiles,
  };
}
