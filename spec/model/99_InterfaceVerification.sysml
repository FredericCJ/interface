// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package InterfaceVerification {
    doc /*
     * Verification objectives trace to individual requirement usages. Each case
     * describes planned evidence collection. None asserts a verdict or executes
     * a browser, performs an audit or attests to conformance.
     */
    private import InterfaceSystem::*;
    private import VerificationCases::*;

    verification def CheckIdentity {
        doc /*
         * Inspect the masthead, article bylines and public author information. Follow all three
         * labelled profile links and compare their destinations with the requested URLs. Review
         * attribution across both article formats.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.identity.titleText;
            verify InterfaceBaseline::mandatory.identity.byline;
            verify InterfaceBaseline::mandatory.identity.soleWriter;
            verify InterfaceBaseline::mandatory.identity.linkedIn;
            verify InterfaceBaseline::mandatory.identity.githubProfile;
            verify InterfaceBaseline::mandatory.identity.orcidProfile;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-ID'> checkIdentity : CheckIdentity {
        subject candidate : Interface = blog;
    }

    verification def CheckEditorialScope {
        doc /*
         * Review the publication description and article catalogue together. Inspect a short
         * piece and a long explanation for their purposes, level of detail, integration of
         * technical figures and relevance to the public readership.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.editorialScope.publicAudience;
            verify InterfaceBaseline::mandatory.editorialScope.technicalFocus;
            verify InterfaceBaseline::mandatory.editorialScope.historicalFocus;
            verify InterfaceBaseline::mandatory.editorialScope.operationalTopics;
            verify InterfaceBaseline::mandatory.editorialScope.shortArticles;
            verify InterfaceBaseline::mandatory.editorialScope.inDepthArticles;
            verify InterfaceBaseline::mandatory.editorialScope.technicalReading;
            verify InterfaceBaseline::mandatory.editorialScope.confidentialContext;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-ED'> checkEditorialScope : CheckEditorialScope {
        subject candidate : Interface = blog;
    }

    verification def CheckPlatform {
        doc /*
         * Inspect the Astro configuration, output and GitHub Pages publication location. Compare
         * the tracked licence text and file headers with the project licensing policy. Review
         * README headings in the current source tree.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.platform.astro;
            verify InterfaceBaseline::mandatory.platform.pages;
            verify InterfaceBaseline::mandatory.platform.repository;
            verify InterfaceBaseline::mandatory.platform.licence;
            verify InterfaceBaseline::mandatory.platform.spdxHeaders;
            verify InterfaceBaseline::mandatory.platform.licenceException;
            verify InterfaceBaseline::mandatory.platform.readmeScope;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-PLT'> checkPlatform : CheckPlatform {
        subject candidate : Interface = blog;
    }

    verification def CheckChangeControl {
        doc /*
         * Inspect author and committer fields and Conventional Commits subjects of commits made
         * for Interface. Match each post-initialisation change to a temporary source branch and
         * pull request. Check the initial commit separately against its one-time authorisation.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.changeControl.authorIdentity;
            verify InterfaceBaseline::mandatory.changeControl.committerIdentity;
            verify InterfaceBaseline::mandatory.changeControl.conventionalCommits;
            verify InterfaceBaseline::mandatory.changeControl.temporaryBranch;
            verify InterfaceBaseline::mandatory.changeControl.pullRequest;
            verify InterfaceBaseline::mandatory.changeControl.noDirectPush;
            verify InterfaceBaseline::mandatory.changeControl.initialCommit;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-SCM'> checkChangeControl : CheckChangeControl {
        subject candidate : Interface = blog;
    }

    verification def CheckComposition {
        doc /*
         * Inspect the entry point, hierarchy, comparison, action and supporting
         * details in full and split windows. Check purpose for each ornament or
         * motion. On every article compare heading rules with the body edges,
         * numbers with Contents and keyboard order with the intended sequence.
         * Verify that a following paragraph keeps its edge and a centred
         * reflection occupies a whole section. At 1920, 2160 and 2560 CSS
         * pixels inspect runs of unpaired material and excess height on either
         * side of a pair. For each gap at least as tall as the viewport below
         * the masthead, record the section, state, dimensions, whether to keep,
         * split or move it and why. Separate deliberate pauses, references and
         * reading-only passages from gaps in the evidence. Treat height as a
         * review prompt. At 1280, 960 and 320 check the question, evidence and
         * answer in order.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.composition.authoredSurfaces;
            verify InterfaceBaseline::mandatory.composition.rapidOrientation;
            verify InterfaceBaseline::mandatory.composition.readingOrder;
            verify InterfaceBaseline::mandatory.composition.grouping;
            verify InterfaceBaseline::mandatory.composition.hierarchy;
            verify InterfaceBaseline::mandatory.composition.visualNoise;
            verify InterfaceBaseline::mandatory.composition.proximity;
            verify InterfaceBaseline::mandatory.composition.functionalDecoration;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-LAY'> checkComposition : CheckComposition {
        subject candidate : Interface = blog;
    }

    verification def CheckPalette {
        doc /*
         * Inventory the authored foregrounds, surfaces, controls, diagrams and states. Record
         * the meaning of each chromatic colour. Remove hue and independently identify statuses,
         * links, series and selections. Inspect any conflicts between palette and data fidelity.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.palette.foundation;
            verify InterfaceBaseline::mandatory.palette.paletteExclusions;
            verify InterfaceBaseline::mandatory.palette.colourSemantics;
            verify InterfaceBaseline::mandatory.palette.independentCues;
            verify InterfaceBaseline::mandatory.palette.readerPriority;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-COL'> checkPalette : CheckPalette {
        subject candidate : Interface = blog;
    }

    verification def CheckContrast {
        doc /*
         * For every theme, inspect final composited colour pairs, including interactive states
         * and the least favourable region behind variable content. Calculate WCAG contrast from
         * relative luminance. Compare unrounded ratios with the applicable limits and record
         * pair, location, state and result.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.contrast.allText;
            verify InterfaceBaseline::mandatory.contrast.nonText;
            verify InterfaceBaseline::mandatory.contrast.contrastScope;
            verify InterfaceBaseline::mandatory.contrast.measurement;
            verify InterfaceBaseline::mandatory.contrast.variableSurface;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::analyze;
        }
    }

    verification <'IV-CON'> checkContrast : CheckContrast {
        subject candidate : Interface = blog;
    }

    verification def CheckTypography {
        doc /*
         * Inspect body text, headings, symbols, inline and block code, data readouts, formulae,
         * diagram labels and captions in the rendered site. Check computed font families and
         * actual loaded glyphs at final sizes and viewing distances. Include a fraction,
         * exponent and subscript where available.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.typography.typeRoles;
            verify InterfaceBaseline::mandatory.typography.proseFace;
            verify InterfaceBaseline::mandatory.typography.codeFace;
            verify InterfaceBaseline::mandatory.typography.serifFace;
            verify InterfaceBaseline::mandatory.typography.mathTypesetting;
            verify InterfaceBaseline::mandatory.typography.glyphCoverage;
            verify InterfaceBaseline::mandatory.typography.finalSize;
            verify InterfaceBaseline::mandatory.typography.typeExclusions;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-TYP'> checkTypography : CheckTypography {
        subject candidate : Interface = blog;
    }

    verification def CheckTechnicalGraphics {
        doc /*
         * Compare each technical figure with its source data and task. Inspect quantities,
         * scales, legends, units and uncertainty. Check for spurious visual features and
         * perceptual order. Inspect boundary discrimination at publication size and record any
         * unresolved encoding conflict.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.technicalGraphics.representation;
            verify InterfaceBaseline::mandatory.technicalGraphics.dataFidelity;
            verify InterfaceBaseline::mandatory.technicalGraphics.quantities;
            verify InterfaceBaseline::mandatory.technicalGraphics.categories;
            verify InterfaceBaseline::mandatory.technicalGraphics.sequential;
            verify InterfaceBaseline::mandatory.technicalGraphics.diverging;
            verify InterfaceBaseline::mandatory.technicalGraphics.cyclic;
            verify InterfaceBaseline::mandatory.technicalGraphics.perceptualOrder;
            verify InterfaceBaseline::mandatory.technicalGraphics.colourKey;
            verify InterfaceBaseline::mandatory.technicalGraphics.normalisation;
            verify InterfaceBaseline::mandatory.technicalGraphics.alternativeEncoding;
            verify InterfaceBaseline::mandatory.technicalGraphics.conflictReport;
            verify InterfaceBaseline::mandatory.technicalGraphics.markSeparation;
            verify InterfaceBaseline::mandatory.technicalGraphics.categoryLoad;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::analyze;
        }
    }

    verification <'IV-FIG'> checkTechnicalGraphics : CheckTechnicalGraphics {
        subject candidate : Interface = blog;
    }

    verification def CheckAccessibleUse {
        doc /*
         * Assess applicable WCAG 2.2 A and AA criteria across complete pages
         * and processes. Traverse every control by keyboard, inspect the
         * accessibility tree and alternatives, and review focus and interaction
         * states under colour and zoom overrides. Test both motion preferences.
         * Check the play command retains focus as it changes between start,
         * pause and resume. Seek while paused. Hide the page and scroll the
         * experiment out of view separately. Confirm no automatic restart or
         * per-frame announcements. Compare the printed and script-free sequence
         * with the live results. For each player, including all 16 in the
         * seven-article edition, check which elements can keep playback active.
         * Leave only static material visible. Test a short window in both
         * themes and resize the masthead. Preserve the paused state on
         * returning.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.accessibleUse.wcag;
            verify InterfaceBaseline::mandatory.accessibleUse.semantics;
            verify InterfaceBaseline::mandatory.accessibleUse.linkPurpose;
            verify InterfaceBaseline::mandatory.accessibleUse.keyboard;
            verify InterfaceBaseline::mandatory.accessibleUse.visibleFocus;
            verify InterfaceBaseline::mandatory.accessibleUse.hover;
            verify InterfaceBaseline::mandatory.accessibleUse.adaptation;
            verify InterfaceBaseline::mandatory.accessibleUse.reflow;
            verify InterfaceBaseline::mandatory.accessibleUse.spatialException;
            verify InterfaceBaseline::mandatory.accessibleUse.figureAlternatives;
            verify InterfaceBaseline::mandatory.accessibleUse.complexFigures;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::test;
        }
    }

    verification <'IV-ACC'> checkAccessibleUse : CheckAccessibleUse {
        subject candidate : Interface = blog;
    }

    verification def CheckViewportCoverage {
        doc /*
         * Run all pages at the ten specified display and scaling profiles.
         * Check text, figures, interactions, controls and reflow. Measure full
         * outer coverage and equal inner margins across header, main and
         * footer. Use a gutter of 4vw bounded by 1rem and 4rem. Limit frames to
         * 100rem on articles and 88rem elsewhere. Collapse the rail below 52rem
         * of usable width. Otherwise reserve 14rem and a 2rem gap. Below 64rem
         * of remaining body width stack ordinary pairs and dense experiments in
         * source order. At or above this threshold allow a 2rem gap. Give the
         * first track of an ordinary pair the lesser of 52% of the body and
         * 30em. For dense experiments allocate the lesser of 56rem and body
         * width minus 26rem to the primary panel. Count each outer inset once.
         * Give comparable traces equal widths and scales or stack with aligned
         * axes. Limit compact tools to 32rem and the adder opener to 30rem.
         * Measure nested text and controls at each frame, body and component
         * transition and one CSS pixel on either side, including classic
         * scrollbars. Only outer margins grow beyond the wide limit. Reject
         * hidden overflow.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.viewportCoverage.fullWidth;
            verify InterfaceBaseline::mandatory.viewportCoverage.optimisedRendering;
            verify InterfaceBaseline::mandatory.viewportCoverage.full14Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.full27Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.full24Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.half27Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.half14Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.half24Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.scaledFull14Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.scaledFull27Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.scaledHalf27Coverage;
            verify InterfaceBaseline::mandatory.viewportCoverage.scaledHalf14Coverage;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::test;
        }
    }

    verification <'IV-VIEW'> checkViewportCoverage : CheckViewportCoverage {
        subject candidate : Interface = blog;
    }

    verification def CheckPhysicalTextSize {
        doc /*
         * On each paired display with the same font, element, browser settings and screen
         * density, compare the computed CSS font size multiplied by the effective device pixels
         * per CSS pixel. Confirm the resulting physical size. Repeat for headings, prose,
         * captions, labels, formulae and code wherever present. Reader zoom and explicit text
         * enlargement remain effective.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.physicalTextSize.scaledFull14Text;
            verify InterfaceBaseline::mandatory.physicalTextSize.scaledFull27Text;
            verify InterfaceBaseline::mandatory.physicalTextSize.scaledHalf27Text;
            verify InterfaceBaseline::mandatory.physicalTextSize.scaledHalf14Text;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::test;
        }
    }

    verification <'IV-SIZE'> checkPhysicalTextSize : CheckPhysicalTextSize {
        subject candidate : Interface = blog;
    }

    verification def CheckReviewDuties {
        doc /*
         * Review the recorded inspection of actual renderings, the ten-profile
         * and four-pair results, the combined spacing override, accessibility
         * tests and defect dispositions. Check availability notes and verify
         * that the delivery note is separate from ordinary site content. Before
         * the checks are opened, ask a reader to locate the stopping point of
         * the TCP divider and to show a half-adder row where OR and XOR
         * disagree. Record the reader’s answers separately or state that no
         * response has been observed.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.reviewDuties.finalInspection;
            verify InterfaceBaseline::mandatory.reviewDuties.hueReview;
            verify InterfaceBaseline::mandatory.reviewDuties.keyboardReview;
            verify InterfaceBaseline::mandatory.reviewDuties.resizeReview;
            verify InterfaceBaseline::mandatory.reviewDuties.reflowReview;
            verify InterfaceBaseline::mandatory.reviewDuties.spacingReview;
            verify InterfaceBaseline::mandatory.reviewDuties.correction;
            verify InterfaceBaseline::mandatory.reviewDuties.orientationReview;
            verify InterfaceBaseline::mandatory.reviewDuties.claimLimits;
            verify InterfaceBaseline::mandatory.reviewDuties.deliveryNote;
            verify InterfaceBaseline::mandatory.reviewDuties.departures;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-QA'> checkReviewDuties : CheckReviewDuties {
        subject candidate : Interface = blog;
    }

    verification def CheckDesignAdvice {
        doc /*
         * Compare the rendering with these recommended starting points. Evaluate the script,
         * audience and content. Record the reason for justified departures from SHOULD
         * provisions. Recommendations are assessed separately from mandatory acceptance.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::recommendations.designAdvice.bodyScale;
            verify InterfaceBaseline::recommendations.designAdvice.lineMeasure;
            verify InterfaceBaseline::recommendations.designAdvice.alignmentAndEmphasis;
            verify InterfaceBaseline::recommendations.designAdvice.directLabels;
            verify InterfaceBaseline::recommendations.designAdvice.labelColour;
            verify InterfaceBaseline::recommendations.designAdvice.scalableFigures;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-REC'> checkDesignAdvice : CheckDesignAdvice {
        subject candidate : Interface = blog;
    }

    verification def CheckStorageCapacity {
        doc /*
         * Compare the same byte count in decimal and binary units. Check ten
         * address inputs against 1,024 one-byte locations and verify the final
         * 24 are distinct. Compare the size column and unit in three command
         * outputs for one file. Inspect the historical labels, operating-system
         * conventions and other causes of discrepancy. Read the static decoder
         * with and without scripts. Verify that 1111101000 selects address 1000
         * without an implied control.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.storageCapacity.discrepancy;
            verify InterfaceBaseline::mandatory.storageCapacity.prefixes;
            verify InterfaceBaseline::mandatory.storageCapacity.history;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-CAP'> checkStorageCapacity : CheckStorageCapacity {
        subject candidate : Interface = blog;
    }

    verification def CheckPlainTextRfcs {
        doc /*
         * Inspect a representative RFC passage and its historical printing
         * constraints. In the simplified header verify 32 positions, a boundary
         * after the first 16 bits and a sequence number across the entire
         * width. Match the form feed to 0C in both views. Check how the article
         * distinguishes today’s plain-text rendering from the full range of
         * publication formats. In split and stacked views check the question,
         * grid and optional explanation in order. Open the check by keyboard
         * with scripts blocked and verify its printed answer. Compare the same
         * characters and spaces in both fonts, keeping the grid as the bit
         * reference.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.plainTextRfcs.plainText;
            verify InterfaceBaseline::mandatory.plainTextRfcs.heritage;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-RFC'> checkPlainTextRfcs : CheckPlainTextRfcs {
        subject candidate : Interface = blog;
    }

    verification def CheckDigitalAddition {
        doc /*
         * Start the half adder at 01 and check that the prediction precedes the
         * worked 11 answer on screen and paper. Test all eight full-adder rows.
         * Compare 101 with 111. Carry stays one, its source changes from H to G
         * and sum changes from zero to one. Test 000 and 111 at either screen
         * edge by keyboard and pointer at widths 320, 390, 1363 and 1600. After
         * fonts load measure row movement, feedback, selected borders and
         * scroll position separately. Require at most 1 CSS pixel of movement,
         * visible local feedback, unchanged focus and a direct return to the
         * circuit. Include 320 by 690 at 200% text with a 15px scrollbar, both
         * themes and forced colours. Record browser, fonts and operating system
         * when comparing Chromium 156 and 158. Try each four-bit preset and its
         * local check. Inspect the guidance after editing and switching widths.
         * With four and eight bits pause midway and inspect known and pending
         * stages. Check the unchanged mask, Resume, a single next step and
         * reset on input edit. At each integer and half delay from 0 to 8
         * compare both traces, readings and event tables. At 3.5 expect the
         * state at 3. Check direct seek, rate changes, pause, resume and replay
         * against a controlled clock. Between 7 and 8, 1111 changes from 0 |
         * 0000 to 1 | 0000 and 1011 holds 0 | 1100. Check that each prompt
         * admits its result. With one and both plots, start at 3.5, scroll to
         * the tables alone, sample on pause and advance two seconds. Confirm
         * unchanged time, cursor and digits and an explicit Resume on return.
         * At 320 by 780, 390 by 844 and 1920 by 900 use Previous and Next to
         * compare both results at ticks 7 and 8 in the same reading area. At
         * 200% text check all bits, labels and 44px targets.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.digitalAddition.halfAdder;
            verify InterfaceBaseline::mandatory.digitalAddition.fullAdder;
            verify InterfaceBaseline::mandatory.digitalAddition.rippleCarry;
            verify InterfaceBaseline::mandatory.digitalAddition.illustration;
            verify InterfaceBaseline::mandatory.digitalAddition.demonstrator;
            verify InterfaceBaseline::mandatory.digitalAddition.learningLayout;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::demo;
        }
    }

    verification <'IV-ADD'> checkDigitalAddition : CheckDigitalAddition {
        subject candidate : Interface = blog;
    }

    verification def CheckNumberRepresentation {
        doc /*
         * Flip the top bit of 80000000 hexadecimal. Check the two readings of
         * −0 against their new zeros and both former nonzero integers against
         * their new zeros. Reset directly. Follow inversion and addition of one
         * through the cancellation 0011 + 1101 = 1 | 0000. Check subtraction
         * with the adder. Verify the point shift for 13.25, both IEEE formats
         * and the limits of the implicit bit. Try all five words in both
         * directions and after reset. Compare FFFFFFFF with 7FFFFFFF. Both have
         * an all-ones exponent and nonzero fraction. Check both NaN readings
         * and the prompt. Inspect both ties next to the rounding rule.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.numberRepresentation.unsignedValues;
            verify InterfaceBaseline::mandatory.numberRepresentation.signedMagnitude;
            verify InterfaceBaseline::mandatory.numberRepresentation.twosComplement;
            verify InterfaceBaseline::mandatory.numberRepresentation.subtraction;
            verify InterfaceBaseline::mandatory.numberRepresentation.floatingPoint;
            verify InterfaceBaseline::mandatory.numberRepresentation.implicitBit;
            verify InterfaceBaseline::mandatory.numberRepresentation.floatingHardware;
            verify InterfaceBaseline::mandatory.numberRepresentation.vocabulary;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::analyze;
        }
    }

    verification <'IV-NUM'> checkNumberRepresentation : CheckNumberRepresentation {
        subject candidate : Interface = blog;
    }

    verification def CheckProgrammingModels {
        doc /*
         * Compare the type widths and common target environments in the
         * illustrations. Follow a portable-programming example across all three
         * models. Reproduce offsets and stride from the selected layout and
         * compare them with the labelled listing. Distinguish model choice, ISA
         * constraints and Windows compatibility. Compare stride before and
         * after reordering members beside the padding explanation. Confirm that
         * the full offsets remain beside the corresponding offsetof calls.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.programmingModels.threeModels;
            verify InterfaceBaseline::mandatory.programmingModels.environment;
            verify InterfaceBaseline::mandatory.programmingModels.commonTargets;
            verify InterfaceBaseline::mandatory.programmingModels.windowsChoice;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::analyze;
        }
    }

    verification <'IV-ABI'> checkProgrammingModels : CheckProgrammingModels {
        subject candidate : Interface = blog;
    }

    verification def CheckSenderInvestigation {
        doc /*
         * Distinguish the peer, envelope, visible author, signer and reply
         * destination. Inspect each DNS lookup and its limits. Reach the
         * alignment exercise by reading and by its fragment. Check Original,
         * Vendor only, then Subdomain under relaxed and strict alignment, with
         * and without scripting. Before Exercise 4 compare the two mailbox
         * domains and check which role could identify the customer. Compare
         * registration results. Match all four findings to the worksheet and
         * decide how to confirm a consequential request independently.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.senderInvestigation.readerGuide;
            verify InterfaceBaseline::mandatory.senderInvestigation.identities;
            verify InterfaceBaseline::mandatory.senderInvestigation.spfPolicy;
            verify InterfaceBaseline::mandatory.senderInvestigation.dkimSignature;
            verify InterfaceBaseline::mandatory.senderInvestigation.dmarcAlignment;
            verify InterfaceBaseline::mandatory.senderInvestigation.arcChain;
            verify InterfaceBaseline::mandatory.senderInvestigation.brandIndicators;
            verify InterfaceBaseline::mandatory.senderInvestigation.daneTransport;
            verify InterfaceBaseline::mandatory.senderInvestigation.stsTransport;
            verify InterfaceBaseline::mandatory.senderInvestigation.confirmedReverse;
            verify InterfaceBaseline::mandatory.senderInvestigation.smtpGreeting;
            verify InterfaceBaseline::mandatory.senderInvestigation.mailExchange;
            verify InterfaceBaseline::mandatory.senderInvestigation.reputation;
            verify InterfaceBaseline::mandatory.senderInvestigation.dnsIntegrity;
            verify InterfaceBaseline::mandatory.senderInvestigation.registration;
            verify InterfaceBaseline::mandatory.senderInvestigation.regionalScope;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::demo;
        }
    }

    verification <'IV-MAIL'> checkSenderInvestigation : CheckSenderInvestigation {
        subject candidate : Interface = blog;
    }

    verification def CheckExposition {
        doc /*
         * Read each opening and conclusion together. Reproduce the example,
         * check the cited edition and assumptions, and trace each new term to
         * its explanation. Match every teaching section to its recorded
         * question, evidence, result and fallback. Compare the first requested
         * action in single and paired layouts and the complete worked lesson
         * with scripts disabled.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.exposition.readerQuestion;
            verify InterfaceBaseline::mandatory.exposition.authorVoice;
            verify InterfaceBaseline::mandatory.exposition.reasoning;
            verify InterfaceBaseline::mandatory.exposition.authority;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::inspect;
        }
    }

    verification <'IV-STORY'> checkExposition : CheckExposition {
        subject candidate : Interface = blog;
    }

    verification def CheckFigurePractice {
        doc /*
         * Match each delivered panel to its brief. Review alternative
         * compositions and the reason for the chosen first reading. Distinguish
         * retrospective analysis from observed trials. Inspect screen and print
         * at delivery size before reading the caption. Try the task with the
         * caption covered. Check each mark, number and state against its
         * source, including boundary values and a script-free reading. Change
         * theme and layout during a task. Verify the input, selection and
         * result survive. Report misleading inferences, collisions and open
         * evidence gaps.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.figurePractice.readerTask;
            verify InterfaceBaseline::mandatory.figurePractice.attention;
            verify InterfaceBaseline::mandatory.figurePractice.scales;
            verify InterfaceBaseline::mandatory.figurePractice.routing;
            verify InterfaceBaseline::mandatory.figurePractice.reproduction;
            verify InterfaceBaseline::mandatory.figurePractice.canonicalData;
            verify InterfaceBaseline::mandatory.figurePractice.manipulation;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::analyze;
        }
    }

    verification <'IV-PLATE'> checkFigurePractice : CheckFigurePractice {
        subject candidate : Interface = blog;
    }

    verification def CheckReadingExperience {
        doc /*
         * Inspect all routes, both themes and both catalogue views. Match the
         * featured action to its destination by keyboard and pointer. Test
         * current and historical headings in forced colours as well. Check each
         * example address with and without scripts. Follow an article
         * recommendation and the index link. Also test an article with no
         * suggestion. Inspect controls and feedback at 320, 375, 383, 384 and
         * 390 CSS pixels with a 16px root. Repeat with 200% text, grayscale and
         * print as applicable. After fonts load, measure both scroll ranges of
         * short formulae and the longest binary64 result with classic
         * scrollbars. Derive the expected Examples inventory independently from
         * the figure briefs and separately addressed exercises. In this edition
         * check all 50 figures plus exercises 4 and 7 in the mail article.
         * Search every displayed label, including Timing diagram. Activate each
         * exact match by keyboard and check the fragment below sticky content.
         * Try heading and title queries, both apostrophes in two’s complement
         * and both word separators in ripple-carry. Check counts, empty
         * results, Escape and focus return.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.readingExperience.frontPage;
            verify InterfaceBaseline::mandatory.readingExperience.readingColumn;
            verify InterfaceBaseline::mandatory.readingExperience.notation;
            verify InterfaceBaseline::mandatory.readingExperience.actions;
            verify InterfaceBaseline::mandatory.readingExperience.continuity;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::test;
        }
    }

    verification <'IV-READ'> checkReadingExperience : CheckReadingExperience {
        subject candidate : Interface = blog;
    }

    verification def CheckLocalDelivery {
        doc /*
         * Build from a clean checkout using Docker. Run the same container
         * commands used in Actions and inspect the exported files and served
         * Pages base. Start separate reference and candidate previews and
         * verify the publication guard. Compare matched tasks in both themes at
         * 320, 375, 390, 960, 1080, 1280, 1363, 1920, 2160, 2560 and 3440 CSS
         * pixels. Record the conditions, first action, loss of position,
         * backtracking and ability to explain the result where observed.
         * Distinguish measurements, inspection and reader reports.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.localDelivery.repository;
            verify InterfaceBaseline::mandatory.localDelivery.parity;
            verify InterfaceBaseline::mandatory.localDelivery.preview;
            verify InterfaceBaseline::mandatory.localDelivery.review;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::test;
        }
    }

    verification <'IV-RUN'> checkLocalDelivery : CheckLocalDelivery {
        subject candidate : Interface = blog;
    }

    verification def CheckSoftwareQuality {
        doc /*
         * Compare historical claims with the reports and reconstruction.
         * Check the two beam paths, Tyler edit and distinct Yakima mechanism.
         * Step the shared-state model. For the six abstract orders expect two
         * mixed snapshots, (+80, 80) and (−10, 20), and no mixed pair under
         * whole-command exclusion. Verify the coherent outputs of +20 and −10
         * N·m. Compare the 9 ms and 5 ms finishes with the 6 ms deadline.
         * Check AUTOSAR assumptions against the cited release. Replay a late
         * reply and explain why one passing run cannot settle the restart
         * case. Review the release decision with and without scripts and in
         * print. Compile executable C examples separately from configured API
         * illustrations. Check all 18 figures against their briefs.
         */
        subject candidate : Interface;
        objective {
            verify InterfaceBaseline::mandatory.softwareQuality.caseHistory;
            verify InterfaceBaseline::mandatory.softwareQuality.beamPaths;
            verify InterfaceBaseline::mandatory.softwareQuality.missedEdit;
            verify InterfaceBaseline::mandatory.softwareQuality.sharedState;
            verify InterfaceBaseline::mandatory.softwareQuality.torqueSnapshot;
            verify InterfaceBaseline::mandatory.softwareQuality.mutualExclusion;
            verify InterfaceBaseline::mandatory.softwareQuality.taskTiming;
            verify InterfaceBaseline::mandatory.softwareQuality.executionBoundary;
            verify InterfaceBaseline::mandatory.softwareQuality.currentCommand;
            verify InterfaceBaseline::mandatory.softwareQuality.releaseEvidence;
        }
        metadata VerificationMethod {
            kind = VerificationMethodKind::demo;
        }
    }

    verification <'IV-SWQ'> checkSoftwareQuality : CheckSoftwareQuality {
        subject candidate : Interface = blog;
    }
}
