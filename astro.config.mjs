import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// Static by default. Only routes with `export const prerender = false` run in the Worker.
export default defineConfig({
  integrations: [vue()],
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  build: { format: 'file', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
    build: { target: 'es2022' },
  },
});
