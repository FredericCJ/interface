// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package SoftwareQuality {
    private import InterfaceSystem::*;

    requirement def SoftwareQualityRequirements {
        doc /* Software quality in safety-critical control. */
        subject site : Interface;

        requirement <'IF-SWQ-01'> caseHistory : BlogRequirement {
            doc /*
             * The chapter shall use the Therac-25 accidents to explain why
             * engineering the implementation matters as much as designing the
             * control law.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Identify six reported overexposures. Cross-check the
                 * outcomes and explain uncertainty about individual causes.
                 * Distinguish the two Tyler incidents from the January 1987
                 * Yakima event. Separate the operator’s correction from the
                 * design failures that made ordinary editing dangerous.
                 */
            }
        }

        requirement <'IF-SWQ-02'> beamPaths : BlogRequirement {
            doc /*
             * The article shall illustrate the electron and X-ray
             * configurations and the physical hazard of an inconsistent
             * setup.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Show the initial electron beam in both paths. Identify the
                 * role of the X-ray conversion target. Contrast the displayed
                 * request, retained settings and physical configuration at
                 * Tyler. Explain the limits of the diagnostics and the need
                 * for independent protection.
                 */
            }
        }

        requirement <'IF-SWQ-03'> missedEdit : BlogRequirement {
            doc /*
             * The article shall reconstruct the missed edit at Tyler and
             * identify which evidence supports each causal step.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Trace the shared mode and energy information, concurrent
                 * consumers, magnet preparation and completion indication.
                 * Explain how the consumers could act on different versions.
                 * Distinguish the published reconstruction from original code
                 * and from the separate teaching models.
                 */
            }
        }

        requirement <'IF-SWQ-04'> sharedState : BlogRequirement {
            doc /*
             * The chapter shall teach shared state, concurrency, preemption
             * and race conditions to a control engineer new to concurrent
             * programming.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Illustrate task progress and retained local values on one
                 * processor. Move one edit across the check and observe how
                 * the conclusion changes. Distinguish a timing-dependent
                 * protocol failure from a C data race and explain the
                 * latter’s undefined behaviour.
                 */
            }
        }

        requirement <'IF-SWQ-05'> torqueSnapshot : BlogRequirement {
            doc /*
             * The article shall demonstrate how individually atomic accesses
             * can produce an inconsistent vehicle torque command.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Use a fictional symmetric magnitude limit. The requested
                 * torque and limit change from (+80, 20) to (−10, 80) in N·m.
                 * Compare all six orders of two sequentially consistent
                 * writes and two reads that preserve each task’s order.
                 * Identify both mixed pairs, including the one whose output
                 * looks correct. Distinguish possible orders from
                 * probabilities and schedules on a particular target.
                 */
            }
        }

        requirement <'IF-SWQ-06'> mutualExclusion : BlogRequirement {
            doc /*
             * The chapter shall demonstrate mutual exclusion and compare ways
             * to share a consistent command.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Protect the complete update and copy with the same mutex.
                 * Explain ownership, blocking and deadlock. Contrast single
                 * ownership and message passing with shared data. Explain the
                 * limits of volatile access and distinguish atomicity,
                 * ordering and visibility.
                 */
            }
        }

        requirement <'IF-SWQ-07'> taskTiming : BlogRequirement {
            doc /*
             * The chapter shall show when a correctly synchronised
             * computation can still miss a deadline.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Keep work, release instants, time scale and deadline fixed
                 * for the scheduling comparison. Locate the blocking
                 * interval, priority inversion and medium-priority
                 * interference. Explain how inheritance differs from a
                 * ceiling applied on resource acquisition. State the model
                 * assumptions.
                 */
            }
        }

        requirement <'IF-SWQ-08'> executionBoundary : BlogRequirement {
            doc /*
             * The chapter shall connect an AUTOSAR Classic application
             * runnable to its run-time environment and OS task.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Identify the consistency boundary for data access and an
                 * exclusive area. Relate it to the configured runnable
                 * mapping. Distinguish same-core resource protection from
                 * synchronisation across cores and explain the restrictions
                 * on interrupt contexts. Qualify illustrative API usage by
                 * release and configuration.
                 */
            }
        }

        requirement <'IF-SWQ-09'> currentCommand : BlogRequirement {
            doc /*
             * The chapter shall distinguish a coherent command from a fresh
             * acknowledgement and a verified physical state.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Present an acknowledgement for A after B supersedes it.
                 * Compare a readiness flag with a guard that checks the reply
                 * against the pending command. Explain the remaining risk of
                 * identifier reuse across a restart and the need for physical
                 * feedback.
                 */
            }
        }

        requirement <'IF-SWQ-10'> releaseEvidence : BlogRequirement {
            doc /*
             * The article shall ask the reader to decide whether to authorise
             * release of the fictional controller and justify the decision
             * with evidence.
             */
            attribute :>> sourceRefs = "U14";
            require constraint {
                doc /*
                 * Trace a hazard through the requirement, architecture,
                 * implementation, tests, change history, independent review
                 * and unresolved problems. Explain the distinct purposes of
                 * ISO 26262 and Automotive SPICE. Review missing evidence for
                 * the target build and return to the original question about
                 * readiness. Keep the decision possible without scripts and
                 * avoid claims of certification.
                 */
            }
        }
    }
}
