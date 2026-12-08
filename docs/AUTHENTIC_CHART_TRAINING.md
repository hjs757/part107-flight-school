# Authentic FAA chart training — phase 3 checkpoint (December 7, 2026)

## Implementation
Added Real chart challenge to chart-training.html: eight original interactive exercises anchored to the FAA's published historical sectional excerpts. The challenge displays source page, training date, question progress, immediate explanations, final score and restart. It does not alter question banks, exam history, bookmarks or Intelligent Study. An optional external PDF iframe is created only after a user requests preview; the direct official PDF link remains available at all times. Browser PDF rendering and zoom vary; neither external figure is bundled or cached. Updated service-worker cache version so the revised workshop and previously reviewed question bank can refresh when deployed.

## Source verification
FAA April 2026 Airman Testing Community Advisory, PDF pages 9 and 10, visually inspected December 7, 2026:
https://www.faa.gov/training_testing/testing/April_2026_Edition.pdf#page=9
https://www.faa.gov/training_testing/testing/April_2026_Edition.pdf#page=10

Both excerpts depict chart editions June 12–August 7, 2025. Millville: obstacle 344 (310), implied base 34 ft MSL, airport-designated surface Class E dashed magenta boundary, ASOS 119.6 MHz. Grand Canyon: blue MEF digits 78 (7,800 ft MSL), CT 119.0 MHz, ATIS 124.3 MHz. The FAA's worked answer for GCN also identifies CTAF 119.0 when the tower is closed. The full advisory includes marked sample answers; this is instructional practice rather than a blind exam. Historical examples only; no navigation or authorization. Chart values were checked from visible figures, not guessed from current airport information.

The FAA lists the July 9, 2026 Chart Users' Guide at https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/; the 54 MB PDF was inaccessible in this session. Direct source PDF download into the local working environment also failed. No original chart imagery was copied into the repository; no substituted or reconstructed chart is represented as authentic.

## Relationship to 19 existing chart holds
The following seven existing held candidates now have relevant visually verified example evidence: legacy:20 (surface E), legacy:360 (obstacle AGL), legacy:361 and draft:AIR-MEF-002 (MEF decoding), draft:AIR-OBS-001 and draft:AIR-OBS-002 (obstacle height and implied base), draft:AIR-CT-001 (CT label). These candidates remain held: their text/signatures and keys are unchanged and the new exercises are separate. Example evidence is not proof of current general symbol conventions or independent approval.

Three additional operations candidates have contextual example evidence but still need direct legend/definition review: legacy:362 (blue towered airport convention), draft:AIR-MEF-001 and draft:AIR-MEF-003 (MEF definition and allowances). The remaining nine airspace candidates need authentic Class B/C/D and transition-vignette/shelf figures or a directly inspected official legend: legacy:19, legacy:21, legacy:324, legacy:359, draft:AIR-SHELF-001, draft:AIR-SYM-001, draft:AIR-SYM-002, draft:AIR-SYM-003, draft:AIR-SHELF-002. No holds promoted, no selectors changed.

## QA
Consolidated eligibility baseline run 47915294716 completed: 134 passed, one intentional skip, zero failures. Added two browser scenarios for eight-question flow, answer-key explanations, source-page switch, restart, progress isolation, opt-in iframe and fallback, narrow viewport overflow. Preview test substitutes a local test fixture for the network response; it does not prove FAA iframe availability. New suite: 47 scenarios × 3 projects = 141 planned cases, pending verification. Actual PDF preview/zoom and iPhone/PWA still require manual checks.

## Next
Obtain original official image/PDF bytes for locally hosted cropped figures (retain exact visual source/date and attribution); verify crop legibility at mobile size. Inspect current chart guide and real Class B/C/D shelf/transition examples, including Norfolk inset where possible. Then review chart-held candidates and update dispositions with direct evidence, preserve stable IDs and hold independent approval. No production merge.

## Phase 3B — Local original images (December 7, 2026)

The earlier direct-download limitation was resolved using the dedicated GitHub Actions acquisition workflow. Run [47950537445](https://github.com/hjs757/part107-flight-school/actions/runs/47950537445) completed synthetic extraction tests and extracted the original embedded JPEGs from the April 2026 FAA advisory, PDF pages 9 and 10. The acquired figures and source-page renders were inspected before import. The import workflow [47950752410](https://github.com/hjs757/part107-flight-school/actions/runs/47950752410) succeeded, verifying the exact two image SHA-256 hashes before committing them in 64fa5f9d5e2e2e2f5ecd04b33189ae0b75d68c16. The earlier external-only description above is a historical checkpoint, now superseded for these two images.

| Figure | Original dimensions | SHA-256 |
|---|---|---|
| assets/charts/millville-miv.jpeg | 674 × 471 px | 3b4bedb065afa818c425e92f3a17360482a6868d341dc3e2fac3e5bb993036f7 |
| assets/charts/grand-canyon-gcn.jpeg | 476 × 438 px | 58857d256dd555c2f7145e53bce45992f3dda6428950fb19486c3a4494bdee8d |

The workshop now displays the original local JPEG for each question, with fit, 150%, 200%, 300% and 400% bounded zoom, keyboard-focusable scrolling, source attribution, dated training warning, and original PDF fallback. The service worker cache flight107-v40-review9 includes both JPEGs. Native resolution is modest; magnification cannot recover missing source detail. The full PDF and page renders are not bundled. These are historical sample excerpts, not current navigation charts.

Prior chart challenge run 47949277547: 140 passed, one intentional skip, zero failed. New tests verify local image loading and original dimensions, zoom containment at 375 px viewport, figure switching and reset, cache membership and Chromium offline image loading. Latest feature/test commit 9b5cb51dce66f4e254d86fc6b1038ddb2659f243, run [47951001115](https://github.com/hjs757/part107-flight-school/actions/runs/47951001115), still in progress at checkpoint. WebKit offline verification remains explicitly skipped pending physical-device follow-up. Physical phone and PWA inspection remain outstanding.

Next: obtain direct official guide legend and Norfolk/Class B/C/D shelf and transition imagery at readable source resolution. Visually verify features before authoring location-specific questions, expand the original chart module, and address the 19 held items without changing stable IDs or prematurely promoting candidates. No production merge or independent educational signoff.
