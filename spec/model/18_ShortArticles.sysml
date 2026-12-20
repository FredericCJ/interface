// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package ShortArticles {
    private import InterfaceSystem::*;

    requirement def StorageCapacityRequirements {
        doc /* Short article on storage capacity. */
        subject site : Interface;

        requirement <'IF-CAP-01'> discrepancy : BlogRequirement {
            doc /*
             * A short article shall explain why advertised storage capacity or a file size can
             * appear different in an operating system.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * An example compares the same byte count expressed in different units and
                 * explains ambiguous labels without claiming every discrepancy has this cause.
                 */
            }
        }

        requirement <'IF-CAP-02'> prefixes : BlogRequirement {
            doc /*
             * The article shall distinguish decimal SI prefixes from binary IEC prefixes.
             */
            attribute :>> sourceRefs = "U01 U13";
            require constraint {
                doc /*
                 * The reader can distinguish powers of ten from powers of two
                 * and identify which convention each displayed value uses. Show
                 * how ten address lines select 1,024 locations, mark the 24
                 * beyond 1,000 and state the assumption of one byte per
                 * location. Identify the size and unit in each command’s output
                 * for the same file.
                 */
            }
        }

        requirement <'IF-CAP-03'> history : BlogRequirement {
            doc /*
             * The article shall explain the historical JEDEC usage of familiar prefix names for
             * binary quantities, the IEC’s introduction of binary prefixes in 1998 and the
             * persistence of older labels.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * The historical discussion explains the source of ambiguity without implying a
                 * universal convention across all manufacturers or systems.
                 */
            }
        }
    }

    requirement def PlainTextRfcsRequirements {
        doc /* Short article on plain-text RFCs. */
        subject site : Interface;

        requirement <'IF-RFC-01'> plainText : BlogRequirement {
            doc /*
             * A short article shall introduce the IETF tradition of publishing RFCs in plain
             * text.
             */
            attribute :>> sourceRefs = "U01 U13";
            require constraint {
                doc /*
                 * The article illustrates the characteristic formatting of a
                 * plain-text RFC. Align two 16-bit ports and one 32-bit
                 * sequence number with a common ruler in a simplified TCP
                 * header excerpt. Relate the page break to the byte 0C in the
                 * character and hexadecimal views.
                 */
            }
        }

        requirement <'IF-RFC-02'> heritage : BlogRequirement {
            doc /*
             * The article shall relate teleprinter-era constraints to the historical format and
             * its continuing use for modern Internet standards.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * The account distinguishes a surviving presentation format from the complete
                 * set of modern publication formats.
                 */
            }
        }
    }
}
