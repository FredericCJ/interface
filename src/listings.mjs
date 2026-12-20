// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { createHighlighter } from 'shiki';
import { visit } from 'unist-util-visit';

// The build assigns token roles. Theme changes only need CSS at reading time.
const theme = {
  name: 'interface',
  type: 'light',
  settings: [
    ['storage, keyword, constant.other.option', 'keyword'],
    ['keyword.operator', 'operator'],
    ['entity.name.function, support.function', 'function'],
    ['constant.numeric, keyword.other.unit.suffix', 'number'],
    ['string', 'string'],
    ['comment', 'comment'],
  ].map(([scope, role]) => ({
    scope, settings: { foreground: 'tok-' + role },
  })),
};
const languages = new Map([['c', 'C'], ['sh', 'Shell'], ['python', 'Python']]);
let highlighter;

export function focusLines(meta, size) {
  const marked = new Set();
  if (!meta) return marked;
  if (!meta.startsWith('focus=')) throw Error('Invalid listing option ' + meta);
  for (const part of meta.slice(6).split(',')) {
    if (!/^[1-9]\d*(?:-[1-9]\d*)?$/.test(part)) {
      throw Error('Invalid focus range ' + meta);
    }
    const [start, end = start] = part.split('-').map(Number);
    if (start > end || end > size) throw Error('Focus outside listing ' + meta);
    for (let line = start; line <= end; line++) {
      if (marked.has(line)) throw Error('Overlapping focus ranges ' + meta);
      marked.add(line);
    }
  }
  return marked;
}

const text = value => ({ type: 'text', value });
const element = (tagName, children, properties = {}) =>
  ({ type: 'element', tagName, properties, children });
const span = (name, children, props) =>
  element('span', children, { className: [name], ...props });

// Mail headers, tags and DNS types, plus C names outside the base grammar.
const record =
  /(^[\w-]+:(?=\s)|\b[\w.-]+=|\b(?:IN|MX|TXT)\b|https?:\/\/\S+|<\S+@\S+>)/;
const names = /\b(DWORD|WORD|LONG|PRIu64|ULLONG_MAX)\b/;
function fields(value, pattern) {
  if (!value) return [];
  return value.split(pattern).map((part, i) => {
    if (i % 2 === 0) return text(part);
    // Keep each domain together when an indented mailbox wraps on a phone.
    if (part.startsWith('<')) {
      const at = part.lastIndexOf('@') + 1;
      return span('tok-string', [
        text(part.slice(0, at)), element('wbr', []), text(part.slice(at)),
      ]);
    }
    const kind = part.includes('://') ? 'string' : 'keyword';
    return span('tok-' + kind, [text(part)]);
  });
}

async function tokens(source, lang) {
  if (lang === 'text') return source.split('\n').map(s => fields(s, record));
  highlighter ??= createHighlighter({
    themes: [theme], langs: [...languages.keys()],
  });
  // Tokenise the entire fragment to preserve multiline strings and comments.
  const rows = (await highlighter).codeToTokensBase(source, {
    lang, theme: theme.name,
  });
  return rows.map(row => row.flatMap(({ content, color }) => {
    if (color.startsWith('tok-')) return span(color, [text(content)]);
    return lang === 'c' ? fields(content, names) : text(content);
  }));
}

async function listing(pre) {
  const code = pre.children[0];
  const lang = code.properties.className?.[0]?.slice('language-'.length)
    || 'text';
  const source = (code.children[0]?.value ?? '').replace(/\n$/, '');
  // Astro moves the MDX fence options onto the element before this pass.
  const meta = code.data?.meta ?? code.properties.metastring;
  delete code.properties.metastring;
  const marked = focusLines(meta, source.split('\n').length);
  const rows = await tokens(source, lang);
  const caption = [element('strong', [text(languages.get(lang) ?? 'Record')])];
  if (marked.size) {
    const lines = meta.slice(6).replaceAll('-', '–').replaceAll(',', ', ');
    caption.push(span('focus', [
      span('sr-only', [text('Emphasis on ')]),
      text((marked.size === 1 ? 'Line ' : 'Lines ') + lines),
    ]));
  }
  caption.push(span('sr-only', [], { role: 'status' }),
    element('button', [text('Copy')], { type: 'button', hidden: true }));
  code.children = rows.map((parts, i) => {
    const className = marked.has(i + 1) ? ['line', 'marked'] : ['line'];
    return element('span', [
      span('number', [], { ariaHidden: 'true', dataLine: i + 1 }),
      span('source', parts.length ? parts : [element('br', [])]),
    ], { className });
  });
  Object.assign(pre, element('figure', [
    element('figcaption', caption), element('pre', [code]),
  ], { className: ['listing'], dataFigure: 'listing' }));
}

export function renderListings() {
  return async tree => {
    const blocks = [];
    visit(tree, 'element', node => {
      if (node.tagName === 'pre' && node.children[0]?.tagName === 'code') {
        blocks.push(listing(node));
      }
    });
    await Promise.all(blocks);
  };
}
