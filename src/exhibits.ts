// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import type { Element, Root } from 'hast';

// Resolve placement while the enclosing MDX group is known. A comparison
// inside a lab and the individual blocks in a listing belong to that frame.
export function markExhibits(tree: Root, inserts: [number, string][]) {
  function walk(parent: Root | Element, paired: boolean) {
    for (const node of parent.children) {
      if (node.type !== 'element') continue;
      const { tagName, properties } = node;
      const classes = new Set(Array.isArray(properties.className)
        ? properties.className : []);
      const compact = classes.has('listing') || classes.has('formula')
        || tagName === 'blockquote' || tagName === 'pre';
      const outer = compact || classes.has('comparison')
        || classes.has('worksheet') || properties.dataSpan !== undefined
        || ['figure', 'table', 'video', 'iframe', 'embed'].includes(tagName);
      if (!outer) {
        walk(node, paired || classes.has('pair')
          || classes.has('inspect-first') || classes.has('text-pair'));
        continue;
      }
      const span = properties.dataSpan ??
        (paired || compact ? 'column' : 'full');
      if (span !== 'column' && span !== 'full') {
        throw new Error('Unknown data-span on ' + (properties.id ?? tagName));
      }
      if (paired && span === 'full') {
        throw new Error('A full exhibit must occupy its own row. '
          + 'Use data-span="column" inside a pair. See '
          + (properties.id ?? tagName));
      }
      if (properties.dataSpan === undefined) {
        const start = node.position?.start.offset;
        if (start === undefined) throw new Error('Missing exhibit position');
        inserts.push([start + 1 + tagName.length, ' data-span="' + span + '"']);
      }
    }
  }
  walk(tree, false);
}
