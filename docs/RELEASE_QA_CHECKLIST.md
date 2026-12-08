# Version 4.0 release QA checklist

Current verified baseline: Review 28 runtime, [run 47974647702](https://github.com/hjs757/part107-flight-school/actions/runs/47974647702), 236 passed, 4 skipped, zero failures. Review 29 and final reconciliation head must pass separately. All 176 ACS inventory labels have editorial teaching presence; independent approval remains pending.

## Source-link checks (December 7, 2026)
Directly opened and confirmed relevant content:
- https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap11_section_8.html — UAS best practices and communications, section 11-8-2.
- https://www.faa.gov/faq/package-delivery-allowed-under-small-uas-rule-part-107 — property carriage conditions.
- https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_3.html — airport operations; alternate FAA publication path also resolves.
- https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html — airport operations.
- https://www.faa.gov/aircraft/safety/report/laserinfo — reporting instructions.

Remaining URLs and precise anchors not certified by this sample. Link availability does not certify every associated instructional statement. Audit eCFR subpart paths, FAA AIM subsection references, ACS and AC PDF page anchors and other academy sources before release.

## Explicit WebKit skips
- offline academy navigation
- original chart assets are cached for offline training
- NOAA weather figures cache for offline use
- advanced operations navigation and offline workshop availability

All four are intentional WebKit exclusions in automated suite, not observed test failures. Do not convert to passes without testing. Physical iOS device: install from HTTPS release candidate, open each academy online, confirm cached resources, enable airplane mode, reopen from home screen, exercise chart/weather images and operations checks, reconnect and verify update. Record device, iOS version, build, outcome and limitations. Repeat Android installation and offline checks. Do not test destructive data operations against sole production copy.

## Release gates
- [ ] Final head CI success; verify pass/fail/skip logs and screenshots
- [ ] Complete source URL and instructional accuracy audit
- [ ] Desktop/mobile visual inspection and keyboard focus checks
- [ ] Physical iOS/Android installed PWA checks
- [ ] v3 study history, backup/import and interrupted-exam compatibility
- [ ] Independent educational review or explicit disclosure of pending status
- [ ] Verify main protection and capture production rollback commit
- [ ] Explicit release decision before merging development into main

Main must remain unchanged until release decision. No claim of FAA approval or official examination equivalence.

## Release integrity automated checks
Added tests/release-integrity.spec.cjs: unique cache entries and file existence, all nine entry pages, manifest icon files, local HTML references and runtime same-origin HTTP failures and uncaught errors across academy navigation. These checks are pending CI; they do not verify remote URLs or physical PWA behavior.

## Review 29 visual and integrity checkpoint
Workflow 47975381010: 245 passed, four skipped, zero failures. Artifact 16129398162 downloaded and all 30 PNG captures inspected as a contact sheet. Academy navigation open-state, current-page styling and visible focus indicators appear consistent across the sampled desktop/mobile views. Full-page dashboard/exam captures are too reduced at contact-sheet scale for detailed text or contrast verification. This is a sampled visual inspection, not comprehensive accessibility or physical-device certification. Expanded mobile navigation occupies considerable vertical space; closed-state and individual full-resolution review remain necessary. Release integrity workflow 47975851373 succeeded. Additional data-preservation and keyboard navigation suite 47976039504 pending at time of review. No production change.

## Regulations Academy source and offline update
- Normalized 18 citations (16 legacy URL forms) to direct eCFR section pages. Checked the 46 unique in-page eCFR destinations against the published part, subpart or section identifiers. This is a URL destination check, not a certification of lesson content or a review of external links in other academies.
- Bumped the offline cache namespace and request fresh network copies when precaching a release. The added Chromium regression seeds an older app cache and a study bookmark, installs the updated worker, verifies old-cache eviction, then opens the corrected Regulations Academy offline without changing the bookmark. Installed PWA verification on a physical iPhone remains open.
- GitHub reported `main` unprotected during this check; do not treat the draft release pull request as protection. Production was at `1a80183346a1a6e036d24f434711e20e5f2bb089`. Confirm protection and the deployment rollback procedure before release.
- Visually sampled the dashboard, exam setup and a running exam at 1280 px desktop and 412 px Android Chromium viewport widths; none showed horizontal overflow. This is not physical-device verification.
