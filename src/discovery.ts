// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Published fragments belong to subjects, independently of sort order.
const legacy = new Map([
  ['Computer arithmetic', 'topic-0'],
  ['Computer systems', 'topic-1'],
  ['Digital logic', 'topic-2'],
  ['Email security', 'topic-3'],
  ['Internet history', 'topic-4'],
  ['Storage', 'topic-5'],
]);

export function topicDirectory<T extends { data: { topic: string } }>(
  entries: T[],
) {
  const groups = Map.groupBy(entries, item => item.data.topic);
  const used = new Set<string>();
  return [...groups.keys()].sort().map(name => {
    const alias = legacy.get(name);
    const words = name.toLowerCase().match(/[\p{Letter}\p{Number}]+/gu);
    // Keep new names out of the legacy and site navigation namespaces.
    const slug = (alias ? '' : 'subject-') + words?.join('-');
    if (!words || used.has(slug)) throw Error('Invalid topic slug for ' + name);
    used.add(slug);
    return { name, slug, alias, items: groups.get(name)! };
  });
}

const suggestions = new Map<string, [string, string]>([
  ['therac-25-software-quality', [
    'c-data-models',
    'How can C report four gibibytes on one target and zero on another?',
  ]],
  ['drive-capacity', [
    'c-data-models',
    'What happens when a C program tries to count four gibibytes?',
  ]],
  ['c-data-models', [
    'a-number-in-bits',
    'I keep all 32 bits fixed and read the same word four different ways.',
  ]],
  ['a-number-in-bits', [
    'binary-adders',
    'I trace the carry that turns 0111 into 1000.',
  ]],
  ['binary-adders', [
    'a-number-in-bits',
    'The sum is 1000. Does that mean eight or minus eight?',
  ]],
  ['verify-email-senders', [
    'plain-text-rfcs',
    'Why do some of the RFCs I cite still carry instructions for a printer?',
  ]],
  ['plain-text-rfcs', [
    'verify-email-senders',
    'I put the mail standards to work on a message that passes three checks.',
  ]],
]);

export function related<T extends { id: string }>(current: T, entries: T[]) {
  const suggestion = suggestions.get(current.id);
  if (!suggestion) return null;
  const [id, reason] = suggestion;
  const item = entries.find(other => other.id === id && id !== current.id);
  return item ? { item, reason } : null;
}
