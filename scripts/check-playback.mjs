// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

// Wait for the browser's layout and intersection pass while the clock
// controlling the experiment stays still.
async function settle(page) {
  await page.evaluate(() => new Promise(done => {
    new IntersectionObserver((_, observer) => {
      observer.disconnect();
      done();
    }).observe(document.documentElement);
  }));
}

async function sample(timing) {
  return timing.evaluate(el => ({
    time: el.querySelector('input[type=range]').value,
    cursor: getComputedStyle(el).getPropertyValue('--cursor'),
    operand: el.querySelector('.input-bar select').value,
    rate: el.querySelector('.transport select').value,
    action: el.querySelector('[data-play]').innerText,
    status: el.querySelector('[role=status]').textContent,
    readings: [...el.querySelectorAll('[data-reading], [data-result]')]
      .map(node => node.textContent),
  }));
}

async function seekBetweenTicks(timing) {
  await timing.locator('input[type=range]').evaluate(el => {
    el.value = '3.5';
    el.dispatchEvent(new Event('input'));
  });
}

async function reducedScrub(page, timing) {
  const play = timing.locator('[data-play]');
  const slider = timing.locator('input[type=range]');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await seekBetweenTicks(timing);
  await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await play.press('Enter');
  await page.clock.fastForward(210);
  assert.equal(await slider.inputValue(), '3.5');
  await play.press('Enter');
  assert.equal(await slider.inputValue(), '3.5');
  await play.press('Enter');
  await page.clock.fastForward(105);
  assert.equal(await slider.inputValue(), '4');
  await play.press('Enter');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
}

async function tablesOnly(page, timing, resize) {
  const play = timing.locator('[data-play]');
  const slider = timing.locator('input[type=range]');
  await seekBetweenTicks(timing);
  await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await play.press('Enter');
  await settle(page);
  const running = await sample(timing);
  assert.equal(running.time, '3.5');
  assert.equal(running.action, 'Pause');
  const inset = await timing.evaluate((el, resize) => {
    const top = document.querySelector('.mast').getBoundingClientRect().bottom;
    const end = el.querySelector('.outputs').getBoundingClientRect().bottom;
    // Leave a strip of live feedback in view for the resize test.
    scrollBy(0, end - top + (resize ? -16 : 4));
    return top;
  }, resize);
  let style;
  if (resize) {
    await settle(page);
    assert.equal(await play.innerText(), 'Pause');
    // Grow the sticky header without shifting the content underneath it.
    style = await page.addStyleTag({ content:
      `.mast { height: ${inset + 48}px; margin-bottom: -48px; }` });
  }
  await play.filter({ hasText: 'Resume' }).waitFor();
  assert.ok(await timing.evaluate((el, oldInset) => {
    const top = document.querySelector('.mast').getBoundingClientRect().bottom;
    const end = el.querySelector('.outputs').getBoundingClientRect().bottom;
    const table = el.querySelector('[data-samples]').getBoundingClientRect();
    return end <= top && end > oldInset &&
      table.top < innerHeight && table.bottom > top;
  }, resize ? inset : 0), 'Only the reference tables should remain in view');
  const paused = await sample(timing);
  assert.deepEqual(paused, { ...running, action: 'Resume' });
  await page.clock.fastForward(2000);
  assert.deepEqual(await sample(timing), paused);
  if (style) await style.evaluate(el => el.remove());
  await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await settle(page);
  await page.clock.fastForward(500);
  assert.deepEqual(await sample(timing), paused);
  await play.press('Enter');
  await page.clock.fastForward(105);
  assert.equal(await slider.inputValue(), '3.7');
  await play.press('Enter');
}

async function checkPlayers(page, expected) {
  const figures = page.locator('figure:has(.transport)');
  assert.equal(await figures.count(), expected, page.url());
  for (const fig of await figures.all()) {
    const id = await fig.getAttribute('id');
    const play = fig.locator('[data-play]');
    const regions = fig.locator('[data-play-region]:not(.transport):visible');
    assert.ok(await regions.count(), id + ' needs a live drawing or result');
    await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
    await play.press('Enter');
    await settle(page);
    assert.equal(await play.innerText(), 'Pause', id);
    // Leave the question in view. Watching the entire figure would let
    // playback continue before the reader can see the first changing mark.
    const caption = fig.locator('figcaption').first();
    await caption.evaluate(el =>
      scrollBy(0, el.getBoundingClientRect().bottom - innerHeight + 4));
    await play.filter({ hasText: 'Resume' }).waitFor();
    assert.ok(await caption.evaluate(el => {
      const box = el.getBoundingClientRect();
      const mast = document.querySelector('.mast');
      const top = mast.getBoundingClientRect().bottom;
      return box.bottom > top && box.top < innerHeight;
    }), id + ' caption in view');
    const status = fig.locator('[role=status]');
    const before = await status.textContent();
    await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
    await settle(page);
    await page.clock.fastForward(3000);
    assert.equal(await status.textContent(), before, id);
    assert.equal(await play.innerText(), 'Resume', id);
  }
}

// One tick is a millisecond on the shared plot. The cursor may move
// continuously, but task ownership changes only at an event.
async function checkSchedules(page) {
  const fig = page.locator('#deadline-test');
  for (const selector of [
    '.schedules', '.seek', '.transport', '[role=status]',
  ]) {
    assert.ok(await fig.locator(selector + '[data-play-region]').isVisible(),
      'Trace 13 missing playback region ' + selector);
  }
  const play = fig.locator('[data-play]');
  const slider = fig.getByRole('slider');
  const positions = () => fig.locator('.needle').evaluateAll(nodes =>
    nodes.map(node => node.getBoundingClientRect().left));
  for (const reducedMotion of ['reduce', 'no-preference']) {
    await page.emulateMedia({ reducedMotion });
    await slider.press('Home');
    await play.evaluate(el => el.scrollIntoView({ block: 'center' }));
    await settle(page);
    const start = await positions();
    assert.equal(start.length, 3);
    await play.press('Enter');
    await page.clock.fastForward(850);
    const halfway = await positions();
    assert.equal(await slider.inputValue(), '0');
    assert.deepEqual(await fig.locator('[data-running]').allInnerTexts(),
      ['L runs', 'L runs', 'L runs']);
    await play.press('Enter');
    assert.deepEqual(await positions(), halfway, 'Pause holds the marker');
    await play.press('Enter');
    await page.clock.fastForward(2550);
    await play.press('Enter');
    assert.equal(await slider.inputValue(), '2');
    assert.deepEqual(await fig.locator('[data-running]').allInnerTexts(),
      ['M runs', 'L runs', 'L runs']);
    const end = await positions();
    for (const [i, first] of start.entries()) {
      assert.ok(end[i] > first && Math.abs(end[i] - end[0]) <= 1);
      const expected = reducedMotion === 'reduce' ? 0 : (end[i] - first) / 4;
      assert.ok(Math.abs(halfway[i] - first - expected) <= 1, reducedMotion);
    }
  }
}

// Run last on the same paused Playwright clock as checkTiming.
export async function checkPlayback(page) {
  const currentTheme = async () =>
    (await page.locator('html').getAttribute('data-theme')) ?? 'light';
  await page.setViewportSize({ width: 1363, height: 480 });
  for (const [slug, count] of [
    ['binary-adders', 5],
    ['a-number-in-bits', 2], ['therac-25-software-quality', 9],
  ]) {
    if (slug !== 'binary-adders') {
      await page.goto(new URL('../' + slug + '/', page.url()).href);
    }
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.transport').first().waitFor();
    for (const theme of ['light', 'dark']) {
      if (await currentTheme() !== theme) {
        await page.locator('#theme').press('Enter');
      }
      assert.equal(await currentTheme(), theme);
      if (slug === 'binary-adders') {
        const timing = page.locator('#timing-diagram');
        await timing.locator('details').evaluate(el => { el.open = true; });
        await timing.locator('.transport select').selectOption('2');
        await reducedScrub(page, timing);
        for (const operand of ['both', '0', '1']) {
          await timing.locator('.input-bar select').selectOption(operand);
          await tablesOnly(page, timing, false);
          await tablesOnly(page, timing, true);
        }
      }
      if (slug === 'therac-25-software-quality') await checkSchedules(page);
      await checkPlayers(page, count);
    }
  }
  console.log('IV-ACC 16 players, static tables and masthead resize passed');
}
