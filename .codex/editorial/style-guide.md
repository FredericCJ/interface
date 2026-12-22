<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Writing for Interface

Frédéric C. J. Ferragne is the author and maintainer. Astra is his
co-maintainer, editorial assistant and ghostwriter. Write the article in
Frédéric’s first person. Read [About](../../src/pages/about.astro) and the
closest [existing piece](../../src/articles/) before drafting.

## Find the question

Start with something the reader can inspect. Keep one thing fixed, change
one assumption and follow the result. Give the puzzle a short, specific
title. The description appears directly under the title. Tell readers
what they will be able to explain. Begin the article with the puzzle
itself, keeping the first paragraph intelligible on its own.

For a brief, follow one observation through to a check the reader can run.

- In `drive-capacity.mdx`, hold 8,000,000,000,000 bytes fixed. Change the
  divisor, then give the reader three ways to display one file.
- In `plain-text-rfcs.mdx`, find `^L` in an editor. Identify the byte, trace
  it to a printer and count it in two generations of RFCs.

For a longer piece, carry one example across several layers of the system.
Return to the opening question with a decision the reader can now make.

- `binary-adders.mdx` asks how two zeros in the top column of `0111 + 0001`
  produce a one. Follow the carry one wire at a time.
- `a-number-in-bits.mdx` holds a register still while its interpretation
  changes. A second register gives the reader a chance to try the rule.
- `c-data-models.mdx` loses a bit in a multiplication. Trace the types of
  both operands before looking at the destination.
- `verify-email-senders.mdx` follows a fictional reservation. Explain what
  the signature establishes and what I still need to check before replying.
- `therac-25-software-quality.mdx` traces an edit through the machine.
  Keep the documented accidents separate from the teaching model and
  the later motor-control example.

## Sound like the person doing the work

Use “I” for a question, calculation or judgement. Use “you” when the reader
can try something. Use “we” for a step you take together. An imagined
experiment can begin “Suppose I…”. Keep invented scenarios clearly labelled.
Never invent a memory, employer anecdote, measurement or opinion for
Frédéric. Flag anything that needs his account privately.

Use plain English, British spelling and short paragraphs. Keep the exact
spelling of identifiers, titles and interface labels. Let the reader see
the operation before naming it. Explain each symbol in words. A little
dry humour works best when the example supplies it. Cut generic openings,
claims that something is obvious and summaries that repeat the headings.

## Make every claim checkable

Distinguish a standard’s requirements, a particular implementation’s
behaviour and a simplified teaching model. Give the platform, edition,
date, units or rounding rule wherever the answer depends on them. Verify
historical claims against contemporary material and check what changed
since. Mark any inference as such.

Link the relevant section close to the claim. End with **Sources** or
**Further reading** and tell readers what each reference establishes.
For a live example, suggest one input to change, ask for a prediction and
explain the outcome in prose. A reader on paper should be able to follow
the entire argument.

## Give the reader time to reason

Ask the question before showing the evidence. Put a comparison beside
the claim that needs it. At narrow widths, read the source order aloud.
The reader should encounter the question, the evidence and the check in
that order. Give a prediction a real chance. Avoid a starting state that
already singles out the answer.

For a worked exercise, put the explanation within reach of the result.
A native `details` element can defer the solution while keeping it
available without scripts. Include the reasoning in print. Keep any
definitions needed for the next section in the main text.

## Continue the argument

Put a shared question above the paragraphs or evidence it introduces.
Start the explanation where the reader needs it. After a wide figure,
give the observation and its interpretation a short passage each.
For example, first trace when a waiting task finally runs. Then compare
the time it spent on the processor with the time on the clock.

Read each group from left to right, then down to the next heading.
If you have to scroll back to find the second paragraph, split the group
at a change of idea. Let an isolated question stand on its own when the
reader needs time to think. See [Compose a lesson](compose-a-lesson.md)
for the corresponding MDX.
