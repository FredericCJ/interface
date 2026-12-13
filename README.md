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

The site and original articles are licensed under the
[GNU Affero General Public License, version 3 only](LICENSE).

## Licensing and accessibility

Each tracked source begins with an SPDX copyright notice and licence
identifier. JSON files keep these strings in an `_spdx` array. The
[licence document](LICENSE) is the unmodified GNU text. Lato, JetBrains Mono
and STIX Two Math are distributed under the SIL Open Font License.
Article introductions use Utopia Regular or its locally bundled web
conversion, renamed Interface Text under the
[Adobe/TUG grant](src/fonts/LicenseRef-Adobe-TUG-2006.txt).
The build includes all notices in `fonts.txt`.

The light palette uses black on white (21:1) and #0039CE on white
(8.48:1). The dark palette uses white on black (21:1) and #00DFFF on
black (13.00:1). Reversing a pair for a selected control preserves its
ratio. The text target is at least 7:1.

For a visual review, check 320 CSS pixels, 200% text, keyboard navigation,
forced colors, grayscale and color-vision simulations. Apply text spacing
overrides together with line height 1.5, paragraph spacing 2em, letter
spacing 0.12em and word spacing 0.16em. Automated checks alone cannot
establish accessibility conformance.
