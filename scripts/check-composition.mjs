// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

const lesson = 'articles/therac-25-software-quality/';

async function checkContinuation(page, base) {
  await page.goto(base + lesson + '#deadline-test');
  await page.evaluate(() => document.fonts.ready);
  const slider = page.locator('#deadline-test input');
  assert.equal(await slider.inputValue(), '9');
  for (const width of [1600, 1920, 2160, 2560, 3440, 960, 320]) {
    const height = width >= 2160 ? 1260 : 900;
    await page.setViewportSize({ width, height });
    const heights = [];
    for (const ms of [0, 2, 9]) {
      await slider.press(ms === 9 ? 'End' : 'Home');
      if (ms === 2) {
        await slider.press('ArrowRight');
        await slider.press('ArrowRight');
        assert.deepEqual(await page.locator('[data-running]').allInnerTexts(),
          ['M runs', 'L runs', 'L runs']);
      }
      const result = await page.evaluate(() => {
        const panel = document.querySelector('#deadline-test');
        panel.scrollIntoView({ block: 'start' });
        const heading = document.querySelector('#deadline-test ~ h3');
        const pair = heading.nextElementSibling;
        const [left, right] = pair.children;
        function firstLine(el) {
          const range = document.createRange();
          range.selectNodeContents(el.querySelector('p') ?? el);
          return range.getClientRects()[0].toJSON();
        }
        return {
          heading: heading.id, group: pair.className,
          left: firstLine(left), right: firstLine(right),
          text: [left.innerText, right.innerText],
          body: pair.getBoundingClientRect().toJSON(),
          panel: panel.getBoundingClientRect().toJSON(),
          next: pair.nextElementSibling.getBoundingClientRect().top,
          mast: document.querySelector('.mast').getBoundingClientRect().bottom,
        };
      });
      const { panel, body, left, right, text } = result;
      const where = width + 'px at ' + ms + 'ms';
      assert.equal(result.heading, 'the-task-that-never-touches-the-command');
      assert.equal(result.group, 'text-pair');
      assert.match(text[0], /H finishes at 9\s+ms/);
      assert.match(text[1], /priority inversion/);
      assert.ok(result.next >= body.bottom - 1, where + ' following heading');
      assert.ok(panel.top >= result.mast - 1, where + ' obscured trace');
      heights.push(panel.height);
      if (width >= 1600) {
        assert.ok(Math.abs(left.top - right.top) <= 1, where + ' first lines');
        assert.ok(Math.abs(right.left - (body.left + body.width / 2 + 18)) <= 1,
          where + ' right column');
        assert.ok(Math.abs(left.left - body.left) <= 1, where + ' left column');
        assert.equal(panel.width, 1152);
        if (width === 1920 || width === 2560) {
          assert.ok(Math.max(left.bottom, right.bottom) <= height, where);
        }
      } else {
        assert.ok(right.top > left.bottom, where + ' sequence');
        assert.ok(Math.abs(right.left - left.left) <= 1, where + ' stacked');
      }
    }
    assert.ok(Math.max(...heights) - Math.min(...heights) <= 1,
      width + 'px schedule changes height ' + heights);
  }
}

// Exercise the same titled embed on either track and in its own row.
// Only this test page receives synthetic media. It never enters the feed.
function measureSlots() {
  const failures = [];
  const body = document.querySelector('.feature-grid .prose');
  const frame = document.createElement('figure');
  frame.innerHTML = '<figcaption>Two readings</figcaption>' +
    '<iframe title="Counter" srcdoc="<p>01</p>"></iframe>' +
    '<p>First sample, one pulse.</p><button>Inspect</button>';
  const pair = document.createElement('div');
  pair.className = 'pair';
  const prose = document.createElement('div');
  prose.className = 'explain';
  prose.textContent = 'Read the count.';
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const near = (x, y, name) => {
    if (Math.abs(x - y) > 1) failures.push([name, x, y]);
  };
  for (const placement of ['left', 'right', 'column', 'full']) {
    const full = placement === 'full';
    frame.dataset.span = full ? 'full' : 'column';
    if (placement === 'left' || placement === 'right') {
      pair.className = placement === 'left' ? 'inspect-first' : 'pair';
      if (placement === 'left') pair.replaceChildren(frame, prose);
      else pair.replaceChildren(prose, frame);
      body.replaceChildren(pair);
    } else {
      body.replaceChildren(frame);
    }
    // Choose limits near a real track, then vary the slot by one pixel.
    const unit = full ? 2 : 1;
    const cap = unit * 36 * rem;
    for (const [preset, hard, override, intrinsic, expected] of [
      [cap, cap + 50, 0, 0, cap],
      [cap, cap - 10, cap + 50, 0, cap - 10],
      [cap, cap + 50, cap - 20, 0, cap - 20],
      [cap, cap + 50, 0, cap - 30, cap - 30],
      [cap, cap + 50, 15 * rem, 0, 15 * rem],
    ]) {
      frame.style.cssText = '--figure-max:' + preset + 'px;' +
        '--figure-hard-max:' + hard + 'px;' +
        (override ? '--figure-limit:' + override + 'px;' : '') +
        (intrinsic ? '--figure-intrinsic:' + intrinsic + 'px;' : '');
      for (const delta of [-1, 0, 1]) {
        const slot = Math.max(expected, 33 * unit * rem) + delta;
        body.style.width = (full ? slot : 2 * slot + 2 * rem) + 'px';
        const offset = placement === 'right' ? slot + 2 * rem : 0;
        const left = body.getBoundingClientRect().left + offset;
        const box = frame.getBoundingClientRect();
        const label = [placement, slot, expected].join(' ');
        near(box.width, Math.min(slot, expected), label + ' width');
        near(box.left, left + (slot - box.width) / 2, label + ' centre');
        if (box.width > hard || frame.scrollWidth > frame.clientWidth) {
          failures.push(label + ' overflow');
        }
        for (const child of frame.children) {
          const rect = child.getBoundingClientRect();
          if (rect.left < box.left - 1 || rect.right > box.right + 1 ||
              !rect.height) failures.push(label + ' ' + child.tagName);
        }
      }
    }
  }
  return failures;
}

async function checkAlignment(page, base, denied) {
  if (denied) {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() { throw new DOMException('Storage disabled', 'SecurityError'); },
      });
    });
  }
  await page.goto(base + lesson);
  await page.evaluate(() => document.fonts.ready);
  const box = page.getByRole('checkbox', { name: 'Justify paragraphs' });
  const position = () => page.locator('#torque-path').evaluate(el =>
    el.getBoundingClientRect().left);
  const alignment = () => page.locator('.standfirst').evaluate(el =>
    getComputedStyle(el).textAlign);
  assert.equal(await alignment(), 'justify');
  assert.ok(await box.isChecked());
  const left = await position();
  await box.press('Space');
  assert.equal(await alignment(), 'start');
  assert.equal(await position(), left);
  await page.reload();
  assert.equal(await alignment(), denied ? 'justify' : 'start');
  await page.goto(base + 'about/');
  assert.equal(await box.isChecked(), denied);
  await page.emulateMedia({ media: 'print' });
  assert.ok(await box.isHidden());
}

export async function checkComposition(browser, base) {
  for (const denied of [true, false]) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 900 } });
    await checkAlignment(page, base, denied);
    await page.close();
  }
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ reducedMotion: 'reduce',
      viewport: { width: 1920, height: 900 } });
    await page.addInitScript(t => localStorage.setItem('interface-theme', t),
      theme);
    await checkContinuation(page, base);
    await page.setViewportSize({ width: 1920, height: 900 });
    await page.goto(base + lesson);
    await page.evaluate(() => document.fonts.ready);
    for (const size of [18, 36]) {
      await page.setViewportSize({ width: Math.ceil(size * 110), height: 900 });
      await page.evaluate(px => {
        document.documentElement.style.fontSize = px + 'px';
      }, size);
      assert.deepEqual(await page.evaluate(measureSlots), [], theme + ' ' + size);
    }
    await page.close();
  }
  const page = await browser.newPage({ javaScriptEnabled: false,
    viewport: { width: 320, height: 780 } });
  await page.goto(base + lesson);
  assert.ok(await page.locator('#justify-paragraphs').isHidden());
  await page.evaluate(() => document.fonts.ready);
  for (const mode of ['auto', 'none']) {
    await page.evaluate(value => {
      for (const p of document.querySelectorAll('p')) p.style.hyphens = value;
    }, mode);
    assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth &&
      getComputedStyle(document.querySelector('.standfirst')).textAlign
        === 'justify'), 'Narrow justification with hyphens ' + mode);
  }
  await page.close();
  console.log('IV-VIEW paired continuation, independent caps and alignment');
}
