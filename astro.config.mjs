import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

const base = process.env.SITE_BASE || '/';
if (!/^\/(?:[a-zA-Z0-9._-]+\/)*$/.test(base) || base.includes('..')) {
  throw new Error('SITE_BASE must be a path such as /llm-design-patterns/');
}

export default defineConfig({
  base,
  site: process.env.SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'always',
  outDir: './dist',
  integrations: [vue()],
  vite: {
    build: { sourcemap: false },
  },
});
