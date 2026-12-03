import fs from 'node:fs';
import path from 'node:path';

const PHOTO_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.bmp']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg', '.ogv']);
const MUSIC_EXTENSIONS = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac']);

const VIRTUAL_MODULE_ID = 'virtual:media-assets';
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID;

/**
 * Converts a filename like "01_first-beach-trip.jpg" into a warm readable title.
 */
function formatLabelFromFilename(filename) {
  const stem = path.basename(filename, path.extname(filename));
  const cleaned = stem
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Safely scans a media subfolder inside public/assets without modifying any files.
 */
function scanMediaFolder(rootDir, subfolder, allowedExts, overrides = {}) {
  const folderPath = path.join(rootDir, 'public', 'assets', subfolder);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    return [];
  }

  const entries = fs.readdirSync(folderPath, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => allowedExts.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return files.map((filename, index) => {
    const ext = path.extname(filename).toLowerCase();
    const override = overrides[filename] || {};
    const readableName = formatLabelFromFilename(filename);

    return {
      id: `${subfolder}-${index}-${filename}`,
      filename,
      src: `./assets/${subfolder}/${encodeURIComponent(filename)}`,
      ext,
      title: override.title || readableName || `Memory #${index + 1}`,
      caption:
        override.caption ||
        (readableName
          ? `${readableName} — a moment I will always treasure with you.`
          : `Every moment captured with you feels like magic.`),
      date: override.date || '',
      featured: Boolean(override.featured),
    };
  });
}

function readOptionalAssetConfig(rootDir) {
  const configPath = path.join(rootDir, 'public', 'assets', 'manifest.json');
  if (!fs.existsSync(configPath)) return {};
  try {
    const raw = fs.readFileSync(configPath, 'utf-8');
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function buildMediaManifest(rootDir) {
  const config = readOptionalAssetConfig(rootDir);
  return {
    photos: scanMediaFolder(rootDir, 'photos', PHOTO_EXTENSIONS, config.photoOverrides || {}),
    videos: scanMediaFolder(rootDir, 'videos', VIDEO_EXTENSIONS, config.videoOverrides || {}),
    music: scanMediaFolder(rootDir, 'music', MUSIC_EXTENSIONS, config.musicOverrides || {}),
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Vite plugin that automatically discovers photos, videos, and music inside
 * public/assets/{photos,videos,music} at dev/build time and hot-reloads when files change.
 */
export default function mediaDiscoveryPlugin() {
  let rootDir = process.cwd();

  return {
    name: 'vite-plugin-media-discovery',

    configResolved(resolvedConfig) {
      rootDir = resolvedConfig.root;
      // Ensure the designated asset folders always exist
      for (const sub of ['photos', 'videos', 'music']) {
        const dir = path.join(rootDir, 'public', 'assets', sub);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
      }
    },

    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
    },

    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const manifest = buildMediaManifest(rootDir);
        return `export default ${JSON.stringify(manifest, null, 2)};`;
      }
    },

    configureServer(server) {
      const assetsDir = path.join(rootDir, 'public', 'assets');
      server.watcher.add(assetsDir);

      const triggerReload = (filePath) => {
        if (!filePath.startsWith(assetsDir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', triggerReload);
      server.watcher.on('unlink', triggerReload);
      server.watcher.on('change', triggerReload);

      server.middlewares.use('/assets/manifest.json', (_req, res) => {
        const manifest = buildMediaManifest(rootDir);
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(manifest, null, 2));
      });
    },

    generateBundle() {
      const manifest = buildMediaManifest(rootDir);
      this.emitFile({
        type: 'asset',
        fileName: 'assets/manifest.json',
        source: JSON.stringify(manifest, null, 2),
      });
    },
  };
}
