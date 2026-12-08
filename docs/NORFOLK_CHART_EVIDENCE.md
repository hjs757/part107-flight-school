# Norfolk inset and chart legend evidence — December 7, 2026 (local)

## Source chain
- FAA Aeronautical Chart Users' Guide, effective July 9, 2026: https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf. PDF SHA-256 6d1bde94d5aee0d2a61e1c65e3061b262965d9b576d91d1f74e6faf681609e56; 140 pages, 56,002,392 bytes. Cover text and pages 12, 13, 15, 16, 17, 26, 27 visually inspected. Page 11 obstacle text extracted. No claims that other pages were visually reviewed.
- FAA Washington sectional, effective October 29–December 24, 2026: https://aeronav.faa.gov/visual/10-29-2026/PDFs/Washington.pdf. PDF SHA-256 888cb7d512a00451f61facd026e4eabf4ce231dcda77363ea1f719c9bd28312b; 117,486,247 bytes, one page. Full chart overview and Norfolk inset inspected. Inset printed scale 1:250,000.
- Acquisition workflow run 47951306994, artifact 16119425829. Original crop rendered with PyMuPDF 1.26.7, page 1, PDF point rectangle (3380,1555,4000,2195), scale factor 3, RGB no alpha; 1860 × 1920 pixels. PNG SHA-256 e144c4b451eb9c017e4d1dd20528daa66217049571899d8e6a1f2773b5cb8705. Read-only source acquisition and checksum-pinned import run 47952258743 succeeded; asset committed 9c60e862d46b7a763748d0d480e75ec5bcc6fcfc. Full PDFs not bundled. Fixed training edition only, not navigation.

## Current guide evidence for 19 existing chart-held candidates
The new source closes the prior lack of direct current visual legend evidence. This is an additional evidence ledger, not a new approval or scoring eligibility decision. Existing question signatures, held dispositions, IDs and keys remain unchanged pending a deliberate independent quality pass and consolidated ledger reconciliation.

| Candidate | Direct evidence (guide PDF page numbers) | Remaining distinction |
|---|---|---|
| legacy:19 | 16, 27; dashed blue Class D | Check effective hours |
| legacy:20 | 17, 27; dashed magenta surface E; MIV example | Airport surface designation versus extension for Part 107 authorization |
| legacy:21 | 17, 27; magenta 700-ft AGL vignette | Identify applicable side and overlapping airspace |
| legacy:324 | 26; Class B solid blue boundary | Confirm line is class boundary, not any blue feature |
| legacy:359 | 16; Class B MSL hundreds, ordinary floor vs plus floor | Fictional 100/30; not a real location |
| draft:AIR-SHELF-001 | 16; same floor convention | Same concept as legacy 359 |
| draft:AIR-SYM-001 | 27; Class C magenta boundary | Distinguish Mode C or other magenta features |
| draft:AIR-SYM-002 | 16, 27; dashed blue Class D | Effective hours |
| draft:AIR-SYM-003 | 17, 27; 700-ft magenta vignette | Actual orientation and overlaps |
| draft:AIR-SHELF-002 | 16, 27; Class C MSL hundreds; Norfolk 40/12 and 40/20 examples | Fictional 40/15; 1200+300=1500 MSL |
| legacy:360 | 11 text; 12 figure; MIV and Norfolk obstacle labels | AGL in parentheses when shown |
| legacy:361 | 12–13; MEF hundreds MSL | Fictional 27 = 2700 MSL |
| legacy:362 | 15; blue airports with control towers | Tower hours and class separate |
| draft:AIR-MEF-001 | 12–13; terrain, obstacles and applicable allowances | Not a guaranteed clearance altitude |
| draft:AIR-MEF-002 | 12; actual worked 28 example | 2800 MSL |
| draft:AIR-MEF-003 | 12–13; explicit source error, allowances, rounding and survey caveat | Not flight permission |
| draft:AIR-OBS-001 | 11 text; 12 figure; MIV/Norfolk actual examples | Fictional obstacle, AGL in parentheses |
| draft:AIR-OBS-002 | Same evidence, subtraction 780−320=460 | Derived base MSL, not survey measurement |
| draft:AIR-CT-001 | 15; primary tower frequency label; GCN and Norfolk | Frequency does not grant authority to transmit |

## New instructional practice
Norfolk sectional challenge adds eight separate practice items: 40/12, 40/20, 40/SFC, Oceana dashed blue 25, Hampton obstacle 524 (516), implied base 8 MSL, MEF 07 = 700 MSL, and a hypothetical vertical-reference comparison. Local crop includes chart frame, scale and surrounding context. Zoom fit, 150%, 200%, 300%, 400%; scroll inside bounded viewer. Direct FAA source links and no study/exam history mutation. Combined real-figure challenges now total 16 questions across three charts. No live mission assessment, no chart-held candidate promoted.

## QA
Run 47951306848 succeeded with 145 passed, zero failed, two intentional WebKit offline skips. New Norfolk UI, cache review10 and regression scenario committed; 50 scenarios, 150 planned cases; fresh CI not yet verified. The prior Chromium offline test now also checks the Norfolk asset. Physical-device/PWA inspection and independent educational signoff remain outstanding. Reassess question quality, overlap and final exam eligibility rather than equating verified symbol convention with exam approval.
