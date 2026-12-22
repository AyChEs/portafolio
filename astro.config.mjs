import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portafolio-5sn.pages.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
