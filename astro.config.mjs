import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fantactics.github.io',
  base: '/setouchi-cultural-economic-atlas',
  integrations: [sitemap({
    filter: (url) => !['/book/ports-that-needed-waiting/','/collections/port-towns/','/book/kojima-island-when-ruins-are-not-a-problem/','/book/after-the-solar-farm/','/editorial-methodology/','/research-workflow/','/methodology/','/evolution/','/kii/'].some((path)=>url.includes(path))
  })]
});
