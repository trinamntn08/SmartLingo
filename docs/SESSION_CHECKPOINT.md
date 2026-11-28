# Session checkpoint

Updated 2026-11-28, Europe/Paris. The owner approved the full modular refactor on `chore/modular-refactor`, based on live app commit `d7ad551`. [Execution plan](plans/0026-modular-refactor.md)

## Completed

- Share the published-lesson revision decision between IndexedDB cache refresh and learner backup restore. Each path retains its transaction, messages, and merge accounting. No learner schema or backup format change.
- Extract Today, Profile, and speaker UI, share the derived catalogue, and use smaller lesson capabilities for persistent study and temporary preview. Today resumes by instant, including imported timestamps with offsets or fractional precision.
- Give the editor its own draft workflow and saved-preview view. On exit it discards delayed preview results, and a revision conflict disables both save paths while preserving editable text. The two new browser regressions reproduce on the baseline and pass on the candidate.
- Bound the brand row to the viewport. The baseline had four overflowing 320 px desktop-viewport assertions under current Chromium. All four pass in the integrated run.
- Clean baseline `npm run check` and `npm test` pass with 18 tooling and 190 application tests. The integrated run passes 18 tooling, 193 application, 85 Chromium, and eight exported offline cases. Chromium retains one intentional duplicate-publication skip. The static value-import scan reports no cycles across 109 source modules.

## Next

Checkpoint the curriculum SQLite slice and record the exported-build and publication scan measurements. Ship the final docs with the combined evidence. Phone/Safari, screen reader, native, and real-provider checks remain open.

Learner UI and API delegated to the available `gpt-6.2-sol` medium roles, with an editor helper at the same model and effort. Usage data is unavailable and no automatic resume is configured.
