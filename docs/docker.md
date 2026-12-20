<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Preview and verify Interface with Docker

Run these commands from the checkout root on Linux with Bash, Git, GNU tar,
GNU coreutils, Docker Engine and Docker Compose v2 or newer. Docker supplies
Node 24, npm, Chromium and the separate SysML and KerML validator. The first
build needs network access to fetch the images, packages and modelling tools.

| Command | Result |
| --- | --- |
| `./scripts/interface dev` | Start Astro with live reload on port 4326. |
| `./scripts/interface smoke` | Test the live site in Chromium. |
| `./scripts/interface preview` | Serve the build on port 4325. |
| `./scripts/interface compare` | Baseline on 4324 and pilot on 4325. |
| `./scripts/interface guide --list` | List the [authoring contexts](../spec/README.md#prepare-an-article-or-review-a-figure). |
| `./scripts/interface proofs` | Build the site and make local figure review sheets. |
| `./scripts/interface spec` | Check the model and validator. |
| `./scripts/interface verify` | Check the site in Chromium. |
| `./scripts/interface test` | Run both GitHub Actions checks. |
| `./scripts/interface down` | Stop the local services. |

## Compare editions

Open the [baseline](http://127.0.0.1:4324/interface/) and
[current build](http://127.0.0.1:4325/interface/) after running `compare`.
The default baseline is your local `origin/main` reference. Choose any
available commit with `INTERFACE_BASELINE=HEAD~1 ./scripts/interface compare`.
The command prints the resolved commit. It leaves your checkout in place
and uses each edition’s own lockfile.

Docker serves the static files under the GitHub Pages base path
`/interface/` on the loopback interface. Startup checks the page routes,
assets, samples and RSS feed, then verifies the error page for a missing
URL. Run the command again to rebuild after changing the source.

For [live reload](http://127.0.0.1:4326/interface/), `dev` mounts
`src/`, `public/` and the Astro and TypeScript configuration read-only.
Restart `dev` after changing dependencies.

While `dev` is running, use `./scripts/interface smoke` for quick feedback.
It checks keyboard search, navigation, themes and RSS. At 320 CSS pixels
it reads a worked example without JavaScript and exercises a control with
JavaScript in each article. Add a case in [smoke.mjs](../scripts/smoke.mjs)
when adding a new article. Use `test` for the full checks before review.

## Inspect the figures

Run `./scripts/interface proofs` after staging any new files. Open the local
index printed by the command. Each run creates a fresh directory under
`.codex/notes/`, outside the deployment bundle. Open a panel with its
caption covered. Write down the first comparison you see. Reveal the
caption and the brief, then check whether the panel supports that reading.

Compare the two themes at 1920 × 900 and 1280 × 1260 CSS pixels. Check
the simulated colour vision views at 1920 px, then compare the initial
example with its script-free fallback at 320 px. Check the A4 document
for page breaks. Full images and PDFs show the captions. Exercise
controls separately in the running site.

The site tests match each section and figure brief to the generated
article, check word boundaries in captions and results, then probe
rendered text, circuit paths, timing and field widths in Chromium.
Record an editorial assessment of legibility and explanation separately
from the measurements.

## Verify a change

The site build reads the current working copies of tracked files. Stage
new source files before running `test`, `preview` or `compare`. The runner
gets a snapshot and the file list for the licence check. Your repository
metadata, private notes, local dependencies and existing build output stay
outside the image and the test container.

The [Pages workflow](../.github/workflows/pages.yml) runs `spec` and
`verify` independently. The [specification validator](../spec/README.md)
uses its own isolated Docker image. The site runner installs locked
dependencies with `npm ci` when building its image. It runs
`npm run verify` and `npm run test:viewports` without external networking.
These checks cover the build, Node tests, display matrix, interactive
examples and fallbacks.

Only a successful site verification exports its exact static files to
`dist/verified/`. The deployment job requires both checks to succeed
on `main`. Local checks and pull requests never deploy. Preview builds
occupy separate directories under `dist/`. Generated files stay out of Git.
