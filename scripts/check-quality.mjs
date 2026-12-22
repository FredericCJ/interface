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

// Check provenance as well as the plausible result shared by WRRW and WWRR.
async function allCopies(panel) {
  const rows = panel.locator('tbody tr:visible');
  assert.equal(await rows.count(), orders.length);
  for (const [i, [order, origin, torque]] of orders.entries()) {
    const row = rows.nth(i);
    assert.equal(await row.locator('th').innerText(), order);
    const [request, limit, last] = await row.locator('td').allInnerTexts();
    assert.match(request, order[0] === 'R' ? /A\s*\+80/ : /B\s*−10/, order);
    assert.match(limit, order[3] === 'W' ? /A\s*20/ : /B\s*80/, order);
    assert.ok(last.includes(torque), order);
    assert.equal(last.includes('Mixed'), origin === 'Mixed copy', order);
  }
}

export async function checkQualityFallback(page) {
  await inventory(page);
  const controls = '.quality-panel :is(button,select,input):visible';
  assert.equal(await page.locator(controls).count(), 0);
  const snapshot = page.locator('#torque-snapshot');
  const decision = page.locator('#release-review details');
  if (!await page.evaluate(() => matchMedia('print').matches)) {
    for (const [details, answer] of [
      [snapshot.locator('[data-comparison]'), 'tbody'],
      [page.locator('#one-processor details'), 'p'],
      [decision, 'p'],
    ]) {
      assert.equal(await details.locator(answer + ':visible').count(), 0);
      await details.locator('summary').press('Enter');
      assert.ok(await details.locator(answer).first().isVisible());
    }
  }
  await allCopies(snapshot);
  assert.equal(await snapshot.locator('p[data-copy]:visible').count(), 2);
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
    const text = await page.locator('#' + id).innerText();
    assert.match(text.replace(/\s+/g, ' '), answer, id);
  }
  assert.match(await decision.innerText(), /Hold the release/);
  assert.match(await decision.innerText(), /I would hold the release/);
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

async function checkSnapshot(page) {
  const snapshot = page.locator('#torque-snapshot');
  const count = snapshot.locator('[data-count]');
  const result = snapshot.locator('[data-result]');
  const completed = new Set(['RRWW']);
  async function comparison() {
    const rows = snapshot.locator('tbody tr:visible th');
    assert.deepEqual((await rows.allInnerTexts()).sort(),
      [...completed].sort());
    for (const order of ['RWWR', 'WRRW']) {
      const answer = snapshot.locator('p[data-copy=' + order + ']');
      assert.equal(await answer.isVisible(), completed.has(order), order);
    }
  }

  assert.equal(await count.innerText(), 'Step 4 of 4');
  assert.equal(await result.innerText(), 'Command A gives +20 N·m.');
  await comparison();
  // Complete both mixed copies first, then revisit the solved example.
  for (const i of [2, 3, 0, 1, 4, 5]) {
    const [order, origin, torque] = orders[i];
    await activate(snapshot, '[data-order=' + order + ']');
    assert.equal(await count.innerText(), 'Step 0 of 4');
    assert.equal(await result.innerText(), 'Waiting for both fields.');
    await advance(snapshot, 3);
    if (order === 'RWWR') {
      // Printing the worked answers must not credit an unfinished attempt.
      await page.evaluate(() => {
        dispatchEvent(new Event('beforeprint'));
        dispatchEvent(new Event('afterprint'));
      });
      assert.equal(await count.innerText(), 'Step 3 of 4');
    }
    await comparison();
    await advance(snapshot);
    completed.add(order);
    await comparison();
    assert.equal(await result.innerText(),
      origin + ' gives ' + torque + ' N·m.');
  }
  await allCopies(snapshot);
  await snapshot.locator('[data-clear]').click();
  completed.clear();
  await comparison();
  assert.equal(await count.innerText(), 'Step 0 of 4');
  await snapshot.locator('[data-order=WRRW]').click();
  await snapshot.locator('[data-reveal]').press('Enter');
  completed.add('WRRW');
  await comparison();
  assert.equal(await result.innerText(), 'Mixed copy gives −10 N·m.');
}

async function checkPredictions(page) {
  const trace = page.locator('#one-processor');
  assert.equal(await trace.locator('[data-count]').innerText(), 'Step 2 of 3');
  assert.match(await trace.locator('[role=status]').innerText(), /writes B/);
  assert.doesNotMatch(await trace.innerText(), /approves A|Set ready/);
  const reasoning = page.locator('details').filter({
    has: page.getByText('Check which revision gets approved'),
  });
  assert.equal(await reasoning.count(), 1);
  assert.ok(!await reasoning.locator('p').first().isVisible());
  await trace.locator('[data-next]').click();
  assert.match(await trace.locator('[role=status]').innerText(), /approves A/);
  assert.match(await trace.innerText(), /Set ready/);

  await checkSnapshot(page);
  const timeline = page.locator('#deadline-test');
  const time = timeline.getByRole('slider');
  assert.equal(await time.inputValue(), '9');
  for (const key of ['Home', 'ArrowRight', 'ArrowRight']) await time.press(key);
  assert.deepEqual(await timeline.locator('[data-running]').allInnerTexts(),
    ['M runs', 'L runs', 'L runs']);
  const label = 'Show completed schedule';
  await timeline.getByRole('button', { name: label }).click();
  assert.equal(await time.inputValue(), '9');
  await advance(timeline, -1);
  assert.equal(await time.inputValue(), '8');
  await activate(timeline, '[data-reset]');
  assert.equal(await time.inputValue(), '9');

  const review = page.locator('#release-review');
  const decision = review.locator('details');
  const answer = decision.getByText(/I would hold the release/);
  const feedback = review.locator('[role=status]');
  const evidence = await review.locator('dd').allInnerTexts();
  assert.match(evidence[0], /reply to A left B pending/);
  assert.match(evidence[1], /5\sms.*1\sms.*6\sms/);
  assert.match(evidence[2], /restart/);
  assert.match(await feedback.innerText(), /Decision pending/);
  assert.ok(!await answer.isVisible());
  await decision.locator('summary').press('Enter');
  assert.ok(await answer.isVisible());
  await decision.locator('summary').press('Enter');
  for (const [i, verdict] of [/gap/, /same assumption/, /Hold the release/]
    .entries()) {
    const choice = review.getByRole('button').nth(i);
    if (i === 1) await choice.click();
    else await choice.press('Enter');
    assert.equal(await choice.getAttribute('aria-pressed'), 'true');
    assert.equal(await review.locator('[aria-pressed=true]').count(), 1);
    assert.match(await feedback.innerText(), verdict);
    assert.ok(await answer.isVisible());
  }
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

  await checkPredictions(page);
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

  const lock = page.locator('#whole-command');
  await advance(lock, -5);
  await advance(lock, 5);
  assert.deepEqual(await lock.locator('[data-result]').allInnerTexts(),
    ['Mixed copy gives +80 N·m.', 'Command A gives +20 N·m.']);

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

  await page.setViewportSize({ width: 320, height: 780 });
  for (const theme of ['light', 'dark']) {
    await page.evaluate(theme => localStorage.setItem('interface-theme', theme),
      theme);
    await page.reload();
    assert.equal(await page.locator('#theme').getAttribute('aria-pressed'),
      String(theme === 'dark'));
    await page.evaluate(() => {
      const root = document.documentElement;
      const size = parseFloat(getComputedStyle(root).fontSize);
      root.style.fontSize = 2 * size + 'px';
      return document.fonts.ready;
    });
    await checkPredictions(page);
    assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth),
    '320px with 200% text after the predictions in ' + theme);
  }
}
