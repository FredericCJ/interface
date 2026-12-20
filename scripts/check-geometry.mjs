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
  near(bounds.left, inset, 'frame start');
  near(bounds.width, frame, 'frame width');
  near(text.right, bounds.right, 'body end');
  near(text.width, available, 'body width');
  // The rail can extend its scroll box into the gap to protect focus rings.
  const railEnd = box(rail).right + px(rail, 'marginRight');
  const railWidth = railEnd - box(rail).left + px(rail, 'marginLeft');
  if (hasRail) {
    near(railWidth, 14 * rem, 'rail');
    near(text.left - railEnd, 2 * rem, 'rail gap');
  } else {
    near(railWidth, available, 'collapsed contents');
  }
  for (const el of all('.prose > :is(p, h2, h3, ul, ol, blockquote)')) {
    near(box(el).left, text.left, el.tagName + ' start');
  }
  for (const el of all('.prose > .reading-only')) {
    const width = Math.min(available, 30 * px(el, 'fontSize'));
    near(box(el).width, width, 'reading section width');
    near(box(el).left, text.left + (paired ? (available - width) / 2 : 0),
      'reading section start');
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
      '.reading-only p, .inspect-first > p')) {
    if (box(p).width > 30 * px(p, 'fontSize') + 1 / 64) {
      problems.push('Prose exceeds 30em');
    }
  }
  for (const pair of all('.pair, .inspect-first')) {
    // Astro may emit a script after a component. Only count drawn items.
    const [lead, exhibit] = [...pair.children].filter(el =>
      el.checkVisibility());
    const inspect = pair.matches('.inspect-first');
    if (!lead?.matches(inspect ? 'figure' : '.explain') || !exhibit ||
        (inspect && !exhibit.matches('.explain'))) {
      problems.push('Missing or reordered pair ' + pair.className);
      continue;
    }
    const a = box(lead), b = box(exhibit);
    const split = paired && !pair.matches('.full');
    const width = Math.min(30 * px(inspect ? pair : lead, 'fontSize'),
      available * (split ? .52 : 1));
    const name = pair.className + ' ' + exhibit.className;
    near(a.left, text.left, name + ' start');
    if (split || !inspect) near(a.width, width, name + ' first track');
    if (split) {
      near(b.left - a.right, 2 * rem, name + ' gap');
      near(b.top, a.top, name + ' top');
    } else {
      near(b.left, a.left, name + ' stacked start');
      if (b.top < a.bottom) problems.push(name + ' reversed stack');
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
    // Compare the outer experiment allocation with the body width.
    // Only the two outside edges lose space to the shared frame.
    const pad = px(fig, 'paddingLeft') + px(fig, 'borderLeftWidth');
    near(box(fig).width, available, name + ' figure width');
    near(rect.left, text.left + pad, name + ' inner start');
    near(rect.right, text.right - pad, name + ' inner end');
    near(a.left, rect.left, name + ' first area');
    if (single) {
      near(a.right, rect.right, name + ' single area');
      continue;
    }
    near(b.right, rect.right, name + ' second area');
    if (comparison ? rect.width >= 41 * rem : paired) {
      const width = comparison ? (rect.width - 2 * rem) / 2 :
        Math.min(56 * rem, available - 26 * rem) - pad;
      near(a.width, width, name + ' first width');
      near(b.left - a.right, 2 * rem, name + ' gap');
      near(b.top, a.top, name + ' top');
      tracks[name] = [a.width, b.left - a.right, b.width];
    } else {
      near(a.right, rect.right, name + ' stacked end');
      near(b.left, rect.left, name + ' stacked start');
      if (b.top < a.bottom) problems.push(name + ' reversed stack');
      tracks[name] = [a.width];
    }
  }
  for (const el of all('.prose figure, .comparison, .exhibit, .prose table')) {
    const rect = box(el);
    if (!rect.width && el.matches('table')) continue;
    const parent = box(el.parentElement);
    const cap = el.matches('.experiment, .timing') ? 84 :
      el.matches('.quality-panel') ? 64 :
      el.matches('.column-demo') ? 30 :
      el.matches('.capacity, .page-break') ? 32 :
      el.matches('.mail-lab.challenge') ? 36 :
      el.matches('.mail-lab') ? 45 :
      el.matches('.chain, .floating, .listing, .comparison, table')
        ? 56 : 42;
    const limit = Math.min(parent.right - rect.left, cap * rem);
    const name = el.className || el.tagName;
    if (rect.width <= 0 || rect.width > limit + 1 ||
        rect.left < parent.left - 1 || el.scrollWidth > el.clientWidth) {
      problems.push(name + ' exceeds its track or ' + cap + 'rem cap');
    }
    if (!el.matches('table') && !el.parentElement.matches('.pair')) {
      near(rect.left, parent.left, name + ' start');
    }
    if (el.matches('.column-demo, .capacity')) {
      near(rect.width, limit, name + ' width');
    }
  }
  const eligible = one('.pair:not(.full)');
  const lead = eligible?.querySelector('.explain') ?? one('.prose > p');
  const companion = eligible?.children[1];
  const gap = companion && (paired
    ? box(companion).left - box(lead).right
    : box(companion).top - box(lead).bottom);
  return {
    problems, mode, rem, usable, tracks, viewport: [innerWidth, innerHeight],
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
  const summary = [];
  function collect(id, readings, expected, paths) {
    for (const theme of ['light', 'dark']) {
      const samples = readings.filter(s => s.id === id && s.theme === theme);
      assert.deepEqual(new Set(samples.map(s => s.route)), new Set(paths), id);
      for (const sample of samples) {
        const where = [id, theme, sample.route].join(' ');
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
      const { problems, route, ...record } = storage;
      summary.push({ ...record, tracks: logic.tracks, opener: logic.opener,
        openerStart: logic.openerStart });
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
      // Before and after the rail appears, 41rem plus a shared figure
      // frame gives the comparison two tracks. 82rem of body width caps
      // the experiment's first track. Also cross the heading, task marker
      // and compact tool boundaries and the desktop 30em prose cap.
      const comparison = 43 * rem + 2;
      starts.push(20 * rem + bar, 24 * rem + bar, (30 * rem + bar) / .92,
        (32 * rem + bar) / .92, (comparison + bar) / .92,
        (comparison + 16 * rem + bar) / .92,
        (40 / .52 + 24) * rem + bar, 106 * rem + bar);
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
