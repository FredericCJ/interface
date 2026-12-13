// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Publication {
    private import InterfaceSystem::*;

    requirement def IdentityRequirements {
        doc /* Publication identity and authorship. */
        subject site : Interface;

        requirement <'IF-ID-01'> titleText : BlogRequirement {
            doc /* The blog shall be named Interface. */
            attribute :>> sourceRefs = "U01";
            require constraint { site.publicationName == "Interface" }
            require constraint {
                doc /*
                 * The public masthead identifies the publication by the required name.
                 */
            }
        }

        requirement <'IF-ID-02'> byline : BlogRequirement {
            doc /*
             * The publication shall credit Frédéric C. J. Ferragne as its author.
             */
            attribute :>> sourceRefs = "U01";
            require constraint { site.authorName == "Frédéric C. J. Ferragne" }
            require constraint {
                doc /*
                 * The visible byline spells the author’s name and initials correctly.
                 */
            }
        }

        requirement <'IF-ID-03'> soleWriter : BlogRequirement {
            doc /* Frédéric C. J. Ferragne shall be the sole writer of Interface. */
            attribute :>> sourceRefs = "U04";
            require constraint { site.writerCount == 1 }
            require constraint {
                doc /* The single writer is the named author of Interface. */
            }
        }

        requirement <'IF-ID-04'> linkedIn : BlogRequirement {
            doc /*
             * The blog shall provide a clearly identifiable link to the author’s LinkedIn
             * profile.
             */
            attribute :>> sourceRefs = "U04";
            require constraint {
                site.linkedInUrl ==
                "https://www.linkedin.com/in/fredericferragne/"
            }
            require constraint {
                doc /*
                 * The label makes the LinkedIn destination clear and the link reaches the
                 * specified profile.
                 */
            }
        }

        requirement <'IF-ID-05'> githubProfile : BlogRequirement {
            doc /*
             * The blog shall provide a clearly identifiable link to the author’s GitHub profile.
             */
            attribute :>> sourceRefs = "U04";
            require constraint { site.githubUrl == "https://github.com/FredericCJ" }
            require constraint {
                doc /*
                 * The public author link is recognisable as the GitHub profile, distinct from
                 * the source repository link.
                 */
            }
        }

        requirement <'IF-ID-06'> orcidProfile : BlogRequirement {
            doc /*
             * The blog shall provide a clearly identifiable link to the author’s ORCID record.
             */
            attribute :>> sourceRefs = "U04";
            require constraint { site.orcidUrl == "https://orcid.org/0009-0003-7750-4573" }
            require constraint {
                doc /*
                 * The link identifies ORCID and leads to the author’s persistent identifier.
                 */
            }
        }
    }

    requirement def EditorialScopeRequirements {
        doc /* Editorial scope and reading experience. */
        subject site : Interface;

        requirement <'IF-ED-01'> publicAudience : BlogRequirement {
            doc /*
             * Interface shall be a public, personal publication on software and computing.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * Readers outside the company can reach the blog and read its articles without
                 * company credentials.
                 */
            }
        }

        requirement <'IF-ED-02'> technicalFocus : BlogRequirement {
            doc /*
             * Interface shall centre on low-level software, computer science and computer
             * engineering.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * The editorial scope identifies all three fields as primary subjects.
                 */
            }
        }

        requirement <'IF-ED-03'> historicalFocus : BlogRequirement {
            doc /*
             * Interface shall cover the history of computing and its engineering conventions.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * The catalogue includes historical context for contemporary technical
                 * practices.
                 */
            }
        }

        requirement <'IF-ED-04'> operationalTopics : BlogRequirement {
            doc /*
             * Interface shall give operational practices a secondary role, including version
             * control.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * The main editorial focus remains on systems, mechanisms and their history.
                 * Version control may appear in a supporting role.
                 */
            }
        }

        requirement <'IF-ED-05'> shortArticles : BlogRequirement {
            doc /*
             * Interface shall support short articles that bring a focused subject to the
             * reader’s attention.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * A brief article can communicate one technical or historical point without
                 * requiring a long-form treatment.
                 */
            }
        }

        requirement <'IF-ED-06'> inDepthArticles : BlogRequirement {
            doc /*
             * Interface shall support in-depth technical articles on subjects selected by the
             * author.
             */
            attribute :>> sourceRefs = "U01";
            require constraint {
                doc /*
                 * Long-form articles can develop a mechanism step by step and integrate worked
                 * examples and explanatory figures.
                 */
            }
        }

        requirement <'IF-ED-07'> technicalReading : BlogRequirement {
            doc /*
             * The presentation shall help readers concentrate on understanding the systems and
             * principles explained in an article.
             */
            attribute :>> sourceRefs = "U01 U05 D-OBJ";
            require constraint {
                doc /*
                 * The reading sequence connects the question, explanation and relevant
                 * illustration without unrelated interruptions.
                 */
            }
        }

        requirement <'IF-ED-08'> confidentialContext : BlogRequirement {
            doc /*
             * Background designated confidential by the author shall remain outside the public
             * publication.
             */
            attribute :>> sourceRefs = "U09";
            require constraint {
                doc /*
                 * Review all exposed article text, metadata and supporting material for
                 * exclusion of information supplied in confidence.
                 */
            }
        }
    }
}
