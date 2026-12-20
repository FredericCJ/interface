// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const port = process.env.INTERFACE_DEV_PORT ?? '4326';
const base = `http://127.0.0.1:${port}/interface/`;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});

async function visit(page, path) {
  const response = await page.goto(base + path);
  assert.ok(response.ok(), path + ' HTTP ' + response.status());
  await page.locator('main h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 0, page.url() + ' overflows by ' + overflow + 'px');
}

async function shows(page, selector, hasText) {
  await page.locator(selector).filter({ hasText }).waitFor();
}

try {
  const page = await browser.newPage();
  const plain = await browser.newPage({
    javaScriptEnabled: false, viewport: { width: 320, height: 720 },
  });
  const errors = [];
  page.on('pageerror', error => errors.push(page.url() + ' ' + error));
  for (const tab of [page, plain]) tab.setDefaultTimeout(10000);

  await visit(page, '');
  await page.getByRole('button', { name: 'Grid view' }).press('Enter');
  await page.locator('#stories.grid').waitFor();
  await page.getByRole('button', { name: 'List view' }).press('Enter');
  await page.locator('#stories:not(.grid)').waitFor();
  await page.getByRole('button', { name: 'Search articles' }).press('Enter');
  await page.locator('#query:focus').waitFor();
  await page.keyboard.type('dkim');
  await shows(page, '#search li:visible a', 'Can I trust this email?');
  await page.keyboard.press('Escape');
  await page.locator('#search').waitFor({ state: 'hidden' });
  await page.locator('#theme').click();
  await page.locator('html[data-theme="dark"]').waitFor();

  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ['', 'topics/', 'about/']) {
    await visit(page, path);
    await visit(plain, path);
  }
  const rss = await page.request.get(base + 'rss.xml');
  assert.ok(rss.ok(), 'RSS HTTP ' + rss.status());
  const feed = await rss.text();
  assert.match(feed, /<rss\b/);
  console.log('Navigation, layouts, keyboard search, theme and RSS passed');

  async function article(id, selector, initial, interact, changed) {
    const path = 'articles/' + id + '/';
    assert.ok(feed.includes('/interface/' + path), id + ' missing from RSS');
    await visit(plain, path);
    await shows(plain, selector, initial);
    await visit(page, path);
    await interact();
    await shows(page, selector, changed);
    console.log(id + ' passed with and without JavaScript at 320px');
  }

  await article('drive-capacity',
    '#equivalent [data-unit=size] :is(mn, annotation):visible', '7.2760',
    () => page.locator('#capacity').selectOption('1'), '0.9095');
  await article('plain-text-rfcs', '.octets .control', 'FF',
    () => page.getByLabel('Hex bytes').check(), '0C');
  await article('binary-adders', '.column-demo [data-explain]', '1000',
    () => page.locator('.column-demo [data-prev]').click(), 'Fours');
  await article('a-number-in-bits', '.word-view [data-hex]', '0x80000000',
    () => page.locator('.word-view [data-sign]').click(), '0x00000000');
  await article('c-data-models', '.widths [data-case]:visible strong',
    /^LLP64$/,
    () => page.locator('.widths').getByRole('button', {
      name: 'LP64', exact: true,
    }).click(), /^LP64$/);
  await article('verify-email-senders', '.proof [data-signature]', /^Valid$/,
    () => page.getByRole('button', { name: 'Change the subject' }).click(),
    /^Invalid$/);
  await shows(page, '.proof [data-hash]', /^Matches$/);
  await article('therac-25-software-quality',
    '#shared-memory [data-register=request]', /^A$/,
    () => page.locator('#shared-memory')
      .getByRole('button', { name: 'Write B' }).click(), /^B$/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
