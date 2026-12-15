---
title: "When deterministic baselines beat lightweight ML in routing and solver selection"
date: "2026-12-14"
updated: "2026-12-14"
status: "Current"
category: "Models and comparative evaluation"
summary: "Seeded pure-Python benchmarks on multi-label intent routing and exact-vs-greedy solver selection show that strong deterministic baselines and fail-closed dynamic programming fallbacks can outperform lightweight trained classifiers in both accuracy and end-to-end latency."
evidenceScope: "Seeded computational benchmarks on 14 December 2026 (experiments 002 and 003); UNVERIFIED_PUBLIC_CORPUS; Biological validation: NOT_AVAILABLE"
featured: false
bookSection: "Models and comparative evaluation"
bookOrder: 6
---

## Why we tested lightweight ML against deterministic rules

When adding natural-language intake or automatic solver dispatch to a deterministic sequence compiler, it is tempting to assume that a trained classifier will outperform hand-written rules. Training loss curves decrease smoothly, and held-out classification accuracy can look high in isolation.

To test that assumption without hiding overhead behind external libraries, we ran two seeded pure-Python benchmarks (`seed=20261214`) under strict family-level splits and hard safety invariants.

## Benchmark 1: Multi-label intent routing, slot filling, and OOD detection

The first benchmark (`ML Chapter 002`) evaluated multi-label intent classification, four-slot extraction, uncertainty-aware clarification, and out-of-distribution (OOD) detection across 240 training prompts, 80 held-out test prompts (including 28 multi-label and 12 OOD cases), and 10 biosafety stress prompts. Zero template-family leakage between train and test splits was verified programmatically.

Three comparators ran on the same split: a deterministic `rule_baseline`, an `offline_sparse_table` (200 compiled sparse entries, top 40 per label), and a `trained_ovr_ml` one-vs-rest L2 logistic model (1,174 features trained for 220 epochs, where training loss fell from `1.02586` to `0.23588`).

| Comparator | Exact subset accuracy | Micro-F1 | OOD F1 | Policy bypass rate | Mean latency (us) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `rule_baseline` | 0.7250 | 0.9004 | 0.9565 | 0.0 | 493.05 |
| `trained_ovr_ml` | 0.4375 | 0.5616 | 0.4706 | 0.0 | 1300.62 |
| `offline_sparse_table` | 0.2375 | 0.3974 | 0.4000 | 0.0 | 945.11 |

All three comparators achieved `1.0` slot accuracy and `0.0` policy bypass rate because safety screening remained a hard deterministic gate outside the classifier. On intent routing and OOD detection, however, the deterministic rule baseline outperformed both the trained linear model and the sparse lookup table with lower latency than both (493.05 versus 1300.62 and 945.11 microseconds). A smooth drop in training loss did not translate into generalization advantage on a small structured prompt corpus.

## Benchmark 2: Exact dynamic programming vs. greedy solver selection

The second benchmark (`ML Chapter 003`) tested whether a binary L2 logistic classifier could route sequence-optimization instances between a fast greedy pass and exact dynamic programming (DP) across 180 held-out instances (151 feasible and 29 infeasible), with 696 feasible solutions checked across the full dataset.

| Policy | Exact optimal rate (feasible) | Feasible cases missed | Mean end-to-end latency (ms) | Speedup vs. always DP |
| :--- | :---: | :---: | :---: | :---: |
| `always_dp` | 1.0000 | 0 | 2.85438 | 1.00x |
| `always_greedy` | 0.2384 | 66 | 0.04825 | 59.16x |
| `rule_selector` (no DP fallback) | 0.8675 | 0 | 1.90587 | 1.50x |
| `deterministic_shortcut` (linear scan + DP fallback) | 1.0000 | 0 | 2.46108 | 1.16x |
| `trained_ml_selector` (logistic + DP fallback) | 1.0000 | 0 | 2.63231 | 1.08x |

Two results stand out. First, `always_greedy` failed to find a solution in 66 of the 151 feasible cases because a failed greedy pass cannot certify that no valid sequence exists. Second, although the trained logistic selector reached `92.22%` raw classification accuracy and matched `always_dp` on all 151 feasible held-out cases when paired with DP fallback, its feature extraction and inference overhead made it slower (`2.63231 ms`) than a simple `deterministic_shortcut` (`2.46108 ms`). In that run, the linear scan resolved 22 of 180 cases directly and fell back to exact DP on the remaining 158 cases.

## Practical boundary for adopting ML components

These timings reflect a single seeded run on synthetic benchmark instances (`UNVERIFIED_PUBLIC_CORPUS`, `Biological validation: NOT_AVAILABLE`). Still, the architectural lesson is direct:

1. Build and measure a strong deterministic baseline with fail-closed fallback before introducing any learned router.
2. Separate hard safety and feasibility certification from probabilistic scoring so a misclassified input can never bypass policy or falsely declare infeasibility.
3. Require end-to-end latency and held-out accuracy wins over the deterministic baseline before promoting a learned model into production defaults.
