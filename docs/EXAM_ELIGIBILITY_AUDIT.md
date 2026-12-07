# Consolidated exam eligibility audit — December 7, 2026

This is an editorial snapshot, not an active question selector or release approval. All 229 experimental candidates are represented; 222 exact-code editorial reviews and seven task-only holds. No item is independently approved. Preserve existing study labels, keys, IDs, progress and production.

## Disposition inventory

| Disposition | Count |
|---|---:|
| candidate-pending-independent-review | 140 |
| redesigned-pending-quality-review | 35 |
| chart-visual-hold | 19 |
| task-only-hold | 7 |
| recall-only-hold | 12 |
| source-detail-hold | 8 |
| duplicate-practice-hold | 7 |
| mapping-fit-hold | 1 |
| Total | 229 |

Focused reviews record 143 edited entries. 140 provisional entries span 95 existing cross-bank concept groups. 35 groups contain multiple provisional entries; 3 cross exam areas. These are the existing editorial concept IDs, not validated knowledge-element breadth.

## Scored quota feasibility (not approval)

| ACS area | Target scored items | Provisional entries | Distinct local groups | Approved |
|---|---:|---:|---:|---:|
| Regulations | 29 | 52 | 38 | 0 |
| Airspace | 12 | 25 | 16 | 0 |
| Weather | 3 | 17 | 15 | 0 |
| Performance | 1 | 4 | 3 | 0 |
| Operations | 15 | 42 | 26 | 0 |

Local group counts are upper bounds, not evidence of a feasible globally unique 65-item exam. The five unscored practice items also need a documented eligibility policy. Do not silently backfill missing slots with held items or repeated concepts. Current standard and preview selectors remain unchanged; they are not validated ACS-area equivalents.

## Cross-area concept collisions

| Concept | Provisional IDs and areas |
|---|---|
| restricted-area | legacy:28 (Airspace); legacy:365 (Regulations); draft:AIR-SUA-002 (Regulations) |
| aircraft-condition | legacy:62 (Regulations); legacy:344 (Operations); draft:OPS-INSPECT-001 (Operations) |
| tfr-applicability | draft:AIR-TFR-001 (Airspace); draft:AIR-TFR-003 (Regulations) |

## Next gates

1. Independent review of the provisional and redesigned pools; resolve evidence, chart, mapping and quality holds before eligibility.
2. Verify global concept grouping (including groups that span different ACS areas), and perform a matching/feasibility check for exact quotas with no repeated groups.
3. Build the complete ACS lesson/assessment coverage matrix; prioritise substantive missing instruction over adding duplicate questions.
4. Authentic chart exercises, source attribution, mobile zoom and physical-device testing remain required.

The machine-readable snapshot `exam-eligibility-review.js` is deliberately not loaded by the application. A regression test must confirm it matches all source ledgers, crosswalk and concept assignments. Any future change to a ledger requires re-generating the snapshot. This checkpoint does not assert a new educational approval or official FAA exam equivalence.
