// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Pilot {
    private import InterfaceSystem::*;

    requirement def ExpositionRequirements {
        doc /* First-person technical teaching. */
        subject site : Interface;

        requirement <'IF-STORY-01'> readerQuestion : BlogRequirement {
            doc /*
             * Each article shall open with an observable engineering question
             * and answer it through one continuous worked example.
             */
            attribute :>> sourceRefs = "U11 DAAS-V U13";
            require constraint {
                doc /*
                 * The conclusion resolves the original case. A brief gives a
                 * reproducible check and a long article develops the mechanism
                 * across relevant layers. For each teaching section record its
                 * question, supporting example or argument, result and fallback
                 * under the section’s stable address.
                 */
            }
        }

        requirement <'IF-STORY-02'> authorVoice : BlogRequirement {
            doc /*
             * The author shall speak in the first person to fellow
             * enthusiasts, with precise terms and economical explanations.
             */
            attribute :>> sourceRefs = "U11";
            require constraint {
                doc /*
                 * Distinguish a personal judgement from a rule. Explain each
                 * unfamiliar term and symbol where the reader first needs it.
                 * Use only documented personal facts.
                 */
            }
        }

        requirement <'IF-STORY-03'> reasoning : BlogRequirement {
            doc /*
             * When a figure offers an experiment, the adjacent text shall give
             * a prediction to make, a change to try and an explanation of the
             * outcome.
             */
            attribute :>> sourceRefs = "U11 DAAS-M U13 U15 U16";
            require constraint {
                doc /*
                 * Identify the reference inputs, ask one prediction and give
                 * the same first action in the text and at the experiment.
                 * Match instructions to the available actions. For a
                 * prediction, keep the outcome and any nearby answer out of
                 * view until the reader completes the task or requests the
                 * solution. Preserve solved demonstrations and a complete
                 * worked path on paper or with scripts blocked.
                 */
            }
        }

        requirement <'IF-STORY-04'> authority : BlogRequirement {
            doc /*
             * An article shall identify which conclusions depend on a
             * standard, a platform choice, sample data or a simplified model.
             */
            attribute :>> sourceRefs = "U11";
            require constraint {
                doc /*
                 * Check source sections and editions against the claims they
                 * support. Reproduce calculations and label fictional material
                 * and limits of inference.
                 */
            }
        }
    }

    requirement def FigurePracticeRequirements {
        doc /* Technical illustration and experimental evidence. */
        subject site : Interface;

        requirement <'IF-PLATE-01'> readerTask : BlogRequirement {
            doc /*
             * Each technical panel shall support one identifiable inference,
             * with a defined reader task and likely misinterpretation.
             */
            attribute :>> sourceRefs = "U11 DAAS-M U13";
            require constraint {
                doc /*
                 * For each figure address record the question, initial
                 * reference, action if any, expected observation, likely
                 * misreading, source, omissions, fallback and verification.
                 * Compare at least two alternative compositions. Explain the
                 * choice through the task and the marks seen first. Identify
                 * retrospective comparisons and open evidence gaps.
                 */
            }
        }

        requirement <'IF-PLATE-02'> attention : BlogRequirement {
            doc /*
             * A figure shall distinguish the focal comparison, its context and
             * its references using at most three levels of emphasis.
             */
            attribute :>> sourceRefs = "U11 DAAS-V";
            require constraint {
                doc /*
                 * Place explanations beside the relevant marks. Keep reference
                 * marks legible. Use a matching sample in any key that cannot
                 * be replaced by a direct label.
                 */
            }
        }

        requirement <'IF-PLATE-03'> scales : BlogRequirement {
            doc /*
             * Comparable panels shall share scales, symbol meanings,
             * orientation and instance positions where these encode the same
             * quantities.
             */
            attribute :>> sourceRefs = "U11 DAAS-L";
            require constraint {
                doc /*
                 * Linear bars begin at zero. Proportional widths match values.
                 * Explain schematic distances, axis changes or gaps and
                 * distinguish counted quantities from physical units.
                 */
            }
        }

        requirement <'IF-PLATE-04'> routing : BlogRequirement {
            doc /*
             * Connectors shall distinguish direction, junctions, crossings and
             * mere association.
             */
            attribute :>> sourceRefs = "U11 DAAS-S";
            require constraint {
                doc /*
                 * Check each junction and open crossing. Preserve signal
                 * direction, logical order and the timing of each transition,
                 * including simultaneous changes.
                 */
            }
        }

        requirement <'IF-PLATE-05'> reproduction : BlogRequirement {
            doc /*
             * Ordinary technical labels shall retain at least one root em on
             * screen and 8 pt in print. First-level scripts shall retain at
             * least 70 percent of the parent size.
             */
            attribute :>> sourceRefs = "U11 DAAS-F";
            require constraint {
                doc /*
                 * Measure after transforms in the intended medium. Recompose
                 * dense panels at narrow widths. Check subscripts, marker
                 * edges, spatial separation and missing glyphs at delivery
                 * size.
                 */
            }
        }

        requirement <'IF-PLATE-06'> canonicalData : BlogRequirement {
            doc /*
             * A calculation, its geometry, initial and changed readouts and
             * descriptive alternative shall agree on the same data and
             * rounding rules.
             */
            attribute :>> sourceRefs = "U11";
            require constraint {
                doc /*
                 * Compare computed output against independent worked values.
                 * Provide a labelled table or explanatory equivalent.
                 * Distinguish measured samples, exhaustive cases and
                 * predictions.
                 */
            }
        }

        requirement <'IF-PLATE-07'> manipulation : BlogRequirement {
            doc /*
             * Interactive figures shall distinguish inputs, selected data,
             * keyboard focus, playback progress and results in every state.
             */
            attribute :>> sourceRefs = "U11 DAAS-V U13";
            require constraint {
                doc /*
                 * Separate a solved initial example from an unanswered trial.
                 * Enable actions only when ready. Keep model inputs, selection,
                 * time and focus independent. Preserve state across theme and
                 * layout changes. For reversible comparisons retain the
                 * previous reading and offer reset. Update the adjacent result
                 * without moving focus or scrolling. Announce committed changes
                 * once, avoid frame-by-frame speech and preserve a legible
                 * printable state.
                 */
            }
        }
    }

    requirement def ReadingExperienceRequirements {
        doc /* Page identity, navigation and visual rhythm. */
        subject site : Interface;

        requirement <'IF-READ-01'> frontPage : BlogRequirement {
            doc /*
             * The home page shall lead with a compact Interface identity and
             * one illustrated engineering question followed by the complete
             * article index.
             */
            attribute :>> sourceRefs = "U11 DAAS-V U13 U16";
            require constraint {
                doc /*
                 * Make the linked title and drawing one keyboard stop. Match
                 * the featured action to its destination. Open catalogue
                 * entries at the article start. Keep abstracts, subjects and
                 * metadata selectable. Align the saved list and grid choices
                 * with the catalogue heading. When a grid of multiple stories
                 * in two or more columns would end with one entry, present the
                 * first as a compact horizontal record. Keep source and focus
                 * order.
                 */
            }
        }

        requirement <'IF-READ-02'> readingColumn : BlogRequirement {
            doc /*
             * On screen, running prose shall have a maximum measure of
             * 32.8 computed em and a default line height of 1.55. Readers
             * shall be able to switch between justified and start-aligned
             * paragraphs when scripts are available.
             */
            attribute :>> sourceRefs = "U11 DAAS-L U13 U16";
            require constraint {
                doc /*
                 * Start at 1.25rem on desktop and 1.0625rem on phones. Justify
                 * all screen paragraphs by default, including introductions,
                 * captions, hints and feedback. Align final lines to the
                 * start. Use language-aware hyphenation. Preserve specialised
                 * alignment for headings, controls, tables, code and
                 * mathematics. Offer a checked Justify paragraphs option in
                 * the footer. Hide it when scripts are blocked. Apply the
                 * stored choice before paint and tolerate unavailable
                 * storage. Honour text and spacing overrides.
                 * Across all four modes keep reading, focus and source order
                 * consistent. Put the explanation first unless the task starts
                 * with inspection. Centre only a complete reflection with its
                 * heading within the reading grid.
                 */
            }
        }

        requirement <'IF-READ-03'> notation : BlogRequirement {
            doc /*
             * The publication shall distinguish prose, mathematics, code, bit
             * fields and changing values by their reading task.
             */
            attribute :>> sourceRefs = "U11 DAAS-F U13";
            require constraint {
                doc /*
                 * Use sans serif reading text, aligned monospace code and
                 * annotated mathematical typesetting. Verify stable digits,
                 * line emphasis and exact copying without line numbers. Reserve
                 * the full height of mathematical scripts and descenders.
                 * Single-line results have no vertical scroll range. Allow
                 * local horizontal scrolling only for genuine excess width.
                 */
            }
        }

        requirement <'IF-READ-04'> actions : BlogRequirement {
            doc /*
             * Dedicated actions shall have a visible target of at least 44 by
             * 44 CSS pixels and a recognisable purpose before hover.
             */
            attribute :>> sourceRefs = "U11 DAAS-S U13";
            require constraint {
                doc /*
                 * Measure a native input with its associated label. Inspect
                 * keyboard focus on selected controls. Exclude inline prose
                 * links. Mark read-only data without action cues. Use a
                 * distinct location marker on current and historical heading
                 * targets. Keep real links recognisable. At phone widths retain
                 * a visible boundary joining active controls to their results.
                 */
            }
        }

        requirement <'IF-READ-05'> continuity : BlogRequirement {
            doc /*
             * Article, topic and example addresses shall remain reachable
             * after rewriting.
             */
            attribute :>> sourceRefs = "U11 DAAS-V U13 U15 U16";
            require constraint {
                doc /*
                 * Check canonical URLs, historical fragments, bylines, RSS
                 * dates and identifiers, discovery, correction links and
                 * downloads against the previous edition. Give every
                 * registered figure, including static figures, and every
                 * separately addressed exercise a unique address and short
                 * label in a single Examples index with and without scripts.
                 * Include visible numbers, roles and captions where present.
                 * Search these, aliases, headings and article metadata.
                 * Normalise case, apostrophes, word dashes and whitespace
                 * consistently while preserving technical distinctions. Rank
                 * exact labels first and link to their fragments. Keep broad
                 * matches at article level. Offer a direct target under its
                 * article for a distinctive match. Give Articles and the home
                 * link distinct destinations. End each article with a
                 * catalogue link. Give reasons for related stories and omit
                 * suggestions without a distinct match.
                 */
            }
        }
    }

    requirement def LocalDeliveryRequirements {
        doc /* Reproducible preview and verification. */
        subject site : Interface;

        requirement <'IF-RUN-01'> repository : BlogRequirement {
            doc /*
             * The repository shall supply a Docker and Compose workflow
             * requiring no private configuration for local development and
             * tests.
             */
            attribute :>> sourceRefs = "U12";
            require constraint {
                doc /*
                 * Use locked dependencies and separate writable outputs. Keep
                 * personal files, credentials and unrelated working material
                 * out of the image and site.
                 */
            }
        }

        requirement <'IF-RUN-02'> parity : BlogRequirement {
            doc /*
             * Local checks and GitHub Actions shall use the same containerised
             * model, build, logic and browser checks.
             */
            attribute :>> sourceRefs = "U12";
            require constraint {
                doc /*
                 * A failing check blocks deployment. The Pages artifact
                 * contains the verified build. Only authorised main builds can
                 * publish.
                 */
            }
        }

        requirement <'IF-RUN-03'> preview : BlogRequirement {
            doc /*
             * Local review shall allow simultaneous loopback previews of the
             * built reference and candidate under the Pages base path.
             */
            attribute :>> sourceRefs = "U12";
            require constraint {
                doc /*
                 * The two builds use independent directories and ports. Verify
                 * their feed, assets, article routes and recovery page.
                 */
            }
        }

        requirement <'IF-RUN-04'> review : BlogRequirement {
            doc /*
             * The review shall separate model validation, computed
             * predictions, rendered measurements, expert observations and
             * reader evidence.
             */
            attribute :>> sourceRefs = "U12 DAAS-M U13";
            require constraint {
                doc /*
                 * Compare the same task, content and state under matched
                 * conditions. Record each finding’s identifier, status, changed
                 * files, tests, evidence and remaining risk. Separate task
                 * errors from aesthetic preference. State which checks remain
                 * open, including hosted tests unavailable during local review.
                 */
            }
        }
    }
}
