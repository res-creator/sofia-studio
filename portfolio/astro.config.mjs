import { defineConfig } from 'astro/config';

// Set SITE_URL when the domain is known, for example:
//   SITE_URL=https://example.com npm run build
// It switches on canonical links, absolute share images and the sitemap.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  build: { format: 'file', assetsPrefix: '.', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
