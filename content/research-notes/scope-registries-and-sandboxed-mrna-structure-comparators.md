---
title: "Scope registries and sandboxed mRNA structure comparators"
date: "2026-12-14"
updated: "2026-12-14"
status: "Current"
category: "Scientific boundaries"
summary: "How an explicit portfolio scope registry and an isolated RNA-pairing sandbox prevent over-claiming when comparing synonymous constructs under missing thermodynamic tools or unverified biological hypotheses."
evidenceScope: "Computational scope registries and sandboxed construct comparators (Jobs 819, 820, 823); UNVERIFIED_PUBLIC_CORPUS; Biological validation: NOT_AVAILABLE"
featured: false
bookSection: "Scientific boundaries"
bookOrder: 3
---

## Separating where computation applies from where it must stop

As computational sequence tools expand across diverse biologics, the highest-risk error is not a slow algorithm; it is applying an automated optimizer to a target class where the underlying bottleneck lies outside coding-sequence compilation.

To prevent silent scope creep, we formalized a portfolio scope registry that classifies each target program before any design run starts. Computational entries are separated from restricted groups where automated design stays disabled by default. Within computational pilots, each biological bottleneck is assigned an explicit proposed decision rather than automatically spawning a new custom algorithm:

- **`ADOPT_EXISTING_METHOD`:** Used when published domain engineering or screening methods already address the bottleneck, such as checking multi-pass transmembrane topology (for example, distinguishing a four-transmembrane protein from its soluble extracellular domain) or host-specific glycosylation pathways before codon compilation.
- **`HOLD`:** Used when the dominant uncertainty requires controlled wet-lab measurements, such as heavy-chain and light-chain expression stoichiometry matrices for monoclonal antibodies or disulfide-mediated dimerization harvest assays.
- **`PROPOSE_RESEARCH`:** Reserved for narrow computational questions that can be tested in an isolated sandbox without mutating production solvers.

## Honest reporting in a sandboxed mRNA structure comparator

One such sandbox question examined whether localized synonymous codon edits in a multi-domain model protein (a 439-amino-acid, 1,317-nucleotide Hemopexin coding sequence) altered RNA pairing scores across a downstream `+35` amino-acid exit-tunnel window while preserving 100% amino-acid identity across three candidate constructs (`TC_01`, `TC_02`, `TC_03`).

Two methodological guardrails proved essential during that sandbox check:

1. **Never relabel a proxy score as physical free energy:** When `ViennaRNA` (`RNAfold`) was not installed in the local execution environment, the sandbox comparator computed an exact weighted Nussinov dynamic-programming pairing proxy (`G-C=3`, `A-U=2`, `G-U=1`, minimum loop length `3`). The report explicitly disclosed `ViennaRNA: NOT_AVAILABLE` and refused to present the Nussinov score as Turner-2004 `kcal/mol` minimum free energy.
2. **Do not over-interpret identical deterministic outputs:** Across the three compared constructs, the downstream window (`aa 250` to `265`) contained zero nucleotide changes (`GC = 52.08%`, Nussinov proxy = `37.0`, delta = `0.0`). An initial summary field labeled the mechanisms as decoupled in those constructs. On audit, we corrected that claim: a deterministic function evaluated on identical input nucleotides always returns the same number, which cannot establish mechanistic independence or rule out long-range RNA interactions outside the measured window.

## Why negative and bounded findings belong in the record

Under `UNVERIFIED_PUBLIC_CORPUS` and `Biological validation: NOT_AVAILABLE`, the value of a sandbox study is precision about what was measured and what was not. Recording tool unavailability, keeping proxy units explicit, and holding off on new solver code until wet-lab bottlenecks justify it keeps computational records trustworthy when experimental data eventually arrives.
