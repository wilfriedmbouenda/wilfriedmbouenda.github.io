import { defineConfig } from 'astro/config';
import swissIndex from './src/lib/shiki-theme.mjs';

// GitHub Pages settings. Placeholder until Phase 10 fixes the real repository.
//  - User site (repo "<username>.github.io"):  site = https://<username>.github.io , base = /
//  - Project site (repo "<repo>"):             site = https://<username>.github.io , base = /<repo>/
// Override without editing this file:  SITE_URL=... SITE_BASE=... npm run build
const site = process.env.SITE_URL ?? 'https://wilfriedmbouenda.github.io';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { shikiConfig: { theme: swissIndex, wrap: false } },
  devToolbar: { enabled: false },
});
