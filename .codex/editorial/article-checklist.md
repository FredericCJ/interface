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
- [ ] If using `drawing`, check its listing artwork and article opening.
  A new kind needs schema and rendering support. The template supplies
  the title and byline. Use `##` headings for the contents navigation.
- [ ] Use `.pair` for an explanation beside evidence. Put the prose in
  `.explain` and the figure or `.exhibit` alongside it. Check the stacked
  order. Use labelled code fences and `$…$` or `$$` blocks for maths.
  Build internal links with `url` from `../publication` for the Pages base.
- [ ] Give each figure a caption and a useful static result. Enable controls
  when scripts are ready. Test new logic in `src/logic/` with cases in
  `test/` covering the worked example and boundaries.

## Connect the article to the specification

- [ ] Consult the [authoring model](../../spec/model/22_Authoring.sysml)
  and [extension instructions](../../spec/README.md#extend-the-model).
  For a new article, add an `ArticleProfile` and its requirements and
  verification cases. Update the register, article inventory checks and
  regression fixtures to cover the new edition.
- [ ] Map each teaching section in [Sections.csv](../../spec/Sections.csv).
  Give every technical figure a stable fragment, a
  [brief](../../spec/Figures.csv) and a short, searchable
  [Examples label](../../src/example-labels.ts). Test the exact label,
  keyboard jump and existing inbound links.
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
