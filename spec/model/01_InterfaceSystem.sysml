// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package InterfaceSystem {
    doc /*
     * One whole-system subject for the public blog, including its editorial content,
     * visual output, publishing source and lifecycle obligations. These attributes
     * describe the candidate or the observation being assessed. They have no
     * preassigned passing values. A check is repeated for all applicable instances.
     */
    private import ScalarValues::*;

    part def Interface {
        doc /* The public engineering blog as a whole, across all pages and articles. */

        attribute publicationName : String;
        attribute authorName : String;
        attribute writerCount : Natural;
        attribute linkedInUrl : String;
        attribute githubUrl : String;
        attribute orcidUrl : String;

        attribute generatorName : String;
        attribute hostingService : String;
        attribute repositoryUrl : String;
        attribute licenceIdentifier : String;
        attribute commitAuthor : String;
        attribute committer : String;

        // Unitless ratios for each applicable authored pair, relative to 1.
        attribute informativeTextContrast : Real;
        attribute essentialNonTextContrast : Real;

        // Verification conditions observed during the accessibility review.
        attribute textResizeTestPercent : Positive;
        attribute reflowTestWidthCssPx : Positive;
        attribute spacingTest : DisplayConditions::SpacingTest;

        // Each pair uses the same physical display and corresponding text run.
        attribute full14Render : DisplayConditions::RenderSample;
        attribute full27Render : DisplayConditions::RenderSample;
        attribute full24Render : DisplayConditions::RenderSample;
        attribute half27Render : DisplayConditions::RenderSample;
        attribute half14Render : DisplayConditions::RenderSample;
        attribute half24Render : DisplayConditions::RenderSample;
        attribute scaledFull14Render : DisplayConditions::RenderSample;
        attribute scaledFull27Render : DisplayConditions::RenderSample;
        attribute scaledHalf27Render : DisplayConditions::RenderSample;
        attribute scaledHalf14Render : DisplayConditions::RenderSample;

    }

    part blog : Interface {
        doc /* The single system of interest. No satisfaction claim is made here. */
    }

    requirement def BlogRequirement {
        doc /*
         * Shared subject type for the leaf requirements. The containing requirement
         * supplies the subject binding. Source keys resolve in Sources.md.
         */
        subject site : Interface;
        attribute sourceRefs : String;
    }
}
