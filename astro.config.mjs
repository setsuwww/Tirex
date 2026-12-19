// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  vite: {
      plugins: [tailwindcss()],
  },

  devToolbar: {
    enabled: false // Matikan total
  },

  site: 'https://tirxml.vercel.app',
  trailingSlash: 'never',
  integrations: [sitemap()]
})
