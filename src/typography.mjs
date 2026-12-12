// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { fromHtml } from 'hast-util-from-html';
import temml from 'temml';
import { visit } from 'unist-util-visit';

// Keep the TeX source as an annotation for readers and copy tools.
// A malformed expression fails the build instead of reaching the page.
export function typeset(tex, displayMode = false) {
  return temml.renderToString(tex, {
    displayMode, annotate: true, throwOnError: true, trust: false, wrap: 'none',
  });
}

export function renderMath() {
  return tree => {
    visit(tree, ['inlineMath', 'math'], node => {
      const display = node.type === 'math';
      const markup = typeset(node.value, display);
      node.data = {
        hName: display ? 'div' : 'span',
        hProperties: { className: [display ? 'formula' : 'inline-math'] },
        hChildren: fromHtml(markup, { fragment: true }).children,
      };
    });
  };
}
