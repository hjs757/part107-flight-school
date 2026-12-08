# v4.0 release readiness — December 7, 2026

## Primary source confirmation
PSI UAG Applicant Information Bulletin effective Sept 29 2025, https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf page 4, visually inspected Dec 7: 60 scored + 5 unscored, 120 minutes, 70%; subject weights 48/20/5/2/25. FAA November 2026 special advisory https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf page 6 visually inspected: additional image-based questions began Oct 26 2026; printed testing supplement removal date not yet set. Correct prior source notes as necessary.

## Implemented this checkpoint
- Full exam samples 60 scored legacy-bank IDs at rounded quotas 29/12/3/1/15; samples five other distinct IDs, shuffles all 65. No validation label until review. Score denominator 60, validation answers cannot change exam score, unanswered scored items incorrect, finish guarded against duplicate history. All answered items can update legacy last-answer study history; no official exam content represented. History format psi2025-65 distinguishes older records.
- Completed regulation/airspace/operations assessments record answers in shared stable-ID spaced review data, one batch after completion. Standalone scores not separately stored. Storage is local; concurrent tabs can conflict. No fabricated timestamps or migration of legacy answers. Shared review algorithm and offline asset.
- Backup v3 includes daily target; older v1/v2 and legacy question-only imports supported, absent newer fields preserved.
- Expanded browser tests for 65-item scoring, timeout, completion persistence and backup. Latest run pending; prior operations checkpoint run 47751729000 passed.

## Release blockers
1. Review each of 99 draft questions against authoritative current source, exact knowledge code, rationale, ambiguity and scope. Audit legacy 390, resolve repetitive variants and preserve IDs. No draft promotion until review.
2. Obtain authentic dated FAA chart excerpts, inspect each visual and verify answer key; no unsupported chart claims. Existing schematics clearly labeled.
3. Unify visual styling; mobile navigation, keyboard access, focus, contrast, screen reader labels and overflow across all pages.
4. Confirm new browser suite, physical iOS/Android and installed PWA, cache update behavior, backup export/restore and storage failures. Test simultaneous tabs or document limitation. Full exam currently sequential, no flag/revisit or interrupted-session resume.
5. Update README and source register, release notes, version and deployment plan. Keep main untouched until explicit release approval.
