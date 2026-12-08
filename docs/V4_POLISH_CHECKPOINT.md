# Product polish — December 7, 2026

Verified baseline run 47802592979: 62 passed, 1 intentional WebKit offline skip, 0 failures. This precedes new polish changes.

## Implemented
- Full exam keeps stable answer order per question, allows previous/next and indexed jumps, editing, flags, explicit submission confirmation, and a warning before leaving unfinished exams. No feedback until submission/expiration. Final score recomputed from final answers; five unscored items still excluded. Active session is memory-only and not resumable after reload. Answer selection advances to next item except last, which stays open for review/submission.
- Shared academy-theme.css loaded by eight standalone resources: consistent typography, cards, return link, control sizing, focus styles, reduced-motion CSS, narrow-width single-column grids. Offline cache updated. Existing diagrams and training content preserved.
- Two new regression scenarios: revisit/flag/edit/submit, and 375px academy page overflow/theme presence across three browser configurations. Updated full exam test for explicit submission.

## Remaining
Latest suite of 69 planned cases not yet verified. No actual screenshots inspected or manual accessibility/physical-device audit completed. 99 questions still draft; exact knowledge-code mappings and authentic chart figures need verification; original 390-item bank still feeds exam. No deployment or main merge. No new question content in this checkpoint.
