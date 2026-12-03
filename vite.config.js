import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import mediaDiscoveryPlugin from './vite-plugin-media-discovery.js';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), mediaDiscoveryPlugin()],
});
