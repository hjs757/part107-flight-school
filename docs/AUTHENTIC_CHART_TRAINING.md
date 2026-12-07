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
