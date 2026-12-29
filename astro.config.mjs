// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Gallery is indexable: it shows clearly-captioned illustrative images
// plus any real consented photos added in /admin. Admin stays excluded.
export default defineConfig({
  site: process.env.SITE_URL || 'https://parinightspa.online',
  // GitHub Pages preview serves under /pari-night-spa/ (BASE_PATH set in CI);
  // the real domain serves at root, so default stays '/'.
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
    }),
  ],
});
