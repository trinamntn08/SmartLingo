# SmartLingo modular refactor

Status: completed on `chore/modular-refactor`. Application baseline `d7ad551` on `chore/cloud-workflow`.

## Outcome

Keep the existing workspace structure and public contracts while making lesson, editor, audio, and persistence responsibilities easier to change independently. Preserve existing learner data, offline study, temporary preview, explicit publication, and deliberate provider actions.

## Steps

1. Establish clean application, Chromium, and offline baselines from the live app branch.
2. Share the browser publication revision decision between downloads and backup restore. Cover a newer publication replacing an older one through both entry points, and preserve each transaction and error message.
3. Move speaker controls into the audio feature, narrow lesson and vocabulary interfaces, and move Today and Profile out of the shell. Check fresh start, returning learners, visible study support, keyboard and narrow-screen interaction, write retry, and playback without generation. Verify the standalone Today timestamp correction with mixed UTC offsets.
4. Extract editor draft coordination and saved preview. Verify draft preservation, a delayed preview on exit, revision conflicts, explicit publication, and subsequent learner cache reload.
5. Share the stable curriculum SQLite v1 storage contract across migration, repository, and snapshot validation. Compare publication scans on fixed fixtures and keep a performance change only when its benefit and compatibility are demonstrated.
6. Run integrated tests and compare exported builds. Update the architecture, developer and testing docs, then record the verified task branch checkpoint.

## Boundaries and tradeoffs

- Review and roll back slices independently. The source can be reverted against the same IndexedDB, SQLite, and backup formats.
- Keep the Japanese-course branch separate. Its learner and content changes overlap future UI and locale work.
- Keep the offline producer, browser estimate, and independent service worker integrity checks in place. Changes to that contract or broad content-package moves need concrete evidence from a later slice.
- Preserve current practice and speech service policies. Practice uses temporary sessions and recordings. Speech uses durable request replay, attempt reservations, and a separate cache.

## Validation

Use `npm run check`, `npm test`, `git diff --check`, and the staged repository checks. Run the full Playwright desktop/narrow and offline suites on the integrated branch. The offline command builds the production export. Use isolated profiles, synthetic SQLite data, and fake providers. See [Testing](../TESTING.md) for commands, results, and remaining physical-device and provider limits.

## Handoff

All six implementation steps are complete. Independent review caught a timestamp precision case, which now has a regression test. The current browser suite also caught an existing 320 px header overflow on the baseline and verified the fix. The editor tests cover delayed preview and conflict recovery. The SQLite scan reduced peak process memory on both synthetic histories. Browser timings were inconclusive. [Measured results](../TESTING.md#modular-refactor-2026-11-28) · [Checkpoint](../SESSION_CHECKPOINT.md)
