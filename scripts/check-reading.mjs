// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { readSections } from './figure-briefs.mjs';

// IV-LAY. Report long passages and the unused height on either side of
// a row. Only a reader can judge whether that space needs a comparison.
// Run on the live page, with its sticky masthead and fonts in place.
export function measureReading() {
  const root = document.querySelector('.feature-grid .prose');
  const box = node => node.getBoundingClientRect();
  const mast = box(document.querySelector('.mast'));
  const visible = Math.max(0, Math.min(mast.bottom, innerHeight)
    - Math.max(mast.top, 0));
  const available = innerHeight - visible;
  const body = box(root);
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const split = body.width >= 64 * rem;
  const ranges = [];
  const sections = [];
  const coverage = [];
  let section;
  let blocks = [];
  let run = [];
  const label = node => node.id || node.querySelector('figure[id]')?.id ||
    node.innerText.trim().replace(/\s+/g, ' ').slice(0, 55);
  function note(node, kind, px) {
    ranges.push({ section, start: label(node), kind, px: Math.round(px),
      review: px >= available });
  }
  function finish() {
    if (run.length) {
      note(run[0], 'prose', box(run.at(-1)).bottom - box(run[0]).top);
      run = [];
    }
  }
  function pair(row) {
    const [a, b] = [...row.children].filter(el => el.checkVisibility());
    if (!a || !b || box(b).left < box(a).right - 1) return;
    const delta = box(a).bottom - box(b).bottom;
    note(row, delta > 0 ? 'left longer' : 'right longer', Math.abs(delta));
    for (const child of [a, b]) {
      if (row.matches('.text-pair') || child.matches('.explain')) {
        note(child, 'prose', box(child).height);
      }
    }
    return b;
  }

  // Measure only the occupied height of the right block or a drawing that
  // crosses 55% of the body. A full allocation need not fill that space.
  // Include unmarked frames so the same probe can measure earlier editions.
  const exhibit = '[data-span], figure, .comparison, .formula, .listing, ' +
    '.worksheet, blockquote, table, pre, iframe, video, embed';
  function report() {
    if (!blocks.length) return;
    const frames = [];
    const support = new Set();
    for (const { node, companion } of blocks) {
      if (companion) support.add(companion);
      const candidates = node.matches(exhibit)
        ? [node] : node.querySelectorAll(exhibit);
      for (const el of candidates) {
        if (!el.checkVisibility() || el.parentElement.closest(exhibit)) {
          continue;
        }
        const { left, right, top, bottom } = box(el);
        const compact = el.closest('.pair, .inspect-first, .text-pair')
          || el.matches('blockquote, pre, .listing, .formula');
        const span = el.dataset.span ?? (compact ? 'column' : 'full');
        frames.push({ name: label(el), span, left, right,
          top: top + scrollY, bottom: bottom + scrollY });
        if (right > body.left + .55 * body.width) support.add(el);
      }
    }

    // Merge overlapping intervals before subtracting the visible height.
    // Keep short gaps for manual review, even if no scroll is unsupported.
    const gaps = [];
    let cursor = box(blocks[0].node).top;
    let after = null;
    function gap(end, before) {
      if (end > cursor) gaps.push({ top: cursor + scrollY,
        height: end - cursor, after, before });
    }
    if (split) {
      const ordered = [...support].sort((a, b) => box(a).top - box(b).top);
      for (const el of ordered) {
        const { top, bottom } = box(el);
        if (bottom <= cursor) continue;
        gap(top, label(el));
        cursor = bottom;
        after = label(el);
      }
      gap(box(blocks.at(-1).node).bottom, null);
    }
    const longestGap = Math.max(0, ...gaps.map(g => g.height));
    const emptyScroll = gaps.reduce((sum, g) =>
      sum + Math.max(0, g.height - available), 0);
    coverage.push({ section, longestGap, emptyScroll, gaps, frames });
    blocks = [];
  }
  let teaching = false;
  for (const node of root.children) {
    if (!node.checkVisibility()) continue;
    if (node.matches('h2, .reading-only')) {
      finish();
      report();
      const heading = node.matches('h2') ? node : node.querySelector('h2');
      if (['sources', 'sources-and-tools', 'further-reading'].includes(
        heading.id)) break;
      sections.push(heading.id);
      section = heading.id;
      teaching = node.matches('h2');
      continue;
    }
    if (!section) continue;
    // The closing reflection is part of the last numbered section.
    if (node.id === 'what-had-the-machine-verified') teaching = false;
    const paired = node.matches('.pair, .inspect-first, .text-pair');
    const companion = paired ? pair(node) : null;
    if (teaching) blocks.push({ node, companion });
    if (node.matches('p, h3, h4, ul, ol, blockquote, .formula')) {
      run.push(node);
      continue;
    }
    finish();
    node.querySelectorAll('.experiment-grid, .comparison-grid, .carry-lesson')
      .forEach(pair);
  }
  finish();
  report();
  const emptyScroll = coverage.reduce((sum, row) => sum + row.emptyScroll, 0);
  return { available, split, sections, ranges, coverage, emptyScroll };
}

async function readingPage(browser, viewport, theme) {
  const page = await browser.newPage({
    viewport, screen: viewport, javaScriptEnabled: Boolean(theme),
  });
  page.setDefaultTimeout(6000);
  if (theme) {
    await page.addInitScript(value =>
      localStorage.setItem('interface-theme', value), theme);
  }
  return page;
}

async function visit(page, base, slug) {
  await page.goto(base + 'articles/' + slug + '/');
  await page.evaluate(() => document.fonts.ready);
}

async function checkPredictions(page, base, { theme, enlarge = false }) {
  for (const [slug, id, name] of [
    ['plain-text-rfcs', 'port-fields', 'Check the boundary'],
    ['binary-adders', 'half-adder-trace', 'Check why OR fails'],
  ]) {
    await visit(page, base, slug);
    if (theme) {
      assert.equal(await page.locator('#theme').getAttribute('aria-pressed'),
        String(theme === 'dark'));
    }
    if (enlarge) {
      const ratio = await page.evaluate(async () => {
        const root = document.documentElement;
        const initial = parseFloat(getComputedStyle(root).fontSize);
        root.style.fontSize = 2 * initial + 'px';
        await document.fonts.ready;
        return parseFloat(getComputedStyle(root).fontSize) / initial;
      });
      assert.equal(ratio, 2, name + ' doubled text');
    }
    const figure = page.locator('#' + id);
    const toggle = page.locator('summary').filter({ hasText: name });
    const check = page.locator('.prose details').filter({ has: toggle });
    const tcp = id === 'port-fields';
    const evidence = tcp ? figure.locator('.sequence') : figure.locator('table');
    const question = page.locator('.prose p').filter({
      hasText: tcp ? /Where does it stop\?/ : /Which of the four rows/,
    });
    const witness = check.locator('p').first();
    const questionBox = await question.boundingBox();
    const evidenceBox = await evidence.boundingBox();
    const result = await page.evaluate(([prompt, proof, summary]) =>
      Boolean(prompt.compareDocumentPosition(proof) & Node.DOCUMENT_POSITION_FOLLOWING)
      && Boolean(proof.compareDocumentPosition(summary) & Node.DOCUMENT_POSITION_FOLLOWING),
    await Promise.all([question, evidence, toggle].map(el => el.elementHandle())));
    assert.ok(result, id + ' question before evidence before check');
    const beside = questionBox.x + questionBox.width <= evidenceBox.x + 1;
    assert.ok(beside || questionBox.y + questionBox.height <= evidenceBox.y + 1,
      id + ' must show its question beside or above the evidence');
    assert.equal(await witness.isVisible(), false, name);
    if (tcp) {
      // Both copies must contain the same real spaces. Measure the last
      // stroke on each line rather than trusting a font-family declaration.
      const samples = await figure.locator('samp').evaluateAll(blocks =>
        blocks.map(block => {
          const range = document.createRange();
          const text = block.textContent;
          const x = n => {
            range.setStart(block.firstChild, n);
            range.setEnd(block.firstChild, n + 1);
            return range.getBoundingClientRect().left;
          };
          return { text, drift: Math.abs(x(text.indexOf('\n') - 1)
            - x(text.length - 1)) };
        }));
      assert.equal(samples.length, 2);
      assert.equal(samples[0].text, samples[1].text);
      assert.match(samples[0].text, /To  \|/);
      assert.ok(samples[0].drift <= 1 && samples[1].drift > 1,
        'Font demonstration lost its alignment contrast');
    } else {
      assert.equal(await figure.locator('tr.chosen').getAttribute('data-row'), '1');
    }
    await toggle.press('Enter');
    assert.ok(await witness.isVisible());
    assert.match(await witness.innerText(), tcp
      ? /32-bit sequence number/ : /1 \+ 1 = 10/);
    await toggle.press('Space');
    assert.equal(await witness.isVisible(), false);
    if (enlarge) {
      await toggle.click();
      assert.ok(await witness.isVisible(), name + ' pointer');
      assert.ok(await page.evaluate(() =>
        document.documentElement.scrollWidth <= innerWidth),
      name + ' overflows at 320px with doubled text');
      await toggle.click();
      assert.equal(await witness.isVisible(), false);
    }
    await page.emulateMedia({ media: 'print' });
    assert.ok(await witness.isVisible(), name + ' in print');
    await page.emulateMedia({ media: 'screen' });
    assert.equal(await witness.isVisible(), false, name + ' restored');
  }
  await visit(page, base, 'drive-capacity');
  const decoder = page.locator('#address-lines');
  assert.equal(await decoder.locator('button, input, select').count(), 0);
  assert.match(await decoder.locator('p').innerText(),
    /lines shown encode 1111101000, selecting\s+address 1000/);
  assert.equal(await page.locator('#capacity').isVisible(), Boolean(theme));
}

export async function checkReading(browser, base) {
  const byArticle = Map.groupBy(readSections(), item => item.article);
  for (const [width, height] of [
    [1600, 900], [1920, 900], [2160, 1260], [2560, 1260], [3440, 1440],
  ]) {
    const viewport = { width, height };
    const page = await readingPage(browser, viewport, 'dark');
    try {
      for (const [slug, rows] of byArticle) {
        await visit(page, base, slug);
        const { sections, ranges, available, coverage, emptyScroll } =
          await page.evaluate(measureReading);
        assert.deepEqual(sections, rows.map(row => row.section), slug);
        const review = ranges.filter(item => item.review);
        console.log('IV-LAY review', width, available, slug,
          JSON.stringify(review));
        const summary = coverage.map(row => ({
          section: row.section,
          longestGap: row.longestGap,
          emptyScroll: row.emptyScroll,
          frames: row.frames.map(f => [f.name, f.span, f.left, f.right]),
        }));
        console.log('IV-LAY coverage', width, slug, emptyScroll,
          JSON.stringify(summary));
      }
      if (width === 1920) {
        await checkPredictions(page, base, { theme: 'dark' });
      }
    } finally {
      await page.close();
    }
  }
  const viewport = { width: 320, height: 780 };
  // Retain the unenhanced reading and also try each disclosure by keyboard
  // and pointer on a phone with doubled text in both themes.
  for (const theme of [null, 'light', 'dark']) {
    const page = await readingPage(browser, viewport, theme);
    try {
      await checkPredictions(page, base, { theme, enlarge: Boolean(theme) });
    } finally {
      await page.close();
    }
  }
}

// Compare two served editions using the same probe. Redirect the JSON to
// a private review directory for gap locations and the neighbouring blocks.
// node scripts/check-reading.mjs ARTICLE_URL 1920 900 dark
if (import.meta.main) {
  const [url, w = '1920', h = '900', theme = 'dark'] = process.argv.slice(2);
  assert.ok(url && ['dark', 'light'].includes(theme),
    'Expected ARTICLE_URL [width height light|dark]');
  const viewport = { width: Number(w), height: Number(h) };
  const executablePath = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(executablePath
    ? { executablePath } : { channel: 'chrome' });
  try {
    const page = await readingPage(browser, viewport, theme);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const report = await page.evaluate(measureReading);
    console.log(JSON.stringify({
      url, viewport, theme, browser: browser.version(), ...report,
    }));
  } finally {
    await browser.close();
  }
}
