// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Positions are illustrative drawing coordinates. The clock separates
// teaching events. Neither travel time nor beam intensity is to scale.
export const flight = [
  'The electron gun at the left end of the tube supplies electrons.',
  'First pass. The electric field in the tube gives the electrons energy.',
  'The return magnet sends the electrons back into the same tube.',
  'Second pass. At the chosen phase the electrons gain more energy and pass through the '
    + 'centre of the ring-shaped gun.',
  'The exit magnet bends the beam towards the treatment head. '
    + 'It still consists of electrons after both passes.',
];

// The two passes are drawn apart so their directions remain distinguishable.
export const stages = [
  { path: 'M218 100H585', arrow: 'M410 91l17 9-17 9Z' },
  { path: 'M585 100a23 23 0 0 1 0 46', arrow: 'M600 115l7 16 9-16Z' },
  { path: 'M585 146H82', arrow: 'M363 137l-17 9 17 9Z' },
  { path: 'M82 146a56 56 0 1 1 56-56V226', arrow: 'M127 211l11 19 11-19Z' },
];

export const heads = [
  'Electrons enter both configurations. The X-ray setting uses a much '
    + 'higher electron current.',
  'The scan magnets steer the electrons. At the metal target in the '
    + 'other configuration, electrons produce X-rays.',
  'Each ion chamber monitors its own field. The flattening filter '
    + 'attenuates the centre of the X-ray field more than the edges.',
  'The scanning magnets sweep a narrow electron beam across the field. '
    + 'The other configuration delivers X-rays.',
];

// In both cutaways the beam axis is x = 100, the scanner or target is at
// y = 80 and the chamber is at y = 174. Each ray ends at the same height.
const rays = [26, 63, 100, 137, 174];

export function headFrame(step: number) {
  const fraction = Math.max(0, step - 2);
  const entry = 4 + 76 * Math.min(1, step);
  const depth = 94 * Math.max(0, Math.min(1, step - 1)) + 46 * fraction;
  const xAt = (end: number) => 100 + (end - 100) * depth / 140;
  // One scan direction at a time, compared with several photon paths.
  const scan = xAt(26 + 148 * fraction);
  return {
    entry, scan, photons: rays.map(xAt), y: 80 + depth,
  };
}
