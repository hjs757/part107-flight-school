# FAA chart asset integration — Phase 3B (December 7, 2026, EST)

## Verified baseline
Prior chart challenge browser QA run 47949277547: 140 passed, one intentional WebKit offline skip, zero failures.

## Source acquisition and inspection
Direct download from the working environment failed (DNS/download restriction); GitHub Actions acquisition run 47950537445 successfully downloaded the April 2026 FAA Airman Testing Community Advisory, extracted embedded images from pages 9 and 10 and uploaded review artifact 16119120381. Synthetic extraction tests passed. Actual chart images were downloaded from the artifact, opened visually, and compared with the FAA advisory screenshots. Independently extracted PDF image bytes from the returned PDF matched both candidate image SHA-256 hashes. The returned PDF itself had SHA-256 d6afb3a38bf95de636b5a79dc049235363679b4e08aa02e5fa14d54feb9c9ffc, not the acquisition manifest's reported 06b00a40dd7a8aef33288253daa92bc5172ad8e0ec1b6876ca6b4cb7f3340ba8; cause unverified. Do not assert exact source PDF file identity across those representations. The independently verified embedded images, source-page contents and visible labels agree. No upscaling or reconstructed images used.

| Local file | Source | Native pixels | SHA-256 | Git blob |
|---|---|---|---|---|
| assets/charts/millville-miv.jpeg | FAA April 2026 advisory p.9, Washington sectional | 674 × 471 | 3b4bedb065afa818c425e92f3a17360482a6868d341dc3e2fac3e5bb993036f7 | 0cba0258a6c984c64c027c08558bd02fa919b5e0 |
| assets/charts/grand-canyon-gcn.jpeg | FAA April 2026 advisory p.10, Las Vegas sectional | 476 × 438 | 58857d256dd555c2f7145e53bce45992f3dda6428950fb19486c3a4494bdee8d | 174192efc501e6da145a8f017a9ea22aa63cf416 |

Both charts effective June 12–August 7, 2025, historical training only. Source: https://www.faa.gov/training_testing/testing/April_2026_Edition.pdf . Millville labels 344 (310), ASOS 119.6, dashed magenta; GCN labels MEF 78, CT 119.0 and ATIS 124.3. Import workflow copied only the two checksum-pinned assets into development/v4.0 in commit 64fa5f9d5e2e2e2f5ecd04b33189ae0b75d68c16; GitHub blob hashes verified against local bytes. One-time write-enabled import workflow removed after completion; read-only acquisition workflow retained.

## App integration
Real Chart Challenge now loads the original local figure appropriate to each question, provides fit and 150%, 200%, 300%, 400% zoom relative to the fit width, scroll/pan inside bounded viewport, source date and native resolution labels, descriptive alt text and official PDF fallback. Digital zoom cannot add source detail. Service worker review9 precaches both images. No changes to question banks, answer keys, eligibility ledgers or study progress. No claims of live operational information. Two added browser scenarios cover local load, native dimensions, mobile overflow, figure switching, reset and Chromium offline caching; WebKit offline explicitly skipped pending physical-device verification. New CI unconfirmed at time of checkpoint (49 scenarios × 3 projects = 147 planned, two intentional WebKit skips).

## Remaining
Obtain and visually inspect July 9, 2026 Chart Users' Guide and Washington sectional October 29, 2026 Norfolk inset (FAA lists both; web PDF retrieval of guide failed). Expand authentic Class B/C/D/shelf/transition examples; all 19 previously held candidates still held. Actual mobile/PWA and full accessibility checks outstanding. Production main unchanged. Do not merge until release gates are satisfied.
