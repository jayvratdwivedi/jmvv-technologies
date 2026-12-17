// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import { fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

import tailwindcss from '@tailwindcss/vite';

// Regenerate theme CSS from theme.json so edits to theme.json take effect
import './scripts/themeGenerator.js';

import config from './src/config/config.json';

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url,
  base: config.site.base_path,
  trailingSlash: config.site.trailing_slash ? 'always' : 'never',
  image: { service: { entrypoint: 'astro/assets/services/sharp' }, dangerouslyProcessSVG: true },
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {
      name: 'Inter Tight',
      cssVariable: '--font-primary',
      provider: fontProviders.google(),
      weights: ['400', '500', '600'],
    },
    {
      name: 'Urbanist',
      cssVariable: '--font-secondary',
      provider: fontProviders.google(),
      weights: ['500', '700'],
    },
  ],
  integrations: [
    react(),
    sitemap(),
    mdx(),
  ],
  markdown: {
    shikiConfig: { theme: 'one-dark-pro', wrap: true },
  },
});
