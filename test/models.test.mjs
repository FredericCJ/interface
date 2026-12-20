// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import {
  bitmapFields, layout, octets, product, productEquation, profiles, widths,
} from '../src/logic/models.ts';

test('bitmap fields occupy consecutive little-endian bytes', () => {
  let offset = 0;
  for (const [, start, size, value] of bitmapFields) {
    assert.equal(start, offset);
    const bytes = Buffer.from(octets(value, size).join(''), 'hex');
    assert.equal(bytes.readUIntLE(0, size), value);
    offset += size;
  }
  assert.equal(offset, 16);
});

test('representative ABIs agree with the type width table in bits', () => {
  assert.deepEqual(profiles.map(p => [p.model, ...widths(p).map(([, n]) => n * 8)]), [
    ['ILP32', 32, 32, 64, 32],
    ['LP64', 32, 64, 64, 64],
    ['LLP64', 32, 32, 64, 64],
  ]);
});

test('field offsets and array strides include internal and trailing padding', () => {
  const records = last => profiles.map(profile => {
    const { segments, size } = layout(profile, last);
    assert.equal(segments.reduce((n, s) => n + s.size, 0), size);
    return [size, ...segments.map(s => s.name + '@' + s.offset)];
  });
  assert.deepEqual(records(false), [
    [12, 'id@0', 'len@4', 'ptr@8'],
    [24, 'id@0', 'pad@4', 'len@8', 'ptr@16'],
    [16, 'id@0', 'len@4', 'ptr@8'],
  ]);
  assert.deepEqual(records(true), [
    [12, 'len@0', 'ptr@4', 'id@8'],
    [24, 'len@0', 'ptr@8', 'id@16', 'pad@20'],
    [24, 'len@0', 'pad@4', 'ptr@8', 'id@16', 'pad@20'],
  ]);
});

const text = node => node.type === 'text' ? node.value :
  node.properties.ariaHidden ? '' : node.children.map(text).join('');

test('the padding section compares both strides before the compiler check', () => {
  const html = readFileSync('dist/articles/c-data-models/index.html', 'utf8');
  const document = fromHtml(html);
  let padding = false;
  let link = false;
  const strides = [];
  visit(document, 'element', node => {
    if (node.tagName === 'h2') {
      padding = node.properties.id === 'how-padding-changes-an-array';
    }
    if (!padding) return;
    if (node.properties.href === '#structure-offsets') link = true;
    if (node.tagName !== 'tr') return;
    strides.push(node.children.filter(c => c.type === 'element').map(text));
  });
  assert.ok(link, 'Link to the full offsets by ABI');
  assert.deepEqual(strides, [
    ['Target', 'id first', 'id last'],
    ...profiles.map(p => [p.target, String(layout(p, false).size),
      String(layout(p, true).size)]),
  ]);
});

test('the example pairs both offsetof calls with the ABI tables', () => {
  const html = readFileSync('dist/articles/c-data-models/index.html', 'utf8');
  const rows = [];
  const calls = [];
  visit(fromHtml(html), 'element', (node, _, parent) => {
    if (node.properties.id !== 'structure-offsets') return;
    assert.ok(parent.properties.className.includes('pair'));
    visit(parent, 'element', el => {
      if (el.properties.className?.includes('marked')) {
        calls.push(text(el).trim());
      }
    });
    visit(node, 'element', el => {
      if (el.tagName === 'caption') rows.push(text(el));
      if (el.tagName === 'tr') {
        rows.push(el.children.filter(c => c.type === 'element').map(text));
      }
    });
  });
  assert.deepEqual(calls, [
    'offsetof(struct block, len),', 'offsetof(struct block, ptr));',
  ]);
  const columns = ['id', 'len', 'ptr', 'Stride'];
  assert.deepEqual(rows, [
    'Arm Cortex-M · AAPCS32 (ILP32)', columns,
    ['first', '4', '8', '12'], ['last', '0', '4', '12'],
    'Linux x86-64 · System V (LP64)', columns,
    ['first', '8', '16', '24'], ['last', '0', '8', '24'],
    'Windows x64 · Microsoft ABI (LLP64)', columns,
    ['first', '4', '8', '16'], ['last', '0', '8', '24'],
  ]);
});

test('an unsigned long product wraps before assignment on ILP32 and LLP64', () => {
  for (const [rows, exact, narrow, low] of [
    [65535n, 4294901760n, 4294901760n, 'FFFF0000'],
    [65536n, 4294967296n, 0n, '00000000'],
    [65537n, 4295032832n, 65536n, '00010000'],
  ]) {
    const equation = productEquation(rows);
    assert.ok(equation.includes('= ' + exact.toLocaleString('en-US') + ' B'));
    for (const profile of profiles) {
      for (const widen of [false, true]) {
        const bits = widen || profile.model === 'LP64' ? 64 : 32;
        const stored = bits === 64 ? exact : narrow;
        const high = stored >= 4294967296n ? '00000001' : '00000000';
        const lostHigh = stored === exact ? null : '00000001';
        assert.deepEqual(product(rows, profile.long, widen), {
          bits, exact, stored, high, low, lostHigh,
        });
      }
    }
  }
});

test('the initial examples and bitmap bytes are present before JavaScript runs', () => {
  const html = readFileSync('dist/articles/c-data-models/index.html', 'utf8');
  const digits = [...html.matchAll(/<span class="octets-row"[^>]*>(.*?)<\/span>/gs)]
    .map(m => m[1].replace(/<[^>]+>|\s/g, '')).join('');
  assert.equal(digits, '28000000800700003804000001001800');
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(text, /ILP32 and LLP64 32-bit product .*?Stored 0 bytes/);
  assert.match(text, /High half lost before assignment 00000001/);
  assert.match(text, /LP64 64-bit product .*?Stored 4,294,967,296 bytes/);
  assert.match(text, /ILP32 12 bytes .*?LP64 24 bytes .*?LLP64 16 bytes/);
});
