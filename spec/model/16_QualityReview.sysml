// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package QualityReview {
    private import InterfaceSystem::*;

    requirement def ReviewDutiesRequirements {
        doc /* Pre-delivery inspection and evidence. */
        subject site : Interface;

        requirement <'IF-QA-01'> finalInspection : BlogRequirement {
            doc /*
             * Before delivery, reviewers shall inspect actual rendered output at the intended
             * sizes for contrast, visibility of text and strokes, clipping, overlap, hierarchy
             * and consistency.
             */
            attribute :>> sourceRefs = "V1 U07";
            require constraint {
                doc /*
                 * Each supplied screen or print form has a recorded review at its intended size.
                 * Print inspection applies only when a print form is supplied.
                 */
            }
        }

        requirement <'IF-QA-02'> hueReview : BlogRequirement {
            doc /*
             * The review shall check essential distinctions in grayscale and with relevant
             * colour-vision-deficiency simulations when tools are available.
             */
            attribute :>> sourceRefs = "V2 P4";
            require constraint {
                doc /*
                 * Reviewers record the distinctions assessed, the simulation conditions and any
                 * unavailable checks.
                 */
            }
        }

        requirement <'IF-QA-03'> keyboardReview : BlogRequirement {
            doc /*
             * Reviewers shall check keyboard use, focus and user-selected colours in rendered
             * web outputs.
             */
            attribute :>> sourceRefs = "V2 A1 A2";
            require constraint {
                doc /*
                 * The record covers operation, indication of focus and preservation of
                 * functional distinctions under user overrides.
                 */
            }
        }

        requirement <'IF-QA-04'> resizeReview : BlogRequirement {
            doc /*
             * The review shall verify that content and functions remain available at 200% text
             * enlargement.
             */
            attribute :>> sourceRefs = "V2 A2";
            require constraint { site.textResizeTestPercent == 200 }
            require constraint {
                doc /* At the test enlargement, content and functions remain usable. */
            }
        }

        requirement <'IF-QA-05'> reflowReview : BlogRequirement {
            doc /*
             * The review shall test reflow at an effective width of 320 CSS pixels.
             */
            attribute :>> sourceRefs = "V2 A2";
            require constraint {
                doc /*
                 * The measured effective width is 320 CSS pixels. A 1280 CSS-pixel viewport at
                 * 400% browser zoom is one way to run this test.
                 */
            }
        }

        requirement <'IF-QA-06'> spacingReview : BlogRequirement {
            doc /*
             * The review shall test line height at 1.5 times font size, paragraph spacing at 2
             * times font size, letter spacing at 0.12em and word spacing at 0.16em
             * simultaneously, with the applicable writing-system exceptions of WCAG 1.4.12.
             */
            attribute :>> sourceRefs = "V2 A2";
            require constraint { site.spacingTest.lineHeightFactor == 1.5 }
            require constraint { site.spacingTest.paragraphFactor == 2.0 }
            require constraint { site.spacingTest.letterEm == 0.12 }
            require constraint { site.spacingTest.wordEm == 0.16 }
            require constraint {
                doc /*
                 * Content remains visible and usable with the four overrides active at once.
                 */
            }
        }

        requirement <'IF-QA-07'> correction : BlogRequirement {
            doc /*
             * The publisher shall correct discovered rendering and accessibility failures and
             * explicitly identify checks that could not be performed.
             */
            attribute :>> sourceRefs = "V2";
            require constraint {
                doc /*
                 * The review record distinguishes corrected findings, unresolved limitations and
                 * unavailable checks from successful checks.
                 */
            }
        }

        requirement <'IF-QA-08'> orientationReview : BlogRequirement {
            doc /*
             * Reviewers shall assess whether the intended reader can quickly identify purpose,
             * main sections, the primary comparison or action and the route to supporting
             * detail.
             */
            attribute :>> sourceRefs = "V3 D-OBJ";
            require constraint {
                doc /*
                 * The review identifies how the design supports these tasks without imposing an
                 * invented time threshold.
                 */
            }
        }

        requirement <'IF-QA-09'> claimLimits : BlogRequirement {
            doc /*
             * Empirical comprehension claims shall require user evaluation. Contrast checks
             * alone shall never be represented as full accessibility conformance.
             */
            attribute :>> sourceRefs = "V3 U15 U16";
            require constraint {
                doc /*
                 * Separate actual reader responses, editorial judgement and
                 * automated results. Identify unobserved tasks as open. Record
                 * column allocation, visible frame, alignment and unsupported
                 * reading distances under matched conditions. Inspect the
                 * actual drawing and passage. A measured gap prompts review
                 * and cannot by itself establish reading difficulty or
                 * compliance.
                 */
            }
        }

        requirement <'IF-QA-10'> deliveryNote : BlogRequirement {
            doc /*
             * Where the parent task permits a delivery note, that note shall briefly report
             * measured contrast pairs, checks performed and unresolved limitations separately
             * from the ordinary interface.
             */
            attribute :>> sourceRefs = "V4";
            require constraint {
                doc /*
                 * The note identifies actual foreground and background pairs and outcomes and
                 * remains outside the blog’s normal user interface.
                 */
            }
        }

        requirement <'IF-QA-11'> departures : BlogRequirement {
            doc /*
             * Departures from the visual directive’s SHOULD recommendations shall have
             * task-specific justification.
             */
            attribute :>> sourceRefs = "D-MODE";
            require constraint {
                doc /*
                 * For each departure the review record identifies the recommendation,
                 * circumstances and rationale.
                 */
            }
        }
    }
}
