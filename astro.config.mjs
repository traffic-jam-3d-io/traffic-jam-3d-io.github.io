import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://traffic-jam-3d-io.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [tailwind(), sitemap()],
});
