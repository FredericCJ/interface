// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Run npm run test:viewports after building. Use the Chrome on the runner
// or set CHROMIUM_PATH to the local Chromium executable.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import { checkAdders } from './check-adders.mjs';
import { checkMail } from './check-mail.mjs';
import { checkNumbers } from './check-numbers.mjs';
import { checkQuality, checkQualityFallback } from './check-quality.mjs';
import { checkNavigation } from './check-navigation.mjs';
import { checkCatalogue } from './check-catalogue.mjs';
import { checkComposition } from './check-composition.mjs';
import { checkReading } from './check-reading.mjs';
import { measurePlates } from './check-plates.mjs';
import { measureFigures } from './check-figure-briefs.mjs';
import { readBriefs } from './figure-briefs.mjs';
import { measureContrast } from './check-contrast.mjs';
import { checkGeometry, measureGeometry } from './check-geometry.mjs';
import { measureLayout } from './measure-layout.mjs';

const displays = readFileSync('spec/Displays.csv', 'utf8').trim()
  .split(/\r?\n/).filter(line => !line.startsWith('#')).slice(1)
  .map(line => {
    const [id, x, y, percent, w, h, reference, view, size] = line.split(',');
    const scale = Number(percent) / 100;
    // The CSV gives physical allocation. Playwright takes CSS screen units,
    // independent of the smaller browser content area.
    const screen = {
      width: Math.round(x / scale), height: Math.round(y / scale),
    };
    const viewport = { width: Number(w), height: Number(h) };
    return { id, screen, viewport, scale, reference, view, size };
  });
assert.equal(new Set(displays.map(d => d.id)).size, 10);
const references = new Set(displays.map(d => d.reference).filter(Boolean));
assert.equal(references.size, 4);

const routes = readdirSync('dist', { recursive: true })
  .filter(path => path.endsWith('.html'))
  .map(path => path.replaceAll('\\', '/').replace(/index\.html$/, ''));
assert.ok(routes.includes(''));
const spacing = `
  body, body * {
    line-height: 1.5 !important;
    letter-spacing: .12em !important;
    word-spacing: .16em !important;
  }
  body p { margin-block-end: 2em !important; }
`;
const baseline = new Map();
const contrasts = new Map();
const failures = [];
const frames = [];
const briefs = readBriefs();
const totals = { figures: 0, labels: 0, wires: 0, samples: 0 };

async function checkBriefs(page, route, where) {
  const group = briefs.filter(b => route === 'articles/' + b.article + '/');
  if (!group.length) return;
  const { counts, problems } = await page.evaluate(measureFigures, group);
  for (const key of Object.keys(totals)) totals[key] += counts[key];
  failures.push(...problems.map(issue => where + ' IV-PLATE ' + issue));
}

// Give ResizeObserver a layout cycle to replace overlong MathML with the
// equivalent wrapped factors when a font, size or spacing override changes.
async function settleLayout(scriptsEnabled) {
  await document.fonts.ready;
  // Chromium suppresses animation frame callbacks in the no-script run.
  if (!scriptsEnabled || !document.querySelector('.floating')) return;
  await new Promise(done =>
    requestAnimationFrame(() => requestAnimationFrame(done)));
}

function compare(display, state, sizes, worst) {
  if (!display.reference) {
    baseline.set(display.id + state, sizes);
    return;
  }
  const original = baseline.get(display.reference + state);
  const where = display.size + ' ' + state;
  assert.ok(original, where + ' missing reference');
  for (const id of new Set([...Object.keys(original), ...Object.keys(sizes)])) {
    const a = original[id];
    const b = sizes[id];
    if (!a || !b || a.family !== b.family) {
      failures.push(where + ' missing or changed typeface: ' + id);
      continue;
    }
    // Chromium serialises computed font sizes to six significant digits.
    // Keep raw physical deltas and compare at that precision.
    const delta = b.physical - a.physical;
    const role = id.split(' ')[0];
    if (!worst[role] || Math.abs(worst[role]) < Math.abs(delta)) {
      worst[role] = delta;
    }
    if (!(a.physical > 0) ||
        a.physical.toPrecision(6) !== b.physical.toPrecision(6)) {
      failures.push(where + ' ' + id + ' ' + a.physical + ' → ' +
        b.physical + ' device px, Δ ' + delta);
    }
  }
}

const quality = 'therac-25-software-quality';
const examples = {
  // The narrow reading uses the wrapping plain-text annotation.
  'drive-capacity': ['#equivalent [data-unit=size] :is(mn, annotation):visible',
    '7.2760', '0.9095', '#capacity', 'Home'],
  'plain-text-rfcs': ['.octets .control', 'FF', '0C',
    '#encoding [value=hex]', 'Space'],
  'binary-adders': ['.column-demo [data-explain]', '1000', 'Fours',
    '.column-demo [data-prev]'],
  'a-number-in-bits': ['.word-view [data-hex]', '0x80000000', '0x00000000',
    '.word-view [data-sign]'],
  'c-data-models': ['.widths [data-case]:visible strong', /^LLP64$/, /^LP64$/,
    '.widths button:text-is("LP64")'],
  'verify-email-senders': ['.proof [data-signature]', /^Valid$/, /^Invalid$/,
    '.proof button:text-is("Change the subject")'],
  [quality]: ['#shared-memory [data-register=request]', /^A$/, /^B$/,
    '#shared-memory button:text-is("Write B")'],
};
for (const id of Object.keys(examples)) {
  assert.ok(routes.includes('articles/' + id + '/'), id + ' not built');
}

async function search(page, check) {
  const find = page.locator('#find');
  await find.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await page.locator('#find:focus-visible').waitFor();
  await page.keyboard.press('Enter');
  await page.locator('#query:focus-visible').waitFor();
  await page.keyboard.type('no-such-article');
  await page.locator('#matches').filter({ hasText: 'No matches' }).waitFor();
  await page.keyboard.press('Control+a');
  await page.keyboard.type('bit');
  assert.deepEqual((await page.locator('#search li:visible a').evaluateAll(
    links => links.map(a => a.pathname.split('/').at(-2)))).sort(),
  ['a-number-in-bits', 'binary-adders', 'c-data-models']);
  const hit = page.locator('#search li:visible a');
  await page.locator('#query').fill('autosar');
  assert.equal(await hit.getAttribute('href'),
    '/interface/articles/' + quality + '/');
  await page.locator('#query').fill('Exercise 4 · Compare registration records');
  assert.equal(await hit.getAttribute('href'),
    '/interface/articles/verify-email-senders/#exercise-4');
  await check('example search');
  await page.locator('#query').fill('dkim');
  assert.match(await hit.innerText(), /Can I trust this email/);
  assert.ok(await hit.locator('.story-title svg').isVisible());
  await check('search');
  await page.keyboard.press('Tab');
  assert.ok(await hit.evaluate(a => a.matches(':focus-visible')));
  await page.keyboard.press('Escape');
  await page.locator('#find:focus-visible').waitFor();
}

// Sample actual hit targets. A stretched pseudo-element would make the
// whitespace between artwork and headline follow the link as well.
async function storyTargets(page) {
  const feature = page.locator('.hero[data-drawing=therac] a[href]');
  assert.equal(await feature.count(), 1);
  assert.equal(await feature.getAttribute('href'),
    '/interface/articles/' + quality + '/');
  for (const selector of ['#question', '#action', '.feature-cover']) {
    const target = feature.locator(selector);
    assert.ok(await target.isVisible());
    const events = await target.evaluate(el =>
      getComputedStyle(el).pointerEvents);
    assert.equal(events, 'auto');
  }
  const stories = page.locator('.story');
  const results = await stories.evaluateAll(items => items.map(el => {
    const a = el.querySelector('a');
    const title = a.querySelector('.story-title');
    const anchors = ['.drawing', 'h3', '.meta', 'p'].map(selector =>
      el.querySelector(selector).closest('a') === a);
    return {
      href: a.pathname,
      stops: el.querySelectorAll('a[href],button,[tabindex]').length,
      cue: getComputedStyle(title).textDecorationLine,
      arrow: title.querySelector('svg').checkVisibility(),
      anchors,
    };
  }));
  const paths = results.map(result => result.href);
  assert.deepEqual(paths.slice().sort(), routes
    .filter(route => route.startsWith('articles/'))
    .map(route => '/interface/' + route).sort());
  for (const result of results) {
    assert.match(result.href, /^\/interface\/articles\//);
    assert.deepEqual(result.anchors, [true, true, false, false]);
    assert.ok(result.arrow);
    assert.equal(result.stops, 1);
    assert.equal(result.cue, 'underline');
  }
  for (const story of await stories.all()) await checkStoryHits(story);
}

async function checkStoryHits(story) {
  await story.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const title = await story.locator('h3').innerText();
  const named = story.getByRole('link', { name: title.trim() });
  assert.equal(await named.count(), 1);
  const clickable = await story.evaluate(el => {
    const link = el.querySelector('a');
    const hit = (x, y) =>
      document.elementFromPoint(x, y)?.closest('a') === link;
    const [image, title, meta, p] =
      ['.drawing', '.story-title', '.meta', 'p']
      .map(s => el.querySelector(s).getClientRects()[0]);
    const targets = [image, title, meta, p].map(r =>
      hit(r.left + 6, r.top + r.height / 2));
    const gap = image.bottom <= title.top
      ? hit(image.left + 5, (image.bottom + title.top) / 2)
      : hit(image.left > title.left ? image.left - 4 : image.right + 4,
          image.top + image.height / 2);
    return [...targets, gap];
  });
  assert.deepEqual(clickable, [true, true, false, false, false], title);
}

async function layouts(page, check) {
  const grid = page.locator('[data-view="grid"]');
  if (!await grid.isVisible()) return;
  assert.equal(await grid.getAttribute('aria-pressed'), 'true');
  for (const view of ['list', 'grid']) {
    const button = page.locator('[data-view="' + view + '"]');
    await button.press('Enter');
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    await check(view);
    await storyTargets(page);
    await page.reload();
    assert.equal(await button.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#stories.grid').count(),
      Number(view === 'grid'), 'Saved layout ' + view);
  }
}

// Manual selection and keyboard Copy must yield the same source, even
// at 320px where most examples wrap and some contain blank lines.
async function listings(page, plain) {
  for (const listing of await page.locator('.listing').all()) {
    const lines = await listing.locator('.source').allTextContents();
    const source = lines.join('\n');
    const selected = await listing.locator('pre code').evaluate(code => {
      const selection = getSelection();
      selection.selectAllChildren(code);
      const text = selection.toString();
      selection.removeAllRanges();
      return text;
    });
    assert.equal(selected, source, 'Selection must contain only source');
    const copy = listing.locator('figcaption button');
    if (plain) {
      assert.ok(await copy.isHidden());
      continue;
    }
    const initial = await copy.boundingBox();
    await copy.press('Enter');
    await copy.filter({ hasText: /^Copied$/ }).waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()),
      source, 'Clipboard must contain only source');
    assert.equal((await copy.boundingBox()).width, initial.width);
  }
}

async function checkFigures(page, plain) {
  const figures = page.locator('.prose figure');
  const issues = await figures.evaluateAll((figs, off) => {
    const problems = [];
    const labels = {
      static: 'Figure', inspection: 'Inspect', live: 'Try it',
      trace: 'Trace', exercise: 'Exercise',
    };
    for (const fig of figs) {
      const kind = fig.dataset.figure;
      if (kind === 'listing' && fig.matches('.listing')) continue;
      const actual = fig.querySelector('.figure-label')?.innerText.trim();
      const live = kind === 'live' || kind === 'trace';
      const expected = off && live ? 'Figure' : labels[kind];
      const controls = [...fig.querySelectorAll('button,input,select')]
        .filter(el => el.checkVisibility({ visibilityProperty: true }));
      if (!labels[kind] || actual !== expected) {
        problems.push(fig.className + ' expected ' + expected + ' got ' +
          actual);
      }
      if (off || kind === 'static') {
        if (controls.length) problems.push('Inert controls ' + fig.className);
      } else if (kind !== 'inspection') {
        const frame = parseFloat(getComputedStyle(fig).borderTopWidth);
        if (!controls.length || !frame) {
          problems.push('Missing controls or frame on ' + fig.className);
        }
      }
    }
    return problems;
  }, plain);
  assert.deepEqual(issues, []);
}

async function review(browser, base, display, theme) {
  const { id, viewport, screen, scale, plain, enlarge, forcedColors } = display;
  const page = await browser.newPage({
    viewport, screen, deviceScaleFactor: scale, forcedColors,
    javaScriptEnabled: !plain, reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(6000);
  if (id === 'reflow') {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write'],
      { origin: new URL(base).origin });
  }
  page.on('pageerror', error => failures.push(page.url() + ' ' + error));
  const worst = {};
  let measure = 0;
  const start = failures.length;
  const label = id + ' ' + theme;
  for (const route of routes) {
    const response = await page.goto(base + route);
    assert.ok(response.ok(), route + ' HTTP ' + response.status());
    if (theme === 'dark' && route === routes[0]) {
      const menu = page.locator('#menu > summary');
      const narrow = await menu.isVisible();
      if (narrow) await menu.press('Space');
      await page.locator('#theme').press('Enter');
      if (narrow) await page.keyboard.press('Escape');
    }
    if (!plain) {
      const dark = await page.locator('#theme').getAttribute('aria-pressed');
      assert.equal(dark, String(theme === 'dark'), label + ' ' + route);
    }
    if (enlarge) {
      const factor = await page.evaluate(() => {
        const root = document.documentElement;
        const size = parseFloat(getComputedStyle(root).fontSize);
        root.style.fontSize = (size * 2) + 'px';
        return parseFloat(getComputedStyle(root).fontSize) / size;
      });
      assert.equal(factor, 2, 'root text enlargement');
    }
    const article = route.split('/')[1];
    const sample = examples[article];
    const output = sample && page.locator(sample[0]);
    if (sample) {
      await output.filter({ hasText: sample[1] }).waitFor();
      if (!plain) await page.locator(sample[3]).waitFor();
    }
    async function check(state) {
      await page.evaluate(settleLayout, !plain);
      const key = theme + ' /' + route + ' ' + state;
      const where = id + ' ' + key;
      const paired = !!(display.reference || references.has(id));
      const result = await page.evaluate(measureLayout, { paired });
      const plates = await page.evaluate(measurePlates);
      await checkBriefs(page, route, where);
      if (route.includes('binary-adders')) {
        assert.ok(plates.labels && plates.scripts, where + ' missing samples');
      }
      result.problems.push(...plates.problems);
      assert.deepEqual(result.metrics, [screen.width, screen.height,
        viewport.width, viewport.height, scale], where);
      measure = Math.max(measure, result.measure);
      failures.push(...result.problems.map(problem => where + ' ' + problem));
      if (paired) compare(display, key, result.sizes, worst);
      if (!forcedColors) {
        const { pairs, problems } = await page.evaluate(measureContrast);
        assert.ok(pairs.some(pair => pair.kind === 'text'), where);
        failures.push(...problems.map(problem => where + ' ' + problem));
        for (const p of pairs) {
          const pair = [theme, p.kind, p.foreground, p.background].join(' ');
          if (!contrasts.has(pair)) contrasts.set(pair, { where, ...p });
        }
      }
      if (!plain && !forcedColors) {
        const style = await page.addStyleTag({ content: spacing });
        await page.evaluate(settleLayout, !plain);
        const spaced = await page.evaluate(measureLayout, { spaced: true });
        await checkBriefs(page, route, where + ' spacing');
        for (const problem of spaced.problems) {
          failures.push(where + ' spacing ' + problem);
        }
        if (enlarge && viewport.width === 320 && article === 'binary-adders'
          && state === 'initial') {
          // Reserve the additional width a classic scrollbar takes from
          // the layout even when the browser uses overlay scrollbars.
          const gutter = await page.evaluate(() =>
            innerWidth - document.documentElement.clientWidth);
          await page.setViewportSize({ ...viewport, width: 305 + gutter });
          await page.evaluate(settleLayout, true);
          assert.equal(await page.evaluate(() =>
            document.documentElement.clientWidth), 305);
          const narrow = await page.evaluate(measureLayout, { spaced: true });
          assert.deepEqual(narrow.problems, [], where + ' spacing with scrollbar');
          await checkBriefs(page, route, where + ' spacing with scrollbar');
          await page.setViewportSize(viewport);
        }
        await style.evaluate(el => el.remove());
      }
    }
    await check('initial');
    if (plain && article === quality) await checkQualityFallback(page);
    if (displays.includes(display)) {
      const reading = await page.evaluate(measureGeometry);
      frames.push({ id, theme, route, ...reading });
    }
    if (!route && !enlarge) await storyTargets(page);
    if (!route) {
      assert.equal(await page.locator('#stories.grid').count(), 1,
        'Default catalogue layout');
      if (!plain) {
        await layouts(page, check);
        await search(page, check);
      }
    }
    if (sample && !plain) {
      const control = page.locator(sample[3]);
      await control.press(sample[4] ?? 'Enter');
      await output.filter({ hasText: sample[2] }).waitFor();
      if (!forcedColors) await control.hover();
      await check('changed');
      if (article === quality) {
        const copy = page.locator('#shared-memory [data-register=copy]');
        assert.equal(await copy.innerText(), 'A');
        await page.locator('#shared-memory')
          .getByRole('button', { name: 'Read again' }).press('Enter');
        assert.equal(await copy.innerText(), 'B');
        await check('refreshed copy');
      }
      if (route === 'articles/plain-text-rfcs/') {
        assert.ok(await control.isChecked());
        const chars = page.getByRole('radio', { name: 'Characters' });
        await chars.check();
        assert.equal(await output.innerText(), 'FF');
        assert.ok(await chars.isChecked());
      }
      if (route === 'articles/drive-capacity/') {
        assert.deepEqual(await control.locator('option').evaluateAll(items =>
          items.map(item => Number(item.value))), [1, 2, 4, 8, 12, 16, 20, 24]);
        await control.selectOption('16');
        await output.filter({ hasText: '14.5519' }).waitFor();
      }
      if (route === 'articles/c-data-models/') {
        const bytes = page.locator('.bitmap .octets-row code');
        assert.equal(await bytes.count(), 16);
        const model = page.locator('.widths [data-case]:visible .width');
        const longs = model.nth(1).locator('.bytes span');
        assert.equal(await longs.count(), 8);
        await page.getByRole('button', { name: 'LLP64', exact: true })
          .first().click();
        assert.equal(await longs.count(), 4);
        const result = page.locator('.multiply [data-bytes="4"] b');
        assert.match(await result.innerText(), /^0 bytes/);
        await page.locator('.multiply input').check();
        assert.match(await result.innerText(), /4,294,967,296/);
        await page.locator('#structure-layout')
          .getByRole('button', { name: 'id last' }).press('Enter');
        await check('id last');
      }
      if (route === 'articles/a-number-in-bits/') {
        const bit = page.locator('.integers [data-place="0"]');
        await bit.press('Space');
        assert.equal(await bit.getAttribute('aria-pressed'), 'true');
        await check('changed bit');
        await page.locator('#word-inspector [data-width]').selectOption('64');
        await check('binary64');
      }
      if (route === 'articles/binary-adders/') {
        await page.locator('.timing input[type=range]').press('ArrowLeft');
        // The two cases share the gate-delay axis, even when stacked.
        const selected = page.locator('.timing .ticks .now:visible');
        assert.deepEqual(await selected.allInnerTexts(), ['7', '7']);
        const results = page.locator('.timing [data-result]:visible');
        const tick = page.locator('#timing-diagram [data-tick]:visible');
        assert.equal(await tick.innerText(), 't = 7');
        assert.deepEqual(await results.locator('[data-carry]').allInnerTexts(),
          ['0', '0']);
        assert.deepEqual(await results.locator('[data-sum]').allInnerTexts(),
          ['0000', '1100']);
        await check('timing cursor');
        await page.locator('.timing .input-bar select').selectOption('1');
        assert.equal(await tick.innerText(), 't = 7');
        assert.deepEqual(await results.locator('[data-carry]').allInnerTexts(),
          ['0']);
        assert.deepEqual(await results.locator('[data-sum]').allInnerTexts(),
          ['1100']);
        await check('second timing operand');
      }
    }
    const contents = page.locator('.contents > details:not([open]) > summary');
    if (await contents.isVisible()) {
      await contents.press('Space');
      await page.locator('.contents ol a').first().waitFor();
      await check('contents');
    }
    if (id === 'reflow' || plain) {
      await listings(page, plain);
      if (!plain && route === 'articles/drive-capacity/') {
        await page.evaluate(() => {
          navigator.clipboard.writeText =
            () => Promise.reject(Error('Denied'));
        });
        const button = page.locator('.listing button');
        const initial = await button.boundingBox();
        await button.press('Enter');
        await button.filter({ hasText: 'Failed' }).waitFor();
        assert.equal((await button.boundingBox()).width, initial.width);
        assert.match(await page.locator('.listing [role=status]').textContent(),
          /Select the text/);
        await page.evaluate(() => delete navigator.clipboard.writeText);
      }
      await checkFigures(page, plain);
    }
  }
  await page.close();
  console.log(display.view, label, routes.length, 'pages, longest prose box',
    measure + 'em, errors', failures.length - start);
  if (display.size) {
    assert.deepEqual(Object.keys(worst).sort(), [
      'caption', 'code', 'diagram', 'formula', 'heading', 'label', 'prose',
    ], display.size + ' missing text roles');
    console.log(display.size, 'largest raw Δ per role (signed device px),',
      'compared at 6 significant digits', worst);
  }
  if (failures.length > start) console.error(failures.slice(start, start + 12));
}

// Approximate the printable area of an A4 sheet with 17 mm side margins.
// A shrink-wrapped figure with inline-size containment can collapse to a
// zero-width column without making the document itself overflow.
async function checkPrint(browser, base) {
  const page = await browser.newPage({ viewport: { width: 665, height: 1009 } });
  await page.emulateMedia({ media: 'print' });
  let count = 0, listings = 0;
  for (const route of routes) {
    await page.goto(base + route);
    await page.evaluate(() => document.fonts.ready);
    if (route === 'articles/' + quality + '/') await checkQualityFallback(page);
    await checkBriefs(page, route, route + ' print');
    assert.deepEqual((await page.evaluate(measurePlates)).problems, [],
      route + ' print labels');
    const figures = await page.evaluate(() => {
      const area = document.documentElement;
      if (area.scrollWidth > area.clientWidth) throw Error('Print overflow');
      // Edited bits print as unboxed digits. Commands must disappear.
      const controls = '.prose :is(button,input,select,.task-hint,.skip-bits)';
      for (const el of document.querySelectorAll(controls)) {
        if (!el.checkVisibility({ visibilityProperty: true })) continue;
        if (!el.matches('.slice button, .pattern button, .weights button')
          || parseFloat(getComputedStyle(el).borderTopWidth) > 0) {
          throw Error('Printed control ' + el.outerHTML.slice(0, 100));
        }
      }
      return [...document.querySelectorAll('.prose figure')].map(el => {
        const caption = el.querySelector('figcaption');
        const code = el.matches('.listing');
        if (code && el.querySelector('button').checkVisibility()) {
          throw Error('Copy control visible in print');
        }
        return {
          name: el.className, code,
          width: el.clientWidth, content: el.scrollWidth,
          caption: caption?.clientWidth, overflow: caption?.scrollWidth,
        };
      });
    });
    for (const fig of figures) {
      assert.ok(fig.width && fig.width >= fig.content &&
        fig.caption && fig.caption >= fig.overflow,
      route + ' print figure ' + JSON.stringify(fig));
      if (fig.code) listings++;
      else count++;
    }
  }
  assert.equal(count, briefs.length, 'Printable figure inventory');
  assert.ok(listings >= 35, 'Missing printable listings');
  console.log('IV-LAY print', routes.length, 'pages,', count, 'figures,',
    listings, 'listings');
  await page.close();
}

const executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(executablePath
  ? { executablePath } : { channel: 'chrome' });
let server;
try {
  server = await preview({ server: { host: '127.0.0.1' }, logLevel: 'silent' });
  const base = 'http://127.0.0.1:' + server.port + '/interface/';
  await checkNavigation(browser, base);
  await checkCatalogue(browser, base);
  await checkComposition(browser, base);
  await checkReading(browser, base);
  for (const [id, exercise] of [
    ['binary-adders', checkAdders],
    ['a-number-in-bits', checkNumbers],
    ['verify-email-senders', checkMail],
    [quality, checkQuality],
  ]) {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    await page.goto(base + 'articles/' + id + '/');
    await exercise(page);
    await page.close();
    console.log('V04/V08 interaction and feedback', id);
  }
  await checkPrint(browser, base);
  const narrow = { width: 320, height: 780 };
  const reflow = { id: 'reflow', viewport: narrow, screen: narrow,
    scale: 1, view: 'IF-ACC-08' };
  for (const profile of [...displays, reflow]) {
    for (const theme of ['light', 'dark']) {
      await review(browser, base, profile, theme);
    }
  }
  await review(browser, base, { ...reflow, plain: true, id: 'no-js' }, 'light');
  await review(browser, base, { ...reflow, id: 'forced-colours',
    forcedColors: 'active', view: 'IF-ACC-07' }, 'light');
  await review(browser, base, { ...reflow, id: '320px at 200% text',
    enlarge: true, view: 'IF-QA-04' }, 'light');
  const enlarged = { width: 1280, height: 900 };
  await review(browser, base, { viewport: enlarged, screen: enlarged,
    id: '200% text', scale: 1, enlarge: true, view: 'IF-QA-04' }, 'light');
  await checkGeometry(browser, base, displays, routes, frames);
  console.log('IV-PLATE', briefs.length, 'briefs, rendered observations', totals);
  for (const p of contrasts.values()) {
    console.log('IV-CON', p.kind, p.foreground, 'on', p.background,
      p.ratio, p.where, p.location);
  }
  assert.equal(failures.length, 0, failures.slice(0, 24).join('\n'));
} finally {
  await browser.close();
  await server?.stop();
}
