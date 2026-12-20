// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package InterfaceBaseline {
    private import InterfaceSystem::*;

    requirement def MandatoryRequirements {
        doc /*
         * The conjunctive acceptance baseline. Every nested requirement shares
         * the whole-blog subject. Conditions stated in the text limit applicability.
         */
        subject site : Interface;
        requirement exposition : Pilot::ExpositionRequirements;
        requirement figurePractice : Pilot::FigurePracticeRequirements;
        requirement readingExperience : Pilot::ReadingExperienceRequirements;
        requirement localDelivery : Pilot::LocalDeliveryRequirements;
        requirement identity : Publication::IdentityRequirements;
        requirement editorialScope : Publication::EditorialScopeRequirements;
        requirement platform : Engineering::PlatformRequirements;
        requirement changeControl : Engineering::ChangeControlRequirements;
        requirement composition : Presentation::CompositionRequirements;
        requirement palette : Presentation::PaletteRequirements;
        requirement contrast : Presentation::ContrastRequirements;
        requirement typography : Presentation::TypographyRequirements;
        requirement technicalGraphics : ScientificGraphics::TechnicalGraphicsRequirements;
        requirement accessibleUse : InclusiveAccess::AccessibleUseRequirements;
        requirement viewportCoverage : DisplayRequirements::ViewportCoverageRequirements;
        requirement physicalTextSize : DisplayRequirements::PhysicalTextSizeRequirements;
        requirement reviewDuties : QualityReview::ReviewDutiesRequirements;
        requirement storageCapacity : ShortArticles::StorageCapacityRequirements;
        requirement plainTextRfcs : ShortArticles::PlainTextRfcsRequirements;
        requirement digitalAddition : ComputingArticles::DigitalAdditionRequirements;
        requirement numberRepresentation : ComputingArticles::NumberRepresentationRequirements;
        requirement programmingModels : ComputingArticles::ProgrammingModelsRequirements;
        requirement senderInvestigation : SenderGuide::SenderInvestigationRequirements;
        requirement softwareQuality : SoftwareQuality::SoftwareQualityRequirements;

    }

    requirement <'IF-BASE'> mandatory : MandatoryRequirements {
        doc /* Mandatory system baseline for Interface. */
        subject site : Interface = blog;
    }

    requirement def RecommendedPractices {
        doc /*
         * Separate review of preferred solutions. A departure does not fail the
         * mandatory baseline solely because this advisory group is unmet.
         */
        subject site : Interface;
        requirement designAdvice : DesignGuidance::DesignAdviceRequirements;
    }

    requirement <'IF-ADVICE'> recommendations : RecommendedPractices {
        doc /* Reviewable guidance outside the mandatory requirement tree. */
        subject site : Interface = blog;
    }
}
