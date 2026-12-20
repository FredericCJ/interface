// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

const labels = {
  ready: 'Trace from start',
  running: 'Pause',
  paused: 'Resume',
  completed: 'Replay',
};

// Each figure owns its timeline. The initial solved view and the final
// animation frame have the same index, but only the latter offers Replay.
export function player(root: HTMLElement, total: number,
  render: (index: number, forward: boolean) => void, duration = 1450) {
  const bar = root.querySelector<HTMLElement>('.transport')!;
  const play = bar.querySelector<HTMLButtonElement>('[data-play]')!;
  const prev = bar.querySelector<HTMLButtonElement>('[data-prev]');
  const next = bar.querySelector<HTMLButtonElement>('[data-next]');
  const count = bar.querySelector<HTMLElement>('[data-count]');
  const speed = bar.querySelector('select');
  let state: keyof typeof labels = 'ready';
  let index = total;
  let timer: number | undefined;

  function pause() {
    if (state === 'running') {
      state = 'paused';
      paint();
    }
  }
  const visibility = new IntersectionObserver(entries => {
    if (!entries.at(-1)!.isIntersecting) pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });

  function paint(forward = false) {
    window.clearTimeout(timer);
    if (state === 'running') {
      visibility.observe(root);
      timer = window.setTimeout(() => {
        index++;
        if (index === total) state = 'completed';
        paint(true);
      }, duration / Number(speed?.value ?? 1));
    } else {
      visibility.disconnect();
    }
    render(index, forward);
    const label = labels[state];
    play.querySelector('span')!.textContent = label;
    play.dataset.play = label;
    if (count) count.textContent = `Step ${index} of ${total}`;
    // Keep focus on the button that just reached the end of the sequence.
    prev?.setAttribute('aria-disabled', String(index === 0));
    next?.setAttribute('aria-disabled', String(index === total));
  }

  function reset(length = total) {
    total = length;
    index = total;
    state = 'ready';
    paint();
  }
  function seek(to: number) {
    const forward = to === index + 1;
    index = Math.max(0, Math.min(to, total));
    state = index === total ? 'ready' : 'paused';
    paint(forward);
  }
  play.onclick = () => {
    if (state === 'running') return pause();
    if (state !== 'paused') index = 0;
    state = 'running';
    paint();
  };
  if (prev) prev.onclick = () => { if (index > 0) seek(index - 1); };
  if (next) next.onclick = () => { if (index < total) seek(index + 1); };
  speed?.addEventListener('change', () => {
    if (state === 'running') paint();
  });
  paint();
  bar.hidden = false;
  return { seek, reset };
}
