// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readout } from '../src/logic/readout.ts';
import { arithmetic } from '../src/logic/numbers.ts';
import { typeset } from '../src/typography.mjs';

const article = id => readFileSync('dist/articles/' + id + '/index.html', 'utf8');

test('TeX in MDX becomes annotated MathML in the static site', () => {
  for (const id of [
    'a-number-in-bits', 'binary-adders', 'drive-capacity', 'c-data-models',
  ]) {
    const html = article(id);
    const source = readFileSync('src/articles/' + id + '.mdx', 'utf8');
    const displays = (source.match(/^\$\$$/gm) ?? []).length / 2;
    assert.equal((html.match(/<math display="block"/g) ?? []).length, displays);
    assert.match(html, /<annotation encoding="application\/x-tex">/);
    assert.doesNotMatch(html, /<merror|class="tml-error"|language-math/);
  }
  assert.match(article('binary-adders'), /<msub><mi>C<\/mi>/);
  assert.match(article('binary-adders'),
    /<mrow><msup><mn>2<\/mn><mi>i<\/mi><\/msup><msub><mi>S<\/mi>/);
  assert.match(article('a-number-in-bits'), /<mfrac><mi>F<\/mi><msup>/);
  assert.throws(() => typeset('\\frac{1}{'));
});

test('the inspector has a binary significand and power before scripts run', () => {
  const html = article('a-number-in-bits');
  assert.match(html, /<msub><mn data-significand>−1\.10101<\/mn><mn>2<\/mn>/);
  assert.match(html, /<msup><mn>2<\/mn><mn data-power>3<\/mn>/);
});

test('arithmetic readouts preserve signs, leading zeros and overflow', () => {
  assert.match(readout('0 + 1 = 01₂'), /<msub><mn>01<\/mn><mn>2<\/mn>/);
  for (let a = 0; a < 16; a++) {
    for (let b = 0; b < 16; b++) {
      for (const subtract of [false, true]) {
        const { outcome } = arithmetic(a, b, subtract);
        const math = readout(outcome);
        assert.ok(math.includes('>' + outcome + '</annotation>'));
        assert.match(math, /<mo>=<\/mo>/);
      }
    }
  }
  assert.throws(() => readout('<span>'), TypeError);
});

test('the distribution includes notices for the three active families', () => {
  const notices = readFileSync('dist/fonts.txt', 'utf8');
  for (const family of ['lato', 'jetbrains-mono', 'stix-two-math']) {
    assert.ok(notices.includes(family), family);
  }
  assert.doesNotMatch(notices, /Utopia/);
});
