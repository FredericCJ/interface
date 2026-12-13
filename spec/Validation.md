<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Original validation record

13 December 2026 · Interface requirements baseline

This record accompanies the original source distribution. It describes the
checks performed before import. Follow the [repository instructions](README.md)
to validate the current working tree.

## Scope

The checks below assess the model, the consistency of the review registers and the archive contents. They do not test a running blog, attest WCAG conformance or report user-comprehension outcomes. The twenty verification objectives remain planned work. No satisfaction relationships or verdicts are inferred from parsing.

## Language checks

The SysML v2 Pilot Implementation, release 2026-04, kernel 0.59.0, was run on OpenJDK 21 with its standard libraries. The release carries the SysML 2.0 and KerML 1.0 library generation. The test used the language processor inside the distribution.

The downloaded kernel ZIP matched the release digest `1ef7e89abebbc008c5c2707f8b2f34630b3ab971de7b38f6d0240da6f461a828` (SHA-256).

The processor reported zero syntax errors, semantic errors and model warnings both when loading files sequentially and when reading the combined source. The following counts exclude Java runtime and logging configuration messages.

```text
model/00_DisplayConditions.sysml | syntax 0 | semantic 0 | warnings 0
model/01_InterfaceSystem.sysml | syntax 0 | semantic 0 | warnings 0
model/10_Publication.sysml | syntax 0 | semantic 0 | warnings 0
model/11_Engineering.sysml | syntax 0 | semantic 0 | warnings 0
model/12_Presentation.sysml | syntax 0 | semantic 0 | warnings 0
model/13_ScientificGraphics.sysml | syntax 0 | semantic 0 | warnings 0
model/14_InclusiveAccess.sysml | syntax 0 | semantic 0 | warnings 0
model/15_DisplayRequirements.sysml | syntax 0 | semantic 0 | warnings 0
model/16_QualityReview.sysml | syntax 0 | semantic 0 | warnings 0
model/17_DesignGuidance.sysml | syntax 0 | semantic 0 | warnings 0
model/18_ShortArticles.sysml | syntax 0 | semantic 0 | warnings 0
model/19_ComputingArticles.sysml | syntax 0 | semantic 0 | warnings 0
model/20_SenderGuide.sysml | syntax 0 | semantic 0 | warnings 0
model/90_InterfaceBaseline.sysml | syntax 0 | semantic 0 | warnings 0
model/99_InterfaceVerification.sysml | syntax 0 | semantic 0 | warnings 0
Validated 15 SysML source files.
Joined packages | syntax 0 | semantic 0 | warnings 0
```

These are results from one implementation and its library version. The OMG specifications linked in [Sources.md](Sources.md) remain the normative language references.

## Coverage and integrity

- 151 unique leaf IDs, comprising 145 mandatory requirements and six advisory practices.
- 20 verification cases. Each leaf has a corresponding verification link and appears in the plan.
- All 26 numbered rules in the supplied visual directive have reverse source traces. The source index also identifies the scope, objective and requirement-language provisions.
- Ten profiles match the supplied screen allocations, scaling percentages and CSS viewports. Four explicit physical-size equalities reference the correct 100% counterparts.
- The audit checks the mandatory text and non-text contrast thresholds, reflow conditions, text enlargement and four simultaneous text-spacing inputs.
- The prose in the register matches the SysML requirement documentation. The traceability check also compares declared IDs, source keys, levels, methods and paths with their indexes.

The audit script checks this baseline’s structure and counts. Update its expectations deliberately if the baseline changes. Semantic review of natural-language statements remains necessary.
