// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readSections } from './figure-briefs.mjs';

// IV-LAY. Report long passages and the unused height on either side of
// a row. Only a reader can judge whether that space needs a comparison.
// Run on the live page, with its sticky masthead and fonts in place.
export function measureReading() {
  const root = document.querySelector('.feature-grid .prose');
  const box = node => node.getBoundingClientRect();
  const available = innerHeight - box(document.querySelector('.mast')).height;
  const ranges = [];
  const sections = [];
  let section;
  let run = [];
  const note = (node, kind, px) => {
    const start = node.id || node.querySelector('figure[id]')?.id ||
      node.innerText.trim().replace(/\s+/g, ' ').slice(0, 55);
    ranges.push({ section, start, kind, px: Math.round(px),
      review: px >= available });
  };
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
  }
  for (const node of root.children) {
    if (!node.checkVisibility()) continue;
    if (node.matches('h2, .reading-only')) {
      finish();
      const heading = node.matches('h2') ? node : node.querySelector('h2');
      if (['sources', 'sources-and-tools', 'further-reading'].includes(
        heading.id)) break;
      sections.push(heading.id);
      section = heading.id;
      continue;
    }
    if (!section) continue;
    if (node.matches('p, h3, h4, ul, ol, blockquote, .formula')) {
      run.push(node);
      continue;
    }
    finish();
    if (node.matches('.pair, .inspect-first')) pair(node);
    node.querySelectorAll('.experiment-grid, .comparison-grid, .carry-lesson')
      .forEach(pair);
  }
  finish();
  return { available: Math.round(available), sections, ranges };
}

async function visit(page, base, slug) {
  await page.goto(base + 'articles/' + slug + '/');
  await page.evaluate(() => document.fonts.ready);
}

async function checkPredictions(page, base, enhanced) {
  for (const [slug, id, name] of [
    ['plain-text-rfcs', 'port-fields', 'Check the boundary'],
    ['binary-adders', 'half-adder-trace', 'Check why OR fails'],
  ]) {
    await visit(page, base, slug);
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
  assert.equal(await page.locator('#capacity').isVisible(), enhanced);
}

export async function checkReading(browser, base) {
  const byArticle = Map.groupBy(readSections(), item => item.article);
  for (const [width, height] of [[1920, 900], [2160, 1260], [2560, 1260]]) {
    const viewport = { width, height };
    const page = await browser.newPage({ viewport, screen: viewport });
    page.setDefaultTimeout(6000);
    try {
      for (const [slug, rows] of byArticle) {
        await visit(page, base, slug);
        const { sections, ranges, available } = await page.evaluate(measureReading);
        assert.deepEqual(sections, rows.map(row => row.section), slug);
        const review = ranges.filter(item => item.review);
        console.log('IV-LAY review', width, available, slug, JSON.stringify(review));
      }
      if (width === 1920) await checkPredictions(page, base, true);
    } finally {
      await page.close();
    }
  }
  const page = await browser.newPage({
    javaScriptEnabled: false, viewport: { width: 320, height: 780 },
  });
  page.setDefaultTimeout(6000);
  try {
    await checkPredictions(page, base, false);
  } finally {
    await page.close();
  }
}
