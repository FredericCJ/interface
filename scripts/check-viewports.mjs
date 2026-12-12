// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// After npm run build, use npm run test:viewports with Google Chrome installed
// or set CHROMIUM_PATH to a local Chromium executable.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

// CSS viewport dimensions, then device pixels per CSS pixel.
const displays = [
  ['14-full', 2160, 1260, 1],
  ['27-full', 2560, 1260, 1],
  ['24-full', 1920, 900, 1],
  ['27-half', 1280, 1260, 1],
  ['14-half', 1080, 1260, 1],
  ['24-half', 960, 900, 1],
  ['14-full-150', 1440, 780, 1.5],
  ['27-full-150', 1707, 780, 1.5],
  ['27-half-150', 853, 780, 1.5],
  ['14-half-150', 720, 780, 1.5],
];

const routes = readdirSync('dist', { recursive: true })
  .filter(path => path.endsWith('.html'))
  .map(path => path.replaceAll('\\', '/').replace(/index\.html$/, ''));
assert.ok(routes.includes(''));
const baseline = new Map();

function measure() {
  const all = selector => [...document.querySelectorAll(selector)];
  const problems = [];
  if (document.documentElement.scrollWidth > innerWidth) {
    problems.push('Document overflows horizontally');
  }
  for (const el of all('.bar, main, .foot, .reading, .feature-grid, .hero')) {
    if (el.clientWidth < innerWidth * .93) {
      problems.push(el.className + ' leaves unused space');
    }
  }
  const blocks = '.story, .columns, .prose, figure, table, pre, .transport, '
    + '.formula, .lab [data-result], .sum, [data-equation]';
  const families = [
    ['body', 'Lato'],
    ['.standfirst', 'Interface Text'],
    ['pre code, .word-view strong', 'JetBrains Mono Variable'],
    ['math', 'STIX Two Math'],
  ];
  for (const [selector, family] of families) {
    const sample = document.querySelector(selector);
    if (!sample) continue;
    const font = getComputedStyle(sample).fontFamily;
    const loaded = [...document.fonts].some(face =>
      face.family.replace(/["']/g, '') === family && face.status === 'loaded');
    if (!font.includes(family) || !loaded) problems.push('Missing ' + family);
  }
  for (const el of all('.wrap')) {
    if (el.clientWidth !== innerWidth) problems.push('Capped ' + el.className);
  }
  for (const el of all(blocks)) {
    if (el.scrollWidth > el.clientWidth + 1) {
      problems.push(el.className + ' overflows');
    }
  }
  for (const el of all('.contents a span')) {
    const range = document.createRange();
    range.selectNodeContents(el);
    if (range.getClientRects().length > 1) {
      problems.push('Wrapped section number ' + el.textContent);
    }
  }
  const text = 'h1, h2, h3, p, .meta, .bar a, .contents a, .lab button, '
    + 'figcaption, th, td, pre, code, math, .foot a, .word-view strong, .pencil b';
  const sizes = all(text).map(el =>
    parseFloat(getComputedStyle(el).fontSize) * devicePixelRatio);
  for (const label of all('.board text')) {
    // Diagram labels scale with their SVG viewBox.
    if (label.getClientRects().length) {
      sizes.push(parseFloat(getComputedStyle(label).fontSize)
        * label.getScreenCTM().a * devicePixelRatio);
    }
  }
  const columns = all('.columns').map(el => getComputedStyle(el).display);
  return { sizes, columns, problems, metrics: [
    innerWidth, innerHeight, devicePixelRatio,
  ] };
}

async function check(page, key, [id, width, height, scale]) {
  await page.evaluate(() => document.fonts.ready);
  const { metrics, sizes, problems, columns } = await page.evaluate(measure);
  const label = id + ' /' + key;
  assert.deepEqual(metrics, [width, height, scale], label);
  assert.deepEqual(problems, [], label);
  if (key.startsWith('articles/')) {
    assert.ok(columns.length > 0, label);
    const layout = id.includes('full') ? 'grid' : 'block';
    assert.ok(columns.every(value => value === layout), label);
  }
  const pair = id.replace(/-150$/, '') + '/' + key;
  if (scale === 1) {
    baseline.set(pair, sizes);
  } else {
    const reference = baseline.get(pair);
    assert.equal(sizes.length, reference.length, label);
    // Integer viewport rounding can shift a viewport-relative size slightly.
    sizes.forEach((size, i) => assert.ok(Math.abs(size - reference[i]) < .1,
      label + ' text ' + i + ' changed from ' + reference[i] + ' to ' + size));
  }
}

const executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(executablePath
  ? { executablePath } : { channel: 'chrome' });
let server;
try {
  server = await preview({ server: { host: '127.0.0.1' }, logLevel: 'silent' });
  const base = 'http://127.0.0.1:' + server.port + '/interface/';
  for (const display of displays) {
    const [id, width, height, deviceScaleFactor] = display;
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor,
    });
    for (const route of routes) {
      const response = await page.goto(base + route);
      assert.ok(response.ok(), route + ' HTTP ' + response.status());
      await check(page, route, display);
      if (!route) {
        await page.locator('[data-view="grid"]').click();
        await check(page, '#grid', display);
      }
    }
    await page.close();
    console.log(id, routes.length + ' pages and grid view passed');
  }
} finally {
  await browser.close();
  await server?.stop();
}
