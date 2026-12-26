import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { withLastmod } from './scripts/lastmod.mjs';

export default defineConfig({
  site: 'https://bharattourstravels.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  image: { service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { quality: 68, effort: 5 } } } },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404'), serialize: withLastmod })],
});
