// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/articles' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.coerce.date(),
    topic: z.string().min(1),
    keywords: z.array(z.string()).default([]),
    inDepth: z.boolean().default(false),
    drawing: z.enum([
      'disk', 'printer', 'adder', 'word', 'models', 'mail', 'therac',
    ]).optional(),
  }),
});

export const collections = { articles };
