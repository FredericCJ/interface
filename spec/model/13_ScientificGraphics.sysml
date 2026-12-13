// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package ScientificGraphics {
    private import InterfaceSystem::*;

    requirement def TechnicalGraphicsRequirements {
        doc /* Scientific graphics and colour scales. */
        subject site : Interface;

        requirement <'IF-FIG-01'> representation : BlogRequirement {
            doc /*
             * Each figure shall use a representation suited to the comparison or inference its
             * reader needs to make.
             */
            attribute :>> sourceRefs = "G1";
            require constraint {
                doc /*
                 * The chosen representation makes the intended relationship or mechanism
                 * discernible at the intended scale.
                 */
            }
        }

        requirement <'IF-FIG-02'> dataFidelity : BlogRequirement {
            doc /*
             * Figures shall preserve factual content and shall neither conceal nor exaggerate
             * nor manufacture patterns.
             */
            attribute :>> sourceRefs = "G1 D-SCOPE";
            require constraint {
                doc /*
                 * Comparison with the source reveals no artificial change in conclusions or
                 * missing material qualifications.
                 */
            }
        }

        requirement <'IF-FIG-03'> quantities : BlogRequirement {
            doc /*
             * Technical graphics shall identify relevant quantities, units, scales, reference
             * values and uncertainty.
             */
            attribute :>> sourceRefs = "G1";
            require constraint {
                doc /*
                 * A reader can recover the meaning of each encoded variable and relevant limits
                 * of interpretation.
                 */
            }
        }

        requirement <'IF-FIG-04'> categories : BlogRequirement {
            doc /*
             * Colour encodings shall distinguish unordered categories from ordered data.
             */
            attribute :>> sourceRefs = "G2";
            require constraint {
                doc /*
                 * A categorical encoding differentiates identities without implying a false
                 * rank.
                 */
            }
        }

        requirement <'IF-FIG-05'> sequential : BlogRequirement {
            doc /*
             * Magnitude shall use a suitable sequential scale when encoded by colour.
             */
            attribute :>> sourceRefs = "G2";
            require constraint {
                doc /* Progressive magnitudes have a consistent perceptual order. */
            }
        }

        requirement <'IF-FIG-06'> diverging : BlogRequirement {
            doc /* A diverging colour scale shall use a meaningful reference value. */
            attribute :>> sourceRefs = "G2";
            require constraint {
                doc /*
                 * Directions on opposite sides of the identified reference have an interpretable
                 * meaning.
                 */
            }
        }

        requirement <'IF-FIG-07'> cyclic : BlogRequirement {
            doc /* Cyclic colour scales shall be reserved for cyclic variables. */
            attribute :>> sourceRefs = "G2";
            require constraint {
                doc /*
                 * The apparent connection across the ends of a scale corresponds to a real
                 * wraparound in the variable.
                 */
            }
        }

        requirement <'IF-FIG-08'> perceptualOrder : BlogRequirement {
            doc /*
             * Quantitative maps shall preserve appropriate perceptual order, uniformity and
             * lightness progression.
             */
            attribute :>> sourceRefs = "G2 G3";
            require constraint {
                doc /*
                 * Equal increments are represented consistently without false boundaries.
                 * Ordered scalar data avoid jet and conventional rainbow maps.
                 */
            }
        }

        requirement <'IF-FIG-09'> colourKey : BlogRequirement {
            doc /*
             * Where colour encodes values, the figure shall provide a labelled colour scale.
             */
            attribute :>> sourceRefs = "G3";
            require constraint {
                doc /*
                 * The reader can relate displayed colours to their quantities and scale.
                 */
            }
        }

        requirement <'IF-FIG-10'> normalisation : BlogRequirement {
            doc /*
             * Authors shall preserve meaningful normalisation and shall avoid mechanical
             * saturation increases to meet the palette rules.
             */
            attribute :>> sourceRefs = "G3";
            require constraint {
                doc /*
                 * The presentation preserves the quantitative relationship between data values
                 * and marks.
                 */
            }
        }

        requirement <'IF-FIG-11'> alternativeEncoding : BlogRequirement {
            doc /*
             * If the permitted palette cannot faithfully convey the data, the figure shall use a
             * different encoding.
             */
            attribute :>> sourceRefs = "G3";
            require constraint {
                doc /*
                 * Contours with labels, direct values, patterns, line marks or separate panels
                 * preserve the required distinctions.
                 */
            }
        }

        requirement <'IF-FIG-12'> conflictReport : BlogRequirement {
            doc /*
             * Unresolved conflicts between palette restrictions and data fidelity shall be
             * reported.
             */
            attribute :>> sourceRefs = "G3 V4";
            require constraint {
                doc /*
                 * A review record identifies each unresolved conflict and its effect on
                 * interpretation.
                 */
            }
        }

        requirement <'IF-FIG-13'> markSeparation : BlogRequirement {
            doc /*
             * Data marks and essential boundaries shall remain discernible at delivery size.
             */
            attribute :>> sourceRefs = "G5";
            require constraint {
                doc /*
                 * Indistinguishable fills are supplemented by outlines, separation or distinct
                 * markers, or the plot is replaced.
                 */
            }
        }

        requirement <'IF-FIG-14'> categoryLoad : BlogRequirement {
            doc /*
             * Excessive category density shall be reduced through grouping or separate panels
             * while retaining the relevant data.
             */
            attribute :>> sourceRefs = "G5";
            require constraint {
                doc /*
                 * All relevant groups and relationships remain identifiable in the simplified
                 * presentation.
                 */
            }
        }
    }
}
