// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

// https://astro.build/config
// Tailwind CSS is loaded through postcss.config.mjs
export default defineConfig({
  integrations: [react(), mdx()]
});
