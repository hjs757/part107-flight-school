# Weather and loading/performance candidate review — December 7, 2026

Release remains on hold. Focused editorial review covers the remaining 42 specific-code ACS candidates (34 Area III, eight Area IV). Twelve legacy questions revised; original keyed answer text/index, IDs and study labels retained. No selector changes, draft promotion, migration or production merge. Across the five areas, 222/222 specific-code candidates now have a focused editorial review record, not independent approval or complete ACS coverage.

## Evidence checked
- [FAA ACS 10B](https://www.faa.gov/training_testing/testing/acs/uas_acs.pdf), printed pp.11–13 (PDF pages 17–19), visually inspected. Area III includes weather sources and effects; Area IV includes loading, balance and performance data.
- [NOAA AWC data help](https://aviationweather.gov/help/data/), direct text for wind direction, mean and gust speeds, variable wind, visibility, weather codes, cloud height, FM and TEMPO. TEMPO episodes no more than one hour each, together less than half the stated interval.
- [FAA AIM 7-1](https://www.faa.gov/Air_traffic/publications/atpubs/aim_html/chap7_section_1.html), direct text on ceiling, visibility, microbursts and wind shear; [AIM 7-6](https://www.faa.gov/Air_traffic/publications/aim_html/chap7_section_6.html) on density altitude.
- [NWS advection fog](https://www.weather.gov/safety/fog-advection), direct text; [FAA Remote Pilot Study Guide](https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/remote_pilot_study_guide.pdf#page=37), printed pp.29–30 visually inspected for loading, CG and equilibrium. Historical handbook used for general physics, not current law.
- [FAA Pilot/Controller Glossary](https://www.faa.gov/Air_Traffic/publications/atpubs/pcg_html/glossary-a.html), indexed airspeed definition; aligned-wind arithmetic independently recomputed. [DJI cold weather guidance](https://www.dji.com/hk/newsroom/news/safety-tips-for-flying-in-cold-weather) indexed manufacturer guidance; no individual aircraft limits asserted.
- Current eCFR request blocked; [2026 annual CFR](https://www.govinfo.gov/content/pkg/CFR-2026-title14-vol2/xhtml/CFR-2026-title14-vol2-part107-subpartB.html) indexed §§107.49/107.51 supports preflight and local visibility distinctions; prior regulatory review retained. No claim of fresh current eCFR retrieval.

## Dispositions
| Disposition | Count |
|---|---:|
| Candidate pending independent review | 21 |
| Duplicate practice hold | 7 |
| Recall-only hold | 7 |
| Source-detail hold | 6 |
| Mapping-fit hold | 1 |
| Total | 42 |

The 21 provisional candidates span 19 editorial concept groups; groups are provisional local labels, not validated cross-bank eligibility. Holds do not delete practice questions or alter current experimental selectors. Six source-detail holds: freezing-fog icing effects, payload/endurance, drag, two rotor density-altitude items, multirotor thrust vector. Mapping hold: legacy 374 station versus site (K1 fit indirect). Full per-item dispositions, evidence, stable signatures and keys are in weather-performance-accuracy-review.js.

## Verification
Prior PAVE correction push run 47913225925 completed successfully. Added focused review regression for 42 unique IDs, 390 legacy bank count, exact current signatures and keys, mappings, pending approval and dispositions. New content and regression test need fresh CI confirmation (44 scenarios, 132 planned cases across three browser projects). No physical-device or independent content validation performed.

## Next priority
Confirm new CI. Build consolidated release eligibility report (do not promote automatically), audit all remaining mapping/source/chart holds and cross-bank concept overlaps, review ACS knowledge-element coverage across lessons and banks. Area III gaps to inspect include weather charts, ASOS/AWOS, fronts, stability, icing, hail, tornadoes, lightning; Area IV performance-data calculations need applied examples. These are follow-up topics, not proof that existing lessons omit them. Authentic chart figures and manual mobile/PWA and accessibility testing remain release gates.
