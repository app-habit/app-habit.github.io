import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// SITE_URL: origin of the live site (canonical / hreflang links are only written when it is set).
// BASE_PATH: "/" for a root domain, "/habit/" for https://<user>.github.io/habit/.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [react()],
});
