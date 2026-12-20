// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Authoring {
    doc /*
     * Context annotations organise editorial review. Conditions in the
     * requirements still govern acceptance. A selector brings a check to
     * the reader’s attention and never changes its level or force.
     *
     * Match all named dimensions together. Alternatives within one
     * dimension are separated by a vertical bar. A star applies generally.
     * Each panel is evaluated independently before combining results.
     * Editions, observations, limits and applications remain distinct.
     */
    metadata def Facet {
        doc /* Controlled vocabulary for one editorial decision. */
        attribute dimension : ScalarValues::String;
        attribute choices : ScalarValues::String;
    }

    metadata def ArticleProfile {
        doc /* Bind a single existing article to its own acceptance group. */
        attribute slug : ScalarValues::String;
        attribute subjects : ScalarValues::String;
        attribute forms : ScalarValues::String;
        attribute features : ScalarValues::String;
    }

    metadata def Focus {
        doc /* Conditional review of the listed leaf IDs, led by the annotated leaf. */
        attribute selector : ScalarValues::String;
        attribute related : ScalarValues::String;
    }

    metadata def Digest {
        doc /* Informative evidence. The application is an Interface editorial choice. */
        attribute citation : ScalarValues::String;
        attribute locator : ScalarValues::String;
        attribute observation : ScalarValues::String;
        attribute caution : ScalarValues::String;
        attribute application : ScalarValues::String;
        attribute related : ScalarValues::String;
        attribute subjects : ScalarValues::String;
        attribute tasks : ScalarValues::String;
        attribute standing : ScalarValues::String;
        attribute address : ScalarValues::String;
    }

    metadata def Practice {
        doc /* Editorial technique and review prompt. Explain departures from advice. */
        attribute heading : ScalarValues::String;
        attribute selector : ScalarValues::String;
        attribute technique : ScalarValues::String;
        attribute rationale : ScalarValues::String;
        attribute inspection : ScalarValues::String;
        attribute related : ScalarValues::String;
        attribute evidence : ScalarValues::String;
    }

    metadata <V01> entryV01 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "topic";
        :>> choices = "digital-logic computer-arithmetic computer-systems
            storage internet-history email-security networks programming
            algorithms machine-learning embedded-systems mathematics
            software-quality accident-analysis concurrency real-time
            software-assurance";
    }

    metadata <V02> entryV02 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "task";
        :>> choices = "understand compare predict manipulate diagnose";
    }

    metadata <V03> entryV03 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "form";
        :>> choices = "home index about brief tutorial history presentation";
    }

    metadata <V04> entryV04 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "feature";
        :>> choices = "prose figure listing equation table cover navigation";
    }

    metadata <V05> entryV05 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "medium";
        :>> choices = "screen print projection";
    }

    metadata <V06> entryV06 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "theme";
        :>> choices = "light dark forced";
    }

    metadata <V07> entryV07 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "kind";
        :>> choices = "live trace inspection exercise static";
    }

    metadata <V08> entryV08 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "family";
        :>> choices = "circuit bit-grid truth-table timing register number-line
            derivation conversion byte-map byte-scale message evidence record
            lookup plot flow map network matrix schematic sequence schedule";
    }

    metadata <V09> entryV09 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "audience";
        :>> choices = "newcomer practitioner specialist";
    }

    metadata <V10> entryV10 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "scripts";
        :>> choices = "on off";
    }

    metadata <V11> entryV11 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "width";
        :>> choices = "narrow wide";
    }

    metadata <V12> entryV12 : Facet
        about InterfaceSystem::blog {
        :>> dimension = "basis";
        :>> choices = "measurement benchmark model document";
    }

    metadata <A01> entryA01 : ArticleProfile
        about InterfaceBaseline::mandatory::storageCapacity {
        :>> slug = "drive-capacity";
        :>> subjects = "storage";
        :>> forms = "brief";
        :>> features = "prose figure listing equation table navigation";
    }

    metadata <A02> entryA02 : ArticleProfile
        about InterfaceBaseline::mandatory::plainTextRfcs {
        :>> slug = "plain-text-rfcs";
        :>> subjects = "internet-history";
        :>> forms = "brief history";
        :>> features = "prose figure listing navigation";
    }

    metadata <A03> entryA03 : ArticleProfile
        about InterfaceBaseline::mandatory::digitalAddition {
        :>> slug = "binary-adders";
        :>> subjects = "digital-logic";
        :>> forms = "tutorial";
        :>> features = "prose figure equation table navigation";
    }

    metadata <A04> entryA04 : ArticleProfile
        about InterfaceBaseline::mandatory::numberRepresentation {
        :>> slug = "a-number-in-bits";
        :>> subjects = "computer-arithmetic";
        :>> forms = "tutorial";
        :>> features = "prose figure equation table navigation";
    }

    metadata <A05> entryA05 : ArticleProfile
        about InterfaceBaseline::mandatory::programmingModels {
        :>> slug = "c-data-models";
        :>> subjects = "computer-systems programming";
        :>> forms = "tutorial";
        :>> features = "prose figure listing equation table navigation";
    }

    metadata <A06> entryA06 : ArticleProfile
        about InterfaceBaseline::mandatory::senderInvestigation {
        :>> slug = "verify-email-senders";
        :>> subjects = "email-security networks";
        :>> forms = "tutorial";
        :>> features = "prose figure listing navigation";
    }

    metadata <A07> entryA07 : ArticleProfile
        about InterfaceBaseline::mandatory::softwareQuality {
        :>> slug = "therac-25-software-quality";
        :>> subjects = "software-quality embedded-systems programming
            computer-systems";
        :>> forms = "tutorial history";
        :>> features = "prose figure listing table navigation";
    }

    metadata <F01> entryF01 : Focus
        about InterfaceBaseline::mandatory::technicalGraphics::representation {
        :>> selector = "feature=figure";
        :>> related = "IF-FIG-01 IF-FIG-02 IF-FIG-03 IF-FIG-04 IF-FIG-05
            IF-FIG-06 IF-FIG-07 IF-FIG-08 IF-FIG-09 IF-FIG-10 IF-FIG-11
            IF-FIG-12 IF-FIG-13 IF-FIG-14 IF-ACC-10 IF-ACC-11 IF-REC-04
            IF-REC-05 IF-REC-06 IF-PLATE-01 IF-PLATE-02 IF-PLATE-03 IF-PLATE-04
            IF-PLATE-05 IF-PLATE-06 IF-PLATE-07";
    }

    metadata <F02> entryF02 : Focus
        about InterfaceBaseline::mandatory::typography::codeFace {
        :>> selector = "feature=listing|prose|figure|table";
        :>> related = "IF-TYP-03";
    }

    metadata <F03> entryF03 : Focus
        about InterfaceBaseline::mandatory::typography::mathTypesetting {
        :>> selector = "feature=equation|figure";
        :>> related = "IF-TYP-05";
    }

    metadata <F04> entryF04 : Focus
        about InterfaceBaseline::mandatory::readingExperience::frontPage {
        :>> selector = "form=home";
        :>> related = "IF-READ-01";
    }

    metadata <F05> entryF05 : Focus
        about InterfaceBaseline::mandatory::exposition::readerQuestion {
        :>> selector = "form=brief|tutorial|history|presentation";
        :>> related = "IF-STORY-01 IF-STORY-02 IF-STORY-03 IF-STORY-04";
    }

    metadata <F06> entryF06 : Focus
        about InterfaceBaseline::mandatory::viewportCoverage::fullWidth {
        :>> selector = "medium=screen";
        :>> related = "IF-VIEW-01 IF-VIEW-02 IF-VIEW-03 IF-VIEW-04 IF-VIEW-05
            IF-VIEW-06 IF-VIEW-07 IF-VIEW-08 IF-VIEW-09 IF-VIEW-10 IF-VIEW-11
            IF-VIEW-12 IF-SIZE-01 IF-SIZE-02 IF-SIZE-03 IF-SIZE-04";
    }
}
