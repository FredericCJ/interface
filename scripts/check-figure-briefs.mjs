// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// IV-PLATE. Runs inside Chromium after the page and its fonts settle.
// The brief supplies the identity and the bounds of a related series.
// Measurements concern the rendered example, including the print and
// script-free alternatives. Whether its argument is clear needs review.
export function measureFigures(briefs) {
  const problems = new Set();
  const counts = { figures: 0, labels: 0, wires: 0, samples: 0 };
  const series = new Map();
  const visible = el => el.checkVisibility({
    visibilityProperty: true, opacityProperty: true,
  });
  const rect = el => el.getBoundingClientRect();
  const all = (root, selector) => [...root.querySelectorAll(selector)];
  const shown = (root, selector) => all(root, selector).filter(visible);
  const text = el => el.textContent.trim();
  const centre = box => (box.left + box.right) / 2;

  // Range rectangles use the font box and may include leading and side
  // bearings. Use the central 70% of the line height and allow one CSS
  // pixel at the edges for rounding. Individual glyphs still need review.
  function labels(fig, report) {
    const boxes = [];
    const range = document.createRange();
    const walker = document.createTreeWalker(fig, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const name = text(node);
      const el = node.parentElement;
      if (!name || el.closest('svg, math, select, script, style') ||
          !visible(el)) continue;
      const start = node.data.indexOf(name);
      range.setStart(node, start);
      range.setEnd(node, start + name.length);
      for (const r of range.getClientRects()) {
        if (r.width && r.height) boxes.push({ r, el, name });
      }
    }
    for (const el of shown(fig, 'svg text')) {
      boxes.push({ r: rect(el), el, name: text(el) });
    }

    const previous = [];
    const labels = [];
    for (const { r, el, name } of boxes) {
      const box = { top: r.top + .15 * r.height, left: r.left,
        bottom: r.bottom - .15 * r.height, right: r.right,
        name: name.slice(0, 32) };
      const svg = el.ownerSVGElement;
      let hidden = false;
      for (let p = svg || el; p !== fig.parentElement; p = p.parentElement) {
        const style = getComputedStyle(p);
        // Some compact layouts replace a table header or schematic with
        // inline labels, keeping the original text for assistive readers.
        if (style.clipPath === 'inset(50%)') {
          hidden = true;
          break;
        }
        if (!/hidden|clip/.test(style.overflow)) continue;
        const bounds = rect(p);
        const dx = box.left < bounds.left - 1 || box.right > bounds.right + 1;
        const dy = box.top < bounds.top - 1 || box.bottom > bounds.bottom + 1;
        if ((dx && /hidden|clip/.test(style.overflowX)) ||
            (dy && /hidden|clip/.test(style.overflowY))) {
          report('clipped ' + box.name);
        }
      }
      if (hidden) continue;
      for (const other of previous) {
        if (box.left + 1 < other.right && box.right > other.left + 1 &&
            box.top + 1 < other.bottom && box.bottom > other.top + 1) {
          report('label overlap ' + box.name + ' / ' + other.name);
        }
      }
      previous.push(box);
      if (svg) labels.push({ svg, ...box });
    }
    counts.labels += previous.length;
    return labels;
  }

  function circuit(svg, boxes, marks, report) {
    const signals = new Map();
    const pixels = new Map();
    for (const path of shown(svg, '.net path')) {
      counts.wires++;
      const net = path.closest('.net');
      const { key, bit } = net.dataset;
      const dots = shown(net, 'circle').filter(dot => {
        const style = getComputedStyle(dot);
        return style.fill !== 'none' && Number(style.fillOpacity) > 0;
      });
      signals.set(key, bit);
      const style = getComputedStyle(path);
      const mark =
        [style.stroke, style.strokeWidth, style.strokeDasharray].join();
      if (marks.has(bit) && marks.get(bit) !== mark) {
        report('inconsistent wire encoding for ' + bit);
      }
      marks.set(bit, mark);
      if ((bit === '1') !== (style.strokeDasharray === 'none')) {
        report('wire pattern disagrees with ' + key);
      }

      // Sweep each net's centre line, including gaps between dashes, at
      // most half a CSS pixel apart on the uniformly scaled board.
      const matrix = path.getScreenCTM();
      const length = path.getTotalLength();
      const samples = Math.ceil(2 * length * Math.hypot(matrix.a, matrix.b));
      if (!samples || style.stroke === 'none' ||
          !parseFloat(style.strokeWidth)) {
        report('missing wire ' + key);
        continue;
      }
      for (let i = 0; i <= samples; i++) {
        const point = path.getPointAtLength(length * i / samples)
          .matrixTransform(matrix);
        const { x, y } = point;
        // A branch can land either side of a rounding boundary. Compare
        // all four corners of this CSS pixel. Separate nets need an open
        // gap even when the low wire uses a dashed stroke.
        const col = Math.floor(x), row = Math.floor(y);
        for (let u = col; u <= col + 1; u++) {
          for (let v = row; v <= row + 1; v++) {
            const pixel = u + ',' + v;
            const other = pixels.get(pixel);
            if (other && other.key !== key) {
              report('closed wire crossing ' + key + ' / ' + other.key);
            } else if (other && i - other.i > 8) {
              // A wire returning to an earlier segment needs a junction.
              if (!dots.some(dot => dot.isPointInFill(
                point.matrixTransform(dot.getScreenCTM().inverse())))) {
                report('unmarked junction ' + key);
              }
            }
            pixels.set(pixel, { key, i });
          }
        }
        for (const box of boxes) {
          if (x > box.left && x < box.right && y > box.top && y < box.bottom) {
            report('wire ' + key + ' crosses ' + box.name);
          }
        }
      }
    }
    for (const label of shown(svg, '[data-value]')) {
      const key = label.dataset.value;
      if (text(label) !== signals.get(key)) {
        report('wire label disagrees with ' + key);
      }
    }
  }

  // Both cases share a clock. Keep checking the complete pair without JS
  // and in print, even when a reader isolated a single plot on screen.
  function timing(fig, report) {
    const slider = fig.querySelector('input[type=range]');
    const operand = fig.querySelector('.input-bar select').value;
    const both = operand === 'both' || matchMedia('print').matches;
    const plots = shown(fig, '.plot');
    const tables = all(fig, '[data-samples]');
    if (tables.length !== 2 || plots.length !== (both ? 2 : 1)) {
      report('missing timing comparison');
    }
    for (const [i, graph] of plots.entries()) {
      const id = both ? String(i) : operand;
      if (graph.dataset.case !== id) report('unexpected timing operand');
      const position = Number(slider.value) - Number(slider.min);
      timingPlot(graph, tables[id], position, report);
    }
  }

  // Check the wires against the event table, including hidden tick labels
  // on narrow screens. Only the cursor interpolates between ticks.
  function timingPlot(graph, table, position, report) {
    const ticks = all(graph, '.ticks span');
    const selected = ticks.findIndex(t => t.matches('.now'));
    const rows = table && !table.hidden ? all(table, 'tbody tr') : [];
    const traces = shown(graph, '.waves .trace');
    if (selected !== Math.floor(position) || !visible(ticks[selected]) ||
        all(graph, '.ticks .now').length !== 1 ||
        rows.length !== ticks.length || traces.length !== 9) {
      report('incomplete timing diagram');
      return;
    }
    const x = centre(rect(ticks[selected])) +
      (position - selected) * rect(traces[0]).width / ticks.length;
    for (const [i, trace] of traces.entries()) {
      const wire = shown(trace, '.wire')[0];
      if (!wire || getComputedStyle(wire).stroke === 'none' ||
          Number(getComputedStyle(wire).strokeOpacity) === 0) {
        report('missing timing trace ' + i);
        continue;
      }
      const high = shown(trace, '.high')[0];
      if (!high || getComputedStyle(high).d !== getComputedStyle(wire).d) {
        report('high-level emphasis disagrees with trace ' + i);
      }
      const cursor = getComputedStyle(trace, '::before');
      const plot = rect(trace);
      if (cursor.content === 'none' || cursor.display === 'none' ||
          cursor.visibility !== 'visible' || Number(cursor.opacity) === 0 ||
          !parseFloat(cursor.borderLeftWidth) ||
          !(Math.abs(plot.left + parseFloat(cursor.left) - x) <= 1)) {
        report('missing cursor or offset from selected tick');
      }
      const inverse = wire.getScreenCTM().inverse();
      const bounds = rect(wire.ownerSVGElement);
      for (const [j, row] of rows.entries()) {
        // C4…C0 and S3…S0 become C0 S0 C1 S1 … C4.
        const bit = text(row.cells[1 + i % 2]).at(-1 - Math.floor(i / 2));
        if (j === selected && text(trace.previousElementSibling) !== bit) {
          report('bit and table disagree at trace ' + i);
        }
        // Sample just after a tick. At the tick itself the vertical edge
        // can touch both high and low. Levels are 4 and 26 on a 30-unit axis.
        const t = bounds.width / ticks.length;
        const sample = new DOMPoint(bounds.left + t * (j + .75),
          bounds.top + bounds.height * (bit === '1' ? 4 : 26) / 30);
        if (!/^[01]$/.test(bit) ||
            !wire.isPointInStroke(sample.matrixTransform(inverse))) {
          report('trace ' + i + ' disagrees with table at ' + text(ticks[j]));
        }
        counts.samples++;
      }
    }
  }

  function ports(fig, report) {
    const ticks = shown(fig, '.ruler i');
    const pair = shown(fig, '.ports > div');
    const sequence = shown(fig, '.sequence')[0];
    if (ticks.length !== 32 || pair.length !== 2 || !sequence) {
      report('incomplete TCP bit ruler');
      return;
    }
    const row = rect(sequence);
    const middle = centre(row);
    // A single pixel allows for the common outer border and grid rounding.
    if (ticks.some((tick, i) => {
      const expected = row.left + row.width * i / 32;
      return !parseFloat(getComputedStyle(tick).borderLeftWidth)
        || rect(tick).height === 0 || Math.abs(rect(tick).left - expected) > 1;
    })) {
      report('uneven or missing TCP bit marks');
    }
    if (!parseFloat(getComputedStyle(pair[1]).borderLeftWidth)
      || Math.abs(rect(pair[0]).left - row.left) > 1
      || Math.abs(rect(pair[0]).right - middle) > 1
      || Math.abs(rect(pair[1]).left - middle) > 1
      || Math.abs(rect(pair[1]).right - row.right) > 1) {
      report('port boundary disagrees with bit 16');
    }
  }

  function addresses(fig, report) {
    const lines = shown(fig, '.lines span');
    const bar = shown(fig, '.address-range')[0];
    const end = shown(fig, '.address-range i')[0];
    const bracket = shown(fig, '.bracket')[0];
    if (lines.length !== 10 || lines.map(text).join('') !== (1000).toString(2)
      || !bar || !end || !bracket) {
      report('missing address lines or incorrect address');
      return;
    }
    const row = rect(bar);
    const split = row.left + row.width * 1000 / (2 ** lines.length);
    if (row.width === 0 || rect(end).height === 0
      || !parseFloat(getComputedStyle(bracket).borderBottomWidth)
      || [end, bracket].some(mark => Math.abs(rect(mark).left - split) > 1
        || Math.abs(rect(mark).right - row.right) > 1)) {
      report('address bracket must span the final 24 locations');
    }
  }

  // Compare actual field widths and line styles against the corresponding
  // key. Widths are proportional to the bits in the selected format.
  function fields(fig, report) {
    const map = fig.querySelector('.field-map');
    const widths = all(fig, '[data-size]').map(el => parseInt(text(el), 10));
    const keys = shown(fig, '.key i');
    const marks = shown(fig, '.field-map i');
    const total = widths.reduce((sum, n) => sum + n, 0);
    const format = Number(fig.querySelector('select[data-width]').value);
    if (total !== format || marks.length !== 3 || keys.length !== 3 ||
        widths.length !== 3) {
      report('fields and keys do not match the selected format');
      return;
    }
    const patterns = new Set();
    for (const [i, mark] of marks.entries()) {
      const expected = rect(map).width * widths[i] / total;
      const style = getComputedStyle(mark);
      const key = getComputedStyle(keys[i]);
      patterns.add([style.borderTopStyle, style.borderTopWidth,
        style.borderBottomStyle, style.borderBottomWidth].join());
      if (!parseFloat(style.borderTopWidth) ||
          Math.abs(rect(mark).width - expected) > 1 ||
          style.borderTop !== key.borderTop ||
          style.borderBottom !== key.borderBottom) {
        report('field ' + i + ' and key disagree');
      }
    }
    if (patterns.size !== 3) report('fields need distinct non-colour marks');
  }

  // A record keeps the same scale and offsets when the narrow layout
  // separates each label from its mark and puts the latter on its own row.
  function records(fig, report) {
    const rows = shown(fig, '.record');
    if (rows.length !== 3) {
      report('missing data model');
      return;
    }
    const sizes = rows.map(row => parseInt(text(row.querySelector('b')), 10));
    const unit = rect(rows[0].querySelector('ol')).width / Math.max(...sizes);
    const last = fig.querySelector('button:last-child[aria-pressed=true]');
    for (const [i, row] of rows.entries()) {
      const origin = rect(row.querySelector('ol')).left;
      const names = shown(row, 'li:not(.pad) code').map(text);
      if (names.join() !== (last ? 'len,ptr,id' : 'id,len,ptr')) {
        report('displayed fields disagree with selected order');
      }
      let offset = 0;
      for (const item of shown(row, 'li')) {
        const size = parseInt(text(item.lastElementChild), 10);
        const span = text(item.firstElementChild).replace(/\s/g, '');
        if (span !== 'Offset' + offset + '–' + (offset + size - 1)) {
          report('offset label disagrees with field size');
        }
        const bar = getComputedStyle(item, '::after');
        const stacked = bar.content !== 'none';
        const start = stacked ? parseFloat(bar.marginLeft)
          : rect(item).left - origin;
        const width = stacked ? parseFloat(bar.width) : rect(item).width;
        if (!(Math.abs(start - offset * unit) <= 1 &&
              Math.abs(width - size * unit) <= 1)) {
          report('inconsistent byte scale at offset ' + offset);
        }
        offset += size;
      }
      if (sizes[i] !== offset) report('record size disagrees with fields');
    }
  }

  for (const { article, figure, family, kind } of briefs) {
    const fig = document.getElementById(figure);
    const report = message => problems.add(figure + ' ' + message);
    if (!fig || !visible(fig) || fig.dataset.figure !== kind) {
      report('missing or changed figure');
      continue;
    }
    counts.figures++;
    const boxes = labels(fig, report);
    if (article === 'plain-text-rfcs' && figure === 'port-fields') {
      ports(fig, report);
    }
    if (article === 'drive-capacity' && figure === 'address-lines') {
      addresses(fig, report);
    }
    if (article === 'binary-adders' && figure === 'timing-diagram') {
      timing(fig, report);
    }
    if (article === 'a-number-in-bits' && figure === 'word-inspector') {
      fields(fig, report);
    }
    if (article === 'c-data-models' && figure === 'structure-layout') {
      records(fig, report);
    }
    const boards = shown(fig, 'svg.board');
    if (article === 'binary-adders' && family === 'circuit') {
      // The full diagram may stack into two half adders and one OR gate.
      // On the smallest surfaces a visible description takes their place.
      const nets = boards.map(svg => shown(svg, '.net path').length).join();
      const complete = fig.dataset.kind === 'half' ? nets === '4'
        : nets === '8' || nets === '4,4,3';
      const fallback = shown(fig, '[data-circuit]').some(el =>
        text(el) && getComputedStyle(el).clipPath === 'none');
      if (!complete && !fallback) report('incomplete circuit');
    }
    if (!series.has(family)) series.set(family, new Map());
    for (const svg of boards) {
      const boardLabels = boxes.filter(b => b.svg === svg);
      circuit(svg, boardLabels, series.get(family), report);
    }
  }
  return { counts, problems: [...problems] };
}
