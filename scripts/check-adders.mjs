// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

// V04 and V08. Start from a newly loaded binary-adders page.
export async function checkAdders(page) {
  const opening = page.locator('#column-addition');
  const half = page.locator('#half-adder-trace');
  const full = page.locator('#full-adder-trace');
  const chain = page.locator('#carry-chain');
  const timing = page.locator('#timing-diagram');
  const position = button => button.evaluate(el => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return [x, y + scrollY, width, height].map(Math.round);
  });
  const focused = button => button.evaluate(el => el.matches(':focus-visible'));
  const play = half.locator('[data-play]');
  await play.waitFor();
  assert.match(await opening.innerText(), /0111 \+ 0001 = 1000/);
  const firstUse = 'Trace from start';
  assert.deepEqual(await page.locator('.transport [data-play]').allInnerTexts(),
    Array(5).fill(firstUse));
  assert.equal(await half.locator('.transport button').count(), 1);
  const extra = half.locator('.transport :is(select,[data-count])');
  assert.equal(await extra.count(), 0);

  // The data cells are inert. Only the named button changes the inputs.
  const row = half.locator('[data-row="1"]');
  await row.locator('td').first().click();
  assert.equal(await half.locator('.chosen').getAttribute('data-row'), '3');
  await row.getByRole('button', { name: 'Use A 0, B 1' }).press('Space');
  const selected = row.getByRole('button', { name: 'Selected A 0, B 1' });
  assert.ok(await focused(selected));
  assert.equal(await selected.getAttribute('aria-pressed'), 'true');
  assert.equal(await half.locator('.chosen').getAttribute('data-row'), '1');
  assert.match(await half.locator('[data-change]').innerText(), /A changed/);
  const note = half.locator('[data-explain]');
  assert.match(await note.innerText(), /S = 1.*C = 0/);
  for (const [wire, bit] of [['A', '0'], ['B', '1'], ['S', '1'], ['C', '0']]) {
    assert.equal(await half.locator('.post[data-key=' + wire + ']')
      .getAttribute('data-bit'), bit);
  }

  // A paused trace retains its place when another trace runs to completion.
  const previous = opening.locator('[data-prev]');
  const next = opening.locator('[data-next]');
  await previous.press('Enter');
  assert.match(await opening.innerText(), /Fours/);
  await next.press('Enter');
  assert.ok(await focused(next));
  assert.equal(await next.getAttribute('aria-disabled'), 'true');
  await next.press('Enter');
  assert.match(await opening.innerText(), /Step 4 of 4/);
  assert.equal(await opening.locator('[data-play]').innerText(), firstUse);
  await previous.press('Enter');
  await play.scrollIntoViewIfNeeded();
  const frame = await position(play);
  for (const label of ['Pause', 'Resume', 'Pause']) {
    await play.press('Enter');
    assert.equal(await play.innerText(), label);
    assert.ok(await focused(play));
    assert.deepEqual(await position(play), frame);
  }
  await half.getByRole('button', { name: 'Replay' }).waitFor();
  assert.ok(await focused(play));
  assert.deepEqual(await position(play), frame);
  assert.match(await opening.innerText(), /Step 3 of 4/);
  assert.equal(await full.locator('[data-play]').innerText(), firstUse);
  await play.click();
  await half.locator('[data-input=A]').click();
  assert.equal(await play.innerText(), firstUse);
  assert.match(await note.innerText(), /S = 0.*C = 1/);

  await chain.locator('[data-width]').selectOption('8');
  assert.equal(await chain.locator('.slice:visible button').count(), 24);
  await chain.getByRole('link', { name: 'Skip to playback' }).press('Enter');
  assert.ok(await focused(chain.locator('[data-play]')));
  await chain.locator('[data-preset=all]').click();
  const result = chain.locator('[data-result]');
  assert.match(await result.innerText(), /1 \| 00000000/);
  await chain.locator('[data-index="3"] [data-inspect]').press('Space');
  assert.equal(await chain.locator('[data-inspected]').innerText(), '3');

  await timing.locator('input[type=range]').press('ArrowLeft');
  assert.match(await timing.locator('[data-result]').innerText(), /t = 7/);
  await timing.locator('.input-bar select').selectOption('1');
  assert.equal(await timing.locator('[data-play]').innerText(), firstUse);
  assert.match(await timing.locator('[data-result]').innerText(), /t = 8/);
  console.log('V04 V08 adder states, focus, shortcut and traces passed');
}
