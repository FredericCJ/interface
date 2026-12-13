// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package Engineering {
    private import InterfaceSystem::*;

    requirement def PlatformRequirements {
        doc /* Publication platform and licensing. */
        subject site : Interface;

        requirement <'IF-PLT-01'> astro : BlogRequirement {
            doc /* Interface shall be built with Astro. */
            attribute :>> sourceRefs = "U01";
            require constraint { site.generatorName == "Astro" }
        }

        requirement <'IF-PLT-02'> pages : BlogRequirement {
            doc /* Interface shall publish the public blog through GitHub Pages. */
            attribute :>> sourceRefs = "U01";
            require constraint { site.hostingService == "GitHub Pages" }
        }

        requirement <'IF-PLT-03'> repository : BlogRequirement {
            doc /*
             * The source of Interface shall be maintained in the FredericCJ/interface
             * repository.
             */
            attribute :>> sourceRefs = "U01";
            require constraint { site.repositoryUrl == "https://github.com/FredericCJ/interface" }
        }

        requirement <'IF-PLT-04'> licence : BlogRequirement {
            doc /*
             * The repository shall be licensed under GNU Affero General Public License version
             * 3, with the licence text in LICENSE.
             */
            attribute :>> sourceRefs = "U01 U02 U03";
            require constraint { site.licenceIdentifier == "AGPL-3.0-only" }
            require constraint {
                doc /*
                 * The repository includes the complete corresponding AGPLv3 text.
                 */
            }
        }

        requirement <'IF-PLT-05'> spdxHeaders : BlogRequirement {
            doc /*
             * Each tracked repository file except LICENSE shall carry an SPDX 3 header in syntax
             * compatible with its format.
             */
            attribute :>> sourceRefs = "U01 U03";
            require constraint {
                doc /*
                 * An inventory of tracked files shows a header identifying copyright and the
                 * project licence, with appropriate original notices and licence identifiers
                 * retained for third-party works.
                 */
            }
        }

        requirement <'IF-PLT-06'> licenceException : BlogRequirement {
            doc /* LICENSE shall contain the licence text without an SPDX header. */
            attribute :>> sourceRefs = "U03";
            require constraint {
                doc /*
                 * The licence begins with the actual AGPLv3 text and has no prepended project
                 * metadata.
                 */
            }
        }

        requirement <'IF-PLT-07'> readmeScope : BlogRequirement {
            doc /*
             * The README shall omit the sections “Read and develop” and “Write an article”.
             */
            attribute :>> sourceRefs = "U04";
            require constraint {
                doc /*
                 * Neither section appears in the README. The editorial workflow reflects sole
                 * authorship.
                 */
            }
        }
    }

    requirement def ChangeControlRequirements {
        doc /* Change control and commit identity. */
        subject site : Interface;

        requirement <'IF-SCM-01'> authorIdentity : BlogRequirement {
            doc /*
             * All commits made for Interface shall use FredericCJ
             * <frederic.ferragne@outlook.com> as the Git author.
             */
            attribute :>> sourceRefs = "U01";
            require constraint { site.commitAuthor == "FredericCJ <frederic.ferragne@outlook.com>" }
        }

        requirement <'IF-SCM-02'> committerIdentity : BlogRequirement {
            doc /*
             * All commits made for Interface shall use FredericCJ
             * <frederic.ferragne@outlook.com> as the Git committer.
             */
            attribute :>> sourceRefs = "U01";
            require constraint { site.committer == "FredericCJ <frederic.ferragne@outlook.com>" }
        }

        requirement <'IF-SCM-03'> conventionalCommits : BlogRequirement {
            doc /*
             * All commit messages for Interface shall follow Conventional Commits.
             */
            attribute :>> sourceRefs = "U03";
            require constraint {
                doc /*
                 * The subject has a type, optional scope and optional breaking-change marker
                 * followed by the prescribed separator and description. Bodies and footers
                 * follow the convention when used.
                 */
            }
        }

        requirement <'IF-SCM-04'> temporaryBranch : BlogRequirement {
            doc /*
             * Each change after initialisation shall originate on a temporary working branch.
             */
            attribute :>> sourceRefs = "U01 U02";
            require constraint {
                doc /*
                 * A proposed change has a temporary source branch distinct from the default
                 * branch.
                 */
            }
        }

        requirement <'IF-SCM-05'> pullRequest : BlogRequirement {
            doc /*
             * Changes shall be proposed through a pull request before integration into the
             * default branch.
             */
            attribute :>> sourceRefs = "U01 U02";
            require constraint {
                doc /*
                 * Each integrated change after initialisation is traceable to a prior pull
                 * request.
                 */
            }
        }

        requirement <'IF-SCM-06'> noDirectPush : BlogRequirement {
            doc /*
             * Direct pushes to the default branch shall be prohibited after the authorised
             * initial commit.
             */
            attribute :>> sourceRefs = "U01 U02";
            require constraint {
                doc /*
                 * The only permitted direct update to main is the one-time initialisation.
                 * Publishing a temporary review branch remains possible.
                 */
            }
        }

        requirement <'IF-SCM-07'> initialCommit : BlogRequirement {
            doc /*
             * The one-time initial commit on main shall contain exactly README.md, .gitignore,
             * .gitattributes, .editorconfig and LICENSE.
             */
            attribute :>> sourceRefs = "U02";
            require constraint {
                doc /*
                 * The initial tree has those five paths and no others. This historical
                 * permission grants no exception for subsequent work.
                 */
            }
        }
    }
}
