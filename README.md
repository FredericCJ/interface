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
recognisable shape and colour. Screen paragraphs use Lato with a maximum
measure of 32.8em and 1.55 line spacing. Clear **Justify paragraphs** in
the footer to align text at the start of each line. The browser remembers
the choice when local storage is available.

On wide screens a short explanation can sit beside its evidence. A larger
experiment can occupy both columns. Each figure has its own width limit.
The explanation below it resumes in two columns. Narrow screens preserve
the same reading order in one column. See the
[MDX examples](.codex/editorial/compose-a-lesson.md) for these layouts.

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

| Purpose | On light paper #FAF8F2 | On dark paper #151B1E |
| --- | --- | --- |
| Text | #192223 (15.28:1) | #F6F3E9 (15.67:1) |
| Supporting text | #424C50 (8.30:1) | #C3CCD0 (10.66:1) |
| Interaction and reference | #0039CE (7.98:1) | #A9C5FF (10.04:1) |
| Calculated result | #005249 (8.59:1) | #70E4C8 (11.28:1) |
| Equation rules and code emphasis | #591D99 (9.60:1) | #D2ADFF (9.24:1) |
| Change or exception | #8D3009 (7.73:1) | #FFB579 (10.05:1) |

All informative text needs at least 7:1 contrast against its background.
Check essential graphic boundaries against their neighbours at 3:1.
Use labels, position and shape to retain meaning without colour.
Measure technical labels at their rendered size, including SVG transforms.
Use at least 1rem on screen and 8pt in print. Keep first-level scripts at
70% of the surrounding type or larger. Check the separate backgrounds of
interactive figures, selected values and highlighted lines in both themes.

Use the [authoring guide](spec/README.md#prepare-an-article-or-review-a-figure)
to plan a piece or review a figure. Run `./scripts/interface guide --list`
to see the subjects, article slugs and figure IDs. [AGENTS.md](AGENTS.md)
and the [editorial checklist](.codex/editorial/article-checklist.md)
give authors and their tools the same instructions in every checkout.

Run `./scripts/interface test` in Docker. The browser suite reads
[the display profiles](spec/Displays.csv) and exercises the built site.

For a visual review, check 320 CSS pixels, 200% text, keyboard navigation,
forced colours, greyscale and colour-vision simulations. Read a section
through the next heading in both themes. Try both paragraph alignments
with and without automatic hyphenation. Apply text spacing
overrides together with line height 1.5, paragraph spacing 2em, letter
spacing 0.12em and word spacing 0.16em. Automated checks alone cannot
establish accessibility conformance.
