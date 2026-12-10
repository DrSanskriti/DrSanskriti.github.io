/// <reference types="vitest/config" />
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * GitHub Pages has no server-side routing. Serving a copy of index.html as
 * 404.html lets deep links such as /education load the SPA, which then
 * renders the right route on the client.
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
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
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
