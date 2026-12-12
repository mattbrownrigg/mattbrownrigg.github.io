import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.matthewbrownrigg.com',
  integrations: [sitemap()],
  // TailHop's earlier addresses, kept so old links still land on it.
  redirects: {
    '/work/long-tailed-compositional-reasoning': '/work/tailhop',
    '/tailhop': '/work/tailhop',
  },
  // Inline the (small) stylesheet so first paint needs no extra request.
  build: { inlineStylesheets: 'always' },
});
