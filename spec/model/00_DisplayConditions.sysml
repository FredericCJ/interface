// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package DisplayConditions {
    doc /*
     * The ten reference configurations are inputs to verification. A split screen
     * records the allocated region in device pixels. The CSS viewport is given
     * independently and excludes the space occupied by the window and browser UI.
     */
    private import ScalarValues::*;

    attribute def DisplayProfile {
        attribute displayId : String;
        attribute screenWidthPx : Positive;
        attribute screenHeightPx : Positive;
        attribute scalePercent : Positive;
        attribute viewportWidthCssPx : Positive;
        attribute viewportHeightCssPx : Positive;
    }

    attribute def RenderSample {
        doc /*
         * One observation of a page and a corresponding text run at a given profile.
         * Repeat across the site. The layout measurement includes internal gutters.
         * The text measurement is the effective font size before display scaling.
         */
        attribute layoutWidthCssPx : Real;
        attribute fontSizeCssPx : Real;
    }

    attribute def SpacingTest {
        doc /*
         * Test inputs applied simultaneously. Line height and paragraph spacing are
         * factors of the font size. Letter and word spacing use em units.
         */
        attribute lineHeightFactor : Real;
        attribute paragraphFactor : Real;
        attribute letterEm : Real;
        attribute wordEm : Real;
    }

    attribute full14 : DisplayProfile {
        attribute :>> displayId = "14-full";
        attribute :>> screenWidthPx = 2160;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 2160;
        attribute :>> viewportHeightCssPx = 1260;
    }

    attribute full27 : DisplayProfile {
        attribute :>> displayId = "27-full";
        attribute :>> screenWidthPx = 2560;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 2560;
        attribute :>> viewportHeightCssPx = 1260;
    }

    attribute full24 : DisplayProfile {
        attribute :>> displayId = "24-full";
        attribute :>> screenWidthPx = 1920;
        attribute :>> screenHeightPx = 1080;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 1920;
        attribute :>> viewportHeightCssPx = 900;
    }

    attribute half27 : DisplayProfile {
        attribute :>> displayId = "27-half";
        attribute :>> screenWidthPx = 1280;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 1280;
        attribute :>> viewportHeightCssPx = 1260;
    }

    attribute half14 : DisplayProfile {
        attribute :>> displayId = "14-half";
        attribute :>> screenWidthPx = 1080;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 1080;
        attribute :>> viewportHeightCssPx = 1260;
    }

    attribute half24 : DisplayProfile {
        attribute :>> displayId = "24-half";
        attribute :>> screenWidthPx = 960;
        attribute :>> screenHeightPx = 1080;
        attribute :>> scalePercent = 100;
        attribute :>> viewportWidthCssPx = 960;
        attribute :>> viewportHeightCssPx = 900;
    }

    attribute scaledFull14 : DisplayProfile {
        attribute :>> displayId = "14-full-150";
        attribute :>> screenWidthPx = 2160;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 150;
        attribute :>> viewportWidthCssPx = 1440;
        attribute :>> viewportHeightCssPx = 780;
    }

    attribute scaledFull27 : DisplayProfile {
        attribute :>> displayId = "27-full-150";
        attribute :>> screenWidthPx = 2560;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 150;
        attribute :>> viewportWidthCssPx = 1707;
        attribute :>> viewportHeightCssPx = 780;
    }

    attribute scaledHalf27 : DisplayProfile {
        attribute :>> displayId = "27-half-150";
        attribute :>> screenWidthPx = 1280;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 150;
        attribute :>> viewportWidthCssPx = 853;
        attribute :>> viewportHeightCssPx = 780;
    }

    attribute scaledHalf14 : DisplayProfile {
        attribute :>> displayId = "14-half-150";
        attribute :>> screenWidthPx = 1080;
        attribute :>> screenHeightPx = 1440;
        attribute :>> scalePercent = 150;
        attribute :>> viewportWidthCssPx = 720;
        attribute :>> viewportHeightCssPx = 780;
    }
}
