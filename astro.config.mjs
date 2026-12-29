// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import galleryData from './src/data/gallery.json' with { type: 'json' };

// Gallery stays out of the sitemap until a real, consented photo exists.
// Adding one in /admin and rebuilding re-includes it automatically
// (same condition hides/shows the Gallery nav link in BaseLayout).
const hasConsentedPhotos = (galleryData.photos ?? []).some(
  (p) => p.image && p.alt && p.consentConfirmed === true,
);

// https://astro.build/config
export default defineConfig({
  site: 'https://parinightspa.online',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin/') && (hasConsentedPhotos || !page.includes('/gallery/')),
    }),
  ],
});
