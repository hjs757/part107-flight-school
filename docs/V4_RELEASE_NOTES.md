# Flight School v4.0 — release candidate

Prepared December 7, 2026. Release candidate branch: development/v4.0. Production remains v3.0 until merge and GitHub Pages deployment are confirmed.

## What's included
Eight academy workshops; 16 ground-school chapters; 390 legacy questions initially audited, 183 revised; 99 source-linked reconstructed draft questions; intelligent study, daily goal and v3 backup; 65-item timed standard simulator with flags and revisiting; local interrupted-exam recovery; experimental curated exam using 229 entries and 134 editorial groups. Existing legacy IDs and history formats preserved; no forced migration. Curated completed scores do not enter history. Source practice and curated questions remain drafts.

## Stabilization additions
All eight academies now use shared responsive navigation and design refinements. Mission Control includes progress-based next-step recommendations and daily review targets. Advanced operations and aviation hazard workshops include 23 additional unscored draft checks beyond the airport/radio expansion. The ACS teaching inventory identifies material for all 176 labels: 138 explicit, 38 partial or pending review, zero unlocated. This is not comprehensive mastery or independent approval. Exam Center adds timer styling, flagged-question markers, selection cards, scored study-topic breakdowns and answer review filters; these exam interface changes passed the Review 18 browser QA checkpoint.

## Current test specifications
Directly inspected PSI bulletin effective Sep 29 2025 p.4: 60 scored + 5 unscored, 120 minutes, 70% threshold, ACS-area weights 48/20/5/2/25. FAA November special advisory p.6 confirms additional embedded UAG images from Oct 26, 2026; supplement removal date unset. FAA ACS 10B current listing checked. 95 assigned codes exist, 55 distinct literal mappings; 16 of 17 tasks have reconstructed questions and waiver has supplemental lesson exercises. 21 draft study-topic assignments differ from corresponding editorial ACS areas. Both exam modes therefore use approximate study-topic quotas only; not validated official ACS-area weighting. See ACS_RELEASE_COVERAGE.md. No assertion of complete coverage, official exam questions or FAA approval.

## Validation
Verified checkpoint: [run 47969443533](https://github.com/hjs757/part107-flight-school/actions/runs/47969443533), 206 passed, four skipped, zero failures (3.3 minutes). Review 21 covers mobile navigation and workshop updates; subsequent regulatory refinements, coverage reconciliation and Review 22 require fresh CI. No physical iOS/Android or full manual accessibility validation yet. Chart training includes original dated FAA chart excerpts and schematics; weather training includes original NOAA educational and historical graphics. All are training references, not current navigation or operational weather products. Independent educational approval outstanding. Recovery is browser-local and best effort; simultaneous tab writes are not atomic. No active exam backups.

## Deployment checklist
1. Confirm final release candidate CI is green; inspect any failures and fix before merge. Verify main branch protection and require the successful browser-tests check only after confirming it runs on pull requests. Branch protection remains unverified.
2. Export existing production study backup; save known v3.0 main commit for rollback. Finish or discard unfinished practice exams before upgrading.
3. Inspect the release candidate in desktop and mobile viewport, including keyboard focus, dashboard, exam, eight academies, review and backups. Perform actual phone/PWA smoke test where available; document any skipped physical testing.
4. Merge reviewed PR to main only after release decision. Confirm GitHub Pages build and live v4.0 header at https://hjs757.github.io/part107-flight-school/; check offline cache update, question progress, and full exam start.
5. If a critical defect occurs, revert the release merge or deploy known-good v3 commit through normal GitHub history; do not erase user progress. Existing backup formats supported.

## Sources
https://media.psiexams.com/faa/UAG_Information_Bulletin.pdf
https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf
https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf

Independent study resource, not operational flight authorization, certification, navigation, or guaranteed readiness.

## Release gate evidence and ownership
- Automated browser QA: 206 passing executions at Review 21; keyboard/screenshot workflow 47967048781 passed with 203 passing executions. Review 22 is awaiting verification. Inspect skipped cases individually before release.
- Visual review: 30 screenshots collected at the earlier accessibility checkpoint. Mobile navigation density prompted compact navigation, focus restoration and Escape dismissal. Reinspect the final Review 22 screenshots.
- Physical PWA: install on iOS and Android where available, verify cold launch offline after initial caching, reopen a saved examination, and confirm progress after cache upgrade. Do not treat emulation as physical-device verification.
- Educational review: independent qualified review of source-linked material and held candidate questions remains outstanding. Do not market as FAA-approved or official-equivalent.
- Repository safeguards: owner must verify main branch rules, PR checks and rollback SHA. No protection settings were verified through available repository tooling. No merge or production deployment authorized by this checkpoint.

## Review 22 reconciliation
Six expanded regulatory teaching labels were promoted from partial to explicit instructional presence, leaving 48 partial labels. Independent approval and candidate dispositions are unchanged. The reviewed legacy question excerpts for Remote ID location and Category 3 assembly restrictions are consistent with the revised academy explanations; this was a targeted spot-check, not a full bank audit. Final source URL checks and remaining partial-label semantic review are open. No scoring eligibility changes. Review 22 cache and synchronized coverage assertions committed.

Second reconciliation: ten workshop labels promoted following direct ACS comparison; current totals 138 explicit and 38 partial. Prior six-label reconciliation totals are historical. No runtime or scoring changes in this pass; new documentation and coverage assertions require fresh CI.
