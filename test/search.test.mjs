// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { readBriefs } from '../scripts/figure-briefs.mjs';
import { searchText } from '../src/search.ts';

test('search folds punctuation in words and retains technical signs', () => {
  for (const phrase of ['ripple carry', 'Ripple-Carry', 'ripple‑carry',
    'RIPPLE–CARRY', '  ripple\t\n carry ']) {
    assert.equal(searchText(phrase), 'ripple carry');
  }
  assert.equal(searchText('Two’s complement'), searchText("two's complement"));
  for (const term of ['c++', 'c#', '+10', '-10', '0x80000000', 'binary32']) {
    assert.equal(searchText(term), term);
  }
});

test('Examples covers every brief and both mail worksheets without JS', () => {
  // The figure register and article exercises determine what must be
  // reachable. An omitted data-example must not shrink the expected set.
  const articles = Map.groupBy(readBriefs(), brief => brief.article);
  for (const [article, figures] of articles) {
    const expected = figures.map(brief => brief.figure);
    if (article === 'verify-email-senders') {
      expected.push('exercise-4', 'exercise-7');
    }
    const file = 'dist/articles/' + article + '/index.html';
    const page = fromHtml(readFileSync(file, 'utf8'));
    const targets = new Map();
    const links = [];
    visit(page, 'element', node => {
      const { id, dataExample, tabIndex, className } = node.properties;
      if (dataExample !== undefined) {
        assert.equal(tabIndex, -1, article + '#' + id);
        assert.ok(dataExample.trim(), article + '#' + id);
        targets.set(id, dataExample);
      }
      if (!className?.includes('examples')) return;
      visit(node, { type: 'element', tagName: 'a' }, link => {
        const segments = [];
        visit(link, 'text', text => segments.push(text.value));
        links.push([link.properties.href, segments.join('')]);
      });
    });
    assert.deepEqual([...targets.keys()].sort(), expected.sort(), article);
    const keys = [...targets.values()].map(searchText);
    assert.equal(new Set(keys).size, expected.length, article);
    assert.deepEqual(links, [...targets].map(([id, name]) => ['#' + id, name]),
      article);
  }
});
