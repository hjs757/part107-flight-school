# Regulations audit — first pass
Reviewed 2026-12-06 against https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107 (displayed current through Dec 3, 2026) and https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot (updated June 9, 2026).
Source inventory reconstructed in insertion order including bulk JSON pushes, corrections and pop: 390 items; Regulations 60, Airspace 83, Weather 91, Performance 70, Operations 86. This supersedes earlier partial inventory. Runtime execution still pending.

## Legacy ledger
Zero-based IDs; proposed dispositions, no deletion or production change. Task mapping provisional; exact ACS knowledge suffixes pending direct ACS verification.

| IDs | Task | Reference | Disposition and teaching objective |
|---|---|---|---|
| 0 | I.C | 107.61 | Revise: certificate eligibility age, distinguish exam eligibility |
| 1,353 | I.A | 107.3 | Retain scenario 353, consolidate 1; takeoff mass includes payload |
| 2 | I.B | 107.51(a) | Revise: groundspeed vs airspeed |
| 3 | I.B | 107.51(b) | Revise: AGL vs MSL and structure exception |
| 4 | I.B | 107.51(c) | Revise: visibility from control station, statute miles |
| 5,6 | I.B | 107.51(d) | Revise: teach vertical and horizontal clearance together |
| 7,354 | I.C | 107.65 | Revise both: recency vs certificate validity |
| 8,101 | I.B | 107.19 | Consolidate duplicate; scenario with client pressure |
| 9 | I.B | 107.12 | Revise: immediate takeover and direct supervision |
| 10,99 | I.A | 107.9 | Consolidate duplicate; calendar days |
| 11,355 | I.A | 107.9 | Revise: repair vs total loss; exactly $500, injury exception |
| 12,357 | I.B | 107.36 | Consolidate duplicate; no ordinary hazardous material carriage |
| 13 | I.B | 107.37 | Revise: yield to all other aircraft, not only crewed aircraft |
| 14 | II.B | 107.29 | Revise: night and civil twilight, flash rate, safety dimming |
| 15 | I.B | 107.35 | Revise: RPIC, control manipulator and VO roles |
| 72–77 | I.B | 107.51(b) | Move to unscored altitude drill; retain representative exam concept |
| 100 | I.A | 107.9(a) | Revise: loss of consciousness independently triggers report |
| 245–268 | I.B | 107.51(b) | Move to unscored structure drill; all distances inside threshold, add outside-threshold contrast |
| 330,352 | II.B | 107.41 | Revise: certificate and land permission are not ATC authorization |
| 331 | I.A | 48.25 | Pending Part 48 source verification; registration age distinct from certificate age |
| 332 | I.B | 107.21 | Revise: immediate in-flight emergency, only necessary deviation, report upon request |
| 351 | I.C | 107.12, 107.63 | Revise: passing UAG is not certificate issuance |
| 356 | I.B | 107.51(b) | Retain representative structure scenario with improved explanation |
| 358 | I.A | 107.7 | Revise: required records and inspections, not all personal records |

All 60 Regulations-labeled IDs accounted for. Cross-topic regulatory questions still need review. No final approvals.

## Worked editorial examples

### REG-CERT-001 (legacy 351)
You pass UAG on Monday but have not yet received a temporary or permanent remote pilot certificate. Can you serve as RPIC for an ordinary Part 107 mapping flight?
A. No. B. Yes, the test report is sufficient. C. Yes, if the client approves.
Correct A. Passing demonstrates knowledge; issuance grants the credential. B confuses test results with certification; C confuses client permission with legal eligibility. You may manipulate controls under qualifying direct supervision, but that does not make you RPIC. Source: 107.12, 107.63; FAA certification workflow.

### REG-ALT-001 (legacy 356)
Level ground; tower top 180 ft AGL; aircraft 300 ft horizontally from tower. What ceiling does the structure exception alone allow?
A. 580 ft AGL. B. 400 ft AGL. C. 480 ft AGL.
Correct A. First check horizontal distance: 300 is within 400 ft. Then add 400 to the tower top: 180 + 400 = 580 ft AGL. B is the ordinary ceiling, not the exception ceiling. C incorrectly adds horizontal distance to altitude. Other restrictions still apply. Source: 107.51(b).

### REG-REPORT-001 (legacy 355)
A drone damages a fence; repair costs exactly $500 including labor and materials. No serious injury or loss of consciousness; fence is repairable. Does damage alone trigger FAA reporting under 107.9?
A. No. B. Yes, $500 meets the threshold. C. Yes, any property damage qualifies.
Correct A. The repair threshold must be exceeded. B treats the boundary as inclusive; C ignores the threshold. Total loss uses fair market value instead. Serious injury or loss of consciousness independently triggers reporting. Source: 107.9.

## Next work
Verify exact ACS codes, Part 48 and remaining references; finish full explanations and source metadata for retained items. Design separate randomized drills and stable-ID migration before changing bank or exam selection.
