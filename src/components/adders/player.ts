// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Each figure owns its timeline. Pausing one never changes another figure.
export function player(root: HTMLElement, total: number,
  render: (index: number, forward: boolean) => void, duration = 1450) {
  const bar = root.querySelector<HTMLElement>('.transport')!;
  const play = bar.querySelector<HTMLButtonElement>('[data-play]')!;
  const prev = bar.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = bar.querySelector<HTMLButtonElement>('[data-next]')!;
  const speed = bar.querySelector('select');
  let index = total;
  let running = false;
  let timer: number | undefined;

  // Observe only during playback so a fast scroll gets a fresh visibility check.
  const visibility = new IntersectionObserver(entries => {
    if (running && !entries.at(-1)!.isIntersecting) seek(index);
  });
  function paint(forward = false) {
    if (running) visibility.observe(root);
    else visibility.disconnect();
    render(index, forward);
    play.querySelector('span')!.textContent = running ? 'Pause' :
      index === total ? 'Replay' : 'Play';
    play.querySelector('path')!.setAttribute('d', running
      ? 'M3 1h4v14H3zM10 1h4v14h-4z' : 'M3 1 15 8 3 15Z');
    bar.querySelector('[data-count]')!.textContent = index + ' / ' + total;
    prev.disabled = index === 0;
    next.disabled = index === total;
  }
  function schedule() {
    window.clearTimeout(timer);
    if (running) timer = window.setTimeout(() => {
      index++;
      if (index === total) running = false;
      paint(true);
      schedule();
    }, duration / Number(speed?.value ?? 1));
  }
  function seek(to: number, length = total, forward = to === index + 1) {
    running = false;
    total = length;
    index = Math.max(0, Math.min(to, total));
    schedule();
    paint(forward);
  }
  play.onclick = () => {
    running = !running;
    if (index === total) index = 0;
    paint();
    schedule();
  };
  prev.onclick = () => seek(index - 1);
  next.onclick = () => seek(index + 1);
  speed?.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && running) seek(index);
  });
  bar.hidden = false;
  paint();
  return { seek, finish: () => seek(total, total, false) };
}
