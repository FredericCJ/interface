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
            attribute :>> sourceRefs = "U11 DAAS-V";
            require constraint {
                doc /*
                 * The conclusion resolves the original case. A brief gives a
                 * reproducible check and a long article develops the mechanism
                 * across relevant layers.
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
            attribute :>> sourceRefs = "U11 DAAS-M";
            require constraint {
                doc /*
                 * A reader using paper or blocked scripts can still follow a
                 * complete worked case and account for the result.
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
            attribute :>> sourceRefs = "U11 DAAS-M";
            require constraint {
                doc /*
                 * Record the claim, source, omissions and at least two
                 * alternative compositions. Explain the choice using the task
                 * and the marks the reader will see first.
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
            attribute :>> sourceRefs = "U11 DAAS-V";
            require constraint {
                doc /*
                 * Present a solved initial case and enable actions only when
                 * ready. Keep the result adjacent, update it without stealing
                 * focus and preserve a legible printable state.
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
            attribute :>> sourceRefs = "U11 DAAS-V";
            require constraint {
                doc /*
                 * A linked cover and title have one keyboard stop. Abstracts
                 * and publication metadata remain selectable. The catalogue
                 * supports a saved list or grid preference.
                 */
            }
        }

        requirement <'IF-READ-02'> readingColumn : BlogRequirement {
            doc /*
             * Running prose shall have a maximum measure of 30 computed em and
             * default line height of 1.55.
             */
            attribute :>> sourceRefs = "U11 DAAS-L";
            require constraint {
                doc /*
                 * Maintain a single reading sequence across four responsive
                 * modes. Stack the exhibit after its explanation when both no
                 * longer fit. Permit reader spacing overrides.
                 */
            }
        }

        requirement <'IF-READ-03'> notation : BlogRequirement {
            doc /*
             * The publication shall distinguish prose, mathematics, code, bit
             * fields and changing values by their reading task.
             */
            attribute :>> sourceRefs = "U11 DAAS-F";
            require constraint {
                doc /*
                 * Use sans serif reading text, aligned monospace code and
                 * annotated mathematical typesetting. Verify stable digits,
                 * line emphasis and exact copying without line numbers.
                 */
            }
        }

        requirement <'IF-READ-04'> actions : BlogRequirement {
            doc /*
             * Dedicated actions shall have a visible target of at least 44 by
             * 44 CSS pixels and a recognisable purpose before hover.
             */
            attribute :>> sourceRefs = "U11 DAAS-S";
            require constraint {
                doc /*
                 * Measure a native input with its associated label. Inspect
                 * keyboard focus on selected controls. Exclude inline prose
                 * links. Mark read-only data without action cues.
                 */
            }
        }

        requirement <'IF-READ-05'> continuity : BlogRequirement {
            doc /*
             * Article, topic and example addresses shall remain reachable
             * after rewriting.
             */
            attribute :>> sourceRefs = "U11 DAAS-V";
            require constraint {
                doc /*
                 * Check canonical URLs, historical fragments, bylines, RSS
                 * dates and identifiers, discovery, correction links and
                 * downloads against the previous edition.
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
            attribute :>> sourceRefs = "U12 DAAS-M";
            require constraint {
                doc /*
                 * Compare matched conditions. Record errors separately from
                 * aesthetic preference. State which checks remain open,
                 * including hosted tests unavailable during local review.
                 */
            }
        }
    }
}
