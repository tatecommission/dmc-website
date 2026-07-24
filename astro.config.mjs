// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // IMPORTANT: change this to your final domain once DNS is live,
  // e.g. 'https://dukemusiccollective.org'. Used for sitemap / SEO / og tags.
  site: 'https://dukemusiccollective.org',
  build: {
    // Emit clean URLs (/exec/ instead of /exec.html)
    format: 'directory',
  },
});
