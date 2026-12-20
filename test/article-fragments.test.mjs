// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { headingAliases } from '../src/heading-aliases.ts';

// Keep the published IDs independent of both the alias list and the
// current headings. Removing a mapping must not silently remove a check.
const published = {
  'a-number-in-bits': {
    headings: [
      'unsigned-integers', 'a-sign-bit-and-two-zeros',
      'deriving-twos-complement', 'why-invert-and-add-one',
      'give-the-msb-a-negative-weight', 'subtraction-on-the-same-adder',
      'borrow-and-overflow-answer-different-questions',
      'where-does-the-point-go', 'the-bit-we-get-for-free',
      'encode-1325-by-hand', 'the-two-reserved-exponents',
      'getting-to-zero-gradually',
      'converting-a-value-and-reinterpreting-its-bits',
      'why-bring-back-negative-zero', 'when-adding-one-does-nothing',
      'what-an-fpu-actually-does', 'what-happens-to-the-bits-shifted-out',
      'do-we-need-dedicated-hardware', 'back-to-the-register',
      'further-reading',
    ],
    examples: [
      'word-interpretations', 'four-bit-integers', 'four-bit-subtractor',
      'word-inspector', 'integer-rounding', 'binary32-addition',
    ],
  },
  'binary-adders': {
    headings: [
      'one-column-two-weights', 'the-half-adder', 'why-an-ordinary-or-fails',
      'where-the-missing-half-went', 'the-full-adder',
      'why-the-carries-can-share-an-or-gate', 'three-ways-to-handle-a-carry',
      'the-ripple-carry-adder', 'three-experiments',
      'three-experiments-with-four-bits',
      'why-a-single-wire-per-boundary-suffices', 'how-long-does-a-carry-take',
      'reading-the-trace', 'the-cost-of-width', 'carry-and-signed-overflow',
      'build-a-carry-path', 'beyond-the-ripple', 'further-reading',
    ],
    examples: [
      'column-addition', 'half-adder-trace', 'full-adder-trace',
      'carry-behaviours', 'carry-chain', 'timing-diagram', 'adder-exercise',
    ],
  },
  'c-data-models': {
    headings: [
      'reading-the-initials', 'who-decides', 'why-windows-kept-long-short',
      'the-missing-bit', 'a-comparison-can-change-too',
      'three-layouts-for-one-structure', 'ask-the-compiler', 'sources',
    ],
  },
  'drive-capacity': {
    headings: [
      'two-ways-to-count-the-same-bytes', 'how-1024-came-to-mean-a-thousand',
      'a-file-you-can-check', 'sources',
    ],
    controls: ['capacity-controls', 'capacity', 'equivalent'],
  },
  'plain-text-rfcs': {
    headings: [
      'a-byte-that-moves-paper', 'why-the-columns-mattered',
      'the-page-breaks-went-away', 'sources',
    ],
    controls: ['encoding', 'sequence'],
  },
  'therac-25-software-quality': {
    headings: ['sources'],
    examples: [
      'accelerator-path', 'treatment-modes', 'ready-display',
      'shared-memory', 'one-processor', 'tyler-race', 'event-order',
      'torque-snapshot', 'whole-command', 'deadline-test', 'runnable-path',
      'late-reply', 'release-review',
    ],
  },
  'verify-email-senders': {
    headings: [
      'start-at-the-receiving-end', 'read-a-dns-answer',
      'spf-checks-the-connecting-ip', 'dkim-checks-the-signed-content',
      'dmarc-connects-the-domains', 'who-registered-the-domain',
      'hostnames-mx-and-blocklists', 'what-dnssec-protects',
      'arc-forwarding-and-bimi-logos', 'dane-and-mta-sts-on-the-right-hop',
      'make-the-decision', 'sources-and-tools',
    ],
    examples: [
      'exercise-1', 'exercise-2', 'exercise-3', 'exercise-4', 'exercise-5',
      'exercise-6', 'exercise-7',
    ],
  },
};

for (const [article, saved] of Object.entries(published)) {
  test(article + ' preserves heading and example fragments without JS', () => {
    const path = 'dist/articles/' + article + '/index.html';
    const page = fromHtml(readFileSync(path, 'utf8'));
    const ids = new Map();
    const links = new Set();
    visit(page, 'element', node => {
      const { id, className } = node.properties;
      if (id) {
        assert.ok(!ids.has(id), 'Duplicate ID #' + id);
        ids.set(id, node);
      }
      if (node.tagName === 'nav' && className?.includes('contents')) {
        visit(node, 'element', link => {
          if (link.tagName === 'a') links.add(link.properties.href);
        });
      }
    });

    const aliases = headingAliases.get(article);
    for (const slug of saved.headings) {
      const target = aliases?.[slug] ?? slug;
      const heading = ids.get(target);
      assert.ok(heading, 'Missing heading #' + target);
      assert.match(heading.tagName, /^h[2-6]$/, slug);
      const fragments = [];
      visit(heading, 'element', child => {
        fragments.push(child.properties.id);
      });
      assert.ok(fragments.includes(slug), '#' + slug + ' → #' + target);
      if (heading.tagName === 'h2') assert.ok(links.has('#' + target), slug);
    }
    for (const id of saved.examples ?? []) {
      assert.ok(ids.get(id)?.properties.dataExample, id);
      assert.ok(links.has('#' + id), id);
    }
    for (const id of saved.controls ?? []) assert.ok(ids.has(id), id);
  });
}
