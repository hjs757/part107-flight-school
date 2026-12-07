# Flight School v4.0 — Quality audit and development standards

**Date:** 2026-12-06  
**Baseline:** v3.0, main commit 1a80183346a1a6e036d24f434711e20e5f2bb089  
**Status:** Initial static review; not a completed educational or runtime audit.

## Mission

Quality over quantity. Prioritize accurate, source-backed instruction, authentic exercises, accessible design, and reliable learning records. Preserve main until release acceptance.

## Initial findings

| ID | Priority | Finding | Acceptance criterion |
|---|---|---|---|
| Q01 | High | Exact repeated stems include TFR, 24015G25KT, impulsivity and invulnerability. | Review duplicate and near-duplicate items; retain only intentional variants. |
| Q02 | High | bank.js uses positional IDs and hard-coded corrections at indices 171 and 205. | Stable IDs, validated question schema, and tested migration preserving existing progress. |
| Q03 | High | Exam quotas are hard-coded as 12/12/8/6/22 and depend on topic order. | Map exam blueprint to named categories and current FAA testing guidance; verify unique 60-item selection and timer behavior. |
| Q04 | High | General topic links and short explanations do not establish item-level provenance. | Every scored item has a precise authoritative reference, correct-answer rationale and distractor explanations. |
| Q05 | High | Sixteen chapters exist but no explicit ACS task-level coverage matrix. | Map lessons and scored questions to current ACS tasks; document gaps and out-of-scope professional material. |
| Q06 | High | Chart practice is largely schematic or external self-check. | Add authentic, dated, attributed chart excerpts and validated image-based questions; clearly mark not for navigation. |
| Q07 | Medium | Backup covers question progress only. | Versioned backup of all learning records with validation and migration tests. |
| Q08 | Medium | index.html combines styles, interface, state and exam logic. | Modularize incrementally with regression tests; avoid unnecessary framework dependencies. |
| Q09 | Medium | Service worker caches versioned assets; runtime behavior untested. | Test fresh install, offline reload, upgrade, missing assets and stale cache recovery. |
| Q10 | Medium | Accessibility and responsive behavior untested. | Keyboard navigation, visible focus, accessible feedback, contrast and mobile layout checks. |
| Q11 | High | Date-specific exam update in UI has not been independently verified. | Verify against dated official FAA notice or remove unsupported claim. |

## Reference register (verification pending)

- FAA Remote Pilot certification: https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot
- FAA testing and ACS: https://www.faa.gov/training_testing/testing
- Current Part 107: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107
- Current Part 89: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89
- FAA chart guide: https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/
- FAA VFR charts: https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/vfr/
- Aviation Weather Center: https://aviationweather.gov/

Record document edition, effective date, section/page, URL and review date for each reference. Do not assume a linked manual is current law.

## Curriculum framework

Map the five existing subject groups (Regulations, Airspace, Weather, Performance, Operations) to the current FAA ACS before expanding. Keep professional surveying, photogrammetry, GIS, GSD and accuracy assessment separate from exam scoring.

## Question standard

Each item must have stable ID, topic, ACS task, learning objective, scenario or stem, unambiguous answer choices, correct choice, rationale for each choice, precise source, review date and difficulty. Avoid trivia, artificial distractors, and unsupported claims. Clearly identify assumptions in calculations and scenarios.

## Release gates

- [ ] Verify official reference editions and exam blueprint.
- [ ] Complete item-by-item content audit and ACS coverage matrix.
- [ ] Resolve duplicates, ambiguous questions and unsafe or inaccurate guidance.
- [ ] Validate question schema, stable IDs and migration.
- [ ] Test exam selection, scoring, timeout, review and persistence.
- [ ] Test full backup and restore, including invalid input.
- [ ] Test desktop/mobile accessibility and offline/update behavior.
- [ ] Review authentic chart exercises and source attribution.
- [ ] Capture actual screenshots and prepare changelog.
- [ ] Review and approve before merging to main.

No arbitrary question-count target. No claims of FAA approval or guaranteed exam readiness.

## Scope and limitations

This initial review is based on repository source inspection. Browser tests, official source edition verification, exact runtime bank inventory, and item-by-item factual validation are outstanding. The findings are not a certification of educational accuracy.
