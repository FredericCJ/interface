// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import {
  parseBriefs, readBriefs, parseSections, readSections,
} from '../scripts/figure-briefs.mjs';

const headings = readFileSync('spec/Figures.csv', 'utf8')
  .split('\n').slice(0, 3).join('\n') + '\n';
const row = 'example,bit-grid,live,computer-arithmetic digital-logic,compare,'
  + 'bit-grid,"Read the ""sum"", then the carry.",Misplaced bit,'
  + 'Four places,Aligned columns,One field / Four panels,Flip bit 0,'
  + 'Which bit changes?,All zeroes,Flip one bit,Timing,Stable alignment,'
  + 'Written sum,Addition table,proposed';

test('figure briefs retain quoted text and multiple subjects', () => {
  const [entry] = parseBriefs(headings + row + '\r\n');
  assert.equal(entry.claim, 'Read the "sum", then the carry.');
  assert.equal(entry.topics, 'computer-arithmetic digital-logic');
  assert.equal(entry.check, 'Flip bit 0');
});

test('malformed or incomplete briefs fail with a row number', () => {
  assert.throws(() => parseBriefs(headings), /headings/);
  for (const invalid of [
    row + ',extra', row.slice(0, row.lastIndexOf(',')),
    row.replace('"Read', 'Read'), row.replace('Misplaced bit', ''),
    row.replace('example', 'foo#bar'), row.replace(',live,', ',listing,'),
    row.replace('compare', 'compare compare'),
    row.replace('proposed', 'verified'), row.replace('Timing', ''),
    row.replace(' / Four panels', ''), row.replace('Four panels', 'One field'),
  ]) {
    assert.throws(() => parseBriefs(headings + invalid), /Figures.csv:4/);
  }
  assert.throws(() => parseBriefs(headings + row + '\n' + row),
    /Figures.csv:5 duplicate example#bit-grid/);
});

test('teaching sections require one complete record per fragment', () => {
  const header = readFileSync('spec/Sections.csv', 'utf8')
    .split('\n').slice(0, 3).join('\n') + '\n';
  const entry = 'word,add,What changed?,#bits,"0, then 1",Truth table';
  assert.equal(parseSections(header + entry)[0].result, '0, then 1');
  for (const invalid of [entry + ',extra', entry.replace('Truth table', ''),
    entry.replace('add', '#add'), entry + '\n' + entry]) {
    assert.throws(() => parseSections(header + invalid), /Sections.csv:[45]/);
  }
});

function technicalFigures(article, html) {
  const results = [];
  const labels = new Set();
  visit(fromHtml(html), 'element', node => {
    if (!node.properties.className?.includes('prose')) return;
    visit(node, { type: 'element', tagName: 'figure' }, figure => {
      const { id, dataFigure, dataExample, className } = figure.properties;
      if (dataFigure === 'listing' && className?.includes('listing')) return;
      const key = article + '#' + id;
      if (dataFigure !== 'static' || dataExample !== undefined) {
        const label = dataExample?.trim().replace(/\s+/g, ' ');
        assert.ok(label, key + ' missing Examples label');
        assert.ok(!labels.has(label), key + ' repeated Examples label');
        labels.add(label);
      }
      const caption = figure.children.find(n => n.tagName === 'figcaption');
      assert.ok(caption, key + ' missing caption');
      const words = [];
      visit(caption, 'text', n => words.push(n.value));
      assert.ok(words.join('').trim(), key + ' empty caption');
      results.push(key + ' ' + dataFigure);
    });
  });
  return results;
}

test('technical figures are distinct from covers and listings', () => {
  const html = '<figure class="cover"></figure><div class="prose">'
    + '<figure data-figure="listing" class="listing"></figure>'
    + '<figure id="bits" data-figure="live" data-example="Bits">'
    + '<figcaption>What changes?</figcaption></figure></div>';
  assert.deepEqual(technicalFigures('word', html), ['word#bits live']);
  assert.throws(() => technicalFigures('word',
    html.replace('data-example="Bits"', '')), /missing Examples label/);
  assert.throws(() => technicalFigures('word', html +
    html.replace('id="bits"', 'id="grid"').replace('"Bits"', '" Bits "')),
  /repeated Examples label/);
  const empty = html.replace('What changes?', '');
  assert.throws(() => technicalFigures('word', empty),
    /word#bits empty caption/);
});

test('each built technical figure has exactly one matching brief', () => {
  const expected = readBriefs().map(
    b => b.article + '#' + b.figure + ' ' + b.kind);
  const actual = readdirSync('dist/articles').flatMap(article => {
    const path = 'dist/articles/' + article + '/index.html';
    return technicalFigures(article, readFileSync(path, 'utf8'));
  });
  assert.deepEqual(actual.sort(), expected.sort());
});

// Follow the published heading order even when a section has its own
// layout wrapper. The lead and final reading list have no teaching brief.
function teachingSections(article, html) {
  const sections = [];
  visit(fromHtml(html), 'element', node => {
    if (!node.properties.className?.includes('prose')) return;
    let active;
    visit(node, 'element', el => {
      const { id, dataFigure } = el.properties;
      if (el.tagName === 'h2') {
        active = { article, section: id, figures: [] };
        sections.push(active);
      } else if (active && el.tagName === 'figure'
        && dataFigure !== 'listing') {
        active.figures.push(id);
      }
    });
  });
  const sources = ['sources', 'sources-and-tools', 'further-reading'];
  if (sources.includes(sections.at(-1)?.section)) sections.pop();
  return sections;
}

test('every section identifies its own rendered figures', () => {
  const briefs = readBriefs();
  const expected = readSections().map(({ article, section, object }) => {
    // An unrelated hash in prose, such as #define, is not a figure ID.
    const fragments = [...object.matchAll(/(?<![\w/])#([a-z0-9-]+)/g)]
      .map(match => match[1]);
    const figures = briefs.filter(b => b.article === article
      && fragments.includes(b.figure)).map(b => b.figure).sort();
    return { article, section, figures };
  });
  const actual = readdirSync('dist/articles').flatMap(article => {
    const path = 'dist/articles/' + article + '/index.html';
    return teachingSections(article, readFileSync(path, 'utf8'));
  });
  for (const section of actual) section.figures.sort();
  const order = (a, b) => a.article.localeCompare(b.article)
    || a.section.localeCompare(b.section);
  assert.deepEqual(actual.sort(order), expected.sort(order));
});
