/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const PY = /^https:\/\/cdn\.jsdelivr\.net\/pyodide\/v314\.0\.8\//;
const WHEELS = /^https:\/\/files\.pythonhosted\.org\/.*\.whl/;

export default defineConfig({
  // Relative, so the same build works at a project subpath and at the root.
  base: './',
  build: {
    target: 'es2023', assetsInlineLimit: 0,
    // Content changes often and React rarely, so each caches on its own.
    rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules\/(react|react-dom|scheduler)\// }, { name: 'content', test: /src\/generated\// }] } } },
  },
  worker: { format: 'es' },
  plugins: [
    react(),
    VitePWA({
      // src/ui/update.ts registers it, so an update never reloads a page by surprise.
      injectRegister: false, registerType: 'prompt',
      manifest: {
        name: 'Spring Ready', short_name: 'Spring Ready', description: 'A 24-day study plan for CS 61B and Data C8.',
        start_url: './', scope: './', id: './', display: 'standalone', background_color: '#ffffff', theme_color: '#ffffff',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,json,png,svg,zip,py}'],
        maximumFileSizeToCacheInBytes: 4_000_000,
        // The first visit is covered at once. Later versions wait for the reader.
        clientsClaim: true, skipWaiting: false, cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
        runtimeCaching: [PY, WHEELS].map((urlPattern, i) => ({
          urlPattern, handler: 'CacheFirst' as const,
          options: { cacheName: `python-${i}`, cacheableResponse: { statuses: [200] } },
        })),
      },
    }),
  ],
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
