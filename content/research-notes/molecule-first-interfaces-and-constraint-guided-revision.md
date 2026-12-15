---
title: "Molecule-first interfaces and constraint-guided sequence revision"
date: "2026-12-14"
updated: "2026-12-14"
status: "Current"
category: "Rule/LM Architecture"
summary: "Why biological design interfaces should accept explicit molecular intent and hard sequence locks rather than raw algorithm flags, while preserving immutable version lineage and fail-closed validation."
evidenceScope: "Offline UI prototypes and post-submission architectural specifications (Jobs 801, 805, 807, 808, 817); UNVERIFIED_PUBLIC_CORPUS; Biological validation: NOT_AVAILABLE"
featured: false
bookSection: "Architecture and direction"
bookOrder: 6
---

## Moving from algorithm flags to molecular intent

Early command-line and web interfaces for sequence optimization often expose internal solver modes first. Users are asked to choose an engine tier, penalty weights, and window sizes before stating the biological target, expression host, or cloning constraints.

That ordering creates two predictable failure modes. Domain scientists must translate biological requirements into internal configuration codes, and incomplete inputs silently fall back to hidden defaults instead of triggering an explicit clarification step.

A molecule-first interface reverses the flow. Users specify the target molecule, host context, and hard constraints in plain terms, while a deterministic intake layer checks completeness and safety policy before any optimization step becomes available.

## Four intake states that must remain explicit

In our post-submission Studio interface specification and offline preview verification, every intake request resolves into one of four explicit states before compilation can proceed:

1. **Ready for single-tier synthesis screening:** Host, target sequence, and hard motif or restriction constraints are complete and pass policy checks.
2. **Ready for multi-constraint compilation:** Additional structural or local-folding bounds are requested and matched with required inputs.
3. **Clarification required:** A critical slot (such as host species or target boundary) is missing; downstream compilation remains disabled until the user resolves the ambiguity.
4. **Safety policy block:** A request triggers a biosafety or dual-use screening rule; all optimization paths stay locked in a fail-closed state.

Keeping advanced parameter overrides collapsible preserves transparency for expert users without forcing every workflow through raw solver controls.

## Constraint-guided revision with pinned codons

Real sequence engineering rarely ends on the first compiled output. After reviewing restriction sites, local GC windows, or primer junctions, a scientist often wants to edit specific codons manually or lock validated subregions and re-optimize the rest of the coding sequence.

Allowing free-text edits outside the optimizer breaks auditability. To keep revisions deterministic and traceable, constraint-guided revision separates two explicit operations:

- **`validate_only`:** Checks a manually edited sequence against translation identity, motif exclusions, GC bounds, and locked regions without altering any nucleotide.
- **`reoptimize_with_pins`:** Treats user-pinned codons (`pinned_codons`) and locked regions (`locked_regions`) as hard dynamic-programming constraints, returning either a certified feasible revision or an explicit infeasibility report.

Every revision writes a new immutable version record linked to its parent run rather than overwriting the prior candidate. Reviewers can inspect exact codon diffs, constraint deltas, and evidence status across the full lineage.

## Release discipline and current scope

These interface and revision contracts are currently verified through offline prototypes and specification reviews (`UNVERIFIED_PUBLIC_CORPUS`, `Biological validation: NOT_AVAILABLE`). Production implementation remains staged behind active submission freeze boundaries so that frozen software snapshots stay untouched while post-submission design contracts are audited in isolation.
