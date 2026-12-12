// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { author, intro, latest, permalink, url } from '../publication';

export const GET: APIRoute = async ({ site }) => rss({
  title: 'Interface by ' + author,
  description: intro,
  site: new URL(url(), site),
  items: (await latest()).map(item => ({
    title: item.data.title,
    description: item.data.description,
    categories: [item.data.topic],
    pubDate: item.data.published,
    link: new URL(permalink(item), site).href,
  })),
});
