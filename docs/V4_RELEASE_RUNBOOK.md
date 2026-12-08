# Flight School v4.0 release runbook

This is the current release checklist. Earlier numbered reviews and the original release-gate documents are historical snapshots. Production stays at v3 until there is a release decision and this checklist is reconciled against the exact PR head.

## Verified baseline

- Public GitHub Pages served the same index bytes as `main` at `1a80183346a1a6e036d24f434711e20e5f2bb089`; GitHub associates that SHA with Pages deployment 8337051340. Retain this as the known-good baseline. Do not force-push it onto main.
- [Previous full browser run](https://github.com/hjs757/part107-flight-school/actions/runs/48149836481) on `3536753`: 262 passed, no failures, five offline WebKit cases intentionally skipped. A new head requires another successful run; skips are not passes.
- The 46 distinct Regulations Academy eCFR destinations were checked in the prior pass. A follow-up found one FAA study-guide URL returning 404; it was replaced with the verified FAA PDF. Remaining legacy Part 107 section URLs in the other academies use direct section paths. Two NOAA URLs are indexed by the provider search and were retained, although direct requests from the QA runner returned 403. The FCC aviation radio reference also returned 403 in the QA environment and remains unverified. This link check is not a comprehensive instructional or independent educational review.
- The actual production v3 backup exports question answers only. A same-origin update can preserve additional browser-local data, but a v3 JSON import cannot restore bookmarks, exam history, chapter completion, or daily plan state it never contained. Do not clear site data or claim that old backups contain these fields.

## Rehearse an update before shipping

Run the checked-in rehearsal using an archive of the last known-good public build and the current candidate checkout; it serves both under the same loopback origin and subdirectory. It uses only synthetic study data and does not change the real site.

```sh
git fetch origin main
mkdir -p /tmp/flight-school-v3-baseline
git archive 1a80183346a1a6e036d24f434711e20e5f2bb089 | tar -x -C /tmp/flight-school-v3-baseline
npm install
npx playwright install chromium
node scripts/rehearse-v3-upgrade.cjs /tmp/flight-school-v3-baseline
```

Verify stale-worker replacement by waiting for the browser to adopt the new worker, not merely for the new cache to exist. The rehearsal checks production export, same-origin update with saved study data, v4 exam resume, offline opening of an academy, import into a clean profile, and rollback while preserving the original local data. Desktop Chromium and Android Chromium emulation do not substitute for an installed physical device.

## Outstanding release checks

- [ ] Green PR workflow on the exact final commit, and verify any skipped cases are accounted for.
- [ ] Installed app on a real iPhone: open all routes needed for the smoke test while online, start a disposable exam, open an illustrated academy, go offline, close the app, reopen from the Home Screen, and verify the images and saved exam. Reconnect and verify the next update if a test update is available. Note iOS version and the exact build. Do not import the only production backup into the preview. Repeat on a physical Android device when available; document any platform not verified.
- [ ] Keep experimental questions separate and disclose that independent educational review is still pending. Before claiming full official equivalence or promoting held items to scored exams, obtain independent content and answer-key signoff. Existing editorial alignment is not that signoff.
- [ ] Protect `main`: require a pull request and the passing `browser-tests` check; prevent force pushes and deletion. For a solo repository do not require unavailable reviewer approvals. Verify rules are active and PR #1 remains mergeable when checks pass. Branch protection was off at the start of this release pass.
- [ ] Obtain the explicit release decision. No merge or public deployment before then.

## Publish and verify

1. Check the public v3.0 origin, record the deployed SHA, and export study data from the existing browser. Do not clear Safari's site data. Close or finish any active exam before updating; the original v3 has no v4 session format.
2. Merge the reviewed PR using a merge strategy that leaves a clean, reviewable rollback. Record the merge SHA and Pages workflow result. Verify that the Pages deployment points to the merge SHA and that a fresh browser shows v4.0 on the existing public address. On an already-installed client, allow the new service worker to take control, then reopen; confirm saved progress and the offline academy again.
3. If a release-blocking defect appears, open a **revert pull request** that restores the prior runtime without rewriting main's history. Review the tree against the known-good baseline, run the browser checks, merge the revert and verify the new Pages deployment. Use no steps that erase the user's local storage. An unfinished v4 exam is not readable by v3; do not claim an active session can be used during rollback.

## Final exam presentation and automated rehearsal

The standard and curated exam screen now moves keyboard focus to the numbered heading and scrolls the timer into view when an exam starts, advances, jumps, or resumes. Toggling a flag keeps focus on the flag control. This changes presentation only: timing, questions, scoring, and the recovery record format are unchanged. The browser suite checks timer visibility (including overlay occlusion), focus on start and resume, and flag focus.

The `browser-tests` job now also runs the same-origin upgrade/rollback rehearsal against the pinned v3 deployment. A successful job must pass both the browser suite and that rehearsal. This supplements, but does not replace, installed-device verification and GitHub branch protection.
