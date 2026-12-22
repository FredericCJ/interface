// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package DesignGuidance {
    private import InterfaceSystem::*;

    requirement def DesignAdviceRequirements {
        doc /* Advisory design choices. */
        subject site : Interface;

        requirement <'IF-REC-01'> bodyScale : BlogRequirement {
            doc /*
             * Web prose should start at a user-scalable size of at least 1rem, approximately 16
             * CSS pixels at the usual default.
             */
            attribute :>> sourceRefs = "T2";
            require constraint {
                doc /*
                 * The starting size can adapt to script, content, audience and the full-width
                 * scaling requirement. It is a project recommendation.
                 */
            }
        }

        requirement <'IF-REC-02'> lineMeasure : BlogRequirement {
            doc /*
             * Prose should start with a line height around 1.5 and a controlled line length.
             */
            attribute :>> sourceRefs = "T2";
            require constraint {
                doc /*
                 * An appropriate reading measure is maintained even where the total page uses
                 * multiple columns.
                 */
            }
        }

        requirement <'IF-REC-03'> alignmentAndEmphasis : BlogRequirement {
            doc /*
             * Paragraphs should preserve even word spacing, a natural final
             * line and restrained bold emphasis.
             */
            attribute :>> sourceRefs = "T3 U16";
            require constraint {
                doc /*
                 * Inspect justified text for conspicuous gaps and rivers,
                 * particularly at narrow widths with and without a hyphenation
                 * dictionary. Prefer a minimum word length of six with three
                 * characters on either side of a break where supported. Keep
                 * units, abbreviations, code and technical tokens intact.
                 * Review the reader’s start-aligned alternative as well.
                 */
            }
        }

        requirement <'IF-REC-04'> directLabels : BlogRequirement {
            doc /*
             * Series and important features should carry direct labels where this remains
             * uncluttered.
             */
            attribute :>> sourceRefs = "G4";
            require constraint {
                doc /*
                 * A needed legend stays close to the graphic and follows a readily comparable
                 * order.
                 */
            }
        }

        requirement <'IF-REC-05'> labelColour : BlogRequirement {
            doc /*
             * Where coloured lettering would be hard to read, figures should use black labels
             * with identifying symbols on a suitable background.
             */
            attribute :>> sourceRefs = "G4 C1";
            require constraint {
                doc /*
                 * Adapt label colours to the surface and reader settings while retaining
                 * mandatory contrast and non-colour cues.
                 */
            }
        }

        requirement <'IF-REC-06'> scalableFigures : BlogRequirement {
            doc /*
             * Graphics should be scalable and contain actual text where suitable.
             */
            attribute :>> sourceRefs = "V1";
            require constraint {
                doc /*
                 * Figures retain legible strokes and accessible text through resizing where the
                 * medium permits.
                 */
            }
        }
    }

    metadata def DesignReference {
        doc /*
         * Informative resources for the annotated requirements. The examples,
         * palettes and tools carry no additional obligation.
         */
        attribute urls : ScalarValues::String[1..*];
    }

    metadata <R01> waiDesign : DesignReference
        about InclusiveAccess::AccessibleUseRequirements {
        :>> urls =
            "https://www.w3.org/WAI/tips/designing/";
    }

    metadata <R02> wcagTextContrast : DesignReference
        about Presentation::ContrastRequirements::allText {
        :>> urls = (
            "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
            "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html"
        );
    }

    metadata <R03> wcagNonTextContrast : DesignReference
        about Presentation::ContrastRequirements::nonText {
        :>> urls =
            "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html";
    }

    metadata <R04> wcagUseOfColour : DesignReference
        about Presentation::PaletteRequirements::independentCues {
        :>> urls =
            "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html";
    }

    metadata <R05> waiStructure : DesignReference
        about Presentation::CompositionRequirements::grouping {
        :>> urls = (
            "https://www.w3.org/WAI/WCAG2/supplemental/patterns/o2p03-page-structure/",
            "https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p10-whitespace/"
        );
    }

    metadata <R06> wcagAdaptation : DesignReference
        about InclusiveAccess::AccessibleUseRequirements::adaptation {
        :>> urls = (
            "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html",
            "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html",
            "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"
        );
    }

    metadata <R07> waiComplexImages : DesignReference
        about InclusiveAccess::AccessibleUseRequirements::complexFigures {
        :>> urls =
            "https://www.w3.org/WAI/tutorials/images/complex/";
    }

    metadata <R08> usWebDesignSystem : DesignReference
        about DesignAdviceRequirements::lineMeasure {
        :>> urls =
            "https://designsystem.digital.gov/components/typography/";
    }

    metadata <R09> govUKStyles : DesignReference
        about Presentation::CompositionRequirements::hierarchy {
        :>> urls = (
            "https://design-system.service.gov.uk/styles/",
            "https://design-system.service.gov.uk/styles/headings/",
            "https://design-system.service.gov.uk/styles/spacing/"
        );
    }

    metadata <R10> homeOfficeLayout : DesignReference
        about Presentation::CompositionRequirements::readingOrder {
        :>> urls =
            "https://design.homeoffice.gov.uk/accessibility/page-structure/layout-typography";
    }

    metadata <R11> japanDigitalAgency : DesignReference
        about Presentation::TypographyRequirements::glyphCoverage {
        :>> urls =
            "https://design.digital.go.jp/dads/foundations/typography/";
    }

    metadata <R12> onsVisualisation : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements {
        :>> urls = (
            "https://service-manual.ons.gov.uk/data-visualisation",
            "https://service-manual.ons.gov.uk/data-visualisation/guidance/principles",
            "https://service-manual.ons.gov.uk/data-visualisation/colours/using-colours-in-charts",
            "https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text"
        );
    }

    metadata <R13> wilkeVisualisation : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::representation {
        :>> urls = (
            "https://clauswilke.com/dataviz/",
            "https://clauswilke.com/dataviz/color-pitfalls.html",
            "https://clauswilke.com/dataviz/redundant-coding.html"
        );
    }

    metadata <R14> okabeItoColour : DesignReference
        about Presentation::PaletteRequirements::independentCues {
        :>> urls =
            "https://jfly.uni-koeln.de/color/";
    }

    metadata <R15> crameriColour : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::perceptualOrder {
        :>> urls =
            "https://www.nature.com/articles/s41467-020-19160-7";
    }

    metadata <R16> scientificColourMaps : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::sequential {
        :>> urls = (
            "https://www.fabiocrameri.ch/colourmaps/",
            "https://www.fabiocrameri.ch/colourmaps-faq/"
        );
    }

    metadata <R17> tolColourSchemes : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::diverging {
        :>> urls =
            "https://sronpersonalpages.nl/~pault/";
    }

    metadata <R18> colourBrewer : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::categories {
        :>> urls =
            "https://colorbrewer2.org/";
    }

    metadata <R19> rougierFigures : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::markSeparation {
        :>> urls =
            "https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1003833";
    }

    metadata <R20> accessibleCharts : DesignReference
        about InclusiveAccess::AccessibleUseRequirements::figureAlternatives {
        :>> urls =
            "https://analysisfunction.civilservice.gov.uk/policy-store/charts-a-checklist/";
    }

    metadata <R21> natureFigures : DesignReference
        about Presentation::TypographyRequirements::finalSize {
        :>> urls =
            "https://research-figure-guide.nature.com/figures/preparing-figures-our-specifications/";
    }

    metadata <R22> webAimContrast : DesignReference
        about Presentation::ContrastRequirements::measurement {
        :>> urls =
            "https://webaim.org/resources/contrastchecker/";
    }

    metadata <R23> vizPalette : DesignReference
        about QualityReview::ReviewDutiesRequirements::hueReview {
        :>> urls = (
            "https://projects.susielu.com/viz-palette",
            "https://elijahmeeks.com/writing/medium-8e678d996077.html"
        );
    }

    metadata <R24> colourOracle : DesignReference
        about QualityReview::ReviewDutiesRequirements::hueReview {
        :>> urls =
            "https://colororacle.org/";
    }

    metadata matplotlibColourMaps : DesignReference
        about ScientificGraphics::TechnicalGraphicsRequirements::normalisation {
        :>> urls =
            "https://matplotlib.org/stable/users/explain/colors/colormaps.html";
    }

    metadata wcag22 : DesignReference
        about InclusiveAccess::AccessibleUseRequirements::wcag {
        :>> urls =
            "https://www.w3.org/TR/WCAG22/";
    }

    metadata <R25> courseM : DesignReference
        about Pilot::ExpositionRequirements::reasoning {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/m1/";
    }

    metadata <R26> courseC : DesignReference
        about Presentation::PaletteRequirements::paletteExclusions {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/c1/";
    }

    metadata <R27> courseF : DesignReference
        about Pilot::FigurePracticeRequirements::reproduction {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/f1/";
    }

    metadata <R28> courseL : DesignReference
        about Pilot::ReadingExperienceRequirements::readingColumn {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/l1/";
    }

    metadata <R29> courseS : DesignReference
        about Pilot::FigurePracticeRequirements::routing {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/s1/";
    }

    metadata <R30> courseV : DesignReference
        about Pilot::FigurePracticeRequirements::attention {
        :>> urls =
            "https://fredericcj.github.io/DaaS/lessons/v1/";
    }
}
