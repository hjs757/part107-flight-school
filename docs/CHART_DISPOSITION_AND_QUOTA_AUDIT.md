# Chart disposition and global concept feasibility audit — December 7, 2026

Baseline before this review: run [47952769491](https://github.com/hjs757/part107-flight-school/actions/runs/47952769491), 148 passed, 0 failed, 2 intentional WebKit offline skips. Source chain and visual evidence: [NORFOLK_CHART_EVIDENCE.md](NORFOLK_CHART_EVIDENCE.md).

## Chart reconciliation

Commit ded424b3ae3073098faf39ee2e91658b5bd2a21b reconciles the 19 prior chart-visual holds with the visually inspected July 9, 2026 FAA guide. No question stems, choices, rationales, keys, IDs, study history, application selector, chart practice, or production files changed. Two applied calculations (draft:AIR-SHELF-002 and draft:AIR-OBS-002) become provisional, 11 textual recognition/definition items become recall-only holds, and six similar variants become duplicate-practice holds. All 19 now have updated individual references; independent approval remains pending. The 16 interactive real-chart exercises are separate instruction and are not added to the scored pool.

| Disposition | Current total |
|---|---:|
| Provisional, independent review pending | 142 |
| Redesigned, quality review pending | 35 |
| Recall-only hold | 23 |
| Duplicate-practice hold | 13 |
| Source-detail hold | 8 |
| Task-only mapping hold | 7 |
| Mapping-fit hold | 1 |
| Chart-visual source hold | 0 |
| Total | 229 |

## Global concept feasibility (editorial groups)

| Exam area | Target scored slots | Provisional entries | Within-area distinct groups |
|---|---:|---:|---:|
| Regulations | 29 | 52 | 38 |
| Airspace | 12 | 26 | 17 |
| Weather | 3 | 17 | 15 |
| Performance | 1 | 4 | 3 |
| Operations | 15 | 43 | 27 |

142 entries form 97 globally distinct groups; 35 groups have multiple variants, yielding 45 entries beyond one per group. Three groups cross areas: restricted-area, aircraft-condition, tfr-applicability. The audit uses augmenting-path matching from scored slots to globally unique concept groups; it fills 60/60 target slots with 37 unused concept groups. This is a feasibility proof for the current editorial grouping, not a validated blueprint, an operational selector, or independent approval. The targets are the project's rounded 60-scored distribution, not a claim that FAA guarantees exact item counts on every test. Unscored item eligibility/distribution still needs a documented policy. Existing variants remain available for practice; no deletion or history migration. No item is scored-pool approved.

Reproduce with `node scripts/audit-provisional-quotas.cjs`. The script is not loaded by the application. Regression includes an impossible shared-group fixture and a feasible reassignment fixture. It also checks the exact current snapshot and zero approved items. Current concept grouping is editorial and must still be reviewed semantically, especially the broad MEF, shelf and obstacle group labels. A complete knowledge-element coverage matrix across lessons and assessments and qualified independent review remain release gates.
