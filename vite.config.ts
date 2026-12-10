/// <reference types="vitest/config" />
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** Client-side routes; keep in sync with `src/content/navigation.ts`. */
const STATIC_ROUTES = [
  'about',
  'education',
  'clinical-experience',
  'community',
  'beyond-academics',
  'aspirations',
  'consultation',
  'contact',
] as const;

/**
 * GitHub Pages has no server-side routing. Each known route gets its own
 * `<route>.html`, which Pages serves at `/<route>` with HTTP 200 (so it can be indexed),
 * and `404.html` lets any other path load the SPA, which shows its 404 page.
 */
function githubPagesSpaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html');
      copyFileSync(index, resolve(outDir, '404.html'));
      for (const route of STATIC_ROUTES) {
        copyFileSync(index, resolve(outDir, `${route}.html`));
      }
    },
  };
}

export default defineConfig({
  // A user site (<username>.github.io) is served from the domain root.
  // For a project site, set VITE_BASE_PATH=/<repo-name>/ at build time.
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), githubPagesSpaFallback()],
  build: {
    sourcemap: false,
    target: 'es2022',
  },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
