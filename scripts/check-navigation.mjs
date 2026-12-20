// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

// Check real tab order and focus at the disclosure boundary, including the
// native Menu when scripting and the enhanced search are unavailable.
export async function checkNavigation(browser, base) {
  const narrow = { width: 390, height: 700 };
  const wide = { width: 1280, height: 500 };
  const article = base + 'articles/verify-email-senders/';
  for (const scripts of [false, true]) {
    const page = await browser.newPage({
      viewport: narrow, javaScriptEnabled: scripts, hasTouch: true,
    });
    page.setDefaultTimeout(5000);
    await page.goto(article);
    const menu = page.locator('#menu > summary');
    const links = page.locator('#menu nav a');
    const contents = page.locator('.contents > details > summary');
    const first = page.locator('.contents ol a').first();
    const theme = page.locator('#theme');
    assert.equal(await links.first().isVisible(), false);
    assert.equal(await first.isVisible(), false);
    await menu.press('Enter');
    await page.keyboard.press('Tab');
    assert.ok(await links.first().evaluate(a => a === document.activeElement));
    for (const a of await page.locator('.site-links a').all()) {
      const rect = await a.boundingBox();
      assert.ok(rect.height >= 44 && rect.width >= 44);
    }
    if (scripts) {
      await page.keyboard.press('Escape');
      await page.locator('#menu > summary:focus-visible').waitFor();
      await page.keyboard.press('Tab');
      await page.locator('#find:focus-visible').waitFor();
      await menu.tap();
      await theme.tap();
      await page.locator('html[data-theme=dark]').waitFor();
      await menu.tap();
    } else {
      assert.ok(await theme.isHidden());
      await menu.tap();
    }
    await contents.press('Space');
    await first.waitFor();
    await page.setViewportSize(wide);
    await links.first().waitFor();
    if (scripts) {
      await first.waitFor();
      await contents.press('Space');
      await page.setViewportSize({ ...wide, width: 1190 });
      assert.ok(await first.isHidden(), 'Retain a deliberate collapse');
      await links.first().focus();
      await page.setViewportSize(narrow);
      await menu.waitFor();
      await links.first().waitFor();
      assert.ok(await links.first().evaluate(a => a === document.activeElement));
      await page.keyboard.press('Escape');
      await page.setViewportSize(wide);
      await first.waitFor();
    }
    await page.close();
  }
  console.log('V02/V07 Menu, keyboard, touch, no script, rail and resizing');
}
