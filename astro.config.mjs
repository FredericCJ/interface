// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import { renderMath } from './src/typography.mjs';
import { renderListings } from './src/listings.mjs';

export default defineConfig({
  site: 'https://fredericcj.github.io',
  base: '/interface/',
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      remarkPlugins: [remarkMath, renderMath],
      rehypePlugins: [renderListings],
    }),
  },
  devToolbar: { enabled: false },
});
