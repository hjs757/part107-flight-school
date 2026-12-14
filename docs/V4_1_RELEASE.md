# Flight School v4.1 release checklist

v4.1 adds the untimed Practice Test Library, the illustrated Read the Scene weather drill, and a safer backup restore flow. These are original educational exercises, not official FAA test questions or operational guidance.

## Storage and rollback

- Regular study progress, timed exams, and the three untimed forms have separate records. The forms are local to the same browser on the same device, never sync, and are **not** in the study backup. Exported version 3 backups from v4.0 still work; the backup format is unchanged.
- The real GitHub Pages path is simulated on loopback against the pinned live v4.0 commit `61d222ce1f853f1d8c5f6277cc57b3ca534c1ba5`. The browser PR job runs the v4.0 rehearsal in desktop and Android-sized Chromium in addition to the existing v3 rehearsal.
- A rollback to v4.0 temporarily removes access to the new untimed forms. Their records remain in the browser and can be reopened after reinstalling the v4.1 worker at the **same address**, as long as site data is not cleared. Use a revert pull request, not a force push. See the [release runbook](V4_RELEASE_RUNBOOK.md).

## Release gates

- [ ] Confirm the required `browser-tests` check on the exact [release PR](https://github.com/hjs757/part107-flight-school/pull/2) commit: browser suite, v3 compatibility, and v4.0 upgrade/rollback/re-upgrade. Record any intentional skips.
- [ ] Use an installed **iPhone** preview to open an untimed test, answer a question, advance, close the app and resume from the Home Screen. After initial online caching, repeat offline and open Read the Scene. Use disposable preview data, not the only production backup. Record any physical Android testing separately.
- [ ] Verify that `main` requires pull requests and the `browser-tests` check, with force pushes and deletion disabled. Protection was deferred for v4.0; a green run alone is not proof the rule exists.
- [ ] Record the owner's publish decision before merging. After deployment, verify the Pages commit and the existing public URL. Check a fresh browser and an existing install without asking anyone to clear their site data.

Independent educational approval is still outstanding. This release does not promote the experimental curated exam to an official-equivalent assessment.
