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

// When narrow displays wrap, keep a coefficient with the following
// variable. A break between 2ⁱ and Sᵢ would hide the implicit product.
function groupProducts(fragment) {
  visit(fragment, 'element', (row, _, parent) => {
    if (row.tagName !== 'mrow' ||
        !['semantics', 'mtd'].includes(parent.tagName)) return;
    const terms = row.children;
    for (let i = 1; i < terms.length; i++) {
      if (!['mn', 'msup'].includes(terms[i - 1].tagName) ||
          !['mi', 'msub'].includes(terms[i].tagName)) continue;
      const children = terms.splice(i - 1, 2);
      terms.splice(i - 1, 0, {
        type: 'element', tagName: 'mrow', properties: {}, children,
      });
    }
  });
}

export function renderMath() {
  return tree => {
    visit(tree, ['inlineMath', 'math'], node => {
      const display = node.type === 'math';
      const markup = typeset(node.value, display);
      const fragment = fromHtml(markup, { fragment: true });
      if (display) groupProducts(fragment);
      node.data = {
        hName: display ? 'div' : 'span',
        hProperties: { className: [display ? 'formula' : 'inline-math'] },
        hChildren: fragment.children,
      };
    });
  };
}
