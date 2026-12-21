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
    // The home page has a local jump. Without scripts, the native menu
    // stays open above the catalogue after following this link.
    await page.setViewportSize(narrow);
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    await menu.press('Enter');
    await links.first().press('Enter');
    await page.waitForURL(base + '#articles');
    assert.ok(await page.evaluate(() => {
      const title = document.querySelector('#articles').getBoundingClientRect();
      const mast = document.querySelector('.mast').getBoundingClientRect();
      return title.top >= mast.bottom - 1 && title.bottom <= innerHeight;
    }), 'Menu obscures catalogue at narrow width, scripts ' + scripts);
    assert.equal(await links.first().isVisible(), !scripts);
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
  const catalogue = page.locator('#menu nav a', { hasText: 'Articles' });
  await catalogue.press('Enter');
  assert.equal(page.url(), base + '#articles');
  await page.waitForFunction(() => {
    const heading = document.querySelector('#articles').getBoundingClientRect();
    const mast = document.querySelector('.mast').getBoundingClientRect();
    return heading.top >= mast.bottom - 1 && heading.bottom <= innerHeight;
  });
  await page.locator('.brand').press('Enter');
  assert.equal(page.url(), base);
  await page.goBack();
  assert.equal(page.url(), base + '#articles');
  await page.goBack();
  assert.equal(page.url(), base + 'topics/');
  await page.evaluate(() => document.fonts.ready);
  const articles = await checkDirectory(page);
  const examples = [];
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
    const toggle = page.locator('.examples summary');
    if (await toggle.count()) await toggle.press('Enter');
    const jumps = await page.locator('.examples a').evaluateAll(links =>
      links.map(a => {
        const id = a.hash.slice(1);
        const target = document.getElementById(id);
        const caption = a.querySelector('.example-caption').innerText;
        const role = a.querySelector('.example-key span').innerText;
        const actual = target.querySelector('.figure-label').innerText;
        const label = target.dataset.example;
        return { url: a.href, id, label, caption, role, actual };
      }));
    for (const { id, role, actual } of jumps) {
      assert.equal(role, actual.trim(), article + '#' + id);
    }
    examples.push(...jumps);
    const targets = await page.locator('[data-example]').evaluateAll(
      nodes => nodes.map(node => node.id));
    assert.deepEqual(jumps.map(jump => jump.id), targets);
  }
  await checkSearch(page, base, articles, examples);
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
  assert.deepEqual(await urls('.not-found a'),
    [base + '#articles', base + 'topics/']);
  await page.close();
  console.log('V09 Topic aliases, counts, example IDs, next stories and links');
}

async function checkSearch(page, base, articles, examples) {
  await page.goto(base);
  const find = page.locator('#find');
  const input = page.locator('#query');
  const links = page.locator('#search li:visible > a:first-of-type');
  const results = async query => {
    await input.fill(query);
    const urls = await links.evaluateAll(items => items.map(a => a.href));
    assert.equal(await page.locator('#matches').innerText(), urls.length
      ? urls.length + (urls.length === 1 ? ' article' : ' articles')
      : 'No matches. Try a shorter search.');
    return urls;
  };
  const article = slug => base + 'articles/' + slug + '/';
  const gates = article('binary-adders');
  const numbers = article('a-number-in-bits');
  await find.press('Enter');
  assert.deepEqual(await results(''), articles);
  assert.deepEqual(await results('no-such-article'), []);
  assert.deepEqual(await results('The cost of one more bit'), [gates]);
  assert.deepEqual(await results('How bits become numbers'), [numbers]);
  const ripple = await results('ripple carry');
  assert.deepEqual([...ripple].sort(), [numbers, gates]);
  for (const variant of ['ripple-carry', 'ripple‑carry', ' Ripple  Carry ']) {
    assert.deepEqual(await results(variant), ripple);
  }
  for (const variant of ["two's complement", 'two’s complement']) {
    assert.deepEqual(await results(variant), [numbers]);
  }
  assert.equal((await results('timing diagram'))[0], gates + '#timing-diagram');
  const trace = base + investigation + '#deadline-test';
  for (const alias of ['Three schedules on one core', 'Trace 13',
    'Priority inheritance']) {
    assert.equal((await results(alias))[0], trace);
  }
  for (const { url, caption } of examples) {
    assert.ok((await results(caption)).includes(url), caption);
  }
  assert.deepEqual(await results('deadline'), [base + investigation]);
  const suggestion = page.locator('#search .example-hit');
  assert.equal(await suggestion.evaluate(a => a.href), trace);
  await input.press('Tab');
  await page.keyboard.press('Tab');
  assert.ok(await suggestion.evaluate(a => a === document.activeElement));
  await page.keyboard.press('Enter');
  await page.waitForURL(trace);
  await page.locator('#deadline-test:focus').waitFor();
  await page.goBack();
  await page.waitForURL(base);
  await page.setViewportSize({ width: 320, height: 440 });
  await find.press('Enter');
  assert.deepEqual(await results(''), articles);
  await links.last().focus();
  assert.ok(await page.evaluate(() => {
    const list = document.querySelector('#search ul');
    const top = list.getBoundingClientRect().top;
    return list.scrollTop > 0 && ['#search button', '#query'].every(selector => {
      const rect = document.querySelector(selector).getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= top;
    });
  }), 'Search and dismissal remain visible above the scrolling matches');
  await input.press('Escape');
  await page.locator('#find:focus-visible').waitFor();

  // Test the displayed names, including same-page jumps when the reader
  // has already expanded the sticky Contents in a short, narrow window.
  await page.setViewportSize({ width: 390, height: 700 });
  for (const { url, label, id } of examples) {
    if (id === 'timing-diagram') {
      await page.locator('.contents > details > summary').press('Enter');
      await page.locator('.contents ol a').first().waitFor();
    }
    await find.press('Enter');
    assert.equal((await results(label))[0], url, label);
    assert.equal(await links.first().locator('.example-name').innerText(), label);
    if (id === 'timing-diagram') {
      // Cancel only the browser's default navigation. A modified click
      // should leave both menus as the reader found them.
      await links.first().evaluate(link => {
        link.addEventListener('click', event => event.preventDefault(), { once: true });
        link.dispatchEvent(new MouseEvent('click', {
          bubbles: true, cancelable: true, ctrlKey: true,
        }));
      });
      assert.equal(await page.locator('.contents > details[open]').count(), 1);
      assert.ok(await input.isVisible());
    }
    await input.press('Tab');
    assert.ok(await links.first().evaluate(a => a === document.activeElement));
    await page.keyboard.press('Enter');
    await page.waitForURL(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(id => {
      const target = document.querySelector(':target');
      if (target?.id !== id || target !== document.activeElement) return false;
      const top = target.getBoundingClientRect().top;
      const inset = Math.max(...['.mast', '.contents'].map(selector =>
        document.querySelector(selector).getBoundingClientRect().bottom));
      return top >= inset - 1 && top < innerHeight;
    }, id);
  }
  console.log('R05 Search and keyboard jumps to', examples.length, 'examples');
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
  assert.deepEqual(destinations.flatMap(t => t.urls).sort(), [...catalogue].sort());
  return catalogue;
}
