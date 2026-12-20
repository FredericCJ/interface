// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package InclusiveAccess {
    private import InterfaceSystem::*;

    requirement def AccessibleUseRequirements {
        doc /* Accessibility and user control. */
        subject site : Interface;

        requirement <'IF-ACC-01'> wcag : BlogRequirement {
            doc /*
             * All web outputs shall meet the applicable WCAG 2.2 Level A and AA success criteria
             * and the stricter project contrast requirements.
             */
            attribute :>> sourceRefs = "A1";
            require constraint {
                doc /*
                 * A criterion-by-criterion assessment covers all applicable A and AA behaviour.
                 * The separate 7:1 text threshold also applies to large text.
                 */
            }
        }

        requirement <'IF-ACC-02'> semantics : BlogRequirement {
            doc /*
             * Pages and supporting formats shall preserve meaningful semantic structure and
             * reading order wherever the format supports them.
             */
            attribute :>> sourceRefs = "A1 A3";
            require constraint {
                doc /*
                 * The programmatic sequence, headings, regions, lists and relationships convey
                 * the intended structure.
                 */
            }
        }

        requirement <'IF-ACC-03'> linkPurpose : BlogRequirement {
            doc /*
             * Links shall be descriptive and controls shall have meaningful, associated labels.
             */
            attribute :>> sourceRefs = "A1 U04";
            require constraint {
                doc /*
                 * Readers can identify destinations and determine the purpose of each control
                 * visually and programmatically.
                 */
            }
        }

        requirement <'IF-ACC-04'> keyboard : BlogRequirement {
            doc /* All essential operations shall be available by keyboard. */
            attribute :>> sourceRefs = "A1";
            require constraint {
                doc /*
                 * Navigation, interaction and exit from each control are possible without
                 * pointer input or a keyboard trap, subject to applicable WCAG exceptions.
                 */
            }
        }

        requirement <'IF-ACC-05'> visibleFocus : BlogRequirement {
            doc /* Keyboard focus shall have a conspicuous, unobscured indicator. */
            attribute :>> sourceRefs = "A1";
            require constraint {
                doc /*
                 * At every keyboard stop the focused control and indicator remain identifiable,
                 * including under sticky or overlaid content.
                 */
            }
        }

        requirement <'IF-ACC-06'> hover : BlogRequirement {
            doc /* Essential information shall remain accessible without hover. */
            attribute :>> sourceRefs = "A1";
            require constraint {
                doc /*
                 * Keyboard and non-hover operation provide the essential information exposed in
                 * a pointer-hover state.
                 */
            }
        }

        requirement <'IF-ACC-07'> adaptation : BlogRequirement {
            doc /*
             * Content and operation shall remain usable with user-selected colours, forced
             * colours, text resizing, zoom and text-spacing overrides.
             */
            attribute :>> sourceRefs = "A2 D-MODE U13 U15";
            require constraint {
                doc /*
                 * Reader preferences do not hide information, remove visible
                 * distinctions or block controls. Offer manual steps by default
                 * under reduced motion. For timed playback, start only on
                 * request. Keep one keyboard stop for play, pause and resume.
                 * Pause once when the page is hidden or the changing display,
                 * playback controls and live results have all left the visible
                 * reading area. Exclude static references and account for the
                 * current masthead height. Keep time, speed, case and inputs on
                 * pause. On return wait for an explicit restart. Avoid
                 * automatic loops and scroll-driven progression.
                 */
            }
        }

        requirement <'IF-ACC-08'> reflow : BlogRequirement {
            doc /*
             * Vertically scrolling web content shall reflow at an effective width of 320 CSS
             * pixels without loss of content or functionality or avoidable two-dimensional
             * scrolling.
             */
            attribute :>> sourceRefs = "A2 V2";
            require constraint { site.reflowTestWidthCssPx == 320 }
            require constraint {
                doc /*
                 * The effective test width preserves content and operation without scrolling in
                 * two directions, subject to the spatial exception.
                 */
            }
        }

        requirement <'IF-ACC-09'> spatialException : BlogRequirement {
            doc /*
             * An exception to reflow shall be confined to content whose use or meaning requires
             * a two-dimensional layout.
             */
            attribute :>> sourceRefs = "A2 V2";
            require constraint {
                doc /*
                 * Navigation around and within that content remains usable and equivalent access
                 * to its meaning is available.
                 */
            }
        }

        requirement <'IF-ACC-10'> figureAlternatives : BlogRequirement {
            doc /* Meaningful figures shall provide suitable text alternatives. */
            attribute :>> sourceRefs = "A3 U13";
            require constraint {
                doc /*
                 * A reader accessing the alternative can identify what the
                 * illustration communicates. A timed example includes a
                 * labelled still and ordered values in text. Preserve the
                 * inference and the opportunity to predict it on paper and
                 * without scripts.
                 */
            }
        }

        requirement <'IF-ACC-11'> complexFigures : BlogRequirement {
            doc /*
             * Complex graphics shall make essential relationships, trends and values accessible
             * through a description and a data table where useful.
             */
            attribute :>> sourceRefs = "A3";
            require constraint {
                doc /*
                 * Readers can recover the substantive information without relying on visual
                 * decoding alone.
                 */
            }
        }
    }
}
