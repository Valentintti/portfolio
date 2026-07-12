import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://valentintti.github.io',
  base: '/portfolio',
  output: 'static',
  integrations: [sitemap()],
  trailingSlash: 'always',
});
