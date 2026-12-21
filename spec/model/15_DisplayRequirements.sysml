// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package DisplayRequirements {
    private import InterfaceSystem::*;

    requirement def ViewportCoverageRequirements {
        doc /* Full-width layout at the ten requested profiles. */
        subject site : Interface;

        requirement <'IF-VIEW-01'> fullWidth : BlogRequirement {
            doc /*
             * At each of the ten specified configurations, the page layout shall use the whole
             * available CSS viewport width.
             */
            attribute :>> sourceRefs = "U07 S3 T2 U13 U16";
            require constraint {
                doc /*
                 * Use the available width after scrollbars. Centre header,
                 * main and footer content in a common frame. Additional width
                 * beyond the frame goes to equal outer margins. Choose one or
                 * two equal reading tracks from the available body width
                 * before limiting prose. Reserve one column or the full body
                 * for each outer exhibit. Inside a pair use one column. Give
                 * standalone quotations, code and displayed equations a
                 * column by default. Give standalone figures and worksheets
                 * the full allocation by default. Centre each complete frame
                 * there, including caption, keys, controls and feedback. Keep
                 * figure limits independent of track widths and neighbouring
                 * prose. At narrow widths both spans use the single reading
                 * column. No essential content or control is clipped, hidden
                 * or displaced outside the usable area.
                 */
            }
        }

        requirement <'IF-VIEW-02'> optimisedRendering : BlogRequirement {
            doc /*
             * Every specified display configuration shall have a usable, optimised rendering of
             * the entire blog.
             */
            attribute :>> sourceRefs = "U07 D-OBJ V1 U16";
            require constraint {
                doc /*
                 * Keep reading order, legibility, balance and controls through
                 * scaling and reflow. For illustrations, comparisons,
                 * listings, excerpts, quotations, equations, worksheets, labs
                 * and embedded media, bound the frame by the smallest of the
                 * allocated space, component preset, hard maximum, applicable
                 * intrinsic limit and any tighter instance limit. Clamp and
                 * report an override beyond the hard maximum. Define the
                 * smallest useful width and recompose or provide a labelled
                 * equivalent below it. Preserve text size and proportions.
                 */
            }
        }

        requirement <'IF-VIEW-03'> full14Coverage : BlogRequirement {
            doc /*
             * At 14-full (2160 × 1440 screen pixels, 100% scaling, 2160 × 1260 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.full14Render.layoutWidthCssPx ==
                DisplayConditions::full14.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-04'> full27Coverage : BlogRequirement {
            doc /*
             * At 27-full (2560 × 1440 screen pixels, 100% scaling, 2560 × 1260 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.full27Render.layoutWidthCssPx ==
                DisplayConditions::full27.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-05'> full24Coverage : BlogRequirement {
            doc /*
             * At 24-full (1920 × 1080 screen pixels, 100% scaling, 1920 × 900 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.full24Render.layoutWidthCssPx ==
                DisplayConditions::full24.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-06'> half27Coverage : BlogRequirement {
            doc /*
             * At 27-half (1280 × 1440 screen pixels, 100% scaling, 1280 × 1260 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.half27Render.layoutWidthCssPx ==
                DisplayConditions::half27.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-07'> half14Coverage : BlogRequirement {
            doc /*
             * At 14-half (1080 × 1440 screen pixels, 100% scaling, 1080 × 1260 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.half14Render.layoutWidthCssPx ==
                DisplayConditions::half14.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-08'> half24Coverage : BlogRequirement {
            doc /*
             * At 24-half (960 × 1080 screen pixels, 100% scaling, 960 × 900 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.half24Render.layoutWidthCssPx ==
                DisplayConditions::half24.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-09'> scaledFull14Coverage : BlogRequirement {
            doc /*
             * At 14-full-150 (2160 × 1440 screen pixels, 150% scaling, 1440 × 780 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.scaledFull14Render.layoutWidthCssPx ==
                DisplayConditions::scaledFull14.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-10'> scaledFull27Coverage : BlogRequirement {
            doc /*
             * At 27-full-150 (2560 × 1440 screen pixels, 150% scaling, 1707 × 780 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.scaledFull27Render.layoutWidthCssPx ==
                DisplayConditions::scaledFull27.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-11'> scaledHalf27Coverage : BlogRequirement {
            doc /*
             * At 27-half-150 (1280 × 1440 screen pixels, 150% scaling, 853 × 780 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.scaledHalf27Render.layoutWidthCssPx ==
                DisplayConditions::scaledHalf27.viewportWidthCssPx
            }
        }

        requirement <'IF-VIEW-12'> scaledHalf14Coverage : BlogRequirement {
            doc /*
             * At 14-half-150 (1080 × 1440 screen pixels, 150% scaling, 720 × 780 CSS pixels),
             * Interface shall provide an optimised full-width rendering.
             */
            attribute :>> sourceRefs = "U07";
            require constraint {
                site.scaledHalf14Render.layoutWidthCssPx ==
                DisplayConditions::scaledHalf14.viewportWidthCssPx
            }
        }
    }

    requirement def PhysicalTextSizeRequirements {
        doc /* Physical text size under operating-system scaling. */
        subject site : Interface;

        requirement <'IF-SIZE-01'> scaledFull14Text : BlogRequirement {
            doc /*
             * At 14-full-150, corresponding text shall retain its physical size from 14-full at
             * 100% on the same display.
             */
            attribute :>> sourceRefs = "U07 A2";
            require constraint {
                site.scaledFull14Render.fontSizeCssPx * DisplayConditions::scaledFull14.scalePercent ==
                site.full14Render.fontSizeCssPx * DisplayConditions::full14.scalePercent
            }
        }

        requirement <'IF-SIZE-02'> scaledFull27Text : BlogRequirement {
            doc /*
             * At 27-full-150, corresponding text shall retain its physical size from 27-full at
             * 100% on the same display.
             */
            attribute :>> sourceRefs = "U07 A2";
            require constraint {
                site.scaledFull27Render.fontSizeCssPx * DisplayConditions::scaledFull27.scalePercent ==
                site.full27Render.fontSizeCssPx * DisplayConditions::full27.scalePercent
            }
        }

        requirement <'IF-SIZE-03'> scaledHalf27Text : BlogRequirement {
            doc /*
             * At 27-half-150, corresponding text shall retain its physical size from 27-half at
             * 100% on the same display.
             */
            attribute :>> sourceRefs = "U07 A2";
            require constraint {
                site.scaledHalf27Render.fontSizeCssPx * DisplayConditions::scaledHalf27.scalePercent ==
                site.half27Render.fontSizeCssPx * DisplayConditions::half27.scalePercent
            }
        }

        requirement <'IF-SIZE-04'> scaledHalf14Text : BlogRequirement {
            doc /*
             * At 14-half-150, corresponding text shall retain its physical size from 14-half at
             * 100% on the same display.
             */
            attribute :>> sourceRefs = "U07 A2";
            require constraint {
                site.scaledHalf14Render.fontSizeCssPx * DisplayConditions::scaledHalf14.scalePercent ==
                site.half14Render.fontSizeCssPx * DisplayConditions::half14.scalePercent
            }
        }
    }
}
