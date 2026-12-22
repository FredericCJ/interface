<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Authoring with an agent

Start with [AGENTS.md](../AGENTS.md). If your tool does not read it
automatically, include it in the task along with the
[style guide](editorial/style-guide.md) and
[article checklist](editorial/article-checklist.md). These instructions
travel with the source. The same commands work without an agent.

## Before drafting

Tell the agent who the reader is, what question they should be able to
answer and which example they can inspect. Give it your evidence and
identify any details that still need verification.

> Plan a short article for a programmer encountering two’s complement for
> the first time. Follow one four-bit subtraction through the carry chain.
> Ask for a prediction before showing the result. Identify which claims
> need sources and which can be checked by enumerating inputs. Save the
> outline under `.codex/notes/` for my review.

Use [Docker](../docs/docker.md) from the checkout root. Choose a topic
for an outline or a published article and figure for a revision.

```sh
./scripts/interface guide --list
./scripts/interface guide --topic computer-arithmetic --task compare
./scripts/interface guide --article binary-adders --figure carry-chain
```

The [specification](../spec/README.md#prepare-an-article-or-review-a-figure)
explains how to interpret the requirements, editorial practices and
supporting sources. Record the applicable IDs and your evidence separately
from the article. Keep the author's decisions distinct from suggestions,
measurements and reader comments.

Use the [MDX examples](editorial/compose-a-lesson.md) to place the
explanation, figure and outcome in reading order. Ask the agent to check
the rendered lesson on a phone and a wide screen, including what a reader
can see before answering a question.

## What belongs in Git

Share reusable instructions in [AGENTS.md](../AGENTS.md) or Markdown
guides in [editorial/](editorial/). Keep unpublished work and private
review records under `.codex/notes/`. Create the directory when needed.
Every file in the article collection can reach the public site.

The rest of this directory is ignored by default. To share a new kind
of agent resource, add a narrow exception to [the ignore rules](../.gitignore)
and check it in a clean checkout. Keep credentials and machine-specific
configuration private. Inspect `git diff --cached` before committing.
