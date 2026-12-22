// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Presentation {
    private import InterfaceSystem::*;

    requirement def CompositionRequirements {
        doc /* Reading order, hierarchy and proximity. */
        subject site : Interface;

        requirement <'IF-LAY-01'> authoredSurfaces : BlogRequirement {
            doc /*
             * The visual rules shall apply to every authored visual surface of Interface,
             * including articles, controls, diagrams, examples and any supplied print rendition.
             */
            attribute :>> sourceRefs = "D-SCOPE U01";
            require constraint {
                doc /*
                 * Each medium is assessed against the rules applicable to it. Supplied data and
                 * evidentiary images retain their factual content.
                 */
            }
        }

        requirement <'IF-LAY-02'> rapidOrientation : BlogRequirement {
            doc /*
             * Interface shall present a clean visual identity that supports accurate perception,
             * rapid orientation and legible technical reading.
             */
            attribute :>> sourceRefs = "D-OBJ U01";
            require constraint {
                doc /*
                 * The purpose, sections, main comparison or action and route to supporting
                 * detail are identifiable without removing qualifications or uncertainty.
                 */
            }
        }

        requirement <'IF-LAY-03'> readingOrder : BlogRequirement {
            doc /*
             * Pages shall establish an obvious reading order and a meaningful heading hierarchy.
             */
            attribute :>> sourceRefs = "S1 A3";
            require constraint {
                doc /*
                 * Visual order and semantic heading relationships agree through each layout
                 * change.
                 */
            }
        }

        requirement <'IF-LAY-04'> grouping : BlogRequirement {
            doc /*
             * Related material shall be grouped by alignment and proximity. Distinct sections
             * shall have purposeful spacing, informative headings or visible rules.
             */
            attribute :>> sourceRefs = "S1 U13 U16";
            require constraint {
                doc /*
                 * Keep the article title, single introduction and metadata
                 * together in that order. Mark the introduction with a
                 * vertical rule in the subject colour. Bound any cover
                 * independently. Give each teaching section one anchored
                 * heading with a rule across the body, clear of Contents. Keep
                 * its two-digit number with the wrapping title and match it to
                 * Contents. A complete centred reflection may align its rule
                 * to its own measure. A shared subheading spans both partners.
                 */
            }
        }

        requirement <'IF-LAY-05'> hierarchy : BlogRequirement {
            doc /*
             * Position, grouping, size and weight shall establish relative importance while
             * preserving legibility.
             */
            attribute :>> sourceRefs = "S2";
            require constraint {
                doc /*
                 * Emphasis is selective. Necessary content remains legible at every level.
                 */
            }
        }

        requirement <'IF-LAY-06'> visualNoise : BlogRequirement {
            doc /*
             * The design shall omit unnecessary borders, gridlines, containers and icons.
             */
            attribute :>> sourceRefs = "S2 S4";
            require constraint {
                doc /*
                 * Each retained mark assists interpretation, navigation, grouping or
                 * interaction.
                 */
            }
        }

        requirement <'IF-LAY-07'> proximity : BlogRequirement {
            doc /*
             * Labels, units, explanations and controls shall remain close to what they describe
             * or operate.
             */
            attribute :>> sourceRefs = "S3 U13 U15 U16";
            require constraint {
                doc /*
                 * Keep each claim beside its evidence. Use short pairs of
                 * related paragraphs when the body splits, including the
                 * opening passage and immediately after a wide exhibit. Align
                 * their first lines. Start the next group below both. Document
                 * exceptions for isolated transitions, protected answers,
                 * sources and deliberate pauses. Use one surface with a single
                 * caption and controls for a dense experiment. If the display
                 * is distant, show the result at the action and offer a direct
                 * return. Preserve the order of question, evidence and check
                 * when stacked.
                 */
            }
        }

        requirement <'IF-LAY-08'> functionalDecoration : BlogRequirement {
            doc /*
             * Ornament, gradients, shadows, textures and motion shall have a concrete
             * communication or interaction purpose.
             */
            attribute :>> sourceRefs = "S4 U05 U13";
            require constraint {
                doc /*
                 * Decorative effects without such a purpose are absent. Data
                 * gradients follow the scientific graphics rules. In a timed
                 * explanation, identify the model, time units and event order.
                 * Move a cursor continuously when elapsed time matters. Change
                 * discrete values only at their causal events. Reserve space
                 * before loading and stop work when idle.
                 */
            }
        }
    }

    requirement def PaletteRequirements {
        doc /* Colour meaning and palette. */
        subject site : Interface;

        requirement <'IF-COL-01'> foundation : BlogRequirement {
            doc /*
             * The publication shall pair warm off-white paper and dark ink
             * with a complementary dark theme and distinguishable functional
             * colours.
             */
            attribute :>> sourceRefs = "P1 U11 DAAS-C";
            require constraint {
                doc /*
                 * Select foregrounds for each actual surface. Keep the reading
                 * ground quiet and allow vivid subject colours in editorial
                 * illustrations.
                 */
            }
        }

        requirement <'IF-COL-02'> paletteExclusions : BlogRequirement {
            doc /*
             * Technical figures shall reserve their strongest contrast for the
             * focal evidence while keeping all essential context and labels
             * legible.
             */
            attribute :>> sourceRefs = "P1 P3 U11 DAAS-C";
            require constraint {
                doc /*
                 * Use tone, position, pattern and words to support colour.
                 * Check adjacent rendered pairs in both themes, including
                 * focus, changes and selected states.
                 */
            }
        }

        requirement <'IF-COL-03'> colourSemantics : BlogRequirement {
            doc /*
             * Every chromatic colour shall communicate a category, quantity, deviation from a
             * reference, emphasis, interaction or state.
             */
            attribute :>> sourceRefs = "P2";
            require constraint {
                doc /*
                 * A colour used for a given meaning retains that meaning across related displays
                 * and figures.
                 */
            }
        }

        requirement <'IF-COL-04'> independentCues : BlogRequirement {
            doc /* Essential meaning shall remain available independently of hue. */
            attribute :>> sourceRefs = "P4 A1";
            require constraint {
                doc /*
                 * Labels, positions, shapes, symbols, boundaries or line styles distinguish
                 * important categories, states and actions in grayscale.
                 */
            }
        }

        requirement <'IF-COL-05'> readerPriority : BlogRequirement {
            doc /*
             * Authored palette and contrast rules shall preserve the reader’s own accessibility
             * settings.
             */
            attribute :>> sourceRefs = "D-MODE A2";
            require constraint {
                doc /*
                 * User-selected colours and forced-colours modes can replace authored colours
                 * without losing essential content or operation.
                 */
            }
        }
    }

    requirement def ContrastRequirements {
        doc /* Measured contrast of authored content. */
        subject site : Interface;

        requirement <'IF-CON-01'> allText : BlogRequirement {
            doc /*
             * All informative text shall have at least 7:1 contrast against its actual
             * background at every text size, including large headings, captions, chart labels
             * and control text.
             */
            attribute :>> sourceRefs = "C1";
            require constraint { site.informativeTextContrast >= 7.0 }
        }

        requirement <'IF-CON-02'> nonText : BlogRequirement {
            doc /*
             * Required visual information identifying controls, states and graphical objects
             * within WCAG 2.2 SC 1.4.11 shall have at least 3:1 contrast against relevant
             * adjacent colours.
             */
            attribute :>> sourceRefs = "C2";
            require constraint { site.essentialNonTextContrast >= 3.0 }
        }

        requirement <'IF-CON-03'> contrastScope : BlogRequirement {
            doc /*
             * Non-text contrast assessment shall identify the adjacent colours needed to
             * perceive each essential object or boundary.
             */
            attribute :>> sourceRefs = "C2";
            require constraint {
                doc /*
                 * The test concerns functional adjacency. It excludes arbitrary pairs in the
                 * palette and successive samples of a continuous gradient where no distinct
                 * boundary is required.
                 */
            }
        }

        requirement <'IF-CON-04'> measurement : BlogRequirement {
            doc /*
             * Contrast assessment shall use rendered foregrounds and backgrounds in their actual
             * surroundings for every delivered theme and interaction state.
             */
            attribute :>> sourceRefs = "P3 C3";
            require constraint {
                doc /*
                 * Measurements account for compositing, transparency, overlays and state
                 * changes. Colour labels, apparent brightness and saturation alone provide
                 * insufficient evidence.
                 */
            }
        }

        requirement <'IF-CON-05'> variableSurface : BlogRequirement {
            doc /*
             * Text on a variable background shall have a reliable contrasting backing wherever
             * the text threshold would otherwise fail.
             */
            attribute :>> sourceRefs = "C3";
            require constraint {
                doc /*
                 * The least favourable supported background still affords the required text
                 * contrast.
                 */
            }
        }
    }

    requirement def TypographyRequirements {
        doc /* Type selection and legibility. */
        subject site : Interface;

        requirement <'IF-TYP-01'> typeRoles : BlogRequirement {
            doc /*
             * The whole blog shall assign typefaces and mathematical layout according to content
             * and reading task.
             */
            attribute :>> sourceRefs = "U08 T1";
            require constraint {
                doc /*
                 * Text, source code, mathematical expressions and any serif passages use their
                 * intended typographic roles throughout the publication.
                 */
            }
        }

        requirement <'IF-TYP-02'> proseFace : BlogRequirement {
            doc /*
             * The main prose face shall be an ergonomic sans serif, with Lato as the requested
             * example.
             */
            attribute :>> sourceRefs = "U08";
            require constraint {
                doc /*
                 * Sustained body reading uses a legible sans serif. Other font roles remain
                 * distinguishable.
                 */
            }
        }

        requirement <'IF-TYP-03'> codeFace : BlogRequirement {
            doc /*
             * Code shall use an ergonomic monospace face with clearly distinguishable glyphs and
             * reliable alignment.
             */
            attribute :>> sourceRefs = "U08 T1";
            require constraint {
                doc /*
                 * Code samples preserve columns and distinguish easily confused identifiers,
                 * digits, operators and punctuation.
                 */
            }
        }

        requirement <'IF-TYP-04'> serifFace : BlogRequirement {
            doc /*
             * Where the design calls for a serif text face, Interface shall use Utopia.
             */
            attribute :>> sourceRefs = "U08";
            require constraint {
                doc /*
                 * The serif text role resolves to Utopia. Specialist mathematical typesetting
                 * remains a separate role.
                 */
            }
        }

        requirement <'IF-TYP-05'> mathTypesetting : BlogRequirement {
            doc /*
             * Mathematical formulae and equations shall use real mathematical typesetting
             * appropriate to the notation.
             */
            attribute :>> sourceRefs = "U08 T3";
            require constraint {
                doc /*
                 * Inline and displayed mathematics preserve operators, grouping, fractions,
                 * limits, scripts and conventional mathematical spacing where applicable.
                 */
            }
        }

        requirement <'IF-TYP-06'> glyphCoverage : BlogRequirement {
            doc /*
             * Type shall have legible weight, distinct glyphs and coverage for the languages and
             * technical symbols used.
             */
            attribute :>> sourceRefs = "T1";
            require constraint {
                doc /*
                 * All required characters render distinctly without missing glyphs or illegible
                 * fallback.
                 */
            }
        }

        requirement <'IF-TYP-07'> finalSize : BlogRequirement {
            doc /*
             * Text, markers and strokes shall remain legible at the delivered display or print
             * size and intended viewing distance.
             */
            attribute :>> sourceRefs = "T1 G5";
            require constraint {
                doc /*
                 * A reviewed final-scale rendering preserves small labels, thin lines, markers
                 * and technical annotations.
                 */
            }
        }

        requirement <'IF-TYP-08'> typeExclusions : BlogRequirement {
            doc /*
             * The presentation shall avoid long all-capital passages, ultra-light type,
             * overlapping labels and tiny captions.
             */
            attribute :>> sourceRefs = "T3";
            require constraint {
                doc /*
                 * Each authored format remains legible without such treatments. Conventional
                 * mathematical typography is permitted.
                 */
            }
        }
    }
}
