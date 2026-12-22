// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { readBriefs } from '../scripts/figure-briefs.mjs';
import { searchText, indexExamples } from '../src/search.ts';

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
        const role = {
          static: 'Figure', trace: 'Figure', live: 'Figure',
          exercise: 'Exercise', inspection: 'Inspect',
        }[node.properties.dataFigure ?? 'exercise'];
        let caption = '';
        visit(node, 'element', el => {
          if (el.tagName !== 'figcaption' &&
            !el.properties.className?.includes('exercise-title')) return;
          visit(el, child => {
            if (child.properties?.className?.includes('figure-label')) {
              return 'skip';
            }
            if (child.type === 'text') caption += child.value;
          });
          return false;
        });
        targets.set(id, { label: dataExample, role, caption });
      }
      if (!className?.includes('examples')) return;
      visit(node, { type: 'element', tagName: 'a' }, link => {
        const segments = [];
        visit(link, 'text', text => segments.push(text.value));
        links.push([link.properties.href, segments.join(' ')]);
      });
    });
    assert.deepEqual([...targets.keys()].sort(), expected.sort(), article);
    const keys = [...targets.values()].map(t => searchText(t.label));
    assert.equal(new Set(keys).size, expected.length, article);
    assert.deepEqual(links.map(([href]) => href),
      [...targets.keys()].map(id => '#' + id), article);
    const compact = text => text.replaceAll('·', '').replace(/\s+/gu, ' ').trim();
    for (const [href, text] of links) {
      const { label, role, caption } = targets.get(href.slice(1));
      assert.ok(compact(text).includes(compact(label)), href + ' ' + text);
      assert.ok(compact(text).startsWith(role + ' '), href + ' ' + text);
      const [number] = caption.trim().match(/^\d+\b/u) ?? [''];
      const title = compact(caption.trim().slice(number.length));
      assert.ok(compact(text).startsWith(compact(role + ' ' + number)), href);
      assert.ok(title && compact(text).endsWith(title), href + ' ' + text);
    }
  }
});

test('only distinctive caption words suggest a subordinate link', () => {
  const quote = {
    id: 'schedule', label: 'One core', caption: 'Which task missed the deadline?',
    prefix: 'Trace 13', aliases: ['Priority inversion'],
  };
  const examples = indexExamples([quote, {
    ...quote, id: 'delay', label: 'Two cores', prefix: 'Figure 14',
    aliases: [], caption: 'What delayed the task?',
  }]);
  for (const term of ['One core', quote.caption, quote.prefix, 'Priority inversion']) {
    assert.equal(examples.match(searchText(term)).exact.id, 'schedule');
  }
  assert.equal(examples.match('deadline').suggestion.id, 'schedule');
  assert.deepEqual(examples.match('task'), {});
  assert.deepEqual(examples.match('sched'), {});
  assert.deepEqual(examples.match(''), {});
});
