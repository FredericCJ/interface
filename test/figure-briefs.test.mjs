// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { parseBriefs, readBriefs } from '../scripts/figure-briefs.mjs';

const headings = readFileSync('spec/Figures.csv', 'utf8')
  .split('\n').slice(0, 3).join('\n') + '\n';
const row = 'example,bit-grid,live,computer-arithmetic digital-logic,compare,'
  + 'bit-grid,"Read the ""sum"", then the carry.",Misplaced bit,'
  + 'Four places,Aligned columns,One field / Four panels,Flip bit 0';

test('figure briefs retain quoted text and multiple subjects', () => {
  const [entry] = parseBriefs(headings + row + '\r\n');
  assert.equal(entry.claim, 'Read the "sum", then the carry.');
  assert.equal(entry.topics, 'computer-arithmetic digital-logic');
  assert.equal(entry.check, 'Flip bit 0');
});

test('malformed or incomplete briefs fail with a row number', () => {
  assert.throws(() => parseBriefs(headings), /headings/);
  for (const invalid of [
    row + ',extra', row.slice(0, row.lastIndexOf(',')),
    row.replace('"Read', 'Read'), row.replace('Misplaced bit', ''),
    row.replace('example', 'foo#bar'), row.replace(',live,', ',listing,'),
    row.replace('compare', 'compare compare'),
    row.replace(' / Four panels', ''), row.replace('Four panels', 'One field'),
  ]) {
    assert.throws(() => parseBriefs(headings + invalid), /Figures.csv:4/);
  }
  assert.throws(() => parseBriefs(headings + row + '\n' + row),
    /Figures.csv:5 duplicate example#bit-grid/);
});

function technicalFigures(article, html) {
  const results = [];
  visit(fromHtml(html), 'element', node => {
    if (!node.properties.className?.includes('prose')) return;
    visit(node, { type: 'element', tagName: 'figure' }, figure => {
      const { id, dataFigure, className } = figure.properties;
      if (dataFigure === 'listing' && className?.includes('listing')) return;
      const key = article + '#' + id;
      const caption = figure.children.find(n => n.tagName === 'figcaption');
      assert.ok(caption, key + ' missing caption');
      const words = [];
      visit(caption, 'text', n => words.push(n.value));
      assert.ok(words.join('').trim(), key + ' empty caption');
      results.push(key + ' ' + dataFigure);
    });
  });
  return results;
}

test('technical figures are distinct from covers and listings', () => {
  const html = '<figure class="cover"></figure><div class="prose">'
    + '<figure data-figure="listing" class="listing"></figure>'
    + '<figure id="bits" data-figure="live">'
    + '<figcaption>What changes?</figcaption></figure></div>';
  assert.deepEqual(technicalFigures('word', html), ['word#bits live']);
  const empty = html.replace('What changes?', '');
  assert.throws(() => technicalFigures('word', empty),
    /word#bits empty caption/);
});

test('each built technical figure has exactly one matching brief', () => {
  const expected = readBriefs().map(
    b => b.article + '#' + b.figure + ' ' + b.kind);
  const actual = readdirSync('dist/articles').flatMap(article => {
    const path = 'dist/articles/' + article + '/index.html';
    return technicalFigures(article, readFileSync(path, 'utf8'));
  });
  assert.deepEqual(actual.sort(), expected.sort());
});
