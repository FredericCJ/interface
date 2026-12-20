// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { readFileSync } from 'node:fs';

const file = new URL('../spec/Figures.csv', import.meta.url);
const columns = [
  'article', 'figure', 'kind', 'topics', 'tasks', 'family',
  'claim', 'risk', 'data', 'encodings', 'alternatives', 'check',
];
const kinds = new Set(['live', 'trace', 'inspection', 'exercise', 'static']);

// A brief occupies one line. Accept quoted commas and doubled quotes.
export function parseBriefs(text) {
  const lines = text.replace(/\r?\n$/, '').split(/\r?\n/);
  if (!lines[0]?.startsWith('# SPDX-FileCopyrightText: ')
    || !lines[1]?.startsWith('# SPDX-License-Identifier: ')
    || lines[2] !== columns.join(',') || lines.length < 4) {
    throw new Error('Figures.csv requires SPDX, column headings and briefs');
  }
  const seen = new Set();
  return lines.slice(3).map((line, i) => {
    function requireField(ok, reason) {
      if (!ok) throw new Error('Figures.csv:' + (i + 4) + ' ' + reason);
    }
    const field = /(?:"((?:[^"]|"")*)"|([^",]*)),/y;
    const row = line + ',';
    const brief = {};
    for (const name of columns) {
      const match = field.exec(row);
      requireField(match, 'malformed field ' + name);
      const value = match[1]?.replaceAll('""', '"') ?? match[2];
      requireField(value && value === value.trim(), 'check ' + name);
      brief[name] = value;
    }
    requireField(field.lastIndex === row.length, 'extra columns');
    requireField(kinds.has(brief.kind), 'unknown figure kind ' + brief.kind);
    for (const name of ['article', 'figure', 'topics', 'tasks', 'family']) {
      const items = brief[name].split(' ');
      if (name !== 'topics' && name !== 'tasks') {
        requireField(items.length === 1, 'expected a single ' + name);
      }
      requireField(items.every(item => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(item))
        && items.length === new Set(items).size, 'check ' + name);
    }
    const designs = brief.alternatives.split(' / ').map(s => s.trim());
    requireField(designs.every(Boolean) && new Set(designs).size >= 2,
      'need two alternative compositions');
    const key = brief.article + '#' + brief.figure;
    requireField(!seen.has(key), 'duplicate ' + key);
    seen.add(key);
    return brief;
  });
}

export function readBriefs() {
  return parseBriefs(readFileSync(file, 'utf8'));
}
