// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

export async function checkNumbers(page) {
  const word = page.locator('#word-interpretations');
  const flip = word.getByRole('button', { name: 'Flip the MSB' });
  const values = word.locator('[data-value]');
  const previous = word.locator('[data-old]:visible');
  const prompt = word.locator('.task-hint');
  const status = word.getByRole('status');
  const readings = ['2147483648', '−0', '−2147483648', '−0'];
  const zeros = ['0', '0', '0', '0'];
  await flip.waitFor();
  assert.match(await prompt.innerText(), /zero both before and after/);
  assert.deepEqual(await values.allTextContents(), readings);
  assert.equal(await previous.count(), 0);
  assert.equal(await word.locator('.octets button').count(), 0);
  await flip.press('Space');
  assert.equal(await word.locator('[data-hex]').innerText(), '0x00000000');
  assert.equal(await word.locator('[data-old-hex]').innerText(), '0x80000000');
  assert.deepEqual(await previous.allTextContents(), readings);
  assert.deepEqual(await values.allTextContents(), zeros);
  assert.match(await status.innerText(), /from 1 to 0/);
  assert.match(await status.innerText(), /either sign can represent zero/);
  assert.ok(await flip.evaluate(el => el === document.activeElement));
  const columns = await previous.evaluateAll(cells => cells.map(cell => {
    const old = cell.getBoundingClientRect();
    const next = cell.closest('tr').querySelector('[data-value]')
      .getBoundingClientRect();
    return old.right < next.left && old.top === next.top;
  }));
  assert.ok(columns.every(Boolean), 'Readings align across each row');
  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 320, height: 780 });
  for (const theme of ['light', 'dark']) {
    await page.evaluate(name => {
      document.documentElement.dataset.theme = name;
    }, theme);
    for (const size of ['', '200%']) {
      await page.evaluate(value => {
        document.documentElement.style.fontSize = value;
      }, size);
      await page.evaluate(() => document.fonts.ready);
      const rows = await word.locator('tbody tr').evaluateAll(items =>
        items.map(row => {
          const [before, after] = row.querySelectorAll('td');
          return before.innerText.startsWith('Previous') &&
            after.innerText.startsWith('Current') &&
            before.getBoundingClientRect().bottom <=
              after.getBoundingClientRect().top &&
            [before, after].every(td => td.scrollWidth === td.clientWidth);
        }));
      assert.deepEqual(rows, Array(5).fill(true), theme + ' ' + size);
    }
  }
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.dataset.theme = 'light';
  });
  await page.setViewportSize(viewport);
  await flip.press('Enter');
  assert.equal(await word.locator('[data-hex]').innerText(), '0x80000000');
  assert.deepEqual(await values.allTextContents(), readings);
  assert.deepEqual(await previous.allTextContents(), zeros);
  assert.match(await status.innerText(), /from 0 to 1/);
  const next = word.getByRole('button', { name: 'Next word' });
  const reset = word.getByRole('button', { name: 'Reset example' });
  const buttonY = () => next.evaluate(el =>
    el.getBoundingClientRect().top + window.scrollY);
  const initialY = await buttonY();
  const tiny = String(2 ** -149);
  for (const [start, end, question, reason] of [
    [['0x3F800000', '1'], ['0xBF800000', '−1'],
      /between \+1 and −1/, /magnitude of one/],
    [['0xC1540000', '−13.25'], ['0x41540000', '13.25'],
      /opposite directions/, /opposite weight/],
    [['0xFFFFFFFF', 'NaN'], ['0x7FFFFFFF', 'NaN'],
      /why do both binary32 readings still say NaN/,
      /exponent bits are still all ones and the fraction is nonzero/],
    [['0x00000001', '≈ ' + tiny], ['0x80000001', '≈ −' + tiny],
      /one step away from zero/, /smallest positive subnormal/],
  ]) {
    await next.click();
    assert.ok(Math.abs(await buttonY() - initialY) < 1, 'Next word stays put');
    assert.equal(await previous.count(), 0);
    assert.match(await prompt.innerText(), question);
    for (const [before, after] of [[start, end], [end, start]]) {
      await flip.press('Enter');
      assert.equal(await word.locator('[data-old-hex]').innerText(), before[0]);
      assert.equal(await word.locator('[data-hex]').innerText(), after[0]);
      assert.equal(await previous.last().textContent(), before[1]);
      assert.equal(await values.last().textContent(), after[1]);
      assert.match(await status.innerText(), /changed from [01] to [01]\. /);
      assert.match(await status.innerText(), reason);
    }
  }
  await reset.press('Enter');
  assert.match(await prompt.innerText(), /zero both before and after/);
  assert.equal(await status.innerText(), 'Word 1 of 5. Bit 31 (MSB) is 1.');
  assert.equal(await word.locator('[data-hex]').innerText(), '0x80000000');
  assert.deepEqual(await values.allTextContents(), readings);
  assert.equal(await previous.count(), 0);
  assert.ok(await reset.evaluate(el => el === document.activeElement));

  const cancel = page.locator('#cancelling-three');
  assert.deepEqual(await cancel.locator('code').allTextContents(),
    ['0011', '1100', '1101']);
  assert.equal(await cancel.locator('annotation').textContent(),
    '0011 + 1101 = {1 \\mid 0000}');
  const point = page.locator('#moving-the-point tbody tr');
  const binary = await point.locator('code').allTextContents();
  assert.deepEqual(binary, ['1101.01', '110.101', '11.0101', '1.10101']);
  for (const [i, digits] of binary.entries()) {
    const row = point.nth(i);
    const power = Number(await row.locator('msup mn:last-child').textContent());
    const decimal = Number(await row.locator('td:last-child').textContent());
    assert.equal(power, i);
    assert.equal(decimal, 13.25);
    const [whole, fraction] = digits.split('.');
    const count = parseInt(whole + fraction, 2);
    assert.equal(count * 2 ** (power - fraction.length), decimal);
  }
  const solution = page.locator('details.solution');
  assert.equal(await solution.getAttribute('open'), null);
  await solution.locator('summary').press('Space');
  assert.match(await solution.innerText(), /0x41200000/);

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
