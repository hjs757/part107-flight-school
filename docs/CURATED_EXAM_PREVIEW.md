# Experimental curated exam — December 7, 2026

The original 390-item bank and 99 reconstructed drafts are unchanged. The explicit curated-concepts.js crosswalk covers 130 legacy candidates and 99 reconstructed questions: 229 entries and 134 editorial concept groups. All items use their existing study topic labels; these labels are not proven official PSI subject classifications. Grouping is editorial and requires further review; no official test items or official concept codes implied.

## Algorithm
curated-exam.js validates the complete candidate inventory, namespaced stable IDs, three distinct choices, keyed index, sources and draft review records. A randomized bipartite matching algorithm assigns distinct global concept groups to 60 subject slots (29 regulation, 12 airspace, 15 operations, 3 weather, 1 performance). Five additional concept groups are sampled from the unused groups, then all 65 are shuffled. Fails closed on impossible quotas; no substitution of repetitive drills. Each selected concept gets one item; the algorithm does not guarantee equal inclusion probabilities or independent official knowledge-element coverage. Source-reviewed draft items are explicitly provisional.

## Verified in tool execution
1,000 seeded selections using the actual parsed development banks passed exact quotas, 65 unique IDs and concepts, and five unscored IDs. Draft count ranged 22–40 across 65 questions. Existing final legacy QA run 47841157902: 89 passed, 1 intentional skip. Added 250 seeded browser selections, a deliberately constrained cross-topic matching case, impossible-pool rejection, and interactive preview scoring/history isolation. New 96-case browser suite not yet verified.

## UI boundary
Exam center now offers an opt-in curated preview. Reuses existing 120-minute exam navigation and flagging. Score based on final selections and only 60 scored items; all 65 answer explanations and references appear after completion. Draft distractor rationales also shown. Preview does not write legacy or spaced-review progress, bookmarks, exam history or backup data. Standard legacy exam is unchanged. Active sessions remain memory-only; no reload recovery. Assets included in service-worker cache. No migration or production deployment.

## Release blockers
Confirm latest browser suite, inspect preview on physical devices and complete accessibility/visual checks. Audit concept group crosswalk and subject classification against FAA ACS and current PSI blueprint; fill genuine coverage gaps, notably waiver policy, and resolve chart visual limitations. Independent educational signoff remains outstanding. Do not activate curated pool as the standard scored simulator or migrate progress until explicit release decision and compatibility tests. No claim of official FAA approval or predicted readiness.
