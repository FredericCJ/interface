// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Fold punctuation in words without losing C++, C#, signed values or
// the distinction between e.g. binary32 and binary64.
export function searchText(value: string) {
  return value.normalize('NFC').toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/(?<=[\p{L}\p{N}])\p{Pd}(?=[\p{L}\p{N}])/gu, ' ')
    .replace(/\s+/gu, ' ').trim();
}

interface Example {
  id: string;
  label: string;
  caption: string;
  prefix: string;
  aliases: string[];
}

export function indexExamples(examples: Example[]) {
  const entries = examples.map(({ id, label, caption, prefix, aliases }) => {
    const title = prefix + ' · ' + caption;
    const names = [label, caption, title, prefix + ' ' + caption, ...aliases]
      .map(searchText);
    if (/\d$/.test(prefix)) names.push(searchText(prefix));
    return { id, label, caption, title, names };
  });
  return {
    terms: entries.flatMap(entry => entry.names).join(' '),
    match(query: string) {
      const exact = entries.find(entry => entry.names.includes(query));
      if (exact) {
        const title = query === searchText(exact.label)
          ? exact.label : exact.title;
        return { exact: { id: exact.id, title } };
      }
      // One distinctive word in a caption can point inside this article.
      // Keep broad queries and ambiguous terms at the article opening.
      if (query.length < 4) return {};
      const hits = entries.filter(({ caption }) =>
        searchText(caption).split(/[^\p{L}\p{N}]+/u).includes(query));
      return hits.length === 1 ? { suggestion: hits[0] } : {};
    },
  };
}
