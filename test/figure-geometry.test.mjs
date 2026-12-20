// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright-core';
import { measureFigures } from '../scripts/check-figure-briefs.mjs';

const executablePath = process.env.CHROMIUM_PATH;
const brief = { figure: 'sample', family: 'logic', kind: 'static' };

test('IV-PLATE detects label and wire defects in Chromium', {
  skip: !executablePath && 'Set CHROMIUM_PATH or use the Docker runner',
}, async t => {
  const browser = await chromium.launch({ executablePath });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.setContent(`
    <div class="prose">
      <figure id="sample" data-figure="static" style="font: 16px monospace">
        <figcaption>Input signals</figcaption>
        <p style="position: relative; height: 24px">
          <span style="position: absolute; left: 0">Input A</span>
          <span style="position: absolute; left: 120px">Input B</span>
        </p>
        <svg class="board" width="200" height="80" viewBox="0 0 200 80">
          <g class="net" data-key="A" data-bit="1">
            <path d="M10 30H190" stroke="black" fill="none"/>
          </g>
          <g class="net" data-key="B" data-bit="1">
            <path d="M80 5V24 M80 36V40" stroke="black" fill="none"/>
          </g>
          <text x="40" y="60">A = 1</text>
        </svg>
      </figure>
    </div>
  `);
  const problems = async (briefs = [brief]) =>
    (await page.evaluate(measureFigures, briefs)).problems;
  assert.deepEqual(await problems(), []);
  for (const [selector, attribute, value, expected] of [
    ['span:last-child', 'style', 'position: absolute; left: 0', /overlap/],
    ['text', 'x', '185', /clipped/],
    ['text', 'y', '34', /wire/],
    ['[data-key=B] path', 'd', 'M80 5V40', /wire crossing/],
    ['[data-key=A] path', 'd', 'M10 30H190 M40 5V30', /junction/],
  ]) {
    const mark = page.locator(selector);
    const original = await mark.getAttribute(attribute);
    const set = next => mark.evaluate((el, [name, value]) =>
      el.setAttribute(name, value), [attribute, next]);
    await set(value);
    assert.match((await problems()).join('\n'), expected);
    await set(original);
    assert.deepEqual(await problems(), []);
  }

  // Equal values in a series need the same encoding across panels.
  await page.locator('figure').evaluate(fig => {
    const copy = fig.cloneNode(true);
    copy.id = 'second';
    copy.querySelector('svg').setAttribute('stroke-width', '3');
    fig.after(copy);
  });
  const second = { ...brief, figure: 'second' };
  const pair = [brief, second];
  assert.match((await problems(pair)).join('\n'), /inconsistent wire/);
  assert.deepEqual(await problems([brief, { ...second, family: 'other' }]), []);
  await page.locator('#second svg').evaluate(svg =>
    svg.removeAttribute('stroke-width'));
  assert.deepEqual(await problems(pair), []);
});
