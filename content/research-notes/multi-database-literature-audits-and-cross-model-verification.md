---
title: "Multi-database literature audits and cross-model verification gates"
date: "2026-12-14"
updated: "2026-12-14"
status: "Current"
category: "Evidence and governance"
summary: "Combining five academic databases with bibliography cross-checking and opt-in cross-model code review reduces blind spots that single-database searches and single-agent self-reviews routinely miss."
evidenceScope: "Workspace verification tooling and regression test logs (Jobs 799, 809, 812, 813); UNVERIFIED_PUBLIC_CORPUS; Biological validation: NOT_AVAILABLE"
featured: false
bookSection: "Evidence and governance"
bookOrder: 6
---

## Why single-source literature checks miss prior art

We used five indexes to look for studies missing from our bibliography. The search also returned records that required filtering, including figures and decision letters.


To standardize external literature gap audits before internal review, we built a deterministic multi-database search and deduplication tool (`paper_search_pro.py`) that queries five sources: OpenAlex, Crossref, PubMed, arXiv, and Semantic Scholar. Results are deduplicated by normalized DOI and LaTeX-aware normalized title, then matched directly against a local `.bib` file so reviewers see which prior works are already cited and which are missing.

## What an independent cross-model review actually caught

Writing the search tool and passing an initial 8-test suite did not mean the implementation was robust. When we ran an opt-in cross-model verification pass (using an independent coding agent under workspace-write review on Job 812), the second model identified and fixed four major and two minor defects that the primary authoring pass had overlooked:

1. **API-key handling:** The client now prevents API-key forwarding across HTTP redirects.
2. **Strict scholarly record filtering:** Restricted Crossref ingestion to six explicit scholarly types (`journal-article`, `posted-content`, `proceedings-article`, `book-chapter`, `monograph`, `reference-entry`), filtering out untyped noise and figure or decision-letter records.
3. **Balanced-brace BibTeX parsing:** Replaced fragile regex matching with field-boundary-aware balanced-brace extraction so assignments inside `note` fields or `booktitle` entries are not misread as titles.
4. **Fail-loud exit status:** Ensured the CLI returns a non-zero exit code (`1`) when all five upstream databases fail, instead of emitting an empty report with exit code `0`.

The cross-review expanded the regression suite from 8 to 13 tests. Equally important, the review clearly reported its own environment boundary: because the secondary reviewer's sandbox blocked outbound network sockets (`WinError 10013`), it returned a hold verdict until the primary agent re-ran `pytest` (13/13 pass), `ruff` (0 violations), and a live multi-database smoke check (`exit 0`, zero noise rows).

## Governance principles for automated verification

Two operational lessons carry over to any research software pipeline:

- **Make cross-model review opt-in and bounded:** Independent review catches real defects in parsers, error paths, and edge cases, but should respect user-controlled quota gates and explicit freeze boundaries.
- **Never mistake offline unit tests for live integration proof:** When a sandboxed reviewer cannot reach external APIs, its hold verdict is a feature, not a bug. Live verification must be executed and logged explicitly before closing the task.
