# Share the French and Japanese course system

Status: completed.

## Outcome

Both courses use the same route and lesson workflows, with common definitions for the material, units, supplementary practice and related topic lessons. Learners can open, complete and resume a lesson, record practice and review local activity through the same controls. Both topic catalogues support the local editor and the optional web conversation tools.

## Source and scope

The clean Cloud checkout at `2249086` predates Japanese. This task uses its own worktree from the newest bilingual integration at `fa4b7af`. The separate French-only `main` and earlier hosted preview remain outside this integration. The bilingual source includes the existing Android shell, course interface, modular learner improvements and native Japanese recordings.

## Implementation and validation

1. Register guided material, practice and outline data with the content package. Keep canonical IDs, revisions, exercises, readings and previously saved progress scopes.
2. Reuse the shared reader and supplementary exercises. Verify the course catalogue, outlines, normal steps, recommendations, practice, reload, offline launch and Android browser contracts.
3. Exercise the same topic editing and optional conversation paths for both languages with isolated SQLite and fake providers.
4. Measure progress projection and verify repository checks, TypeScript, application tests, production export and targeted regressions in the full browser suites.

## Result

All four guided courses, their 30 original lesson projections and 214 topic lesson payloads matched the source baseline. The shared learner records supplementary practice for both languages and preserves saved URLs and progress scopes. The existing Japanese script routes and French and Japanese pronunciation options remain available. Both topic libraries can use the same local editor and temporary AI conversation.

Repository and TypeScript checks, 360 tooling/application tests, 226 Chromium cases with two intentional skips, 36 cold-offline cases across both layouts, 10 Android browser contracts and the production export passed. Real provider quality, physical devices and accessibility technology remain outside this verification.

[Architecture decision](../decisions/0050-shared-course-system.md) · [Work log](../WORK_LOG.md#2026-11-29-shared-course-system)
