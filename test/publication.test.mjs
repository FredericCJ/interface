// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { capacity, driveLabels, readings } from '../src/logic/capacity.ts';

const read = file => readFileSync(file, 'utf8');
const base = new URL('https://fredericcj.github.io/interface/');
const output = readdirSync('dist', { recursive: true });
const pages = output.filter(file => file.endsWith('.html'));

test('all tracked sources have SPDX headers and LICENSE is verbatim', () => {
  const paths = process.env.INTERFACE_TRACKED
    ? read(process.env.INTERFACE_TRACKED)
    : execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' });
  assert.ok(paths.split('\0').includes('LICENSE'), 'Missing source inventory');
  for (const file of paths.split('\0').filter(Boolean)) {
    const header = read(file).split('\n').slice(0, 10).join('\n');
    if (file === 'LICENSE') {
      assert.match(header, /^\s*GNU AFFERO GENERAL PUBLIC LICENSE/);
      assert.doesNotMatch(header, /SPDX-/);
      continue;
    }
    assert.match(header, /SPDX-FileCopyrightText: \d{4} .+/, file);
    // The archived third-party font and its notice retain the original grant.
    if (file === 'src/fonts/serif.css'
      || file === 'src/fonts/LicenseRef-Adobe-TUG-2006.txt') {
      assert.match(header, /SPDX-FileCopyrightText: 1991 Adobe Systems Incorporated/);
      assert.match(header, /SPDX-License-Identifier: LicenseRef-Adobe-TUG-2006/);
    } else {
      assert.match(header, /SPDX-License-Identifier: AGPL-3\.0-only/, file);
    }
  }
});

test('all internal links and fragments resolve under the Pages base', () => {
  assert.ok(pages.includes('index.html'));
  assert.ok(pages.includes('404.html'));
  for (const file of pages) {
    const doc = read('dist/' + file);
    const here = new URL(file.replace(/index\.html$/, ''), base);
    assert.equal(doc.match(/<h1[ >]/g)?.length, 1, file);
    assert.ok(doc.includes('<html lang="en"'), file);
    for (const [, link] of doc.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const target = new URL(link, here);
      if (target.origin !== base.origin) continue;
      assert.ok(target.pathname.startsWith(base.pathname), link);
      const path = 'dist/' + target.pathname.slice(base.pathname.length)
        + (target.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(path), file + ' → ' + path);
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        assert.ok(read(path).includes('id="' + id + '"'), file + ' → ' + link);
      }
    }
  }
});

test('each story appears in the index, topics and RSS with a stable URL', () => {
  const feed = read('dist/rss.xml');
  const entries = pages.filter(page => page.startsWith('articles/'));
  assert.ok(entries.length >= 7);
  assert.equal(feed.match(/<item>/g)?.length, entries.length);
  for (const page of entries) {
    const url = new URL(page.replace(/index\.html$/, ''), base);
    const href = 'href="' + url.pathname + '"';
    assert.ok(read('dist/index.html').includes(href), page);
    assert.ok(read('dist/topics/index.html').includes(href), page);
    assert.ok(feed.includes('<link>' + url.href + '</link>'), page);
    assert.ok(feed.includes('<guid isPermaLink="true">' + url.href
      + '</guid>'), page);
    assert.ok(read('dist/' + page).includes('rel="canonical" href="' + url.href + '"'));
  }
});

test('the software quality investigation has a categorised feed item', () => {
  const link = new URL('articles/therac-25-software-quality/', base);
  const items = read('dist/rss.xml').match(/<item>.*?<\/item>/gs);
  const item = items.find(item => item.includes('<link>' + link + '</link>'));
  assert.ok(item);
  assert.match(item, /<title>[^<]*Therac-25[^<]*<\/title>/);
  assert.ok(item.includes('<category>Software quality</category>'));
});

test('each drive size preserves bytes and rounds only its TiB value', () => {
  assert.deepEqual(driveLabels, [1, 2, 4, 8, 12, 16, 20, 24]);
  for (const label of driveLabels) {
    const { bytes, tb, size } = capacity(label);
    assert.equal(tb, String(label));
    assert.equal(Number(bytes.replaceAll(',', '')), label * 1e12);
    assert.equal(size, (label * 1e12 / 1024 ** 4).toFixed(4));
    assert.ok(readings(label)[2].math.includes('≈ ' + size + ' TiB'));
  }
});

test('both examples expose their initial result without client scripts', () => {
  const disk = read('dist/articles/drive-capacity/index.html');
  const rfc = read('dist/articles/plain-text-rfcs/index.html');
  const tebibytes = (8e12 / 2 ** 40).toFixed(4);
  const result = disk.match(/<output[^>]*>(.*?)<\/output>/s)[1];
  const labels = [...result.matchAll(/<annotation[^>]*>(.*?)<\/annotation>/g)];
  assert.deepEqual(labels.map(m => m[1]), [
    '8,000,000,000,000 B', '8 TB', '≈ ' + tebibytes + ' TiB',
  ]);
  for (const { math } of readings(8)) assert.ok(result.includes(math));
  const bytes = [...rfc.matchAll(/<code\b[^>]*data-hex="([A-F0-9 ]+)"/g)]
    .map(match => match[1].replaceAll(' ', '')).join('');
  assert.equal(Buffer.from(bytes, 'hex').toString(), '[Page 1]\n\f\nRFC 2223');
});

test('light and dark text pairs meet the 7:1 project threshold', () => {
  function luminance(hex) {
    const [r, g, b] = hex.match(/../g).map(pair => {
      const c = parseInt(pair, 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  }
  const css = read('src/styles/site.css');
  for (const selector of [':root', ':root[data-theme="dark"]']) {
    const theme = css.split(selector + ' {')[1].split('}')[0];
    const colors = Object.fromEntries(
      Array.from(theme.matchAll(/--([\w-]+): #(\w+);/g), ([, key, hex]) => [
        key, luminance(hex.length === 3 ? hex.replace(/./g, '$&$&') : hex),
      ])
    );
    const inks = ['ink', 'secondary', 'accent', 'change', 'math', 'result'];
    for (const ground of ['paper', 'surface', 'highlight']) {
      for (const name of [...inks, 'rule-ink']) {
        const [a, b] = [colors[ground], colors[name]].sort((x, y) => x - y);
        const ratio = (b + .05) / (a + .05);
        assert.ok(ratio >= (name === 'rule-ink' ? 3 : 7),
          selector + ' ' + name + ' on ' + ground + ' ' + ratio);
      }
    }
  }
});
