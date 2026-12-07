# Flight School v4.0 — release candidate

Prepared December 7, 2026. Release candidate branch: development/v4.0. Production remains v3.0 until merge and GitHub Pages deployment are confirmed.

## What's included
Eight academy workshops; 16 ground-school chapters; 390 legacy questions initially audited, 183 revised; 99 source-linked reconstructed draft questions; intelligent study, daily goal and v3 backup; 65-item timed standard simulator with flags and revisiting; local interrupted-exam recovery; experimental curated exam using 229 entries and 134 editorial groups. Existing legacy IDs and history formats preserved; no forced migration. Curated completed scores do not enter history. Source practice and curated questions remain drafts.

## Current test specifications
Directly inspected PSI bulletin effective Sep 29 2025 p.4: 60 scored + 5 unscored, 120 minutes, 70% threshold, ACS-area weights 48/20/5/2/25. FAA November special advisory p.6 confirms additional embedded UAG images from Oct 26, 2026; supplement removal date unset. FAA ACS 10B current listing checked. 95 assigned codes exist, 55 distinct literal mappings; 16 of 17 tasks have reconstructed questions and waiver has supplemental lesson exercises. 21 draft study-topic assignments differ from corresponding editorial ACS areas. Both exam modes therefore use approximate study-topic quotas only; not validated official ACS-area weighting. See ACS_RELEASE_COVERAGE.md. No assertion of complete coverage, official exam questions or FAA approval.

## Validation
Latest completed pre-release-label QA: run 47878125447, 110 passed, one intentional WebKit offline skip, zero failures. Final release UI and cache changes require fresh CI. No physical iOS/Android or full manual accessibility validation yet. Chart lessons contain schematics and links to historical FAA public examples; authentic current chart graphics not embedded. Independent educational approval outstanding. Recovery is browser-local and best effort; simultaneous tab writes are not atomic. No active exam backups.

## Deployment checklist
1. Confirm final release candidate CI is green; inspect any failures and fix before merge.
2. Export existing production study backup; save known v3.0 main commit for rollback. Finish or discard unfinished practice exams before upgrading.
3. Inspect the release candidate in desktop and mobile viewport, including keyboard focus, dashboard, exam, eight academies, review and backups. Perform actual phone/PWA smoke test where available; document any skipped physical testing.
4. Merge reviewed PR to main only after release decision. Confirm GitHub Pages build and live v4.0 header at https://hjs757.github.io/part107-flight-school/; check offline cache update, question progress, and full exam start.
5. If a critical defect occurs, revert the release merge or deploy known-good v3 commit through normal GitHub history; do not erase user progress. Existing backup formats supported.

## Sources
https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf
https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf
https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf

Independent study resource, not operational flight authorization, certification, navigation, or guaranteed readiness.
