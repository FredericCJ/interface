// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';

// Exercise the real catalogue as the publication grows. All extra records
// are temporary DOM copies. No fixture enters the collection or the feed.
export async function checkCatalogue(browser, base) {
  const page = await browser.newPage({ screen: { width: 1920, height: 1080 } });
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  const stories = page.locator('#stories');
  const sizes = [[320, 1], [960, 2], [1600, 3]];
  for (const [width, columns] of sizes) {
    await page.setViewportSize({ width, height: 900 });
    const views = page.locator('.views');
    assert.equal(await views.isVisible(), columns > 1);
    if (columns > 1) {
      const title = await page.locator('#articles').boundingBox();
      const buttons = await views.boundingBox();
      const centre = rect => rect.y + rect.height / 2;
      assert.ok(Math.abs(centre(title) - centre(buttons)) <= 1);
    }
  }
  for (const count of [10, 9, 8, 7, 6, 5, 4, 3, 1]) {
    await stories.evaluate((list, count) => {
      const original = [...list.children];
      list.replaceChildren(...Array.from({ length: count }, (_, i) =>
        original[i % original.length].cloneNode(true)));
    }, count);
    for (const [width, columns] of sizes) {
      await page.setViewportSize({ width, height: 900 });
      const { entries, frame } = await stories.evaluate(list => ({
        frame: list.getBoundingClientRect().width,
        entries: [...list.children].map(el => {
          const bounds = el.getBoundingClientRect();
          const image = el.querySelector('.drawing').getBoundingClientRect();
          const title = el.querySelector('h3').getBoundingClientRect();
          return { ...bounds.toJSON(), horizontal: title.left >= image.right };
        }),
      }));
      const note = count + ' entries at ' + width + 'px';
      const wide = columns > 1 && count > 1 && count % columns === 1;
      if (wide) assert.ok(entries[0].horizontal, note);
      const links = stories.locator('a');
      await links.first().focus();
      for (const [i, item] of entries.entries()) {
        const lead = wide && !i;
        assert.equal(Math.abs(frame - item.width) <= 1,
          lead || columns === 1, note);
        if (i) {
          const previous = entries[i - 1];
          if ((i - Number(wide)) % columns === 0) {
            assert.ok(item.top >= previous.bottom, note);
            assert.equal(item.left, entries[0].left, note);
          } else {
            assert.equal(item.top, previous.top, note);
            assert.ok(item.left >= previous.right, note);
          }
          await page.keyboard.press('Tab');
        }
        assert.ok(await links.nth(i).evaluate(a => a.matches(':focus')),
          note + ' tab ' + (i + 1));
      }
    }
  }
  await page.goto(base + 'topics/');
  const topics = page.locator('.topic');
  const count = await topics.count();
  for (const [width, columns] of sizes) {
    if (columns === 1 || count < 2 || count % columns !== 1) continue;
    await page.setViewportSize({ width, height: 900 });
    const end = topics.last();
    const label = await end.locator('header').boundingBox();
    const titles = await end.locator('ul').boundingBox();
    assert.ok(titles.x >= label.x + label.width, 'Final subject at ' + width);
  }
  await page.close();
  console.log('IV-READ Catalogue row balance and tab order, 1–3 columns');
}
