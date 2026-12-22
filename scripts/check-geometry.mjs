// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { measureLayout } from './measure-layout.mjs';

// Measure rendered tracks against IV-VIEW independently of CSS tokens.
export function measureGeometry() {
  const box = el => el.getBoundingClientRect();
  const one = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const px = (el, key) => parseFloat(getComputedStyle(el)[key]);
  const root = document.documentElement;
  const rem = px(root, 'fontSize');
  const usable = box(root).width;
  const body = one('.feature-grid .prose');
  const gutter = Math.max(rem, Math.min(.04 * innerWidth, 4 * rem));
  const frame = Math.min(usable - 2 * gutter, (body ? 100 : 88) * rem);
  const inset = (usable - frame) / 2;
  const problems = [];
  const warnings = [];
  function near(actual, wanted, name) {
    if (!(Math.abs(actual - wanted) <= 1)) {
      problems.push(name + ' expected ' + wanted + ', saw ' + actual);
    }
  }
  for (const sel of ['.bar.wrap', 'main.wrap', '.foot.wrap']) {
    const el = one(sel);
    const left = px(el, 'paddingLeft');
    const right = px(el, 'paddingRight');
    near(box(el).left, 0, sel + ' start');
    near(box(el).right, usable, sel + ' end');
    near(left, right, sel + ' symmetry');
    near(left, inset, sel + ' margin');
  }
  for (const el of all('.feature-head .drawing, .story .drawing')) {
    const b = box(el);
    near(b.height, b.width * 190 / 300, 'cover aspect');
    if (!b.width || b.left < inset - 1 || b.right > usable - inset + 1) {
      problems.push('Cover outside the reading frame');
    }
  }
  if (root.scrollWidth > root.clientWidth) problems.push('Page overflow');
  if (!body) return { problems };
  const rail = one('.contents');
  const text = box(body);
  const bounds = box(one('.feature-grid'));
  const hasRail = usable >= 52 * rem;
  const available = frame - (hasRail ? 16 * rem : 0);
  const paired = available >= 64 * rem;
  // The page mode is a property of the available space. A page need not
  // have any pairs, and an individual comparison may split independently.
  const mode = !hasRail ? 'ultra_narrow' : !paired ? 'narrow' :
    frame >= 100 * rem ? 'wide' : 'regular';
  const proseSize = px(body, 'fontSize');
  const phone = screen.width < 800 && devicePixelRatio === 1;
  near(proseSize, rem * (phone ? 1.0625 : 1.25), 'prose size');
  near(px(body, 'lineHeight'), 1.55 * proseSize, 'line spacing');
  const full = paired ? available : Math.min(available, 32.8 * proseSize);
  const column = paired ? (full - 2 * rem) / 2 : full;
  const start = bounds.right - available;
  near(bounds.left, inset, 'frame start');
  near(bounds.width, frame, 'frame width');
  near(text.left, start + (available - full) / 2, 'body start');
  near(text.width, full, 'body width');
  // The rail can extend its scroll box into the gap to protect focus rings.
  const railEnd = box(rail).right + px(rail, 'marginRight');
  const railWidth = railEnd - box(rail).left + px(rail, 'marginLeft');
  if (hasRail) {
    near(railWidth, 14 * rem, 'rail');
    near(start - railEnd, 2 * rem, 'rail gap');
  } else {
    near(railWidth, available, 'collapsed contents');
  }

  const title = one('.article-heading > h1');
  const intro = one('.article-heading > h1 + .standfirst');
  const meta = one('.article-heading > .standfirst + .article-meta');
  const openingOrder = Boolean(title && intro && meta &&
    all('.standfirst').length === 1 && box(title).bottom <= box(intro).top &&
    box(intro).bottom <= box(meta).top);
  if (!openingOrder || !px(intro, 'borderInlineStartWidth')) {
    problems.push('Missing title, ruled standfirst or metadata in sequence');
  } else {
    near(box(intro).left, box(title).left, 'standfirst start');
    near(px(intro, 'fontSize'), proseSize, 'standfirst size');
  }
  for (const el of all('.prose > :is(p, h2, h3, ul, ol):not([data-span])')) {
    near(box(el).left, text.left, el.tagName + ' start');
  }
  for (const el of all('.prose > .reading-only')) {
    const width = Math.min(column, 32.8 * proseSize);
    near(box(el).width, width, 'reading section width');
    near(box(el).left, text.left + (full - width) / 2, 'reading section start');
    if (!el.firstElementChild?.matches('h2') ||
        el.querySelectorAll('h2').length !== 1 || el.querySelector('figure')) {
      problems.push('Expected a whole text-only section');
    }
  }
  for (const el of all('.feature-grid .prose h2')) {
    const block = el.closest('.reading-only') ?? body;
    near(box(el).left, box(block).left, el.id + ' rule start');
    near(box(el).right, box(block).right, el.id + ' rule end');
    if (!px(el, 'borderTopWidth')) problems.push(el.id + ' missing rule');
    const title = el.querySelector('.section-name');
    if (!title || box(title).width > 22 * px(title, 'fontSize') + 1) {
      problems.push(el.id + ' missing or unbounded title');
    }
  }
  for (const p of all('.prose > p, .explain > p, .exhibit > p, ' +
      '.text-pair > p, .text-pair > div > p, .standfirst, ' +
      '.reading-only p, .inspect-first > p')) {
    if (box(p).width > 32.8 * px(p, 'fontSize') + 1 / 64) {
      problems.push('Prose exceeds 32.8em');
    }
    const style = getComputedStyle(p);
    if (style.textAlign !== 'justify' || style.textAlignLast !== 'start') {
      problems.push('Expected default justification on ' +
        p.textContent.trim().slice(0, 30));
    }
  }

  // Measure the reserved slot from the body and the track containing it.
  // A capped drawing may be much smaller than the track on either side.
  const pairSelector = '.pair, .inspect-first, .text-pair';
  const items = pair => [...pair.children].filter(el => el.checkVisibility());
  const trackLeft = index => index && paired ? text.right - column : text.left;
  for (const pair of all(pairSelector)) {
    if (!pair.checkVisibility()) continue;
    const [lead, exhibit, extra] = items(pair);
    const inspect = pair.matches('.inspect-first');
    const prose = pair.matches('.text-pair');
    if (!lead || !exhibit || extra ||
        (!prose && !lead.matches(inspect ? 'figure, .exhibit' : '.explain')) ||
        (inspect && !exhibit.matches('.explain'))) {
      problems.push('Missing or reordered pair ' + pair.className);
      continue;
    }
    const a = box(lead), b = box(exhibit);
    const name = pair.className + ' ' + exhibit.className;
    near(box(pair).left, text.left, name + ' start');
    near(box(pair).width, full, name + ' allocation');
    for (const [index, el] of [lead, exhibit].entries()) {
      // The painted frame of a figure is checked separately below.
      if (el.hasAttribute('data-span')) continue;
      near(box(el).left, trackLeft(index), name + ' track ' + index + ' start');
      const width = el.matches('p') ? Math.min(column, 32.8 * proseSize)
        : column;
      near(box(el).width, width, name + ' track ' + index + ' width');
    }
    if (paired) {
      near(b.top, a.top, name + ' top');
    } else if (b.top < a.bottom) {
      problems.push(name + ' reversed stack');
    }
  }
  const tracks = {};
  for (const grid of all('.experiment-grid, .comparison-grid')) {
    const fig = grid.closest('figure');
    const children = [...grid.children].filter(el => el.checkVisibility());
    const comparison = grid.matches('.comparison-grid');
    const name = comparison ? 'comparison' : 'experiment';
    const single = comparison && ['0', '1'].includes(fig?.dataset.show);
    if (!fig || children.length !== (single ? 1 : 2)) {
      problems.push(name + ' missing or unexpected area');
      continue;
    }
    const rect = box(grid);
    const [a, b] = children.map(box);
    // Internal grids respond to the frame's content box. Count the
    // padding and border once, regardless of the space outside the frame.
    const inset = side => px(fig, 'padding' + side) +
      px(fig, 'border' + side + 'Width');
    near(rect.left, box(fig).left + inset('Left'), name + ' inner start');
    near(rect.right, box(fig).right - inset('Right'), name + ' inner end');
    near(a.left, rect.left, name + ' first area');
    if (single) {
      near(a.right, rect.right, name + ' single area');
      continue;
    }
    near(b.right, rect.right, name + ' second area');
    if (rect.width >= (comparison ? 41 : 58) * rem) {
      const gap = (comparison ? 2 : 1.6) * rem;
      const side = comparison ? (rect.width - gap) / 2 : rect.width * .36;
      near(a.width, rect.width - side - gap, name + ' first width');
      near(b.width, side, name + ' second width');
      near(b.left - a.right, gap, name + ' gap');
      near(b.top, a.top, name + ' top');
      tracks[name] = [a.width, b.left - a.right, b.width];
    } else {
      near(a.right, rect.right, name + ' stacked end');
      near(b.left, rect.left, name + ' stacked start');
      if (b.top < a.bottom) problems.push(name + ' reversed stack');
      tracks[name] = [a.width];
    }
  }
  const figures = [];
  const exhibits = '[data-span], figure, .comparison, .formula, blockquote, ' +
    '.worksheet, table, video, iframe, embed, pre';
  for (const el of all('.prose :is(' + exhibits + ')')) {
    if (!el.checkVisibility()) continue;
    const rect = box(el);
    const parent = box(el.parentElement);
    const id = el.id || (el.className || el.tagName) + ' ' +
      el.textContent.trim().replace(/\s+/g, ' ').slice(0, 24);
    if (rect.width <= 0 || rect.left < parent.left - 1 ||
        rect.right > parent.right + 1 || el.scrollWidth > el.clientWidth) {
      problems.push(id + ' outside containing block or overflowing');
    }
    // These ceilings are specified independently of component presets.
    const ceiling = el.matches('.column-demo') ? 30 :
      el.matches('.capacity, .page-break') ? 32 :
      el.matches('table') ? 56 : Infinity;
    if (rect.width > ceiling * rem) {
      problems.push(id + ' exceeds ' + ceiling + 'rem');
    }
    // A table or diagram within an experiment has no independent outer
    // allocation. Its enclosing figure, including the key, is the frame.
    if (!el.hasAttribute('data-span') && el.parentElement.closest(exhibits)) {
      continue;
    }
    const pair = el.closest(pairSelector);
    const span = el.dataset.span;
    if (!['column', 'full'].includes(span) || (pair && span === 'full')) {
      problems.push(id + ' invalid or missing span');
      continue;
    }
    const index = pair && items(pair).findIndex(child => child.contains(el));
    const slotLeft = trackLeft(index);
    const slotWidth = span === 'full' ? full : column;
    const style = getComputedStyle(el);
    function cap(key, optional = false) {
      const raw = style.getPropertyValue('--figure-' + key).trim();
      if (!raw && optional) return Infinity;
      const value = parseFloat(raw);
      if (!(value > 0) || !/^\d*\.?\d+(?:px|rem)$/.test(raw)) {
        problems.push(id + ' missing or invalid figure ' + key + ' ' + raw);
      }
      return raw.endsWith('rem') ? value * rem : value;
    }
    const hard = cap('hard-max');
    const limit = cap('limit', true);
    if (Number.isFinite(limit) && limit > hard) {
      warnings.push(id + ' --figure-limit exceeds the hard maximum of ' +
        hard + 'px and will be clamped');
    }
    const effectiveMax = Math.min(cap('max'), hard, limit,
      cap('intrinsic', true));
    const centreError = rect.left + (rect.width - slotWidth) / 2 - slotLeft;
    near(rect.width, Math.min(slotWidth, effectiveMax), id + ' frame width');
    near(centreError, 0, id + ' centre error');
    if (rect.width > hard) problems.push(id + ' exceeds hard maximum');
    figures.push({ id, span, slotLeft, slotWidth, effectiveMax,
      frameWidth: rect.width, centreError });
  }
  const eligible = one('.pair');
  const lead = eligible?.querySelector('.explain') ?? one('.prose > p');
  const companion = eligible?.children[1];
  const gap = companion && (paired
    ? box(companion).left - box(lead).right
    : box(companion).top - box(lead).bottom);
  return {
    problems, mode, rem, usable, tracks, viewport: [innerWidth, innerHeight],
    full, column, figures, openingOrder, proseSize, warnings,
    readingOnly: one('.reading-only')?.getBoundingClientRect().width,
    inspectFirst: one('.inspect-first')?.getBoundingClientRect().width,
    screen: [screen.width, screen.height], scale: devicePixelRatio,
    frame: bounds.width, left: bounds.left, right: usable - bounds.right,
    rail: hasRail ? railWidth : 0, body: text.width,
    cover: one('.feature-head .drawing')?.getBoundingClientRect().width,
    prose: lead?.getBoundingClientRect().width, textStart: text.left, gap,
    converter: one('.capacity')?.getBoundingClientRect().width,
    opener: one('.column-demo')?.getBoundingClientRect().width,
    openerStart: one('.column-demo')?.getBoundingClientRect().left,
  };
}

const drive = 'articles/drive-capacity/';
const adders = 'articles/binary-adders/';
const numbers = 'articles/a-number-in-bits/';
const rfcs = 'articles/plain-text-rfcs/';
const quality = 'articles/therac-25-software-quality/';

async function settle() {
  await document.fonts.ready;
  await new Promise(done => requestAnimationFrame(() =>
    requestAnimationFrame(done)));
}

// Retest the short sums and scripts with a classic scrollbar and doubled
// text. The negative subnormal keeps all 52 fraction digits, both signs
// and a four-digit exponent, forcing wrapped factors on small screens.
async function checkEquations(page, route) {
  const issues = [];
  async function check(state) {
    await page.evaluate(settle);
    const { problems } = await page.evaluate(measureLayout, {});
    issues.push(...problems.map(msg => state + ' ' + msg));
  }
  const field = page.locator('#word-inspector');
  if (route === numbers) {
    await field.locator('[data-width]').selectOption('64');
    await field.locator('input').fill('800FFFFFFFFFFFFF');
    await field.locator('input').press('Enter');
    await field.locator('details summary').click();
    await check('binary64');
  }
  await page.evaluate(() => {
    const root = document.documentElement;
    const size = parseFloat(getComputedStyle(root).fontSize);
    root.style.fontSize = 2 * size + 'px';
  });
  await check('200%');
  if (route === numbers) {
    const shown = field.locator('[data-significand]:visible, ' +
      '[data-binary]:visible');
    assert.equal(await shown.textContent(), '−0.' + '1'.repeat(52));
    await field.locator('[data-width]').selectOption('32');
    await field.locator('[data-sample]').selectOption('0');
    await check('binary32 200%');
  }
  return issues;
}

async function probe(browser, base, display, routes, reserve = false) {
  const { id, viewport, screen, scale } = display;
  const page = await browser.newPage({
    viewport, screen, deviceScaleFactor: scale,
    reducedMotion: reserve ? 'no-preference' : 'reduce',
  });
  page.setDefaultTimeout(6000);
  const results = [];
  try {
    for (const route of routes) {
      assert.ok((await page.goto(base + route)).ok(), route);
      if (reserve) {
        await page.addStyleTag({ content:
          'html {scrollbar-gutter:stable} ::-webkit-scrollbar {width:15px}' });
      }
      const toggle = page.locator('#theme');
      const dark = await toggle.getAttribute('aria-pressed') === 'true';
      for (const change of [false, true]) {
        if (change) {
          const menu = page.locator('#menu > summary');
          const compact = !await toggle.isVisible();
          if (compact) await menu.click();
          await toggle.click();
          if (compact && await toggle.isVisible()) await menu.click();
        }
        await page.evaluate(settle);
        const theme = dark !== change ? 'dark' : 'light';
        assert.equal(await toggle.getAttribute('aria-pressed'),
          String(theme === 'dark'), id + ' ' + route);
        const reading = await page.evaluate(measureGeometry);
        if (reading.mode) {
          assert.deepEqual(reading.screen, [screen.width, screen.height]);
          assert.deepEqual(reading.viewport, [viewport.width, viewport.height]);
          assert.equal(reading.scale, scale);
          if (reserve || viewport.width <= 390) {
            const { problems } = await page.evaluate(measureLayout, {});
            reading.problems.push(...problems);
          }
          if (change && id === 'scrollbar' &&
              [adders, numbers].includes(route)) {
            reading.problems.push(...await checkEquations(page, route));
          }
        }
        // The cover is optional. Repeat the real title group with the
        // art removed, without changing the page used by the next theme.
        if (route === quality && ['320', '1600'].includes(id)) {
          const drawing = page.locator('.feature-head .drawing');
          const art = await drawing.elementHandle();
          await art.evaluate(el => el.remove());
          const bare = await page.evaluate(measureGeometry);
          reading.problems.push(...bare.problems.map(s => 'no art ' + s));
          await art.evaluate(el =>
            document.querySelector('.feature-head').append(el));
        }
        results.push({ id, theme, route, ...reading });
      }
    }
    return results;
  } finally {
    await page.close();
  }
}

// Pass the initial readings from the normal browser matrix to avoid a
// second navigation through the publication at each reference size.
export async function checkGeometry(browser, base, displays, routes,
  rows = []) {
  const modes = {
    '14-full': 'wide', '27-full': 'wide', '24-full': 'regular',
    '14-full-150': 'wide', '27-full-150': 'wide',
    '14-half': 'narrow', '27-half': 'narrow', '24-half': 'narrow',
    '14-half-150': 'narrow', '27-half-150': 'narrow',
  };
  const errors = [];
  const warnings = new Set();
  const summary = [];
  function collect(id, readings, expected, paths) {
    for (const theme of ['light', 'dark']) {
      const samples = readings.filter(s => s.id === id && s.theme === theme);
      assert.deepEqual(new Set(samples.map(s => s.route)), new Set(paths), id);
      for (const sample of samples) {
        const where = [id, theme, sample.route].join(' ');
        for (const message of sample.warnings ?? []) {
          const warning = sample.route + ' ' + message;
          if (warnings.has(warning)) continue;
          console.warn('IV-VIEW', warning);
          warnings.add(warning);
        }
        errors.push(...sample.problems.map(msg => where + ' ' + msg));
        if (sample.route.startsWith('articles/') && sample.mode !== expected) {
          errors.push(where + ' expected ' + expected + ', saw ' + sample.mode);
        }
      }
      const storage = samples.find(s => s.route === drive);
      const logic = samples.find(s => s.route === adders);
      const history = samples.find(s => s.route === rfcs);
      assert.ok(storage.converter && logic.opener, id + ' missing examples');
      assert.ok(logic.tracks.experiment && logic.tracks.comparison &&
        logic.inspectFirst && history.readingOnly,
        id + ' missing composition');
      const { problems, route, figures, ...record } = storage;
      const panels = samples.find(s => s.route === quality).figures;
      for (const [id, span, limit] of [
        ['torque-path', 'column', 38],
        ['deadline-test', 'full', 64],
      ]) {
        const panel = panels.find(item => item.id === id);
        assert.equal(panel?.span, span, id + ' span');
        assert.equal(panel.effectiveMax, limit * Math.min(18, storage.rem),
          id + ' maximum');
      }
      summary.push({ ...record, tracks: logic.tracks, opener: logic.opener,
        openerStart: logic.openerStart,
        figures: panels.filter(item =>
          ['torque-path', 'deadline-test'].includes(item.id)) });
    }
  }
  for (const display of displays) {
    const data = rows.length ? rows :
      await probe(browser, base, display, routes);
    collect(display.id, data, modes[display.id], routes);
  }
  for (const width of [320, 375, 383, 384, 385, 390, 1600, 1619, 1620, 3440]) {
    const id = String(width);
    const height = width === 320 ? 780 : width === 390 ? 844 :
      width === 3440 ? 1440 : 900;
    const viewport = { width, height };
    const data = await probe(browser, base, {
      id, viewport, screen: viewport, scale: 1,
    }, routes);
    collect(id, data, width < 400 ? 'ultra_narrow' :
      width === 3440 ? 'wide' : 'regular', routes);
  }
  const ref = (id, theme = 'light') =>
    summary.find(s => s.id === id && s.theme === theme);
  for (const theme of ['light', 'dark']) {
    const a = ref('1619', theme), b = ref('1620', theme);
    assert.ok(Math.abs(a.converter - b.converter) <= 2, 'Converter jump');
    const wide = ref('27-full', theme);
    for (const key of ['frame', 'body', 'converter', 'opener', 'cover']) {
      assert.ok(Math.abs(ref('3440', theme)[key] - wide[key]) <= 1,
        key + ' grew beyond the wide frame');
    }
  }
  await checkCompositionBoundaries(browser, base, ref, collect);
  console.log('IV-VIEW geometry', JSON.stringify(summary));
  assert.equal(errors.length, 0, errors.slice(0, 20).join('\n'));
}

async function checkCompositionBoundaries(browser, base, ref, collect) {
  // Sweep all three type profiles. Recreate each page with a fixed screen
  // because changing viewport size can reset device media queries.
  for (const id of ['390', '27-full', '27-full-150']) {
    const sample = ref(id);
    const { rem, scale } = sample;
    const [width, height] = sample.screen;
    const screen = { width, height };
    const reserve = id === '27-full';
    const paths = [drive, adders, rfcs, quality];
    let bar = sample.viewport[0] - sample.usable;
    if (reserve) {
      const viewport = { width: 1363, height: 936 };
      const settings = { id: 'scrollbar', scale, screen, viewport };
      const cases = [...paths, numbers];
      const data = await probe(browser, base, settings, cases, true);
      bar = viewport.width - data[0].usable;
      assert.equal(bar, 15, 'Classic scrollbar width');
      collect('scrollbar', data, 'narrow', cases);
    }
    // At pairing, 80rem must fit after two 4vw gutters. At the wide
    // threshold gutters have reached their individual 4rem caps.
    const rail = 52 * rem + bar;
    const pairs = (80 * rem + bar) / .92;
    const wide = 108 * rem + bar;
    const starts = [rail, pairs, wide];
    if (reserve) {
      // Cross the compact figures' 30/32rem limits, the 32.8em prose
      // ceiling (41rem on desktop) with and without the rail, then
      // 32rem and 38rem in a single track of a two-column body.
      assert.equal(Math.ceil(pairs), 1582, 'Classic scrollbar split');
      starts.push(20 * rem + bar, 24 * rem + bar, (30 * rem + bar) / .92,
        (32 * rem + bar) / .92, (41 * rem + bar) / .92,
        (57 * rem + bar) / .92, (82 * rem + bar) / .92, 102 * rem + bar);
    }
    for (const threshold of starts) {
      for (const offset of [-1, 0, 1]) {
        const width = Math.ceil(threshold) + offset;
        const key = id + '/' + width;
        const readings = await probe(browser, base, {
          id: key, scale, screen, viewport: { width, height: 780 },
        }, paths, reserve);
        assert.equal(readings[0].rem, rem, key + ' type profile');
        const expected = width < rail ? 'ultra_narrow' :
          width < pairs ? 'narrow' : width < wide ? 'regular' : 'wide';
        collect(key, readings, expected, paths);
      }
    }
  }
}
