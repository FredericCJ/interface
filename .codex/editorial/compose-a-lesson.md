<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Compose a lesson in MDX

Choose the question first. What must the reader see to answer it? Place
that evidence beside the first sentence that needs it. Read the group
from left to right, then down. The same source order carries the argument
on a phone, on paper and through keyboard navigation.

The snippets below use real components. Put the imports you need just
after the article frontmatter. Use a component with a fixed ID only once
per page. When adapting an example, check the [figure brief][briefs] and
register its ID and short name in [Examples][labels]. The caption, role
and number come from the rendered figure.

```mdx
import TorquePath from '../components/quality/TorquePath.astro';
import OneBit from '../components/adders/OneBit.astro';
import Deadline from '../components/quality/Deadline.astro';
import FigureLabel from '../components/FigureLabel.astro';
```

For instance, the counter below needs an entry under your article slug
in [Examples][labels]. The first string is the short label. Any extra
strings are search aliases.

```ts
'counter-output': ['Two-bit counter', 'Counter wraparound'],
```

## Explain alongside the evidence

Put the shared heading above the pair. Give `.explain` one partner.
Use the figure directly or wrap a table, formula or excerpt in `.exhibit`.

```mdx
## Which command reaches the motor unchanged?

<div class="pair">
<div class="explain">

I ask for +80 N·m in command A. The controller limits that command
to 20 N·m in either direction. Follow the dot to the output axis.

Now read command B. I raised the limit to 80 N·m. Why does the
controller pass the request through unchanged this time?

</div>
<TorquePath />
</div>
```

## Let the reader inspect first

For a prediction, give the reader the question, the evidence and a way
to check the answer. Keep the solution out of the starting state and the
next paragraph. A native disclosure works without JavaScript.

```mdx
Which pair of inputs rules out OR for the sum bit?

<div class="inspect-first">
<OneBit />
<div class="explain">
<details>
<summary>Check the sum</summary>

With both inputs high I get a carry of one and a sum bit of zero.
OR would give me a sum bit of one.

</details>
</div>
</div>
```

## Run a full experiment and resume the explanation

Put a wide experiment on its own row outside any pair. This worked
schedule opens at 9 ms. The printed intervals let readers reconstruct
the state at 2 ms without the slider.

```mdx
Which task gets the processor when M arrives at 2 ms?

<Deadline data-span="full" />
```

Give the result and its interpretation one short block each. Use the
same pattern for consecutive prose elsewhere, including the opening
(`P102`). A blank line separates two Markdown paragraphs. For several
paragraphs on either side, use a `div` for that block.

```mdx
### How much time did H need?

<div class="text-pair">

With the plain mutex, M interrupts L. H has been waiting since
1 ms. L releases the mutex at 7 ms and H finishes at 9 ms.

I count 8 ms from arrival to completion. Only 2 ms of that was
processor time for H. The deadline was at 6 ms, so H is 3 ms late.

</div>
```

Start the next heading below both blocks. Split a long group if a reader
would have to scroll back to find the start of its partner. Document an
isolated transition, deliberate pause, protected answer or source list
in the review notes. Reserve `.reading-only` for a complete reflection.

## Keep an excerpt compact

This fragment inside a C function extracts the carry from a three-bit
addition. The optional `--figure-limit` reduces the maximum for this
instance. Preserve blank lines around the code fence so MDX can build
the listing and highlight the requested line.

````mdx
<div class="exhibit" data-span="column" style="--figure-limit: 26rem">

```c focus=2
unsigned sum = 7u + 1u;
unsigned carry = sum >> 3;
```

</div>
````

## Include a responsive embed

Give the frame a title and a useful text alternative outside the embedded
document. This self-contained sample needs no external service. Keep the
alternative readable even when the frame cannot load.

```mdx
<figure id="counter-output" data-figure="static" data-span="full"
  style="--figure-limit: 24rem">
  <figcaption><FigureLabel /> Two-bit counter at rollover</figcaption>
  <iframe title="Four successive readings of the counter" sandbox=""
    srcdoc={'<meta name="color-scheme" content="light dark">' +
      '<p lang="en"><code>10 → 11 → 00 → 01</code></p>'} />
  <p>The counter advances from two to three, wraps to zero,
    then reaches one.</p>
</figure>
```

## Choose and verify the width

The **slot** is the space the page allocates. The **frame** is the whole
visible figure, including its border, caption, key, controls and result.

- `column` occupies one track. It is the default inside a pair and for
  standalone listings, quotations and display equations.
- `full` occupies both tracks and the gap. It is the default for standalone
  figures and worksheets. Choose a span explicitly for other media.
- At less than 64rem of available body width the two spans share the same
  reading column. Measure after deducting gutters and any Contents rail.

Keep the preset maximum (`--figure-max`), hard limit
(`--figure-hard-max`) and responsive variants with the reusable component.
Use positive lengths in `rem` or `px` for limits.
Record the smallest width at which the reader can still do the task.
Below that width, stack the controls, split the view or supply the same
values with explicit labels. Keep the original text size and hit areas.
Describe the initial state, reading order and script-free and printed
alternatives in the figure brief.

For `IF-VIEW-01`, `IF-VIEW-02` and `IV-VIEW`, check the slot and frame
independently. The frame takes the smallest of the slot, preset, hard
limit, any tighter instance limit and the intrinsic width of artwork that
cannot be enlarged (`--figure-intrinsic`). Correct an override flagged
for exceeding a hard limit. Check that the centre of the frame matches
the centre of its slot within one CSS pixel. At the standard 1920px desktop
width, for example, a 1152px schedule in a 1488px slot leaves 168px on
each side. The next pair still has two 726px columns and a 36px gap.

Check that both first lines start within one CSS pixel of each other.
Read through the next heading. In the `IV-LAY coverage` output from
`./scripts/interface test`, inspect sections with a large `longestGap`.
`emptyScroll` counts only the part of each unsupported gap that exceeds
the viewport below the masthead. A shorter gap can still separate a
claim from its evidence. Use the figures themselves to judge that.

Screen paragraphs are justified with a natural last line (`P086`).
On a phone, read with and without automatic
hyphenation. Look for gaps between words and protect technical tokens.
Clear **Justify paragraphs** in the footer and revisit the page. The
choice applies site-wide and should leave the figure in the same
horizontal position. Finish with the [article checklist](article-checklist.md).

[briefs]: ../../spec/Figures.csv
[labels]: ../../src/example-labels.ts
