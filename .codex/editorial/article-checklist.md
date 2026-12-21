<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Article checklist

## Draft privately

- [ ] Start with the authoritative [SysML baseline][baseline]. Find the
  applicable editorial, article and presentation IDs in [the register][ids].
  Match each `IF-*` requirement to its [verification case][cases] (`IV-*`).
- [ ] Keep unpublished drafts and research in `.codex/notes/`. Every article
  in `src/articles/` enters the build, including future-dated entries.
- [ ] Follow the [style guide](style-guide.md). Check the opening question,
  Frédéric’s first-person voice and the answer against the same example.
- [ ] Open primary sources, verify dates and section numbers, and reproduce
  the arithmetic, commands and expected results. Identify assumptions,
  fictional data and anything still unverified.

## Prepare the article for review

- [ ] Use a focused branch such as `feat/<slug>`. For the public source use
  `src/articles/<slug>.mdx`. Preserve existing slugs when editing.
- [ ] Copy the SPDX comments inside an article’s frontmatter and check the
  year. Follow `.editorconfig` and [the schema](../../src/content.config.ts).
  Set `title`, `description`, `published` and `topic`. Check the UTC date.
  Add search `keywords` and use `inDepth: true` for a long feature.
- [ ] Check that the template shows title, description and byline in order,
  with the coloured rule beside the description. Keep this group intact
  with or without `drawing`. Check the listing artwork too. A new kind
  needs schema and rendering support. Use `##` headings for Contents.
- [ ] [Compose each lesson](compose-a-lesson.md) in source order. Pair
  evidence with its explanation and resume both prose columns immediately
  after a wide figure when there is related text. Read each group through
  the next heading. Record the reason for intentional pauses.
- [ ] Use labelled code fences and `$…$` or `$$` blocks for maths.
  Build internal links with `url` from `../publication` for the Pages base.
- [ ] Record each figure’s span, limits, smallest useful width, compact
  layout, initial state and accessible fallback. Enable controls when
  scripts are ready. Check the initial frame, caption, neighbouring prose
  and tables for premature answers. Make each worked solution available
  without scripts and in print. Test new logic in `src/logic/` with cases
  in `test/` covering the worked example and boundaries.

## Connect the article to the specification

- [ ] Consult the [authoring model](../../spec/model/22_Authoring.sysml)
  and [extension instructions](../../spec/README.md#extend-the-model).
  For a new article, add an `ArticleProfile` and its requirements and
  verification cases. Update the register, article inventory checks and
  regression fixtures to cover the new edition.
- [ ] Map each teaching section in [Sections.csv](../../spec/Sections.csv).
  Give every technical figure a stable fragment, a
  [brief](../../spec/Figures.csv) and a short, searchable
  [Examples label](../../src/example-labels.ts). Check the caption, role
  and number in Examples. Search for the exact label, a distinctive phrase
  and a broad topic. Test keyboard jumps and existing inbound links.
- [ ] After reviewing changes to the model or its registers, run
  `./spec/validate --refresh-checksums` and inspect the manifest diff.

## Check the rendered result

- [ ] Start the [Docker workflow](../../docs/docker.md) from the repository
  root with `./scripts/interface dev`. Open <http://127.0.0.1:4326/interface/>.
  Check the listing, Topics, search, RSS, contents links, references and
  downloads. Run `./scripts/interface smoke` against the running site.
- [ ] Stage new public files individually before `./scripts/interface test`.
  It checks the specification, site build, Node tests and rendered pages.
  Run `./scripts/interface proofs` to compare figures, fallback text and
  print pages with the brief.
- [ ] Read with JavaScript off. With scripts enabled, try every control
  using the keyboard. Check focus, labels and announced results. Confirm
  that colour alone never carries meaning.
- [ ] Review the [ten display profiles and four scaling pairs][displays].
  Check 320 CSS pixels and 200% text. Inspect code, equations, diagrams and
  tables for clipping. Apply the spacing overrides in the
  [README](../../README.md) together.
- [ ] Check the figure’s allocated space and its visible frame separately.
  Verify centring, labels, controls and results as the figure reaches its
  limit. Toggle **Justify paragraphs**, reload and check that the setting
  persists. Inspect the narrowest text with and without hyphenation.
- [ ] Measure rendered contrast across themes and states. Require 7:1 for
  informative text and 3:1 for essential non-text distinctions. Review
  forced colours, greyscale and colour-vision simulations manually.

## Hand off to Frédéric

- [ ] Report coverage by requirement and case ID outside the article.
  Include conditions, measured contrast pairs, results, fixes and gaps.
  Identify skipped or unavailable checks. Explain advisory departures.
- [ ] Report what changed and open questions. Review the diff
  for unintended files and private notes. Use focused Conventional Commits
  such as `feat(articles): explain binary addition` and
  `test(adders): check carry propagation` when committing.
- [ ] Get explicit authorisation before publishing. Use a pull request.
  Merging to `main` triggers verification and GitHub Pages deployment.

[baseline]: ../../spec/model/90_InterfaceBaseline.sysml
[ids]: ../../spec/Requirements.csv
[cases]: ../../spec/Verification.csv
[displays]: ../../spec/Displays.csv
