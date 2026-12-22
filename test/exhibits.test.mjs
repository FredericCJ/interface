// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { markExhibits } from '../src/exhibits.ts';

function render(html) {
  const inserts = [];
  markExhibits(fromHtml(html, { fragment: true }), inserts);
  for (const [offset, addition] of inserts.reverse()) {
    html = html.slice(0, offset) + addition + html.slice(offset);
  }
  return html;
}

test('placement belongs to the outer frame and follows the MDX group', () => {
  const lab = '<figure><table></table><pre>41 &lt; 42</pre></figure>';
  const pair = '<div class="inspect-first">' + lab + '<p>Read it.</p></div>';
  assert.equal(render(lab), lab.replace('figure', 'figure data-span="full"'));
  assert.equal(render(pair),
    pair.replace('figure', 'figure data-span="column"'));
  for (const excerpt of ['<div class="formula">', '<figure class="listing">',
    '<blockquote>', '<pre>']) {
    assert.match(render(excerpt), / data-span="column"/);
  }
  const full = '<figure data-span="full" class="listing"></figure>';
  assert.equal(render(full), full);
  assert.throws(() => render('<div class="pair">' + full + '</div>'),
    /own row/);
  assert.throws(() => render('<iframe data-span="half"></iframe>'),
    /data-span/);
});
