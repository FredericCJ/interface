// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

const orders = [
  ['RRWW', 'Command A', '+20'], ['RWRW', 'Command A', '+20'],
  ['RWWR', 'Mixed copy', '+80'], ['WRRW', 'Mixed copy', '−10'],
  ['WRWR', 'Command B', '−10'], ['WWRR', 'Command B', '−10'],
];

async function inventory(page) {
  const figures = page.locator('.quality-panel');
  assert.equal(await figures.count(), 18);
  assert.deepEqual(await figures.locator('.fig-id').allInnerTexts(),
    Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0')));
  assert.equal(await page.locator('.quality-panel[data-example]').count(), 18);
  assert.equal(await page.locator(
    '.quality-panel:not([data-figure="static"])').count(), 13);
}

// Verify the answers readers can actually see, including the plausible
// mixed result which a test of the numeric torque alone would miss.
export async function checkQualityFallback(page) {
  await inventory(page);
  assert.equal(await page.locator('.quality-panel :is(button,select,input):visible')
    .count(), 0);
  const rows = page.locator('#torque-snapshot tbody tr:visible');
  assert.equal(await rows.count(), orders.length);
  for (const [i, [order, origin, torque]] of orders.entries()) {
    const row = rows.nth(i);
    assert.equal(await row.locator('th').innerText(), order);
    const last = await row.locator('td').last().innerText();
    assert.ok(last.includes(torque), order);
    assert.equal(last.includes('Mixed'), origin === 'Mixed copy', order);
  }
  for (const [id, answer] of [
    ['accelerator-path', /both passes/],
    ['treatment-modes', /scanning magnets/i],
    ['ready-display', /high current preset/],
    ['shared-memory', /still holds A/],
    ['one-processor', /approves A/],
    ['tyler-race', /preset still belongs to A/],
    ['event-order', /Stale/],
    ['whole-command', /waits for both reads/],
    ['deadline-test', /four milliseconds/],
    ['runnable-path', /TorqueResource/],
    ['late-reply', /rejects A and waits for B/],
  ]) {
    assert.match((await page.locator('#' + id).innerText()).replace(/\s+/g, ' '),
      answer, id);
  }
  const decision = page.locator('#release-review details');
  if (!await page.evaluate(() => matchMedia('print').matches)) {
    await decision.locator('summary').press('Enter');
  }
  assert.match(await decision.innerText(), /Hold the release/);
}

async function activate(panel, selector) {
  const control = panel.locator(selector);
  await control.press('Enter');
  assert.ok(await control.evaluate(el => el === document.activeElement));
}

async function advance(panel, by = 1) {
  const button = by < 0 ? '[data-prev]' : '[data-next]';
  for (let i = 0; i < Math.abs(by); i++) await activate(panel, button);
}

export async function checkQuality(page) {
  await inventory(page);
  const beam = page.locator('#accelerator-path');
  const play = beam.locator('[data-play]');
  const marker = beam.locator('[data-marker]');
  await play.scrollIntoViewIfNeeded();
  await activate(beam, '[data-play]');
  assert.equal(await play.innerText(), 'Pause');
  await activate(beam, '[data-play]');
  assert.equal(await play.innerText(), 'Resume');
  await beam.locator('select').selectOption('2');
  const start = await marker.getAttribute('cx');
  await advance(beam);
  assert.notEqual(await marker.getAttribute('cx'), start);
  await activate(beam, '[data-reset]');
  assert.equal(await beam.locator('[data-count]').innerText(), 'Step 4 of 4');

  const modes = page.locator('#treatment-modes');
  for (const line of ['[data-scan]', '[data-photon]']) {
    const path = modes.locator(line).first();
    const solved = await path.getAttribute('d');
    await advance(modes, -1);
    assert.notEqual(await path.getAttribute('d'), solved);
    await activate(modes, '[data-reset]');
    assert.equal(await path.getAttribute('d'), solved);
  }

  const consoleView = page.locator('#ready-display');
  await advance(consoleView, -3);
  for (const [i, state] of [
    ['X-ray', 'In', 'Setting up'], ['Electron', 'In', 'Setting up'],
    ['Electron', 'Out', 'Setting up'], ['Electron', 'Out', 'Beam ready'],
  ].entries()) {
    if (i) await advance(consoleView);
    assert.deepEqual(await Promise.all(['mode', 'position', 'message']
      .map(key => consoleView.locator('[data-' + key + ']').innerText())), state);
  }

  const memory = page.locator('#shared-memory');
  for (const [key, copy] of [['write', 'BA'], ['read', 'BB'], ['reset', 'AA']]) {
    await activate(memory, '[data-' + key + ']');
    assert.equal((await memory.locator('[data-register]').allInnerTexts())
      .join(''), copy);
  }

  for (const [id, events] of [
    ['one-processor', [/reads A/, /writes B/, /approves A/]],
    ['tyler-race', [/high byte/, /clears the flag/, /correction/,
      /skips the edit check/, /low byte of B/, /advances/]],
  ]) {
    const trace = page.locator('#' + id);
    await advance(trace, -events.length);
    for (const event of events) {
      await advance(trace);
      assert.match(await trace.locator('[role=status]').innerText(), event);
    }
  }
  const race = page.locator('#event-order');
  for (const [pos, outcome] of [
    ['Between', 'Stale'], ['Before', 'Current'], ['After', 'Waiting'],
  ]) {
    await activate(race, '[data-place=' + pos + ']');
    assert.equal(await race.locator('[data-outcome]').innerText(), outcome);
  }

  const snapshot = page.locator('#torque-snapshot');
  for (const [order, origin, torque] of orders) {
    await activate(snapshot, '[data-order=' + order + ']');
    assert.equal(await snapshot.locator('[data-count]').innerText(), 'Step 0 of 4');
    await advance(snapshot, 4);
    assert.equal(await snapshot.locator('[data-result]').innerText(),
      origin + ' gives ' + torque + ' N·m.');
  }
  const lock = page.locator('#whole-command');
  await advance(lock, -5);
  await advance(lock, 5);
  assert.deepEqual(await lock.locator('[data-result]').allInnerTexts(),
    ['Mixed copy gives +80 N·m.', 'Command A gives +20 N·m.']);

  const timeline = page.locator('#deadline-test');
  const time = timeline.getByRole('slider');
  for (const key of ['Home', 'ArrowRight', 'ArrowRight']) await time.press(key);
  assert.deepEqual(await timeline.locator('[data-running]').allInnerTexts(),
    ['M runs', 'L runs', 'L runs']);
  await activate(timeline, '[data-reset]');
  assert.equal(await time.inputValue(), '9');

  const path = page.locator('#runnable-path');
  for (const [label, name] of [['Exclusive area', /CommandArea/],
    ['OS resource', /TorqueResource/], ['Input pair', /DemandIn/]]) {
    await path.getByRole('button', { name: label }).press('Enter');
    assert.match(await path.locator('.q-result').innerText(), name);
  }

  const replies = page.locator('#late-reply');
  await advance(replies, -1);
  const statuses = replies.locator('[data-bare], [data-guarded]');
  assert.deepEqual(await statuses.allInnerTexts(), ['B accepted', 'B pending']);
  await activate(replies, '[data-first=B]');
  assert.deepEqual(await statuses.allInnerTexts(), ['B accepted', 'B accepted']);
  await advance(replies);
  assert.match(await replies.locator('[data-note]').innerText(), /B confirmed/);

  const review = page.locator('#release-review');
  for (const [i, verdict] of [/gap/, /same assumption/, /Hold the release/]
    .entries()) {
    const choice = review.getByRole('button').nth(i);
    await choice.press('Enter');
    assert.equal(await choice.getAttribute('aria-pressed'), 'true');
    assert.match(await review.locator('[role=status]').innerText(), verdict);
  }
}
