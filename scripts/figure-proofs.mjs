// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Private IV-PLATE and IV-QA evidence. Generate beside dist, never in it.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import { readBriefs } from './figure-briefs.mjs';

const groups = Object.groupBy(readBriefs(), brief => brief.article);
const views = [
  ['none', '1920 px'],
  ['narrow', '1280 px'],
  ['achromatopsia', 'Grayscale'],
  ['protanopia', 'Protanopia'],
  ['deuteranopia', 'Deuteranopia'],
  ['tritanopia', 'Tritanopia'],
  ['phone', '320 px'],
  ['print', 'Print'],
];
const articles = [];
const desktop = { width: 1920, height: 900 };
const narrow = { width: 1280, height: 1260 };
const phone = { width: 320, height: 780 };
const paper = { width: 665, height: 1009 };

// Keep the caption's position so reviewers can cover it without
// changing the composition.
async function survey(page, items) {
  const boxes = await page.evaluate(async () => {
    await document.fonts.ready;
    const selector = '.prose figure:not([data-figure=listing])';
    return [...document.querySelectorAll(selector)].map(el => {
      const rect = el.getBoundingClientRect();
      const caption = el.querySelector('figcaption').getBoundingClientRect();
      const x = Math.floor(rect.left + scrollX);
      const y = Math.floor(rect.top + scrollY);
      const width = Math.ceil(rect.right + scrollX) - x;
      const height = Math.ceil(rect.bottom + scrollY) - y;
      return {
        id: el.id, kind: el.dataset.figure,
        clip: { x, y, width, height },
        top: 100 * (caption.top + scrollY - y) / height,
        bottom: 100 * (caption.bottom + scrollY - y) / height,
      };
    });
  });
  assert.deepEqual(boxes.map(b => b.id).sort(), Object.keys(items).sort(),
    page.url() + ' figures differ from the briefs');
  for (const box of boxes) {
    assert.equal(items[box.id].kind, box.kind, box.id);
    assert.ok(box.clip.width && box.clip.height && box.bottom > box.top,
      page.url() + '#' + box.id + ' missing panel or caption');
  }
  return boxes;
}

// A full-element capture can trigger reflow on tall or narrow panels.
// Scroll by one viewport at a time and join the visible strips at 1:1.
async function capturePanel(page, { x, y, width, height }) {
  const step = page.viewportSize().height;
  const tiles = [];
  for (let offset = 0; offset < height; offset += step) {
    const top = await page.evaluate(start => {
      scrollTo({ top: start, behavior: 'instant' });
      return start - scrollY;
    }, y + offset);
    const clip = { x, y: top, width, height: Math.min(step, height - offset) };
    const tile = await page.screenshot({ clip });
    assert.equal(tile.readUInt32BE(16), width, 'Clipped figure width');
    assert.equal(tile.readUInt32BE(20), clip.height, 'Clipped figure height');
    if (height <= step) return tile;
    tiles.push(tile.toString('base64'));
  }
  const result = await page.evaluate(async ({ tiles, width, height }) => {
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d');
    let top = 0;
    for (const tile of tiles) {
      const bytes = Uint8Array.fromBase64(tile);
      const bitmap = await createImageBitmap(new Blob([bytes]));
      context.drawImage(bitmap, 0, top);
      top += bitmap.height;
      bitmap.close();
    }
    const png = await canvas.convertToBlob();
    return new Uint8Array(await png.arrayBuffer()).toBase64();
  }, { tiles, width, height });
  return Buffer.from(result, 'base64');
}

async function photograph(page, items, boxes, variant, label) {
  for (const { id, clip, top, bottom } of boxes) {
    const item = items[id];
    const src = item.article + '/' + id + '-' + variant + '.png';
    const png = await capturePanel(page, clip);
    writeFileSync('proofs/' + src, png);
    item.shots[variant] = {
      src, label, width: clip.width, height: clip.height, top, bottom,
    };
  }
}

async function render(browser, url, slug, items, viewport, theme, plain) {
  const page = await browser.newPage({
    viewport, colorScheme: theme, reducedMotion: 'reduce',
    screen: viewport === desktop ? { width: 1920, height: 1080 }
      : viewport === narrow ? { width: 1280, height: 1440 } : viewport,
    javaScriptEnabled: !plain,
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
  });
  try {
    if (theme === 'dark') {
      await page.addInitScript(() =>
        localStorage.setItem('interface-theme', 'dark'));
    }
    assert.ok((await page.goto(url)).ok(), url);
    if (viewport === paper) await page.emulateMedia({ media: 'print' });
    // Keep the masthead in flow without repeating it over each captured strip.
    await page.locator('.mast').evaluate(mast => { mast.style.position = 'static'; });
    const metrics = await page.evaluate(() =>
      [innerWidth, innerHeight, matchMedia('print').matches]);
    assert.deepEqual(metrics, [
      viewport.width, viewport.height, viewport === paper,
    ]);
    if (!plain) {
      await page.locator('#theme[aria-pressed="' + (theme === 'dark') + '"]')
        .waitFor({ state: 'attached', timeout: 6000 });
      // The local signature exercise verifies its sample asynchronously.
      if (await page.locator('.mail-lab.proof').count()) {
        await page.locator('.mail-lab.proof[data-ready]')
          .waitFor({ timeout: 6000 });
      }
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(done =>
          requestAnimationFrame(() => requestAnimationFrame(done)));
      });
    }
    const boxes = await survey(page, items);
    if (viewport === paper) {
      await photograph(page, items, boxes, 'print', 'Print media · 665 px');
      await page.pdf({
        path: 'proofs/' + slug + '/article.pdf', format: 'A4', tagged: true,
        margin: { top: '15mm', bottom: '15mm', left: '17mm', right: '17mm' },
      });
    } else if (viewport === phone) {
      await photograph(page, items, boxes, plain ? 'fallback' : 'enhanced',
        plain ? 'Scripts blocked' : 'Scripts enabled');
    } else if (viewport === narrow) {
      await photograph(page, items, boxes, 'narrow-' + theme,
        theme === 'light' ? 'Light' : 'Dark');
    } else {
      const cdp = await page.context().newCDPSession(page);
      for (const [mode] of views) {
        if (['narrow', 'phone', 'print'].includes(mode)) continue;
        await cdp.send('Emulation.setEmulatedVisionDeficiency', { type: mode });
        await page.evaluate(() => new Promise(done =>
          requestAnimationFrame(() => requestAnimationFrame(done))));
        await photograph(page, items, boxes, mode + '-' + theme,
          theme === 'light' ? 'Light' : 'Dark');
      }
    }
    assert.deepEqual(errors, [], url);
    const canonical = await page.locator('link[rel=canonical]')
      .getAttribute('href');
    assert.equal(canonical,
      'https://fredericcj.github.io/interface/articles/' + slug + '/');
    return {
      slug, canonical, title: await page.locator('h1').innerText(),
      figures: boxes.map(box => items[box.id]),
    };
  } finally {
    await page.close();
  }
}

const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function picture({ src, label, width, height, top, bottom }, name) {
  return `<figure>
    <figcaption>${label} · ${width} × ${height} px</figcaption>
    <a href="${src}" style="--top:${top}%;--bottom:${100 - bottom}%">
      <img alt="${esc(name)} · ${label}, full size" loading="lazy"
        width="${width}" height="${height}" src="${src}">
    </a>
  </figure>`;
}

function panel(item, canonical) {
  const { shots, name, article, figure } = item;
  const key = article + '--' + figure;
  const link = item.provenance === 'proposed'
    ? `<a href="${canonical}" rel="noreferrer">Published article</a>`
    : `<a href="${canonical}#${figure}" rel="noreferrer">Published figure</a>`;
  const buttons = views.map(([mode, title], i) =>
    `<label><input type="radio" name="${key}" value="${mode}"
     ${i ? '' : 'checked'}>${title}</label>`).join('\n');
  const pairs = views.map(([mode]) => {
    const keys = mode === 'phone' ? ['enhanced', 'fallback']
      : mode === 'print' ? ['print'] : [mode + '-light', mode + '-dark'];
    return `<div class="pair ${mode}">${keys.map(k =>
      picture(shots[k], name)).join('')}</div>`;
  }).join('\n');
  return `<section id="${key}">
    <h3>${esc(name)}</h3>
    <div class="links">
      <a href="#index">Index</a>
      ${link}
      <a href="${article}/article.pdf">Paged A4 proof</a>
    </div>
    <fieldset><legend>Compare</legend>${buttons}
      <label><input type="checkbox" checked>Cover captions</label>
    </fieldset>
    ${pairs}
    <details>
      <summary>Check the intended reading</summary>
      <p>${esc(item.question)}</p>
      ${[
        ['Initial reference', item.reference], ['Reader action', item.action],
        ['Expected observation', item.claim], ['Possible misreading', item.risk],
        ['Source', item.source], ['Data', item.data],
        ['Omissions', item.omissions], ['Encoding', item.encodings],
        ['Alternatives', item.alternatives], ['Rationale', item.rationale],
        ['Design record', item.provenance], ['Fallback', item.fallback],
        ['Review', item.check],
      ].map(([label, value]) =>
        `<p><strong>${label}</strong> · ${esc(value)}</p>`).join('')}
    </details>
  </section>`;
}

function sheet() {
  const nav = articles.map(({ title, figures, slug }) => `
    <div><strong>${esc(title)}</strong><ul>${figures.map(item =>
      `<li><a href="#${slug}--${item.figure}">${esc(item.name)}</a></li>`
    ).join('')}</ul></div>`).join('');
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Interface · Figure review</title>
<style>
  :root {
    color-scheme: light dark;
    font: 100%/1.55 Arial, sans-serif;
    background: light-dark(#fbfaf5, #151b21);
    color: light-dark(#212932, #f4f2e8);
    overflow-wrap: anywhere;
  }
  body { max-width: 92rem; margin: auto; padding: 1rem 3%; }
  p { max-width: 65ch; }
  nav { columns: 20rem; column-gap: 2.25rem; }
  nav div { break-inside: avoid; padding-block: .5rem; }
  ul { margin-block: .25rem 1rem; padding-inline-start: 1rem; }
  a, summary { color: light-dark(#004e64, #94e5ff); }
  :focus-visible { outline: 3px solid currentColor; outline-offset: 2px; }
  h1,h2,h3 { line-height: 1.2; text-wrap: balance; }
  h2 { margin-top: 3em; }
  h3 { margin: .25rem 0; font-size: 1.35rem; }
  section { padding-block: 1rem 3rem; border-top: 1px solid currentColor; }
  .links,fieldset { display: flex; flex-wrap: wrap; gap: 0 1rem; }
  fieldset { margin: .5rem 0; padding: .25rem .6rem; min-width: 0; }
  legend { font-weight: 600; }
  label { display: flex; align-items: center; gap: .4em; cursor: pointer; }
  input { margin: 0; width: 1.1rem; height: 1.1rem; }
  label:has(:checked) {
    text-decoration: underline;
    text-underline-offset: .2em;
  }
  summary,label,.links a { line-height: 2.75rem; }
  summary { cursor: pointer; font-weight: 700; }
  .pair {
    display: none;
    grid-template-columns: repeat(auto-fit,minmax(min(100%,30rem),1fr));
    text-align: center; gap: 1rem;
  }
  ${views.map(([id]) =>
    `section:has([value="${id}"]:checked) .${id} { display: grid; }`
  ).join('\n  ')}
  figure { margin: 0; }
  figcaption { padding-block-end: .5rem; font-variant-numeric: tabular-nums; }
  figure a { display: inline-block; position: relative; max-width: 100%; }
  img { display: block; max-width: 100%; height: auto; }
  section:has([type=checkbox]:checked) figure a::after {
    content: ''; position: absolute; inset: var(--top) 0 var(--bottom);
    background: light-dark(#e3e4df, #384149);
  }
</style>
<body id="index">
<header>
  <strong>Interface_ · Private review</strong>
  <h1>Figure proofs</h1>
  <p>Captions start covered. Can you explain the result from the marks
    alone? Uncover the captions and compare your reading with the brief.
    Full-size images, published figures and PDFs show the captions.</p>
  <p>Initial states at 1920 × 900 and 1280 × 1260 CSS px in Chromium.
    Grayscale and colour vision modes use simulations at 1920 px.
    The 320 px view compares scripts enabled and blocked in light mode.
    Use the A4 PDFs to inspect page breaks.</p>
  <nav aria-label="Figures">${nav}</nav>
</header>
<main>${articles.map(a => `<article>
  <h2>${esc(a.title)}</h2>
  ${a.figures.map(item => panel(item, a.canonical)).join('\n')}
</article>`).join('\n')}</main>
</body></html>\n`;
}

const executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(executablePath
  ? { executablePath } : { channel: 'chrome' });
let server;
try {
  server = await preview({ server: { host: '127.0.0.1' }, logLevel: 'silent' });
  for (const [slug, briefs] of Object.entries(groups)) {
    mkdirSync('proofs/' + slug, { recursive: true });
    const url = 'http://127.0.0.1:' + server.port +
      '/interface/articles/' + slug + '/';
    const items = Object.fromEntries(briefs.map(brief =>
      [brief.figure, { ...brief, shots: {} }]));
    const capture = (viewport, theme = 'light', plain = false) =>
      render(browser, url, slug, items, viewport, theme, plain);
    const article = await capture(desktop);
    // Even a short example label can repeat the caption. Give the index,
    // headings and image links the same neutral number in reading order.
    article.figures.forEach((item, index) => {
      item.name = 'Panel ' + String(index + 1).padStart(2, '0');
    });
    articles.push(article);
    await capture(desktop, 'dark');
    await capture(narrow);
    await capture(narrow, 'dark');
    await capture(phone);
    await capture(phone, 'light', true);
    await capture(paper);
    console.log('IV-QA', slug, briefs.length, 'figure proofs and A4 PDF');
  }
  writeFileSync('proofs/index.html', sheet());
} finally {
  await browser.close();
  await server?.stop();
}
