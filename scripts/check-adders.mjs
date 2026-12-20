// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { full as evaluateCell, timing as samples } from '../src/logic/adders.ts';

async function inspectWhilePaused(page, chain, width) {
  const stage = i => chain.locator(`[data-index="${i}"] [data-inspect]`);
  await chain.locator('[data-preset=all]').click();
  await chain.locator('[data-preset=sign]').click();
  for (let i = width; i > 2; i--) {
    await chain.locator('[data-prev]').press('Enter');
  }
  const result = chain.locator('[data-result]');
  const count = chain.locator('[data-count]');
  const marker = chain.locator(`[data-index="${width - 1}"] [data-flip=a]`);
  await chain.locator('.inspect-gates summary').press('Enter');
  for (const input of ['pointer', 'keyboard']) {
    for (const i of [0, width - 1]) {
      const button = stage(i);
      if (input === 'pointer') await button.click();
      else await button.press('Space');
      assert.ok(await button.evaluate(el => el === document.activeElement));
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await count.innerText(), 'Step 2 of ' + width);
      assert.ok((await result.innerText()).endsWith('? | ' +
        '?'.repeat(width - 2) + '00'));
      assert.equal(await chain.locator('[data-play]').innerText(), 'Resume');
      assert.ok(await marker.evaluate(el => el.classList.contains('changed')));
      assert.ok(await chain.locator('.totals').isHidden());
      const explanation = await chain.locator('[data-explain]').innerText();
      const circuit = await chain.locator('[data-circuit]').textContent();
      if (i === 0) {
        assert.match(explanation, /Bit 0 .*Generate.*sum 0 and carry 1/);
        assert.match(circuit, /G OR H gives carry out 1/);
      } else {
        assert.match(explanation, /Sum and carry out are pending/);
        assert.match(circuit, /carry in pending give sum pending/);
        assert.match(circuit, /carry out pending/);
        const masked = chain.locator('.inspect-gates [data-value]:not(' +
          '[data-value=A], [data-value=B])');
        assert.ok(await masked.evaluateAll(els =>
          els.length > 0 && els.every(el => el.textContent === '?')));
      }
    }
  }
  await chain.locator('.inspect-gates summary').click();
  await stage(0).press('Enter');
  const initial = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await stage(0).evaluate(el => el === document.activeElement));
  await page.setViewportSize(initial);
  await page.locator('#theme').click();
  assert.equal(await stage(0).getAttribute('aria-pressed'), 'true');
  assert.equal(await chain.locator('[data-play]').innerText(), 'Resume');
  await chain.locator('[data-next]').click();
  assert.equal(await count.innerText(), 'Step 3 of ' + width);
  await marker.click();
  assert.equal(await count.innerText(), `Step ${width} of ${width}`);
  assert.equal(await chain.locator('[data-play]').innerText(),
    'Trace from start');
  assert.ok((await result.innerText()).endsWith('1 | ' + '0'.repeat(width)));
}

async function compareRows(page, panel) {
  const row = i => panel.locator(`[data-row="${i}"] button`);
  const initial = page.viewportSize();
  assert.equal(await panel.locator('[role=status]').count(), 1);
  for (const i of [5, 7, 6, 4, 3, 2, 1, 0]) {
    await row(i).press('Enter');
    const cell = evaluateCell(i >> 2, (i >> 1) & 1, i & 1);
    for (const [key, value] of Object.entries({
      G: cell.g, H: cell.h, S: cell.sum, Cout: cell.carry,
    })) {
      const wires = panel.locator(`[data-value="${key}"]`);
      const labels = await wires.allTextContents();
      assert.ok(labels.length > 0 && labels.every(bit => bit === String(value)));
    }
    assert.equal(await panel.locator('.chosen [data-source]').innerText(),
      cell.g ? 'First (G)' : cell.h ? 'Second (H)' : 'Neither');
  }
  const gutter = await page.addStyleTag({ content:
    'html {scrollbar-gutter:stable} ::-webkit-scrollbar {width:15px}' });
  for (const width of [1600, 1363, 390, 320]) {
    const height = width === 1363 ? 936 : width <= 390 ? 690 : 900;
    await page.setViewportSize({ width, height });
    if (width === 320) await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    await page.evaluate(() => document.fonts.ready);
    // Select from either edge. Centring the action would hide any shift
    // caused by inserting feedback or wrapping the change message.
    for (const [i, edge] of [[7, 'end'], [0, 'end'], [7, 'start'], [0, 'start']]) {
      const choice = row(i);
      await choice.evaluate((el, block) => el.scrollIntoView({ block }), edge);
      const before = await choice.boundingBox();
      if (edge === 'end') await choice.click();
      else await choice.press('Enter');
      const after = await choice.boundingBox();
      assert.ok(Math.abs(after.y - before.y) <= 1 && after.y >= 0
        && after.y + after.height <= height, 'Row moved at ' + width);
      assert.ok(await choice.evaluate(el => el === document.activeElement));
      const back = panel.getByRole('link', { name: 'View updated circuit' });
      const box = await back.boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= height,
        'Return link visible by selected row at ' + width);
      await back.press('Enter');
      assert.ok(await panel.locator('#full-adder-circuit')
        .evaluate(el => el === document.activeElement));
      assert.equal(await choice.getAttribute('aria-pressed'), 'true');
      if (width === 1600) {
        const circuit = await panel.locator('.wide-board').boundingBox();
        const sum = await panel.locator('[data-result]').boundingBox();
        assert.ok(circuit.y > 0 && sum.y + sum.height <= 900);
      }
    }
  }
  await page.evaluate(() => document.documentElement.style.fontSize = '');
  await gutter.evaluate(el => el.remove());
  await page.setViewportSize(initial);
}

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

  await compareRows(page, full);
  await inspectWhilePaused(page, chain, 4);
  await chain.locator('[data-width]').selectOption('8');
  await inspectWhilePaused(page, chain, 8);
  assert.equal(await chain.locator('.slice:visible button').count(), 24);
  await chain.getByRole('link', { name: 'Skip to playback' }).press('Enter');
  assert.ok(await focused(chain.locator('[data-play]')));
  await chain.locator('[data-preset=all]').click();
  const result = chain.locator('[data-result]');
  assert.match(await result.innerText(), /1 \| 00000000/);
  await chain.locator('[data-index="3"] [data-inspect]').press('Space');
  assert.equal(await chain.locator('[data-inspected]').innerText(), '3');

  await checkTiming(page, timing);
  await checkPrintAndStep(page, chain, full, timing);
  console.log('V04 V08 adder states, focus, shortcut and traces passed');
}

// Use the same test clock as the timing comparison. Discrete traces have
// dwell time between steps, but no cursor at a fractional position.
async function checkPrintAndStep(page, chain, full, timing) {
  const play = chain.locator('[data-play]');
  const prev = chain.locator('[data-prev]');
  const count = chain.locator('[data-count]');
  const stage = chain.locator('[data-index="0"] [data-inspect]');
  const carry = full.locator('[data-value=Cout]').first();
  const slider = timing.locator('input[type=range]');
  await slider.evaluate(el => {
    el.value = '3.5';
    el.dispatchEvent(new Event('input'));
  });
  await full.locator('[data-prev]').press('Enter');
  assert.equal(await carry.textContent(), '?');
  await chain.locator('[data-width]').selectOption('4');
  await chain.locator('[data-preset=sign]').press('Enter');
  await play.scrollIntoViewIfNeeded();
  await play.press('Enter');
  await page.clock.fastForward(300);
  assert.equal(await prev.getAttribute('aria-disabled'), 'true');
  assert.equal(await stage.getAttribute('aria-pressed'), 'true');
  assert.equal(await chain.locator('[data-inspected]').innerText(), '0');
  await page.clock.fastForward(3150);
  await play.press('Enter');
  assert.equal(await count.innerText(), 'Step 2 of 4');
  await stage.press('Space');

  await page.evaluate(() => dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({ media: 'print' });
  assert.match(await chain.locator('[data-result]').innerText(), /0 \| 1000/);
  assert.ok(await chain.locator('.totals').isVisible());
  assert.match(await carry.textContent(), /^[01]$/);
  assert.equal(await slider.inputValue(), '8');
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => dispatchEvent(new Event('afterprint')));

  assert.ok(await stage.evaluate(el => document.activeElement === el));
  assert.equal(await stage.getAttribute('aria-pressed'), 'true');
  assert.equal(await count.innerText(), 'Step 2 of 4');
  assert.equal(await play.innerText(), 'Resume');
  assert.ok(await chain.locator('.totals').isHidden());
  assert.equal(await carry.textContent(), '?');
  assert.equal(await slider.inputValue(), '3.5');
  assert.equal(await timing.locator('.transport select').inputValue(), '2');
  await prev.press('Enter');
  assert.equal(await count.innerText(), 'Step 1 of 4');
  await chain.locator('[data-next]').press('Enter');
  assert.equal(await count.innerText(), 'Step 2 of 4');
  await timing.locator('[data-prev]').press('Enter');
  assert.equal(await slider.inputValue(), '3');
}

async function checkTiming(page, timing) {
  const scrub = timing.locator('input[type=range]');
  const select = timing.locator('.input-bar select');
  const button = timing.locator('[data-play]');
  const results = timing.locator('[data-result]:visible');
  const feedback = timing.locator('[role=status]');
  const seek = t => scrub.evaluate((el, value) => {
    el.value = String(value);
    el.dispatchEvent(new Event('input'));
  }, t);

  const expected = [15, 11].map(a => samples(a, 0));
  async function verify(t) {
    const actual = await timing.locator('.plot').evaluateAll(plots =>
      plots.map(plot => {
        const values = [...plot.querySelectorAll('[data-reading]')];
        const trace = plot.querySelector('.trace');
        const cursor = getComputedStyle(trace, '::before').left;
        const fraction = parseFloat(cursor) /
          trace.getBoundingClientRect().width;
        return {
          fraction,
          bits: values.map(el => Number(el.textContent)),
          changed: values.map(el => el.classList.contains('changed')),
          time: plot.querySelector('.now').textContent.replace('−', '-'),
        };
      }));
    assert.equal(actual.length, 2);
    const i = Math.floor(t) + 1;
    for (const [k, plot] of actual.entries()) {
      const { signals } = expected[k][i];
      assert.equal(Number(plot.time), Math.floor(t));
      assert.deepEqual(plot.bits, signals);
      assert.deepEqual(plot.changed, signals.map((v, j) =>
        i > 0 && v !== expected[k][i - 1].signals[j]));
      assert.ok(Math.abs(plot.fraction - (t + 1.5) / 10) < .001);
    }
  }

  assert.deepEqual(await results.allInnerTexts(), [
    't = 8 · C4 | S = 1 | 0000', 't = 8 · C4 | S = 0 | 1100',
  ]);
  await scrub.press('ArrowLeft');
  assert.deepEqual(await results.allInnerTexts(), [
    't = 7 · C4 | S = 0 | 0000', 't = 7 · C4 | S = 0 | 1100',
  ]);
  for (const operand of ['1', '0', 'both']) {
    await select.selectOption(operand);
    assert.equal(await results.count(), operand === 'both' ? 2 : 1);
    assert.equal(await scrub.inputValue(), '7');
    assert.equal(await button.innerText(), 'Resume');
    assert.match(await timing.locator('.task-hint').innerText(), /if anything/);
  }
  for (let t = -1; t <= 8; t += .5) {
    await seek(t);
    await verify(t);
  }
  await button.scrollIntoViewIfNeeded();
  const start = new Date('2026-01-01T00:00:00Z');
  await page.clock.install({ time: start });
  await page.clock.pauseAt(start.getTime() + 1000);
  await button.press('Enter');
  await page.clock.fastForward(525);
  await verify(-1); // Under reduced motion the marker changes at ticks only.
  await button.press('Enter');
  await timing.locator('[data-reset]').press('Enter');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await button.press('Enter');
  await page.clock.fastForward(3675);
  await verify(2.5);
  await timing.locator('.transport select').selectOption('2');
  await verify(2.5);
  await page.clock.fastForward(525);
  await button.press('Enter');
  await verify(3.5);
  const paused = await feedback.textContent();
  assert.match(paused, /^Tick 3\./);
  await seek(3.5);
  await verify(3.5);
  await button.press('Enter');
  await page.clock.fastForward(100);
  assert.equal(await feedback.textContent(), paused);
  await page.clock.fastForward(4000);
  await verify(8);
  assert.equal(await button.innerText(), 'Replay');
  await button.press('Enter');
  await verify(-1);
  await timing.evaluate(el => {
    const mast = document.querySelector('.mast').getBoundingClientRect();
    scrollBy(0, el.getBoundingClientRect().bottom - mast.height / 2);
  });
  await button.filter({ hasText: 'Resume' }).waitFor();
  await page.clock.fastForward(1000);
  await verify(-1);
  await button.scrollIntoViewIfNeeded();
  await button.press('Enter');
  assert.equal(await button.innerText(), 'Pause');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden',
      { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(1000);
  await verify(-1);
  assert.equal(await button.innerText(), 'Resume');
}
