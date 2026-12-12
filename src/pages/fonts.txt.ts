// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';

export const GET: APIRoute = async () => {
  const packages = [
    '@fontsource/lato',
    '@fontsource-variable/jetbrains-mono',
    '@fontsource/stix-two-math',
  ];
  const notices = await Promise.all(packages.map(async name =>
    name + '\n\n' + await readFile('node_modules/' + name + '/LICENSE', 'utf8')
  ));
  notices.push('Interface Text (web conversion of Utopia Regular)\n\n'
    + await readFile('src/fonts/LicenseRef-Adobe-TUG-2006.txt', 'utf8'));
  return new Response(notices.join('\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
