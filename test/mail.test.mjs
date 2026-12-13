// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { createHash, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { cases, evaluate } from '../src/logic/mail-alignment.ts';
import { checkSpecimen, keyRecord, messageSource } from '../src/logic/mail-sample.ts';

test('the published sample verifies byte for byte using only the published key', () => {
  const wire = readFileSync('dist/samples/observatory.txt', 'ascii');
  assert.equal(wire, messageSource());
  assert.doesNotMatch(wire, /(?<!\r)\n|\r(?!\n)/);
  const [head, body] = wire.split('\r\n\r\n');
  const fields = head.split(/\r\n(?![ \t])/);
  const field = name => fields.find(line => line.toLowerCase().startsWith(name + ':'));
  const sig = field('dkim-signature');
  const tags = Object.fromEntries(sig.slice(sig.indexOf(':') + 1).split(';')
    .map(t => t.trim().split(/=(.*)/s)));
  assert.equal(tags.c, 'simple/simple');
  assert.equal(tags.s + '._domainkey.' + tags.d, 'east._domainkey.meridian.example');
  assert.equal(tags.bh, createHash('sha256').update(body).digest('base64'));
  const toVerify = [...tags.h.split(':').map(field), sig.replace(/b=.+$/, 'b=')].join('\r\n');
  assert.ok(verify('sha256', Buffer.from(toVerify), {
    format: 'der', type: 'spki', key: Buffer.from(keyRecord.split('p=')[1], 'base64'),
  }, Buffer.from(tags.b, 'base64')));
  assert.ok(tags.h.split(':').includes('reply-to'));
  assert.equal(field('reply-to'), 'Reply-To: desk@booking.example');
});

test('the time and subject edits break different DKIM checks', async () => {
  for (const [n, body, headers] of [[0, true, true], [1, false, true], [2, true, false]]) {
    const check = await checkSpecimen(n);
    assert.equal(check.bodyMatches, body);
    assert.equal(check.headersMatch, headers);
  }
});

test('DMARC needs at least one path with both a pass and alignment', () => {
  for (const strict of [false, true]) {
    const outcomes = cases.map(c => evaluate(c, strict));
    assert.deepEqual(outcomes.map(o => o.passes), [true, false, !strict, true, true]);
    assert.deepEqual(outcomes.map(o => o.spf.qualifies), [false, false, !strict, false, true]);
    assert.deepEqual(outcomes.map(o => o.dkim.qualifies), [true, false, false, true, true]);
    const miscombined = { ...cases[0], dkim: { ...cases[0].dkim, pass: false } };
    assert.equal(evaluate(miscombined, strict).passes, false);
  }
});

test('the static article includes the mail source, exercises and verification evidence', () => {
  const page = readFileSync('dist/articles/verify-email-senders/index.html', 'utf8');
  assert.ok(page.includes('href="/interface/samples/observatory.txt"'));
  assert.ok(page.includes('href="/interface/samples/sender-checklist.txt"'));
  assert.ok(page.includes(keyRecord));
  assert.ok(page.includes('DKIM passes for the original message.'));
  assert.equal(page.match(/Show the answer/g)?.length, 3);
  for (let i = 1; i <= 7; ++i) assert.ok(page.includes('Exercise ' + i), 'Exercise ' + i);
});
