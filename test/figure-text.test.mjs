// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';

// IV-STORY, IV-PLATE. CSS margins can hide missing word boundaries when
// captions are copied. A script can also replace a broken initial result.
// Each known join on the reference site is allowed once, at its own address.
const existing = new Set([
  'binary-adders#carry-behaviours caption 03Only',
  'binary-adders#timing-diagram caption 05How',
  'binary-adders#adder-exercise caption 06Make',
  'a-number-in-bits#four-bit-subtractor result gives1110',
]);

function text(node) {
  if (node.type === 'text') return node.value;
  if (node.type !== 'element' || node.properties.hidden) return '';
  if (node.properties.className?.includes('figure-label')) return '';
  if (['br', 'pre', 'math', 'svg', 'script', 'style'].includes(node.tagName)) {
    return ' ';
  }
  return node.children.map(text).join('');
}

function regressions(article, html) {
  const remaining = new Set(existing);
  const issues = [];
  visit(fromHtml(html), { type: 'element', tagName: 'figure' }, figure => {
    const { id, dataFigure } = figure.properties;
    if (dataFigure === 'listing') return;
    function record(symptom) {
      const issue = article + '#' + id + ' ' + symptom;
      if (!remaining.delete(issue)) issues.push(issue);
    }
    visit(figure, 'element', (node, index, parent) => {
      if (node.properties.className?.includes('fig-id')) {
        const label = text(node);
        if (!/[\p{L}\p{N}]$/u.test(label)) return;
        const after = parent.children.slice(index + 1).map(text).join('');
        const next = after.match(/^[\p{L}\p{N}]+/u);
        if (next) record('caption ' + label + next[0]);
      }
      // Limit this to prose verbs followed by a number. Words such as
      // binary32 and names of fields legitimately include digits.
      if ('dataStep' in node.properties || node.tagName === 'p') {
        const join = /\b(?:gives|is|equals|returns|yields|reads)\d\w*/giu;
        for (const match of text(node).matchAll(join)) {
          record('result ' + match[0]);
        }
      }
    });
  });
  return issues;
}

test('a known join cannot cover another figure, value or occurrence', () => {
  const sample = '<figure id="four-bit-subtractor">'
    + '<span data-step>In binary32 the result gives1110.</span></figure>';
  const slug = 'a-number-in-bits';
  assert.deepEqual(regressions(slug, sample), []);
  assert.deepEqual(regressions(slug, sample.replace('gives', 'gives ')), []);
  for (const other of [
    sample.replace('subtractor', 'counter'),
    sample.replace('1110', '11101'),
    sample.replace('1110', '1110and'),
    sample.replace('1110', '1110 or gives1110'),
  ]) assert.equal(regressions(slug, other).length, 1);
  assert.equal(regressions('other', sample).length, 1);
});

test('caption numbers need a separator before inline text', () => {
  const sample = '<figure id="timing-diagram"><figcaption>'
    + '<span class="fig-id">05</span><b>How</b> long?</figcaption></figure>';
  assert.deepEqual(regressions('binary-adders', sample), []);
  assert.deepEqual(regressions('other', sample),
    ['other#timing-diagram caption 05How']);
  assert.deepEqual(regressions('other', sample.replace('<b>', ' <b>')), []);
  assert.deepEqual(regressions('other', sample.replace('05', '05 ')), []);
});

test('built figure captions and results preserve word boundaries', () => {
  const problems = readdirSync('dist/articles').flatMap(article => {
    const file = 'dist/articles/' + article + '/index.html';
    return regressions(article, readFileSync(file, 'utf8'));
  });
  assert.deepEqual(problems, []);
});
