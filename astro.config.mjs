// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import galleryData from './src/data/gallery.json' with { type: 'json' };

// SEO origin strategy (env-driven, one source of truth):
// - Preview (GitHub Pages CI): SITE_URL=https://somilsharma2000.github.io
//   BASE_PATH=/pari-night-spa  -> canonical/og/sitemap/robots point at the
//   preview URL that actually serves the page.
// - Real domain deploy: SITE_URL=https://parinightspa.online BASE_PATH=/
//   -> every canonical/og/sitemap/robots URL switches to the domain.
//   No code change needed, only these two env vars.
// Gallery policy: while there are zero real consented photos, /gallery/
// shows only captioned illustrative images, so it is noindex and kept
// out of the sitemap. Adding the first consented photo in /admin makes
// it indexable automatically (page + sitemap read the same data).
const hasRealPhotos = (galleryData.photos ?? []).some(
  (p) => p.image && p.alt && p.consentConfirmed === true,
);
export default defineConfig({
  site: process.env.SITE_URL || 'https://parinightspa.online',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin/') && (hasRealPhotos || !page.includes('/gallery/')),
    }),
  ],
});
