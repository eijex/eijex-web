# Translation Notes & Semantic Fidelity Boundary (`FactorForgeFormal`)

Modeled after the per-paper `README.md` / `Expect Mistakes` semantic-gap discipline popularized by `google-deepmind/formal-papers`, this memo explicitly documents where the Lean 4 specification (`Spec/`) matches the FactorForge manuscripts and Python engines (`dp_v2.py`, `dp_v2_1_1.py`) and where intentional abstractions or differences exist.

---

## 1. What the Lean 4 Kernel Verifies (Zero `sorry`, Zero Custom Axioms)
All 20 theorems and 14 executable witnesses compiled under `leanprover/lean4:v4.36.0` depend exclusively on Lean's standard foundational axioms (`propext`, `Classical.choice`, `Quot.sound`) or no axioms at all (`geneticCodePartition64`), as recorded in `audit_axioms.txt` and `formalization.yaml`:

1. **Tropical Semiring Algebra (`Proofs/Tropical.lean`):** Associativity, commutativity, identity, distributivity, and order monotonicity of `TropInt` (`max-plus` over integers with `-infinity`).
2. **Automaton Safety Across Junctions & Flanks (`Proofs/Automaton.lean`):** Sequential composition (`stepSeqAppend`, `safeSeqAppend`), codon-step soundness/completeness (`stepCodonSafeSound`, `stepCodonSafeComplete`), and full-construct safety across left flank, CDS, stop codon, and right flank (`fullConstructSafe`).
3. **Genetic Code Partition & GC Conservation (`Proofs/GeneticCode.lean`, `Proofs/ExactDP.lean`):** Exact 64-codon partition (`geneticCodePartition64`, zero axioms) and additive GC-count conservation with amino-acid identity preservation (`gcConservation`, `proteinPreservationAndGC`).
4. **Exact Constrained DP (`Proofs/ExactDP.lean`):** Soundness (`dpSoundness`), completeness (`dpCompleteness`), exact global optimality (`exactGlobalOptimality`), end-to-end optimizer correctness (`dpOptimizeEndToEnd`), GC envelope pruning admissibility (`gcEnvelopeAndPruningAdmissible`), and unsatisfiable-band certification (`synonymousEnvelopeUnsat`).
5. **Kinetics, Zero-Weight Parity, Tie-Breaking & Approximation Margin (`Proofs/KineticAndParity.lean`):** TASEP-style ramp monotonicity (`tasepRampBoundsAndMonotonicity`), zero-weight parity (`zeroWeightParity`), strict total order for deterministic lexicographic tie-breaking (`pathLexTotalOrder`), and bounded quantization optimality margin (`approxScoreExactness`).

---

## 2. Explicit Translation Differences (Paper / Python Runtime vs. Lean 4 `Spec/`)

| Aspect | Paper & Python Runtime (`dp_v2.py` / `dp_v2_1_1.py`) | Lean 4 Formalization (`Spec/`) | Risk & Mitigation |
|---|---|---|---|
| **Score arithmetic** | IEEE-754 64-bit `float` (`math.log(weight)` + float penalties) | Exact integer tropical semiring `TropInt` (`Int` with `-infty`) | Floating-point rounding can change the winner for near ties. The Lean result assumes a bounded integer perturbation and sufficient margin. Python oracle tests provide finite comparisons. |
| **Forbidden motif automaton** | Runtime Aho-Corasick trie compiled dynamically from Type IIS enzymes, `>=6`-nt homopolymers, and reverse complements (`AutomatonCompiler.compile`) | Abstract finite-state transition function `step` with a safe-state predicate (`Spec/Automaton.lean`) | Lean proves full-construct safety *assuming* the DFA transition function and terminal-state set accurately recognize the forbidden pattern set; runtime trie compilation is verified separately by Python unit/fuzz tests. |
| **Tie-breaking** | Fixed reference-table order (`dp_v2.py`) or deterministic LexRank (`dp_v2_1_1.py`) | Explicit lexicographic total order (`pathLexTotalOrder`) | Both are deterministic; exact tie-breaker alignment between `dp_v2.py` and `dp_v2_1_1.py` is checked by Python regression suites rather than Lean code extraction. |
| **5' MFE & Post-DP QC** | `dp_v2_1_1.py` uses an in-DP 45-nt GC hard band + soft proxy (`beta_mfe_proxy`) and computes 60-nt 5' MFE post-DP via ViennaRNA (`compute_5p_mfe_evidence`) | Proves GC-band pruning admissibility (`gcEnvelopeAndPruningAdmissible`); does **not** formalize ViennaRNA thermodynamic folding | Post-DP biophysical metrics are outside the Lean proof boundary. |
| **Biological efficacy** | Wet-lab expression, yield, folding, and CMC quality | **Completely out of scope** (`UNVERIFIED_PUBLIC_CORPUS`, `Biological validation: NOT_AVAILABLE`) | Lean 4 proves discrete algorithmic correctness only; biological performance always requires wet-lab validation. |

---

## 3. Audit Trail
- **Manifest Integrity:** `source_manifest.json` locks SHA-256 hashes of all 14 `.lean` files and `audit_axioms.txt`.
- **Cross-Validation:** `eijex-web/scripts/lean-formalization-manifest.test.mjs` verifies that `formalization.yaml` matches `source_manifest.json`, `Audit.lean`, and `audit_axioms.txt` with zero drift and zero `sorryAx`/custom axioms.
