// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';

const page = fromHtml(readFileSync(
  'dist/articles/therac-25-software-quality/index.html', 'utf8'));

function text(node) {
  return node.value ?? node.children.map(text).join('');
}

// Check the two forms of each comparison on the page that readers receive.
function comparison(title) {
  const rows = [];
  const records = [];
  visit(page, 'element', node => {
    if (!node.properties.className?.includes('comparison')) return;
    if (!node.children.some(el => el.tagName === 'table' &&
      el.children.some(c => c.tagName === 'caption' && text(c) === title))) return;
    visit(node, 'element', el => {
      if (el.tagName === 'tr') {
        rows.push(el.children.filter(c => ['th', 'td'].includes(c.tagName)).map(text));
      }
      if (el.tagName === 'dl') {
        records.push(el.children.filter(c => c.tagName === 'dd').map(text));
      }
    });
  });
  assert.ok(rows.length > 1, title);
  assert.deepEqual(records, rows.slice(1), title + ' on a narrow screen');
  return rows.slice(1);
}

test('the stale approval pairs an old copy with the current request', () => {
  assert.deepEqual(comparison('Three individually protected operations'), [
    ['Read A', 'A', 'A', 'No'],
    ['Store B', 'B', 'A', 'No'],
    ['Approve A', 'B', 'A', 'Yes'],
  ]);
});

test('the two bench traces retain all five probes in observation order', () => {
  const probes = comparison('Where I would put the probes').map(row => row[0]);
  const rows = comparison('Two hypothetical orders on the bench');
  assert.deepEqual(rows.map(row => row[1].replace('Output B', 'Output')), probes);
  assert.deepEqual(rows.map(row => row[2]),
    ['Request', 'Output B', 'Motion', 'Reply', 'Permission']);
});

test('the first reply crosses a restart that reuses the pending ID', () => {
  const [first, restart, second, arrival] = comparison('Two sessions, one identifier');
  assert.match(first[1], /A with ID 1/);
  assert.match(first[2], /reply 1/);
  assert.match(restart[1], /restart/i);
  assert.match(second[1], /B with ID 1/);
  assert.match(arrival[1], /reply 1 .*ID 1/);
});
