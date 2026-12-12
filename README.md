<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Interface

An independent publication by **Frédéric C. J. Ferragne** about low-level
software, computer science, computer engineering and the history of computing.

Short articles examine familiar details, from the units on a disk label to
the control characters in an Internet standard. Longer essays follow an idea
through its history, specification and implementation.

The site and original articles are licensed under the
[GNU Affero General Public License, version 3 only](LICENSE).
Propose changes on a temporary branch and open a pull request against
`main`.

## Read and develop

The public address is [fredericcj.github.io/interface/](https://fredericcj.github.io/interface/).
The site uses Astro, MDX and self-hosted IBM Plex fonts. Article text, links
and worked examples remain available without JavaScript. The browser handles
search, display preferences and the interactive parts of each example.

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL shown by Astro, including the `/interface/` base path.
Run `npm run verify` to check types, build the site and test the resulting
HTML, links, feed, example values, contrast and file headers. Use
`npm run preview` to inspect that build.

## Write an article

1. Create a temporary branch from `main`. Use Conventional Commits.
2. Add a file under [src/articles](src/articles). Its filename determines
   the permanent URL. Copy the two SPDX lines inside the front matter.
3. Set `title`, `description`, `published` (YYYY-MM-DD) and `topic`.
   Add `keywords` for search and optionally choose a `drawing` from
   [the schema](src/content.config.ts). Both Markdown and MDX work.
4. Cite the relevant specifications, check the example and provide a
   readable initial result for interactive content. Every entry goes live
   on deployment, including entries with a future date.
5. Check the mobile layout, keyboard focus, both themes and text resizing.
   Run `npm run verify` and open a pull request. Keep generated output
   and downloaded dependencies out of Git.

The [Pages workflow](.github/workflows/pages.yml) checks pull requests with
read-only repository permissions. After merge, the workflow builds from
`main` and publishes `dist/` through GitHub Actions. A manual run on
`main` can retry deployment. GitHub Pages must use GitHub Actions as its
publishing source.

## Licensing and accessibility

Each tracked source begins with an SPDX copyright notice and licence
identifier. JSON files keep these strings in an `_spdx` array. The
[licence document](LICENSE) is the unmodified GNU text. IBM Plex fonts are
distributed under the SIL Open Font License. The build includes both
notices in `fonts.txt`.

The light palette uses black on white (21:1) and #0039CE on white
(8.48:1). The dark palette uses white on black (21:1) and #00DFFF on
black (13.00:1). Reversing a pair for a selected control preserves its
ratio. The text target is at least 7:1.

For a visual review, check 320 CSS pixels, 200% text, keyboard navigation,
forced colors, grayscale and color-vision simulations. Apply text spacing
overrides together with line height 1.5, paragraph spacing 2em, letter
spacing 0.12em and word spacing 0.16em. Automated checks alone cannot
establish accessibility conformance.
