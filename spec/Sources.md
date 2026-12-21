<!--
SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
SPDX-License-Identifier: AGPL-3.0-only
-->

# Sources and interpretation

## Language baseline

| Document | Application |
| --- | --- |
| [OMG SysML 2.0, Part 1, Language Specification](https://www.omg.org/spec/SysML/2.0/Language/PDF), formal/2026-03-02, March 2026 | Clauses 7.5–7.7 and 7.11 cover namespaces, definitions, usages, attributes and parts. Clauses 7.20 and 7.21.2 cover constraints, ID short names, textual documentation, subject parameters and subrequirements. Clause 7.24.2 covers verification objectives and links. Clause 9 defines the systems library. |
| [OMG Kernel Modeling Language 1.0](https://www.omg.org/spec/KerML/1.0/PDF), formal/2026-03-01, March 2026 | Clause 8.2 covers lexical and textual syntax. In particular, 8.2.3.3.2 covers documentation, 8.2.3.4 covers namespaces and 8.2.5.13 covers packages. The model relies on the standard scalar types, feature redefinition and qualified names. |
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | All applicable Level A and AA criteria apply. The directive adds stricter text contrast. Particular test references include SC 1.4.1, 1.4.4, 1.4.10, 1.4.11 and 1.4.12. |

[SysML specification catalogue](https://www.omg.org/spec/SysML/2.0) · [KerML specification catalogue](https://www.omg.org/spec/KerML/1.0)

## Requirement provenance

Keys beginning with U identify the author’s requests. Each requirement
records its keys in `sourceRefs`. The table maps them back to requirement
IDs. The visual design keys cover scope (`D-SCOPE`), purpose (`D-OBJ`),
obligations (`D-MODE`) and 26 numbered rules.

[DesignGuidance](model/17_DesignGuidance.sysml) links the informative
references to requirements through SysML metadata.

| Key | Origin | Resulting IDs |
| --- | --- | --- |
| `U01` | Initial public blog brief. Identity, editorial positioning, the first two short articles, Astro, GitHub Pages, repository, licence, SPDX, Git identity, review workflow and visual design. | `IF-ID-01`, `IF-ID-02`, `IF-ED-01`, `IF-ED-02`, `IF-ED-03`, `IF-ED-04`, `IF-ED-05`, `IF-ED-06`, `IF-ED-07`, `IF-PLT-01`, `IF-PLT-02`, `IF-PLT-03`, `IF-PLT-04`, `IF-PLT-05`, `IF-SCM-01`, `IF-SCM-02`, `IF-SCM-04`, `IF-SCM-05`, `IF-SCM-06`, `IF-LAY-01`, `IF-LAY-02`, `IF-CAP-01`, `IF-CAP-02`, `IF-CAP-03`, `IF-RFC-01`, `IF-RFC-02` |
| `U02` | Repository initialisation revision. The explicitly approved five-file first commit supersedes the earlier empty-commit proposal. | `IF-PLT-04`, `IF-SCM-04`, `IF-SCM-05`, `IF-SCM-06`, `IF-SCM-07` |
| `U03` | Subsequent project rules. Conventional Commits and an unprefixed LICENSE file. | `IF-PLT-04`, `IF-PLT-05`, `IF-PLT-06`, `IF-SCM-03` |
| `U04` | Author profiles, sole authorship and removal of the two README sections. | `IF-ID-03`, `IF-ID-04`, `IF-ID-05`, `IF-ID-06`, `IF-PLT-07`, `IF-ACC-03` |
| `U05` | In-depth digital adder article. Illustrations, instructional animations, interactive demonstration and reading layout. | `IF-ED-07`, `IF-LAY-08`, `IF-ADD-01`, `IF-ADD-02`, `IF-ADD-03`, `IF-ADD-04`, `IF-ADD-05`, `IF-ADD-06`, `IF-NUM-04` |
| `U06` | Number representation article. Integers, subtraction, binary floating point and terminology. | `IF-NUM-01`, `IF-NUM-02`, `IF-NUM-03`, `IF-NUM-04`, `IF-NUM-05`, `IF-NUM-06`, `IF-NUM-07`, `IF-NUM-08` |
| `U07` | Ten supplied screen allocations, scaling percentages and CSS viewports. Use the full width and preserve the physical size of text at 150%. The four-mode clarification of 20 December 2026 distinguishes the edge-to-edge outer layout from its centred, bounded reading frame. The article body stacks or pairs examples independently of the contents rail. See `IV-VIEW` for the measured transitions. | `IF-VIEW-01`, `IF-VIEW-02`, `IF-VIEW-03`, `IF-VIEW-04`, `IF-VIEW-05`, `IF-VIEW-06`, `IF-VIEW-07`, `IF-VIEW-08`, `IF-VIEW-09`, `IF-VIEW-10`, `IF-VIEW-11`, `IF-VIEW-12`, `IF-SIZE-01`, `IF-SIZE-02`, `IF-SIZE-03`, `IF-SIZE-04`, `IF-QA-01` |
| `U08` | Context-aware typography brief. Prose, code, Utopia and mathematical typesetting. | `IF-TYP-01`, `IF-TYP-02`, `IF-TYP-03`, `IF-TYP-04`, `IF-TYP-05` |
| `U09` | Illustrated programming data model article and editorial confidentiality. | `IF-ED-08`, `IF-ABI-01`, `IF-ABI-02`, `IF-ABI-03`, `IF-ABI-04` |
| `U10` | Extensive illustrated email sender verification guide, practical examples and hands-on exercises. | `IF-MAIL-01`, `IF-MAIL-02` |
| `U11` | Author’s publication pilot. First-person explanatory writing, redesigned illustrations, warm paper and dark ink, complementary dark theme, legible technical figures and preserved addresses. This revises P1 for the pilot. | `IF-COL-01`, `IF-COL-02`, `IF-STORY-01`, `IF-STORY-02`, `IF-STORY-03`, `IF-STORY-04`, `IF-PLATE-01`, `IF-PLATE-02`, `IF-PLATE-03`, `IF-PLATE-04`, `IF-PLATE-05`, `IF-PLATE-06`, `IF-PLATE-07`, `IF-READ-01`, `IF-READ-02`, `IF-READ-03`, `IF-READ-04`, `IF-READ-05` |
| `U12` | Author’s request for shared Docker verification, local deployment and isolated side-by-side review. | `IF-RUN-01`, `IF-RUN-02`, `IF-RUN-03`, `IF-RUN-04` |
| `U13` | Author’s follow-up to the review of release 15. Section layout, reversible comparisons, timed figures and evidence for the six articles. | `IF-LAY-04`, `IF-LAY-07`, `IF-LAY-08`, `IF-ACC-07`, `IF-ACC-10`, `IF-VIEW-01`, `IF-CAP-02`, `IF-RFC-01`, `IF-ADD-02`, `IF-ADD-03`, `IF-ADD-04`, `IF-ADD-05`, `IF-NUM-02`, `IF-NUM-04`, `IF-NUM-06`, `IF-ABI-01`, `IF-MAIL-01`, `IF-MAIL-05`, `IF-STORY-01`, `IF-STORY-03`, `IF-PLATE-01`, `IF-PLATE-07`, `IF-READ-01`, `IF-READ-02`, `IF-READ-03`, `IF-READ-04`, `IF-READ-05`, `IF-RUN-04` |
| `U14` | Author’s illustrated chapter for control engineers. Investigate the Therac-25, reconstruct a race, compare C and AUTOSAR mechanisms and review a fictional torque controller for release. See [readings D75–D84](model/23_Reading.sysml) for evidence and limits. | `IF-SWQ-01`, `IF-SWQ-02`, `IF-SWQ-03`, `IF-SWQ-04`, `IF-SWQ-05`, `IF-SWQ-06`, `IF-SWQ-07`, `IF-SWQ-08`, `IF-SWQ-09`, `IF-SWQ-10` |
| `U15` | Author’s follow-up to release 16, applied to all seven articles. Bring evidence closer, pause hidden experiments, protect predictions, keep results readable and stable, index all examples and match instructions to their state. | `IF-LAY-07`, `IF-ACC-07`, `IF-QA-09`, `IF-CAP-02`, `IF-RFC-01`, `IF-ADD-01`, `IF-ADD-02`, `IF-ADD-03`, `IF-ADD-04`, `IF-ADD-05`, `IF-NUM-02`, `IF-NUM-05`, `IF-ABI-01`, `IF-MAIL-15`, `IF-STORY-03`, `IF-READ-05` |
| `U16` | Author’s revision following release 18. Pair related passages, centre each bounded exhibit in its own allocation, offer paragraph alignment, protect predictions and extend catalogue and figure discovery. This revises the reading measure and the earlier T3 alignment advice. | `IF-LAY-04`, `IF-LAY-07`, `IF-VIEW-01`, `IF-VIEW-02`, `IF-QA-09`, `IF-REC-03`, `IF-NUM-05`, `IF-STORY-03`, `IF-READ-01`, `IF-READ-02`, `IF-READ-05`, `IF-SWQ-03`, `IF-SWQ-04`, `IF-SWQ-05`, `IF-SWQ-07`, `IF-SWQ-09`, `IF-SWQ-10` |
| `DAAS-M` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · comparisons and reader tasks (M lessons, revision d744cc3). | `IF-STORY-03`, `IF-PLATE-01`, `IF-RUN-04` |
| `DAAS-C` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · contrast and tone (C lessons, revision d744cc3). | `IF-COL-01`, `IF-COL-02` |
| `DAAS-F` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · type and notation (F lessons, revision d744cc3). | `IF-PLATE-05`, `IF-READ-03` |
| `DAAS-L` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · layout and measure (L lessons, revision d744cc3). | `IF-PLATE-03`, `IF-READ-02` |
| `DAAS-S` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · shapes and controls (S lessons, revision d744cc3). | `IF-PLATE-04`, `IF-READ-04` |
| `DAAS-V` | [Design as a Science](https://fredericcj.github.io/DaaS/course/) · visual guidance (V lessons, revision d744cc3). | `IF-STORY-01`, `IF-PLATE-02`, `IF-PLATE-07`, `IF-READ-01`, `IF-READ-05` |
| `U10-SPF` | SPF identity and policy evaluation. | `IF-MAIL-03` |
| `U10-DKIM` | DKIM selector, signing domain, key and verification. | `IF-MAIL-04` |
| `U10-DMARC` | DMARC policy and identifier alignment. | `IF-MAIL-05` |
| `U10-ARC` | Authentication evidence across intermediaries. | `IF-MAIL-06` |
| `U10-BIMI` | Brand marks and supporting evidence. | `IF-MAIL-07` |
| `U10-DANE` | DNSSEC-authenticated mail transport associations. | `IF-MAIL-08` |
| `U10-STS` | MTA-STS policy discovery and enforcement. | `IF-MAIL-09` |
| `U10-FCR` | Reverse and forward DNS confirmation. | `IF-MAIL-10` |
| `U10-HELO` | SMTP client greeting checks. | `IF-MAIL-11` |
| `U10-MX` | Mail exchange routes and fallback. | `IF-MAIL-12` |
| `U10-BL` | IP and domain blocklist answers. | `IF-MAIL-13` |
| `U10-SEC` | DNSSEC chain of trust. | `IF-MAIL-14` |
| `U10-REG` | Domain holder, registrar, lookup services and the regional dimension of registration. | `IF-MAIL-15`, `IF-MAIL-16` |
| `D-SCOPE` | Directive scope. All authored surfaces and factual integrity. | `IF-LAY-01`, `IF-FIG-02` |
| `D-OBJ` | Directive objective. Purpose, rapid orientation, comparisons and retained complexity. | `IF-ED-07`, `IF-LAY-02`, `IF-VIEW-02`, `IF-QA-08`, `IF-ADD-06` |
| `D-MODE` | Directive requirement language. Authority, justified departures and reader control. | `IF-COL-05`, `IF-ACC-07`, `IF-QA-11` |
| `P1` | Palette · directive rule P1. | `IF-COL-01`, `IF-COL-02` |
| `P2` | Palette · directive rule P2. | `IF-COL-03` |
| `P3` | Palette · directive rule P3. | `IF-COL-02`, `IF-CON-04` |
| `P4` | Palette · directive rule P4. | `IF-COL-04`, `IF-QA-02` |
| `C1` | Contrast · directive rule C1. | `IF-CON-01`, `IF-REC-05` |
| `C2` | Contrast · directive rule C2. | `IF-CON-02`, `IF-CON-03` |
| `C3` | Contrast · directive rule C3. | `IF-CON-04`, `IF-CON-05` |
| `S1` | Structure · directive rule S1. | `IF-LAY-03`, `IF-LAY-04` |
| `S2` | Structure · directive rule S2. | `IF-LAY-05`, `IF-LAY-06` |
| `S3` | Structure · directive rule S3. | `IF-LAY-07`, `IF-VIEW-01` |
| `S4` | Structure · directive rule S4. | `IF-LAY-06`, `IF-LAY-08` |
| `T1` | Typography · directive rule T1. | `IF-TYP-01`, `IF-TYP-03`, `IF-TYP-06`, `IF-TYP-07` |
| `T2` | Typography · directive rule T2. | `IF-VIEW-01`, `IF-REC-01`, `IF-REC-02` |
| `T3` | Typography · directive rule T3. | `IF-TYP-05`, `IF-TYP-08`, `IF-REC-03` |
| `G1` | Scientific graphics · directive rule G1. | `IF-FIG-01`, `IF-FIG-02`, `IF-FIG-03` |
| `G2` | Scientific graphics · directive rule G2. | `IF-FIG-04`, `IF-FIG-05`, `IF-FIG-06`, `IF-FIG-07`, `IF-FIG-08` |
| `G3` | Scientific graphics · directive rule G3. | `IF-FIG-08`, `IF-FIG-09`, `IF-FIG-10`, `IF-FIG-11`, `IF-FIG-12` |
| `G4` | Scientific graphics · directive rule G4. | `IF-REC-04`, `IF-REC-05` |
| `G5` | Scientific graphics · directive rule G5. | `IF-TYP-07`, `IF-FIG-13`, `IF-FIG-14` |
| `A1` | Accessibility · directive rule A1. | `IF-COL-04`, `IF-ACC-01`, `IF-ACC-02`, `IF-ACC-03`, `IF-ACC-04`, `IF-ACC-05`, `IF-ACC-06`, `IF-QA-03` |
| `A2` | Accessibility · directive rule A2. | `IF-COL-05`, `IF-ACC-07`, `IF-ACC-08`, `IF-ACC-09`, `IF-SIZE-01`, `IF-SIZE-02`, `IF-SIZE-03`, `IF-SIZE-04`, `IF-QA-03`, `IF-QA-04`, `IF-QA-05`, `IF-QA-06` |
| `A3` | Accessibility · directive rule A3. | `IF-LAY-03`, `IF-ACC-02`, `IF-ACC-10`, `IF-ACC-11` |
| `V1` | Verification · directive rule V1. | `IF-VIEW-02`, `IF-QA-01`, `IF-REC-06` |
| `V2` | Verification · directive rule V2. | `IF-ACC-08`, `IF-ACC-09`, `IF-QA-02`, `IF-QA-03`, `IF-QA-04`, `IF-QA-05`, `IF-QA-06`, `IF-QA-07` |
| `V3` | Verification · directive rule V3. | `IF-QA-08`, `IF-QA-09` |
| `V4` | Verification · directive rule V4. | `IF-FIG-12`, `IF-QA-10` |

## Scope decisions

- The whole public blog is the system. Process requirements govern changes to its publication source. The initialisation rule records a single historic exception. The later exemption for LICENSE controls the repository header rule.
- The proposed short-article titles were examples. The briefs constrain the subject matter. Neutral wording preserves the distinction between a unit conversion and other reasons for a storage discrepancy.
- The publication uses AGPL-3.0-only as the concrete interpretation of AGPLv3, matching the existing Interface repository. The SPDX requirement has its own format-compatible header and third-party notice checks. The spec model carries the same project SPDX tags.
- Lato is the example sans serif. The monospace candidates were Intel One Mono, JetBrains Mono, Nerd Fonts and Iosevka. Utopia is specified when a serif text face is appropriate. LaTeX, MathJax and Typst exemplify mathematical rendering. The renderer, particular monospace font and responsive layout mechanism remain design decisions.
- The pilot keeps precise corners in technical drawings and lightly rounds interactive targets. U11 permits tone-balanced neutral grounds and richer editorial art. P1 still requires distinguishable roles. The 7:1 text and 3:1 non-text requirements remain mandatory. Course recommendations inform implementation choices within these limits.
- The 150% equality is a comparison on the same display under matched reader settings. Rendering measurements can be rounded by tools. The specification imposes the requested equality and adopts no arbitrary tolerance. Reader-selected zoom and text enlargement have priority.
- The sender guide preserves the requested investigations with technically qualified outcomes. A DKIM verifier checks a signature and body digest. Domain registrars may operate across borders. IP registrations use regional Internet registries. Evidence of authentication, transport and registration has different scopes. See [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376.html), [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html), [ICANN registration roles](https://www.icann.org/resources/pages/domain-name-registration-process-2023-11-02-en.html) and [IANA number resources](https://www.iana.org/numbers).
