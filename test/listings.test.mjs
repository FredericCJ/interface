// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { focusLines, renderListings } from '../src/listings.mjs';

function select(tree, name) {
  const nodes = [];
  visit(tree, 'element', node => {
    if (node.properties.className?.includes(name)) nodes.push(node);
  });
  return nodes;
}

function content(node) {
  if (node.type === 'text') return node.value;
  return node.children.map(content).join('');
}

test('focus selects distinct lines and inclusive ranges within a block', () => {
  assert.deepEqual([...focusLines('focus=2,4-6', 6)], [2, 4, 5, 6]);
  assert.equal(focusLines(undefined, 1).size, 0);
  for (const spec of [
    'line=2', 'focus=', 'focus=0', 'focus=-2', 'focus=2.5', 'focus=2-1',
    'focus=5', 'focus=2-5', 'focus=3,3', 'focus=1-3,3-4', 'focus=1,',
  ]) {
    assert.throws(() => focusLines(spec, 4), /listing|focus/i, spec);
  }
});

test('a comment keeps its role when it continues on another line', async () => {
  const tree = fromHtml('<pre><code class="language-c">/* first\nsecond */'
    + '\nint main(void) { return 0; }\n</code></pre>', { fragment: true });
  await renderListings()(tree);
  assert.deepEqual(select(tree, 'tok-comment').map(content),
    ['/* first', 'second */']);
  assert.equal(content(select(tree, 'tok-function')[0]), 'main');
});

test('the static listings reproduce source, numbering and emphasis', () => {
  const read = path => readFileSync(path, 'utf8');
  for (const file of readdirSync('src/articles')) {
    if (!/\.mdx?$/.test(file)) continue;
    const id = file.replace(/\.mdx?$/, '');
    const html = read('dist/articles/' + id + '/index.html');
    const listings = select(fromHtml(html), 'listing');
    const source = read('src/articles/' + file);
    const fence = /^```(\w+)(?: ([^\n]+))?\n(.*?)\n```$/gms;
    const fences = [...source.matchAll(fence)];
    assert.equal(listings.length, fences.length, id);
    for (const [index, [, lang, meta, code]] of fences.entries()) {
      const listing = listings[index];
      const lines = select(listing, 'line');
      const expected = code.split('\n');
      assert.deepEqual(select(listing, 'source').map(content), expected, id);
      assert.equal(lines.length, expected.length);
      const focus = focusLines(meta, lines.length);
      for (const [i, line] of lines.entries()) {
        const { dataLine, ariaHidden } = select(line, 'number')[0].properties;
        assert.equal(+dataLine, i + 1);
        assert.equal(ariaHidden, 'true');
        assert.equal(line.properties.className.includes('marked'),
          focus.has(i + 1));
      }
      assert.equal(select(listing, 'language-' + lang).length, 1);
      assert.ok(select(listing, 'tok-keyword').length
        || select(listing, 'tok-function').length
        || select(listing, 'tok-string').length, file + ' ' + index);
    }
  }
});
