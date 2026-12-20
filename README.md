<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# [Interface](https://fredericcj.github.io/interface/)

An independent publication by **Frédéric C. J. Ferragne** about low-level
software, computer science, computer engineering and the history of computing.

Short articles examine familiar details, from the units on a disk label to
the control characters in an Internet standard. Longer essays follow an idea
through its history, specification and implementation.

The [SysML v2 specification](spec/README.md) describes the publication’s
requirements, their sources and how to verify them.
See the [Docker guide](docs/docker.md) for side-by-side local previews
and the verification commands shared with GitHub Actions.

The site and original articles are licensed under the
[GNU Affero General Public License, version 3 only](LICENSE).

## Licensing and accessibility

Each tracked source begins with an SPDX copyright notice and licence
identifier. JSON files keep these strings in an `_spdx` array. The
[licence document](LICENSE) is the unmodified GNU text. Lato, JetBrains Mono
and STIX Two Math are distributed under the SIL Open Font License.
The build includes their notices in `fonts.txt`. The repository also
retains the earlier Utopia conversion under its
[Adobe/TUG grant](src/fonts/LicenseRef-Adobe-TUG-2006.txt).

The [Design as a Science](https://github.com/FredericCJ/DaaS) course
informs the layout, typography and geometric covers. Each subject has a
recognisable shape and colour. The reading column uses Lato with a 30em
measure and 1.55 line spacing. On wide screens a diagram can sit alongside
its introductory paragraph. On narrow screens the paragraph comes first.

Inline mathematics shares the surrounding ink and baseline. Paired rules
set off standalone equations. Live calculations keep the controls and
result in one frame. Both inline and display maths use annotated MathML.
Code and aligned bit patterns use JetBrains Mono.

Listings follow the [Go Defensive Coding Standard][gdcs].
The build highlights C, Python, shell commands and structured text. A
fence with the info string `c focus=2,4-6` emphasises line 2 and
lines 4 through 6, including any continuation after wrapping. The numbers
stay out of copied text. Selection and highlighting work without scripts.

[gdcs]: https://github.com/FredericCJ/go-defensive-coding-standard

| Purpose | Light theme on white | Dark theme on black |
| --- | --- | --- |
| Text | Black (21:1) | White (21:1) |
| Interaction and reference | #0039CE (8.48:1) | #00DFFF (13.00:1) |
| Calculated result | #005449 (8.88:1) | #00E9A5 (13.20:1) |
| Equation rules and code emphasis | #6415BF (8.74:1) | #CB90FF (8.97:1) |
| Change or exception | #A02400 (7.64:1) | #FF9B00 (9.94:1) |

All informative text needs at least 7:1 contrast against its background.
Check essential graphic boundaries against their neighbours at 3:1.
Use labels, position and shape to retain meaning without colour.
After `npm run verify`, run `npm run test:viewports` with Chrome installed
or set `CHROMIUM_PATH` to the Chromium executable. The browser suite reads
[the display profiles](spec/Displays.csv) and exercises the built site.

For a visual review, check 320 CSS pixels, 200% text, keyboard navigation,
forced colors, grayscale and color-vision simulations. Apply text spacing
overrides together with line height 1.5, paragraph spacing 2em, letter
spacing 0.12em and word spacing 0.16em. Automated checks alone cannot
establish accessibility conformance.
