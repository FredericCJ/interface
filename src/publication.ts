// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;
export const author = 'Frédéric C. J. Ferragne';
export const repository = 'https://github.com/FredericCJ/interface';
export const intro = 'An independent engineering blog by ' + author
  + '. Explore hardware, software and Internet standards by example.';
export const url = (path = '') => import.meta.env.BASE_URL + path;
export const permalink = (item: Article) => url('articles/' + item.id + '/');

export async function latest() {
  return (await getCollection('articles')).sort((a, b) =>
    b.data.published.getTime() - a.data.published.getTime()
    || a.id.localeCompare(b.id));
}

export function minutes(item: Article) {
  const words = item.body?.trim().split(/\s+/).length ?? 0;
  return Math.max(1, Math.ceil(words / 210));
}

export const dateLabel = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export { related, topicDirectory } from './discovery';
