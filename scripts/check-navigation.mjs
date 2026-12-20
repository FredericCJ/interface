// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { related } from '../src/discovery.ts';

const investigation = 'articles/therac-25-software-quality/';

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
    // Deep links must clear both sticky bars, including on a direct load
    // without the script that measures the masthead.
    await page.goto(article + '#exercise-3');
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => {
      const mast = document.querySelector('.mast').getBoundingClientRect();
      const target = document.querySelector(':target').getBoundingClientRect();
      return scrollY > 0 && mast.top === 0 && target.top >= mast.bottom
        && target.top < innerHeight;
    }), 'Mobile fragment clears the masthead, scripts ' + scripts);
    await page.goto(article);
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
      await page.locator('#menu nav a:focus').waitFor();
      await page.keyboard.press('Escape');
      await page.setViewportSize(wide);
      await first.waitFor();
    }
    await page.close();
  }
  await checkContents(browser, article);
  await checkDiscovery(browser, base);
  console.log('V02/V07 Menu, keyboard, touch, no script, rail and resizing');
}

async function checkContents(browser, article) {
  const viewport = { width: 1280, height: 440 };
  const page = await browser.newPage({ viewport });
  page.setDefaultTimeout(5000);
  await page.goto(article);
  const nav = page.locator('.contents[data-enhanced]');
  await nav.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const sections = await nav.locator('ol a').evaluateAll(links =>
    links.map(a => a.hash));
  const current = hash => page.waitForFunction(hash => {
    const rail = document.querySelector('.contents');
    const link = rail.querySelector('a[aria-current="location"]');
    if (link?.hash !== hash) return false;
    const item = link.getBoundingClientRect();
    const frame = rail.getBoundingClientRect();
    const mast = document.querySelector('.mast').getBoundingClientRect();
    // The rail leaves the viewport at the footer. Its active link must
    // remain visible even when the start of the rail has scrolled away.
    return mast.top === 0 && item.top >= mast.bottom - 1
      && item.top >= frame.top - 1 && item.bottom <= frame.bottom + 1
      && item.bottom <= innerHeight;
  }, hash);
  const middle = sections[Math.floor(sections.length / 2)];
  await page.goto(article + sections[0]);
  await current(sections[0]);
  await page.goto(article + middle);
  await current(middle);
  assert.ok(await page.evaluate(() => {
    const bottom = document.querySelector('.mast').getBoundingClientRect().bottom;
    return [':target', '.contents'].every(selector =>
      document.querySelector(selector).getBoundingClientRect().top >= bottom);
  }));
  const position = await page.evaluate(() => {
    document.querySelector('#find').focus({ preventScroll: true });
    return scrollY;
  });
  await page.keyboard.press('Shift+Tab');
  await page.locator('#theme:focus-visible').waitFor();
  assert.equal(await page.evaluate(() => scrollY), position);
  await page.reload();
  await current(middle);
  await page.goBack();
  await current(sections[0]);
  await page.goForward();
  await current(middle);
  await page.evaluate(() => {
    document.activeElement.blur();
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  await current(sections.at(-1));
  assert.ok(await page.evaluate(() =>
    document.activeElement === document.body));
  await page.setViewportSize({ width: 320, height: 640 });
  const disclosure = nav.locator(':scope > details > summary');
  await nav.locator('ol a').first().waitFor({ state: 'hidden' });
  await disclosure.press('Enter');
  await nav.locator('.examples summary').press('Space');
  await nav.locator('[href="#exercise-3"]').press('Enter');
  await page.waitForFunction(() => {
    const mast = document.querySelector('.mast').getBoundingClientRect();
    const summary = document.querySelector('.contents').getBoundingClientRect();
    const target = document.querySelector('#exercise-3');
    const top = target.getBoundingClientRect().top;
    return location.hash === '#exercise-3' && mast.top === 0
      && summary.top >= mast.bottom - 1
      && top >= summary.bottom - 1 && top < innerHeight;
  });
  await disclosure.press('Enter');
  await nav.locator('ol a').first().waitFor();
  await page.keyboard.press('Escape');
  await nav.locator(':scope > details:not([open]) > summary:focus').waitFor();
  await page.close();
  console.log('V07 Short rail, section history and mobile exercise jump');
}

// A new article may have no suggestion. Its catalogue exit is unconditional.
export async function checkExit(page, base, articles) {
  const entry = url => ({ id: url.split('/').at(-2), url });
  const source = entry(page.url());
  const next = related(source, articles.map(entry));
  const footer = page.locator('.after');
  const catalogue = footer.getByRole('link', { name: 'All articles' });
  assert.equal(await catalogue.evaluate(a => a.href), base + '#articles');
  assert.ok(await catalogue.isVisible());
  const block = footer.locator('.related');
  assert.equal(await block.count(), next ? 1 : 0);
  if (!next) return;
  const href = await block.locator('a').evaluate(a => a.href);
  assert.equal(href, next.item.url);
  assert.notEqual(href, source.url);
  assert.equal(await block.locator('p').innerText(), next.reason);
}

async function checkDiscovery(browser, base) {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  await page.goto(base + 'topics/');
  await page.evaluate(() => document.fonts.ready);
  const articles = await checkDirectory(page);
  for (const mode of ['light', 'dark', 'forced']) {
    if (mode === 'dark') await page.locator('#theme').press('Enter');
    if (mode === 'forced') await page.emulateMedia({ forcedColors: 'active' });
    for (const id of ['topic-0', 'computer-arithmetic']) {
      await page.goto(base + 'topics/#' + id);
      const marker = page.locator('#computer-arithmetic h2');
      assert.ok(await marker.evaluate(h => {
        const s = getComputedStyle(h);
        return s.textDecorationLine === 'none' && s.cursor !== 'pointer'
          && parseFloat(s.borderInlineStartWidth) >= 2
          && s.borderInlineStartStyle === 'solid';
      }), mode + ' ' + id);
    }
    await page.locator('.jump a[href="#computer-arithmetic"]').press('Enter');
    assert.equal(page.url(), base + 'topics/#computer-arithmetic');
    await page.locator('#computer-arithmetic li a').first().press('Enter');
    assert.ok(articles.includes(page.url()));
    await page.goto(base + 'topics/');
  }
  await page.emulateMedia({ forcedColors: 'none' });
  for (const action of ['pointer', 'keyboard']) {
    await page.goto(base);
    assert.equal(await page.locator('.hero a').count(), 1);
    const link = page.locator('.hero .lead');
    const question = 'The console said it was ready. ' +
      'What had the machine actually checked?';
    const actionLabel = 'Read the Therac-25 investigation';
    assert.equal(await link.locator('#action').innerText(), actionLabel);
    assert.equal(await page.getByRole('link', {
      name: question + ' ' + actionLabel, exact: true,
    }).count(), 1);
    assert.ok(await page.locator('.kicker').evaluate(el =>
      !el.closest('a') && getComputedStyle(el).userSelect !== 'none'));
    if (action === 'keyboard') await link.press('Enter');
    else await link.locator('#action').click();
    assert.equal(page.url(), base + investigation);
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.match(await page.locator('h1').innerText(), /Therac-25/);
  }
  for (const article of articles) {
    await page.goto(article);
    await checkExit(page, base, articles);
    const correction = await page.locator('.after > a').first()
      .evaluate(a => new URL(a.href).searchParams.get('title'));
    const title = await page.locator('h1').textContent();
    assert.equal(correction, 'Correction — ' + title);
    const ids = await page.locator('[id]').evaluateAll(nodes =>
      nodes.map(node => node.id));
    assert.equal(new Set(ids).size, ids.length, article);
    const jumps = await page.locator('.examples a').evaluateAll(links =>
      links.map(a => a.hash.slice(1)));
    assert.deepEqual(jumps, await page.locator('[data-example]')
      .evaluateAll(nodes => nodes.map(node => node.id)));
  }
  await page.goto(base + 'about/');
  const urls = selector => page.locator(selector).evaluateAll(links =>
    links.map(a => a.href));
  assert.deepEqual(await urls('.about .profiles a'), [
    'https://www.linkedin.com/in/fredericferragne/',
    'https://github.com/FredericCJ',
    'https://orcid.org/0009-0003-7750-4573',
  ]);
  assert.ok((await urls('.about a')).includes(base + 'rss.xml'));
  await page.goto(base + '404.html');
  assert.deepEqual(await urls('.not-found a'), [base, base + 'topics/']);
  await page.close();
  console.log('V09 Topic aliases, counts, example IDs, next stories and links');
}

// Start on Topics. Exercise published fragments and the new title targets.
async function checkDirectory(page) {
  const aliases = [
    'computer-arithmetic', 'computer-systems', 'digital-logic',
    'email-security', 'internet-history', 'storage',
  ];
  const base = page.url().split('#')[0];
  const rem = await page.locator('html').evaluate(root =>
    parseFloat(getComputedStyle(root).fontSize));
  for (const [i, slug] of aliases.entries()) {
    const section = page.locator('.topic#' + slug);
    const old = '#topic-' + i;
    await page.goto(base + old);
    await section.locator('h2' + old).waitFor();
    await page.locator('.jump a[href="#' + slug + '"]').click();
    assert.equal(page.url(), base + '#' + slug);
    const art = await section.locator('.drawing').boundingBox();
    assert.ok(art.width > 0 && art.width <= 4 * rem + 1, slug);
  }
  // A new topic can sort before Storage without inheriting its saved alias.
  const quality = '#subject-software-quality';
  await page.locator('.jump a[href="' + quality + '"]').press('Enter');
  assert.equal(page.url(), base + quality);
  const section = page.locator(quality);
  assert.equal(await section.locator('h2').innerText(), 'Software quality');
  assert.equal(await section.locator('h2').getAttribute('id'), null);
  const art = await section.locator('.drawing').boundingBox();
  assert.ok(art.width > 0 && art.width <= 4 * rem + 1, quality);
  const href = '/interface/' + investigation;
  assert.equal(await section.locator('a[href="' + href + '"]').count(), 1);
  const destinations = await page.locator('.topic').evaluateAll(topics =>
    topics.map(topic => {
      const links = [...topic.querySelectorAll('li a')];
      return {
        count: parseInt(topic.querySelector('.topic-count').innerText, 10),
        urls: links.map(link => link.href),
        cues: links.every(link => {
          const title = link.querySelector('.story-title');
          return getComputedStyle(title).textDecorationLine === 'underline'
            && title.querySelector('.icon').checkVisibility();
        }),
      };
    }));
  for (const { count, urls, cues } of destinations) {
    assert.ok(cues && count > 0);
    assert.equal(count, urls.length);
  }
  const catalogue = await page.locator('#search a').evaluateAll(links =>
    links.map(a => a.href));
  assert.deepEqual(destinations.flatMap(t => t.urls).sort(), catalogue.sort());
  return catalogue;
}
