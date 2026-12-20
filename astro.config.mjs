// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: {
    enabled: false
  },
  site: 'https://tirexxx.vercel.app',
  trailingSlash: 'never',
  integrations: [
    sitemap(),
    icon({
      include: {
        "simple-icons": ["github", "instagram", "threads", "tiktok"],
        "lucide": ["mail", "phone"],
      },
    }),
  ],
});
