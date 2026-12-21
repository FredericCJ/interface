<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Interface system requirements

**Authoring baseline of 21 December 2026** · OMG SysML 2.0 · KerML 1.0 · UTF-8

The system of interest is Frédéric C. J. Ferragne’s entire engineering
publication. Its pages, articles, technical figures, interactive examples,
publication source and delivery obligations share one system subject.

**Start with [the baseline](model/90_InterfaceBaseline.sysml).** It assembles
24 mandatory groups under `InterfaceBaseline::mandatory`. A separate group
under `InterfaceBaseline::recommendations` preserves the advisory status of
six design practices. The rule requiring a reason for departures from SHOULD
provisions is mandatory.

| Contents | How to use them |
| --- | --- |
| [System](model/01_InterfaceSystem.sysml) | Find `part def Interface` and its sole whole-blog usage, `InterfaceSystem::blog`. |
| [Requirements register](Requirements.csv) | Filter all 181 leaf requirements by ID, level, subject area, source or planned verification. |
| [Teaching sections](Sections.csv) | Match each teaching question to its example, conclusion and script-free explanation. |
| [Figure briefs](Figures.csv) | Inspect each panel’s evidence, reference state, design choices and review method. |
| [Display matrix](Displays.csv) | Inspect the ten screen allocations, operating-system scales, exact CSS viewports and four comparison pairs. |
| [Source index](Sources.md) | Trace requests and directive clauses to requirement IDs. Review interpretations, guidance and OMG references. |
| [Verification plan](Verification.csv) | Select a procedure and its covered requirements. |
| [Verification model](model/99_InterfaceVerification.sysml) | Inspect typed verification cases, method metadata and explicit `verify` relationships. |
| [Validation record](Validation.md) | See the checks performed on the specification, their limits and tool version. |

## Prepare an article or review a figure

Run these commands from the checkout root. The guide works offline
once the specification image has been built.

```sh
./scripts/interface guide --list
./scripts/interface guide --topic computer-arithmetic --task compare
./scripts/interface guide --topic software-quality
./scripts/interface guide --article therac-25-software-quality --figure torque-snapshot
./scripts/interface guide --article binary-adders --section the-full-adder
./scripts/interface guide --article binary-adders --figure timing-diagram --theme dark
./scripts/interface guide --article verify-email-senders --feature prose --width wide
./scripts/interface guide --article plain-text-rfcs --figure port-fields
./scripts/interface guide --article plain-text-rfcs --medium print --full
./scripts/interface guide --practice P067
./scripts/interface guide --source D71
```

The timing query starts with a check a reader can run. It then lists
techniques for that trace, including P067 on the value at a transition.
Follow its links to the readings. Inspect the locator and limits of a
worked example before applying it. Use `--full` for the methods, IF
statements, conditions, IV procedures and readings. Use `--json` for the
complete structured report including matching panel IDs.

Use P086 for screen paragraphs and P102 to review a passage alongside
the evidence. Measure the space below the sticky masthead and inspect
both sides of a paired row, including the first lines after a figure.
Record the passage, viewport, state, dimensions and reason for keeping,
moving or splitting the material. A deliberate pause may help a reader
answer a question. For a prediction, follow P026 through the question,
evidence and worked check. Keep actual responses separate from a review
of the layout. For playback, P092 includes a check with only the static
reference material left in view.

The software quality proposal includes P109. The torque figure uses P105,
which asks the reader to check where both inputs came from before
judging the result. D78 gives the language assumptions for that exercise.
The deadline comparison has its own timing practice, P106. Use the same
article slug with `--figure deadline-test` to inspect it. Choose the
`sequence` family for named steps and `schedule` for task execution on a
time scale. Use `timing` for signal diagrams.

Use `--list` for the vocabulary. Repeat `--topic` to add subjects.
Repeat `--task` or `--feature` to select several tasks or representations.
Proposals default to prose for a tutorial and the task of understanding.
A family or kind selects a figure. An unclassified topic carries a review
warning and retains general guidance. A proposed article about adders
does not inherit the six obligations specific to `binary-adders`.

For existing work, choose a slug and optionally a fragment without its
leading hash. The article profile supplies subjects, forms and features.
Use `--section` to examine a teaching question, supporting object,
expected result and fallback. This retains the article’s editorial
context and selects only the figures in that section. Use `--figure`
to focus on the panel itself, including a figure in the opening passage.
Each [figure brief](Figures.csv) contributes its own subjects, kind,
family and tasks. The guide evaluates each panel separately before
combining the results. A timing panel cannot acquire a subject from a
different figure in the same article.

Screen review starts in the light theme with scripts enabled. Request
`--theme dark`, `--theme forced`, `--width narrow` or `--scripts off`
to inspect another condition. Print and projection use static proofs.
Select `--basis measurement` to include sampling advice for comparisons.
An omitted audience or width leaves that specialisation out.

### Compose a passage

Use the [worked MDX patterns](../.codex/editorial/compose-a-lesson.md).
Follow `IF-LAY-04` for the title, introduction and section questions.
Under a shared heading, put two short related passages in a
`.text-pair`. Use `.pair` for an explanation and its evidence. Keep
the same source order on narrow screens. Apply `IF-READ-02` to the
paragraphs and verify both positions of **Justify paragraphs**.

Check a figure twice under `IV-VIEW`. First measure the space reserved
by `data-span="column"` or `data-span="full"`. Then measure the complete
visible frame centred within that space, including its caption and
controls. Check the component preset, hard limit and any tighter
`--figure-limit`. At the smallest useful width check the alternative
arrangement or equivalent labelled view. P050 applies this inspection to
the figure’s reference and most demanding states.

For example, at 1920 × 900 with the standard 18px root and no reserved
scrollbar, two 726px tracks and a 36px gap give 1488px of available
width. A 1152px trace leaves 168px on each side. The explanation
below it resumes on the two 726px tracks. Verify this continuation
under `IV-LAY` and the timing example under `IV-SWQ`.

### Authority and evidence

The guide focuses attention. It cannot certify acceptance or waive any
condition of IF-BASE. Review IF-ADVICE separately and record why an
alternative serves the task. Practice entries describe editorial methods.
Their related IDs are cross-references, including related work outside
the current view. Their evidence links give examples and reasons to
investigate. A value of `project` identifies an editorial judgement.

The 84 readings cover 58 original entries, two separately cited extensions,
fourteen additional sources and ten entries on software quality and safety.
D59 distinguishes a later edition from D07. D60 distinguishes two
demonstrations from the book in D45.
The status applies to the cited material and edition. A verified passage
does not establish the effectiveness of its proposed application. D49
records a changed online resource. D61 states the scope of its abstract.
D75–D77 distinguish a historical reconstruction from regulatory records
and a later assessment. D78–D84 support the modern examples. D82 names
the clauses consulted in the 2018 standards and links to public summaries.
When evidence is incomplete use `partial` or `unverified`. A practice
cannot rely on an unverified reading.

### Extend the model

Keep each annotation in the layout of its neighbours. Use one quoted
string per field. Continuation lines fold to spaces in the guide. The
first related leaf is the SysML `about` target. Use space-separated IDs
and vocabulary terms. A selector such as `kind=live|trace scripts=on`
requires scripts and either kind of figure. A star selects all contexts.
The guide reads this limited convention directly from the three SysML
packages. The language processor checks the complete model.

Add a [section record](Sections.csv) for each teaching `h2`. Use the
current heading ID without a hash. Exclude the opening passage and
final reading list. Name the supporting object and include each
technical figure’s fragment with a hash, such as `#full-adder-trace`,
in the `object` column. The build checks these relationships against
the order of headings and figures in the published HTML.

For a new technical figure, add one line to the brief register. Match
the article slug, fragment and rendered kind. Give each figure, including
a still, a short label in the [example catalogue](../src/example-labels.ts).
Check that the same label appears in Examples with the panel’s visible
number, role and caption where present. Test the fragment from Search.
Compare the index with all registered figures and both additional mail
exercises. Retain the 52 destinations from release 18. Record the question,
reference state, action and expected observation (`claim`). For a
static panel the action can describe what to compare. Name the data
source, omissions, likely misreading and script-free alternative.
Use ` / ` to separate at least two rejected compositions and explain
why the chosen arrangement supports the inference.

Set `provenance` to `retrospective` for a later appraisal of an existing
design or `proposed` for a candidate under review. Neither label proves
that readers tested it. Keep measured results, editorial assessment
and reader observations separate. Review the choices in the
[private proofs](../docs/docker.md#inspect-the-figures). Review the model
and refresh the manifest as described below. Check that a clean checkout
can run both jobs without access to the cited works.

## Validate the specification

Run these commands from the repository root on Linux with Docker Engine
and GNU coreutils. They work independently of Astro and Node.js.

```sh
./spec/validate
./spec/validate --test
```

The first command verifies the [checksums](SHA256SUMS), audits the review
indexes and validates the model twice. The second exercises the validator
on valid and deliberately broken examples in temporary directories.
GitHub Actions runs both commands before deployment. Passing them leaves
the 25 site verification cases open. Each case requires its own evidence.

| Command | Use |
| --- | --- |
| `./spec/validate --integrity` | Check file contents and inventory. |
| `./spec/validate --audit` | Check the registers, source traces, verification links and display profiles. |
| `./spec/validate --language` | Run both language passes on `spec/model/`. |
| `./spec/validate spec/model` | Validate a directory recursively as one workspace. |
| `./spec/validate spec/model/00_DisplayConditions.sysml` | Check a standalone file. |
| `./spec/validate --refresh-checksums` | Replace the manifest after reviewing intentional changes. |

The first invocation builds a separate Java 21 and Python 3 image. It
downloads the [SysML v2 Pilot Implementation 2026-04][pilot] kernel archive
0.59.0 and verifies its SHA-256 digest before extraction. The image includes
the standard libraries. Validation runs without network access, using
read-only input mounts and a Java heap limit of 2400 MiB.

[pilot]: https://github.com/Systems-Modeling/SysML-v2-Pilot-Implementation/releases/tag/2026-04

The validator indexes all `.sysml` and `.kerml` files before resolving
references. Each extension selects its own grammar. A file passed on its
own can use the standard libraries. Pass the enclosing directory when it
also needs sibling packages. The second baseline pass joins the SysML files
in filename order and keeps KerML resources separate. Errors and warnings
fail validation. For failures in `Joined.sysml`, line numbers refer to the
combined source.

## Maintain the baseline

Open all 20 files in [model/](model/) together with the SysML 2.0 and
KerML 1.0 libraries. For sequential loading use ascending filenames.
Each file declares a distinct top-level package.

The SysML source is authoritative. The CSV files are review indexes.
When importing them into a spreadsheet, skip the two leading SPDX comment
lines and read the third line as the column names.

The visual requirements carry the 26 rule identifiers in `sourceRefs`.
[DesignGuidance](model/17_DesignGuidance.sysml) uses `DesignReference`
metadata to associate supporting references with the requirements they
explain. The cited tools and examples are optional.

Keep requirement IDs stable. Update the registers, source links and cases
together. The [audit](checks/audit.py) checks this baseline’s expected
counts. Review those expectations explicitly when revising the baseline.
Run the audit and language checks while editing. Review the diff, refresh
the checksums and rerun both commands above before submitting changes.

The [validation record](Validation.md) documents the original distribution.
The repository manifest covers the model, review indexes, documentation
and validator. It excludes itself, hidden files and Python bytecode caches.

## Package map

| Package | Contents | Leaf IDs |
| --- | --- | --- |
| [DisplayConditions](model/00_DisplayConditions.sysml) | Named display inputs and measurement types | Inputs |
| [InterfaceSystem](model/01_InterfaceSystem.sysml) | System, common requirement definition and observation attributes | Subject |
| [Publication](model/10_Publication.sysml) | Identity, sole authorship, profiles, editorial purpose and confidentiality | ID, ED |
| [Engineering](model/11_Engineering.sysml) | Astro, Pages, licence, SPDX, Git and review controls | PLT, SCM |
| [Presentation](model/12_Presentation.sysml) | Composition, palette, contrast and type roles | LAY, COL, CON, TYP |
| [ScientificGraphics](model/13_ScientificGraphics.sysml) | Data fidelity, ordering, colour scales and alternative encodings | FIG |
| [InclusiveAccess](model/14_InclusiveAccess.sysml) | WCAG, semantics, keyboard access, adaptation and alternatives | ACC |
| [DisplayRequirements](model/15_DisplayRequirements.sysml) | Full-width layout and physical text-size equality | VIEW, SIZE |
| [QualityReview](model/16_QualityReview.sysml) | Rendered inspections, accessibility test conditions and reporting | QA |
| [DesignGuidance](model/17_DesignGuidance.sysml) | Advisory practices and reference metadata | REC |
| [ShortArticles](model/18_ShortArticles.sysml) | Storage units and plain-text RFCs | CAP, RFC |
| [ComputingArticles](model/19_ComputingArticles.sysml) | Adders, number representation and programming data models | ADD, NUM, ABI |
| [SenderGuide](model/20_SenderGuide.sysml) | Sender verification, DNS, transport, reputation and registration | MAIL |
| [Pilot](model/21_Pilot.sysml) | Exposition, figure practice, reading and reproducibility | STORY, PLATE, READ, RUN |
| [Authoring](model/22_Authoring.sysml) | Editorial dimensions, profiles and applicability | V, A, F |
| [Reading](model/23_Reading.sysml) | Informative evidence by edition and locator | D01–D84 |
| [Workshop](model/24_Workshop.sysml) | 97 review techniques for writing, figures and reading surfaces | P001–P035, P041–P073, P081–P109 |
| [SoftwareQuality](model/25_SoftwareQuality.sysml) | Therac-25, concurrency, real-time control and release evidence | SWQ |
| [InterfaceBaseline](model/90_InterfaceBaseline.sysml) | Whole-system requirement assemblies | IF-BASE, IF-ADVICE |
| [InterfaceVerification](model/99_InterfaceVerification.sysml) | Twenty-five planned cases covering every leaf | IV-* |

## Read a requirement

For example, `IF-CON-01` is a short name identifying an individual
requirement. Its declared name is `allText`. The system-wide feature path is
`InterfaceBaseline::mandatory.contrast.allText`. It comes from directive rule
`C1`, requires a minimum ratio of 7:1 for every informative text size and is
addressed by `IV-CON`.

A group’s subject is the blog. Its nested requirements inherit the subject
binding according to SysML 2.0 clause 7.21.2. An explicit assignment binds
both root usages to the same `blog` part. The 175 mandatory and six advisory
leaf usages each have an ID, documentation, a source reference and at least
one required constraint. The group and root usages are excluded from the leaf
count.

Thirty-one leaves have formal expressions for values or measurements.
Qualitative checks use documented required constraints. Where a numeric
condition describes a test setup, the required behaviour must also be
inspected. No measured value is prefilled as a successful result. The
verification cases describe planned work and carry no preselected verdict.

## Interpret scaling

Across an unchanged physical display with matched browser settings, equal
physical type size means that the computed CSS font size multiplied by display
scale is equal for the corresponding text run. At 150%, 12 CSS pixels would
correspond to 18 CSS pixels at 100%. These are illustrative numbers. The model
sets no universal font size.

Compare each page and each applicable role separately. Do not use the ratio of
rounded viewport widths to infer scale. The reference widths of 1707 and 853
CSS pixels are deliberate. The 24-inch configurations have no specified 150%
partner. Full width concerns the page layout, while an individual prose column
can retain a comfortable measure. Intentional text enlargement and other
reader overrides take priority.
