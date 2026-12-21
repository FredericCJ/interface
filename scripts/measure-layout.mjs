// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Runs in Chromium. Keep viewport coverage distinct from reading measure.
export function measureLayout({ paired, spaced }) {
  const all = selector => [...document.querySelectorAll(selector)];
  const problems = [];
  const visible = el => el.checkVisibility({ visibilityProperty: true }) &&
    !el.matches('.sr-only, .skip:not(:focus)');
  const name = el => el.id ? '#' + el.id :
    [el.localName, ...el.classList].join('.');
  const bounds = el => el.getBoundingClientRect();
  // Apply DPR to numeric CSS sizes before rounding for comparison.
  const size = el => el.computedStyleMap().get('font-size').value;
  // With a reserved scrollbar the root clientWidth includes the gutter
  // but its bounding box, like the full-width page wrappers, excludes it.
  const root = document.documentElement;
  const width = getComputedStyle(root).scrollbarGutter.includes('stable')
    ? bounds(root).width : root.clientWidth;
  if (root.scrollWidth > root.clientWidth) {
    problems.push('Document overflows horizontally');
  }
  for (const selector of ['.bar.wrap', 'main.wrap', '.foot.wrap']) {
    const el = document.querySelector(selector);
    if (!el || bounds(el).left !== 0 || bounds(el).right !== width) {
      problems.push(selector + ' does not span the viewport');
    }
  }
  // Check inside full-width wrappers. The present articles need no
  // IF-ACC-09 exception, including display maths and complete bit patterns.
  for (const el of all('body *')) {
    if (!(el instanceof HTMLElement) || !el.clientWidth || !visible(el)) {
      continue;
    }
    const style = getComputedStyle(el);
    const dx = el.scrollWidth - el.clientWidth;
    // Visible arrowheads extend slightly beyond their line segments.
    const arrow = el.matches('i:empty') && style.overflowX === 'visible';
    if (dx > 0 && !arrow && !el.matches('input, select, textarea')) {
      problems.push(name(el) + ' overflows by ' + dx + 'px');
    }
    const dy = el.scrollHeight - el.clientHeight;
    if (dy > 0 && /hidden|clip/.test(style.overflowY)) {
      problems.push(name(el) + ' clipped vertically');
    }
    // Setting overflow-x:auto also makes the vertical axis scrollable.
    // Even a 1px range can put scrollbar arrows beside a short equation.
    if (dy > 0 && /auto|scroll/.test(style.overflowY) &&
        el.matches('.prose :is(.lab *, .formula, .inline-math)')) {
      problems.push(name(el) + ' scrolls vertically by ' + dy + 'px in ' +
        name(el.closest('figure') ?? el.parentElement));
    }
  }
  const stories = all('#stories .story');
  if (stories.length > 1 && all('[data-view=grid]').some(visible)) {
    const list = document.querySelector('#stories');
    const grid = list.matches('.grid');
    const template = getComputedStyle(list).gridTemplateColumns;
    const columns = template.split(' ').length;
    const wideLead = grid && columns > 1 && stories.length % columns === 1;
    const [first, second, third] = stories.map(bounds);
    if (wideLead && (Math.abs(first.width - bounds(list).width) > 1 ||
        second.top < first.bottom || third.left < second.right)) {
      problems.push('Single trailing story was not balanced with the lead');
    } else if (!wideLead && (grid && columns > 1
      ? second.left < first.right : second.top < first.bottom)) {
      problems.push('Article placements do not match the selected layout');
    }
  }
  for (const item of all('article[data-drawing]')) {
    const art = item.querySelector('.drawing');
    if (!art || !visible(art) || !bounds(art).width || !bounds(art).height) {
      problems.push('Missing cover for ' + item.dataset.drawing);
    }
    // A subgrid can leave the artwork visible but place the title over it.
    // On phones the thumbnail can also sit alongside the metadata.
    const header = item.querySelector('.feature-head') ?? item;
    const previous = [];
    for (const el of header.querySelectorAll('.drawing, .meta, h1, h3, p')) {
      const a = bounds(el);
      for (const [part, b] of previous) {
        if (a.left < b.right && b.left < a.right &&
            a.top < b.bottom && b.top < a.bottom) {
          problems.push(item.dataset.drawing + ' ' + name(el) +
            ' overlaps ' + name(part));
        }
      }
      previous.push([el, a]);
    }
  }
  for (const input of all('figure :is(button, input, select, summary)')) {
    if (!visible(input)) continue;
    const target = input.closest('label') ?? input;
    const { width, height } = bounds(target);
    if (width < 44 || height < 44) {
      problems.push('Target below 44px ' + name(input) + ' ' + input.innerText);
    }
  }
  // A gutter rule replaces the side frame at phone widths. Check the
  // full height of the task, including with forced colours and zoom.
  for (const el of all('.prose figure[data-figure]')) {
    if (!el.matches('[data-ready], :has(> button:not([hidden]), ' +
        '.transport:not([hidden]), [data-live]:not([hidden]))')) continue;
    const frame = getComputedStyle(el);
    if (parseFloat(frame.borderLeftWidth)) continue;
    const cue = getComputedStyle(el, '::before');
    const start = bounds(el).left + parseFloat(cue.left);
    if (cue.content === 'none' || !(parseFloat(cue.borderLeftWidth) > 0) ||
        !(start >= 0 && start < bounds(el).left) ||
        !(parseFloat(cue.height) >= el.clientHeight - 1)) {
      problems.push('Missing task boundary ' + name(el));
    }
  }
  for (const button of all('button[data-place-name]').filter(visible)) {
    const label = button.dataset.placeName + ', value ' + button.innerText;
    if (label !== button.getAttribute('aria-label')) {
      problems.push('Bit name does not match the displayed digit ' + label);
    }
  }
  for (const row of all('.listing .line')) {
    const number = row.querySelector('.number');
    const source = row.querySelector('.source');
    if (!visible(number) || !visible(source) ||
        bounds(number).right > bounds(source).left ||
        bounds(row).height < bounds(source).height) {
      problems.push('Misaligned listing line ' + number.dataset.line);
    }
  }
  const essential = ['main h1'];
  if (location.pathname.includes('/articles/')) {
    essential.push('.standfirst', '.contents', '.feature-grid .prose p');
  }
  for (const selector of essential) {
    if (!all(selector).some(el => visible(el) && el.innerText.trim())) {
      problems.push('Missing visible ' + selector);
    }
  }
  const chapters = all('.contents ol a');
  const sections = all('.feature-grid .prose h2');
  if (sections.length !== chapters.length) {
    problems.push('Contents count differs from article sections');
  }
  for (const [i, heading] of sections.entries()) {
    const label = heading.querySelector('.section-number');
    const title = heading.querySelector('.section-name');
    const link = chapters[i];
    const number = link?.querySelector('span')?.textContent;
    if (!label || !title || !visible(label) || !visible(title) ||
        label.getAttribute('aria-hidden') !== 'true' ||
        !heading.id || !link || !title.textContent.trim() ||
        decodeURIComponent(link.hash.slice(1)) !== heading.id ||
        label.textContent !== number) {
      problems.push('Missing or mismatched chapter ' + name(heading));
    }
  }
  for (const alias of all('.prose :is(h2, h3, h4, h5, h6) span[id]')) {
    const title = alias.closest('.section-name, h3, h4, h5, h6');
    if (!visible(alias) || !bounds(alias).height ||
        alias.textContent !== title?.textContent) {
      problems.push('Detached historical fragment ' + name(alias));
    }
  }
  const numbers = '.contents ol a span, .contents .example-number, ' +
    '.section-number';
  for (const el of all(numbers)) {
    const range = document.createRange();
    range.selectNodeContents(el);
    if (visible(el) && range.getClientRects().length > 1) {
      problems.push('Wrapped section number ' + el.textContent);
    }
  }
  // A stack keeps the authored sequence, including when the reader
  // inspects the figure before reading its explanation.
  for (const pair of all('.pair, .inspect-first, .text-pair').filter(visible)) {
    const [lead, ...items] = [...pair.children].filter(visible);
    const inspect = pair.matches('.inspect-first');
    const text = pair.matches('.text-pair');
    if (items.length !== 1 || pair.querySelector('h2') ||
        (text && (!lead.innerText.trim() || !items[0].innerText.trim())) ||
        (!text && !lead.matches(inspect ? 'figure, .exhibit' : '.explain')) ||
        (inspect && !items[0].matches('.explain'))) {
      problems.push('Missing explanation or companion');
      continue;
    }
    for (const item of items) {
      const a = bounds(lead);
      const b = bounds(item);
      if (b.left < a.right && b.top < a.bottom) {
        problems.push(name(item) + ' overlaps or precedes ' + name(lead));
      }
    }
  }
  const prose = all('.prose > p, .exhibit > p, .explain > p, p.prose, ' +
    '.text-pair > p, .text-pair > div > p, .standfirst, ' +
    '.reading-only p, .inspect-first > p').filter(visible);
  const measure = Math.max(0, ...prose.map(p => bounds(p).width / size(p)));
  for (const p of prose) {
    // Chromium layout coordinates are quantised in 1/64 CSS pixel units.
    if (bounds(p).width > 32.8 * size(p) + 1 / 64) {
      problems.push('Reading measure above 32.8em: ' +
        p.innerText.slice(0, 36));
    }
  }
  const p = all('p').find(visible);
  if (spaced && p) {
    const style = getComputedStyle(p);
    for (const [property, factor] of Object.entries({
      lineHeight: 1.5, marginBlockEnd: 2, letterSpacing: .12, wordSpacing: .16,
    })) {
      if (Math.abs(parseFloat(style[property]) - factor * size(p)) > 1 / 64) {
        problems.push('Spacing override missing: ' + property);
      }
    }
  }
  const loaded = new Set([...document.fonts]
    .filter(face => face.status === 'loaded')
    .map(face => face.family.replace(/["']/g, '')));
  if (loaded.has('Interface Text')) problems.push('Serif prose face loaded');
  for (const [selector, family] of [
    ['body, h1, h2, h3, .intro, .standfirst, blockquote, .contents a span, ' +
      '.prose > p, .explain > p, .text-pair p, figcaption, .fig-id', 'Lato'],
    ['code, .listing .source, .word-view strong', 'JetBrains Mono Variable'],
    ['math', 'STIX Two Math'],
  ]) {
    for (const sample of all(selector).filter(visible)) {
      const font = getComputedStyle(sample).fontFamily.split(',')[0];
      if (font.replace(/["']/g, '') !== family || !loaded.has(family)) {
        problems.push('Missing ' + family + ' on ' + name(sample));
      }
    }
  }

  const sizes = {};
  if (paired) {
    for (const [role, selector] of Object.entries({
      heading: 'h1, h2, h3, h4',
      prose: 'p, .meta, a, .prose li, blockquote',
      caption: 'figcaption, caption, .fig-id',
      label: 'label, button, select, input, summary, th, td, dt, dd, output',
      formula: 'math',
      code: 'code, pre, kbd, samp, .word-view strong, .octets span, ' +
        '.pencil b, .listing .number, .listing .source',
      diagram: 'svg text',
    })) {
      // Include hidden siblings in the index so disappearing labels or
      // changes to repeated items cannot silently shift element matching.
      all(selector).forEach((el, index) => {
        if (!visible(el)) return;
        const text = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 48);
        const id = [role, index, name(el), text].join(' ');
        const transform = el.getScreenCTM?.();
        const scale = transform ? Math.hypot(transform.c, transform.d) : 1;
        const css = size(el);
        sizes[id] = {
          family: getComputedStyle(el).fontFamily,
          physical: css * scale * devicePixelRatio,
        };
      });
    }
  }
  return {
    metrics: [screen.width, screen.height, innerWidth, innerHeight,
      devicePixelRatio],
    problems, measure, sizes,
  };
}
