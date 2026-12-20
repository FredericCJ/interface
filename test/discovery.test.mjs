// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { related, topicDirectory } from '../src/discovery.ts';

test('published topic fragments survive sorting and insertion', () => {
  const names = [
    'Computer arithmetic', 'Computer systems', 'Digital logic',
    'Email security', 'Internet history', 'Storage',
  ];
  const items = [
    'Algorithms', ...names, 'Storage', 'Topic 0', 'Software quality',
  ].map(topic => ({ data: { topic } })).reverse();
  const topics = topicDirectory(items);
  assert.equal(topics[0].name, 'Algorithms');
  assert.equal(topics[0].alias, undefined);
  const quality = topics.find(t => t.name === 'Software quality');
  assert.equal(quality.slug, 'subject-software-quality');
  assert.equal(quality.alias, undefined);
  for (const [index, name] of names.entries()) {
    const topic = topics.find(t => t.alias === 'topic-' + index);
    assert.equal(topic.name, name);
    assert.equal(topic.slug, name.toLowerCase().replaceAll(' ', '-'));
    assert.equal(topic.items.length, name === 'Storage' ? 2 : 1);
  }
  assert.ok(!topics.some(t => t.slug === 'topic-0'));
});

test('related reading requires a distinct article present in the collection',
  () => {
    const word = { id: 'a-number-in-bits' };
    const gates = { id: 'binary-adders' };
    const suggestion = related(word, [gates, word]);
    assert.equal(suggestion.item, gates);
    assert.ok(suggestion.reason.trim());
    assert.equal(related(word, [word]), null);
    assert.equal(related({ id: 'new-story' }, [gates, word]), null);
  });

test('each current article has a reason to read another article', () => {
  const catalogue = ['a-number-in-bits', 'binary-adders', 'c-data-models',
    'drive-capacity', 'plain-text-rfcs', 'verify-email-senders',
    'therac-25-software-quality']
    .map(id => ({ id }));
  for (const entry of catalogue) {
    const next = related(entry, catalogue);
    assert.ok(next?.reason.trim(), entry.id);
    assert.notEqual(next.item, entry);
  }
});
