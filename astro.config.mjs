import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://n50.es',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/draft/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
  },
});
