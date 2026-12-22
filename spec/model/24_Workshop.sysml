// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Workshop {
    private import Authoring::*;

    metadata <P001> entryP001 : Practice
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> heading = "Decide what would settle the question";
        :>> selector = "feature=prose form=brief|tutorial|history";
        :>> technique = "Before drafting, write down what the reader can
            inspect, what seems puzzling and which observation would resolve it.
            For the drive label, ask whether both unrounded quotients recover
            the same byte count. Check the displayed rounding separately.
            List the evidence, assumptions, terms and unanswered questions
            beside the steps that need them.";
        :>> rationale = "A test chosen after seeing the result can hide a
            competing explanation.";
        :>> inspection = "Try to describe a result that would change the answer.
            Reconsider any section that contributes neither a necessary step nor
            a way to check it.";
        :>> related = "IF-STORY-01 IF-STORY-04 IF-ED-07";
        :>> evidence = "D53";
    }

    metadata <P002> entryP002 : Practice
        about InterfaceBaseline::mandatory::editorialScope::technicalReading {
        :>> heading = "Make each point of entry useful";
        :>> selector = "feature=prose|navigation
            form=home|index|brief|tutorial|history";
        :>> technique = "Let the title name the puzzle or mechanism. Give the
            listing a concrete outcome a reader can expect, such as learning why
            an editor displays two characters for one byte. Introduce the
            problem afresh in the opening paragraph, with enough context to
            recognise the object under discussion.";
        :>> rationale = "Feed readers, search results and narrow layouts can
            present different combinations of title, description and opening.";
        :>> inspection = "Read the description alone. Hide it and read the first
            paragraph. Verify that both promise something the article actually
            delivers.";
        :>> related = "IF-ED-07 IF-QA-08";
        :>> evidence = "D56";
    }

    metadata <P003> entryP003 : Practice
        about InterfaceBaseline::mandatory::editorialScope::shortArticles {
        :>> heading = "End a brief with a reproducible check";
        :>> selector = "feature=prose form=brief";
        :>> technique = "Start with one surprising observation. Change a single
            condition while holding the object fixed. For a storage brief, keep
            one file and request its length in bytes, decimal units and binary
            units. Give the expected readings and explain any rounding in the
            display.";
        :>> rationale = "A second example earns its place when it tests whether
            the explanation transfers beyond the opening case.";
        :>> inspection = "Repeat the check from the published instructions
            alone. Remove any detour whose absence leaves both the answer and
            the check intact.";
        :>> related = "IF-ED-05 IF-STORY-01 IF-STORY-04";
        :>> evidence = "D69";
    }

    metadata <P004> entryP004 : Practice
        about InterfaceBaseline::mandatory::editorialScope::inDepthArticles {
        :>> heading = "Follow the same object across layers";
        :>> selector = "feature=prose form=tutorial";
        :>> technique = "Choose a value, message or operation that survives the
            whole explanation. Follow a multiplication from the declarations to
            the operand types, through evaluation and finally into the receiving
            object. At each transition name what changes, what survives and
            which layer sets the rule.";
        :>> rationale = "Replacing the operands when introducing a new layer
            gives the reader two possible causes for a changed result.";
        :>> inspection = "Trace the initial case through every section. Mark any
            unexplained substitution. Introduce a contrasting case only after
            establishing the original result.";
        :>> related = "IF-ED-06 IF-STORY-01 IF-STORY-04";
        :>> evidence = "D24 D73";
    }

    metadata <P005> entryP005 : Practice
        about InterfaceBaseline::mandatory::editorialScope::historicalFocus {
        :>> heading = "Date the evidence for a convention";
        :>> selector = "topic=internet-history|storage";
        :>> technique = "Put a dated instruction beside the artefact that
            survives and describe their differences. For a plain-text RFC,
            separate what the formatting instructions prescribed from the line
            endings in the downloaded copy. Cite contemporary evidence for the
            purpose of a convention and identify subsequent changes in status or
            format.";
        :>> rationale = "A later export can preserve the visible page and change
            the byte sequence.";
        :>> inspection = "Check publication dates, edition, corrections,
            retrieval format and byte counts. Limit claims about priority to the
            sources examined. Mark explanations of motive as inferences unless
            documented.";
        :>> related = "IF-ED-03 IF-STORY-04";
        :>> evidence = "D69 D70 D55";
    }

    metadata <P006> entryP006 : Practice
        about InterfaceBaseline::mandatory::identity::byline {
        :>> heading = "Let the author do the reasoning";
        :>> selector = "feature=prose form=brief|tutorial|history";
        :>> technique = "Write in Frédéric’s first person when choosing a test,
            doing arithmetic or weighing evidence. Invite the reader to try a
            particular change. Use the component’s name when it performs the
            action. Introduce an imagined experiment explicitly and preserve the
            distinction between a proposed check and one actually performed.";
        :>> rationale = "An invented recollection or unrecorded measurement
            makes a teaching example sound like personal testimony.";
        :>> inspection = "Check every autobiographical statement against the
            author’s account. Refer unresolved personal details to Frédéric
            privately. Confirm that the byline and stated opinions remain his.";
        :>> related = "IF-ID-02 IF-ID-03 IF-STORY-02 IF-STORY-04";
        :>> evidence = "project";
    }

    metadata <P007> entryP007 : Practice
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> heading = "Give each operation a precise verb";
        :>> selector = "feature=prose";
        :>> technique = "Name the actor and the operation. A compiler selects an
            instruction. A register holds a value. Use a passive construction
            when the affected object deserves attention. Split a long sentence
            at the condition, cause or consequence and retain that relation in
            words. Keep qualifications beside the affected statement.";
        :>> rationale = "A chain of nouns or an ambiguous pronoun can leave the
            order of two operations undecidable.";
        :>> inspection = "Replace each uncertain pronoun with its intended
            referent. Check the tense, idiom, compound spelling and punctuation
            aloud, preserving exact identifiers and established technical
            terms.";
        :>> related = "IF-STORY-02 IF-STORY-04";
        :>> evidence = "D49";
    }

    metadata <P008> entryP008 : Practice
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> heading = "Put the result where the reader needs it";
        :>> selector = "feature=prose";
        :>> technique = "Give each paragraph one job. Establish its point early,
            develop the reason and end with the consequence needed next. Use
            headings in sentence case that identify the question or the
            operation. Move an optional historical aside beyond the step it
            interrupts. Keep an essential premise in the main sequence.";
        :>> rationale = "An isolated sentence can introduce a calculation. A
            succession of isolated sentences leaves the reader to reconstruct
            their connections.";
        :>> inspection = "Read only the outline, then each paragraph’s opening.
            Cut repeated announcements, empty transitions and conclusions that
            merely recite the headings.";
        :>> related = "IF-STORY-02 IF-ED-07 IF-ACC-02";
        :>> evidence = "project";
    }

    metadata <P009> entryP009 : Practice
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> heading = "Start with the operation a newcomer can see";
        :>> selector = "audience=newcomer";
        :>> technique = "Begin with a concrete action, give the relation its
            precise name, then use it again. Pair two ones in one column and put
            a one in the next column. Identify the bit passed along as the
            carry. Ask what would happen with just one high input.";
        :>> rationale = "A familiar action gives a reader a way to test a new
            definition. An analogy loses that value when its limits are left
            implicit.";
        :>> inspection = "Hide the glossary and follow the first occurrence of
            each technical term. Check that the example also distinguishes a
            nearby non-example.";
        :>> related = "IF-STORY-02 IF-ED-07";
        :>> evidence = "D16";
    }

    metadata <P010> entryP010 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Give a practitioner a way to reproduce the result";
        :>> selector = "audience=practitioner";
        :>> technique = "Record the smallest set of conditions that determines
            the output. For a command-line demonstration give the tool and
            release, locale, input bytes, relevant options and expected field.
            Explain how to distinguish a difference in formatting from a change
            in the value itself.";
        :>> rationale = "The same command name can designate programs with
            different defaults. A versioned example helps a practitioner
            interpret a discrepancy.";
        :>> inspection = "Repeat the check in a clean environment. Record any
            missing prerequisite. Compare tokens whose spelling or spacing
            affects the meaning.";
        :>> related = "IF-STORY-04 IF-ED-07";
        :>> evidence = "project";
    }

    metadata <P011> entryP011 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Expose the premise a specialist can challenge";
        :>> selector = "audience=specialist";
        :>> technique = "Identify the narrowest premise on which the interesting
            conclusion depends. State the formal domain, supply a clause or
            derivation and show what happens at the edge. For an integer
            operation, specify the operand widths, conversion rule and point at
            which a result leaves the representable range.";
        :>> rationale = "A familiar shorthand can conceal a dependence on the
            implementation that matters to a specialist.";
        :>> inspection = "Change one premise while keeping the inputs fixed.
            Find the first step that would have to change and verify that the
            text identifies it.";
        :>> related = "IF-STORY-04 IF-ED-06";
        :>> evidence = "D73 D48";
    }

    metadata <P012> entryP012 : Practice
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> heading = "Make one term point to one event";
        :>> selector = "feature=prose|table|equation";
        :>> technique = "Expand unfamiliar abbreviations and define symbols when
            first needed in the body, even if a summary used them. Define timing
            intervals by observable start and end events. If two sources name
            the same event differently, state the correspondence once and use a
            consistent local name.";
        :>> rationale = "A term such as completion can mean either the last
            input change or the moment an output becomes stable.";
        :>> inspection = "Check definitions against the cited source and visible
            labels. Link repeated terms to a single definition where helpful.
            Remove unused glossary entries and stale aliases.";
        :>> related = "IF-STORY-02 IF-STORY-04 IF-ACC-03";
        :>> evidence = "D49 D50";
    }

    metadata <P013> entryP013 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Check the authority behind each statement";
        :>> selector = "feature=prose";
        :>> technique = "Link an external claim to the exact clause, figure or
            passage that supports it. Name the author or issuing body in the
            sentence when attribution matters. Check the release and errata.
            Explain where successive sources agree, extend an earlier result or
            use different assumptions.";
        :>> rationale = "A manual can describe one implementation without
            establishing a language rule. Silence in that manual leaves the
            wider question open.";
        :>> inspection = "Open each reference as a reader. Check scope and
            wording, resolve conflicting editions and replace inaccessible
            support with public evidence or narrow the claim.";
        :>> related = "IF-STORY-04 IF-ACC-03";
        :>> evidence = "D48 D55";
    }

    metadata <P014> entryP014 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "State assumptions as they take effect";
        :>> selector = "task=understand|predict";
        :>> technique = "Introduce a simplification immediately before using it.
            Before tracing a ripple carry, say which gate delays the teaching
            model assigns, what delay the wires contribute and which inputs have
            settled. Restore a relaxed assumption explicitly when moving from
            the model to hardware.";
        :>> rationale = "A timing trace can show the consequence of the chosen
            delays. A claim about a particular chip needs evidence for that chip
            and its operating conditions.";
        :>> inspection = "Read each numerical result with the adjacent
            sentences. Verify that the reader can recover the configuration and
            the source of each assumption.";
        :>> related = "IF-STORY-04 IF-PLATE-06";
        :>> evidence = "D71 D32";
    }

    metadata <P015> entryP015 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Keep a record for consequential claims";
        :>> selector = "feature=prose form=tutorial|history";
        :>> technique = "For each result that the argument relies on, record the
            claim, relevant conditions, evidence location, a possible disproof
            and the outcome in the editorial notes. In prose identify how the
            result was obtained. Distinguish a definition, a calculation, a
            prediction, a recorded observation and the interpretation drawn from
            it.";
        :>> rationale = "A planned experiment or a fictional record can acquire
            the authority of a measurement as successive drafts shorten the
            explanation.";
        :>> inspection = "Trace the closing answer back through the body to the
            evidence. Resolve any unsupported step or state the remaining
            uncertainty plainly.";
        :>> related = "IF-STORY-04 IF-RUN-04";
        :>> evidence = "project";
    }

    metadata <P016> entryP016 : Practice
        about InterfaceBaseline::mandatory::figurePractice::canonicalData {
        :>> heading = "Try to make the check fail";
        :>> selector = "task=predict|diagnose";
        :>> technique = "Write the expected outcome before running the example.
            Derive it independently of the code that supplies the display. For a
            one-bit adder, enumerate all input combinations and compare each
            output pair with integer addition. Test a deliberately incorrect
            expected bit and confirm the comparison detects it.";
        :>> rationale = "Two views computed by the same helper can agree on the
            same mistake.";
        :>> inspection = "Record the test inputs, independent calculation and
            observed discrepancy for the deliberately wrong case. Keep the
            intact example and verify the original expectation again.";
        :>> related = "IF-PLATE-06 IF-STORY-04 IF-RUN-04";
        :>> evidence = "D44 D16";
    }

    metadata <P017> entryP017 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Identify what was sampled";
        :>> selector = "basis=measurement task=compare|diagnose";
        :>> technique = "Name the statistic, population, observation window and
            independent unit. When timing requests, report how many runs
            produced how many requests and whether a shared cache or environment
            links the observations. Give the observed difference, uncertainty
            and conditions under which the comparison applies.";
        :>> rationale = "Pooling dependent observations can make a small study
            appear decisive. A test that fails to detect a difference still
            leaves a range of effects possible.";
        :>> inspection = "Recompute the statistic using the stated grouping.
            Check for changed denominators, selective omissions and causal
            language unsupported by the design.";
        :>> related = "IF-STORY-04 IF-RUN-04";
        :>> evidence = "project";
    }

    metadata <P018> entryP018 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Show how a bound is obtained";
        :>> selector = "topic=digital-logic|algorithms|embedded-systems";
        :>> technique = "Name the admissible inputs, identify the contributions
            and show how they combine. Trace each dependency and explain which
            delays overlap or add. For a claimed maximum, exhibit an input that
            reaches it and justify why none can exceed it. State the consequence
            for the reader’s case.";
        :>> rationale = "The largest value in a trace describes that trace. A
            conservative upper bound can remain useful even when no input
            attains it.";
        :>> inspection = "Test equality and boundary cases. Verify the proof or
            exhaustive coverage for the stated domain before using an
            unconditional claim.";
        :>> related = "IF-STORY-04 IF-PLATE-06";
        :>> evidence = "D71 D51";
    }

    metadata <P019> entryP019 : Practice
        about InterfaceBaseline::mandatory::figurePractice::canonicalData {
        :>> heading = "Round once at the point of display";
        :>> selector =
            "topic=computer-arithmetic|storage|mathematics|machine-learning
            task=compare|predict";
        :>> technique = "Keep the underlying operands and calculation together.
            Compute the result at full available precision, then round for the
            stated purpose. Doubling 7.28 TiB gives 14.56 TiB. Converting 16
            trillion bytes directly gives about 14.55 TiB to two decimal places.
            Explain the difference when it affects the conclusion.";
        :>> rationale = "Rounding an intermediate value changes later
            arithmetic. For measurements the uncertainty also limits the useful
            digits.";
        :>> inspection = "Recompute from the original inputs. Check totals,
            margins and displayed operands against their source, including ties
            and the final digit.";
        :>> related = "IF-PLATE-06 IF-STORY-04";
        :>> evidence = "D47";
    }

    metadata <P020> entryP020 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Name the reference for every improvement";
        :>> selector = "basis=measurement|benchmark task=compare";
        :>> technique = "State the criterion and the reference case before
            giving a relative change. A duration falling from 10 ms to 8 ms
            decreases by 20 percent. Returning from 8 ms to 10 ms increases it
            by 25 percent. Identify which share of the workload benefits and how
            that affects total elapsed time.";
        :>> rationale = "Changing the denominator changes the percentage. A
            claim such as faster may also confuse elapsed time with
            throughput.";
        :>> inspection = "Reverse the comparison, recompute from the original
            observations and check that the sign, reference and units in the
            conclusion still match the question.";
        :>> related = "IF-STORY-04 IF-PLATE-06";
        :>> evidence = "D23";
    }

    metadata <P021> entryP021 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Keep units attached to their quantities";
        :>> selector = "feature=table|equation";
        :>> technique = "Declare the unit, scale and convention at the first
            quantity and in each independently read heading. Preserve
            capitalisation in symbols such as MB and Mb. Use consistent digit
            grouping in prose. Retain the exact spelling of literals, diagnostic
            output and units quoted from a display, then explain
            discrepancies.";
        :>> rationale = "An unexplained change of case, divisor or grouping can
            shift the result by orders of magnitude.";
        :>> inspection = "Check each conversion dimensionally. Inspect the
            narrow and printed forms for separated signs, prefixes or unit
            symbols. Keep code and copied values byte-accurate.";
        :>> related = "IF-STORY-04 IF-READ-03 IF-ACC-08";
        :>> evidence = "D69";
    }

    metadata <P022> entryP022 : Practice
        about InterfaceBaseline::mandatory::exposition::authorVoice {
        :>> heading = "Distinguish an encoding from its meaning";
        :>> selector =
            "topic=computer-arithmetic|computer-systems|digital-logic|embedded-systems";
        :>> technique = "Before describing the mechanism, list the parameters it
            reads, their allowed values and the decoding rule. For a binary
            floating-point exponent, show the stored field, explain the bias and
            distinguish the reserved field patterns before applying the rule for
            normal numbers.";
        :>> rationale = "Applying an otherwise correct formula to a reserved
            pattern can produce a plausible finite answer with the wrong
            meaning.";
        :>> inspection = "Work one ordinary case and the boundary patterns on
            both sides of the rule. Check that the controls, labels and prose
            distinguish raw bits from the decoded value.";
        :>> related = "IF-STORY-02 IF-STORY-04 IF-PLATE-06";
        :>> evidence = "D27 D72";
    }

    metadata <P023> entryP023 : Practice
        about InterfaceBaseline::mandatory::typography::mathTypesetting {
        :>> heading = "Give an equation a job in the argument";
        :>> selector = "feature=equation";
        :>> technique = "Say which quantity the equation determines. Define the
            symbols, domain and units, then explain the step that introduces
            each factor. In A + B = S + 2C the carry C has twice the weight of
            the sum bit S. Substituting two ones immediately tests that
            factor.";
        :>> rationale = "A mechanically correct expression can still leave the
            reader guessing why a term belongs there.";
        :>> inspection = "Read the rendered expression aloud. Check grouping,
            scripts, denominators and annotation against the intended
            mathematics. Evaluate a boundary case and explain any excluded
            input.";
        :>> related = "IF-TYP-05 IF-READ-03 IF-STORY-02 IF-STORY-04";
        :>> evidence = "D16";
    }

    metadata <P024> entryP024 : Practice
        about InterfaceBaseline::mandatory::typography::codeFace {
        :>> heading = "Make the highlighted line earn its emphasis";
        :>> selector = "feature=listing";
        :>> technique = "Identify the language, input and expected effect before
            the listing. Explain why the highlighted line changes the outcome.
            For a product assigned to a wider object, identify where the
            operands acquire their type. Distinguish a complete program from a
            fragment, a command from its output and simulated output from a
            captured run.";
        :>> rationale = "A line number guides inspection only while it still
            points to the operation the paragraph describes.";
        :>> inspection = "Copy the built listing. Check whitespace, line
            references and focus ranges. Exercise runnable examples in the
            stated environment or label untested instructions.";
        :>> related = "IF-TYP-03 IF-READ-03 IF-STORY-04";
        :>> evidence = "D36";
    }

    metadata <P025> entryP025 : Practice
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> heading = "Tell the reader where to begin looking";
        :>> selector = "feature=figure";
        :>> technique = "Before a technical figure, identify the mark to inspect
            and the relation to follow. For a timing trace, ask which output
            changes last. Let the caption identify the inputs, convention and
            result the figure records. Explain in the surrounding prose why the
            order matters.";
        :>> rationale = "Repeating the title in a caption leaves a reader who
            arrives through a fragment link without the conditions of the
            example.";
        :>> inspection = "Read the caption independently. Trace the stated
            relation in the marks and in the text alternative, checking each
            value and symbol against the prose.";
        :>> related = "IF-PLATE-01 IF-PLATE-06 IF-ACC-10 IF-ACC-11";
        :>> evidence = "D02 D46";
    }

    metadata <P026> entryP026 : Practice
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> heading = "Let the reader predict before revealing the answer";
        :>> selector = "kind=static|live|trace|exercise";
        :>> technique = "State the initial condition. Ask the reader to trace
            a boundary in a still or try one change in an experiment. Choose a
            starting case that leaves the question open. Place the evidence
            before the worked answer and explain why a plausible alternative
            fails. A native disclosure can keep that check close to the task.";
        :>> rationale = "Inviting a reader to move a control without a question
            gives little guidance about what to observe.";
        :>> inspection = "Read the caption, text alternative and nearby prose
            in order. Check for an early answer. Verify that paper and browser
            readers can reach the full reasoning without guessing correctly.
            Record reader responses separately from this inspection.";
        :>> related = "IF-STORY-03 IF-PLATE-06 IF-QA-09";
        :>> evidence = "D45 D58";
    }

    metadata <P027> entryP027 : Practice
        about InterfaceBaseline::mandatory::accessibleUse::semantics {
        :>> heading = "Explain the decisive row in a comparison";
        :>> selector = "feature=table";
        :>> technique = "Choose the criteria before filling the cells. Put
            alternatives in a common order and give the evidence for each value.
            After the table, identify the first difference that changes the
            answer. For two 64-bit targets, the width of long can settle the
            question even when the pointer widths agree.";
        :>> rationale = "A table supports lookup. The prose tells the reader
            which difference has consequences and under what assumptions.";
        :>> inspection = "Compare like units, encodings and configurations.
            Check the cited row in the stacked reading order. Distinguish
            unknown, inapplicable and zero values.";
        :>> related = "IF-ACC-02 IF-STORY-04 IF-PLATE-03";
        :>> evidence = "D20 D73";
    }

    metadata <P028> entryP028 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Explain what an observation cannot decide";
        :>> selector = "task=diagnose";
        :>> technique = "List the explanations consistent with the observation.
            Identify what additional evidence would distinguish them and what
            action is reasonable meanwhile. In a sender example, separate the
            displayed author and suggested reply address from a judgement about
            whether a request is genuine. State any unresolved condition beside
            the proposed action.";
        :>> rationale = "Silence from one source can leave several explanations
            open. A reader needs to know the cost of acting on the wrong one.";
        :>> inspection = "Try an alternative scenario that produces the same
            observation. Verify that the recommendation states who could resolve
            the uncertainty and how.";
        :>> related = "IF-STORY-04 IF-ED-07";
        :>> evidence = "D74 D53";
    }

    metadata <P029> entryP029 : Practice
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> heading = "Answer the opening question in its own terms";
        :>> selector = "feature=prose form=brief|tutorial|history";
        :>> technique = "Return to the original object and the question the
            reader could test. Give the result under its stated conditions,
            explain the inference and separate any suggested next action. If one
            step remains uncertain, identify the observation that could settle
            it. Reserve numbered instructions for actions whose order matters.";
        :>> rationale = "Readers can agree with an observation and still dispute
            an inference or choose a different course.";
        :>> inspection = "Compare the opening and ending side by side. Locate
            the supporting passage for each closing claim. Remove new results
            and repeated section summaries.";
        :>> related = "IF-STORY-01 IF-STORY-04";
        :>> evidence = "project";
    }

    metadata <P030> entryP030 : Practice
        about InterfaceBaseline::mandatory::accessibleUse::linkPurpose {
        :>> heading = "Give references stable destinations";
        :>> selector = "feature=prose|navigation";
        :>> technique = "Name the relevant subject or action in each link.
            Prefer a section title, public identifier or stable figure address
            over a location that changes with pagination. Preserve old fragments
            when revising headings. Give further reading a purpose by saying
            which remaining question each source helps answer.";
        :>> rationale = "A reference to a position on the page becomes ambiguous
            when the reading order changes or the article is printed.";
        :>> inspection = "Read link names separately, then follow them from the
            built page. Check deep links, edition locators, range endpoints and
            the printed identification of sources.";
        :>> related = "IF-ACC-03 IF-READ-05 IF-STORY-04";
        :>> evidence = "D57";
    }

    metadata <P031> entryP031 : Practice
        about InterfaceBaseline::mandatory::editorialScope::confidentialContext {
        :>> heading = "Use a public example with an explicit origin";
        :>> selector = "form=brief|tutorial|history|presentation";
        :>> technique = "Construct a fresh example from public facts or clearly
            labelled fictional data. Keep private notes and unpublished evidence
            outside the article collection. For a reproducible sample, state how
            it was produced, which values were chosen and which observations the
            reader can repeat.";
        :>> rationale = "A renamed document can still disclose its origin
            through an identifier, a distinctive combination of values, embedded
            metadata or a source link.";
        :>> inspection = "Inspect the staged changes, file names, generated
            assets, downloads, page source and feed. Remove private details and
            any conclusion whose only support would remain confidential.";
        :>> related = "IF-ED-08 IF-STORY-04";
        :>> evidence = "project";
    }

    metadata <P032> entryP032 : Practice
        about InterfaceBaseline::mandatory::reviewDuties::orientationReview {
        :>> heading = "Give the first reading to someone outside the draft";
        :>> selector = "feature=prose form=brief|tutorial|history";
        :>> technique = "Ask a reviewer to read the built article from the
            opening without the outline or solution notes. Record where a term
            first becomes unclear, a step cannot be reconstructed, a figure
            admits another reading or a claim needs evidence. Then check the
            structure before polishing individual sentences.";
        :>> rationale = "A reviewer who knows the intended explanation can
            supply an omitted premise unconsciously. Expert inspection alone
            cannot establish how readers perform.";
        :>> inspection = "Record the passage and the missed inference for each
            difficulty. Separate editorial observations from participant
            evidence. Retest revised passages in context.";
        :>> related = "IF-QA-08 IF-QA-09 IF-RUN-04";
        :>> evidence = "project";
    }

    metadata <P033> entryP033 : Practice
        about InterfaceBaseline::mandatory::localDelivery::parity {
        :>> heading = "Review the delivered forms together";
        :>> selector = "form=brief|tutorial|history|presentation";
        :>> technique = "Rebuild the material before inspection. Compare the
            article, listing description, feed entry, static alternatives and
            any print or presentation version. Reuse the same verified
            quantities and terminology. Where a shorter format omits a
            derivation, retain the conditions that make its conclusion true and
            a route to the full account.";
        :>> rationale = "A stale export can silently restore a superseded result
            or remove a qualification.";
        :>> inspection = "Record the revision and build conditions. Check the
            rendered outline, links, citations, mathematical grouping and
            captions in each supplied medium against the current argument.";
        :>> related = "IF-RUN-02 IF-RUN-04 IF-QA-01";
        :>> evidence = "D56";
    }

    metadata <P034> entryP034 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Compare meaning across revisions";
        :>> selector = "feature=prose|listing|equation";
        :>> technique = "Compare the old and new claim side by side. Mark
            changed operands, signs, quantifiers, negations, estimates,
            population names and conditions. When removing a passage, inspect
            the conclusions, links, definitions and derived values that depended
            on it. Correct the underlying source and regenerate dependent
            outputs.";
        :>> rationale = "Deleting a single word such as observed can silently
            turn a sample maximum into a promise about every run.";
        :>> inspection = "Reproduce changed results independently. Trace any
            stronger claim to additional evidence. Check the old and new builds
            for stale references and orphaned definitions.";
        :>> related = "IF-STORY-04 IF-RUN-03 IF-READ-05";
        :>> evidence = "D55";
    }

    metadata <P035> entryP035 : Practice
        about InterfaceBaseline::mandatory::reviewDuties::correction {
        :>> heading = "Resolve review findings against evidence";
        :>> selector = "form=brief|tutorial|history|presentation";
        :>> technique = "Keep a private, dated record of each finding with the
            affected passage, requirement, review condition, observation and
            proposed correction. Check the technical claim before accepting an
            automated suggestion. When a rule misclassifies valid notation,
            preserve the notation and record a reproducible case for the
            checker.";
        :>> rationale = "A clean report can disguise an editorial regression if
            the wording changed merely to silence a warning.";
        :>> inspection = "Rebuild and repeat the affected check. Record the
            actual result, any justified departure and outstanding gaps. Remove
            placeholders and workflow notes from all reader-facing material.";
        :>> related = "IF-QA-07 IF-QA-10 IF-QA-11 IF-RUN-04";
        :>> evidence = "project";
    }

    metadata <P041> entryP041 : Practice
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> heading = "Choose an inference before a drawing";
        :>> selector = "feature=figure";
        :>> technique = "Write down who needs the figure, where they will read
            it, what they should be able to decide and the most plausible wrong
            answer. For the travelling carry, sketch a fixed grid, a sequence of
            sums and a circuit. Identify what each hides.";
        :>> rationale = "A circuit explains the route between gates. A grid lets
            a reader account for all the changed digits at once.";
        :>> inspection = "Point to the sentence the figure supports. Record the
            chosen view, two alternatives, the deciding task and the reason for
            each important omission.";
        :>> related = "IF-PLATE-01 IF-FIG-01 IF-STORY-01";
        :>> evidence = "D02 D16";
    }

    metadata <P042> entryP042 : Practice
        about InterfaceBaseline::mandatory::figurePractice::attention {
        :>> heading = "Direct attention without losing the reference";
        :>> selector = "feature=figure";
        :>> technique = "Arrange the marks in reading order. Keep the landmarks
            needed to recognise the system. Give the comparison the strongest
            emphasis, its neighbours less and the reference grid least. Draw
            evidence over guides and put labels in clear space. Remove one
            redundant frame or tick at a time.";
        :>> rationale = "In a carry diagram the reader needs to find the changed
            wire, follow its neighbours and still read the tick that dates the
            change.";
        :>> inspection = "Inspect both themes in greyscale. Check what stands
            out first and whether every remaining mark helps answer the
            question.";
        :>> related = "IF-PLATE-02 IF-LAY-04 IF-LAY-06 IF-COL-02 IF-QA-02";
        :>> evidence = "D02 D03";
    }

    metadata <P043> entryP043 : Practice
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> heading = "Keep one case recognisable across panels";
        :>> selector = "feature=figure task=compare|predict|diagnose";
        :>> technique = "Keep a selected instance in the same position with the
            same name and symbol as each panel adds information. Overlay
            compatible quantities when a vertical gap is the question. Separate
            unlike units or representations into aligned views, with stable
            panel labels and an explicit change of scale where needed.";
        :>> rationale = "Moving the unchanged operand when the carry changes
            makes a reader search for differences that the calculation never
            produced.";
        :>> inspection = "Follow one input through both views. Compare
            orientation, tick positions, grid, line weights, labels and selected
            marks at full size and on the review sheet.";
        :>> related = "IF-PLATE-03 IF-FIG-14 IF-LAY-07";
        :>> evidence = "D18 D20 D25 D54";
    }

    metadata <P044> entryP044 : Practice
        about InterfaceBaseline::recommendations::designAdvice::directLabels {
        :>> heading = "Give each mark one meaning";
        :>> selector = "feature=figure";
        :>> technique = "Name a signal beside its path. If that obscures a
            crossing, put a key nearby in the order the paths appear. Build its
            swatches from the same stroke, shape, fill and dash definitions as
            the drawing. Explain every distinction, including open markers and
            interrupted lines.";
        :>> rationale = "A dashed wire already used for a low signal cannot also
            indicate a hypothetical route in a related panel.";
        :>> inspection = "Match each key sample to a real mark. Remove hue and
            check that labels, symbols or positions still separate the cases.
            Record any departure from direct labelling.";
        :>> related = "IF-REC-04 IF-COL-03 IF-COL-04 IF-PLATE-03 IF-QA-11";
        :>> evidence = "D04 D44";
    }

    metadata <P045> entryP045 : Practice
        about InterfaceBaseline::mandatory::accessibleUse::figureAlternatives {
        :>> heading = "Make the same question answerable in words";
        :>> selector = "feature=figure";
        :>> technique = "Use a short caption to identify the case or ask the
            question. Name each panel and explain remaining symbols or
            abbreviations. Describe the layout, quantities and decisive values
            in text or a labelled table. For an exercise, preserve the question
            and place its worked answer in the explanation.";
        :>> rationale = "Giving only the verdict loses the reasoning. Describing
            every bend in a wire can bury the one connection that matters.";
        :>> inspection = "Hide the graphic and disable scripts. Use the
            surrounding explanation and alternative to reproduce the inference,
            then compare it with the visible result.";
        :>> related = "IF-ACC-10 IF-ACC-11 IF-STORY-03 IF-PLATE-06";
        :>> evidence = "D58 D12";
    }

    metadata <P046> entryP046 : Practice
        about InterfaceBaseline::mandatory::figurePractice::reproduction {
        :>> heading = "Reserve space for the actual notation";
        :>> selector = "feature=figure";
        :>> technique = "Lay out the longest expected value in its final face.
            Keep identifiers in monospace, variables in mathematical type and
            units upright. Set labels in sentence case, respecting exact field
            names. Move crowded names to aligned margins with short, ordered
            leaders. Recompose a dense row before shrinking type.";
        :>> rationale = "A missing glyph, a literal subscript command or a
            leader across a minus sign can reverse a reading.";
        :>> inspection = "Inspect selectable labels after scaling and font
            loading. Check one root em on screen, 8 pt in print and at least 70%
            of the parent size for first-level scripts.";
        :>> related = "IF-PLATE-05 IF-TYP-03 IF-TYP-05 IF-TYP-06 IF-REC-06";
        :>> evidence = "D03";
    }

    metadata <P047> entryP047 : Practice
        about InterfaceBaseline::mandatory::figurePractice::canonicalData {
        :>> heading = "Check the result against an independent calculation";
        :>> selector = "feature=figure";
        :>> technique = "Derive the drawing, key and text from the same data.
            Keep units, rounding and definitions beside the calculation. In the
            brief, identify the source of every displayed value, including
            numbers encoded as lengths. Work through a representative case
            independently and check a boundary.";
        :>> rationale = "Two views can agree perfectly when both read the same
            erroneous constant. A rounded value copied back from a figure
            introduces a second source of error.";
        :>> inspection = "Reconcile the claim, original data, geometry, readout,
            prose and alternative at the stated precision. Record any omitted
            cases or limits.";
        :>> related = "IF-PLATE-06 IF-FIG-02 IF-STORY-04";
        :>> evidence = "project";
    }

    metadata <P048> entryP048 : Practice
        about InterfaceBaseline::mandatory::figurePractice::manipulation {
        :>> heading = "Make the change observable";
        :>> selector = "kind=live|trace|exercise scripts=on";
        :>> technique = "Start with a complete case. Ask which result will
            change when one input moves. Keep the input, the resulting state and
            the explanation together. Give selection, focus and playback
            position distinct marks. Reserve space for the selected mark and
            for the tallest result, including mathematical expressions. For a
            trace, allow a reader to revisit a transition in either direction.";
        :>> rationale = "Replacing only the final total conceals the
            intermediate operation that would explain a mistaken prediction.";
        :>> inspection = "Try a changed value, an unchanged outcome and a reset
            with the keyboard. Check that the question still applies to the
            selected inputs. At enlarged text try the first and last controls
            near each window edge. Compare each answer with the starting case.
            Confirm that printing retains a coherent worked state.";
        :>> related = "IF-PLATE-07 IF-STORY-03 IF-ACC-04 IF-ACC-05 IF-ACC-06";
        :>> evidence = "D45 D57 D66";
    }

    metadata <P049> entryP049 : Practice
        about InterfaceBaseline::mandatory::reviewDuties::finalInspection {
        :>> heading = "Read the proof before the brief";
        :>> selector = "feature=figure";
        :>> technique = "Have a second reviewer inspect the rendered page before
            reading the brief. Record the first mark noticed, the inferred claim
            and any misleading connection. Try the task with the caption
            covered, then check the caption, the cited passage and the source.
            Repeat after revisions.";
        :>> rationale = "Knowing the intended answer can conceal a plausible
            alternative interpretation. An expert inspection alone cannot
            establish reader comprehension.";
        :>> inspection = "Record the figure, state, location, evidence, likely
            consequence, proposed correction and retest result. Reserve claims
            about actual readers for observed tasks with those readers.";
        :>> related = "IF-QA-01 IF-QA-07 IF-QA-08 IF-QA-09";
        :>> evidence = "project";
    }

    metadata <P050> entryP050 : Practice
        about InterfaceBaseline::mandatory::figurePractice::reproduction {
        :>> heading = "Inspect the figure at its delivered size";
        :>> selector = "feature=figure";
        :>> technique = "Compare the rendered figure with its neighbours on a
            sheet, then inspect each page at reading size. Check cropped ends,
            orphan strokes, hairlines, blank margins, label collisions,
            accidental substitutions and unresolved placeholders. Inspect both
            the default state and the state that uses the most space.";
        :>> rationale = "A large isolated drawing hides the effect of a narrow
            column, a print break or a substituted face. A thumbnail can conceal
            a lost decimal point.";
        :>> inspection = "Log viewport or paper size, scale, theme and state.
            On screen measure the allocated column or full body first. Then
            measure the whole visible frame, including controls and caption.
            Check its centre and maximum independently. Try a tighter limit
            and the smallest useful width. Report missing geometry or
            unreadable text. Justify each exception and retest changes.";
        :>> related = "IF-PLATE-05 IF-QA-01 IF-QA-07 IF-QA-10 IF-FIG-13
            IF-VIEW-01 IF-VIEW-02";
        :>> evidence = "project";
    }

    metadata <P051> entryP051 : Practice
        about InterfaceBaseline::mandatory::typography::finalSize {
        :>> heading = "Redraw for a shared screen";
        :>> selector = "medium=projection";
        :>> technique = "State the finding in a short headline. Bring forward
            one decisive comparison, retaining the article’s landmarks and
            numbers. Use a common grid with clear margins for the title, axes
            and section label. Wrap labels or split the view. Put text over an
            image on a solid backing.";
        :>> rationale = "A projected annotation competes with the speaker and
            may disappear at the back of the room even when it reads well at a
            desk.";
        :>> inspection = "Check the projected proof from the furthest seat.
            Confirm the headline, reading order, contrast, line visibility,
            clear edges and agreement with the article.";
        :>> related = "IF-TYP-07 IF-LAY-03 IF-PLATE-03 IF-CON-01 IF-CON-05";
        :>> evidence = "D02 D56 D63";
    }

    metadata <P052> entryP052 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Let the scale explain the comparison";
        :>> selector = "family=plot|number-line|byte-scale";
        :>> technique = "Label the quantity, unit and relevant reference. Say
            what a count includes. Start linear bars at zero. For values several
            orders apart, consider points on a labelled logarithmic axis and
            account separately for zero. Mark only ticks needed for reading.
            State any change of origin or scale.";
        :>> rationale = "Truncated lengths exaggerate a small change.
            Perspective and area distort a comparison a reader could make
            directly from aligned positions.";
        :>> inspection = "Recover two values and their ratio. Account for empty
            range, offsets and omitted intervals. Confirm that a purely
            schematic dimension is identified.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-PLATE-03";
        :>> evidence = "D01 D21";
    }

    metadata <P053> entryP053 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::categories {
        :>> heading = "Match colour to the quantity";
        :>> selector = "family=plot|map|matrix";
        :>> technique = "Separate named categories by hue and shape. For
            magnitudes, use an ordered lightness progression. For deviations,
            name the centre and distinguish the two directions. Reserve a
            repeating scale for variables that wrap, such as phase. Give the key
            numerical ticks and keep the same mapping across comparisons.";
        :>> rationale = "A sudden change in brightness can suggest a threshold
            absent from the data. Increasing saturation cannot recover the
            missing numerical distinction.";
        :>> inspection = "Compare equal increments, extrema and the reference in
            both themes. Try labelled contours or separate panels if order
            fails. Report unresolved conflicts.";
        :>> related = "IF-FIG-04 IF-FIG-05 IF-FIG-06 IF-FIG-07 IF-FIG-08
            IF-FIG-09 IF-FIG-10 IF-FIG-11 IF-FIG-12";
        :>> evidence = "project";
    }

    metadata <P054> entryP054 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Distinguish a measured extreme from a limit";
        :>> selector = "family=plot";
        :>> technique = "For latency against a deadline, draw the deadline where
            its value falls. Label the slowest observed case and bracket its
            distance from the deadline. Show individual runs for small samples.
            For a histogram with unequal bin widths, make the area of a bar
            represent its share of observations.";
        :>> rationale = "A sample maximum can leave a visible margin even when
            some untested input would miss the deadline.";
        :>> inspection = "Recalculate the signed margin and bin totals. Identify
            the population, number of runs, sampling conditions and whether the
            cases exhaust a defined set.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-PLATE-06 IF-STORY-04";
        :>> evidence = "D09 D52";
    }

    metadata <P055> entryP055 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Keep agreement visible when marks coincide";
        :>> selector = "family=plot";
        :>> technique = "Pair two readings of the same run on one row. If
            markers coincide, separate them across the row with fixed offsets
            and explain that spacing. For many repeated cases, give each
            recording its own column under the shared condition. Label a range
            or confidence interval with its definition, statistic and sample
            size.";
        :>> rationale = "One visible point can hide several identical
            observations. An unnamed band leaves the reader guessing whether it
            spans runs or estimates uncertainty.";
        :>> inspection = "Count the observations in each group. Recover one pair
            and verify both endpoints of its interval from the source.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-FIG-13 IF-FIG-14";
        :>> evidence = "D38";
    }

    metadata <P056> entryP056 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> heading = "Draw only the continuity the model provides";
        :>> selector = "family=plot";
        :>> technique = "Evaluate a model across its stated domain and mark the
            cases used in the article. Plot discrete outcomes as points with
            counts. Leave gaps between unrelated configurations. Where a change
            is hard to see, outline the enlarged region on the overview and keep
            the detail in the same orientation with its own labelled scale.";
        :>> rationale = "A smooth line between processor configurations invents
            intermediate machines. A cropped detail alone can make a small
            effect seem typical.";
        :>> inspection = "Recompute one interior point, both endpoints and any
            discontinuity. Identify the magnification and distinguish prediction
            from measurement.";
        :>> related = "IF-FIG-01 IF-FIG-02 IF-FIG-03 IF-PLATE-03";
        :>> evidence = "D21 D34";
    }

    metadata <P057> entryP057 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> heading = "Show both positions even when they coincide";
        :>> selector = "family=number-line|plot";
        :>> technique = "Put short labels on opposite sides of a common axis and
            connect each to its own location. For many estimates, give each
            source a labelled row and distinguish measured, predicted and
            limiting values by marker shape. In the rounding example, point to
            the input and the stored value from opposite sides.";
        :>> rationale = "An arrow between equal numbers has zero length. Its
            disappearance can look like missing data.";
        :>> inspection = "Test distinct values and exact matches. Check the true
            gaps and the meaning of each marker. For rounding, include two
            consecutive midpoints.";
        :>> related = "IF-FIG-01 IF-FIG-13 IF-PLATE-06 IF-REC-04";
        :>> evidence = "D03 D38";
    }

    metadata <P058> entryP058 : Practice
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> heading = "Derive field boundaries from the format";
        :>> selector = "family=register";
        :>> technique = "Draw the ruler, spans and labels from the same ordered
            field widths. Mark bit numbering and reading direction. Keep an open
            boundary where a field wraps to another row. Put its name in the
            roomier fragment or alongside the strip. Mark variable tails
            explicitly.";
        :>> rationale = "A label-sized editor and a proportional field strip
            answer different questions. Equal-sized controls can make unequal
            fields look equally wide.";
        :>> inspection = "Sum the field widths and check the boundaries. For
            binary32, count one sign bit, eight exponent bits and 23 fraction
            bits.";
        :>> related = "IF-PLATE-03 IF-PLATE-06 IF-FIG-02";
        :>> evidence = "D07 D27 D72";
    }

    metadata <P059> entryP059 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Account for every byte";
        :>> selector = "family=byte-map|byte-scale";
        :>> technique = "Mark the start offset, direction and length of each
            region. Show any padding and unused space separately. Keep the same
            byte scale for layouts compared side by side. For a file, show
            octets in file order with the interpreted values alongside.";
        :>> rationale = "Scaling each record to the full track erases a stride
            difference. Reading across a field boundary can combine two valid
            fields into one misleading value.";
        :>> inspection = "Add field lengths and gaps. Trace a read across a
            boundary. For control characters, distinguish names from byte
            values, as in FF and 0x0C.";
        :>> related = "IF-FIG-02 IF-PLATE-03 IF-PLATE-06";
        :>> evidence = "D19 D20 D42 D70";
    }

    metadata <P060> entryP060 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> heading = "Hold the byte count constant";
        :>> selector = "family=conversion";
        :>> technique = "Write the exact byte count once. Put the two divisors
            on aligned rows with their unit names and the corresponding
            quotients. State the displayed precision. If showing lengths,
            convert both quantities to a common unit first.";
        :>> rationale = "A shorter bar for the binary reading of the same drive
            implies lost storage. Both readings divide one total into
            differently sized units.";
        :>> inspection = "Multiply the unrounded readings by their divisors.
            Confirm that each recovers the original count and explain any
            discrepancy introduced by rounding for display.";
        :>> related = "IF-FIG-01 IF-FIG-03 IF-PLATE-06";
        :>> evidence = "D69";
    }

    metadata <P061> entryP061 : Practice
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> heading = "Keep the operand fixed when testing a carry";
        :>> selector = "topic=digital-logic family=truth-table|bit-grid|matrix";
        :>> technique = "Align inputs, outputs and headings by place value or
            input combination. When testing carry propagation, hold the operand
            pair fixed and give each incoming carry its own column. Mark the
            selected column and distinguish the output that changes.";
        :>> rationale = "A high outgoing carry can be generated by the operands
            alone. One column cannot show whether the output follows the
            input.";
        :>> inspection = "Check each digit against its weight. For a truth
            table, recover all input combinations, justify merged rows by
            symmetry and test both carry inputs.";
        :>> related = "IF-PLATE-03 IF-PLATE-07 IF-FIG-01";
        :>> evidence = "D31 D16 D71";
    }

    metadata <P062> entryP062 : Practice
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> heading = "Make the connection testable";
        :>> selector = "family=circuit|schematic";
        :>> technique = "Use distinct shapes for functional units and junctions.
            Route signals from labelled outputs to inputs, leaving gaps at
            crossings and dots at joins. Set the signs beside summing inputs.
            Route feedback separately. Repeat a signal name at both ends of a
            long interrupted path.";
        :>> rationale = "A box can suggest an extra processing stage. A crossing
            mistaken for a junction changes which gate receives a signal.";
        :>> inspection = "Trace each branch in both directions, including
            feedback. Compare with the computation and check that no reader
            needs to infer delay from wire length.";
        :>> related = "IF-PLATE-04 IF-FIG-02 IF-COL-04";
        :>> evidence = "D16 D29 D11";
    }

    metadata <P063> entryP063 : Practice
        about InterfaceBaseline::mandatory::typography::mathTypesetting {
        :>> heading = "Give each transformation a reason";
        :>> selector = "family=derivation";
        :>> technique = "Keep the preceding expression visible while
            highlighting the next one. Align related terms and explain the
            changed quantity alongside the step. In a floating-point addition,
            mark the shift of the binary point and the corresponding change of
            exponent together.";
        :>> rationale = "A moving point can look like a changed value if the
            scale disappears. The number of teaching steps says nothing about
            the processor’s latency.";
        :>> inspection = "Compute the value on either side of normalisation.
            Check where rounding could first change it and read through the full
            derivation with playback unavailable.";
        :>> related = "IF-TYP-05 IF-PLATE-06 IF-STORY-04";
        :>> evidence = "D13 D28";
    }

    metadata <P064> entryP064 : Practice
        about InterfaceBaseline::mandatory::exposition::authority {
        :>> heading = "Preserve the scope of a recorded observation";
        :>> selector = "family=message|evidence|record|lookup";
        :>> technique = "Keep the relevant field, its value and the question it
            answers together. In the mail example, place the author, reply
            address and sending peer in separate labelled roles. Draw an arrow
            only for an actual transfer or an identified lookup. Give an
            inconclusive result its own wording.";
        :>> rationale = "A line between two domain names can look like a
            verified relationship. A single success symbol can lend one check’s
            authority to the whole message.";
        :>> inspection = "Identify the exact evidence for each conclusion and
            one question the displayed record leaves open.";
        :>> related = "IF-STORY-04 IF-PLATE-04 IF-COL-04 IF-PLATE-01";
        :>> evidence = "D12 D24 D74";
    }

    metadata <P065> entryP065 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Separate transmission order from duration";
        :>> selector = "topic=networks|embedded-systems
            family=timing|network|register";
        :>> technique = "For a serial frame, put fields in transmission order
            and print each bit count. If widths follow the names, say the widths
            are schematic. For elapsed time, compute each bit duration at the
            rate of its phase, show any inserted bits and label the rate switch.
            Move names outside narrow fields with ordered leaders.";
        :>> rationale = "Two equally long bit strings can occupy different times
            on the wire.";
        :>> inspection = "Sum the phase durations. Check the switch location
            against the chosen model and identify any approximation within a
            bit.";
        :>> related = "IF-FIG-02 IF-FIG-03 IF-PLATE-06 IF-STORY-04";
        :>> evidence = "D14 D50";
    }

    metadata <P066> entryP066 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::quantities {
        :>> heading = "Align competing signals at the sampling instant";
        :>> selector = "topic=embedded-systems family=timing|network";
        :>> technique = "For bus arbitration, give each contender a transmit
            lane and the observed bus a separate lane. Align a common bit index
            across them. In the detail view divide one bit into its timing
            segments, label their time units and place the sampling point on the
            segment boundary.";
        :>> rationale = "A difference on a wire becomes relevant when a node
            samples it. An entire shaded interval alone cannot identify that
            instant.";
        :>> inspection = "Locate the first losing bit and compare what the node
            sent and sampled. Verify the subsequent bus value with the remaining
            contenders.";
        :>> related = "IF-FIG-03 IF-PLATE-03 IF-PLATE-06";
        :>> evidence = "D05 D50";
    }

    metadata <P067> entryP067 : Practice
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> heading = "Define the value at an edge";
        :>> selector = "family=timing";
        :>> technique = "Draw all signal lanes against common ticks. Use
            separate marks for measured samples, a held value and an assumed
            continuous signal where those coexist. Specify whether a reading
            includes a change at its tick. Distinguish an uncertain interval
            from a known low level.";
        :>> rationale = "Two edges at the same tick can appear sequential if the
            drawing updates one row at a time.";
        :>> inspection = "Read the values before, at and after a transition.
            Compare cursor, path and table. For the four-stage adder, check the
            last sum and last carry independently.";
        :>> related = "IF-PLATE-04 IF-PLATE-06 IF-FIG-03";
        :>> evidence = "D15 D32 D71";
    }

    metadata <P068> entryP068 : Practice
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> heading = "Measure a delay between named events";
        :>> selector = "topic=embedded-systems|networks|computer-systems
            family=timing|flow";
        :>> technique = "Place each handover at its actual port. Mark release,
            start, suspension, resumption, finish and deadline distinctly on a
            schedule. Keep priority order fixed. Break an execution bar during
            preemption. Bracket elapsed intervals between their boundary events
            and label the time unit once for all lanes.";
        :>> rationale = "Elapsed response time may include waiting when the
            processor runs another task. Summing overlapping work across lanes
            can count the same time twice.";
        :>> inspection = "Reconstruct one end-to-end interval from adjoining,
            non-overlapping spans and reconcile it separately with active
            execution time.";
        :>> related = "IF-PLATE-03 IF-FIG-03 IF-PLATE-06";
        :>> evidence = "D09 D51";
    }

    metadata <P069> entryP069 : Practice
        about InterfaceBaseline::mandatory::technicalGraphics::dataFidelity {
        :>> heading = "Trace one sample between independent clocks";
        :>> selector = "topic=embedded-systems|networks family=timing|flow";
        :>> technique = "Put sampling, processing, transmission and consumption
            on separate lanes against one time scale. Choose one sample and
            follow it through the waits. Leave an unused sample without a
            destination. To illustrate drift, choose unequal periods and show
            enough cycles for a repeated or skipped value to occur.";
        :>> rationale = "Connecting every producer tick to a consumer tick
            implies synchronisation. A single snapshot can hide the phase
            dependence of the result.";
        :>> inspection = "Recompute which sample was available at each read.
            Identify the initial phase and distinguish a single run from a sweep
            over starting phases.";
        :>> related = "IF-FIG-02 IF-PLATE-04 IF-STORY-04";
        :>> evidence = "D10 D51";
    }

    metadata <P070> entryP070 : Practice
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> heading = "Separate the route from the exchange";
        :>> selector = "family=network|flow";
        :>> technique = "Use a topology diagram to show shared and dedicated
            links. For a message exchange, give each participant a fixed lane,
            mark the direction of time and join send and receive events. End a
            lost message short of the receiving lane with a labelled loss mark.
            Place a timeout beside its owner.";
        :>> rationale = "An arrow reaching the other lane implies arrival. The
            slope implies transit time only on a declared scale.";
        :>> inspection = "Trace one request and response. Check labels between
            intervening lanes. Use a separate occupancy bar when the time spent
            holding a resource matters.";
        :>> related = "IF-PLATE-04 IF-FIG-01 IF-FIG-03";
        :>> evidence = "D08 D24";
    }

    metadata <P071> entryP071 : Practice
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> heading = "Identify what changes a state";
        :>> selector = "family=flow|schematic";
        :>> technique = "For a state machine, mark the initial state and
            distinguish states from transitions. Attach each condition to the
            arc it governs. Put an output beside the state or transition that
            produces it. Show the fallback case explicitly and keep self-loops
            clear of other labels.";
        :>> rationale = "The same output printed inside a state or on an
            incoming arrow can imply different timing. A missing transition
            leaves the response to that input ambiguous.";
        :>> inspection = "Compare the drawing with a table of current state,
            input, output and next state. Include a case that leaves the state
            unchanged.";
        :>> related = "IF-PLATE-04 IF-FIG-02 IF-FIG-01";
        :>> evidence = "D06 D31 D33";
    }

    metadata <P072> entryP072 : Practice
        about InterfaceBaseline::mandatory::figurePractice::readerTask {
        :>> heading = "Draw the boundary of a queue";
        :>> selector =
            "topic=networks|computer-systems|algorithms|embedded-systems
            family=schematic|flow|network|map";
        :>> technique = "Show the queue’s capacity, occupied slots, next item to
            leave and next free slot. Distinguish the waiting items from the one
            being served. Mark the policy for an arrival at capacity. If several
            queues share a server, make the sharing explicit.";
        :>> rationale = "A row of identical boxes hides the distinction between
            an allocated buffer and valid data. Placing a server after every row
            can imply parallel service where only one request proceeds.";
        :>> inspection = "Walk through one arrival and one departure, then
            repeat for empty and full queues. Reconcile occupancy and spare
            capacity.";
        :>> related = "IF-PLATE-01 IF-PLATE-04 IF-PLATE-06";
        :>> evidence = "D42 D39";
    }

    metadata <P073> entryP073 : Practice
        about InterfaceBaseline::mandatory::figurePractice::scales {
        :>> heading = "Read the same word under several conventions";
        :>> selector = "family=bit-grid topic=computer-arithmetic";
        :>> technique = "Leave the four positions fixed. Write 1000 once and
            decode it on aligned rows. Give the high bit its own weight in
            each reading. Distinguish a negative zero from a negative number
            when the convention admits two encodings of zero.";
        :>> rationale = "Changing the digits at the same time as the convention
            would leave two explanations for a change in value.";
        :>> inspection = "Check that the rows read eight for unsigned,
            negative zero for sign and magnitude, and minus eight for two’s
            complement. Flip the low bit and check each row again.";
        :>> related = "IF-PLATE-03 IF-PLATE-06 IF-STORY-03";
        :>> evidence = "D18 D72";
    }

    metadata <P081> entryP081 : Practice
        about InterfaceBaseline::mandatory::reviewDuties::claimLimits {
        :>> heading = "Compare the two polarities at equal size";
        :>> selector = "medium=screen";
        :>> technique = "Put the same paragraph, a long identifier, a minus sign
            and a small exponent beside their counterparts on the other surface.
            Keep the display, scale, line breaks and viewing distance fixed.";
        :>> rationale = "Polarity can affect the detection of a small error. A
            reader’s preference for a surface answers a different question.";
        :>> inspection = "Record lighting and corrections to seeded
            transcription errors separately from comfort judgements. Without
            readers, report an inspection only.";
        :>> related = "IF-QA-09 IF-TYP-07 IF-COL-01 IF-PLATE-05";
        :>> evidence = "D61";
    }

    metadata <P082> entryP082 : Practice
        about InterfaceBaseline::mandatory::palette::foundation {
        :>> heading = "Let dark paper carry the page";
        :>> selector = "theme=dark";
        :>> technique = "Start with #151b1e for the page and #20282b for a
            raised instrument. Reserve warm #f6f3e9 for the principal reading
            and #c3ccd0 for context. Give a selected value a persistent name or
            boundary.";
        :>> rationale = "These nearby grounds group material gently. Their small
            luminance difference makes them unreliable as the sole edge of a
            control.";
        :>> inspection = "Inspect the keyboard outline against each adjacent
            surface, including an inset edge. Measure essential boundaries at
            3:1 and informative text at 7:1 on its actual ground.";
        :>> related = "IF-COL-01 IF-COL-02 IF-CON-01 IF-CON-02 IF-CON-04
            IF-ACC-05";
        :>> evidence = "D63 D64";
    }

    metadata <P083> entryP083 : Practice
        about InterfaceBaseline::mandatory::palette::paletteExclusions {
        :>> heading = "Control the area of bright colour";
        :>> selector = "theme=dark feature=figure|listing|equation";
        :>> technique = "Interface uses pale blue for actions, amber for a
            change, mint for a result and violet for mathematical structure.
            Try a small marker or a short label first. Compare it with a
            larger coloured field on the same diagram.";
        :>> rationale = "Test whether the larger region draws attention away
            from a small exponent or the final result. The palette and area
            are editorial choices whose effect depends on the composition.";
        :>> inspection = "Compare the idle frame, a selected row and the result
            side by side. Check the first visible distinction in monochrome and
            restore any missing name, shape or pattern.";
        :>> related = "IF-COL-02 IF-COL-03 IF-COL-04 IF-QA-02";
        :>> evidence = "D61 D64";
    }

    metadata <P084> entryP084 : Practice
        about InterfaceBaseline::mandatory::palette::foundation {
        :>> heading = "Keep light paper quiet";
        :>> selector = "theme=light";
        :>> technique = "Use #faf8f2 behind the reading column, #192223 for its
            text and white for the work surface. Separate a control from the
            surface with a visible line or a recognisable shape. Keep
            illustrations vivid within their subject area.";
        :>> rationale = "A white panel on warm paper can disappear under glare
            or in a printout. The order of the argument must survive that
            loss.";
        :>> inspection = "Remove background fills in a proof. Locate the
            question, the adjustable quantity and the answer before relying on
            ornament.";
        :>> related = "IF-COL-01 IF-CON-03 IF-LAY-05";
        :>> evidence = "D63 D64";
    }

    metadata <P085> entryP085 : Practice
        about InterfaceBaseline::mandatory::palette::readerPriority {
        :>> heading = "Leave the reader in control of colour";
        :>> selector = "theme=forced";
        :>> technique = "Allow user colours to replace fills and text. Pair a
            selected cell with a word or a geometrically distinct edge. Keep
            focus separate from the indication that a value has been chosen.";
        :>> rationale = "A shadow can disappear completely. On a row of
            identical controls an outline may be the only surviving indication
            of position.";
        :>> inspection = "Tab from one bit to its neighbour while the selected
            bit stays set. Verify both positions, disabled controls, links and
            native fields against the imposed colours.";
        :>> related = "IF-COL-05 IF-ACC-05 IF-QA-03";
        :>> evidence = "D62 D68";
    }

    metadata <P086> entryP086 : Practice
        about InterfaceBaseline::mandatory::readingExperience::readingColumn {
        :>> heading = "Preserve the line a reader can find again";
        :>> selector = "feature=prose medium=screen";
        :>> technique = "For screen prose use at most 32.8em with a 1.55 line
            height. Justify paragraphs with a natural final line. Mark up the
            language for hyphenation and protect units, identifiers and
            formulae. Keep an example beside the passage that explains it.";
        :>> rationale = "The return from the end of a line to the next start is
            part of every sentence. A narrow column can also split a quantity
            from its unit.";
        :>> inspection = "Read across the longest expression at normal size
            and with spacing overrides. At phone width look for rivers with
            and without a dictionary. When scripting is available, turn off
            Justify paragraphs and revisit the page. Check the line return,
            unit and next paragraph.";
        :>> related = "IF-READ-02 IF-LAY-03 IF-REC-02 IF-REC-03 IF-QA-06";
        :>> evidence = "project";
    }

    metadata <P087> entryP087 : Practice
        about InterfaceBaseline::mandatory::composition::grouping {
        :>> heading = "Show the next operation through distance";
        :>> selector = "feature=figure|listing|table";
        :>> technique = "Keep a label closer to its own value than to the next
            value. Start with half a root em within a group, one before the next
            operation and two before a different task. Increase these distances
            where labels wrap.";
        :>> rationale = "Uniform boxes give a caption, a control and a new
            argument the same apparent weight.";
        :>> inspection = "Hide the rules and surface fills. Verify that each
            label still has a single plausible partner and that the next
            paragraph resumes the argument.";
        :>> related = "IF-LAY-04 IF-LAY-07 IF-READ-04";
        :>> evidence = "project";
    }

    metadata <P088> entryP088 : Practice
        about InterfaceBaseline::mandatory::typography::serifFace {
        :>> heading = "Change type at the boundary of an expression";
        :>> selector = "feature=equation";
        :>> technique = "Keep names and explanations in the surrounding sans
            serif. Set symbols and operators together in mathematical type, with
            a shared baseline for short expressions. Give a multi-step
            derivation room of its own and lead back into the sentence.";
        :>> rationale = "A single isolated serif word can look accidental. A
            clearly bounded operation lets the reader use italic variables and
            operator spacing as a second notation.";
        :>> inspection = "Compare plus, minus, zero, capital O, superscripts and
            subscripts at final size. Inspect the annotated mathematical
            structure and its linear reading with scripts blocked.";
        :>> related = "IF-TYP-04 IF-TYP-05 IF-READ-03 IF-PLATE-05";
        :>> evidence = "project";
    }

    metadata <P089> entryP089 : Practice
        about InterfaceBaseline::mandatory::accessibleUse::reflow {
        :>> heading = "Keep the experiment usable on a narrow screen";
        :>> selector = "width=narrow";
        :>> technique = "Stack the question, controls and reading in the same
            order as their dependencies. Break at a meaningful boundary before
            shrinking labels. Give a wide trace its own scrolling region only
            when splitting it would destroy alignment.";
        :>> rationale = "Horizontal page motion loses both the start of the line
            and the reference for the next decision.";
        :>> inspection = "At 320 CSS pixels follow the longest changed answer.
            Check focus visibility, the nearest label and the return to prose.
            Repeat with enlarged text.";
        :>> related = "IF-ACC-08 IF-ACC-09 IF-QA-04 IF-QA-05";
        :>> evidence = "D65";
    }

    metadata <P090> entryP090 : Practice
        about InterfaceBaseline::mandatory::readingExperience::readingColumn {
        :>> heading = "Use width to support comparison";
        :>> selector = "width=wide";
        :>> technique = "Keep the reading column bounded and align the beginning
            of a worked example with the sentence that introduces it. Allow the
            contents rail to change independently of the example layout.";
        :>> rationale = "A visible margin can hold context. Stretching a
            paragraph or a small diagram to fill it lengthens the search for the
            next reference.";
        :>> inspection = "Compare the paired and stacked versions at the
            transition. Check reading order and physical type size on each of
            the matched display profiles.";
        :>> related = "IF-READ-02 IF-VIEW-01 IF-VIEW-02 IF-SIZE-01";
        :>> evidence = "project";
    }

    metadata <P091> entryP091 : Practice
        about InterfaceBaseline::mandatory::exposition::reasoning {
        :>> heading = "Make a complete first frame";
        :>> selector = "scripts=off feature=figure";
        :>> technique = "Select a concrete input and show the result, units,
            assumptions and decisive intermediate state in document order.
            Supply an equivalent table or a short trace where a single frame
            cannot explain a change.";
        :>> rationale = "An inactive control can imply that important evidence
            is waiting behind an unavailable action.";
        :>> inspection = "Follow the example on paper or with scripts blocked.
            Confirm that the initial reading matches the same input with scripts
            enabled and that commands which cannot work have disappeared.";
        :>> related = "IF-STORY-03 IF-PLATE-06 IF-PLATE-07 IF-ACC-10";
        :>> evidence = "D58 D67";
    }

    metadata <P092> entryP092 : Practice
        about InterfaceBaseline::mandatory::figurePractice::manipulation {
        :>> heading = "Separate command, change and result";
        :>> selector = "scripts=on kind=live|trace|exercise";
        :>> technique = "Name the quantity a control changes and give its
            current value. Keep the changed mark next to its reference. Let the
            result persist after the pointer moves away. During playback group
            the changing display, controls and live readings. Pause when they
            leave view, even if a reference table remains visible.";
        :>> rationale = "A fleeting flash can show that something happened while
            concealing which comparison settled the question.";
        :>> inspection = "Work by keyboard from the untouched state through a
            boundary value and back. Repeat with reduced motion. For timed
            examples, resize the masthead during playback. Scroll away and
            back and check that only a reader command resumes the trace.";
        :>> related = "IF-PLATE-07 IF-READ-04 IF-ACC-04 IF-ACC-06 IF-ACC-07";
        :>> evidence = "D66 D68";
    }

    metadata <P093> entryP093 : Practice
        about InterfaceBaseline::mandatory::figurePractice::reproduction {
        :>> heading = "Preserve a figure on the printed leaf";
        :>> selector = "medium=print feature=figure";
        :>> technique = "Put the question, key and result on the same sheet when
            possible. Repeat column labels on a long table. Replace timed steps
            with a small sequence of decisive states and remove live commands.";
        :>> rationale = "An isolated page may have no preceding screen, visible
            background fills or working links.";
        :>> inspection = "Examine the paginated A4 proof at delivery size. Check
            ordinary labels at 8 pt or larger, script proportions and marks
            after conversion to black ink. Record physical printer tests
            separately.";
        :>> related = "IF-PLATE-05 IF-QA-01 IF-COL-04";
        :>> evidence = "D46 D67";
    }

    metadata <P094> entryP094 : Practice
        about InterfaceBaseline::mandatory::readingExperience::frontPage {
        :>> heading = "Let a reader predict the destination";
        :>> selector = "feature=navigation|cover";
        :>> technique = "Keep the question or article title visible as the link.
            Pair it with an illustration whose subject remains recognisable at
            thumbnail size. Use the same subject at the landing page and in the
            index.";
        :>> rationale = "A vivid thumbnail helps retrieval only when the reader
            can still distinguish subject, category and action.";
        :>> inspection = "Read the links with images absent. Try a search with
            no matches and recover from it by keyboard. Follow the same article
            from its topic and from the front page.";
        :>> related = "IF-READ-01 IF-READ-05 IF-ACC-03";
        :>> evidence = "D56 D57";
    }

    metadata <P095> entryP095 : Practice
        about InterfaceBaseline::mandatory::readingExperience::notation {
        :>> heading = "Keep the exact line available";
        :>> selector = "feature=listing";
        :>> technique = "Keep the line number in a separate gutter. Associate an
            emphasized line with the sentence that names it, using a rule as
            well as a fill. Preserve indentation and literal whitespace when a
            line wraps visually.";
        :>> rationale = "A gutter that enters the clipboard changes the example.
            A syntactic colour that doubles as a warning can give an ordinary
            token an unintended meaning.";
        :>> inspection = "Copy a range including a blank line. Compare it byte
            for byte with the example. Check highlighted tokens and the focus
            edge over both marked and plain backgrounds.";
        :>> related = "IF-READ-03 IF-TYP-03 IF-CON-04 IF-COL-04";
        :>> evidence = "D63 D64";
    }

    metadata <P096> entryP096 : Practice
        about InterfaceBaseline::mandatory::accessibleUse::figureAlternatives {
        :>> heading = "Choose what a transcript must preserve";
        :>> selector = "feature=figure task=understand|predict";
        :>> technique = "For an animated explanation describe the order, the
            first divergence and the state at which the answer is known. If the
            reader is solving a problem, put the answer in the same stage as the
            visual solution.";
        :>> rationale = "An alternative that names the answer before the
            exercise removes the opportunity to predict it.";
        :>> inspection = "Read only the transcript. Locate the same givens and
            decision point as in the visual sequence. Check synchronization and
            captions if narration accompanies it.";
        :>> related = "IF-ACC-10 IF-ACC-11 IF-STORY-03";
        :>> evidence = "D58 D67";
    }

    metadata <P097> entryP097 : Practice
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> heading = "Choose the first thing to read";
        :>> selector = "feature=prose form=brief|tutorial|history";
        :>> technique = "Give the section a question. Name the evidence that
            settles it and write down what a reader could conclude on paper.
            Lead with the premise if a figure needs explanation. Lead with
            the figure if the task begins by inspecting a pattern.";
        :>> rationale = "A question about which column changes requires
            different preparation from a question about why it changes.";
        :>> inspection = "Enter by the section link. Follow the document in
            one column, then at full width. Check that the first useful
            observation is available before the conclusion in both orders.";
        :>> related = "IF-STORY-01 IF-STORY-03 IF-READ-02 IF-LAY-03";
        :>> evidence = "project";
    }

    metadata <P098> entryP098 : Practice
        about InterfaceBaseline::mandatory::figurePractice::manipulation {
        :>> heading = "Let the reader recover the reference";
        :>> selector = "scripts=on kind=live|trace|exercise";
        :>> technique = "Say which inputs the prose assumes. In a comparison
            keep the original and changed values aligned or label both beside
            each quantity. Offer a direct return to the example. Keep an
            inspection separate from an edit to the inputs. Keep a short
            result together beside its controls. Move the timestamp to its own
            line or stack labelled parts if space runs out.";
        :>> rationale = "A reader inspecting the cause of a change needs the
            same evidence that prompted the question.";
        :>> inspection = "Choose a case with a different explanation. Inspect
            an intermediate value, change theme and resize the window. Check
            the inputs, progress and local result before resetting.";
        :>> related = "IF-PLATE-07 IF-STORY-03 IF-LAY-07 IF-ACC-05";
        :>> evidence = "D60 D66";
    }

    metadata <P099> entryP099 : Practice
        about InterfaceBaseline::mandatory::figurePractice::routing {
        :>> heading = "Separate the playhead from the events";
        :>> selector = "scripts=on family=timing";
        :>> technique = "Give synchronised traces a single model time. At
            each animation frame sample elapsed time from a monotonic clock.
            Move the cursor between events. Read discrete outputs at the most
            recent event. Rebase the clock on pause, seek and rate changes.";
        :>> rationale = "A continuous cursor shows the wait between logical
            changes. A sloping edge could suggest a measured voltage ramp.";
        :>> inspection = "Seek halfway between two changes. Compare the
            cursor and digits with playback paused at the same instant. Try
            two rates, hide the page and check manual event steps with
            reduced motion. Release inactive loops and observers.";
        :>> related = "IF-PLATE-04 IF-PLATE-06 IF-LAY-08 IF-ACC-07 IF-ACC-10";
        :>> evidence = "D67 D68 D71";
    }

    metadata <P100> entryP100 : Practice
        about InterfaceBaseline::mandatory::readingExperience::continuity {
        :>> heading = "Distinguish the landing place from the next action";
        :>> selector = "feature=navigation";
        :>> technique = "Mark a destination heading at its leading edge.
            Reserve the link treatment for an action. Name the first thing
            a reader reaches. Give stills and experiments short, distinctive
            names that work in Examples and Search. Extract each visible
            number, role and caption for that same entry. At the end,
            explain the connection to the next story and leave a route back
            to the complete index.";
        :>> rationale = "A reader arriving from a saved address may have
            missed both the page introduction and the site navigation.";
        :>> inspection = "Follow the current address and its older alias by
            keyboard. Search for the visible example label with different
            punctuation. Check the landing position below sticky navigation.
            Compare the location marker with nearby links in forced colours.
            Remove the recommendation and find the index.";
        :>> related = "IF-READ-05 IF-READ-04 IF-ACC-03 IF-COL-05";
        :>> evidence = "D57 D62";
    }

    metadata <P101> entryP101 : Practice
        about InterfaceBaseline::mandatory::readingExperience::notation {
        :>> heading = "Measure the tallest result as well as the longest";
        :>> selector = "feature=equation";
        :>> technique = "Leave the full height of an expression available
            inside a local horizontal scroller. Include superscripts,
            subscripts and the space consumed by a classic scrollbar.";
        :>> rationale = "A vertical scrollbar beside a short result suggests
            that another line of the calculation is hidden.";
        :>> inspection = "Wait for fonts, then compare content and viewport
            dimensions on both axes. Check a short result and a long
            expansion at ordinary and enlarged sizes. Inspect the first and
            last glyphs and the annotations with scripting disabled.";
        :>> related = "IF-READ-03 IF-TYP-05 IF-ACC-08 IF-ACC-09";
        :>> evidence = "D65";
    }

    metadata <P102> entryP102 : Practice
        about InterfaceBaseline::mandatory::composition::proximity {
        :>> heading = "Review a gap in the worked example";
        :>> selector = "width=wide feature=prose";
        :>> technique = "Group short related passages under one heading.
            Pair a claim with the example that tests it. After a full
            experiment restore both tracks immediately for the result and
            its interpretation. Reserve deliberate pauses for prediction
            or reflection.";
        :>> rationale = "Filling a column with repeated evidence can make a
            reader search for a difference where none exists.";
        :>> inspection = "Read left then right and through the next heading.
            Check both first lines and any unsupported run, even a short
            one. Measure both sides of the pair. For gaps as tall as the
            viewport below the pinned header, record the state, dimensions
            and reason to keep, split or move the material. Check stacked
            order too. Release sticky evidence at the section end, in print
            or when it exceeds the available height.";
        :>> related = "IF-LAY-07 IF-READ-02 IF-QA-08 IF-QA-09";
        :>> evidence = "project";
    }

    metadata <P103> entryP103 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::caseHistory {
        :>> heading = "Keep the event separate from its explanation";
        :>> selector = "topic=accident-analysis";
        :>> technique = "Mark which observations came from the people present,
            which were reported later and which steps an investigator inferred.
            Track the date of each event separately from the date a report was
            received.";
        :>> rationale = "A repeated account can look like independent
            corroboration. A fault demonstrated at one installation can appear
            to explain an entire series.";
        :>> inspection = "Choose a diagnosis and trace it back through the
            citations. Identify shared sources. Check which events still have
            no established initiating cause and which outcomes are disputed.";
        :>> related = "IF-SWQ-01 IF-SWQ-03 IF-STORY-04";
        :>> evidence = "D75 D76 D77";
    }

    metadata <P104> entryP104 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::sharedState {
        :>> heading = "Follow each observer’s version";
        :>> selector = "topic=accident-analysis|concurrency
            family=record|sequence";
        :>> technique = "Draw a shared value once. Retain local copies beside
            their readers and show when each copy was taken. Separate a
            completed check from any later change that could invalidate it.";
        :>> rationale = "Updating every displayed copy at once hides the
            interval during which a reader can act on an old result.";
        :>> inspection = "Pause before and after one edit. Ask which stored
            values changed, which earlier decision remains visible and what
            evidence would still justify it. Use named events where exact
            durations are unknown.";
        :>> related = "IF-SWQ-04 IF-SWQ-03 IF-PLATE-06 IF-PLATE-07";
        :>> evidence = "D78";
    }

    metadata <P105> entryP105 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::torqueSnapshot {
        :>> heading = "Check the pair before the answer";
        :>> selector = "topic=concurrency family=matrix task=manipulate|predict";
        :>> technique = "Label the writer and reader operations in their
            original order. Tag each field with the publication it came from.
            Compute the control output only after recording the observed
            pair.";
        :>> rationale = "A mixed request and limit may produce exactly the
            output expected from a coherent command. Validating only the output
            would miss the inconsistency.";
        :>> inspection = "Trace the two mixed snapshots. Inspect both the
            update and the copy to establish whether one protection boundary
            encloses each whole operation. State which schedules the example
            admits.";
        :>> related = "IF-SWQ-05 IF-SWQ-06 IF-PLATE-03 IF-STORY-04";
        :>> evidence = "D78";
    }

    metadata <P106> entryP106 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::taskTiming {
        :>> heading = "Account for time spent waiting";
        :>> selector = "topic=real-time family=schedule";
        :>> technique = "Mark release, first access to the shared resource,
            acquisition, completion and deadline when they affect the
            comparison. Keep a single time scale across scheduling policies. If
            only the order is known, use an event sequence instead.";
        :>> rationale = "Raising a holder’s priority can change who runs while
            a job is blocked. Short computation alone cannot guarantee a
            deadline.";
        :>> inspection = "Hold the work and arrival times fixed. Identify each
            task that is able to run and its effective priority at the instant
            the resource is acquired and when another task first needs it.";
        :>> related = "IF-SWQ-07 IF-SWQ-08 IF-PLATE-03 IF-LAY-08";
        :>> evidence = "D09 D80 D81";
    }

    metadata <P107> entryP107 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::executionBoundary {
        :>> heading = "Locate the exclusion boundary";
        :>> selector = "topic=real-time family=map|matrix";
        :>> technique = "Name the data owner and all participants. For an
            application example trace one runnable through the configured RTE
            to its task and core. Show what protects the access and which
            assumption the illustration makes about its implementation.";
        :>> rationale = "A component diagram can hide readers in another
            context. A resource ceiling can affect scheduling locally while
            another core continues to execute.";
        :>> inspection = "Trace the writer and reader through the same data
            area. Check the effect of moving one access into an interrupt or to
            another core. Identify what must be checked in the generated
            configuration.";
        :>> related = "IF-SWQ-08 IF-SWQ-06 IF-STORY-04";
        :>> evidence = "D79 D80 D81";
    }

    metadata <P108> entryP108 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::releaseEvidence {
        :>> heading = "Test what a passing result can justify";
        :>> selector = "topic=software-assurance family=evidence|message";
        :>> technique = "Write the decision and the missing evidence beside the
            observation. Trace the risk to a specific version, test setup and
            expected response. Identify the events a passing run did not
            exercise.";
        :>> rationale = "Matching a requirement ID to a test ID leaves the
            actual sequence and timing unchecked. A delayed reply after restart
            can invalidate a decision supported by an earlier run.";
        :>> inspection = "Alter one assumption, such as retained identity
            across restart. Ask which result still applies, what the next test
            should observe, and what must remain on hold pending review.";
        :>> related = "IF-SWQ-10 IF-SWQ-09 IF-STORY-04";
        :>> evidence = "D82 D83 D84";
    }

    metadata <P109> entryP109 : Practice
        about InterfaceBaseline::mandatory::softwareQuality::caseHistory {
        :>> heading = "Compare a correct calculation with a faulty decision";
        :>> selector = "topic=software-quality feature=prose";
        :>> technique = "Start with the physical consequence of a decision.
            Keep the calculation fixed and change when its inputs are read.
            Name the condition that must hold when the result takes effect.
            Ask what evidence a reviewer would need to check it.";
        :>> rationale = "A reader can check every calculation and still miss
            the assumption that its inputs belong to one command.";
        :>> inspection = "Trace one counterexample from the inputs to the
            decision. Mark the point where the historical account ends and
            the teaching assumptions begin. State the limits of the proposed
            protection.";
        :>> related = "IF-SWQ-01 IF-SWQ-05 IF-SWQ-10 IF-STORY-04";
        :>> evidence = "D75 D83 D84";
    }
}
