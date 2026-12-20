// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

export async function checkNumbers(page) {
  const word = page.locator('#word-interpretations');
  const flip = word.getByRole('button', { name: 'Flip the MSB' });
  const values = word.locator('dd');
  const readings = ['2147483648', '−0', '−2147483648', '−0'];
  await flip.waitFor();
  assert.deepEqual(await values.allTextContents(), readings);
  assert.equal(await word.locator('.octets button').count(), 0);
  await flip.press('Space');
  assert.equal(await word.locator('[data-hex]').innerText(), '0x00000000');
  assert.deepEqual(await values.allTextContents(), ['0', '0', '0', '0']);
  assert.match(await word.getByRole('status').innerText(), /from 1 to 0/);
  assert.ok(await flip.evaluate(el => el === document.activeElement));
  await flip.press('Enter');
  assert.equal(await word.locator('[data-hex]').innerText(), '0x80000000');
  assert.deepEqual(await values.allTextContents(), readings);
  assert.match(await word.getByRole('status').innerText(), /from 0 to 1/);

  const inspector = page.locator('#word-inspector');
  const exponent = inspector.getByRole('group', { name: 'Exponent field E' });
  await exponent.getByRole('button', { name: 'Bit 30' }).press('End');
  const last = exponent.locator('button:focus');
  assert.equal(await last.getAttribute('aria-label'), 'Bit 23, value 0');
  await last.press('Space');
  assert.equal(await last.getAttribute('aria-pressed'), 'true');
  assert.equal(await last.getAttribute('aria-label'), 'Bit 23, value 1');
  assert.match(await inspector.getByRole('status').innerText(),
    /Bit 23 changed from 0 to 1/);
  assert.equal(await inspector.locator('[data-exact]').textContent(), '−26.5');
  await last.press('Space');
  assert.equal(await inspector.locator('[data-exact]').textContent(), '−13.25');

  const trace = page.locator('#four-bit-subtractor');
  await page.setViewportSize({ width: 320, height: 780 });
  await page.evaluate(() => document.fonts.ready);
  const position = () => trace.locator('[data-play]').evaluate(button =>
    button.getBoundingClientRect().top + window.scrollY);
  const top = await position();
  await trace.locator('[data-prev]').press('Enter');
  assert.ok(Math.abs(top - await position()) < 1, 'Stable playback controls');
  await trace.locator('[data-op]').selectOption('0');
  assert.equal(await trace.locator('[data-play]').getAttribute('data-play'),
    'Trace from start');
  assert.equal(await trace.locator('[data-result] annotation').textContent(),
    '3 + 5 = 8');
}
