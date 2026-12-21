// Interface | System requirements | SysML v2.0
// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

package ComputingArticles {
    private import InterfaceSystem::*;

    requirement def DigitalAdditionRequirements {
        doc /* In-depth article on digital adders. */
        subject site : Interface;

        requirement <'IF-ADD-01'> halfAdder : BlogRequirement {
            doc /*
             * An in-depth article shall explain the half adder and how its two inputs determine
             * sum and carry.
             */
            attribute :>> sourceRefs = "U05 U15";
            require constraint {
                doc /*
                 * The reader can follow each input combination to its outputs.
                 * Begin with inputs 01. Ask which row rules out OR for the sum
                 * bit before explaining 11. Keep the worked reasoning and
                 * equations available after inspection, including on paper.
                 */
            }
        }

        requirement <'IF-ADD-02'> fullAdder : BlogRequirement {
            doc /*
             * The article shall explain the full adder, including the incoming carry and its
             * effect on sum and carry-out.
             */
            attribute :>> sourceRefs = "U05 U13 U15";
            require constraint {
                doc /*
                 * A worked addition distinguishes the full adder from the half
                 * adder. Show all eight input rows with the circuit and its
                 * current result. Identify the source of the carry for the
                 * selected inputs and label the fixed worked case with its own
                 * inputs. Keep each row action named consistently. Mark
                 * selection visibly and programmatically, preserve focus and
                 * reserve space for feedback. Use a question mark only for a
                 * pending signal.
                 */
            }
        }

        requirement <'IF-ADD-03'> rippleCarry : BlogRequirement {
            doc /*
             * The article shall explain the ripple-carry adder and the propagation of carry from
             * one bit position to the next.
             */
            attribute :>> sourceRefs = "U05 U13 U15";
            require constraint {
                doc /*
                 * The connection between adjacent stages and the effect of
                 * propagation through several stages are visible. Inspecting a
                 * stage preserves the elapsed steps, pending outputs, change
                 * markers and ability to resume. An unevaluated stage keeps its
                 * outputs unknown. An operand edit restores the solved state
                 * for the new inputs. Place the covered digits beside the
                 * column addition. Use one simulator for the presets. Keep each
                 * prediction near its inputs and its answer check near the
                 * result. Preserve the worked sequence on paper and with
                 * scripts blocked.
                 */
            }
        }

        requirement <'IF-ADD-04'> illustration : BlogRequirement {
            doc /*
             * The explanation shall use extensive illustrations and animations to teach the
             * three mechanisms.
             */
            attribute :>> sourceRefs = "U05 U13 U15";
            require constraint {
                doc /*
                 * Visual sequences expose the changes in signals and results as
                 * addition progresses. Compare 1111 and 1011 with a fixed 0000
                 * operand and the same rising carry. Share one cursor and a
                 * scale in model gate delays. Distinguish the continuous
                 * reading aid from the discrete outputs. A complete event table
                 * and solved still retain the comparison without playback. Keep
                 * the two carry and sum readings together by the transport.
                 * Separate the timestamp where space is tight. Preserve each
                 * short binary result intact when it fits and label the carry
                 * and sum separately when stacking.
                 */
            }
        }

        requirement <'IF-ADD-05'> demonstrator : BlogRequirement {
            doc /* The article shall provide an interactive adder demonstrator. */
            attribute :>> sourceRefs = "U05 U13 U15";
            require constraint {
                doc /*
                 * A reader can vary inputs and observe how the calculation and
                 * output change. For the timed comparison offer event steps in
                 * both directions, an accessible time slider, speed selection,
                 * pause, resume, replay and reset. Seeking preserves the paused
                 * state. Resume and rate changes preserve fractional time.
                 * Rendering frequency does not change the computed state. Treat
                 * the active diagram, controls and changing results as the
                 * experiment. Consulting the reference tables alone leaves
                 * playback paused.
                 */
            }
        }

        requirement <'IF-ADD-06'> learningLayout : BlogRequirement {
            doc /*
             * The article layout shall support sustained reading and comparison of circuit
             * behaviour with its explanation.
             */
            attribute :>> sourceRefs = "U05 D-OBJ";
            require constraint {
                doc /*
                 * The arrangement supports understanding of each step. Article-specific layout
                 * adaptation is permitted.
                 */
            }
        }
    }

    requirement def NumberRepresentationRequirements {
        doc /* In-depth article on number representations. */
        subject site : Interface;

        requirement <'IF-NUM-01'> unsignedValues : BlogRequirement {
            doc /* An in-depth article shall explain unsigned binary integers. */
            attribute :>> sourceRefs = "U06";
            require constraint {
                doc /*
                 * The reader can relate bit positions and their weights to a nonnegative
                 * integer.
                 */
            }
        }

        requirement <'IF-NUM-02'> signedMagnitude : BlogRequirement {
            doc /*
             * The article shall explain sign-and-magnitude representation and its two encodings
             * of zero.
             */
            attribute :>> sourceRefs = "U06 U13 U15";
            require constraint {
                doc /*
                 * The sign bit, magnitude and positive and negative zero
                 * patterns are distinguished. Keep the hexadecimal words and
                 * four interpretations before and after changing the sign bit.
                 * Preserve the sign of zero for both sign-and-magnitude and
                 * binary32. Allow a direct reset to the initial word. Match the
                 * prompt to the current example, including after a second flip
                 * or reset.
                 */
            }
        }

        requirement <'IF-NUM-03'> twosComplement : BlogRequirement {
            doc /*
             * The article shall explain two’s complement and how it resolves the duplicate
             * integer zero.
             */
            attribute :>> sourceRefs = "U06";
            require constraint {
                doc /*
                 * The representation connects signed range, a single zero and the interpretation
                 * of negative values.
                 */
            }
        }

        requirement <'IF-NUM-04'> subtraction : BlogRequirement {
            doc /*
             * The article shall show how two’s complement implements subtraction as addition on
             * a ripple-carry adder.
             */
            attribute :>> sourceRefs = "U06 U05 U13";
            require constraint {
                doc /*
                 * The explanation connects inversion and the added one to an
                 * existing carry input and a fixed-width sum. Align 0011, its
                 * inverse 1100 and the incremented 1101. Verify cancellation
                 * with 0011 + 1101 and separate the final carry from the four
                 * retained zero bits.
                 */
            }
        }

        requirement <'IF-NUM-05'> floatingPoint : BlogRequirement {
            doc /*
             * The article shall explain IEEE 754 single and double precision, binary32 and
             * binary64.
             */
            attribute :>> sourceRefs = "U06 U15 U16";
            require constraint {
                doc /*
                 * The two layouts identify sign, exponent and fraction fields
                 * and distinguish their precision. Pair the three packing
                 * steps for −13.25 with the corresponding binary32 fields.
                 * Place the two halfway cases beside the rounding rule. Show
                 * why changing only the sign bit of a NaN leaves both words
                 * classified as NaN, without implying numerical equality.
                 */
            }
        }

        requirement <'IF-NUM-06'> implicitBit : BlogRequirement {
            doc /*
             * The article shall explain how normalised binary floating-point numbers gain an
             * implicit leading significand bit.
             */
            attribute :>> sourceRefs = "U06 U13";
            require constraint {
                doc /*
                 * The account distinguishes stored fraction bits from precision
                 * and states where an implicit leading one does not apply. Keep
                 * 13.25 visible while shifting the binary point three places
                 * and compensating with the exponent.
                 */
            }
        }

        requirement <'IF-NUM-07'> floatingHardware : BlogRequirement {
            doc /*
             * The article shall explain the role of a floating-point unit and why floating-point
             * arithmetic can also be performed without dedicated FPU hardware.
             */
            attribute :>> sourceRefs = "U06";
            require constraint {
                doc /*
                 * The reader can distinguish the arithmetic operations, the specialised hardware
                 * and the possibility of software implementation.
                 */
            }
        }

        requirement <'IF-NUM-08'> vocabulary : BlogRequirement {
            doc /*
             * The article shall introduce precise vocabulary including least significant bit,
             * most significant bit, exponent, significand and mantissa.
             */
            attribute :>> sourceRefs = "U06";
            require constraint {
                doc /*
                 * LSB and MSB are expanded and explained. The article clarifies how the term
                 * mantissa is used in relation to significand and stored fraction.
                 */
            }
        }
    }

    requirement def ProgrammingModelsRequirements {
        doc /* Illustrated article on programming data models. */
        subject site : Interface;

        requirement <'IF-ABI-01'> threeModels : BlogRequirement {
            doc /* An illustrated article shall explain ILP32, LP64 and LLP64. */
            attribute :>> sourceRefs = "U09 U13 U15";
            require constraint {
                doc /*
                 * A reader can decode the names and compare the widths of int,
                 * long, long long and pointers for representative
                 * implementations. Place the selected ABI, field offsets and
                 * array stride beside the relevant offsetof calls. Use the same
                 * layout data as the illustrated record. Show the effect of
                 * member order on padding and stride beside the explanation,
                 * using the same data and keeping the complete offsets with the
                 * listing.
                 */
            }
        }

        requirement <'IF-ABI-02'> environment : BlogRequirement {
            doc /*
             * The article shall describe a programming data model as an execution-environment
             * and ABI design decision constrained by hardware and the instruction set
             * architecture.
             */
            attribute :>> sourceRefs = "U09";
            require constraint {
                doc /*
                 * The explanation distinguishes the platform’s choices from the processor’s
                 * instruction and register capabilities.
                 */
            }
        }

        requirement <'IF-ABI-03'> commonTargets : BlogRequirement {
            doc /*
             * The article shall relate the models to common 32-bit microcontroller targets,
             * Linux environments and Windows environments.
             */
            attribute :>> sourceRefs = "U09";
            require constraint {
                doc /*
                 * Representative cases include ILP32 on 32-bit targets, LP64 on common 64-bit
                 * Linux targets and LLP64 on 64-bit Windows.
                 */
            }
        }

        requirement <'IF-ABI-04'> windowsChoice : BlogRequirement {
            doc /*
             * The article shall explain why 64-bit Windows retained a 32-bit long and how that
             * affects portable software.
             */
            attribute :>> sourceRefs = "U09";
            require constraint {
                doc /*
                 * The reader can connect compatibility concerns with a concrete consequence of
                 * assuming long and pointers have equal width.
                 */
            }
        }
    }
}
