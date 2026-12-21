// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import renderer from '@astrojs/mdx/server.js';
import { fromHtml } from 'hast-util-from-html';
import { examplesFor } from './example-labels';
import { latest } from './publication';
import { searchText } from './search';

// Use the same captions as Contents, including titles assembled at render
// time. Keep the extra rendering pass off the client and out of page slots
// so the home page doesn't load scripts for every interactive figure.
async function build() {
  const container = await AstroContainer.create();
  container.addServerRenderer({ renderer });
  return Promise.all((await latest()).map(async item => {
    const { Content, headings } = await render(item);
    const html = await container.renderToString(Content);
    const tree = fromHtml(html, { fragment: true });
    const { title, topic, description, keywords } = item.data;
    const terms = searchText([
      title, topic, description, ...keywords, ...headings.map(h => h.text),
    ].join(' '));
    const examples = Array.from(examplesFor(item.id, tree), ([id, example]) => {
      const { label, caption, role, number, aliases } = example;
      const prefix = [role, number].filter(Boolean).join(' ');
      return { id, label, caption, prefix, aliases };
    });
    return { item, terms, examples };
  }));
}

// Share the work between all routes in a static build. Development
// requests must reflect the latest MDX and component changes.
let index: ReturnType<typeof build> | undefined;
export function searchIndex() {
  return import.meta.env.DEV ? build() : index ??= build();
}
